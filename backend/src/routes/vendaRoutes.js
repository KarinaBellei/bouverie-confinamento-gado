const express = require("express");
const VendaController = require("../controllers/VendaController");
const { requireAuth, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// rotas de vendas de animais: apenas administrador
router.use(requireAuth);
router.use(requireAdmin);

router.get("/", VendaController.listar);
router.get("/:id", VendaController.buscar);
router.post("/", VendaController.criar);
router.put("/:id", VendaController.atualizar);
router.delete("/:id", VendaController.deletar);

module.exports = router;
