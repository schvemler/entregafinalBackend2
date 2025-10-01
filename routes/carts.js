
const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart'); 
const Product = require('../models/Product'); 

router.post('/', async (req, res) => {
    try {
        const newCart = await Cart.create({}); 
        res.status(201).json({ status: "success", payload: newCart });
    } catch (error) {
        console.error("Error al crear el carrito:", error);
        res.status(500).json({ status: "error", message: "Error al crear el carrito." });
    }
});
router.get('/:cid', async (req, res) => {
    try {
        const cartId = req.params.cid;
       
        const cart = await Cart.findById(cartId).populate('products.product').lean();

        if (!cart) {
            return res.status(404).json({ status: "error", message: "Carrito no encontrado." });
        }

        res.status(200).json({ status: "success", payload: cart });
    } catch (error) {
        console.error("Error al obtener el carrito:", error);
        res.status(500).json({ status: "error", message: "Error al obtener el carrito." });
    }
});
router.delete('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;

        const cart = await Cart.findById(cid);
        if (!cart) {
            return res.status(404).json({ status: "error", message: "Carrito no encontrado." });
        }

        
        const initialLength = cart.products.length;
        cart.products = cart.products.filter(item => item.product.toString() !== pid);

        if (cart.products.length === initialLength) {
            // Si la longitud no cambió, significa que el producto no estaba en el carrito
            return res.status(404).json({ status: "error", message: "Producto no encontrado en el carrito." });
        }

        await cart.save();
        res.status(200).json({ status: "success", message: "Producto eliminado del carrito exitosamente.", payload: cart });

    } catch (error) {
        console.error("Error al eliminar producto del carrito:", error);
        res.status(500).json({ status: "error", message: "Error al eliminar producto del carrito." });
    }
});


router.put('/:cid', async (req, res) => {
    try {
        const cartId = req.params.cid;
        const productsArray = req.body.products; 

        if (!Array.isArray(productsArray)) {
            return res.status(400).json({ status: "error", message: "El cuerpo de la solicitud debe contener un arreglo de productos." });
        }

        const cart = await Cart.findById(cartId);
        if (!cart) {
            return res.status(404).json({ status: "error", message: "Carrito no encontrado." });
        }
        const newProductsInCart = [];
        for (const item of productsArray) {
            if (!item.product || !item.quantity || typeof item.quantity !== 'number' || item.quantity < 1) {
                return res.status(400).json({ status: "error", message: "Cada producto en el arreglo debe tener 'product' (ID) y 'quantity' válidos." });
            }
            const productExists = await Product.findById(item.product);
            if (!productExists) {
                return res.status(404).json({ status: "error", message: `Producto con ID ${item.product} no encontrado.` });
            }
            newProductsInCart.push({ product: item.product, quantity: item.quantity });
        }

        cart.products = newProductsInCart; 
        await cart.save();

        
        const updatedCart = await Cart.findById(cartId).populate('products.product').lean();
        res.status(200).json({ status: "success", message: "Carrito actualizado exitosamente.", payload: updatedCart });

    } catch (error) {
        console.error("Error al actualizar el carrito:", error);
        res.status(500).json({ status: "error", message: "Error al actualizar el carrito." });
    }
});


router.put('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const { quantity } = req.body; 

        if (typeof quantity !== 'number' || quantity < 1) {
            return res.status(400).json({ status: "error", message: "La cantidad debe ser un número válido mayor o igual a 1." });
        }

        const cart = await Cart.findById(cid);
        if (!cart) {
            return res.status(404).json({ status: "error", message: "Carrito no encontrado." });
        }

        
        const productIndex = cart.products.findIndex(item => item.product.toString() === pid);

        if (productIndex === -1) {
            return res.status(404).json({ status: "error", message: "Producto no encontrado en el carrito." });
        }

       
        cart.products[productIndex].quantity = quantity;
        await cart.save();

        // Opcional: Popular el carrito antes de enviarlo como respuesta
        const updatedCart = await Cart.findById(cid).populate('products.product').lean();
        res.status(200).json({ status: "success", message: "Cantidad de producto actualizada exitosamente.", payload: updatedCart });

    } catch (error) {
        console.error("Error al actualizar cantidad del producto en carrito:", error);
        res.status(500).json({ status: "error", message: "Error al actualizar cantidad del producto en el carrito." });
    }
});


router.delete('/:cid', async (req, res) => {
    try {
        const cartId = req.params.cid;

        const cart = await Cart.findById(cartId);
        if (!cart) {
            return res.status(404).json({ status: "error", message: "Carrito no encontrado." });
        }

        cart.products = [];
        await cart.save();

        res.status(200).json({ status: "success", message: "Todos los productos eliminados del carrito exitosamente.", payload: cart });

    } catch (error) {
        console.error("Error al vaciar el carrito:", error);
        res.status(500).json({ status: "error", message: "Error al vaciar el carrito." });
    }
});

module.exports = router;