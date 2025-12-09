const jwt = require("jsonwebtoken");

// Middleware que verifica se o usuário está autenticado
function requireAuth(req, res, next) {
  // pega o header "Authorization" que deve vir como: Bearer <token>
  const authHeader = req.headers.authorization;

  // se não tiver token no header, bloqueia a requisição
  if (!authHeader) {
    return res.status(401).json({ erro: "Token não enviado." });
  }

  // divide o header em duas partes: "Bearer" e o token em si
  const [tipo, token] = authHeader.split(" ");

  // valida o formato: precisa ser "Bearer <token>"
  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ erro: "Formato de token inválido." });
  }

  try {
    // verifica se o token é válido e não foi adulterado
    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET || "segredo_bouverie"
    );

    // coloca os dados do usuário dentro de req.user
    req.user = payload;

    // libera a execução da rota
    next();
  } catch (err) {
    // se o token estiver inválido ou expirado, bloqueia a requisição
    return res.status(401).json({ erro: "Token inválido ou expirado." });
  }
}

// Middleware que verifica se o usuário autenticado é administrador
function requireAdmin(req, res, next) {
  // só pode checar se é admin se o usuário já estiver autenticado
  if (!req.user) {
    return res.status(401).json({ erro: "Não autenticado." });
  }

  // verifica a permissão guardada no payload do token
  if (req.user.tipo_usuario !== "Administrador") {
    return res.status(403).json({ erro: "Apenas administradores." });
  }

  // usuário é admin → rota liberada
  next();
}

module.exports = { requireAuth, requireAdmin };
