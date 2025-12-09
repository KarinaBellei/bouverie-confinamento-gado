const FornecedorRepository = require("../repositories/FornecedorRepository");

class FornecedorService {
	static async listarTodos() {
		return await FornecedorRepository.findAll();
	}

	static async buscarPorId(id) {
		const fornecedor = await FornecedorRepository.findById(id);
		if (!fornecedor) throw new Error("Fornecedor não encontrado.");
		return fornecedor;
	}

	static async criar(dados) {
		if (!dados.nome) throw new Error("Nome é obrigatório.");
		return await FornecedorRepository.create(dados);
	}

	static async atualizar(id, dados) {
		await this.buscarPorId(id);
		return await FornecedorRepository.update(id, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await FornecedorRepository.delete(id);
	}
}

module.exports = FornecedorService;
