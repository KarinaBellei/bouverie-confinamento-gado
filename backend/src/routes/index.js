const express = require("express");

const clienteRoutes = require("./clienteRoutes");
const fornecedorRoutes = require("./fornecedorRoutes");
const loteRoutes = require("./loteRoutes");
const compraRoutes = require("./compraRoutes");
const vendaRoutes = require("./vendaRoutes");
const animalRoutes = require("./animalRoutes");
const pesagemRoutes = require("./pesagemRoutes");
const medicacaoRoutes = require("./medicacaoRoutes");
const usuarioRoutes = require("./usuarioRoutes");
const dashboardRoutes = require("./dashboardRoutes"); 

const router = express.Router();

router.use("/clientes", clienteRoutes);
router.use("/fornecedores", fornecedorRoutes);
router.use("/lotes", loteRoutes);
router.use("/compras", compraRoutes);
router.use("/vendas", vendaRoutes);
router.use("/animais", animalRoutes);
router.use("/pesagens", pesagemRoutes);
router.use("/medicacoes", medicacaoRoutes);
router.use("/usuarios", usuarioRoutes);
router.use("/dashboard", dashboardRoutes);

module.exports = router;
