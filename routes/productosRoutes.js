const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');


router.get('/', productosController.obtenerProductos);
router.get('/:id', productosController.obtenerProductoPorId);
router.post('/', productosController.agregarProducto);
router.put('/:id', productosController.modificarProducto);
router.delete('/:id', productosController.eliminarProducto);

module.exports = router;