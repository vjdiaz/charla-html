/*
 * Marco común de las presentaciones: botones de la barra, índice, pie y visor de imágenes.
 * Cada página de pages/ solo escribe sus pestañas y sus diapositivas.
 */
(() => {
  'use strict';

  const barra = document.querySelector('.barra');

  const boton = (id, titulo, trazo, extra = '') => `
    <button type="button" class="boton-barra" id="${id}" title="${titulo}" aria-label="${titulo}" ${extra}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${trazo}"/></svg>
    </button>`;

  barra.insertAdjacentHTML('afterbegin',
    boton('boton-panel', 'Mostrar u ocultar el índice', 'M4 6h16M4 12h16M4 18h16', 'aria-controls="panel"'));
  barra.insertAdjacentHTML('beforeend',
    boton('boton-presentar', 'Modo presentación (F)', 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'));

  barra.insertAdjacentHTML('afterend', `
    <nav class="panel" id="panel" aria-label="Diapositivas"></nav>
    <div class="velo" id="velo"></div>`);

  document.getElementById('escenario').insertAdjacentHTML('afterend', `
    <footer class="pie">
      <button type="button" id="anterior" aria-label="Diapositiva anterior"><span aria-hidden="true">‹</span> <span class="rotulo">Anterior</span></button>
      <progress id="progreso" aria-label="Progreso en la presentación" value="1" max="1"></progress>
      <output id="numero" aria-live="off"></output>
      <button type="button" id="siguiente" aria-label="Diapositiva siguiente"><span class="rotulo">Siguiente</span> <span aria-hidden="true">›</span></button>
    </footer>
    <dialog class="visor" id="visor" aria-label="Imagen ampliada">
      <button type="button" class="cerrar" id="cerrar-visor">Cerrar</button>
      <img src="data:," alt="">
    </dialog>`);
})();
