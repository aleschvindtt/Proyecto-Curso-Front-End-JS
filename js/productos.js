/* ============================================================
   PRODUCTOS DESDE LA API (MockAPI)
   Obtenemos los productos de Music World mediante fetch
   y los adaptamos al formato utilizado por nuestro sistema.
   ============================================================ */

// Direccion de la API REST

const URL_API = "https://6b0e0b959c7de9cee405c6d8.mockapi.io/api/v1/productos";

// Array que se completa al recibir la respuesta de la API

let productos = [];

// Adapta los productos recibidos al formato de Music World

function adaptarProducto(productoApi) {
    return {
        id: Number(productoApi.id),
        categoria: productoApi.categoria,
        artista: productoApi.artista,
        nombre: productoApi.nombre,
        precio: productoApi.precio,
        imagen: productoApi.imagen
    };
}

// Solicita los productos a la API y los guarda en el array

function cargarProductos() {
    return fetch(URL_API)
        .then(function (respuesta) {
            if (!respuesta.ok) {
                throw new Error("Error " + respuesta.status);
            }

            return respuesta.json();
        })
        .then(function (datos) {
            productos = datos.map(adaptarProducto);
            return productos;
        });
}

