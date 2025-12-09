const VendaService = require("../services/VendaService");

class VendaController {
	static async listar(req, res) {
		try {
			const dados = await VendaService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await VendaService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await VendaService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await VendaService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Venda atualizada com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await VendaService.deletar(req.params.id);
			return res.json({ mensagem: "Venda removida com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = VendaController;
