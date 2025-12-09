import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";

import Animais from "./pages/Animais";
import Clientes from "./pages/Clientes";
import Compras from "./pages/Compras";
import Dashboard from "./pages/Dashboard";
import Fornecedores from "./pages/Fornecedores";
import Login from "./pages/Login";
import Lotes from "./pages/Lotes";
import Medicacao from "./pages/Medicacao";
import Pesagem from "./pages/Pesagem";
import Usuarios from "./pages/Usuarios";
import Vendas from "./pages/Vendas";
import { getUsuario, getToken, isAdmin } from "./auth";

// Componente para proteger rotas (exige login e, opcionalmente, ser admin)
function RotaPrivada({ children, soAdmin = false }) {
  const usuario = getUsuario();
  const token = getToken();

  // Se não tiver usuário ou token, manda para tela de login
  if (!usuario || !token) {
    return <Navigate to="/login" replace />;
  }

  // Se for rota só de admin e o usuário não for admin, manda para o dashboard
  if (soAdmin && !isAdmin()) {
    return <Navigate to="/" replace />;
  }

  // Se passou nas validações, renderiza o conteúdo da rota
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* rota pública */}
        <Route path="/login" element={<Login />} />

        {/* rotas protegidas dentro do layout */}
        <Route
          path="/"
          element={
            <RotaPrivada>
              <Layout />
            </RotaPrivada>
          }
        >
          {/* rota padrão depois de logado */}
          <Route index element={<Dashboard />} />

          {/* Compras - só admin */}
          <Route
            path="compras"
            element={
              <RotaPrivada soAdmin={true}>
                <Compras />
              </RotaPrivada>
            }
          />

          {/* Vendas - só admin */}
          <Route
            path="vendas"
            element={
              <RotaPrivada soAdmin={true}>
                <Vendas />
              </RotaPrivada>
            }
          />

          {/* Clientes - só admin */}
          <Route
            path="clientes"
            element={
              <RotaPrivada soAdmin={true}>
                <Clientes />
              </RotaPrivada>
            }
          />

          {/* Fornecedores- só admin*/}
          <Route
            path="fornecedores"
            element={
              <RotaPrivada soAdmin={true}>
                <Fornecedores />
              </RotaPrivada>
            }
          />

          {/* Lotes - só admin */}
          <Route
            path="lotes"
            element={
              <RotaPrivada soAdmin={true}>
                <Lotes />
              </RotaPrivada>
            }
          />

          {/* Animais - só admin */}
          <Route
            path="animais"
            element={
              <RotaPrivada soAdmin={true}>
                <Animais />
              </RotaPrivada>
            }
          />

          {/* Medicação - admin e funcionários */}
          <Route
            path="medicacoes"
            element={
              <RotaPrivada>
                <Medicacao />
              </RotaPrivada>
            }
          />

          {/* Pesagem - admin e funcionários */}
          <Route
            path="pesagens"
            element={
              <RotaPrivada>
                <Pesagem />
              </RotaPrivada>
            }
          />

          {/* Usuários - só admin */}
          <Route
            path="usuarios"
            element={
              <RotaPrivada soAdmin={true}>
                <Usuarios />
              </RotaPrivada>
            }
          />
        </Route>

        {/* qualquer rota desconhecida volta pro dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
