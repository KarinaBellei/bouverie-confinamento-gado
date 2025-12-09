const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Lote = sequelize.define("lote", {
		id_lote: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		nome: {
			type: DataTypes.STRING(120),
			allowNull: false,
		},
		tipo: {
			type: DataTypes.STRING(10),
			allowNull: false,
			validate: {
				isIn: [["Pasto", "Baia"]],
			},
		},
		status_lote: {
			type: DataTypes.STRING(20),
			allowNull: false,
			defaultValue: "Ativo",
			validate: {
				isIn: [["Ativo", "Encerrado"]],
			},
		},
		data_criacao: {
			type: DataTypes.DATE,
			allowNull: false,
		},
		descricao: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
	});

	return Lote;
};
