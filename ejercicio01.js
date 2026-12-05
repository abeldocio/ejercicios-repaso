/*
EJERCICIO 01
    CREAR PROGRAMA QUE VEA SI EL Nº ES POSITIVO, NEGATIVO O 0.
*/

"use strict";
const promt=require("prompt-sync")();
let num=parseInt(prompt("INTRODUCE UN NÚMERO: "));

if(!isNaN(num)){
    if(num>0){
        console.log("EL NÚMERO",num,"ES POSITIVO");
    } else{
        if(num==0){
            console.log("EL NÚMERO",num,"ES UN 0");
        } else{
            console.log("EL NÚMERO",num,"ES NEGATIVO");
        }
    }
} else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDO");
}