import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function Medicacao() {
  return (
    // container principal da pagina
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h5"
        align="center"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        Registro de medicação
      </Typography>

      {/* card central que contem o texto explicativo */}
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
          Esta tela é um esboço do módulo de{" "}
          <strong>registro de medicações</strong> aplicadas aos animais do
          confinamento.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          A ideia é que, na versão completa do sistema,{" "}
          <strong>administradores</strong> e<strong> funcionários</strong>{" "}
          possam acessar esta tela para registrar todas as aplicações de
          medicamentos, mantendo o histórico sanitário de cada animal.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          O usuário deverá informar o <strong>brinco do animal</strong>, e o
          sistema registrará uma nova medicação vinculada a esse animal na base
          de dados, com data da aplicação, nome do medicamento, dose e motivo do
          tratamento.
        </Typography>

        <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>
          Principais campos previstos para esta tela:
        </Typography>

        {/* lista dos campos que a tela terá na implementação real */}
        <List dense>
          <ListItem>
            <ListItemText
              primary="Brinco do animal"
              secondary="Identificação numérica do animal que recebeu a medicação."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="Nome da medicação"
              secondary="Nome do medicamento ou produto aplicado (por exemplo, vermífugo, vacina, antibiótico)."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="Dose (mL)"
              secondary="Quantidade aplicada em mililitros."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="Motivo"
              secondary="Justificativa ou observação sobre o tratamento (profilaxia, tratamento de doença específica, reforço de vacina etc.)."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="Data de aplicação"
              secondary="Data em que o medicamento foi aplicado ao animal."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="ID da medicação"
              secondary="Identificador gerado automaticamente para cada registro de medicação."
            />
          </ListItem>
        </List>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Nesta etapa do projeto, a tela é apenas informativa: ela ainda{" "}
          <strong>não está integrada ao backend</strong>, não envia dados para
          as APIs e{" "}
          <strong>não grava informações na tabela de medicação</strong>. A
          implementação real, incluindo cadastro, listagem, atualização e
          exclusão de registros de medicações por animal, será desenvolvida em
          uma versão futura do sistema.
        </Typography>
      </Paper>
    </Box>
  );
}
