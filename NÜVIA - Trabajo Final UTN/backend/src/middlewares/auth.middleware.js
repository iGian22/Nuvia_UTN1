
import jwt from 'jsonwebtoken';

export function authenticate(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      message: 'Autenticación requerida.'
    });
  }

  const parts = authorization.trim().split(/\s+/);

  if (parts.length !== 2 || parts[0] !== 'Bearer' || !parts[1]) {
    return res.status(401).json({
      message: 'Formato de autenticación inválido. Utilizá Bearer token.'
    });
  }

  try {
    const payload = jwt.verify(parts[1], process.env.JWT_SECRET);

    if (
      typeof payload === 'string' ||
      !payload.sub ||
      !payload.email
    ) {
      return res.status(401).json({
        message: 'Token inválido.'
      });
    }

    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role === 'admin' ? 'admin' : 'user'
    };

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token inválido o vencido.'
    });
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Se requieren permisos de administrador.' });
  }
  next();
}
