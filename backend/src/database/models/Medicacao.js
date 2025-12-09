const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Medicacao = sequelize.define("medicacao", {
		id_medicacao: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		nome: {
			type: DataTypes.STRING(120),
			allowNull: false,
		},
		dose_ml: {
			type: DataTypes.DECIMAL(8, 2),
			allowNull: true,
		},
		motivo: {
			type: DataTypes.STRING(200),
			allowNull: true,
		},
		data_aplicacao: {
			type: DataTypes.DATE,
			allowNull: false,
		},
		brinco_animal: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	});

	return Medicacao;
};
