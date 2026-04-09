const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Aquí conectamos con el archivo anterior

const User = sequelize.define('User', {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'Users', // ¡Clave para que Postman lo encuentre!
    timestamps: true    // Crea automáticamente la fecha de creación
});

module.exports = User;