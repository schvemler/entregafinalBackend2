const express = require('express');
const router = express.Router();
const { MongoClient } = require('mongodb');


const uri = "mongodb://localhost:27017";
const dbName = 'miTiendaDB';
const collectionName = 'productos';


router.use(async (req, res, next) => {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        req.db = client.db(dbName);
        req.mongoClient = client; 
        next();
    } catch (error) {
        console.error("Error al conectar a MongoDB:", error);
        res.status(500).json({ status: "error", message: "Error al conectar con la base de datos." });
    }
});


router.get('/', async (req, res) => {
    const { limit, page, sort, query } = req.query; 

   
    const pageNum = parseInt(page) || 1; 
    const limitNum = parseInt(limit) || 10; 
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
   
    const collection = req.db.collection(collectionName);

    try {
        
        const totalDocs = await collection.countDocuments(filter);
        const totalPages = Math.ceil(totalDocs / limitNum);

        
        const productos = await collection.find(filter)
                                          .sort(sortOptions)
                                          .skip(skip)
                                          .limit(limitNum)
                                          .toArray();

        
        const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`; // http://localhost:3000/api/productos

        
        const buildLink = (pageNumber) => {
            const params = new URLSearchParams();
            params.append('page', pageNumber);
            params.append('limit', limitNum);
            if (sort) params.append('sort', sort);
            if (query) params.append('query', query);
            return `${baseUrl}?${params.toString()}`;
        };

        const hasPrevPage = pageNum > 1;
        const hasNextPage = pageNum < totalPages;

        const prevLink = hasPrevPage ? buildLink(pageNum - 1) : null;
        const nextLink = hasNextPage ? buildLink(pageNum + 1) : null;

        
        res.json({
            status: "success",
            payload: productos,
            totalPages: totalPages,
            prevPage: hasPrevPage ? pageNum - 1 : null,
            nextPage: hasNextPage ? pageNum + 1 : null,
            page: pageNum,
            hasPrevPage: hasPrevPage,
            hasNextPage: hasNextPage,
            prevLink: prevLink,
            nextLink: nextLink,
        });

    } catch (error) {
        console.error("Error al obtener productos:", error);
        res.status(500).json({ status: "error", message: "Error al obtener productos." });
    } finally {
        
        if (req.mongoClient) {
            await req.mongoClient.close();
        }
    }
});

module.exports = router;