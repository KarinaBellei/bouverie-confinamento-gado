const express = require("express");
const ClienteController = require("../controllers/ClienteController");
const { requireAuth, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// rotas de clientes: apenas administrador
router.use(requireAuth);
router.use(requireAdmin);

router.get("/", ClienteController.listar);
router.get("/:id", ClienteController.buscar);
router.post("/", ClienteController.criar);
router.put("/:id", ClienteController.atualizar);
router.delete("/:id", ClienteController.deletar);

module.exports = router;
