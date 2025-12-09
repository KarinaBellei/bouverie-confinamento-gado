const sequelize = require("../database");

// Serviço usado só para montar os dados do Dashboard (gráficos e resumos)
class DashboardService {
	// Faz um resumo dos animais: por raça, por sexo e por faixa de idade
	static async resumoAnimais() {
		const { animal } = sequelize.models; // pego o model "animal" que o Sequelize registrou

		// Busca somente as colunas que importam para os gráficos
		const animais = await animal.findAll({
			attributes: ["raca", "sexo", "idade_meses"],
		});

		// "mapinhas" de contagem: chave = categoria, valor = quantidade
		const porRaca = {};  // ex: { Nelore: 10, Angus: 3 }
		const porSexo = {};
		const porIdade = {};

		// monta faixas de idade em meses
		function faixaIdade(idade) {
			if (idade == null) return null;
			if (idade <= 15) return "Até 15 meses";
			if (idade <= 30) return "16 a 30 meses";
			if (idade <= 50) return "31 a 50 meses";
			return "Acima de 50 meses";
		}

		// percorre todos os animais e vai somando 1 em cada contagem
		for (const registro of animais) {
			// transformo o registro do Sequelize em objeto simples
			const { raca, sexo, idade_meses } = registro.get({ plain: true });

			// conta por raça: se tiver raça, soma 1 para aquela chave
			if (raca) {
				porRaca[raca] = (porRaca[raca] || 0) + 1;
			}

			if (sexo) {
				porSexo[sexo] = (porSexo[sexo] || 0) + 1;
			}

			const faixa = faixaIdade(idade_meses);
			if (faixa) {
				porIdade[faixa] = (porIdade[faixa] || 0) + 1;
			}
		}

		// função genérica: transforma { chave: valor } em [{ name, value }]
		// esse é o formato que a biblioteca de gráficos (Recharts) usa
		const mapToArray = (obj) => Object.entries(obj).map(([name, value]) => ({ name, value }));

		// devolve tudo pronto para o controller mandar para o dashboard
		return {
			porRaca: mapToArray(porRaca),
			porSexo: mapToArray(porSexo),
			porIdade: mapToArray(porIdade),
		};
	}
}

module.exports = DashboardService;
