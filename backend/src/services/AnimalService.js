const AnimalRepository = require("../repositories/AnimalRepository");
const LoteService = require("./LoteService");
const CompraService = require("./CompraService");
const VendaService = require("./VendaService");

class AnimalService {
	static async listarTodos() {
		return await AnimalRepository.findAll();
	}

	static async buscarPorBrinco(brinco) {
		const animal = await AnimalRepository.findById(brinco);
		if (!animal) throw new Error("Animal não encontrado.");
		return animal;
	}

	static async criar(dados) {

		// validações obrigatórias
		if (!dados.brinco) throw new Error("Brinco é obrigatório.");
		if (!dados.id_lote) throw new Error("Lote é obrigatório.");
		if (!dados.id_compra) throw new Error("Compra é obrigatória.");

		if (dados.peso_kg === undefined || dados.peso_kg === null)
			throw new Error("O peso é obrigatório.");

		if (dados.valor_compra_animal === undefined || dados.valor_compra_animal === null)
			throw new Error("O valor de compra é obrigatório.");

		// valida peso > 0
		if (Number(dados.peso_kg) <= 0)
			throw new Error("O peso deve ser maior que 0.");

		// valida valor compra > 0
		if (Number(dados.valor_compra_animal) <= 0)
			throw new Error("O valor de compra deve ser maior que 0.");

		// valida valor_venda_animal se enviado
		if (dados.valor_venda_animal !== undefined && dados.valor_venda_animal !== null) {
			if (Number(dados.valor_venda_animal) <= 0)
				throw new Error("O valor de venda deve ser maior que 0.");
		}

		// valida status (se enviado)
		if (dados.status_animal) {
			const valid = ["Confinado", "Vendido", "Morto"];
			if (!valid.includes(dados.status_animal)) {
				throw new Error("Status inválido. Use: Confinado, Vendido ou Morto.");
			}
		}

		// regra: id_venda e status têm que combinar
		if (dados.id_venda && dados.status_animal !== "Vendido") {
			throw new Error("Se o animal tem id_venda, o status deve ser 'Vendido'.");
		}

		if (!dados.id_venda && dados.status_animal === "Vendido") {
			throw new Error("Animais só podem ter status 'Vendido' se id_venda estiver preenchido.");
		}

		// impede brinco duplicado
		const existente = await AnimalRepository.findById(dados.brinco);
		if (existente) throw new Error("Já existe um animal com esse brinco.");

		// valida FKs
		await LoteService.buscarPorId(dados.id_lote);
		await CompraService.buscarPorId(dados.id_compra);

		if (dados.id_venda) {
			await VendaService.buscarPorId(dados.id_venda);
		}

		return await AnimalRepository.create(dados);
	}

	static async atualizar(brinco, dados) {

		await this.buscarPorBrinco(brinco);

		// peso
		if (dados.peso_kg !== undefined) {
			if (Number(dados.peso_kg) <= 0)
				throw new Error("O peso deve ser maior que 0.");
		}

		// valor compra
		if (dados.valor_compra_animal !== undefined) {
			if (Number(dados.valor_compra_animal) <= 0)
				throw new Error("O valor de compra deve ser maior que 0.");
		}

		// valor venda
		if (dados.valor_venda_animal !== undefined && dados.valor_venda_animal !== null) {
			if (Number(dados.valor_venda_animal) <= 0)
				throw new Error("O valor de venda deve ser maior que 0.");
		}

		// valida status se enviado
		if (dados.status_animal) {
			const valid = ["Confinado", "Vendido", "Morto"];
			if (!valid.includes(dados.status_animal))
				throw new Error("Status inválido.");
		}

		// regra especial da venda
		if (dados.id_venda && dados.status_animal !== "Vendido") {
			throw new Error("Se id_venda for enviado, o status deve ser 'Vendido'.");
		}

		if (dados.status_animal === "Vendido" && !dados.id_venda) {
			throw new Error("Para status 'Vendido', id_venda é obrigatório.");
		}

		// valida FKs se enviadas (existe esse lote/compra/venda?)
		if (dados.id_lote) await LoteService.buscarPorId(dados.id_lote);
		if (dados.id_compra) await CompraService.buscarPorId(dados.id_compra);
		if (dados.id_venda) await VendaService.buscarPorId(dados.id_venda);

		return await AnimalRepository.update(brinco, dados);
	}

	static async deletar(brinco) {
		await this.buscarPorBrinco(brinco);
		return await AnimalRepository.delete(brinco);
	}
}

module.exports = AnimalService;
