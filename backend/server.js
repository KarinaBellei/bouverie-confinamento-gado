require("dotenv").config();
const express = require("express");
const cors = require("cors");

const sequelize = require("./src/database/index.js");
const routes = require("./src/routes/index");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", routes);

// teste
app.get("/api/teste", (req, res) => {
	res.json({ message: "Backend funcionando" });
});

// testa conexão com o banco
sequelize
	.authenticate()
	.then(() => console.log("Conectado ao banco de dados com sucesso"))
	.catch((erro) => console.log("Erro ao conectar ao banco: " + erro));

const porta = process.env.PORT || 3001;

app.listen(porta, () => {
	console.log("Servidor rodando na porta " + porta);
});
