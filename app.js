const express = require('express');
const app = express();



// motor de plantilla
app.set('view engine', 'ejs');

// carpeta public
app.use(express.static('public'));

// tomar datos del form
app.use(express.urlencoded({extended:false}));

// uso del json
app.use(express.json())

// tomar variables de entorno
const dotenv = require('dotenv');
dotenv.config({path: './env/.env'});


// para trabajar con cookies
const cookieParser = require('cookie-parser');
app.use(cookieParser());


// rutas
const rutas = require('./rutas/router.js');
app.use(rutas);

// para eliminar el cache y que no se pueda volver con el boton de back del nacegador luego de que hacemos un logout
app.use( function (pet, resp, next) {
    if (!pet.user) {
        pet.header('Cache-Control','private, no-cache, no-store, must-revalidate')
    }
    next();
})

// servidor
const puerto = 4000;
app.listen(puerto, ()=>{
    console.log(`servidor iniciando en el puerto http://Localhost:${puerto}`);
});
