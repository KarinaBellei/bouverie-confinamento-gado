const sequelize = require("../database");
const { lote } = sequelize.models;

class LoteRepository {
	static async findAll() {
		return await lote.findAll();
	}

	static async findById(id) {
		return await lote.findByPk(id);
	}

	static async create(data) {
		return await lote.create(data);
	}

	static async update(id, data) {
		return await lote.update(data, { where: { id_lote: id } });
	}

	static async delete(id) {
		return await lote.destroy({ where: { id_lote: id } });
	}
}

module.exports = LoteRepository;
