
// RECORRIDO INTERACTIVO DEL ENSAYO

const ensayo = document.querySelector("#ensayo");
const contenidoOriginal = document.querySelector(".contenido-ensayo");

// Seleccionamos los seis apartados del ensayo
const apartados = [
    contenidoOriginal.querySelector(".introduccion-ensayo"),
    contenidoOriginal.querySelectorAll(".bloque-ensayo")[0],
    contenidoOriginal.querySelectorAll(".bloque-ensayo")[1],
    contenidoOriginal.querySelectorAll(".bloque-ensayo")[2],
    contenidoOriginal.querySelectorAll(".bloque-ensayo")[3],
    contenidoOriginal.querySelector(".conclusion-ensayo")
];

// Posición del apartado que se está mostrando
let apartadoActual = 0;


// CREACIÓN DE LA TARJETA

const tarjeta = document.createElement("div");

tarjeta.id = "tarjetaEnsayo";
tarjeta.className = "card bg-black text-white border border-danger my-4";

tarjeta.innerHTML = `
    <div class="card-body p-4">

        <div class="text-center mb-4">
            <h3 class="card-title" id="tituloApartado"></h3>
        </div>

        <div class="d-flex justify-content-between align-items-center mb-4">

            <button
                type="button"
                class="btn btn-outline-danger"
                id="anteriorApartado"
                aria-label="Apartado anterior">
                &#10094;
            </button>

            <p class="mb-0" id="numeroApartado"></p>

            <button
                type="button"
                class="btn btn-outline-danger"
                id="siguienteApartado"
                aria-label="Apartado siguiente">
                &#10095;
            </button>

        </div>

        <div id="textoApartado"></div>

    </div>
`;

// Insertamos la tarjeta antes del contenido original
contenidoOriginal.before(tarjeta);

// Ocultamos el ensayo original
contenidoOriginal.hidden = true;


// ELEMENTOS DE LA TARJETA

const numeroApartado = document.querySelector("#numeroApartado");
const tituloApartado = document.querySelector("#tituloApartado");
const textoApartado = document.querySelector("#textoApartado");

const botonAnterior = document.querySelector("#anteriorApartado");
const botonSiguiente = document.querySelector("#siguienteApartado");


// MOSTRAR EL APARTADO ACTUAL

function mostrarApartado() {

    const apartado = apartados[apartadoActual];

    // Obtenemos el título
    const titulo = apartado.querySelector("h3");

    tituloApartado.textContent = titulo.textContent;

    // Mostramos el número de apartado
    numeroApartado.textContent =
        "Apartado " + (apartadoActual + 1) +
        " / " + apartados.length;

    // Mostramos el contenido del apartado
    textoApartado.innerHTML = apartado.innerHTML;

    // Desactivamos las flechas al llegar a los extremos
    if (apartadoActual == 0) {
        botonAnterior.disabled = true;
    } else {
        botonAnterior.disabled = false;
    }

    if (apartadoActual == apartados.length - 1) {
        botonSiguiente.disabled = true;
    } else {
        botonSiguiente.disabled = false;
    }
}


// PASAR AL APARTADO ANTERIOR

botonAnterior.addEventListener("click", function() {

    if (apartadoActual > 0) {
        apartadoActual = apartadoActual - 1;
        mostrarApartado();
    }

});


// PASAR AL APARTADO SIGUIENTE

botonSiguiente.addEventListener("click", function() {

    if (apartadoActual < apartados.length - 1) {
        apartadoActual = apartadoActual + 1;
        mostrarApartado();
    }

});


// MOSTRAMOS EL PRIMER APARTADO AL ENTRAR

mostrarApartado();
