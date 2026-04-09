const multer = require('multer');
const path = require('path');

// Configuración de almacenamiento
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Los archivos irán a la carpeta uploads que ya tienes
    },
    filename: (req, file, cb) => {
        // Nombre único: fecha + nombre original
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// Filtro para que solo acepte imágenes (Requerimiento de validación de tipo)
const fileFilter = (req, file, cb) => {
    const tiposPermitidos = /jpeg|jpg|png/;
    const mimetype = tiposPermitidos.test(file.mimetype);
    const extname = tiposPermitidos.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
        return cb(null, true);
    }
    cb(new Error("Error: Solo se permiten imágenes (jpeg, jpg, png)"));
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 1024 * 1024 * 2 } // Límite de 2MB
});

module.exports = upload;