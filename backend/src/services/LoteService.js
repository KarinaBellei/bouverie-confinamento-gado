const LoteRepository = require("../repositories/LoteRepository");

class LoteService {
	static async listarTodos() {
		return await LoteRepository.findAll();
	}

	static async buscarPorId(id) {
		const lote = await LoteRepository.findById(id);
		if (!lote) throw new Error("Lote não encontrado.");
		return lote;
	}

	static async criar(dados) {
		if (!dados.nome) throw new Error("Nome é obrigatório.");
		if (!dados.tipo) throw new Error("Tipo é obrigatório.");
		if (!["Pasto", "Baia"].includes(dados.tipo)) {
			throw new Error("O tipo deve ser 'Pasto' ou 'Baia'.");
		}
		if (!dados.data_criacao) {
			throw new Error("A data de criação é obrigatória.");
		}

		// status não precisa ser enviado porque tem default = "Ativo"

		return await LoteRepository.create(dados);
	}

	static async atualizar(id, dados) {
		await this.buscarPorId(id);

		if (dados.tipo && !["Pasto", "Baia"].includes(dados.tipo)) {
			throw new Error("O tipo deve ser 'Pasto' ou 'Baia'.");
		}

		if (dados.status_lote && !["Ativo", "Encerrado"].includes(dados.status_lote)) {
			throw new Error("O status deve ser 'Ativo' ou 'Encerrado'.");
		}

		return await LoteRepository.update(id, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await LoteRepository.delete(id);
	}
}

module.exports = LoteService;
