/*
Codigo 2   Segundo Parcial
Objetivo: Manipular el DOM
Fecha: 7 Octubre 2025
Autor: Oyuky Barron
*/

function sumar(){

    console.log("Dentro de la funcion");
    let x=parseFloat(document.getElementById("numero1").value);
    let y=parseFloat(document.getElementById("numero2").value);

    let suma=x+y;
    console.log(x,y,suma);
    document.getElementById("Resultado").value=suma;

    
}
