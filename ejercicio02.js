/*
EJERCICIO 2
    PROGRAMA PARA SABER SI UN NÚMERO ES PAR O IMPAR
*/

"use strict";
const promt=require("prompt-sync")();
let num=parseInt(prompt("INTRODUCE UN NÚMERO: "));

if(!isNaN(num)){
    if(num%2==0){
        console.log("EL NÚMERO",num,"ES PAR");
    } else{
        console.log("EL NÚMERO",num,"ES IMPAR");
    }
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDO");
}