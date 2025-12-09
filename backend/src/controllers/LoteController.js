const LoteService = require("../services/LoteService");

class LoteController {
	static async listar(req, res) {
		try {
			const dados = await LoteService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await LoteService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await LoteService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await LoteService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Lote atualizado com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await LoteService.deletar(req.params.id);
			return res.json({ mensagem: "Lote removido com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = LoteController;
