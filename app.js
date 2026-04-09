const express = require('express');
require('dotenv').config();
const sequelize = require('./src/config/db'); // Conexión a la base de datos

const app = express();

// 1. Middlewares (Configuraciones iniciales)
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// 2. Importar Rutas
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');

// 3. Usar Rutas
app.use('/api', authRoutes);
app.use('/api/usuarios', userRoutes);

// 4. Arrancar Servidor y Sincronizar Base de Datos
const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    try {
        // Verifica la conexión
        await sequelize.authenticate();
        
        // Crea las tablas en PostgreSQL si no existen (Usa { alter: true } solo si cambias el modelo)
        await sequelize.sync(); 

        console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
        console.log('✅ Sequelize ha sincronizado las tablas correctamente.');
    } catch (error) {
        console.error('❌ Error al iniciar el proyecto:', error.message);
    }
});