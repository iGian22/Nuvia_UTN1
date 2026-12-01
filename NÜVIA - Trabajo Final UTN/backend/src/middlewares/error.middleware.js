
export function notFound(req, res, next) {
  const error = new Error(
    `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  );

  error.status = 404;
  next(error);
}

export function errorHandler(error, req, res, next) {
  console.error(error);

  // Registro duplicado en MongoDB
  if (error.code === 11000) {
    return res.status(409).json({
      message: 'Ya existe un registro con esos datos.'
    });
  }

  // Error de validación de Mongoose
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map(
      (item) => item.message
    );

    return res.status(422).json({
      message: 'Los datos proporcionados no son válidos.',
      errors
    });
  }

  // Identificador de MongoDB inválido
  if (error.name === 'CastError') {
    return res.status(400).json({
      message: 'El identificador o dato proporcionado no es válido.'
    });
  }

  // Error de JSON mal formado
  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    'body' in error
  ) {
    return res.status(400).json({
      message: 'El formato de los datos enviados no es válido.'
    });
  }

  const status = error.status || 500;

  // Evitar exponer detalles internos en producción
  const message =
    status >= 500 && process.env.NODE_ENV === 'production'
      ? 'Error interno del servidor.'
      : error.message || 'Error interno del servidor.';

  return res.status(status).json({
    message
  });
}
