/*
EJERCICIO 09
    PROGRAMA QUE PIDA 2 NÚMEROS EN TECLADO
    MOSTRAR 6 OPCIONES:
        a-sumar
        b-restar
        c-multiplicar
        d-dividir
        e-módulo
        f-salir
*/

"use strict";
const prompt=require("prompt-sync")();
let n1=parseInt(prompt("INTRODUCE UN NÚMERO: "));
let n2=parseInt(prompt("INTRODUCE UN SEGUNDO NÚMERO: "));


if((!isNaN(n1))&&(!isNaN(n2))){
    console.log("A)SUMAR");
    console.log("B)RESTAR");
    console.log("C)MULTIPLICAR");
    console.log("D)DIVIDIR");
    console.log("E)MÓDULO");
    console.log("F)SALIR");

    let opcion=prompt("INTRODUCE UNA OPCIÓN (A-F): ");
    let transform=opcion.toLowerCase();
    let control=isNaN(opcion);

    if((control)&&(opcion.length>0)){
        switch(transform){
            case "a":
                console.log(n1+n2);
                break;

            case "b":
                console.log(n1-n2);
                break;

            case "c":
                if((n1>0)&&(n2>0)){
                    console.log(n1/n2);
                }else{
                    console.log("NO SE PUEDE REALIZAR LA OPERACIÓN, AL SER 0");
                }
                break;

            case "d":
                if((n1>0)&&(n2>0)){
                    console.log(n1%n2);
                }else{
                    console.log("NO SE PUEDE REALIZAR LA OPERACIÓN, AL SER 0");
                }
                break;
            
            case "f":
                console.log("BYE");
                break;
            
            default:
                console.log("OPCIÓN NO VÁLIDA - SOLO OPCIONES DE A-F");
                break;
        }
    }else{
        console.log("ERROR. DATO INTRODUCIDO NO VÁLIDO");
    }
}else{
    console.log("ERROR. DATO INTRODUCIDO NO VÁLIDO");
}