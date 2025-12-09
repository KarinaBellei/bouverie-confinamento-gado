const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Animal = sequelize.define("animal", {
		brinco: {
			type: DataTypes.INTEGER,
			primaryKey: true,
		},
		idade_meses: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
		sexo: {
			type: DataTypes.STRING(10),
			allowNull: true,
		},
		raca: {
			type: DataTypes.STRING(30),
			allowNull: true,
		},
		peso_kg: {
			type: DataTypes.DECIMAL(8, 3),
			allowNull: false,
		},
		status_animal: {
			type: DataTypes.STRING(10),
			allowNull: false,
			defaultValue: "Confinado",
			validate: {
				isIn: [["Confinado", "Vendido", "Morto"]],
			},
		},
		data_ultima_pesagem: {
			type: DataTypes.DATE,
			allowNull: true,
		},
		valor_venda_animal: {
			type: DataTypes.DECIMAL(10, 2),
			allowNull: true,
		},
		valor_compra_animal: {
			type: DataTypes.DECIMAL(10, 2),
			allowNull: false,
		},
		id_lote: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		id_compra: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
		id_venda: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
	});

	return Animal;
};
