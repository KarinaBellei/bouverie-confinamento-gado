const CompraService = require("../services/CompraService");

class CompraController {
	static async listar(req, res) {
		try {
			const dados = await CompraService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await CompraService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await CompraService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await CompraService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Compra atualizada com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await CompraService.deletar(req.params.id);
			return res.json({ mensagem: "Compra removida com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = CompraController;
