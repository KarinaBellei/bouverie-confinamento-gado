const sequelize = require("../database");
const { venda } = sequelize.models;

class VendaRepository {
	static async findAll() {
		return await venda.findAll();
	}

	static async findById(id) {
		return await venda.findByPk(id);
	}

	static async create(data) {
		return await venda.create(data);
	}

	static async update(id, data) {
		return await venda.update(data, { where: { id_venda: id } });
	}

	static async delete(id) {
		return await venda.destroy({ where: { id_venda: id } });
	}
}

module.exports = VendaRepository;
