
const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); 


router.get('/', async (req, res) => {
    const { limit = 10, page = 1, sort, query } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const filter = {};
    if (query) {
        let queryValue = query;
        if (query.toLowerCase() === 'true') {
            queryValue = true;
        } else if (query.toLowerCase() === 'false') {
            queryValue = false;
        }

        filter.$or = [
            { nombre: { $regex: query, $options: 'i' } },
            { categoria: { $regex: query, $options: 'i' } }
        ];
        if (typeof queryValue === 'boolean') {
            filter.$or.push({ disponible: queryValue });
        }
    }

    const sortOptions = {};
    if (sort === 'asc') {
        sortOptions.precio = 1;
    } else if (sort === 'desc') {
        sortOptions.precio = -1;
    }

    try {
        const totalDocs = await Product.countDocuments(filter);
        const totalPages = Math.ceil(totalDocs / limitNum);

        const products = await Product.find(filter)
                                        .sort(sortOptions)
                                        .skip(skip)
                                        .limit(limitNum)
                                        .lean(); 

        
        const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`;
        const buildPaginationLink = (pageNumber) => {
            const params = new URLSearchParams();
            params.append('page', pageNumber);
            params.append('limit', limitNum);
            if (sort) params.append('sort', sort);
            if (query) params.append('query', query);
            return `${baseUrl}?${params.toString()}`;
        };

        res.render('index', {
            status: "success",
            products: products,
            totalPages: totalPages,
            prevPage: pageNum > 1 ? pageNum - 1 : null,
            nextPage: pageNum < totalPages ? pageNum + 1 : null,
            page: pageNum,
            hasPrevPage: pageNum > 1,
            hasNextPage: pageNum < totalPages,
            prevLink: pageNum > 1 ? buildPaginationLink(pageNum - 1) : null,
            nextLink: pageNum < totalPages ? buildPaginationLink(pageNum + 1) : null,
            currentLimit: limitNum,
            currentPage: pageNum,
            currentSort: sort,
            currentQuery: query
        });

    } catch (error) {
        console.error("Error al obtener productos para la vista:", error);
        res.status(500).render('error', { message: "Error al cargar los productos." });
    }
});
router.get('/:pid', async (req, res) => {
    try {
        const productId = req.params.pid;
        const product = await Product.findById(productId).lean();

        if (!product) {
            return res.status(404).render('error', { message: "Producto no encontrado." });
        }

        res.render('productDetail', {
            status: "success",
            product: product
        });

    } catch (error) {
        console.error("Error al obtener detalle del producto:", error);
        res.status(500).render('error', { message: "Error al cargar el detalle del producto." });
    }
});


module.exports = router;