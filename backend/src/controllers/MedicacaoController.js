const MedicacaoService = require("../services/MedicacaoService");

class MedicacaoController {
	static async listar(req, res) {
		try {
			const dados = await MedicacaoService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await MedicacaoService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await MedicacaoService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await MedicacaoService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Medicação atualizada com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await MedicacaoService.deletar(req.params.id);
			return res.json({ mensagem: "Medicação removida com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = MedicacaoController;
