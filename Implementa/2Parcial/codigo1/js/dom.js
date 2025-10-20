/* 
Codigo 1
Objetivo: manipulacion basica del dom
Fecha: 2 octubre 2025
Autor: Oyuky Barron
*/

function informacion(){
    let nombre=document.getElementById("nombre").value;
    let edad=document.getElementById("edad").value;
    let especialidad=document.getElementById("especialidad").textContent;
    let telefono=document.getElementById("telefono").value;
    alert("Nombre: " + nombre + "in Edad :" + edad+ "in Especialidad: " + especialidad+ "in Telefono: " + telefono);

}