// ============================================
// Línea de tiempo - linea-de-tiempo.js
// Requiere Typewriter.js (CDN) cargado antes en el HTML
//
// Los comentarios marcados con [FUERA DE CLASE] explican
// elementos que no se vieron en la cursada y salen de la
// documentación de la librería o de JavaScript.
// Typewriter: safi.me.uk/typewriterjs
// ============================================

const hitos = [
    {
        anio: '1949',
        titulo: 'Nacimiento del Indio Solari',
        descripcion: 'El 17 de enero nace Carlos Alberto Solari, en Paraná, Entre Ríos.',
        imagen: 'img/linea-de-tiempo/1949.jpg'
    },
    {
        anio: '1960s',
        titulo: 'Infancia en La Plata',
        descripcion: 'El Indio y su familia se mudan a la ciudad de La Plata, en Buenos Aires. Allí es donde conoce a Isa Portugheis, quien terminó siendo baterista de Los Redondos.',
        imagen: 'img/linea-de-tiempo/1960.jpg'
    },
    {
        anio: '1970s',
        titulo: 'Juventud en La Plata',
        descripcion: 'El Indio se queda con la casa de su familia en la ciudad, luego de que ellos se mudaran a Valeria del Mar. En esas épocas de juventud comenzó a formar sus círculos de músicos amigos y a fundar el núcleo fundacional de la mítica banda de Los Redondos.',
        imagen: 'img/linea-de-tiempo/1970.jpg'
    },
    {
        anio: '1973',
        titulo: 'Casamiento',
        descripcion: 'En este año el Indio se casa con su novia Andrea, a partir de quien conoce a otros futuros integrantes de la banda, como Skay y la Negra Poli.',
        imagen: 'img/linea-de-tiempo/1973.jpg'
    },
    {
        anio: '1978',
        titulo: 'Show debut de Los Redondos',
        descripcion: 'Se presentan como banda por primera vez el 7 de enero en el bar El Polaco en la provincia de Salta. El contexto sociopolítico del país era complejo, al encontrarse en plena dictadura. La banda existió como resistencia ante la violencia institucional.',
        imagen: 'img/linea-de-tiempo/1978.jpg'
    },
    {
        anio: '1980s',
        titulo: 'Desarrollo de la banda',
        descripcion: 'La banda hace shows en vivo a lo largo de los años, moviéndose en un circuito underground.',
        imagen: 'img/linea-de-tiempo/1980.jfif'
    },
    {
        anio: '1985',
        titulo: 'Primer disco',
        descripcion: 'La banda edita su primer disco Gulp!, y la discografía siguió creciendo a partir de allí, sacando discos de gran reconocimiento como Oktubre.',
        imagen: 'img/linea-de-tiempo/1985.jfif'
    },
    {
        anio: '1989',
        titulo: 'Segundo casamiento',
        descripcion: 'Luego de separarse con Andrea, el Indio contrae matrimonio con Virginia Mones Ruiz, “Viru”, quien lo acompañó hasta su muerte.',
        imagen: 'img/linea-de-tiempo/1989.jfif'
    },
    {
        anio: '1990s',
        titulo: 'Popularización de la banda',
        descripcion: 'La música de Los Redondos comienza a sonar cada vez más y el público argentino acude a recitales masivos para escucharlos. Generan una fuerte identificación con sus seguidores y encuentran un estilo único.',
        imagen: 'img/linea-de-tiempo/1990.jpg'
    },
    {
        anio: '2000',
        titulo: 'Nacimiento de su hijo',
        descripcion: 'Bruno, el único hijo del Indio, nace en los 2000s luego de que el matrimonio se mude a su residencia en Parque Leloir, Buenos Aires.',
        imagen: 'img/linea-de-tiempo/2000.jpg'
    },
    {
        anio: '2001',
        titulo: 'Quiebre de la banda',
        descripcion: 'Los Redondos se separan en su mayor auge, sin dar demasiadas explicaciones y dejando a miles de fanáticos con el corazón partido.',
        imagen: 'img/linea-de-tiempo/2001.jpg'
    },
    {
        anio: '2004',
        titulo: 'Nueva etapa',
        descripcion: 'El Indio da inicio a una nueva etapa en su carrera junto a la banda Los Fundamentalistas del Aire Acondicionado y sacando álbumes solistas como El Tesoro de los Inocentes. Su último disco solista fue El Ruiseñor, el Amor y la Muerte en 2018.',
        imagen: 'img/linea-de-tiempo/2004.jpg'
    },
    {
        anio: '2016',
        titulo: 'Parkinson',
        descripcion: 'El Indio confirma públicamente que sufre de esta enfermedad, a la que apodó “Mister Parkinson”.',
        imagen: 'img/linea-de-tiempo/2016.jfif'
    },
    {
        anio: '2017',
        titulo: 'Show en Olavarría',
        descripcion: 'Los Fundamentalistas se presentaron junto al Indio por última vez el 11 de marzo de ese año, con un show gigante de aproximadamente 250.000 personas. Dos personas perdieron la vida debido a la difícil capacidad de control ante la masividad. El Indio ya se veía claramente afectado por el parkinson y este episodio aceleró el deterioro.',
        imagen: 'img/linea-de-tiempo/2017.jpg'
    },
    {
        anio: '2021-2023',
        titulo: 'Últimos proyectos',
        descripcion: 'El Indio continuó creando proyectos musicales, como El Mister y los Marsupiales Extintos, sin sacar ningún álbum nuevo, solo sencillos. En 2023 confirma su retiro oficial de los escenarios, debido al profundo avance de su enfermedad.',
        imagen: 'img/linea-de-tiempo/2023.jfif'
    },
    {
        anio: '2026',
        titulo: 'Título de Honoris Causa',
        descripcion: 'En mayo recibe el Doctorado Honoris Causa por parte de la Universidad de Buenos Aires, en reconocimiento a su amplia carrera e influencia social.',
        imagen: 'img/linea-de-tiempo/2026.jpg'
    },
    {
        anio: '2026',
        titulo: 'Fallecimiento',
        descripcion: 'El 5 de junio el Indio fallece a causa de un ACV provocado por el parkinson, en su casa en Parque Leloir. La noticia conmovió a millones de personas, que se movilizaron en un sentido funeral el 7 de junio en Parque Domínico en Avellaneda, Buenos Aires. Duró 18 horas y se ocuparon unas 60 cuadras de fila para poder dar el último adiós a un gran músico, figura y referente de la historia argentina.',
        imagen: 'img/linea-de-tiempo/2026-2.jpg'
    },
];


const lineaTiempo = document.querySelector('#lineaTiempo');

// ============================================
// Estado del recorrido
// ============================================

// false = el recorrido avanza (se escribe el texto y la página baja sola)
// true = todo está frenado y el usuario puede moverse libremente
let enPausa = false;

// Posición (en el array hitos) del hito que se está mostrando ahora
let indiceActual = 0;

// true cuando el hito actual ya se completó con el botón ⏩
// y todavía no empezó el siguiente
let hitoCompleto = false;

// Guarda la máquina de escribir del hito que se está escribiendo ahora,
// para poder frenarla o arrancarla desde los botones
let maquinaActual = null;

// Tarjeta del hito que se está escribiendo ahora
let tarjetaActual = null;

// ============================================
// Botonera fija abajo de la pantalla
// ============================================

let botonera = document.createElement('div');
botonera.id = 'botoneraRecorrido';

// Botón ⏯: reproduce y pausa
let botonPausa = document.createElement('button');
botonPausa.innerText = '⏯';
botonPausa.title = 'Reproducir / pausar';

// Botón ⏩: completa el hito que se está escribiendo
let botonAdelantar = document.createElement('button');
botonAdelantar.innerText = '⏩';
botonAdelantar.title = 'Mostrar el hito completo';

botonera.append(botonPausa);
botonera.append(botonAdelantar);
document.body.append(botonera);

// ---------- Botón ⏯ ----------
botonPausa.addEventListener('click', function () {
    // Invierte el valor: si era false pasa a true, y al revés
    enPausa = !enPausa;

    // Le pone o le saca la clase "pausado" para que el CSS lo pinte distinto
    botonPausa.classList.toggle('pausado');

    if (enPausa) {
        // [FUERA DE CLASE] stop() frena la máquina de escribir justo donde está.
        // No se escriben letras nuevas, así que la página tampoco baja.
        maquinaActual.stop();
    } else if (hitoCompleto) {
        // Si el hito se había completado con ⏩, sigue con el próximo
        escribirHito(indiceActual + 1);
    } else {
        // [FUERA DE CLASE] start() vuelve a arrancar la máquina desde donde quedó
        maquinaActual.start();
    }
});

// ---------- Botón ⏩ ----------
botonAdelantar.addEventListener('click', function () {
    // Si el hito ya está completo, no hay nada que adelantar
    if (hitoCompleto) {
        return;
    }

    let hito = hitos[indiceActual];

    // Freno la máquina para que no siga escribiendo encima
    maquinaActual.stop();

    // Reemplazo lo que se llevaba escrito por el hito completo
    tarjetaActual.innerHTML =
        '<img src="' + hito.imagen + '" alt="' + hito.titulo + '" class="img-hito">' +
        '<h3>' + hito.anio + ' · ' + hito.titulo + '</h3>' +
        '<p>' + hito.descripcion + '</p>';

    hitoCompleto = true;

    // Si el recorrido no está pausado, baja hasta el hito y,
    // después de una pausa corta, empieza el siguiente
    if (!enPausa) {
        // [FUERA DE CLASE] scrollIntoView: ver la explicación más abajo
        tarjetaActual.scrollIntoView({ block: 'end' });

        setTimeout(function () {
            // Vuelvo a revisar: en esta espera el usuario pudo haber pausado,
            // o haber apretado ⏯ y empezado el siguiente
            if (!enPausa && hitoCompleto) {
                escribirHito(indiceActual + 1);
            }
        }, 800);
    }
});

// ============================================
// Escritura de los hitos
// ============================================

function escribirHito(i) {
    // Corte: si ya no quedan hitos, termina y saca la botonera de la pantalla
    if (i >= hitos.length) {
        botonera.remove();
        return;
    }

    // Actualizo el estado: este es el hito actual y todavía no está completo
    indiceActual = i;
    hitoCompleto = false;

    let hito = hitos[i];

    // Creo la tarjeta vacía y la sumo a la página
    let tarjeta = document.createElement('div');
    tarjeta.classList.add('hito');
    lineaTiempo.append(tarjeta);
    tarjetaActual = tarjeta;

    // [FUERA DE CLASE] new Typewriter(elemento, opciones) crea la máquina de escribir
    // de la librería Typewriter.js, que va a escribir adentro de "tarjeta".
    let maquina = new Typewriter(tarjeta, {
        // [FUERA DE CLASE] delay: milisegundos de espera entre cada letra (más alto = más lento)
        delay: 40,
        // [FUERA DE CLASE] cursor: el carácter del cursor; con comillas vacías se oculta
        cursor: '',

        // [FUERA DE CLASE] onCreateTextNode: función que la librería ejecuta cada vez
        // que escribe una letra. "letra" es el carácter que está por escribir y
        // "nodo" es ese carácter ya preparado para mostrarse en la página.
        // Como en pausa no se escriben letras, esta función tampoco se ejecuta
        // y la página no baja.
        onCreateTextNode: function (letra, nodo) {
            // [FUERA DE CLASE] scrollIntoView mueve la página hasta que el elemento
            // quede a la vista. { block: 'end' } hace que se vea su borde inferior,
            // así siempre queda a la vista lo último que se escribió.
            tarjeta.scrollIntoView({ block: 'end' });

            // Le devuelvo la letra a la librería para que la muestre.
            // Sin esta línea el texto no aparece en la página
            return nodo;
        }
    });

    // La guardo como la máquina actual para que los botones puedan frenarla
    maquinaActual = maquina;

    maquina
        // [FUERA DE CLASE] pasteString pega el contenido de una sola vez, sin efecto
        // de escritura. Se usa para la imagen, que no tiene letras para escribir.
        .pasteString('<img src="' + hito.imagen + '" alt="' + hito.titulo + '" class="img-hito">')
        // [FUERA DE CLASE] typeString escribe el texto letra por letra.
        // Acepta etiquetas HTML (h3, p), que la librería arma como elementos reales.
        .typeString('<h3>' + hito.anio + ' · ' + hito.titulo + '</h3>')
        .typeString('<p>' + hito.descripcion + '</p>')
        // [FUERA DE CLASE] pauseFor espera la cantidad de milisegundos indicada
        .pauseFor(800)
        // [FUERA DE CLASE] callFunction ejecuta una función en ese punto de la cadena,
        // es decir, cuando terminó de escribir y de esperar
        .callFunction(function () {
            escribirHito(i + 1);   // pasa al siguiente hito
        })
        // [FUERA DE CLASE] start arranca la máquina. Sin esta línea no pasa nada.
        .start();
}

// Arranca con el primer hito
escribirHito(0);