const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017";
const dbName = 'miTiendaDB';
const collectionName = 'productos';

async function main() {
  const client = new MongoClient(uri);

  try {
    console.log("Conectando a MongoDB...");
    await client.connect();
    console.log("Conectado exitosamente al servidor.");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    console.log("Buscando todos los productos...");
   
    const productos = await collection.find({}).toArray();

    if (productos.length > 0) {
      console.log(`Se encontraron ${productos.length} productos:`);
     
      productos.forEach(producto => {
        console.log(JSON.stringify(producto, null, 2)); 
      });
    } else {
      console.log("No se encontraron productos en la colección.");
    }

    
    console.log("\nBuscando productos con precio mayor a $100:");
    const productosCaros = await collection.find({ precio: { $gt: 100 } }).toArray();
    if (productosCaros.length > 0) {
      console.log(`Se encontraron ${productosCaros.length} productos caros:`);
      productosCaros.forEach(producto => {
        console.log(JSON.stringify(producto, null, 2));
      });
    } else {
      console.log("No se encontraron productos caros.");
    }

  } catch (err) {
    console.error("Ocurrió un error:", err);
  } finally {
    await client.close();
    console.log("Conexión cerrada.");
  }
}

main();