
const { MongoClient } = require('mongodb');


const uri = "mongodb://localhost:27017";


const dbName = 'miTiendaDB';
const collectionName = 'productos';


const productos = [
    { nombre: "Televisor Smart TV 50''", precio: 450.75, categoria: "Electrónica", disponible: true },
    { nombre: "Smartphone Pro X", precio: 899.99, categoria: "Electrónica", disponible: true },
    { nombre: "Auriculares Inalámbricos", precio: 120.00, categoria: "Audio", disponible: true },
    { nombre: "Cafetera Express", precio: 75.50, categoria: "Hogar", disponible: true },
    { nombre: "Robot Aspirador", precio: 320.00, categoria: "Hogar", disponible: true },
    { nombre: "Cámara Digital Profesional", precio: 1200.00, categoria: "Fotografía", disponible: true },
    { nombre: "Tablet Android 10''", precio: 250.00, categoria: "Electrónica", disponible: true },
    { nombre: "Consola de Videojuegos", precio: 500.00, categoria: "Gaming", disponible: true },
    { nombre: "Laptop Ultradelgada", precio: 950.00, categoria: "Computación", disponible: true },
    { nombre: "Impresora Multifunción", precio: 180.00, categoria: "Computación", disponible: true },
    { nombre: "Monitor Curvo 27''", precio: 300.00, categoria: "Computación", disponible: true },
    { nombre: "Mouse Gamer RGB", precio: 45.00, categoria: "Gaming", disponible: true },
    { nombre: "Teclado Mecánico", precio: 80.00, categoria: "Gaming", disponible: true },
    { nombre: "Disco Duro Externo 2TB", precio: 90.00, categoria: "Almacenamiento", disponible: true },
    { nombre: "Pendrive USB 128GB", precio: 25.00, categoria: "Almacenamiento", disponible: true },
    { nombre: "Parlante Bluetooth Portátil", precio: 60.00, categoria: "Audio", disponible: true },
    { nombre: "Smartwatch Deportivo", precio: 150.00, categoria: "Wearables", disponible: true },
    { nombre: "Estabilizador de Voltaje", precio: 30.00, categoria: "Electrónica", disponible: true },
    { nombre: "Router WiFi 6", precio: 110.00, categoria: "Redes", disponible: true },
    { nombre: "Kit de Herramientas Básicas", precio: 40.00, categoria: "Herramientas", disponible: true },
    { nombre: "Mochila para Laptop", precio: 55.00, categoria: "Accesorios", disponible: true },
    { nombre: "Batería Externa 20000mAh", precio: 35.00, categoria: "Accesorios", disponible: true },
    { nombre: "Cargador Rápido USB-C", precio: 20.00, categoria: "Accesorios", disponible: true },
    { nombre: "Cable HDMI 4K", precio: 15.00, categoria: "Accesorios", disponible: true },
    { nombre: "Adaptador USB-C a HDMI", precio: 22.00, categoria: "Accesorios", disponible: true },
    { nombre: "Micrófono Condensador", precio: 70.00, categoria: "Audio", disponible: true },
    { nombre: "Webcam Full HD", precio: 40.00, categoria: "Computación", disponible: true },
    { nombre: "Aro de Luz LED", precio: 30.00, categoria: "Fotografía", disponible: true },
    { nombre: "Silla Gamer Ergonómica", precio: 280.00, categoria: "Muebles", disponible: true },
    { nombre: "Escritorio Ajustable", precio: 190.00, categoria: "Muebles", disponible: true },
    { nombre: "Lámpara de Escritorio LED", precio: 28.00, categoria: "Iluminación", disponible: true },
    { nombre: "Humidificador de Aire", precio: 38.00, categoria: "Hogar", disponible: true },
    { nombre: "Purificador de Aire", precio: 100.00, categoria: "Hogar", disponible: true },
    { nombre: "Termo Inteligente", precio: 45.00, categoria: "Cocina", disponible: true },
    { nombre: "Balanza de Cocina Digital", precio: 25.00, categoria: "Cocina", disponible: true },
    { nombre: "Set de Sartenes Antiadherentes", precio: 85.00, categoria: "Cocina", disponible: true },
    { nombre: "Batidora de Mano", precio: 50.00, categoria: "Cocina", disponible: true },
    { nombre: "Freidora de Aire", precio: 115.00, categoria: "Cocina", disponible: true },
    { nombre: "Tostadora Eléctrica", precio: 30.00, categoria: "Cocina", disponible: true },
    { nombre: "Licuadora de Vaso", precio: 65.00, categoria: "Cocina", disponible: true },
    { nombre: "Set de Cuchillos de Cocina", precio: 55.00, categoria: "Cocina", disponible: true },
    { nombre: "Juego de Utensilios de Bambú", precio: 20.00, categoria: "Cocina", disponible: true },
    { nombre: "Abrebotellas Eléctrico", precio: 18.00, categoria: "Cocina", disponible: true },
    { nombre: "Enfriador de Vinos", precio: 150.00, categoria: "Cocina", disponible: true },
    { nombre: "Máquina de Coser Portátil", precio: 90.00, categoria: "Manualidades", disponible: true },
    { nombre: "Kit de Jardinería Básica", precio: 35.00, categoria: "Jardinería", disponible: true },
    { nombre: "Linterna LED Recargable", precio: 22.00, categoria: "Camping", disponible: true },
    { nombre: "Medidor de Distancia Láser", precio: 70.00, categoria: "Herramientas", disponible: true },
    { nombre: "Set de Pinceles Artísticos", precio: 15.00, categoria: "Arte", disponible: true },
    { nombre: "Cuaderno Inteligente Reutilizable", precio: 30.00, categoria: "Oficina", disponible: true }
];

async function main() {
  const client = new MongoClient(uri);

  try {
    console.log("Conectando a MongoDB...");
    await client.connect();
    console.log("Conectado exitosamente al servidor.");

    const db = client.db(dbName);
    const collection = db.collection(collectionName);

    
    console.log("Eliminando productos existentes para una inserción limpia...");
    await collection.deleteMany({});
    console.log("Productos existentes eliminados.");

    console.log(`Insertando ${productos.length} productos en la colección '${collectionName}'...`);
    const result = await collection.insertMany(productos);

    console.log(`Se insertaron: ${result.insertedCount} documentos.`);

    const count = await collection.countDocuments({});
    console.log(`Ahora hay ${count} productos en la colección.`);

  } catch (err) {
    console.error("Ocurrió un error:", err);
  } finally {
    await client.close();
    console.log("Conexión cerrada.");
  }
}

main();