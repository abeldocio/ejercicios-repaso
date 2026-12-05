/*
EJERCICIO 06
    PROGRAMA QUE ORDENE DE MAYOR A MENOR LOS 3 NÚMEROS QUE SE VAN A INTRODUCIR
*/

"use strict";
const prompt=require("prompt-sync")();
let n1=parseInt(prompt("INTRODUCE UN NÚMERO: "));
let n2=parseInt(prompt("INTRODUCE UN SEGUNDO NÚMERO: "));
let n3=parseInt(prompt("INTRODUCE UN TERCER NÚMERO: "));
let mayor=0;
let mediano=0;
let menor=0;

if((!isNaN(n1))&&(!isNaN(n2))&&(!isNaN(n3))){
    if(n1>=n2){
        if(n1>n3){
            mayor=n1;
            if(n2>n3){
                mediano=n2;
                menor=n3;
            }else{
                mediano=n3;
                menor=n2;
            }
        }else{
            mayor=n3;
            mediano=n1;
            menor=n2;
        }
    }else{
        menor=n1;
        if(n2>n3){
            mayor=n2;
            mediano=n3;  
        }else{
            mayor=n3;
            mediano=n2;
        }
    }
    console.log("MAYOR:",mayor);
    console.log("MEDIANO:",mediano);
    console.log("MENOR:",menor);
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}