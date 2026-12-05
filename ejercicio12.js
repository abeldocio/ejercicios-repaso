/*
EJERCICIO 12
    PROGRAMA QUE PERMITA INTRODUCIR PALABRAS DE 5 LETRAS Y DIGA:
        -TOTAL DE CARACTERES
        -Nº DE MAYÚSCULAS QUE HAY
        -Nº DE MINÚSCULAS QUE HAY
        -Nº DE CONSONANTES
        -Nº DE VOCALES
    SOLO PALABRAS, NO NÚMEROS, NI CARACTERES ESPECIALES.
    PERMITIR SOLO A-Z MINÚSCULA Y A-Z MAYÚSCULA
*/

"use strict";
const prompt=require("prompt-sync")();
const soloLetras=/[A-Za-z]/;
let cadena=prompt("INTRODUCE UNA PALABRA (5 LETRAS): ");
let control=isNaN(cadena);
let transform=cadena.toLowerCase();
let caracteres=cadena.length;
let mayus=0;
let minus=0;
let cons=0;
let voc=0;

if((control)&&(caracteres>0)&&(caracteres<6)){
    if((soloLetras.test(cadena[0])===true)&&(soloLetras.test(cadena[1])===true)&&(soloLetras.test(cadena[2])===true)&&(soloLetras.test(cadena[3])===true)&&(cadena.test(palabra[4])===true)){
        if(transform[0]==cadena[0]){
            minus++;
        }else{
            mayus++;
        }

        if((transform[0]==="a")||(transform[0]==="e")||(transform[0]==="i")||(transform[0]==="o")||(transform[0]==="u")){
            voc++;
        }else{
            cons++;
        }

        if(caracteres>=2){
            if(transform[1]==cadena[1]){
                minus++;
            }else{
                mayus++;
            }

            if((transform[1]==="a")||(transform[1]==="e")||(transform[1]==="i")||(transform[1]==="o")||(transform[1]==="u")){
                voc++;
            }else{
                cons++;
            }
        }

        if(caracteres>=3){
            if(transform[2]==cadena[2]){
                minus++;
            }else{
                mayus++;
            }

            if((transform[2]==="a")||(transform[2]==="e")||(transform[2]==="i")||(transform[2]==="o")||(transform[2]==="u")){
                voc++;
            }else{
                cons++;
            }
        }

        if(caracteres>=4){
            if(transform[3]==cadena[3]){
                minus++;
            }else{
                mayus++;
            }

            if((transform[3]==="a")||(transform[3]==="e")||(transform[3]==="i")||(transform[3]==="o")||(transform[3]==="u")){
                voc++;
            }else{
                cons++;
            }
        }

        if(caracteres==5){
            if(transform[4]==cadena[4]){
                minus++;
            }else{
                mayus++;
            }

            if((transform[4]==="a")||(transform[4]==="e")||(transform[4]==="i")||(transform[4]==="o")||(transform[4]==="u")){
                voc++;
            }else{
                cons++;
            }
        }

        console.log("CARACTERES",caracteres);
        console.log("MAYUSCULAS:",mayus);
        console.log("MINUSCULAS",minus);
        console.log("CONSONANTES:",cons);
        console.log("VOCALES:",voc);
    }else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
    }
}else{
    console.log("ERROR. DATOS INTRODUCIDOS NO VÁLIDOS");
}