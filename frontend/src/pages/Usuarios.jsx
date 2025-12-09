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

// valores exatos que o backend aceita
const tiposUsuario = [
  { value: "Administrador", label: "Administrador" },
  { value: "Funcionario", label: "Funcionario" },
];

export default function Usuarios() {
  // lista de usuários carregados do backend
  const [usuarios, setUsuarios] = useState([]);

  // estado do formulário (usado para criar e editar)
  const [form, setForm] = useState({
    id_usuario: null,
    nome_usuario: "",
    login_usuario: "",
    senha: "",
    confirmarSenha: "",
    tipo_usuario: "",
  });

  // mensagens gerais da tela
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  // controle de abertura do modal de formulário
  const [abrirForm, setAbrirForm] = useState(false);

  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("todos");

  // ao montar o componente carrega os usuários
  useEffect(() => {
    carregarUsuarios();
  }, []);

  async function carregarUsuarios() {
    try {
      setErro("");
      const resp = await apiFetch("/usuarios");
      if (!resp.ok) {
        throw new Error("Erro ao buscar usuários.");
      }
      const dados = await resp.json();
      setUsuarios(dados);
    } catch (err) {
      console.error(err);
      setErro("Erro ao carregar usuários.");
    }
  }

  // atualiza campos do formulário conforme digitação
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function limparFormulario() {
    setForm({
      id_usuario: null,
      nome_usuario: "",
      login_usuario: "",
      senha: "",
      confirmarSenha: "",
      tipo_usuario: "",
    });
    setErro("");
  }

  // salva usuário (cria ou atualiza dependendo se tem id_usuario)
  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setMensagem("");

    // validacao dos campos obrigatórios
    const camposFaltando = [];
    if (!form.nome_usuario.trim()) camposFaltando.push("nome");
    if (!form.login_usuario.trim()) camposFaltando.push("login");
    if (!form.tipo_usuario.trim()) camposFaltando.push("tipo de usuário");

    // senha é obrigatória só na criação
    if (!form.id_usuario && !form.senha.trim()) {
      camposFaltando.push("senha");
    }

    if (camposFaltando.length > 0) {
      setErro(
        `Campos obrigatórios: ${camposFaltando.join(
          ", "
        )}. Preencha antes de salvar.`
      );
      return;
    }

    // se o usuário preencheu senha, precisa confirmar
    if (form.senha && form.senha !== form.confirmarSenha) {
      setErro("A confirmação de senha não confere.");
      return;
    }

    // monta payload para o backend
    const payload = {
      nome_usuario: form.nome_usuario.trim(),
      login_usuario: form.login_usuario.trim(),
      tipo_usuario: form.tipo_usuario, 
    };

    // senha só vai no payload se estiver preenchida
    if (form.senha.trim()) {
      payload.senha_hash = form.senha.trim();
    }

    try {
      let resp;
      const ehEdicao = !!form.id_usuario;

      // se tiver id, faz edição senão, criação
      if (ehEdicao) {
        resp = await apiFetch(`/usuarios/${form.id_usuario}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        resp = await apiFetch("/usuarios", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        const msg =
          erroResp?.erro || erroResp?.message || "Erro ao salvar usuário.";
        throw new Error(msg);
      }

      // mensagem de sucesso diferente para criar / editar
      setMensagem(
        ehEdicao
          ? "Usuário atualizado com sucesso."
          : "Usuário criado com sucesso."
      );

      await carregarUsuarios();
      limparFormulario();
      setAbrirForm(false);
    } catch (err) {
      console.error(err);
      setErro(err.message || "Erro ao salvar usuário.");
    }
  }
  
  // abre o modal para novo usuário
  function handleNovoUsuario() {
    limparFormulario();
    setAbrirForm(true);
  }

  // abre o modal já preenchido para edição de usuário
  function handleEditar(usuario) {
    setForm({
      id_usuario: usuario.id_usuario,
      nome_usuario: usuario.nome_usuario || "",
      login_usuario: usuario.login_usuario || "",
      senha: "",
      confirmarSenha: "",
      tipo_usuario: usuario.tipo_usuario || "",
    });
    setErro("");
    setMensagem("");
    setAbrirForm(true);
  }

  // exclusão de usuário com confirmação
  async function handleExcluir(id) {
    if (!window.confirm("Deseja realmente excluir este usuário?")) {
      return;
    }

    try {
      const resp = await apiFetch(`/usuarios/${id}`, {
        method: "DELETE",
      });

      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        const msg =
          erroResp?.erro || erroResp?.message || "Erro ao excluir usuário.";
        throw new Error(msg);
      }

      await carregarUsuarios();
      setMensagem("Usuário excluído com sucesso.");
    } catch (err) {
      console.error(err);
      setErro(err.message || "Erro ao excluir usuário.");
    }
  }

  // Aplica filtros de busca por nome/login e tipo de usuário
  const usuariosFiltrados = usuarios.filter((u) => {
    const termo = busca.toLowerCase().trim();

    if (termo) {
      const nome = (u.nome_usuario || "").toLowerCase();
      const login = (u.login_usuario || "").toLowerCase();
      if (!nome.includes(termo) && !login.includes(termo)) {
        return false;
      }
    }

    if (filtroTipo !== "todos" && u.tipo_usuario !== filtroTipo) {
      return false;
    }

    return true;
  });

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom align="center">
        Usuários do sistema
      </Typography>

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

      <Paper sx={{ p: 3 }}>
        {/* filtros + botão adicionar */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            mb: 2,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
            <TextField
              label="Buscar por nome ou login"
              size="small"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              sx={{ minWidth: 260 }}
            />

            <TextField
              select
              label="Tipo"
              size="small"
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              sx={{ minWidth: 180 }}
            >
              <MenuItem value="todos">Todos os tipos</MenuItem>
              {tiposUsuario.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Button variant="contained" onClick={handleNovoUsuario}>
            Adicionar usuário
          </Button>
        </Box>

        {/* tabela */}
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nome</TableCell>
              <TableCell>Login</TableCell>
              <TableCell>Tipo</TableCell>
              <TableCell align="right">Opções</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {usuariosFiltrados.map((u) => (
              <TableRow key={u.id_usuario}>
                <TableCell>{u.id_usuario}</TableCell>
                <TableCell>{u.nome_usuario}</TableCell>
                <TableCell>{u.login_usuario}</TableCell>
                <TableCell>{u.tipo_usuario}</TableCell>
                <TableCell align="right">
                  <IconButton
                    aria-label="editar"
                    size="small"
                    onClick={() => handleEditar(u)}
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>

                  <IconButton
                    aria-label="excluir"
                    size="small"
                    onClick={() => handleExcluir(u.id_usuario)}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {usuariosFiltrados.length === 0 && (
              <TableRow>
                <TableCell colSpan={5}>Nenhum usuário encontrado.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* modal cadastro/edição */}
      <Dialog
        open={abrirForm}
        onClose={() => setAbrirForm(false)}
        maxWidth="sm"
        fullWidth
      >
        <Box component="form" onSubmit={handleSubmit}>
          <DialogTitle>
            {form.id_usuario ? "Editar usuário" : "Novo usuário"}
          </DialogTitle>

          <DialogContent dividers>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                mt: 1,
              }}
            >
              <TextField
                label="Nome"
                name="nome_usuario"
                value={form.nome_usuario}
                onChange={handleChange}
                fullWidth
              />

              <TextField
                label="Login"
                name="login_usuario"
                value={form.login_usuario}
                onChange={handleChange}
                fullWidth
              />

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 2,
                }}
              >
                <TextField
                  label="Senha"
                  type="password"
                  name="senha"
                  value={form.senha}
                  onChange={handleChange}
                  helperText={
                    form.id_usuario
                      ? "Preencha apenas se quiser alterar a senha."
                      : ""
                  }
                />
                <TextField
                  label="Confirmar senha"
                  type="password"
                  name="confirmarSenha"
                  value={form.confirmarSenha}
                  onChange={handleChange}
                />
              </Box>

              <TextField
                select
                label="Tipo de usuário"
                name="tipo_usuario"
                value={form.tipo_usuario}
                onChange={handleChange}
              >
                <MenuItem value="">Selecione</MenuItem>
                {tiposUsuario.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          </DialogContent>

          <DialogActions>
            <Button
              type="button"
              onClick={() => {
                setAbrirForm(false);
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" variant="contained">
              Salvar
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
