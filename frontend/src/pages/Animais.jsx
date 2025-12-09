import {
  Box,
  Paper,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

export default function Animais() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h5"
        align="center"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        Pesquisa de animais
      </Typography>

      <Paper
        elevation={3}
        sx={{
          p: 3,
          maxWidth: 900,
          mx: "auto",
          borderRadius: 3,
        }}
      >
        <Typography variant="body1" sx={{ mb: 2 }}>
          Esta tela representa o módulo de{" "}
          <strong>pesquisa e gerenciamento de animais</strong> do sistema.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          O acesso a esta funcionalidade será restrito a usuários com perfil de{" "}
          <strong>administrador</strong>, que poderão consultar, revisar e
          manter atualizados os dados dos animais confinados.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Na versão completa, esta tela deve consultar o{" "}
          <strong>backend</strong>, trazendo os animais do banco de dados e
          permitindo que o administrador pesquise utilizando filtros como
          brinco, lote, status e sexo. A partir da lista de resultados, será
          possível selecionar um animal para visualizar detalhes, atualizar
          informações ou realizar a exclusão do registro quando necessário.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          No escopo atual do trabalho integrador, esta página funciona apenas
          como uma descrição da funcionalidade planejada. Ela{" "}
          <strong>não está integrada ao backend</strong>, não chama as APIs e{" "}
          <strong>não altera nem grava dados no banco</strong>. Toda a lógica de
          pesquisa, filtros, listagem e ações sobre os animais será implementada
          em uma etapa futura.
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Funcionalidades previstas para esta tela:
        </Typography>

        {/* lista dos recursos planejados para o módulo de animais */}
        <List dense>
          <ListItem>
            <ListItemText
              primary="Pesquisa com filtros"
              secondary="Busca de animais por brinco, lote, status, sexo, faixa de peso, faixa de idade e outros critérios relevantes."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="Listagem detalhada de animais"
              secondary="Exibição de informações como brinco, raça, sexo, peso, idade, lote, status atual, valor de compra, valor de venda, data da última pesagem, ID da compra e ID da venda."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="Edição de registros"
              secondary="Possibilidade de atualizar dados do animal, incluindo mudança de lote, atualização de peso, status e demais informações de manejo."
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary="Exclusão controlada"
              secondary="Permitir a exclusão de registros de animais quando apropriado, sempre com controle de acesso restrito ao administrador."
            />
          </ListItem>
        </List>
      </Paper>
    </Box>
  );
}
