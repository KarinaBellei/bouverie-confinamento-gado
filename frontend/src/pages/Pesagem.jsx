import { useState } from "react";
import { Box, Paper, TextField, Button, Typography, Grid } from "@mui/material";
import { apiFetch } from "../auth";

export default function Pesagem() {
  // Estado para os campos do formulário
  const [form, setForm] = useState({
    brinco_animal: "",
    data_pesagem: "",
    peso_kg: "",
  });

  // Mensagens gerais da tela
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  // Atualiza campos com máscaras básicas
  function handleChange(e) {
    const { name, value } = e.target;
    let novoValor = value;

    // Brinco só aceita números com limite de 10 dígitos
    if (name === "brinco_animal") {
      novoValor = value.replace(/\D/g, "").slice(0, 10);
    }

    // Peso aceita apenas números, vírgula e ponto
    if (name === "peso_kg") {
      novoValor = value.replace(/[^0-9.,]/g, "");
    }

    setForm((prev) => ({
      ...prev,
      [name]: novoValor,
    }));
  }

  // Limpa formulário
  function limparFormulario(apagarMensagem = false) {
    setForm({
      brinco_animal: "",
      data_pesagem: "",
      peso_kg: "",
    });
    setErro("");
    if (apagarMensagem) {
      setMensagem("");
    }
  }

  // Envio do formulário com validações e chamada ao backend
  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setMensagem("");

    const brinco = form.brinco_animal.trim();
    const data = form.data_pesagem;
    const pesoStr = form.peso_kg.trim();

    // validações básicas dos campos obrigatórios
    if (!brinco) {
      setErro("Brinco do animal é obrigatório.");
      return;
    }

    if (!/^\d+$/.test(brinco)) {
      setErro("Brinco deve conter apenas números.");
      return;
    }

    if (!data) {
      setErro("Data da pesagem é obrigatória.");
      return;
    }

    if (!pesoStr) {
      setErro("Peso é obrigatório.");
      return;
    }

    // Converte o peso para número (aceitando vírgula como separador)
    const peso = parseFloat(pesoStr.replace(",", "."));
    if (!Number.isFinite(peso) || peso <= 0) {
      setErro("Informe um peso válido, maior que zero.");
      return;
    }

    // limite aproximado para NUMERIC(8,3) do banco
    if (peso > 99999.999) {
      setErro(
        "Peso informado é maior que o permitido. O valor máximo é 99999,999 Kg " +
          "(cinco dígitos antes da vírgula e até três casas decimais)."
      );
      return;
    }

    // monta o payload no formato esperado pela API
    const payload = {
      brinco_animal: parseInt(brinco, 10),
      data_pesagem: data,
      peso_kg: peso,
    };

    try {
      setCarregando(true);

      // envia os dados para o backend usando o helper apiFetch
      const resp = await apiFetch("/pesagens", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      // se a resposta não for ok trata o erro da API
      if (!resp.ok) {
        const erroResp = await resp.json().catch(() => null);
        let msg =
          erroResp?.erro || erroResp?.message || "Erro ao registrar pesagem.";
        throw new Error(msg);
      }

      await resp.json();

      // Limpa os campos e mostra mensagem de sucesso
      limparFormulario(false);
      setMensagem("Pesagem registrada com sucesso.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      let msg = err.message || "Erro ao registrar pesagem.";

      // tratamento específico para erro de estouro de campo numeric no banco
      if (msg.toLowerCase().includes("estouro de campo numeric")) {
        msg =
          "Peso informado é maior que o permitido na base de dados. " +
          "Revise o valor do peso e tente novamente.";
      }

      setErro(msg);
      setMensagem("");
    } finally {
      setCarregando(false); // sempre desliga o estado de carregamento
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Registrar pesagem de animal
      </Typography>

      <Paper
        elevation={3}
        sx={{
          p: 3,
          borderRadius: 3,
        }}
      >
        {/* Mensagem de erro geral */}
        {erro && (
          <Typography color="error" sx={{ mb: 1 }}>
            {erro}
          </Typography>
        )}

        {/* Mensagem de sucesso */}
        {mensagem && (
          <Typography color="primary" sx={{ mb: 1 }}>
            {mensagem}
          </Typography>
        )}

        {/* Formulário de pesagem */}
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Brinco do animal
              </Typography>
              <TextField
                fullWidth
                name="brinco_animal"
                value={form.brinco_animal}
                onChange={handleChange}
                placeholder="Ex: 95119"
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Data da pesagem
              </Typography>
              <TextField
                fullWidth
                type="date"
                name="data_pesagem"
                value={form.data_pesagem}
                onChange={handleChange}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Peso do animal (Kg)
              </Typography>
              <TextField
                fullWidth
                name="peso_kg"
                value={form.peso_kg}
                onChange={handleChange}
                placeholder="Ex: 450.000"
                variant="outlined"
              />
            </Grid>
          </Grid>

          {/* botões de ação do formulário */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              gap: 2,
              mt: 3,
            }}
          >
            <Button
              type="button"
              variant="outlined"
              onClick={() => limparFormulario(true)}
            >
              Limpar
            </Button>
            <Button type="submit" variant="contained" disabled={carregando}>
              {carregando ? "Salvando..." : "Salvar pesagem"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
