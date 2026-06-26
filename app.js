const express = require('express');
const cors = require('cors');
require('dotenv').config();

const logger = require('./middlewares/logger');
const productosRoutes = require('./routes/productosRoutes');

const app = express();


app.use(cors());
app.use(express.json()); 
app.use(logger); 


app.use('/productos', productosRoutes);


app.use((req, res, next) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});


app.use((err, req, res, next) => {
    console.error(err.stack); // Para ver el error real en la terminal
    res.status(500).json({
        mensaje: "Error interno del servidor"
    });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});