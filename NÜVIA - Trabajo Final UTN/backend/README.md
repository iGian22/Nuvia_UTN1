# EVENTLY API
## Arranque
Requisitos: Node.js 20+ y MongoDB local o Atlas.
1. `cd backend`
2. `npm install`
3. Copiar `.env.example` a `.env` y completar `MONGODB_URI`, `JWT_SECRET` (mín. 32 caracteres), `CLIENT_URL` y SMTP.
4. `npm run dev`
5. Opcional: `npm run seed` para categorías iniciales.
API: `http://localhost:4000/api`; health: `GET /api/health`.

## Endpoints
Auth:
- `POST /auth/register` body `{name,email,password}`.
- `POST /auth/verify-email` body `{token}`.
- `POST /auth/login` body `{email,password}` devuelve `{token,user}`.
- `GET /auth/me` requiere `Authorization: Bearer <token>`.

Eventos:
- `GET /events` listado; query opcional `search`, `category`, `mine=true`.
- `GET /events/:id` detalle.
- `POST /events` protegido. Campos: `title,description,location,startsAt,category`; opcionales `endsAt,coverImage`.
- `PUT /events/:id` protegido y solo propietario.
- `DELETE /events/:id` protegido y solo propietario.

Categorías:
- `GET /categories` público.
- `POST /categories` protegido; requiere rol `admin`.
- `PUT /categories/:id` y `DELETE /categories/:id` protegidos; requieren rol `admin`.

## Seguridad
bcrypt 12 rounds, JWT Bearer con expiración configurable, token de verificación aleatorio almacenado como hash y vencimiento 24 h, express-validator, CORS, Helmet y error handler.
En desarrollo, si SMTP no está configurado, el enlace se imprime en consola. Configurar Nodemailer para correo real.

### Asignar el primer administrador
Registrá y verificá la cuenta, luego en `mongosh` seleccioná la base configurada en `MONGODB_URI` y ejecutá:
```js
db.users.updateOne({ email: "tu-correo@example.com" }, { $set: { role: "admin" } })
```
Volvé a iniciar sesión para obtener un JWT con el rol actualizado. Las cuentas nuevas tienen rol `user` por defecto.

## Pendientes antes de producción
Para producción, agregar rate limit de autenticación y pruebas automatizadas. El backend verifica que la categoría exista al crear o actualizar eventos y bloquea su eliminación si tiene eventos asociados. La fecha final debe ser posterior a la inicial.
