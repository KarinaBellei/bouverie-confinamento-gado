const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Compra = sequelize.define("compra", {
		id_compra: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		data_compra: {
			type: DataTypes.DATE,
			allowNull: false,
		},
		id_fornecedor: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	});

	return Compra;
};
