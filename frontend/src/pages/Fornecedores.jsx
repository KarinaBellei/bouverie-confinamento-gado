// src/pages/Fornecedores.jsx
import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { apiFetch } from "../auth";

const MAX_TEL = 15;
const MAX_NOME = 120;
const MAX_LOCALIDADE = 120;

export default function Fornecedores() {
  const [fornecedores, setFornecedores] = useState([]);

  const [form, setForm] = useState({
    id_fornecedor: null,
    nome: "",
    telefone: "",
    localidade: "",
  });

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [abrirLista, setAbrirLista] = useState(false);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    carregarFornecedores();
  }, []);

  async function carregarFornecedores() {
    try {
      setErro("");
      const resp = await apiFetch("/fornecedores");
      if (!resp.ok) {
        throw new Error("Erro ao buscar fornecedores.");
      }
      const dados = await resp.json();
      setFornecedores(dados);
    } catch (err) {
      console.error(err);
      setErro("Erro ao carregar fornecedores.");
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    let novoValor = value;

    if (name === "telefone") {
      novoValor = value.replace(/\D/g, "").slice(0, MAX_TEL);
    } else if (name === "nome") {
      novoValor = value.slice(0, MAX_NOME);
    } else if (name === "localidade") {
      novoValor = value.slice(0, MAX_LOCALIDADE);
    }

    setForm((prev) => ({ ...prev, [name]: novoValor }));
  }

  function limparFormulario() {
    setForm({
      id_fornecedor: null,
      nome: "",
      telefone: "",
      localidade: "",
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setMensagem("");

    const nome = form.nome.trim();
    const localidade = form.localidade.trim();
    const tel = form.telefone.trim();

    if (!nome) {
      setErro("Nome é obrigatório.");
      return;
    }

    if (nome.length > MAX_NOME) {
      setErro(`Nome deve ter no máximo ${MAX_NOME} caracteres.`);
      return;
    }

    if (localidade && localidade.length > MAX_LOCALIDADE) {
      setErro(`Localidade deve ter no máximo ${MAX_LOCALIDADE} caracteres.`);
      return;
    }

    if (tel) {
      if (tel.length < 10) {
        setErro("Telefone deve ter pelo menos 10 dígitos.");
        return;
      }
      if (tel.length > MAX_TEL) {
        setErro(`Telefone deve ter no máximo ${MAX_TEL} dígitos.`);
        return;
      }
    }

    const payload = {
      nome,
      telefone: tel || null,
      localidade: localidade || null,
    };

    try {
      let resp;
      if (form.id_fornecedor) {
        resp = await apiFetch(`/fornecedores/${form.id_fornecedor}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        resp = await apiFetch("/fornecedores", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        let msg = erroResp?.erro || "Erro ao salvar fornecedor.";

        const lower = msg.toLowerCase();
        if (
          lower.includes("character varying") ||
          lower.includes("muito longo")
        ) {
          msg =
            "Algum campo de texto (nome ou localidade) ultrapassou o limite de caracteres permitido.";
        }

        throw new Error(msg);
      }

      setMensagem(
        form.id_fornecedor
          ? "Fornecedor atualizado com sucesso."
          : "Fornecedor cadastrado com sucesso."
      );
      setErro("");
      await carregarFornecedores();
      limparFormulario();
    } catch (err) {
      console.error(err);
      setErro(err.message || "Erro ao salvar fornecedor.");
      setMensagem("");
    }
  }

  function handleEditar(fornecedor) {
    setForm({
      id_fornecedor: fornecedor.id_fornecedor,
      nome: fornecedor.nome || "",
      telefone: fornecedor.telefone || "",
      localidade: fornecedor.localidade || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleExcluir(id) {
    if (!window.confirm("Deseja realmente excluir este fornecedor?")) return;

    try {
      const resp = await apiFetch(`/fornecedores/${id}`, { method: "DELETE" });

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        let msg = erroResp?.erro || "Erro ao excluir fornecedor.";
        const lower = msg.toLowerCase();

        if (
          resp.status === 400 ||
          resp.status === 409 ||
          lower.includes("foreign key") ||
          lower.includes("compra")
        ) {
          msg =
            "Não é possível excluir o fornecedor, existem compras vinculadas a ele.";
        }

        throw new Error(msg);
      }

      setMensagem("Fornecedor excluído com sucesso.");
      setErro("");
      await carregarFornecedores();
    } catch (err) {
      console.error(err);
      setErro(err.message || "Erro ao excluir fornecedor.");
      setMensagem("");
    }
  }

  const fornecedoresFiltrados = fornecedores.filter((f) => {
    if (!busca.trim()) return true;
    const texto = `${f.id_fornecedor} ${f.nome} ${f.localidade}`.toLowerCase();
    return texto.includes(busca.trim().toLowerCase());
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Cadastro de Fornecedores
      </Typography>

      <Paper sx={{ p: 3, maxWidth: 900 }}>
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 2,
              mb: 3,
            }}
          >
            <TextField
              label="ID do fornecedor"
              value={form.id_fornecedor || ""}
              fullWidth
              disabled
              helperText="Gerado automaticamente"
            />

            <TextField
              label="Nome *"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Telefone"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Localidade"
              name="localidade"
              value={form.localidade}
              onChange={handleChange}
              fullWidth
            />
          </Box>

          {erro && (
            <Typography color="error" sx={{ mb: 1 }}>
              {erro}
            </Typography>
          )}
          {mensagem && (
            <Typography color="primary" sx={{ mb: 1 }}>
              {mensagem}
            </Typography>
          )}

          <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
            <Button
              type="button"
              variant="outlined"
              onClick={() => setAbrirLista(true)}
            >
              Listar fornecedores
            </Button>
            <Button
              type="button"
              variant="outlined"
              onClick={() => {
                limparFormulario();
                setErro("");
                setMensagem("");
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" variant="contained">
              Salvar
            </Button>
          </Box>
        </form>
      </Paper>

      <Dialog
        open={abrirLista}
        onClose={() => setAbrirLista(false)}
        fullWidth
        maxWidth="lg"
      >
        <DialogTitle>Listar fornecedores</DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <TextField
              fullWidth
              label="Buscar por ID, nome ou localidade"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Nome</TableCell>
                <TableCell>Telefone</TableCell>
                <TableCell>Localidade</TableCell>
                <TableCell align="right">Opções</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {fornecedoresFiltrados.map((f) => (
                <TableRow key={f.id_fornecedor}>
                  <TableCell>{f.id_fornecedor}</TableCell>
                  <TableCell>{f.nome}</TableCell>
                  <TableCell>{f.telefone}</TableCell>
                  <TableCell>{f.localidade}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => handleEditar(f)}>
                      <EditIcon fontSize="inherit" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleExcluir(f.id_fornecedor)}
                    >
                      <DeleteIcon fontSize="inherit" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {fornecedoresFiltrados.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    Nenhum fornecedor encontrado.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAbrirLista(false)}>Fechar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
