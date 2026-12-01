
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { users } from '../repositories/user.repository.js';
import { newToken, hashToken } from '../utils/tokens.js';
import { sendVerification } from './email.service.js';

const safe = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role || 'user',
  isVerified: user.isVerified
});

const fail = (message, status) =>
  Object.assign(new Error(message), { status });

export const authService = {
  async register({ name, email, password }) {
    if (await users.byEmail(email)) {
      throw fail('El correo ya está registrado', 409);
    }

    const token = newToken();

    const user = await users.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      verificationTokenHash: hashToken(token),
      verificationExpiresAt: new Date(Date.now() + 86400000)
    });

    try {
      await sendVerification(user, token);
    } catch (error) {
      console.error('No se pudo enviar la verificación:', error);

      throw fail(
        'La cuenta fue creada, pero no pudimos enviar el correo de verificación. Contactá al administrador para solicitar un nuevo enlace.',
        503
      );
    }

    return {
      user: safe(user),
      message: 'Cuenta creada. Revisá tu correo para verificarla.'
    };
  },

  async verify(token) {
    const user = await User.findOne({
      verificationTokenHash: hashToken(token),
      verificationExpiresAt: { $gt: new Date() }
    }).select('+verificationTokenHash');

    if (!user) {
      throw fail('Enlace inválido o vencido', 400);
    }

    user.isVerified = true;
    user.verificationTokenHash = undefined;
    user.verificationExpiresAt = undefined;

    await user.save();

    return {
      message: 'Correo verificado. Ya podés ingresar.'
    };
  },

  async login({ email, password }) {
    const user = await users.byEmail(email);

    if (
      !user ||
      !(await bcrypt.compare(password, user.passwordHash))
    ) {
      throw fail('Credenciales incorrectas', 401);
    }

    if (!user.isVerified) {
      throw fail('Primero verificá tu correo', 403);
    }

    const token = jwt.sign(
      {
        sub: user._id.toString(),
        email: user.email,
        role: user.role || 'user'
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d'
      }
    );

    return {
      token,
      user: safe(user)
    };
  }
};
