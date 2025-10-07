import connectDB from './config/database.js';
import ProductoDAO from './daos/ProductoDAO.js';
import VentaDAO from './daos/VentaDAO.js';

async function ejecutarEjemplos() {
    try {
        await connectDB();
        console.log('Iniciando ejemplos de uso...\n');

        // 1. Crear productos
        console.log('1. Creando productos...');
        const producto1 = await ProductoDAO.crearProducto({
            nombre: "Laptop Gaming",
            precio: 15000,
            cantidad: 50
        });

        const producto2 = await ProductoDAO.crearProducto({
            nombre: "Mouse Gamer",
            precio: 800,
            cantidad: 100
        });

        console.log('Productos creados:', {
            laptop: producto1.nombre,
            mouse: producto2.nombre
        });

        // 2. Crear venta (ahora sin transacciones)
        console.log('\n2. Creando venta...');
        const venta = await VentaDAO.crearVenta({
            total: 30800,
            iva: 4928,
            productos: [
                {
                    productoId: producto1._id,
                    cantidadVendida: 2,
                    precioVenta: 15000,
                    subtotal: 30000
                },
                {
                    productoId: producto2._id,
                    cantidadVendida: 1,
                    precioVenta: 800,
                    subtotal: 800
                }
            ]
        });
        console.log('Venta creada exitosamente!');
        console.log('ID de venta:', venta._id);
        console.log('Total:', venta.total);

        // 3. Verificar datos
        console.log('\n3. Verificando datos...');
        const ventas = await VentaDAO.obtenerTodasLasVentas();
        console.log(`Total de ventas en sistema: ${ventas.length}`);

        const productoActualizado = await ProductoDAO.obtenerProductoPorId(producto1._id);
        console.log(`Stock actual de ${productoActualizado.nombre}: ${productoActualizado.cantidad}`);

    } catch (error) {
        console.error('Error en los ejemplos:', error.message);
        console.error('Detalle completo:', error);
    } finally {
        console.log('\nEjemplos completados');
        process.exit(0);
    }
}

ejecutarEjemplos();