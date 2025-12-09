const express = require("express");
const MedicacaoController = require("../controllers/MedicacaoController");
const { requireAuth } = require("../middlewares/authMiddleware");

const router = express.Router();

// medicacoes: qualquer usuario logado
router.use(requireAuth);

router.get("/", MedicacaoController.listar);
router.get("/:id", MedicacaoController.buscar);
router.post("/", MedicacaoController.criar);
router.put("/:id", MedicacaoController.atualizar);
router.delete("/:id", MedicacaoController.deletar);

module.exports = router;
