const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Cliente = sequelize.define("cliente", {
		id_cliente: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		nome: {
			type: DataTypes.STRING(100),
			allowNull: false,
		},
		telefone: {
			type: DataTypes.STRING(20),
			allowNull: true,
		},
		localidade: {
			type: DataTypes.STRING(120),
			allowNull: true,
		},
	});

	return Cliente;
};
