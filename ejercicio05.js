/*
EJERCICIO 05
    PROGRAMA PARA COMPROBAR SI UN AÑO ES BISIESTO
*/

"use strict";
const prompt=require("prompt-sync")();
let anyo=parseInt(prompt("INTRODUCE UN AÑO: "));

if(!isNaN(anyo)){
    if(anyo%4!=0){
        console.log("EL AÑO",anyo,"ES BISIESTO");
    }else{
        if(anyo%400==0){
            console.log("EL AÑO",anyo,"ES BISIESTO");
        }else{
            console.log("EL AÑO",anyo,"NO ES BISIESTO");
        }
    }
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}