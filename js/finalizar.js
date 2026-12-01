/* ============================================================
   PAGINA DE FINALIZAR COMPRA
   Muestra los productos del carrito, permite modificar cantidades,
   calcula el importe total y permite confirmar la compra.
   ============================================================ */


// 1. Mostrar los productos almacenados en el carrito

function mostrarCarrito() {

    const carrito = obtenerCarrito();
    const lista = document.getElementById("lista-carrito");
    const total = document.getElementById("total-carrito");

    // Si el carrito esta vacio, mostramos un mensaje

    if (carrito.length === 0) {

        lista.innerHTML = `
            <p class="carrito-vacio">
                Tu carrito está vacío.
                <a href="index.html#productos">Ver productos</a>
            </p>
        `;

        total.textContent = formatearPrecio(0);

        return;
    }

    // Limpiamos el contenido anterior de la lista

    lista.innerHTML = "";

    // Recorremos los productos almacenados en el carrito

    for (let i = 0; i < carrito.length; i++) {

        const item = carrito[i];

        lista.innerHTML += `
            <div class="item-carrito">

                <span class="item-nombre">${item.nombre}</span>

                <div class="control-cantidad">

                    <button type="button"
                        class="btn-cantidad"
                        onclick="modificarYMostrar(${item.id}, -1)"
                        aria-label="Disminuir cantidad"
                        ${item.cantidad === 1 ? "disabled" : ""}>

                        <i class="fa-solid fa-minus"></i>

                    </button>

                    <span class="cantidad-producto">
                        ${item.cantidad}
                    </span>

                    <button type="button"
                        class="btn-cantidad"
                        onclick="modificarYMostrar(${item.id}, 1)"
                        aria-label="Aumentar cantidad">

                        <i class="fa-solid fa-plus"></i>

                    </button>

                </div>

                <span class="item-precio">
                    ${formatearPrecio(item.precio * item.cantidad)}
                </span>

                <button type="button"
                    onclick="quitarYMostrar(${item.id})"
                    title="Quitar producto"
                    aria-label="Quitar producto">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>
        `;
    }

    // Actualizamos el importe total de la compra

    total.textContent = formatearPrecio(calcularTotal());
}


// 2. Modificar la cantidad de un producto y actualizar la lista

function modificarYMostrar(idProducto, cambio) {

    modificarCantidad(idProducto, cambio);

    mostrarCarrito();
}


// 3. Eliminar un producto y actualizar la lista

function quitarYMostrar(idProducto) {

    eliminarProducto(idProducto);

    mostrarCarrito();
}


// 4. Validar los datos y confirmar la compra

function finalizarCompra() {

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();

    // Verificamos que el carrito tenga productos

    if (obtenerCarrito().length === 0) {

        Swal.fire({
            icon: "warning",
            title: "Carrito vacío",
            text: "No hay productos en el carrito."
        });

        return;
    }

    // Verificamos que los datos esten completos

    if (nombre === "" || email === "") {

        Swal.fire({
            icon: "error",
            title: "Faltan datos",
            text: "Completá tu nombre y tu email."
        });

        return;
    }

    // Verificamos que el correo electronico sea valido

    if (!document.getElementById("email").checkValidity()) {

        Swal.fire({
            icon: "error",
            title: "Correo electrónico inválido",
            text: "Ingresá una dirección de correo válida."
        });

        return;
    }

    // Guardamos el importe total antes de vaciar el carrito

    const total = calcularTotal();

    // Vaciamos el carrito y actualizamos la lista

    vaciarCarrito();

    mostrarCarrito();

    // Mostramos el mensaje de confirmacion

    Swal.fire({
        icon: "success",
        titleText: "¡Gracias por tu compra, " + nombre + "!",
        text: "Total pagado: " + formatearPrecio(total),
        confirmButtonText: "Volver a la tienda",
        confirmButtonColor: "#2F8F83"
    }).then(function () {

        // Regresamos a la pagina principal

        window.location.href = "index.html";
    });
}


// 5. Mostrar el carrito al cargar la pagina

mostrarCarrito();
