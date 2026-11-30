# Registro de uso de IA

## 1. Explorador de películas

**Solicitud.** Adaptar el ejercicio de la Pokédex a otra API pública con Bulma y documentar dos endpoints, el JSON y las reglas de uso. Se adjuntó la guía de la actividad.

**Resultado.** Con ayuda de IA se prepararon la página, la ficha de la API y las capturas. Se eligió Studio Ghibli. Cada tarjeta muestra el título, el año, el director, la duración y la puntuación. La lista ya incluye estos datos, así que basta consultar /films una vez.

**Pruebas.** En Edge, la pestaña Red mostró una petición a /films con estado 200 y se cargaron 22 películas. Con datos de esa respuesta se comprobó que el grid muestra dos columnas en celular y cuatro en escritorio. Buscar «totoro» dejó una película. Una búsqueda sin coincidencias mostró el aviso. Restablecer recuperó las 22 tarjetas desde la caché. También se probó el botón Reintentar después de simular un error de conexión.

## 2. Edición y entrega

**Solicitudes.** Abrir el proyecto en Visual Studio Code, usar un estilo sencillo y reunir únicamente lo que pide el profesor.

**Cambios.** Se abrió la carpeta en VS Code, se ordenó el código para facilitar su lectura y se acortó este registro. La entrega reúne la página, el PDF y las capturas de celular, escritorio y Red.

## Revisión del explorador

Solicitud: revisar la página y el código del explorador de Rick and Morty y adaptar la presentación a Studio Ghibli.

Resultado: se cambió el diseño a tarjetas con imágenes de las películas, buscador por título, selector de director y botones Anterior y Siguiente. Las películas se reparten en páginas de ocho. La lista queda en caché para buscar o cambiar de página.

Comprobación: se abrió la nueva página en Edge, se consultó /films y se revisaron la búsqueda, la paginación y las vistas de dos y cuatro columnas.