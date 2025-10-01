
const express = require('express');
const mongoose = require('mongoose');
const exphbs = require('express-handlebars'); 
const path = require('path'); 
const app = express();
const port = 3000;


mongoose.connect('mongodb://localhost:27017/miTiendaDB')
  .then(() => console.log('Conectado a MongoDB con Mongoose'))
  .catch(err => console.error('Error al conectar a MongoDB:', err));


app.engine('.handlebars', exphbs.engine({
    defaultLayout: 'main',
 
    helpers: {
        eq: function (a, b) {
            return a === b;
        },
        range: function (start, end) {
            let result = [];
            for (let i = start; i <= end; i++) {
                result.push(i);
            }
            return result;
        }
    }
}));
app.set('view engine', '.handlebars');
app.set('views', path.join(__dirname, 'views')); 

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(express.static(path.join(__dirname, 'public'))); 


const productosRoutes = require('./routes/productos');
const cartsRoutes = require('./routes/carts'); 
const viewsRoutes = require('./routes/views'); 


app.use('/api/productos', productosRoutes);
app.use('/api/carts', cartsRoutes);
app.use('/products', viewsRoutes); 


app.get('/', (req, res) => {
  res.send('¡API de Tienda funcionando!');
});
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});