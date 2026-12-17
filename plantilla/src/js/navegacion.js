/*
 * Navegación: una sola diapositiva visible, identificada por la URL (pagina.html#/diapositiva).
 * El id de cada <section> es esa misma ruta, así que añadir una diapositiva solo exige
 * escribir su <section> en la página; el índice y la numeración se calculan aquí.
 */
(() => {
  'use strict';

  const raiz = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const panel = $('panel');
  const laminas = [...document.querySelectorAll('.diapositiva')];
  const estrecha = matchMedia('(max-width: 800px)');
  const tituloBase = document.title;

  let actual = null;

  /* ----- Memoria: última diapositiva vista en cada presentación ----- */
  const clave = (ruta) => 'ultima:' + ruta.split('/').pop();
  const memoria = {
    leer(ruta) { try { return sessionStorage.getItem(clave(ruta)) || ''; } catch { return ''; } },
    guardar(id) { try { sessionStorage.setItem(clave(location.pathname), '#' + id); } catch { /* sin memoria */ } },
  };

  for (const pestana of document.querySelectorAll('.pestanas a')) {
    const esta = pestana.getAttribute('aria-current') === 'page';
    pestana.addEventListener('click', (e) => {
      if (esta) e.preventDefault();
      else pestana.hash = memoria.leer(pestana.pathname);
    });
    if (esta) pestana.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  /* ----- Índice ----- */
  function enlace(lamina, texto) {
    const a = document.createElement('a');
    a.href = '#' + lamina.id;
    a.textContent = texto;
    return a;
  }

  function crearIndice() {
    const lista = document.createElement('ul');
    const secciones = new Map();
    for (const l of laminas) {
      const nombre = l.dataset.seccion;
      if (!secciones.has(nombre)) secciones.set(nombre, []);
      secciones.get(nombre).push(l);
    }

    for (const [nombre, grupo] of secciones) {
      const li = document.createElement('li');
      if (grupo.length === 1) {
        li.append(enlace(grupo[0], nombre));
      } else {
        const detalles = document.createElement('details');
        const resumen = document.createElement('summary');
        const sub = document.createElement('ul');
        resumen.textContent = nombre;
        for (const lamina of grupo) {
          const item = document.createElement('li');
          const conSeccion = lamina.querySelector('.banda .seccion');
          item.append(enlace(lamina, conSeccion ? lamina.querySelector('.subtitulo').textContent : 'Visión general'));
          sub.append(item);
        }
        detalles.append(resumen, sub);
        li.append(detalles);
      }
      lista.append(li);
    }
    return lista;
  }

  panel.append(crearIndice());
  laminas.forEach((l, i) => {
    l.querySelector('h2').tabIndex = -1;
    l.dataset.numero = `${i + 1}/${laminas.length}`;
  });

  function alternarPanel(abrir = raiz.classList.contains('sin-panel')) {
    raiz.classList.toggle('sin-panel', !abrir);
    $('boton-panel').setAttribute('aria-expanded', abrir);
  }

  /* ----- Diapositiva activa ----- */
  function deRuta() {
    let ruta = location.hash.slice(1);
    try { ruta = decodeURIComponent(ruta); } catch { /* ruta mal codificada: no existirá */ }
    return laminas.find((l) => l.id === ruta) || laminas[0];
  }

  function mostrar(lamina, enfocar = true) {
    const n = laminas.indexOf(lamina);
    raiz.style.setProperty('--sentido', laminas.indexOf(actual) > n ? -1 : 1);
    actual?.classList.remove('activa');
    lamina.classList.add('activa');
    actual = lamina;
    memoria.guardar(lamina.id);

    for (const a of panel.querySelectorAll('a')) {
      if (a.hash !== '#' + lamina.id) {
        a.removeAttribute('aria-current');
        continue;
      }
      a.setAttribute('aria-current', 'page');
      for (const d of panel.querySelectorAll('details')) d.open = d.contains(a);
      a.scrollIntoView({ block: 'nearest' });
    }

    $('progreso').max = laminas.length;
    $('progreso').value = n + 1;
    $('numero').textContent = lamina.dataset.numero;
    $('anterior').disabled = n === 0;
    $('siguiente').disabled = n === laminas.length - 1;

    const titulo = lamina.querySelector('h2');
    document.title = n ? `${titulo.textContent.trim().replace(/\s+/g, ' ')} | ${tituloBase}` : tituloBase;
    if (enfocar) titulo.focus({ preventScroll: true });
    lamina.scrollTop = 0;
    ajustar();
  }

  const ir = (lamina) => { if (lamina && lamina !== actual) location.hash = lamina.id; };
  const mover = (salto) => ir(laminas[laminas.indexOf(actual) + salto]);

  /* ----- Ajuste: reduce la letra hasta que la diapositiva quepa sin desplazamiento ----- */
  function encajar(lamina) {
    lamina.style.removeProperty('--escala');
    for (let e = 0.97; e > 0.5 && lamina.scrollHeight > lamina.clientHeight; e -= 0.03) {
      lamina.style.setProperty('--escala', e.toFixed(2));
    }
  }

  function ajustar() {
    if (!actual || raiz.classList.contains('imprimiendo')) return;
    if (raiz.classList.contains('presentacion')) encajar(actual);
    else actual.style.removeProperty('--escala');
  }

  /* ----- Presentación ----- */
  function presentar(activar = !raiz.classList.contains('presentacion')) {
    raiz.classList.toggle('presentacion', activar);
    if (activar) raiz.requestFullscreen?.().catch(() => { /* sin permiso: ocupa la ventana */ });
    else if (document.fullscreenElement) document.exitFullscreen();
    actual.querySelector('h2').focus({ preventScroll: true });
    ajustar();
  }

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && raiz.classList.contains('presentacion')) presentar(false);
  });
  new ResizeObserver(ajustar).observe($('escenario'));
  /* Los componentes avisan cuando cambia su tamaño */
  document.addEventListener('contenido', ajustar);

  /* ----- Impresión ----- */
  let plegados = [];

  addEventListener('beforeprint', () => {
    plegados = [...document.querySelectorAll('.arbol details:not([open])')];
    for (const d of plegados) d.open = true;
    raiz.classList.add('imprimiendo');
    laminas.forEach(encajar);
  });

  addEventListener('afterprint', () => {
    raiz.classList.remove('imprimiendo');
    for (const d of plegados) d.open = false;
    for (const l of laminas) l.style.removeProperty('--escala');
    ajustar();
  });

  /* ----- Eventos ----- */
  addEventListener('hashchange', () => {
    mostrar(deRuta());
    if (estrecha.matches) alternarPanel(false);
  });

  $('anterior').addEventListener('click', () => mover(-1));
  $('siguiente').addEventListener('click', () => mover(1));
  $('boton-presentar').addEventListener('click', () => presentar(true));
  $('boton-panel').addEventListener('click', () => alternarPanel());
  $('velo').addEventListener('click', () => alternarPanel(false));
  panel.addEventListener('click', (e) => {
    if (estrecha.matches && e.target.closest('a')) alternarPanel(false);
  });
  estrecha.addEventListener('change', () => alternarPanel(!estrecha.matches));

  addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || $('visor').open) return;
    if (e.target.closest?.('input, textarea, select')) return;
    const accion = {
      ArrowRight: () => mover(1),
      PageDown: () => mover(1),
      ArrowLeft: () => mover(-1),
      PageUp: () => mover(-1),
      Home: () => ir(laminas[0]),
      End: () => ir(laminas.at(-1)),
      f: () => presentar(),
      F: () => presentar(),
      Escape: () => {
        if (raiz.classList.contains('presentacion')) presentar(false);
        else if (estrecha.matches) alternarPanel(false);
      },
    }[e.key];
    if (!accion) return;
    if (e.key !== 'Escape') e.preventDefault();
    accion();
  });

  alternarPanel(!estrecha.matches);
  mostrar(deRuta(), false);
})();
