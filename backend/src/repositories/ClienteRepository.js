const sequelize = require("../database");
const { cliente } = sequelize.models;

class ClienteRepository {
	static async findAll() {
		return await cliente.findAll();
	}

	static async findById(id) {
		return await cliente.findByPk(id);
	}

	static async create(data) {
		return await cliente.create(data);
	}

	static async update(id, data) {
		return await cliente.update(data, { where: { id_cliente: id } });
	}

	static async delete(id) {
		return await cliente.destroy({ where: { id_cliente: id } });
	}
}

module.exports = ClienteRepository;
