// ============================================
// Carta al Indio - carta.js
// El usuario escribe una carta, la envía y ve una animación
// de la carta entrando en un buzón.
// Las cartas se guardan en localStorage pero no se muestran
// en la página: son cartas privadas para el Indio.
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

// ---------- 2. Variables globales ----------
// Duración de la animación de la carta, en milisegundos.
// Tiene que coincidir con la del CSS (animation: meterCarta 1.8s ...)
const DURACION_ANIMACION = 1800;

// Tiempo total hasta que el formulario vuelve a aparecer
const TIEMPO_REINICIO = 4500;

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

// ---------- 4. Animación del buzón ----------

// Oculta el formulario, muestra el buzón y arranca la animación
function animarEnvio() {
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

    // Después vuelve todo a como estaba, por si quiere mandar otra
    setTimeout(reiniciar, TIEMPO_REINICIO);
}

// Deja la página lista para escribir una carta nueva
function reiniciar() {
    // Saco las clases para que la animación pueda volver a arrancar la próxima vez
    carta.classList.remove('enviando');
    bandera.classList.remove('levantada');

    escenaBuzon.classList.add('d-none');
    formularioCarta.classList.remove('d-none');

    // Vacío los campos del formulario
    inputRemitente.value = '';
    inputCarta.value = '';
    mensajeCarta.innerText = '';
}

// ---------- 5. Enviar una carta nueva ----------
function enviarCarta(nombre, texto) {
    let nuevaCarta = {
        nombre: nombre,
        texto: texto
    };

    cartas.push(nuevaCarta);
    guardarCartas();
    animarEnvio();
}

// ---------- 6. Evento del formulario ----------
formularioCarta.addEventListener('submit', function (e) {
    // Evita que el formulario recargue la página
    e.preventDefault();

    let nombre = inputRemitente.value;
    let texto = inputCarta.value;

    // Validación: los dos campos tienen que estar completos.
    // El aviso se muestra en la página en lugar de usar alert
    // (la cátedra pide usar alert poco)
    if (nombre === '' || texto === '') {
        mensajeCarta.innerText = 'Completá tu nombre y tu carta antes de enviarla.';
        return;
    }

    enviarCarta(nombre, texto);
});

// ---------- 7. Al cargar la página ----------
cargarCartas();