const PesagemRepository = require("../repositories/PesagemRepository");
const AnimalService = require("./AnimalService");

class PesagemService {
	static async listarTodos() {
		return await PesagemRepository.findAll();
	}

	static async buscarPorId(id) {
		const pesagem = await PesagemRepository.findById(id);
		if (!pesagem) throw new Error("Pesagem não encontrada.");
		return pesagem;
	}

	static async criar(dados) {
		if (!dados.brinco_animal) throw new Error("Brinco do animal é obrigatório.");
		if (!dados.peso_kg) throw new Error("Peso é obrigatório.");
		if (!dados.data_pesagem) throw new Error("Data da pesagem é obrigatória.");

		// garante que o animal existe
		await AnimalService.buscarPorBrinco(dados.brinco_animal);

		// cria o registro da pesagem
		const novaPesagem = await PesagemRepository.create(dados);

		// atualiza o animal com o novo peso e data
		await AnimalService.atualizar(dados.brinco_animal, {
			peso_kg: dados.peso_kg,
			data_ultima_pesagem: dados.data_pesagem,
		});

		return novaPesagem;
	}

	static async atualizar(id, dados) {
		await this.buscarPorId(id);
		return await PesagemRepository.update(id, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await PesagemRepository.delete(id);
	}
}

module.exports = PesagemService;
