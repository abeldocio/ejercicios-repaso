/*
EJERCICIO 14
    PROGRAMA QUE PERMITA INTRODUCIR 1 PALABRA DE 4 LETRAS MÁXIMO
    GUARDAR LA CADENA, Y VER SI ES UNA PALABRA PALINDROMO O NO
    PALÍNDROMO ES UNA PALABRA QUE SE LEE IGUAL DEL DERECHO QUE DEL REVÉS
        EJEMPLO SI:                     EJEMPLO NO:
        cadena1=Ana                     cadena1=Robo
        palíndromo=ana                  palíndromo=obor
*/

"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA PALABRA (MAX 4 LETRAS): ");
let longitud=cadena.length;
let palindromo="";
let palindromo2="";
let transform=cadena.toLowerCase();

if((isNaN(cadena))&&(longitud>0)&&(longitud<5)){
    if(longitud==4){
        palindromo=cadena[3]+cadena[2]+cadena[1]+cadena[0];
    }else{
        if(longitud==3){
            palindromo=cadena[2]+cadena[1]+cadena[0]
        }else{
            if(longitud==2){
                palindromo=cadena[1]+cadena[0];
            }else{
                palindromo=cadena[0];
            }
        }
    }
    palindromo2=palindromo.toLowerCase();

    if(transform==palindromo2){
        console.log("ES PALINDROMO");
    }else{
        console.log("NO ES PALINDROMO");
    }
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}