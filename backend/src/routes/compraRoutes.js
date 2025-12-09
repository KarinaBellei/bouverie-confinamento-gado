const express = require("express");
const CompraController = require("../controllers/CompraController");
const { requireAuth, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// rotas de compras de animais: apenas administrador
router.use(requireAuth);
router.use(requireAdmin);

router.get("/", CompraController.listar);
router.get("/:id", CompraController.buscar);
router.post("/", CompraController.criar);
router.put("/:id", CompraController.atualizar);
router.delete("/:id", CompraController.deletar);

module.exports = router;
