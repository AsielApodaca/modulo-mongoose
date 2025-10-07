import mongoose from 'mongoose';

const productoVendidoSchema = new mongoose.Schema({
    productoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Producto',
        required: [true, 'El ID del producto es obligatorio']
    },
    cantidadVendida: {
        type: Number,
        required: [true, 'La cantidad vendida es obligatoria'],
        min: [1, 'La cantidad vendida debe ser al menos 1']
    },
    precioVenta: {
        type: Number,
        required: [true, 'El precio de venta es obligatorio'],
        min: [0, 'El precio de venta no puede ser negativo']
    },
    subtotal: {
        type: Number,
        required: [true, 'El subtotal es obligatorio'],
        min: [0, 'El subtotal no puede ser negativo']
    }
});

const ventaSchema = new mongoose.Schema({
    total: {
        type: Number,
        required: [true, 'El total de la venta es obligatorio'],
        min: [0, 'El total no puede ser negativo']
    },
    iva: {
        type: Number,
        required: [true, 'El IVA es obligatorio'],
        min: [0, 'El IVA no puede ser negativo']
    },
    productos: [productoVendidoSchema]
}, {
    timestamps: true
});

// Middleware para validar que el subtotal sea correcto
ventaSchema.pre('save', function(next) {
    this.productos.forEach(producto => {
        const subtotalCalculado = producto.cantidadVendida * producto.precioVenta;
        if (producto.subtotal !== subtotalCalculado) {
            producto.subtotal = subtotalCalculado;
        }
    });
    next();
});

export default mongoose.model('Venta', ventaSchema);