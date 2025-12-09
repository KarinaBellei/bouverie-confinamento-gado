const UsuarioService = require("../services/UsuarioService");

class UsuarioController {
	static async listar(req, res) {
		try {
			const dados = await UsuarioService.listarTodos();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async buscar(req, res) {
		try {
			const dados = await UsuarioService.buscarPorId(req.params.id);
			return res.json(dados);
		} catch (e) {
			return res.status(404).json({ erro: e.message });
		}
	}

	static async criar(req, res) {
		try {
			const novo = await UsuarioService.criar(req.body);
			return res.json(novo);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async atualizar(req, res) {
		try {
			await UsuarioService.atualizar(req.params.id, req.body);
			return res.json({ mensagem: "Usuário atualizado com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async deletar(req, res) {
		try {
			await UsuarioService.deletar(req.params.id);
			return res.json({ mensagem: "Usuário removido com sucesso." });
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}

	static async login(req, res) {
		try {
			const { login, senha } = req.body;

			if (!login || !senha) {
				return res.status(400).json({ erro: "Login e senha são obrigatórios." });
			}

			const resultado = await UsuarioService.login(login, senha);
			return res.json(resultado); // { token, usuario }
		} catch (e) {
			return res.status(401).json({ erro: e.message });
		}
	}
}

module.exports = UsuarioController;
