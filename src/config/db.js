const { Sequelize } = require('sequelize');
require('dotenv').config();

// Creamos la conexión usando las variables de tu archivo .env
const sequelize = new Sequelize(
    process.env.DB_NAME,     // Nombre de la base de datos
    process.env.DB_USER,     // Tu usuario (ej: postgres)
    process.env.DB_PASSWORD, // Tu contraseña
    {
        host: process.env.DB_HOST,
        dialect: 'postgres', // Le decimos que hablamos con PostgreSQL
        logging: false       // Para que no llene la consola de mensajes raros
    }
);

module.exports = sequelize;