/*
EJERCICIO 13
    PROGRAMA QUE PERMITA INTRODUCIR 1 PALABRA DE 5 LETRAS MÁXIMO
    GUARDAR LA CADENA, Y LUEGO INVERTIRLA Y GUARDARLA EN OTRA VARIABLE
    UNA VEZ GUARDADA, MOSTRAR LA PALABRA ORIGINAL Y LA PALABRA INVERSA
*/

"use strict";

const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA PALABRA (MAX 5 LETRAS) ");
let longitud=cadena.length;
let inversa="";

if((isNaN(cadena))&&(cadena.length<6)&&(cadena.length>0)){
    if(longitud==5){
            inversa=cadena[4]+cadena[3]+cadena[2]+cadena[1]+cadena[0];
    }
    else{
        if(longitud==4){
            inversa=cadena[3]+cadena[2]+cadena[1]+cadena[0];
        }
        else{
            if(longitud==3){
                inversa=cadena[2]+cadena[1]+cadena[0];
            }
            else{
                if(longitud==2){
                    inversa=cadena[1]+cadena[0];
                }
                else{
                    inversa=cadena;
                }
            }
        }
    }
    console.log("ORIGINAL:",cadena);
    console.log("INVERSA:",inversa);
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS - PALABRA DE MÁXIMO 5 LETRAS");
}