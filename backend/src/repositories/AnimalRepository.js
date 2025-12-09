const sequelize = require("../database");
const { animal } = sequelize.models;

class AnimalRepository {
	static async findAll() {
		return await animal.findAll();
	}

	static async findById(brinco) {
		return await animal.findByPk(brinco);
	}

	static async create(data) {
		return await animal.create(data);
	}

	static async update(brinco, data) {
		return await animal.update(data, { where: { brinco } });
	}

	static async delete(brinco) {
		return await animal.destroy({ where: { brinco } });
	}
}

module.exports = AnimalRepository;
