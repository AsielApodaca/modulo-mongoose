import Producto from '../models/Producto.js';

class ProductoDAO {
    // Crear un nuevo producto
    static async crearProducto(productoData) {
        try {
            const producto = new Producto(productoData);
            return await producto.save();
        } catch (error) {
            throw new Error(`Error al crear producto: ${error.message}`);
        }
    }

    // Obtener producto por ID
    static async obtenerProductoPorId(id) {
        try {
            return await Producto.findById(id);
        } catch (error) {
            throw new Error(`Error al obtener producto: ${error.message}`);
        }
    }

    // Obtener todos los productos
    static async obtenerTodosLosProductos() {
        try {
            return await Producto.find({});
        } catch (error) {
            throw new Error(`Error al obtener productos: ${error.message}`);
        }
    }

    // Actualizar producto
    static async actualizarProducto(id, updateData) {
        try {
            return await Producto.findByIdAndUpdate(
                id, 
                updateData, 
                { new: true, runValidators: true }
            );
        } catch (error) {
            throw new Error(`Error al actualizar producto: ${error.message}`);
        }
    }

    // Eliminar producto
    static async eliminarProducto(id) {
        try {
            return await Producto.findByIdAndDelete(id);
        } catch (error) {
            throw new Error(`Error al eliminar producto: ${error.message}`);
        }
    }

    // Actualizar stock después de una venta
    static async actualizarStock(productoId, cantidadVendida) {
        try {
            return await Producto.findByIdAndUpdate(
                productoId,
                { $inc: { cantidad: -cantidadVendida } },
                { new: true, runValidators: true }
            );
        } catch (error) {
            throw new Error(`Error al actualizar stock: ${error.message}`);
        }
    }

    // Buscar productos por nombre
    static async buscarProductosPorNombre(nombre) {
        try {
            return await Producto.find({
                nombre: { $regex: nombre, $options: 'i' }
            });
        } catch (error) {
            throw new Error(`Error al buscar productos: ${error.message}`);
        }
    }

    // Obtener productos con stock bajo
    static async obtenerProductosStockBajo(limite = 10) {
        try {
            return await Producto.find({
                cantidad: { $lte: limite }
            });
        } catch (error) {
            throw new Error(`Error al obtener productos con stock bajo: ${error.message}`);
        }
    }
}

export default ProductoDAO;