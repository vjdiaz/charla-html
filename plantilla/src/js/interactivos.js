/*
 * Componentes interactivos. Cada uno se activa por un atributo data-* del HTML,
 * que ya contiene todo el texto necesario para leerse sin JavaScript.
 */
(() => {
  'use strict';

  const todos = (sel, f) => document.querySelectorAll(sel).forEach(f);
  const avisar = () => document.dispatchEvent(new Event('contenido'));
  const crear = (tag, clase, texto = '') => {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    el.textContent = texto;
    return el;
  };

  /* ----- Copiar código ----- */
  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      const area = document.createElement('textarea');
      area.value = texto;
      document.body.append(area);
      area.select();
      const hecho = document.execCommand('copy');
      area.remove();
      return hecho;
    }
  }

  todos('[data-copiar]', (boton) => {
    let reloj;
    boton.addEventListener('click', async () => {
      const hecho = await copiar(boton.closest('figure').querySelector('pre').textContent);
      boton.textContent = hecho ? 'Copiado' : 'No se pudo copiar';
      boton.focus({ preventScroll: true });
      clearTimeout(reloj);
      reloj = setTimeout(() => { boton.textContent = 'Copiar'; }, 1800);
    });
  });

  /* ----- Ampliar imágenes ----- */
  const visor = document.getElementById('visor');
  todos('[data-ampliar]', (boton) => {
    const img = boton.querySelector('img');
    boton.setAttribute('aria-label', `Ampliar imagen: ${img.alt}`);
    boton.addEventListener('click', () => {
      const grande = visor.querySelector('img');
      grande.src = img.src;
      grande.alt = img.alt;
      visor.showModal();
    });
  });
  visor.addEventListener('click', (e) => {
    if (e.target === visor || e.target.id === 'cerrar-visor') visor.close();
  });

  /* ----- Fichas: la explicación de la elegida se lee debajo ----- */
  todos('[data-fichas]', (lista) => {
    const salida = crear('p', 'ficha-detalle');
    salida.setAttribute('aria-live', 'polite');
    const botones = [...lista.children].map((li) => {
      const boton = crear('button');
      const detalle = li.querySelector('.detalle');
      boton.type = 'button';
      boton.append(...li.childNodes);
      li.replaceChildren(boton);
      boton.addEventListener('click', () => {
        botones.forEach((b) => b.setAttribute('aria-pressed', b === boton));
        salida.replaceChildren(crear('strong', '', boton.querySelector('strong').textContent), `: ${detalle.textContent}`);
        avisar();
      });
      return boton;
    });
    lista.after(salida);
    botones[0].click();
  });

  /* ----- Solución: oculta hasta que se pide. Sirve de modelo para otros interactivos ----- */
  todos('[data-solucion]', (caja) => {
    const boton = caja.querySelector('button');
    const abrir = (si) => {
      caja.classList.toggle('cerrada', !si);
      boton.setAttribute('aria-expanded', si);
      boton.textContent = si ? 'Ocultar la solución' : 'Ver la solución';
      avisar();
    };
    boton.addEventListener('click', () => abrir(caja.classList.contains('cerrada')));
    abrir(false);
  });
})();
