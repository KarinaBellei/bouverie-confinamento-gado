import { Box, Paper, Typography } from "@mui/material";

export default function Compras() {
  return (
    // container geral da página com espaçamento interno
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h5"
        align="center"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        Compras de animais
      </Typography>

      {/* card central onde ficam as explicações da tela */}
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
          Esta é uma versão simplificada da tela de <strong>Compras</strong>.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          No escopo atual do trabalho integrador, esta tela foi criada apenas
          para demonstrar a navegação e o layout do sistema. A funcionalidade
          completa de cadastro de compras ainda será desenvolvida.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Somente administradores poderão acessar essa tela. Na versão final,
          além de cadastrar no banco de dados tanto as informações da{" "}
          <strong>compra</strong> quanto os dados detalhados do{" "}
          <strong>animal</strong> comprado (brinco, raça, sexo, peso, idade,
          lote de destino, valor por animal e demais informações de manejo),
          essa página também contará com um botão{" "}
          <strong>&quot;Listar compras&quot;</strong>. Ao acionar esse botão,
          será exibida uma listagem semelhante à utilizada na tela de cadastro
          de lote, onde as compras registradas poderão ser visualizadas,
          filtradas (por ID, fornecedor e data), editadas e excluídas. Nessa
          listagem devem aparecer campos como código da compra, data,
          fornecedor, quantidade de animais e valor total da compra.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {" "}
          A implementação real, com regras de negócio completas e vínculo entre
          compras e animais, será feita em uma etapa futura.
        </Typography>
      </Paper>
    </Box>
  );
}
