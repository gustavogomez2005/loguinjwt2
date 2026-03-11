const express = require('express');
const app1 = express.Router();
const autController = require('../controllers/autController.js');

// rutas para las vistas
app1.get('/', autController.estaAutenticado, (pet, resp)=>{
    resp.render('index', {user: pet.user});
})

app1.get('/loguin', (pet, resp)=>{
    resp.render('loguin');
})

app1.get('/register', (pet, resp)=>{
    resp.render('register');
})


// rutas para los metodos del controller

app1.post('/register', autController.register);
app1.post('/loguin', autController.loguin);
app1.get('/logout', autController.logout);

module.exports = app1;