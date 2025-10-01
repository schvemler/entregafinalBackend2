
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    categoria: { type: String, required: true },
    disponible: { type: Boolean, default: true },
    descripcion: { type: String, default: "" }, 
    stock: { type: Number, default: 0 }, 
   
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;