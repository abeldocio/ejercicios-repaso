/*
EJERCICIO 07
    PROGRAMA QUE DIFERENCIE SI UNA VARIABLE ES UNA VOCAL O UNA CONSONANTE
*/

"use strict";
const prompt=require("prompt-sync")();
let letra=prompt("INTRODUCE UNA LETRA: ");
let transform=letra.toLowerCase();
let control=isNaN(letra);

if((isNaN(letra))&&(letra.length>0)){
    if((transform=="a")||(transform=="e")||(transform=="i")||(transform=="o")||(transform=="u")){
        console.log("ES UNA VOCAL");
    }else{
        console.log("ES UNA CONSONANTE");
    }
}else{
    console.log("ERROR. DATOS NO VÁLIDOS");
}