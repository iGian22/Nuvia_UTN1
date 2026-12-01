
import nodemailer from 'nodemailer';

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);

export async function sendVerification(user, token) {
  if (!process.env.CLIENT_URL) {
    throw new Error('Falta configurar CLIENT_URL');
  }

  const link = `${process.env.CLIENT_URL}/verify-email?token=${encodeURIComponent(token)}`;

  const emailConfig = [
    process.env.EMAIL_HOST,
    process.env.EMAIL_USER,
    process.env.EMAIL_PASS
  ];

  // Modo desarrollo: muestra el enlace en la terminal.
  if (emailConfig.some((value) => !value)) {
    console.log(`[DEV] Link de verificación para ${user.email}: ${link}`);
    return;
  }

  const transport = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  try {
    await transport.sendMail({
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: user.email,
      subject: 'Activá tu cuenta NÜVIA',
      html: `
        <h2>Hola ${escapeHtml(user.name)}</h2>
        <p>Gracias por registrarte en NÜVIA.</p>
        <p>
          <a href="${link}">Verificar mi correo</a>
        </p>
        <p>El enlace vence en 24 horas.</p>
      `
    });
  } catch (error) {
    console.error('Error al enviar correo de verificación:', error);
    throw new Error('No se pudo enviar el correo de verificación.');
  } finally {
    transport.close();
  }
}
