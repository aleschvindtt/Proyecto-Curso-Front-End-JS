/* ============================================================
   1) FUNCIONES DEL CARRITO
   El carrito se guarda en localStorage para que no se pierda
   al cambiar de pagina.
   ============================================================ */

// Recuperar el carrito guardado en localStorage
function obtenerCarrito() {

    const carritoGuardado = localStorage.getItem("carrito");

    // Si no existe un carrito, devolver un array vacio
    if (carritoGuardado === null) {
        return [];
    }

    // Convertir el texto almacenado en un array
    return JSON.parse(carritoGuardado);

}

// Guardar el carrito en localStorage
function guardarCarrito(carrito) {

    localStorage.setItem("carrito", JSON.stringify(carrito));

    // Actualizar automaticamente el contador
    actualizarContadorCarrito();

}


/* ============================================================
   2) AGREGAR PRODUCTOS AL CARRITO
   ============================================================ */

function agregarAlCarrito(idProducto) {

    // Recuperar el carrito actual
    const carrito = obtenerCarrito();

    // Buscar el producto en el array de productos
    const producto = productos.find(producto => producto.id === idProducto);

    // Verificar que el producto exista
    if (!producto) {
        return;
    }

    // Verificar si el producto ya se encuentra en el carrito
    const productoExistente = carrito.find(item => item.id === idProducto);

    if (productoExistente) {

        // Si existe, incrementar la cantidad
        productoExistente.cantidad++;

    } else {

        // Si no existe, agregarlo al carrito
        carrito.push({
            ...producto,
            cantidad: 1
        });

    }

    // Guardar el carrito
    guardarCarrito(carrito);

    // Notificacion al agregar un producto
    Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Agregaste: " + producto.nombre,
        showConfirmButton: false,
        timer: 1500
    });

}

// Modifica la cantidad de unidades de un producto del carrito.
function modificarCantidad(idProducto, cambio) {

    // Recuperamos el carrito almacenado en localStorage.
    const carrito = obtenerCarrito();

    // Buscamos el producto que queremos modificar.
    const productoExistente = carrito.find(
        item => item.id === idProducto
    );

    // Verificamos que el producto exista en el carrito.
    if (!productoExistente) {
        return;
    }

    // Calculamos la nueva cantidad del producto.
    const nuevaCantidad = productoExistente.cantidad + cambio;

    // Evitamos cantidades inferiores a una unidad.
    if (nuevaCantidad < 1) {
        return;
    }

    // Actualizamos la cantidad del producto.
    productoExistente.cantidad = nuevaCantidad;

    // Guardamos el carrito actualizado.
    guardarCarrito(carrito);
}

/* ============================================================
   3) ELIMINAR PRODUCTOS DEL CARRITO
   ============================================================ */

function eliminarProducto(idProducto) {

    // Recuperar el carrito actual
    const carrito = obtenerCarrito();

    // Conservar todos los productos excepto el seleccionado
    const carritoNuevo = carrito.filter(item => item.id !== idProducto);

    // Guardar el carrito actualizado
    guardarCarrito(carritoNuevo);

}


/* ============================================================
   4) VACIAR EL CARRITO
   ============================================================ */

function vaciarCarrito() {

    // Guardar un array vacio
    guardarCarrito([]);

}


/* ============================================================
   5) CALCULAR EL TOTAL DE LA COMPRA
   ============================================================ */

function calcularTotal() {

    const carrito = obtenerCarrito();

    let total = 0;

    for (let i = 0; i < carrito.length; i++) {

        total = total + carrito[i].precio * carrito[i].cantidad;

    }

    return total;

}


/* ============================================================
   6) CONTAR LOS PRODUCTOS DEL CARRITO
   ============================================================ */

function contarProductos() {

    const carrito = obtenerCarrito();

    let cantidad = 0;

    for (let i = 0; i < carrito.length; i++) {

        cantidad = cantidad + carrito[i].cantidad;

    }

    return cantidad;

}


/* ============================================================
   7) ACTUALIZAR EL CONTADOR DEL CARRITO
   ============================================================ */

function actualizarContadorCarrito() {

    const contador = document.getElementById("contador-carrito");

    if (contador) {

        contador.textContent = contarProductos();

    }

}


/* ============================================================
   8) FORMATEAR PRECIOS
   ============================================================ */

function formatearPrecio(numero) {

    return "$ " + numero.toLocaleString("es-AR");

}


/* ============================================================
   9) INICIALIZAR EL CONTADOR DEL CARRITO
   ============================================================ */

actualizarContadorCarrito();
