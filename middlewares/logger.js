const logger = (req, res, next) => {
    const ahora = new Date();
    const fecha = ahora.toLocaleDateString();
    const hora = ahora.toLocaleTimeString();
    const metodo = req.method;
    const ruta = req.originalUrl;

    console.log(`[${fecha} ${hora}] ${metodo} a la ruta: ${ruta}`);
    next();
};

module.exports = logger;