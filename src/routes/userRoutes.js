const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const authMiddleware = require('../middlewares/authMiddleware');
const User = require('../models/User');

// POST /api/usuarios/upload-foto (Protegida con JWT)
router.post('/upload-foto', authMiddleware, upload.single('foto'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ status: "error", message: "No se subió ningún archivo" });
        }

        // Actualizamos el registro del usuario en la base de datos (Tarea PLUS opcional)
        await User.update(
            { foto_perfil: req.file.filename },
            { where: { id: req.user.id } }
        );

        res.json({
            status: "success",
            message: "Foto de perfil actualizada correctamente",
            file: req.file.filename
        });
    } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
    }
});

module.exports = router;