const sequelize = require("../database");
const { pesagem } = sequelize.models;

class PesagemRepository {
	static async findAll() {
		return await pesagem.findAll();
	}

	static async findById(id) {
		return await pesagem.findByPk(id);
	}

	static async create(data) {
		return await pesagem.create(data);
	}

	static async update(id, data) {
		return await pesagem.update(data, { where: { id_pesagem: id } });
	}

	static async delete(id) {
		return await pesagem.destroy({ where: { id_pesagem: id } });
	}
}

module.exports = PesagemRepository;
