const db = require('../database/conexion');


const obtenerProductos = async (req, res, next) => {
    try {
        const [rows] = await db.query('SELECT * FROM productos');
        res.json(rows);
    } catch (error) {
        next(error); 
    }
};


const obtenerProductoPorId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }
        res.json(rows[0]);
    } catch (error) {
        next(error);
    }
};


const agregarProducto = async (req, res, next) => {
    try {
        const { nombre, categoria, precio, stock } = req.body;

        
        if (!nombre || nombre.trim() === "") {
            return res.status(400).json({ mensaje: "El nombre no puede estar vacío" });
        }
        if (!categoria || categoria.trim() === "") {
            return res.status(400).json({ mensaje: "La categoría no puede estar vacía" });
        }
        if (precio === undefined || precio <= 0) {
            return res.status(400).json({ mensaje: "El precio debe ser mayor que 0" });
        }
        if (stock === undefined || stock < 0) {
            return res.status(400).json({ mensaje: "El stock debe ser mayor o igual a 0" });
        }

        await db.query(
            'INSERT INTO productos (nombre, categoria, precio, stock) VALUES (?, ?, ?, ?)',
            [nombre, categoria, precio, stock]
        );
        res.status(201).json({ mensaje: "Producto agregado con éxito" });
    } catch (error) {
        next(error);
    }
};


const modificarProducto = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { nombre, categoria, precio, stock } = req.body;

        
        const [existe] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
        if (existe.length === 0) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }

        
        if (!nombre || nombre.trim() === "") return res.status(400).json({ mensaje: "El nombre no puede estar vacío" });
        if (!categoria || categoria.trim() === "") return res.status(400).json({ mensaje: "La categoría no puede estar vacía" });
        if (precio === undefined || precio <= 0) return res.status(400).json({ mensaje: "El precio debe ser mayor que 0" });
        if (stock === undefined || stock < 0) return res.status(400).json({ mensaje: "El stock debe ser mayor o igual a 0" });

        await db.query(
            'UPDATE productos SET nombre = ?, categoria = ?, precio = ?, stock = ? WHERE id = ?',
            [nombre, categoria, precio, stock, id]
        );
        res.json({ mensaje: "Producto actualizado con éxito" });
    } catch (error) {
        next(error);
    }
};


const eliminarProducto = async (req, res, next) => {
    try {
        const { id } = req.params;
        
        const [existe] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
        if (existe.length === 0) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }

        await db.query('DELETE FROM productos WHERE id = ?', [id]);
        res.json({ mensaje: "Producto eliminado con éxito" });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    obtenerProductos,
    obtenerProductoPorId,
    agregarProducto,
    modificarProducto,
    eliminarProducto
};