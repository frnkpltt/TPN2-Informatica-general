// despedida.js — galería de la despedida

async function cargarDespedida() {
  try {
    const respuesta = await fetch('js/despedida.json');
    if (!respuesta.ok) {
      throw new Error('Error HTTP ' + respuesta.status);
    }
    const datos = await respuesta.json();
    return datos.fotos;
  } catch (error) {
    console.error('No se pudo cargar la galería:', error);
    return [];
  }
}

function construirGaleria(fotos) {
  const diapositivas = document.querySelector('#diapositivasDespedida');
  const indicadores = document.querySelector('#indicadoresDespedida');

  for (let i = 0; i < fotos.length; i++) {
    const f = fotos[i];

    // Diapositiva
    const item = document.createElement('div');
    item.classList.add('carousel-item');
    if (i === 0) item.classList.add('active');   // sin una diapositiva "active", no se ve nada

    const img = document.createElement('img');
    img.src = f.src;
    img.alt = f.alt;
    img.classList.add('d-block', 'w-100');
    if (i > 0) img.loading = 'lazy';

    

    item.append(img);
    diapositivas.append(item);

    // Indicador (el puntito de abajo)
    const punto = document.createElement('button');
    punto.type = 'button';
    punto.setAttribute('data-bs-target', '#carruselDespedida');
    punto.setAttribute('data-bs-slide-to', String(i));
    punto.setAttribute('aria-label', 'Foto ' + (i + 1));
    if (i === 0) {
      punto.classList.add('active');
      punto.setAttribute('aria-current', 'true');
    }
    indicadores.append(punto);
  }

  // Se crea ya, así el deslizamiento táctil funciona desde el principio. Sin reproducción automática.
  new bootstrap.Carousel('#carruselDespedida', { ride: false });
}

async function iniciarGaleria() {
  const fotos = await cargarDespedida();

  if (fotos.length === 0) {
    document.querySelector('.galeria-despedida').hidden = true;
    return;
  }
  construirGaleria(fotos);
}

iniciarGaleria();