const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.registrar = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        // Encriptamos la contraseña por seguridad
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const nuevoUsuario = await User.create({
            nombre,
            email,
            password: hashedPassword
        });
        
        res.status(201).json({ status: "success", data: nuevoUsuario });
    } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await User.findOne({ where: { email } });
        
        if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
            return res.status(401).json({ message: "Credenciales inválidas" });
        }

        // Generamos el token JWT (Requerimiento Módulo 8)
        const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        
        res.json({ status: "success", token });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
};