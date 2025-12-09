const express = require("express");
const PesagemController = require("../controllers/PesagemController");
const { requireAuth } = require("../middlewares/authMiddleware");

const router = express.Router();

// pesagens: qualquer usuario logado
router.use(requireAuth);

router.get("/", PesagemController.listar);
router.get("/:id", PesagemController.buscar);
router.post("/", PesagemController.criar);
router.put("/:id", PesagemController.atualizar);
router.delete("/:id", PesagemController.deletar);

module.exports = router;
