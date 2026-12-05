/*
EJERCICIO 03
    PROGRAMA QUE 2 NÚMEROS, DEVUELVE EL COCIENTE DEL 1º ENTRE EL 2º.
    CUIDADO CON LAS EXCEPCIONES
*/

"use strict";
const prompt=require("prompt-sync")();
let num1=parseInt(prompt("INTRODUCE UN NÚMERO: "));
let num2=parseInt(prompt("INTRODUCE UN SEGUNDO NÚMERO: "));
let resultado=0;

if((num1>0)&&(num2>0)){
    if(num1>num2){
        resultado=num1/num2;
    } else{
        resultado=num2/num1;
    }
    console.log("RESULTADO",resultado);
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}