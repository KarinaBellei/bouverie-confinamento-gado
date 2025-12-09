const sequelize = require("../database");
const { medicacao } = sequelize.models;

class MedicacaoRepository {
	static async findAll() {
		return await medicacao.findAll();
	}

	static async findById(id) {
		return await medicacao.findByPk(id);
	}

	static async create(data) {
		return await medicacao.create(data);
	}

	static async update(id, data) {
		return await medicacao.update(data, { where: { id_medicacao: id } });
	}

	static async delete(id) {
		return await medicacao.destroy({ where: { id_medicacao: id } });
	}
}

module.exports = MedicacaoRepository;
