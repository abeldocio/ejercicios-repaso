/*
EJERCICIO 04
    PROGRAMA IGUAL QUE EL EJERCICIO 2, PERO DIVIDIENDO SIEMPRE EL MAYOR ENTRE EL MENOR
        EJ1:    n1=3    n2=5    Result: n2/n1
        EJ2:    n1=5    n2=3    Result: n1/n2
        EJ3:    n1=5    n2=0    Result: Error
        EJ4:    n1=0    n2=3    Result: Error
        EJ5:    n1=-2   n2=0    Result: n2/n1
        EJ6:    n1=0    n2=-3   Result: n1/n2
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