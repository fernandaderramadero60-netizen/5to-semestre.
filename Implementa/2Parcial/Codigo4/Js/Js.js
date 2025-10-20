/*
Codigo 4
Objetivo:
Fecha: 16 Octubre 2025
Autor: Oyuky Barron 
 */



let numero1 = 0;
let operador = "";
let r = 0;

function actualizarpantalla(boton) {
    document.getElementById('pantallav').value = document.getElementById('pantallav').value + boton.value;
}

function operacion(boton) {
    operador = boton.value;
    numero1 = parseFloat(document.getElementById('pantallav').value);
    document.getElementById('pantallav').value="";
    console.log(numero1,operador);
}

function reiniciar() {
    numero1 = 0;
    operador = "";
    r = 0;
    document.getElementById('pantallav').value = "";
}

function resultado() {
    let numero2 = parseFloat(document.getElementById('pantallav').value);
    r=0;
    if (operador=='+') {
        r = numero1+ numero2;
    } else if (operador=='-') {
        r = numero1- numero2;
    } else if (operador=='*') {
        r = numero1* numero2;
    } else if (operador=='/') {
        r = numero1/numero2;
    } else if (operador=='%') {
        r = (numero1/100)*numero2;
    } else if (operador=='^') {
        r = numero1**numero2;
    }

    document.getElementById('pantallav').value=r;
}
