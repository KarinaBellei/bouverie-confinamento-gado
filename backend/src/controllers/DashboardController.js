const DashboardService = require("../services/DashboardService");

/**
 * Controller responsável por devolver dados para o Dashboard.
 * Só trata erro e delega a lógica para o service.
 */
class DashboardController {
	static async resumoAnimais(req, res) {
		try {
			const dados = await DashboardService.resumoAnimais();
			return res.json(dados);
		} catch (e) {
			return res.status(400).json({ erro: e.message });
		}
	}
}

module.exports = DashboardController;
