const express = require("express");
const UsuarioController = require("../controllers/UsuarioController");
const { requireAuth, requireAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// CRUD de usuários: só admin logado
router.get("/", requireAuth, requireAdmin, UsuarioController.listar);
router.get("/:id", requireAuth, requireAdmin, UsuarioController.buscar);
router.post("/", requireAuth, requireAdmin, UsuarioController.criar);
router.put("/:id", requireAuth, requireAdmin, UsuarioController.atualizar);
router.delete("/:id", requireAuth, requireAdmin, UsuarioController.deletar);

// LOGIN: sem middleware
router.post("/login", UsuarioController.login);

module.exports = router;
