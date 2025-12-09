const ClienteService = require("../services/ClienteService");

class ClienteController {
	static async listar(req, res) {
		try {
			const dados = await ClienteService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await ClienteService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await ClienteService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await ClienteService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Cliente atualizado com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await ClienteService.deletar(req.params.id);
			return res.json({ mensagem: "Cliente removido com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = ClienteController;
