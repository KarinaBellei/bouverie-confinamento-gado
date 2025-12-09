const { Sequelize } = require("sequelize");
const config = require("./config");
const cls = require("cls-hooked");

// cria o namespace para transações automáticas
const transactionNamespace = cls.createNamespace("transaction_namespace");
Sequelize.useCLS(transactionNamespace);

// inicializa o Sequelize usando objeto completo
const sequelize = new Sequelize({
	host: config.host,
	port: config.port,
	database: config.database,
	username: config.username,
	password: config.password,
	dialect: config.dialect,
	schema: config.schema,
	logging: config.logging,
	freezeTableName: config.freezeTableName,
	syncOnAssociation: config.syncOnAssociation,
	define: config.define,
});

// registra os models
const Cliente = require("./models/Cliente");
Cliente(sequelize);

const Fornecedor = require("./models/Fornecedor");
Fornecedor(sequelize);

const Lote = require("./models/Lote");
Lote(sequelize);

const Compra = require("./models/Compra");
Compra(sequelize);

const Venda = require("./models/Venda");
Venda(sequelize);

const Animal = require("./models/Animal");
Animal(sequelize);

const Pesagem = require("./models/Pesagem");
Pesagem(sequelize);

const Medicacao = require("./models/Medicacao");
Medicacao(sequelize);

const Usuario = require("./models/Usuario");
Usuario(sequelize);

// Associações (relacionamentos) entre tabelas

// Cliente 1:N Venda
sequelize.models.cliente.hasMany(sequelize.models.venda, {
	foreignKey: "id_cliente",
});
sequelize.models.venda.belongsTo(sequelize.models.cliente, {
	foreignKey: "id_cliente",
});

// Fornecedor 1:N Compra
sequelize.models.fornecedor.hasMany(sequelize.models.compra, {
	foreignKey: "id_fornecedor",
});
sequelize.models.compra.belongsTo(sequelize.models.fornecedor, {
	foreignKey: "id_fornecedor",
});

// Lote 1:N Animal
sequelize.models.lote.hasMany(sequelize.models.animal, {
	foreignKey: "id_lote",
});
sequelize.models.animal.belongsTo(sequelize.models.lote, {
	foreignKey: "id_lote",
});

// Compra 1:N Animal
sequelize.models.compra.hasMany(sequelize.models.animal, {
	foreignKey: "id_compra",
});
sequelize.models.animal.belongsTo(sequelize.models.compra, {
	foreignKey: "id_compra",
});

// Venda 1:N Animal
sequelize.models.venda.hasMany(sequelize.models.animal, {
	foreignKey: "id_venda",
});
sequelize.models.animal.belongsTo(sequelize.models.venda, {
	foreignKey: "id_venda",
});

// Animal 1:N Pesagem
sequelize.models.animal.hasMany(sequelize.models.pesagem, {
	foreignKey: "brinco_animal",
});
sequelize.models.pesagem.belongsTo(sequelize.models.animal, {
	foreignKey: "brinco_animal",
});

// Animal 1:N Medicacao
sequelize.models.animal.hasMany(sequelize.models.medicacao, {
	foreignKey: "brinco_animal",
});
sequelize.models.medicacao.belongsTo(sequelize.models.animal, {
	foreignKey: "brinco_animal",
});

module.exports = sequelize;
