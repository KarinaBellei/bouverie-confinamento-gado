const express = require("express");
const DashboardController = require("../controllers/DashboardController");
const { requireAuth } = require("../middlewares/authMiddleware");

const router = express.Router();

// Rotas do dashboard: qualquer usuário autenticado pode acessar
router.use(requireAuth);

// Estatísticas dos animais para os gráficos do dashboard
router.get("/animais", DashboardController.resumoAnimais);

module.exports = router;
