import {
  Box,
  Paper,
  Typography,
} from "@mui/material";

export default function Vendas() {
  return (
    // Box externo para espaçamento da pagina
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h5"
        align="center"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        Vendas de animais
      </Typography>

      {/* card central com o texto explicativo da tela */}
      <Paper
        elevation={3}
        sx={{
          p: 3,
          maxWidth: 800,
          mx: "auto",
          borderRadius: 3,
        }}
      >
        <Typography variant="body1" sx={{ mb: 2 }}>
          Esta é uma versão simplificada da tela de <strong>Vendas</strong>.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          No escopo atual do trabalho integrador, esta tela foi criada apenas
          para demonstrar a navegação e o layout do sistema. A funcionalidade
          completa de registro de vendas ainda será desenvolvida.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Somente administradores poderão acessar essa tela. Na versão final,
          além de cadastrar no banco de dados tanto os dados da{" "}
          <strong>venda</strong> quanto as informações do
          <strong> animal vendido</strong>, haverá também um botão{" "}
          <strong>“Listar vendas”</strong>. Esse botão abrirá uma listagem
          semelhante à utilizada na tela de cadastro de lote, onde as vendas
          registradas poderão ser visualizadas, filtradas (por ID, cliente e
          data), editadas e excluídas. Entre os campos esperados estão: código
          da venda, data da venda, cliente, brinco do animal, peso e valor de
          venda por animal.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          A implementação real, com regras de negócio, atualização do status do
          animal e vínculos entre venda, cliente e lote, será feita em uma etapa
          futura.
        </Typography>
      </Paper>
    </Box>
  );
}
