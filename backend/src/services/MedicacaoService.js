const MedicacaoRepository = require("../repositories/MedicacaoRepository");
const AnimalService = require("./AnimalService");

class MedicacaoService {
	static async listarTodos() {
		return await MedicacaoRepository.findAll();
	}

	static async buscarPorId(id) {
		const medicacao = await MedicacaoRepository.findById(id);
		if (!medicacao) throw new Error("Medicação não encontrada.");
		return medicacao;
	}

	static async criar(dados) {
		if (!dados.nome) {
			throw new Error("O nome da medicação é obrigatório.");
		}

		if (!dados.data_aplicacao) {
			throw new Error("A data da aplicação é obrigatória.");
		}

		if (!dados.brinco_animal) {
			throw new Error("O brinco do animal é obrigatório.");
		}

		// 2. validação da dose
		if (dados.dose_ml !== undefined && dados.dose_ml !== null) {
			if (Number(dados.dose_ml) <= 0) {
				throw new Error("A dose deve ser maior que 0.");
			}
		}

		// 3. validação da FK (garantir que o animal existe)
		await AnimalService.buscarPorBrinco(dados.brinco_animal);

		// 4. criar a medicação
		return await MedicacaoRepository.create(dados);
	}

	static async atualizar(id, dados) {
		await this.buscarPorId(id);

		// valida nome se enviado
		if (dados.nome !== undefined && !dados.nome) {
			throw new Error("O nome da medicação não pode ser vazio.");
		}

		// valida data_aplicacao se enviada
		if (dados.data_aplicacao !== undefined && !dados.data_aplicacao) {
			throw new Error("A data da aplicação não pode ser vazia.");
		}

		// valida dose se enviada
		if (dados.dose_ml !== undefined && dados.dose_ml !== null) {
			if (Number(dados.dose_ml) <= 0) {
				throw new Error("A dose deve ser maior que 0.");
			}
		}

		// valida brinco se enviado
		if (dados.brinco_animal) {
			await AnimalService.buscarPorBrinco(dados.brinco_animal);
		}

		return await MedicacaoRepository.update(id, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await MedicacaoRepository.delete(id);
	}
}

module.exports = MedicacaoService;