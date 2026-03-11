const jwt = require('jsonwebtoken');
const bcs = require('bcryptjs');
const conexion = require('../database/bdd.js');
const {promisify} = require('util');

// procedimiento para registrarnos
exports.register =   async (pet, resp)=>{
    try {
        let user, nom, pass;
        user = pet.body.user;
        nom = pet.body.nom;
        pass = pet.body.pass;
        console.log(`${user} , ${nom} , ${pass}`);
        let clave = await bcs.hash(pass, 8);
        console.log(`${clave}`);        
        const altaRegistracion = "INSERT INTO loguin_node_curso (user,nombre,pass) VALUES ('"+ user+"','"+nom +"','"+ clave+"');";
        conexion.query(altaRegistracion, (error, registro)=>{
            if (error) {
                console.log(error);
            }
            resp.redirect('/');
        });
    } catch (error) {
        console.log(error);        
    }

}


exports.loguin = async (pet, resp)=>{
    try {
        let user, pass;
        user = pet.body.user;
        pass = pet.body.pass;
        if (!user || !pass) {
            resp.render('loguin', {
                estado: true,
                title: "Error !!",
                text: "Debe ingresar el usuario y la contraseña !",
                icon: "warning",
                ruta: 'loguin'
            })
        }else{
            console.log(`${user}, ${pass}`);
            let consulta = "select user, nombre, pass from loguin_node_curso where user = '"+ user +"';";
            conexion.query(consulta, async(error, registro)=>{
                if (registro.length == 0 || !(await bcs.compare(pass, registro[0].pass)) ) {
                    resp.render('loguin', {
                        estado: true,
                        title: "Error !!",
                        text: "Usuario o Contraseña invalido !!",
                        icon: "warning",
                        ruta: 'loguin'
                    })                    
                } else {
                    // inicio de sesion OK
                    const id = registro[0].id;
                    const token = jwt.sign(
                        {id: id}, process.env.jwt_Secret,{expiresIn: process.env.jwt_expira}  
                    )
                    console.log(`token generado ${token} para el usuario ${user}`);
                    const cookieOptions = {
                        expires: new Date(Date.now() + process.env.jwt_expira_cookie * 24 * 60 * 60 * 1000),
                        httpOnly: true
                    }
                    resp.cookie('galletita', token, cookieOptions);
                    resp.render('loguin', {
                        estado: true,
                        title: "Bienvenido Usuario",
                        text: user,
                        icon: "sucess",
                        ruta: ''                        
                    })

                }
            })
        }
        

    } catch (error) {
        console.log(`${error}`);
    }
}

exports.estaAutenticado = async(pet, resp, next)=>{
    if (pet.cookies.jwt) {
        try {
            const decodificada = await promisify(jwt.verify)(pet.cookies.jwt, process.env.jwt_Secret);
            const consulta = "select user, nombre, pass from loguin_node_curso where id = '"+ decodificada.id +"';";
            conexion.query(consulta, (error, registro)=>{
                if (!registro) {
                    return next();
                }else{
                    pet.user = registro[0];
                    return next();
                }
            })
        } catch (error) {
            console.log(error);
            return next();
        }
    }else{
        resp.redirect('/loguin')
    }
}

exports.logout = (pet, resp)=>{
    resp.clearCookie('galletita');
    return resp.redirect('/')
}