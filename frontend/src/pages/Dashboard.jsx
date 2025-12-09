import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { apiFetch } from "../auth";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884d8",
  "#82ca9d",
  "#ff6361",
  "#a855f7",
  "#ec4899",
  "#14b8a6",
  "#f97316",
];

export default function Dashboard() {
  // dados usados nos gráficos
  const [graficos, setGraficos] = useState({
    porRaca: [],
    porIdade: [],
    porSexo: [],
  });

  // contadores gerais
  const [estatisticas, setEstatisticas] = useState({
    animais: 0,
    fornecedores: 0,
    clientes: 0,
    lotes: 0,
    compras: 0,
    vendas: 0,
    usuarios: 0,
  });

  // estados para erro geral e indicador de carregamento
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  // ao montar o componente carrega os dados do dashboard
  useEffect(() => {
    carregarDados();
  }, []);

  // função auxiliar que tenta contar registros de uma rota
  async function contarSeguro(path) {
    try {
      const resp = await apiFetch(path);
      if (!resp.ok) return 0;

      const data = await resp.json();
      // se a API retorna um array, conta pelo length
      if (Array.isArray(data)) return data.length;
      // Se a API retorna um objeto com total, usa esse campo
      if (data && typeof data.total === "number") return data.total;
      return 0;
    } catch (e) {
      console.error(`Erro ao contar em ${path}`, e);
      return 0;
    }
  }

  // carrega as contagens gerais e os dados especificos dos gráficos
  async function carregarDados() {
    setCarregando(true);
    setErro("");

    try {
      // dispara todas as contagens em paralelo
      const [
        animais,
        fornecedores,
        clientes,
        lotes,
        compras,
        vendas,
        usuarios,
      ] = await Promise.all([
        contarSeguro("/animais"),
        contarSeguro("/fornecedores"),
        contarSeguro("/clientes"),
        contarSeguro("/lotes"),
        contarSeguro("/compras"),
        contarSeguro("/vendas"),
        contarSeguro("/usuarios"),
      ]);

      // atualiza os cards da visão geral
      setEstatisticas({
        animais,
        fornecedores,
        clientes,
        lotes,
        compras,
        vendas,
        usuarios,
      });

      // dados reais para os gráficos
      const respGraficos = await apiFetch("/dashboard/animais");
      if (!respGraficos.ok) {
        const erroResp = await respGraficos.json().catch(() => null);
        const msg =
          erroResp?.erro ||
          erroResp?.message ||
          "Erro ao carregar dados dos gráficos.";
        throw new Error(msg);
      }

      const dadosGraficos = await respGraficos.json();
      setGraficos({
        porRaca: dadosGraficos.porRaca || [],
        porIdade: dadosGraficos.porIdade || [],
        porSexo: dadosGraficos.porSexo || [],
      });
    } catch (e) {
      console.error(e);
      setErro(e.message || "Erro ao carregar dados do dashboard.");
    } finally {
      setCarregando(false);
    }
  }

  // renderiza um gráfico de pizza genérico, recebendo dados e título
  function renderPie(data, titulo) {
    // se não houver dados, mostra mensagem em vez do gráfico
    if (!data || data.length === 0) {
      return (
        <Paper
          sx={{
            flex: "1 1 340px",
            maxWidth: 460,
            p: 2,
            height: 380,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography variant="body1" color="text.secondary">
            Ainda não há dados suficientes para este gráfico.
          </Typography>
        </Paper>
      );
    }

    return (
      <Paper
        sx={{
          flex: "1 1 340px",
          maxWidth: 460,   
          p: 2,
          height: 380,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography variant="h6" align="center" gutterBottom>
          {titulo}
        </Typography>

         {/* container responsivo para o PieChart */}
        <Box
          sx={{
            flex: 1,
            width: "100%",
            minHeight: 0,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius="70%"
                labelLine={false}
                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`${value}`, name]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </Paper>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom align="center">
        Composição do confinamento
      </Typography>

      {erro && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {erro}
        </Alert>
      )}

      {carregando && (
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <CircularProgress />
        </Box>
      )}

      {/* LINHA DOS GRÁFICOS */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          alignItems: "stretch",
          mb: 3,
        }}
      >
        {renderPie(graficos.porRaca, "Composição por raça")}
        {renderPie(graficos.porIdade, "Composição por idade")}
        {renderPie(graficos.porSexo, "Composição por sexo")}
      </Box>

      {/* VISÃO GERAL */}
      <Typography variant="h6" gutterBottom>
        Visão geral do sistema
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        {[
          ["Animais cadastrados", estatisticas.animais],
          ["Lotes", estatisticas.lotes],
          ["Fornecedores", estatisticas.fornecedores],
          ["Clientes", estatisticas.clientes],
          ["Compras", estatisticas.compras],
          ["Vendas", estatisticas.vendas],
          ["Usuários do sistema", estatisticas.usuarios],
        ].map(([label, value]) => (
          <Paper
            key={label}
            sx={{
              flex: "1 1 200px",
              maxWidth: 260,
              p: 2,
            }}
          >
            <Typography variant="subtitle2" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="h5">{value}</Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
