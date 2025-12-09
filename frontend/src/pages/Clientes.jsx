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

// limites de campos
const MAX_TEL = 15;
const MAX_NOME = 120; 
const MAX_LOCALIDADE = 120; 

export default function Clientes() {
  const [clientes, setClientes] = useState([]);

  const [form, setForm] = useState({
    id_cliente: null,
    nome: "",
    telefone: "",
    localidade: "",
  });

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [abrirLista, setAbrirLista] = useState(false);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    carregarClientes();
  }, []);

  async function carregarClientes() {
    try {
      setErro("");
      const resp = await apiFetch("/clientes");
      if (!resp.ok) {
        throw new Error("Erro ao buscar clientes.");
      }
      const dados = await resp.json();
      setClientes(dados);
    } catch (err) {
      console.error(err);
      setErro("Erro ao carregar clientes.");
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    let novoValor = value;

    if (name === "telefone") {
      // só dígitos e máximo MAX_TEL
      novoValor = value.replace(/\D/g, "").slice(0, MAX_TEL);
    } else if (name === "nome") {
      // limita tamanho do nome
      novoValor = value.slice(0, MAX_NOME);
    } else if (name === "localidade") {
      // limita tamanho da localidade
      novoValor = value.slice(0, MAX_LOCALIDADE);
    }

    setForm((prev) => ({ ...prev, [name]: novoValor }));
  }

  function limparFormulario() {
    setForm({
      id_cliente: null,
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
      if (form.id_cliente) {
        resp = await apiFetch(`/clientes/${form.id_cliente}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        resp = await apiFetch("/clientes", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        let msg = erroResp?.erro || "Erro ao salvar cliente.";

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
        form.id_cliente
          ? "Cliente atualizado com sucesso."
          : "Cliente cadastrado com sucesso."
      );
      setErro("");
      await carregarClientes();
      limparFormulario();
    } catch (err) {
      console.error(err);
      setErro(err.message || "Erro ao salvar cliente.");
      setMensagem("");
    }
  }

  function handleEditar(cliente) {
    setForm({
      id_cliente: cliente.id_cliente,
      nome: cliente.nome || "",
      telefone: cliente.telefone || "",
      localidade: cliente.localidade || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleExcluir(id) {
    if (!window.confirm("Deseja realmente excluir este cliente?")) return;

    try {
      const resp = await apiFetch(`/clientes/${id}`, { method: "DELETE" });

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        let msg = erroResp?.erro || "Erro ao excluir cliente.";
        const lower = msg.toLowerCase();

        if (
          resp.status === 400 ||
          resp.status === 409 ||
          lower.includes("foreign key") ||
          lower.includes("venda")
        ) {
          msg =
            "Não é possível excluir o cliente, existem vendas vinculadas a ele.";
        }

        throw new Error(msg);
      }

      setMensagem("Cliente excluído com sucesso.");
      setErro("");
      await carregarClientes();
    } catch (err) {
      console.error(err);
      setErro(err.message || "Erro ao excluir cliente.");
      setMensagem("");
    }
  }

  const clientesFiltrados = clientes.filter((cli) => {
    if (!busca.trim()) return true;
    const texto =
      `${cli.id_cliente} ${cli.nome} ${cli.localidade}`.toLowerCase();
    return texto.includes(busca.trim().toLowerCase());
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Cadastro de Clientes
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
              label="ID do cliente"
              value={form.id_cliente || ""}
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
              Listar clientes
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
        <DialogTitle>Listar clientes</DialogTitle>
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
              {clientesFiltrados.map((cli) => (
                <TableRow key={cli.id_cliente}>
                  <TableCell>{cli.id_cliente}</TableCell>
                  <TableCell>{cli.nome}</TableCell>
                  <TableCell>{cli.telefone}</TableCell>
                  <TableCell>{cli.localidade}</TableCell>
                  <TableCell align="right">
                    <IconButton size="small" onClick={() => handleEditar(cli)}>
                      <EditIcon fontSize="inherit" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleExcluir(cli.id_cliente)}
                    >
                      <DeleteIcon fontSize="inherit" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {clientesFiltrados.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    Nenhum cliente encontrado.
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
