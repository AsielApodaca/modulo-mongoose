// daos/VentaDAO.js - Versión sin transacciones
import Venta from '../models/Venta.js';
import ProductoDAO from './ProductoDAO.js';

class VentaDAO {
    // Crear una nueva venta 
    static async crearVenta(ventaData) {
        try {
            // Validar stock antes de crear la venta
            for (const producto of ventaData.productos) {
                const productoDB = await ProductoDAO.obtenerProductoPorId(producto.productoId);
                
                if (!productoDB) {
                    throw new Error(`Producto con ID ${producto.productoId} no encontrado`);
                }
                
                if (productoDB.cantidad < producto.cantidadVendida) {
                    throw new Error(`Stock insuficiente para el producto: ${productoDB.nombre}`);
                }
            }

            // Crear la venta
            const venta = new Venta(ventaData);
            const ventaGuardada = await venta.save();

            // Actualizar stock de productos
            for (const producto of ventaData.productos) {
                await ProductoDAO.actualizarStock(
                    producto.productoId, 
                    producto.cantidadVendida
                );
            }

            return await this.obtenerVentaPorId(ventaGuardada._id);
        } catch (error) {
            throw new Error(`Error al crear venta: ${error.message}`);
        }
    }

    // Eliminar venta
    static async eliminarVenta(id) {
        try {
            // Obtener la venta primero para restaurar stock
            const venta = await Venta.findById(id);
            
            if (!venta) {
                throw new Error('Venta no encontrada');
            }

            // Restaurar stock de productos
            for (const producto of venta.productos) {
                await ProductoDAO.actualizarStock(
                    producto.productoId,
                    -producto.cantidadVendida
                );
            }

            // Eliminar la venta
            return await Venta.findByIdAndDelete(id);
        } catch (error) {
            throw new Error(`Error al eliminar venta: ${error.message}`);
        }
    }

    static async obtenerVentaPorId(id) {
        try {
            return await Venta.findById(id)
                .populate('productos.productoId', 'nombre precio cantidad');
        } catch (error) {
            throw new Error(`Error al obtener venta: ${error.message}`);
        }
    }

    static async obtenerTodasLasVentas() {
        try {
            return await Venta.find({})
                .populate('productos.productoId', 'nombre precio')
                .sort({ createdAt: -1 });
        } catch (error) {
            throw new Error(`Error al obtener ventas: ${error.message}`);
        }
    }

    static async actualizarVenta(id, updateData) {
        try {
            return await Venta.findByIdAndUpdate(
                id,
                updateData,
                { new: true, runValidators: true }
            ).populate('productos.productoId', 'nombre precio');
        } catch (error) {
            throw new Error(`Error al actualizar venta: ${error.message}`);
        }
    }
}

export default VentaDAO;