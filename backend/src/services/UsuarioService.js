const UsuarioRepository = require("../repositories/UsuarioRepository");
const jwt = require("jsonwebtoken");

class UsuarioService {
	// Lista simples para a tabela de usuários
	static async listarTodos() {
		return await UsuarioRepository.findAll();
	}

	// Busca um usuário pelo ID, já tratando o "não encontrado"
	static async buscarPorId(id) {
		const user = await UsuarioRepository.findById(id);
		if (!user) throw new Error("Usuário não encontrado.");
		return user;
	}

	static async criar(dados) {
		// Normaliza strings (tira espaços antes/depois)
		dados.nome_usuario = (dados.nome_usuario || "").trim();
		dados.login_usuario = (dados.login_usuario || "").trim();
		dados.tipo_usuario = (dados.tipo_usuario || "").trim();
		if (dados.senha_hash !== undefined) {
			dados.senha_hash = (dados.senha_hash || "").trim();
		}

		// nome obrigatório
		if (!dados.nome_usuario) {
			throw new Error("O nome do usuário é obrigatório.");
		}

		// login obrigatório
		if (!dados.login_usuario) {
			throw new Error("O login do usuário é obrigatório.");
		}

		// tipo obrigatório
		if (!dados.tipo_usuario) {
			throw new Error("O tipo de usuário é obrigatório.");
		}

		// valida tipo como está no model (sem acento em Funcionario)
		if (!["Administrador", "Funcionario"].includes(dados.tipo_usuario)) {
			throw new Error("Tipo de usuário inválido.");
		}

		// senha obrigatória (campo senha_hash guarda a senha em texto normal)
		if (!dados.senha_hash) {
			throw new Error("Senha é obrigatória.");
		}

		// garantir login único na criação
		const existente = await UsuarioRepository.findByLogin(dados.login_usuario);
		if (existente) {
			throw new Error("Já existe um usuário com este login.");
		}

		// NÃO gera hash só grava a senha como veio em dados.senha_hash
		return await UsuarioRepository.create(dados);
	}

	static async login(login, senha) {
		const user = await UsuarioRepository.findByLogin(login);
		if (!user) throw new Error("Usuário não encontrado.");

		// compara senha digitada com o campo senha_hash do banco (texto normal)
		if (senha !== user.senha_hash) {
			throw new Error("Senha inválida.");
		}

		// dados que vão dentro do token
		const usuarioPayload = {
			id_usuario: user.id_usuario,
			nome_usuario: user.nome_usuario,
			login_usuario: user.login_usuario,
			tipo_usuario: user.tipo_usuario,
		};

		// gera o token JWT
		const token = jwt.sign(
			usuarioPayload,
			process.env.JWT_SECRET || "segredo_bouverie",
			{ expiresIn: "8h" }
		);

		// devolve token + dados do usuário pro frontend
		return { token, usuario: usuarioPayload };
	}

	static async atualizar(id, dados) {
		// Garante que o usuário existe antes de atualizar
		const usuarioAtual = await this.buscarPorId(id);

		// Converte id para número para comparar com o id_usuario do banco
		const idNum = Number(id);

		// Normaliza strings se vierem no payload
		if (dados.nome_usuario !== undefined) {
			dados.nome_usuario = (dados.nome_usuario || "").trim();
		}
		if (dados.login_usuario !== undefined) {
			dados.login_usuario = (dados.login_usuario || "").trim();
		}
		if (dados.tipo_usuario !== undefined) {
			dados.tipo_usuario = (dados.tipo_usuario || "").trim();
		}
		if (dados.senha_hash !== undefined) {
			// se vier string vazia, ignora alteração de senha
			if (!dados.senha_hash) {
				delete dados.senha_hash;
			} else {
				dados.senha_hash = dados.senha_hash.trim();
			}
		}

		// nome se enviado
		if (dados.nome_usuario !== undefined && !dados.nome_usuario) {
			throw new Error("O nome do usuário não pode ser vazio.");
		}

		// login se enviado
		if (dados.login_usuario !== undefined) {
			if (!dados.login_usuario) {
				throw new Error("O login do usuário não pode ser vazio.");
			}

			// verificar se o novo login já existe em OUTRO usuário
			const existente = await UsuarioRepository.findByLogin(dados.login_usuario);

			// aqui usamos idNum para não cair no problema de "4" (string) != 4 (number)
			if (existente && existente.id_usuario !== idNum) {
				throw new Error("Já existe outro usuário com este login.");
			}
		}

		// tipo de usuário, se enviado
		if (dados.tipo_usuario) {
			if (!["Administrador", "Funcionario"].includes(dados.tipo_usuario)) {
				throw new Error("Tipo de usuário inválido.");
			}
		}

		// Se nada vier no payload, evita update vazio
		if (
			dados.nome_usuario === undefined &&
			dados.login_usuario === undefined &&
			dados.tipo_usuario === undefined &&
			dados.senha_hash === undefined
		) {
			throw new Error("Nada para atualizar.");
		}

		return await UsuarioRepository.update(usuarioAtual.id_usuario, dados);
	}

	static async deletar(id) {
		await this.buscarPorId(id);
		return await UsuarioRepository.delete(id);
	}
}

module.exports = UsuarioService;

