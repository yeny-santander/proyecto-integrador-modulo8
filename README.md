# Proyecto Integrador - Módulo 8
API RESTful con autenticación JWT y subida de archivos.

## Tecnologías utilizadas
* Node.js & Express
* PostgreSQL & Sequelize (ORM)
* JSON Web Tokens (JWT) para seguridad
* Multer para gestión de archivos

## Instalación
1. Clonar el repositorio.
2. Ejecutar `npm install`.
3. Configurar el archivo `.env` con tus credenciales de PostgreSQL.
4. Ejecutar `node app.js`.

## Rutas Principales
* **POST** `/api/registrar`: Crea un nuevo usuario.
* **POST** `/api/login`: Genera un token JWT.
* **POST** `/api/usuarios/upload-foto`: Sube foto de perfil (Requiere Token).