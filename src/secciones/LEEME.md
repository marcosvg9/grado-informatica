# Añadir una sección a la web

Crea una carpeta `src/secciones/<nombre>/`. La construcción la incluye sin tocar ningún otro archivo.

| Archivo | Para qué |
|---|---|
| `seccion.js` | Código de la página. Se envuelve en una función, así que sus nombres no chocan con los demás. Recibe `datos` |
| `datos/*.js` | Contenido, con llamadas a `dato('clave', {...})`. Se evalúa al construir y llega como `datos['clave']`. Puede usar `faGrafo`, `faNiveles` y `faCurvas` |
| `estilo.css` | Estilos. Empieza cada selector por una clase propia, por ejemplo `.examen` |
| `comprobar.mjs` | `export default ({datos, blocks, routes, ids, assert}) => {…}`. Lo ejecuta `check.mjs` |

```js
seccion('examenes', {
  menu: 'Exámenes',          // texto del menú
  orden: 10,                 // cómo funciona 5, exámenes 10, proyectos 20, casos 30, tfg 40
  pintar(resto) {            // #examenes -> '' y #examenes/12 -> '12'
    main.innerHTML = '…'
  },
  bloque: b => '…',          // opcional: HTML al final de cada bloque del plan
  ruta: (i, nombre) => '…',  // opcional: HTML dentro de cada ruta
  ficha: id => '…'           // opcional: HTML al final de cada ficha
})
```

- Usa los colores de `:root` en `src/style.css` (`var(--papel)`, `var(--tinta)`, `var(--gris)`…) para que funcione el tema oscuro.
- `bloque` y `ruta` se calculan una vez al construir la web, así que no pueden depender del progreso. `ficha` sí puede.
- La web publicada carga la sección cuando se abre o cuando una ficha la necesita. No uses sus datos desde fuera.
- Un `dato` con `titulo` entra solo en el buscador, con la dirección `#<nombre>/<clave>`.
- Direcciones: `#<nombre>` y `#<nombre>/<resto>`.
- Progreso: `leerSeccion(id)` y `guardarSeccion(id, objeto)`. Usan la clave `grado-informatica-v1-<nombre>`. No escribas en `progress`.
- Si dejas algo en marcha (temporizadores, programas), asigna `cleanup=()=>…` dentro de `pintar`.
- Puedes usar `$`, `main`, `title(id)`, `link(id)`, `faTexto`, `faBloques`, `faEditor` y las clases `.btn`, `.row`, `.quiz` y `article.fa`.
- Ni `index.html` ni `dist` están en el repositorio: los genera la construcción. `index.html` lo lleva todo dentro y `dist` es lo que se publica, por partes. Compruébalo en local con `node build.mjs && node check.mjs`.
