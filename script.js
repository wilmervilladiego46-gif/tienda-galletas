let cantidad = 1;
let precio = 7000;
let cantidadTexto = document.getElementById("cantidad");
let totalTexto = document.getElementById("total");

function actualizar(){
    cantidadTexto.textContent = cantidad;
    totalTexto.textContent = cantidad * precio;
}

function mas() {
    cantidad = cantidad + 1;
    actualizar();
}

function menos() {
    if (cantidad  > 1) {
        cantidad = cantidad -1;
        actualizar();
    }
}

actualizar();
function pedir() {
  let mensaje = "Hola, quiero pedir " + cantidad + " paquetes de galletas. Total: $" + (cantidad * precio);
  let numero = "3138976624";
  let link = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
  window.open(link, "_blank");
}