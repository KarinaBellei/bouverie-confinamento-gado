const express = require("express");
const LoteController = require("../controllers/LoteController");
const { requireAuth, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// rotas de lotes: apenas administrador
router.use(requireAuth);
router.use(requireAdmin);

router.get("/", LoteController.listar);
router.get("/:id", LoteController.buscar);
router.post("/", LoteController.criar);
router.put("/:id", LoteController.atualizar);
router.delete("/:id", LoteController.deletar);

module.exports = router;
