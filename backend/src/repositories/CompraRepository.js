const sequelize = require("../database");
const { compra } = sequelize.models;

class CompraRepository {
	static async findAll() {
		return await compra.findAll();
	}

	static async findById(id) {
		return await compra.findByPk(id);
	}

	static async create(data) {
		return await compra.create(data);
	}

	static async update(id, data) {
		return await compra.update(data, { where: { id_compra: id } });
	}

	static async delete(id) {
		return await compra.destroy({ where: { id_compra: id } });
	}
}

module.exports = CompraRepository;
