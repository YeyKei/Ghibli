const url = 'https://ghibliapi.vercel.app/films';
const cache = new Map();
const porPagina = 8;
let pagina = 1;
let resultados = [];

const filtros = document.querySelector('#filtros');
const buscar = document.querySelector('#buscar');
const director = document.querySelector('#director');
const grid = document.querySelector('#peliculas');
const estado = document.querySelector('#estado');
const paginas = document.querySelector('#paginas');
const anterior = document.querySelector('#anterior');
const siguiente = document.querySelector('#siguiente');
const reintentar = document.querySelector('#reintentar');

// /films ya incluye el detalle de las tarjetas. Una petición trae toda la colección.
async function obtenerPeliculas() {
  if (cache.has(url)) return cache.get(url);
  const respuesta = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!respuesta.ok) throw new Error('HTTP ' + respuesta.status);
  const lista = await respuesta.json();
  if (!Array.isArray(lista)) throw new Error('Se esperaba una lista');
  cache.set(url, lista);
  return lista;
}

function crearTarjeta(pelicula) {
  const ficha = document.querySelector('#tarjeta').content.cloneNode(true);
  const imagen = ficha.querySelector('img');
  const aviso = ficha.querySelector('.portada span');
  imagen.onerror = () => { imagen.hidden = true; aviso.hidden = false; };
  if (pelicula.movie_banner) imagen.src = pelicula.movie_banner;
  else imagen.onerror();
  ficha.querySelector('h2').textContent = pelicula.title;
  ficha.querySelector('.estreno').textContent = pelicula.release_date;
  ficha.querySelector('.minutos').textContent = pelicula.running_time + ' min';
  ficha.querySelector('.direccion').textContent = pelicula.director;
  ficha.querySelector('.nota').textContent = pelicula.rt_score + '/100';
  return ficha;
}

function mostrarPagina() {
  grid.replaceChildren();
  const inicio = (pagina - 1) * porPagina;
  for (const pelicula of resultados.slice(inicio, inicio + porPagina)) {
    grid.append(crearTarjeta(pelicula));
  }
  const total = Math.ceil(resultados.length / porPagina);
  paginas.hidden = total === 0;
  anterior.disabled = pagina <= 1;
  siguiente.disabled = pagina >= total;
  document.querySelector('#indicador').textContent = 'Página ' + pagina + ' de ' + total;
  estado.className = 'notification is-warning is-light';
  estado.textContent = total ? '' : 'No se encontraron películas con esos filtros.';
}

async function aplicarFiltros() {
  const controles = filtros.querySelectorAll('button, input, select');
  controles.forEach(control => control.disabled = true);
  grid.replaceChildren();
  paginas.hidden = true;
  reintentar.hidden = true;
  estado.className = 'notification is-info is-light';
  estado.textContent = 'Cargando películas…';
  try {
    const lista = await obtenerPeliculas();
    if (director.options.length === 1) {
      const nombres = [...new Set(lista.map(p => p.director))].sort();
      for (const nombre of nombres) director.add(new Option(nombre, nombre));
    }
    const texto = buscar.value.trim().toLowerCase();
    resultados = lista.filter(p => {
      const titulos = [p.title, p.original_title, p.original_title_romanised].join(' ').toLowerCase();
      return titulos.includes(texto) && (!director.value || p.director === director.value);
    });
    pagina = 1;
    mostrarPagina();
  } catch (error) {
    estado.className = 'notification is-danger is-light';
    estado.textContent = 'No se pudieron cargar las películas. Revisa tu conexión.';
    reintentar.hidden = false;
  } finally {
    controles.forEach(control => control.disabled = false);
  }
}

filtros.onsubmit = evento => { evento.preventDefault(); aplicarFiltros(); };
filtros.onreset = evento => {
  evento.preventDefault();
  buscar.value = '';
  director.value = '';
  aplicarFiltros();
};
director.onchange = aplicarFiltros;
reintentar.onclick = aplicarFiltros;
anterior.onclick = () => { pagina--; mostrarPagina(); };
siguiente.onclick = () => { pagina++; mostrarPagina(); };
aplicarFiltros();