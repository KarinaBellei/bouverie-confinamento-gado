const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Venda = sequelize.define("venda", {
		id_venda: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		data_venda: {
			type: DataTypes.DATE,
			allowNull: false,
		},
		id_cliente: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	});

	return Venda;
};
