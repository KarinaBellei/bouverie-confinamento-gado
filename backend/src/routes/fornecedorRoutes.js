const express = require("express");
const FornecedorController = require("../controllers/FornecedorController");
const { requireAuth, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// rotas de fornecedores: apenas administrador
router.use(requireAuth);
router.use(requireAdmin);

router.get("/", FornecedorController.listar);
router.get("/:id", FornecedorController.buscar);
router.post("/", FornecedorController.criar);
router.put("/:id", FornecedorController.atualizar);
router.delete("/:id", FornecedorController.deletar);

module.exports = router;
