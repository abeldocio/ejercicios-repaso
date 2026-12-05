/*
EJERCICIO 74
    SOLICITAR UNA PALABRA Y UNA LETRA
    INDICAR CUÁNTAS VECES APARECE ESA LETRA EN LA PALABRA
    EJEMPLO:
        PALABRA: PROGRAMACION
        LETRA: A
        RESULTADO: 2 APARICIONES.

    (*) EXTRA: SI NO MUESTRA NADA, VOLVER A EJECUTAR HASTA QUE INTRODUZCA ALGO
*/

"use strict";
const prompt=require("prompt-sync")();
let cadena=prompt("INTRODUCE UNA PALABRA: ");

function mostrarletra(texto){   
    let letra=" ";
    let letraMin="";
    let transf=texto.toLowerCase();
    let contador=0;

    while(letra==0){
        letra=prompt("¿QUÉ LETRA QUIERES BUSCAR?: ");
        letraMin=letra.toLowerCase();
        
        if(letra.length>0){
            for(let x=0; x<texto.length; x++){
                if(transf[x]==letraMin){
                    contador++;
                }
            }
        } else {
            console.log("ERROR. NO INTRODUCISTE NINGUNA LETRA");
        }
    }
    
    console.log("PALABRA:",texto);
    console.log("LETRA:",letra);
    console.log("RESULTADO:",contador,"APARICIONES");
}


if(cadena.length>0){
    mostrarletra(cadena);
} else{
    console.log("ERROR. NO SE INTRODUCIÓ NINGÚN DATO");
}