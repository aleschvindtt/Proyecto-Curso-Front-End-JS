/* ============================================================
   FORMULARIO DE CONTACTO - MUSIC WORLD
   Validacion de los campos del formulario de contacto.
   ============================================================ */

// 1. Obtenemos los elementos del DOM

const formularioContacto = document.getElementById("form-contacto");
const campoNombre = document.getElementById("nombre");
const campoEmail = document.getElementById("email");
const campoMensaje = document.getElementById("mensaje");


// 2. Validamos los campos del formulario

function validarFormulario() {

    const nombre = campoNombre.value.trim();
    const email = campoEmail.value.trim();
    const mensaje = campoMensaje.value.trim();

    // Verificamos que los campos no esten vacios

    if (nombre === "" || email === "" || mensaje === "") {
        alert("Por favor, completá todos los campos.");
        return false;
    }

    // Verificamos el formato del correo electronico

    if (!campoEmail.checkValidity()) {
        alert("Ingresá un correo electrónico válido.");
        return false;
    }

    return true;
}


// 3. Validamos antes de enviar el formulario

formularioContacto.addEventListener("submit", function (evento) {

    if (!validarFormulario()) {
        evento.preventDefault();
    }

});
