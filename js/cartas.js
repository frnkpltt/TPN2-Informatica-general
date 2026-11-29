// ============================================
// Carta al Indio - cartas.js
// El usuario escribe una carta, la envía y ve una animación
// de la carta entrando en un buzón. Después aparece la carta
// escrita abajo, con un botón para escribir otra.
// Las cartas se guardan en localStorage.
// Todo el JS usa solo lo visto en clase.
// ============================================

// ---------- 1. Capturar elementos del DOM ----------
const formularioCarta = document.querySelector('#formularioCarta');
const inputRemitente = document.querySelector('#remitente');
const inputCarta = document.querySelector('#textoCarta');
const escenaBuzon = document.querySelector('#escenaBuzon');
const carta = document.querySelector('#carta');
const bandera = document.querySelector('#bandera');
const mensajeCarta = document.querySelector('#mensajeCarta');

// Carta escrita que aparece después de la animación
const cartaEnviada = document.querySelector('#cartaEnviada');
const cartaTexto = document.querySelector('#cartaTexto');
const cartaFirma = document.querySelector('#cartaFirma');
const botonOtraCarta = document.querySelector('#botonOtraCarta');

// ---------- 2. Variables globales ----------
// Duración de la animación de la carta, en milisegundos.
// Tiene que coincidir con la del CSS (animation: meterCarta 1.8s ...)
const DURACION_ANIMACION = 1800;

// Espera extra, después de la animación, antes de mostrar la carta escrita
const ESPERA_CARTA = 700;

// Cantidad mínima de letras que tiene que tener la carta
const MINIMO_LETRAS = 5;

// Array de objetos: cada objeto es una carta { nombre, texto }
let cartas = [];

// ---------- 3. Funciones de storage ----------

// Lee las cartas guardadas (si hay) y las carga en el array
function cargarCartas() {
    let guardadas = localStorage.getItem('cartasAlIndio');
    if (guardadas !== null) {
        cartas = JSON.parse(guardadas);
    }
}

// Guarda el array completo convertido a JSON
function guardarCartas() {
    localStorage.setItem('cartasAlIndio', JSON.stringify(cartas));
}

// ---------- 4. Funciones de validación ----------

// Devuelve true si el texto tiene algún número (del 0 al 9).
// Recorre el texto carácter por carácter, como si fuera un array.
function tieneNumeros(texto) {
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];
        if (caracter >= '0' && caracter <= '9') {
            return true;
        }
    }
    return false;
}

// Cuenta cuántos caracteres del texto no son espacios ni saltos de línea.
// Así un texto escrito solo con espacios cuenta como 0 letras.
function contarLetras(texto) {
    let cantidad = 0;
    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];
        if (caracter !== ' ' && caracter !== '\n') {
            cantidad++;
        }
    }
    return cantidad;
}

// ---------- 5. Animación del buzón y carta escrita ----------

// Oculta el formulario, muestra el buzón y arranca la animación
function animarEnvio(nombre, texto) {
    mensajeCarta.innerText = '';
    formularioCarta.classList.add('d-none');
    escenaBuzon.classList.remove('d-none');

    // Al agregar la clase "enviando", el CSS arranca la animación de la carta
    carta.classList.add('enviando');

    // Cuando la carta terminó de entrar, se levanta la bandera
    setTimeout(function () {
        bandera.classList.add('levantada');
        mensajeCarta.innerText = '¡Tu carta fue enviada!';
    }, DURACION_ANIMACION);

    // Un ratito después aparece la carta escrita abajo
    setTimeout(function () {
        mostrarCartaEscrita(nombre, texto);
    }, DURACION_ANIMACION + ESPERA_CARTA);
}

// Muestra la carta tal como la escribió el usuario
function mostrarCartaEscrita(nombre, texto) {
    // innerText (y no innerHTML) para que nadie pueda meter código HTML
    cartaTexto.innerText = texto;
    cartaFirma.innerText = nombre;

    cartaEnviada.classList.remove('d-none');
    botonOtraCarta.classList.remove('d-none');
}

// Deja la página lista para escribir una carta nueva.
// Se ejecuta solo cuando el usuario aprieta "Escribir otra carta".
function reiniciar() {
    // Saco las clases para que la animación pueda volver a arrancar la próxima vez
    carta.classList.remove('enviando');
    bandera.classList.remove('levantada');

    // Oculto el buzón, la carta escrita y el botón
    escenaBuzon.classList.add('d-none');
    cartaEnviada.classList.add('d-none');
    botonOtraCarta.classList.add('d-none');

    // Vuelvo a mostrar el formulario vacío
    formularioCarta.classList.remove('d-none');
    inputRemitente.value = '';
    inputCarta.value = '';
    mensajeCarta.innerText = '';
}

// ---------- 6. Enviar una carta nueva ----------
function enviarCarta(nombre, texto) {
    let nuevaCarta = {
        nombre: nombre,
        texto: texto
    };

    cartas.push(nuevaCarta);
    guardarCartas();
    animarEnvio(nombre, texto);
}

// ---------- 7. Eventos ----------

// Envío del formulario
formularioCarta.addEventListener('submit', function (e) {
    // Evita que el formulario recargue la página
    e.preventDefault();

    let nombre = inputRemitente.value;
    let texto = inputCarta.value;

    // Validaciones. El aviso se muestra en la página en lugar de usar alert
    // (la cátedra pide usar alert poco). Con el primer error se corta.
    if (contarLetras(nombre) === 0 || contarLetras(texto) === 0) {
        mensajeCarta.innerText = 'Completá tu nombre y tu carta antes de enviarla.';
        return;
    }

    if (tieneNumeros(nombre)) {
        mensajeCarta.innerText = 'Tu nombre no puede tener números.';
        return;
    }

    if (contarLetras(texto) < MINIMO_LETRAS) {
        mensajeCarta.innerText = 'Tu carta tiene que tener al menos ' + MINIMO_LETRAS + ' letras.';
        return;
    }

    enviarCarta(nombre, texto);
});

// Botón "Escribir otra carta"
botonOtraCarta.addEventListener('click', reiniciar);

// ---------- 8. Al cargar la página ----------
cargarCartas();