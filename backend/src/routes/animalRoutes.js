const express = require("express");
const AnimalController = require("../controllers/AnimalController");
const { requireAuth, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// todas as rotas de animais: precisa estar logado e ser administrador
router.use(requireAuth);
router.use(requireAdmin);

router.get("/", AnimalController.listar);
router.get("/:brinco", AnimalController.buscar);
router.post("/", AnimalController.criar);
router.put("/:brinco", AnimalController.atualizar);
router.delete("/:brinco", AnimalController.deletar);

module.exports = router;
