
/* ============================================================
   CATALOGO DE PRODUCTOS - MUSIC WORLD
   Obtiene los productos desde la API REST, los filtra segun
   la categoria seleccionada y genera las tarjetas dinamicamente.
   ============================================================ */

// 1. Obtenemos la categoria seleccionada desde la URL

const parametros = new URLSearchParams(window.location.search);
const categoria = parametros.get("categoria");


// 2. Obtenemos los elementos del DOM

const tituloCatalogo = document.getElementById("titulo-catalogo");
const contenedorProductos = document.getElementById("catalogo-productos");


// 3. Modificamos el titulo segun la categoria seleccionada

switch (categoria) {

    case "vinilos":
        tituloCatalogo.textContent = "Catálogo de vinilos";
        break;

    case "compactos":
        tituloCatalogo.textContent = "Catálogo de compactos";
        break;

    case "dvd":
        tituloCatalogo.textContent = "Catálogo de DVD/Blu-Rays";
        break;

    case "instrumentos":
        tituloCatalogo.textContent = "Catálogo de instrumentos";
        break;

    default:
        tituloCatalogo.textContent = "Catálogo de productos";
        break;
}


// 4. Mostramos los productos de la categoria seleccionada

function mostrarProductos() {

    // Filtramos los productos recibidos desde la API

    const productosFiltrados = productos.filter(
        producto => producto.categoria === categoria
    );

    // Limpiamos el contenedor de productos

    contenedorProductos.innerHTML = "";

    // Verificamos si existen productos para la categoria

    if (productosFiltrados.length === 0) {

        contenedorProductos.innerHTML = `
            <p>No hay productos disponibles en esta categoría.</p>
        `;

        return;
    }

    // Recorremos los productos filtrados

    productosFiltrados.forEach(function (producto) {

        // Creamos una tarjeta para cada producto

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("card");

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="card-info">

                <span class="categoria">${producto.categoria}</span>

                <p class="artista">${producto.artista}</p>

                <h3>${producto.nombre}</h3>

                <span class="precio">
                    ${formatearPrecio(producto.precio)}
                </span>

                <button type="button" class="btn-agregar" data-id="${producto.id}">
                    <i class="fa-solid fa-cart-shopping"></i>
                    Agregar al carrito
                </button>

            </div>
        `;

        // Agregamos la tarjeta al contenedor

        contenedorProductos.appendChild(tarjeta);

        // Asignamos el evento al boton Agregar al carrito

        const botonAgregar = tarjeta.querySelector(".btn-agregar");

        botonAgregar.addEventListener("click", function () {

            const idProducto = Number(botonAgregar.dataset.id);

            agregarAlCarrito(idProducto);

        });

    });

}


// 5. Mostramos un mensaje mientras esperamos la respuesta de la API

function mostrarCargando() {

    contenedorProductos.innerHTML = `
        <p class="mensaje-grilla">
            <i class="fa-solid fa-spinner fa-spin"></i>
            Cargando productos...
        </p>
    `;

}


// 6. Mostramos un mensaje si ocurre un error al cargar los productos

function mostrarError() {

    contenedorProductos.innerHTML = `
        <p class="mensaje-grilla">
            No pudimos cargar los productos.
            Probá de nuevo más tarde.
        </p>
    `;

}


// 7. Cargamos los productos desde la API REST

mostrarCargando();

cargarProductos()
    .then(function () {
        mostrarProductos();
    })
    .catch(function (error) {
        console.error(error);
        mostrarError();
    });


