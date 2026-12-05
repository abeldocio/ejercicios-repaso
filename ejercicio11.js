/*
EJERCICIO 11
    CREAR UN PROGRAMA QUE PERMITA QUE UNA CONTRASEÑA ES CORRECTA O NO.
    INTRODUCIR POR TECLADO UNA CLAVE. TIENE 3 INTENTOS PARA PODER ESCRIBIR LA CONTRASEÑA.
    AL ÚLTIMO INTENTO FALLIDO - MENSAJE DE ERROR + SALIR DEL PROGRAMA
*/

"use strict";

const prompt=require("prompt-sync")();
let correcta="hola";
let clave=prompt("INTRODUCE LA CONTRASEÑA: ");

if(clave.length>0){
    if(clave===correcta){
        console.log("LA CONTRASEÑA ES CORRECTA.");
    }
    else{
        clave=prompt("INTRODUCE LA CONTRASEÑA: ");
        if(clave===correcta){
            console.log("LA CONTRASEÑA ES CORRECTA.");
        }
        else{
            clave=prompt("INTRODUCE LA CONTRASEÑA: ");
            if(clave===correcta){
                console.log("LA CONTRASEÑA ES CORRECTA.");
            }
            else{
                console.log("LA CONTRASEÑA ES INCORRECTA.");
            }
        }
    }
}else{
    console.log("ERROR. NO SE INTRODUCIÓ DATOS");
}