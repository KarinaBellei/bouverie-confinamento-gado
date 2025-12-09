const FornecedorService = require("../services/FornecedorService");

class FornecedorController {
	static async listar(req, res) {
		try {
			const dados = await FornecedorService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await FornecedorService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await FornecedorService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await FornecedorService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Fornecedor atualizado com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await FornecedorService.deletar(req.params.id);
			return res.json({ mensagem: "Fornecedor removido com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = FornecedorController;
