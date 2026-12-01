# Matriz de requisitos UTN

| Requisito | Estado | Evidencia |
|---|---|---|
| React responsivo | Implementado | React + Vite; CSS incluye breakpoints para escritorio, tablet y móviles hasta 320 px. Verificar visualmente los anchos requeridos antes de entregar. |
| Express | Implementado | API Node.js + Express. |
| MongoDB/MySQL | Implementado con MongoDB | Mongoose, conexión y modelos User, Event y Category. |
| Arquitectura por capas | Implementado | `routes`, `controllers`, `services` y `repositories` separados. |
| Middlewares | Implementado | Autenticación JWT, autorización de administrador, validación, Helmet, CORS y manejo centralizado de errores. |
| bcrypt | Implementado | Hash de contraseñas con 12 rondas. |
| JWT con expiración | Implementado | Bearer token; `JWT_EXPIRES_IN` configurable (predeterminado: 1 día). |
| Verificación email | Implementado | Token aleatorio guardado como hash, vencimiento de 24 horas y envío con Nodemailer. SMTP requiere credenciales; en desarrollo sin SMTP el enlace aparece en la consola. |
| CRUD de eventos | Implementado | Listado, detalle, creación, edición y borrado. Las escrituras requieren sesión y solo el propietario edita o elimina. |
| Categorías relacionadas | Implementado | CRUD en API y pantalla de crear/editar/eliminar; las escrituras requieren rol `admin`; no se permite borrar categorías con eventos asociados. |
| Pantallas y rutas protegidas | Implementado | Registro, login, verificación, listado/detalle de eventos, formularios y gestión de categorías. Rutas de gestión requieren sesión; la API aplica autorización. |
| README y Postman | Incluidos | Documentación general, frontend y backend; colección con flujos de auth, categorías y eventos. |
| Build y pruebas automatizadas | Pendiente de ejecutar | El paquete no contiene una suite de pruebas del proyecto. Ejecutar `npm run build` en frontend y verificar manualmente los flujos. |
| Despliegue | Pendiente si la consigna lo exige | No se incluyeron URLs públicas. |

## Preparación para la entrega

- No distribuir `.env`; usar `.env.example` como plantilla y credenciales propias fuera del ZIP.
- Instalar dependencias con `npm install` en `backend` y `frontend`; no incluir `node_modules`.
- Asignar el rol `admin` de forma manual a una cuenta de confianza. Ver el procedimiento en `backend/README.md`.
- La fecha de finalización, cuando se informa, debe ser posterior a la fecha de inicio.
- La matriz describe el código fuente; los flujos reales de MongoDB, SMTP y diseño responsivo requieren prueba en el entorno de entrega.
