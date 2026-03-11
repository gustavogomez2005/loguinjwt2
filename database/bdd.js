const mysql = require('mysql');

const bdd1 = mysql.createConnection({
    host: process.env.vhost,
    database: process.env.vdb,
    user: process.env.vuser,
    password: process.env.vpass
});


bdd1.connect((error)=>{
    if (error) {
        console.clear();
        console.log(`No se pudo conectar a la base de datos`);
        console.log(`${error}`);
        return;
    }
    console.log(`Conectado a la bdd`);
})
module.exports = bdd1;
