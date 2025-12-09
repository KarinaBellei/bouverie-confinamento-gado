const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Pesagem = sequelize.define("pesagem", {
		id_pesagem: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		data_pesagem: {
			type: DataTypes.DATE,
			allowNull: false,
		},
		peso_kg: {
			type: DataTypes.DECIMAL(8, 3),
			allowNull: false,
		},
		brinco_animal: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	});

	return Pesagem;
};
