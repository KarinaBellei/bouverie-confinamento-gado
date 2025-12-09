const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Fornecedor = sequelize.define("fornecedor", {
		id_fornecedor: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		nome: {
			type: DataTypes.STRING(100),
			allowNull: false,
		},
		telefone: {
			type: DataTypes.STRING(25),
			allowNull: true,
		},
		localidade: {
			type: DataTypes.STRING(120),
			allowNull: true,
		},
	});

	return Fornecedor;
};
