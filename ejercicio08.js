/*
EJERCICIO 08
    PROGRAMA QUE SE INTRODUZCA UN NÚMERO POR TECLADO Y EVALUARLO.
    VÁLIDO:
       	1-7 (LUNES, MARTES, MIERCOLES, JUEVES, VIERNES, SABADO Y DOMINGO)
    	SI INTRODUCE -5 (ERROR), 12 (NÚMERO INCORRECTO)

*/

"use strict";
const prompt=require("prompt-sync")();
let dia=parseInt(prompt("INTRODUCE UN NÚMERO (1-7): "));

if(!isNaN(dia)){
    switch(dia){
        case 1:
            console.log("LUNES");
            break;
        case 2:
            console.log("MARTES");
            break;
        case 3:
            console.log("MIÉRCOLES");
            break;
        case 4:
            console.log("JUEVES");
            break;
        case 5:
            console.log("VIERNES");
            break;
        case 6:
            console.log("SÁBADO");
            break;
        case 7:
            console.log("DOMINGO");
            break;
        default:
            console.log("ERROR. NUMERO INTRODUCIDO NO VÁLIDO - DEL 1 AL 7");
    }
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS - SOLO NUMEROS");
}