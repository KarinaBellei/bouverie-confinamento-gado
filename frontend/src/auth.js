// URL base da API do backend
const API_URL = "http://localhost:3001/api";

export const apiUrl = API_URL;

// Salva token e dados do usuário logado no navegador
export function salvarSessao(token, usuario) {
  localStorage.setItem("token", token);
  localStorage.setItem("usuario", JSON.stringify(usuario));
}

// Limpa os dados de login do navegador
export function limparSessao() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}

// Busca o token salvo no navegador
export function getToken() {
  return localStorage.getItem("token");
}

// Busca o usuário salvo e converte de texto para objeto
export function getUsuario() {
  const raw = localStorage.getItem("usuario");
  return raw ? JSON.parse(raw) : null;
}

// Verifica se o usuário logado é administrador
export function isAdmin() {
  const u = getUsuario();
  return u && u.tipo_usuario === "Administrador";
}

// Função helper para fazer chamadas à API já incluindo o token
export async function apiFetch(path, options = {}) {
  const token = getToken();

  // Cabeçalhos padrão da requisição
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  // Se tiver token, adiciona no header Authorization
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Faz a requisição para o backend com a URL base + caminho recebido
  const resp = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  // Se o backend responder 401, significa que o login é inválido ou expirou
  if (resp.status === 401) {
    limparSessao();
    window.location.href = "/login";
  }

  return resp;
}
