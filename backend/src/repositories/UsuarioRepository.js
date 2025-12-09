const sequelize = require("../database");
const { usuarios_do_sistema } = sequelize.models;

class UsuarioRepository {
	static async findAll() {
		return await usuarios_do_sistema.findAll();
	}

	static async findById(id) {
		return await usuarios_do_sistema.findByPk(id);
	}

	static async findByLogin(login) {
		return await usuarios_do_sistema.findOne({ where: { login_usuario: login } });
	}

	static async create(data) {
		return await usuarios_do_sistema.create(data);
	}

	static async update(id, data) {
		return await usuarios_do_sistema.update(data, { where: { id_usuario: id } });
	}

	static async delete(id) {
		return await usuarios_do_sistema.destroy({ where: { id_usuario: id } });
	}
}

module.exports = UsuarioRepository;
