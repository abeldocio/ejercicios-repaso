/*
EJERCICIO 58
    Solicitar una nota entre 0 y 10 y determinar:
        0-4,9: insuficiente.
        5-5,9: suficiente.
        6-6,9: bien.
        7-8,9: notable.
        9-10: sobresaliente.
        Controlar que la nota introducida sea válida.
    (*) SOLICITAR SEGUIDO NOTA HASTA INTRODUCIR UN 0
*/

"use strict"

const prompt=require("prompt-sync")();
let nota=1;

function mostrarNota(a){
    while(nota>0){
        nota=parseInt(prompt("INTRODUCE UNA NOTA: "));
        switch(true){
            case nota>=9 && nota<=10:
                console.log("SOBRESALIENTE");
                break;
            case nota>=7 && nota<=8:
                console.log("NOTABLE");
                break;
            case nota>=5 && nota<=6:
                console.log("SUFICIENTE");
                break;
            case nota>=0 && nota<=4:
                console.log("INSUFICIENTE");
                break;
            default:
                console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
                break;
        }
    }
}

if(nota>=0){
    mostrarNota(nota);
} else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}