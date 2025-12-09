// src/pages/Lotes.jsx
import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  TextField,
  MenuItem,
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
  Alert,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { apiFetch } from "../auth";

const tiposLote = [
  { value: "Pasto", label: "Pasto" },
  { value: "Baia", label: "Baia" },
];

const statusOpcoes = [
  { value: "Ativo", label: "Ativo" },
  { value: "Encerrado", label: "Encerrado" },
];

export default function Lotes() {
  const [lotes, setLotes] = useState([]);

  const [form, setForm] = useState({
    id_lote: null,
    nome: "",
    tipo: "",
    status_lote: "Ativo",
    data_criacao: "",
    descricao: "",
  });

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [abrirLista, setAbrirLista] = useState(false);
  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroStatus, setFiltroStatus] = useState("todos");

  useEffect(() => {
    carregarLotes();
  }, []);

  async function carregarLotes() {
    try {
      setErro("");
      const resp = await apiFetch("/lotes");
      if (!resp.ok) {
        throw new Error("Erro ao buscar lotes.");
      }
      const dados = await resp.json();
      setLotes(dados);
    } catch (err) {
      console.error(err);
      setErro("Erro ao carregar lotes.");
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function limparFormulario() {
    setForm({
      id_lote: null,
      nome: "",
      tipo: "",
      status_lote: "Ativo",
      data_criacao: "",
      descricao: "",
    });
    setErro("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setMensagem("");

    // validação simples dos campos obrigatórios
    if (!form.nome || !form.tipo || !form.data_criacao) {
      setErro(
        "Você deve preencher todos os campos obrigatórios: Nome do lote, Tipo de lote, Data de criação."
      );
      return;
    }

    const payload = {
      nome: form.nome,
      tipo: form.tipo,
      status_lote: form.status_lote,
      data_criacao: form.data_criacao,
      descricao: form.descricao,
    };

    try {
      let resp;
      if (form.id_lote) {
        // editar
        resp = await apiFetch(`/lotes/${form.id_lote}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        // criar
        resp = await apiFetch("/lotes", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        const msg =
          erroResp?.erro || erroResp?.message || "Erro ao salvar lote.";
        throw new Error(msg);
      }

      setMensagem("Lote salvo com sucesso.");
      await carregarLotes();
      limparFormulario();
    } catch (err) {
      console.error(err);
      setErro(err.message || "Erro ao salvar lote.");
    }
  }

  function handleEditar(lote) {
    setForm({
      id_lote: lote.id_lote,
      nome: lote.nome || "",
      tipo: lote.tipo || "",
      status_lote: lote.status_lote || "Ativo",
      data_criacao: lote.data_criacao
        ? String(lote.data_criacao).slice(0, 10)
        : "",
      descricao: lote.descricao || "",
    });
    setAbrirLista(false);
    setMensagem("");
    setErro("");
  }

  async function handleExcluir(id) {
    if (!window.confirm("Deseja realmente excluir este lote?")) {
      return;
    }

    try {
      const resp = await apiFetch(`/lotes/${id}`, {
        method: "DELETE",
      });

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        const original = erroResp?.erro || erroResp?.message || "";

        let msg = "Erro ao excluir lote.";

        // tratamento específico para lote com animais vinculados
        if (
          original.toLowerCase().includes("foreign key") ||
          original.toLowerCase().includes("chave estrangeira") ||
          original.toLowerCase().includes("integridade referencial") ||
          original.toLowerCase().includes("restrição de integridade")
        ) {
          msg =
            "Não é possível excluir este lote, pois existem animais vinculados a ele.";
        } else if (original) {
          msg = original;
        }

        throw new Error(msg);
      }

      await carregarLotes();
      setMensagem("Lote excluído com sucesso.");
      setErro("");
    } catch (err) {
      console.error(err);
      setErro(
        err.message ||
          "Erro ao excluir lote. Verifique se não há animais vinculados."
      );
    }
  }

  const lotesFiltrados = lotes.filter((lote) => {
    const termo = busca.toLowerCase().trim();

    if (termo) {
      const idStr = String(lote.id_lote || "").toLowerCase();
      const nomeStr = (lote.nome || "").toLowerCase();
      if (!idStr.includes(termo) && !nomeStr.includes(termo)) {
        return false;
      }
    }

    if (filtroTipo !== "todos" && lote.tipo !== filtroTipo) {
      return false;
    }

    if (filtroStatus !== "todos" && lote.status_lote !== filtroStatus) {
      return false;
    }

    return true;
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Cadastro de Lote
      </Typography>

      <Paper sx={{ p: 3, maxWidth: 900 }}>
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: 2,
              mb: 2,
            }}
          >
            {/* Código do lote */}
            <TextField
              label="Código do lote"
              value={form.id_lote || ""}
              slotProps={{ input: { readOnly: true } }}
              placeholder="Gerado automaticamente"
            />

            {/* Tipo de lote */}
            <TextField
              select
              label="Tipo de lote"
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              required
            >
              <MenuItem value="">Selecione</MenuItem>
              {tiposLote.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>

            {/* Data de criação */}
            <TextField
              label="Data de criação"
              type="date"
              name="data_criacao"
              value={form.data_criacao}
              onChange={handleChange}
              required
              slotProps={{ inputLabel: { shrink: true } }}
            />

            {/* Status */}
            <TextField
              select
              label="Status"
              name="status_lote"
              value={form.status_lote}
              onChange={handleChange}
            >
              {statusOpcoes.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ mb: 2 }}>
            <TextField
              fullWidth
              label="Nome do lote"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex: Fêmeas de até 24 meses"
              required
            />
          </Box>

          <Box sx={{ mb: 2 }}>
            <TextField
              fullWidth
              label="Descrição"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              multiline
              minRows={3}
              placeholder="Observações gerais sobre o lote"
            />
          </Box>

          {erro && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {erro}
            </Alert>
          )}

          {mensagem && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {mensagem}
            </Alert>
          )}

          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <Button
              type="button"
              variant="outlined"
              onClick={() => setAbrirLista(true)}
            >
              Listar lotes
            </Button>

            <Button
              type="button"
              variant="outlined"
              onClick={() => {
                limparFormulario();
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

      {/* Modal de listagem de lotes */}
      <Dialog
        open={abrirLista}
        onClose={() => setAbrirLista(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>Listar lotes</DialogTitle>
        <DialogContent dividers>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              mb: 2,
            }}
          >
            <TextField
              label="Buscar por ID ou nome"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              sx={{ minWidth: 240 }}
            />

            <TextField
              select
              label="Tipo"
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="todos">Tipo (todos)</MenuItem>
              {tiposLote.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Status"
              value={filtroStatus}
              onChange={(e) => setFiltroStatus(e.target.value)}
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="todos">Status (todos)</MenuItem>
              {statusOpcoes.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Nome</TableCell>
                <TableCell>Tipo</TableCell>
                <TableCell>Descrição</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Data de criação</TableCell>
                <TableCell align="right">Opções</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {lotesFiltrados.map((lote) => (
                <TableRow key={lote.id_lote}>
                  <TableCell>{lote.id_lote}</TableCell>
                  <TableCell>{lote.nome}</TableCell>
                  <TableCell>{lote.tipo}</TableCell>
                  <TableCell>{lote.descricao}</TableCell>
                  <TableCell>{lote.status_lote}</TableCell>
                  <TableCell>
                    {lote.data_criacao
                      ? String(lote.data_criacao).slice(0, 10)
                      : ""}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => handleEditar(lote)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton onClick={() => handleExcluir(lote.id_lote)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {lotesFiltrados.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7}>Nenhum lote encontrado.</TableCell>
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
