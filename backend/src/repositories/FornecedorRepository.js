const sequelize = require("../database");
const { fornecedor } = sequelize.models;

class FornecedorRepository {
	static async findAll() {
		return await fornecedor.findAll();
	}

	static async findById(id) {
		return await fornecedor.findByPk(id);
	}

	static async create(data) {
		return await fornecedor.create(data);
	}

	static async update(id, data) {
		return await fornecedor.update(data, { where: { id_fornecedor: id } });
	}

	static async delete(id) {
		return await fornecedor.destroy({ where: { id_fornecedor: id } });
	}
}

module.exports = FornecedorRepository;
