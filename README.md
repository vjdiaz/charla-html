# charla-html

Plantilla para hacer presentaciones en forma de página web, con HTML, CSS y JavaScript. Se abren con doble clic, sin instalar dependencias ni generar nada.

Al preparar varias presentaciones se repite casi todo menos el contenido. La plantilla aporta esa parte común: aspecto, navegación con teclado, modo presentación, componentes y exportación a PDF. El trabajo se reparte en dos carpetas:

- **`notes/`**, para pensar: las ideas en texto seguido, antes de repartirlas en diapositivas.
- **`src/`**, para presentar: la página web, que se puede publicar sola.

Incluye también un manual, en `docs/`. Para verla sin instalarla, descarga este repositorio y abre `plantilla/src/index.html`.

## Instalación y uso

Necesitas [Node.js](https://nodejs.org/), solo para la descarga.

1. Desde la raíz de tu proyecto, descarga la plantilla en una carpeta nueva:

   ```bash
   npx giget@latest gh:vjdiaz/charla-html/plantilla presentacion
   ```

2. Abre `presentacion/src/index.html` para comprobar que funciona.
3. Escribe el título y la descripción en `presentacion/README.md`.
4. Sigue el apartado «Empezar» de `presentacion/docs/manual.md`.

Puedes cambiar `presentacion` por otro nombre. La carpeta debe ser nueva o estar vacía: si ya tiene contenido, giget se detiene sin modificar nada.

Si tu proyecto usa git, confirma la carpeta como cualquier otro cambio. Si la presentación va a ser un proyecto por sí misma, crea su historial con `git init` dentro de ella.

### Qué es giget

[giget](https://github.com/unjs/giget) es una herramienta de código abierto, mantenida por UnJS, que descarga los archivos de un repositorio sin su historial de git. No hay que instalarla: `npx` la ejecuta directamente. Por eso cada presentación es una copia independiente, que puedes modificar con libertad.

### Llevar mejoras a una presentación ya creada

Los cambios posteriores de la plantilla no llegan a las presentaciones ya creadas. Si quieres incorporarlos, copia a mano los ficheros de `src/css/` y `src/js/` que hayan cambiado. Antes, compara las dos versiones para no perder lo que hayas adaptado, sobre todo en `src/css/tokens/` y en los componentes interactivos propios.

## Desarrollo

Lo que recibe cada proyecto está en [`plantilla/`](./plantilla/), tal como se descarga. Su `README.md` está escrito para esas presentaciones, no para este repositorio, y explica la estructura de carpetas. El uso detallado está en [`plantilla/docs/manual.md`](./plantilla/docs/manual.md).

`LICENSE` está repetido en `plantilla/` para que acompañe a cada copia: si cambias uno, cambia el otro.

Los commits siguen [Conventional Commits](https://www.conventionalcommits.org/es/).

## Licencia

[MIT](./LICENSE). Se refiere a la plantilla, no al contenido de las presentaciones que hagas con ella.
