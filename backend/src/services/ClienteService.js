const ClienteRepository = require("../repositories/ClienteRepository");

class ClienteService {
	static async listarTodos() {
		return await ClienteRepository.findAll();
	}

	static async buscarPorId(id) {
		const cliente = await ClienteRepository.findById(id);
		if (!cliente) throw new Error("Cliente não encontrado.");
		return cliente;
	}

	static async criar(dados) {
		if (!dados.nome) throw new Error("Nome é obrigatório.");
		return await ClienteRepository.create(dados);
	}

	static async atualizar(id, dados) {
		await this.buscarPorId(id);
		return await ClienteRepository.update(id, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await ClienteRepository.delete(id);
	}
}

module.exports = ClienteService;
