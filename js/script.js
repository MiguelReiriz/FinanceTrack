"use strict";


const boton = document.getElementById("boton-movimientos");
const movimientos = document.querySelector(".movimientos");

boton.addEventListener("click", function () {

    if (movimientos.style.display === "none") {
        movimientos.style.display = "block";
        boton.textContent = "Ocultar movimientos";
    } else {
        movimientos.style.display = "none";
        boton.textContent = "Mostrar movimientos";
    }

});

console.log("FinanceTrack iniciado correctamente");