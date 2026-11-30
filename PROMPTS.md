# Registro de uso de IA

# Solicitud
«¿Me ayudas con el filtro de director? Quiero que al cambiar de director se vuelva a mostrar la primera página de resultados. ¿Dónde pongo pagina = 1?»

# Resultado
pagina = 1 va dentro de aplicarFiltros(), justo después de filtrar las películas y antes de llamar a mostrarPagina().

# Prueba para comprobarlo
Ir a la página 2, elegir un director y revisar que el indicador vuelva a «Página 1» y que las tarjetas muestren películas de ese director.

# Solicitud
«¿Cómo hago para que, si busco una película que no existe, salga un mensajito? Ahorita se queda vacío y parece que no cargó».

# Resultado
En mostrarPagina(), si la búsqueda devuelve cero películas, se muestra el mensaje «No se encontraron películas con esos filtros» y se ocultan los botones de paginación.

# Prueba
Buscar zzzzz para ver el aviso. Después, pulsar Limpiar filtros y comprobar que vuelvan a aparecer las películas.
