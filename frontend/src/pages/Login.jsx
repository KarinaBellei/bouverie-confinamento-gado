import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiUrl, salvarSessao } from "../auth";
import {
  Box,
  Paper,
  TextField,
  Typography,
  Button,
  Alert,
} from "@mui/material";

export default function Login() {
  // estados para armazenar login, senha, mensagem de erro e estado de carregamento
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  // envio do formulario de login
  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    // validação simples dos campos
    if (!login || !senha) {
      setErro("Informe login e senha para entrar.");
      return;
    }

    try {
      setCarregando(true);

      // chamada a API de login do backend
      const resp = await fetch(`${apiUrl}/usuarios/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          login,
          senha,
        }),
      });

      // tratamento de erros
      if (!resp.ok) {
        if (resp.status === 401) {
          setErro("Usuário ou senha inválidos.");
        } else {
          setErro("Erro ao realizar login.");
        }
        return;
      }

      // se o login deu certo, salva token e usuario e redireciona para o sistema
      const data = await resp.json();
      salvarSessao(data.token, data.usuario);
      navigate("/", { replace: true });
    } catch (err) {
      console.error(err);
      setErro("Erro ao conectar com o servidor.");
    } finally {
      setCarregando(false); // termina o estado de carregamento
    }
  }

  return (
    // container de tela inteira centralizando o card de login
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#2e8042ff",
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 420,
        }}
      >
        <Typography variant="h4" align="center" gutterBottom>
          Bouverie
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          sx={{ mb: 3, color: "text.secondary" }}
        >
          Faça login para acessar o sistema
        </Typography>

        {erro && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {erro}
          </Alert>
        )}

        {/* Formulário de login */}
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Login"
            fullWidth
            margin="normal"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            autoFocus
          />

          <TextField
            label="Senha"
            fullWidth
            margin="normal"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          {/* botão de envio do formulario */}
          <Button
            type="submit"
            variant="contained"
            color="success"
            fullWidth
            sx={{ mt: 3 }}
            disabled={carregando}
          >
            {carregando ? "Entrando..." : "Entrar"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
