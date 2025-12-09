const CompraRepository = require("../repositories/CompraRepository");
const FornecedorService = require("./FornecedorService");

class CompraService {
	static async listarTodos() {
		return await CompraRepository.findAll();
	}

	static async buscarPorId(id) {
		const compra = await CompraRepository.findById(id);
		if (!compra) throw new Error("Compra não encontrada.");
		return compra;
	}

	static async criar(dados) {
		if (!dados.data_compra) throw new Error("Data da compra é obrigatória.");
		if (!dados.id_fornecedor) throw new Error("Fornecedor é obrigatório.");

		await FornecedorService.buscarPorId(dados.id_fornecedor); // Verifica se o fornecedor existe

		return await CompraRepository.create(dados);
	}

	static async atualizar(id, dados) {
		await this.buscarPorId(id);
		return await CompraRepository.update(id, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await CompraRepository.delete(id);
	}
}

module.exports = CompraService;
