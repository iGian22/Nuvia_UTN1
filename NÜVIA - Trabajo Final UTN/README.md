NÜVIA — Trabajo final UTN
NÜVIA es una aplicación web para descubrir y gestionar eventos. Está desarrollada con React y Vite en el frontend, y Node.js, Express y MongoDB con Mongoose en el backend.
Funcionalidades
- Registro, inicio de sesión y verificación de correo electrónico.
- Contraseñas protegidas con bcrypt y autenticación mediante JWT.
- Listado, búsqueda y detalle de eventos.
- Creación, edición y eliminación de eventos.
- Gestión de categorías relacionadas con los eventos.
- Interfaz adaptable a distintos tamaños de pantalla.
El backend organiza el código en las capas routes, controllers, services y repositories. También incluye validaciones, CORS, configuración mediante variables de entorno y manejo centralizado de errores.
Requisitos
- Docker y Docker Compose para iniciar MongoDB.
- Node.js para ejecutar el frontend y el backend.
- Una instalación local de MongoDB o Docker.
Configuración
Antes de iniciar el proyecto, configurá las variables de entorno:
- Copiá backend/.env.example como backend/.env.
- Copiá frontend/.env.example como frontend/.env.
- En backend/.env, configurá la conexión a MongoDB, JWT_SECRET con al menos 32 caracteres y la URL del frontend.
- Para enviar correos de verificación reales, configurá también las credenciales SMTP. Sin SMTP, el enlace de verificación se muestra en la consola del backend.
Iniciar MongoDB con Docker
Desde la carpeta raíz del proyecto:
docker compose up -d mongodb
Para detener MongoDB:
docker compose down
También podés usar una instalación local de MongoDB en lugar de Docker.
Iniciar el backend
En una terminal:
cd backend
npm install
npm run dev
La API queda disponible en http://localhost:4000/api y el endpoint de estado en http://localhost:4000/api/health.
Iniciar el frontend
En otra terminal:
cd frontend
npm install
npm run dev
Verificá que VITE_API_URL en frontend/.env apunte a http://localhost:4000/api.
Colección de Postman
La colección de solicitudes está en postman/EVENTLY.postman_collection.json. Importala en Postman y configurá sus variables para probar los endpoints de autenticación, eventos y categorías.
Estructura del proyecto
backend/    API y conexión con MongoDB
frontend/   Aplicación web de NÜVIA
postman/    Colección de solicitudes para la API
docs/       Matriz de requisitos UTN
Antes de compartir el proyecto
No incluyas archivos .env ni carpetas node_modules en el ZIP. Usá los archivos .env.example como plantilla para configurar el entorno.