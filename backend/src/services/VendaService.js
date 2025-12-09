const VendaRepository = require("../repositories/VendaRepository");
const ClienteService = require("./ClienteService");

class VendaService {
	static async listarTodos() {
		return await VendaRepository.findAll();
	}

	static async buscarPorId(id) {
		const venda = await VendaRepository.findById(id);
		if (!venda) throw new Error("Venda não encontrada.");
		return venda;
	}

	static async criar(dados) {
		if (!dados.data_venda) throw new Error("Data da venda é obrigatória.");
		if (!dados.id_cliente) throw new Error("Cliente é obrigatório.");

		await ClienteService.buscarPorId(dados.id_cliente); // Verifica se o cliente existe

		return await VendaRepository.create(dados);
	}

	static async atualizar(id, dados) {
		await this.buscarPorId(id);
		return await VendaRepository.update(id, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await VendaRepository.delete(id);
	}
}

module.exports = VendaService;
