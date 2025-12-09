const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
	const Usuario = sequelize.define("usuarios_do_sistema", {
		id_usuario: {
			type: DataTypes.INTEGER,
			primaryKey: true,
			autoIncrement: true,
		},
		nome_usuario: {
			type: DataTypes.STRING(100),
			allowNull: false,
		},
		login_usuario: {
			type: DataTypes.STRING(50),
			allowNull: false,
			unique: true,
		},
		senha_hash: {
			type: DataTypes.STRING(255),
			allowNull: false,
		},
		tipo_usuario: {
			type: DataTypes.STRING(20),
			allowNull: false,
			validate: {
				isIn: [["Administrador", "Funcionario"]],
			},
		},
	});

	return Usuario;
};
