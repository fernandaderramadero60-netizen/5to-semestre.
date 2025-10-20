
/*
Codigo 3   Segundo Parcial
    Objetivo: Dominar DOM
    Fecha: 9 Octubre 2025
    Autor Oyuky Barron
*/

function operaciones(){
    let x=parseFloat(document.getElementById("numero1").value);
    let y=parseFloat(document.getElementById("numero2").value);

    let ope=parseInt(document.getElementById("operacion").value);

    console.log(x,y,ope)

    let r=0;

    if (ope==1){
        r=x+y;
    }
    if (ope==2){
        r=x-y;
    }
    if (ope==3){
        r=x*y;
    }
    if (ope==4){
        r=x/y;
    }
    document.getElementById("resultado").value=r;
}

function Limpiar(){
    document.getElementById("numero1").value="";
    document.getElementById("numero2").value="";
    document.getElementById("resultado").value="";
}