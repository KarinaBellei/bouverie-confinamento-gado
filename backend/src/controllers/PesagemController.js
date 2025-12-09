const PesagemService = require("../services/PesagemService");

class PesagemController {
	static async listar(req, res) {
		try {
			const dados = await PesagemService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await PesagemService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await PesagemService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await PesagemService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Pesagem atualizada com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await PesagemService.deletar(req.params.id);
			return res.json({ mensagem: "Pesagem removida com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = PesagemController;
