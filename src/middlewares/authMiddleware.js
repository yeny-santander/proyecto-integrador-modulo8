const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Sacamos el token del header

    if (!token) {
        return res.status(401).json({ status: "error", message: "Acceso denegado. No hay token." });
    }

    try {
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verificado;
        next(); // Si el token es válido, dejamos pasar al usuario
    } catch (error) {
        res.status(403).json({ status: "error", message: "Token no válido o expirado." });
    }
};