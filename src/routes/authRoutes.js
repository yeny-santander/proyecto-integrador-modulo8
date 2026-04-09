const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

// Rutas Públicas (Cualquiera puede entrar)
router.post('/registrar', authController.registrar);
router.post('/login', authController.login);

// Ruta Privada de ejemplo (Solo con Token JWT)
router.get('/perfil', authMiddleware, (req, res) => {
    res.json({ status: "success", message: "Bienvenido a tu perfil privado", user: req.user });
});

module.exports = router;