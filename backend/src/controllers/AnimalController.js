const AnimalService = require("../services/AnimalService");

class AnimalController {
	static async listar(req, res) {
		try {
			const dados = await AnimalService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await AnimalService.buscarPorBrinco(req.params.brinco);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await AnimalService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await AnimalService.atualizar(req.params.brinco, req.body);
			return res.json({ mensagem: "Animal atualizado com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await AnimalService.deletar(req.params.brinco);
			return res.json({ mensagem: "Animal removido com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = AnimalController;
