# Título de la presentación

Descripción de la presentación en una frase.

Para verla, abre `src/index.html` en el navegador: no hay que instalar nada.

## Estructura

```text
├── README.md                 # este fichero
├── LICENSE                   # licencia de la plantilla
├── docs/
│   └── manual.md             # cómo escribir, presentar, exportar y publicar
├── notes/                    # notas de partida, en Markdown
│   ├── presentacion.md       # guion para organizar las ideas
│   └── componentes.md        # criterios para elegir componente
└── src/                      # la web; se puede publicar sola
    ├── index.html            # entrada
    ├── pages/
    │   ├── presentacion.html # esqueleto para empezar
    │   └── componentes.html  # muestrario de componentes
    ├── css/                  # estilos; parámetros de diseño en css/tokens/
    ├── js/                   # marco, navegación e interactivos
    └── img/                  # logotipo, iconos y diagramas
```

## Flujo de trabajo

1. Las ideas se piensan en `notes/`, en texto seguido y sin preocuparse por las diapositivas.
2. Las diapositivas se escriben en `src/pages/`, copiando los componentes del muestrario.
3. Se presentan desde el navegador, se exportan a PDF o se publica la carpeta `src/`.

Los detalles están en [docs/manual.md](./docs/manual.md); conviene empezar por su apartado «Empezar».

