/*
EJERCICIO 10
    PROGRAMA DEL EJERCICIO 8
    AGRUPAR EN 2 GRUPOS
        1,2,3,4,5 - DIAS LABORABLE
        6,7 - FIN DE SEMANA
*/

"use strict";
const prompt=require("prompt-sync")();
let dia=parseInt(prompt("INTRODUCE UN NÚMERO (1-7): "));

if(!isNaN(dia)){
    switch(dia){
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            console.log("DÍA LABORABLE");
            break;
        case 6:
        case 7:
            console.log("FIN DE SEMANA");
            break;
        default:
            console.log("ERROR. NUMERO INTRODUCIDO NO VÁLIDO - DEL 1 AL 7");
    }
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS - SOLO NUMEROS");
}