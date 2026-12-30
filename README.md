# Grado autodidacta de Informática e Ingeniería del Software

[Abrir la web](https://marcosvg9.github.io/grado-informatica/) · [Plan de estudios](PLAN_INFORMATICA.md)

El índice reúne 300 temas en 30 bloques. Cada tema tiene una ficha con desarrollo, ejemplo resuelto, código editable, ejercicios, reto de programación y test. Hay 12 rutas de aprendizaje y 30 laboratorios. El filtro «Solo pendientes» excluye las fichas ya superadas. Para empezar, combina las fichas de introducción con las de Python.

## Experimentos

- [Explora una serie temporal de recorridos](https://marcosvg9.github.io/grado-informatica/#series).
- [Entrena una neurona lineal](https://marcosvg9.github.io/grado-informatica/#neurona).
- [Compara dos proyecciones de un cubo](https://marcosvg9.github.io/grado-informatica/#cubo).
- [Ajusta un controlador de altura virtual](https://marcosvg9.github.io/grado-informatica/#control).
- [Simula un qubit con amplitudes reales](https://marcosvg9.github.io/grado-informatica/#qubit).

- [Diseña una cuadrícula adaptable](https://marcosvg9.github.io/grado-informatica/#diseno).
- [Prueba los límites de una condición](https://marcosvg9.github.io/grado-informatica/#pruebas).
- [Compara dos estrategias de balanceo de carga](https://marcosvg9.github.io/grado-informatica/#carga).
- [Simula permisos de acceso a una ruta](https://marcosvg9.github.io/grado-informatica/#permisos).

- [Compara el orden de las operaciones sobre listas](https://marcosvg9.github.io/grado-informatica/#funciones).
- [Recorre un autómata paso a paso](https://marcosvg9.github.io/grado-informatica/#automata).
- [Compila expresiones para una máquina de pila](https://marcosvg9.github.io/grado-informatica/#compilador).
- [Practica SQL con datos de ciclismo](https://marcosvg9.github.io/grado-informatica/#sql).

- [Compara dos rutas en un grafo](https://marcosvg9.github.io/grado-informatica/#grafos).
- [Estima π con muestras aleatorias](https://marcosvg9.github.io/grado-informatica/#azar).
- [Compara los turnos de CPU](https://marcosvg9.github.io/grado-informatica/#procesos).
- [Sigue una petición HTTPS simulada](https://marcosvg9.github.io/grado-informatica/#red).

## ¿Cómo funciona?

La [serie «¿Cómo funciona?»](https://marcosvg9.github.io/grado-informatica/#como-funciona) tiene 24 artículos cortos sobre internet, dispositivos, inteligencia artificial y economía digital. Cada uno muestra el recorrido de los datos en un diagrama, un programa y enlaces a sus fichas. Está en src/secciones/como-funciona. Tras cambiar un programa o un ejercicio, ejecuta `node src/secciones/como-funciona/ejecutar.mjs`.

## Trabajos de fin de grado

La [sección de TFG](https://marcosvg9.github.io/grado-informatica/#tfg) tiene una guía, ocho líneas con un experimento en Python y un cuaderno para un tema propio. El contenido está en src/secciones/tfg. Si cambias un experimento, ejecuta `node src/secciones/tfg/actualizar.mjs` y revisa las cifras citadas en datos/lineas.js. Los cuadernos se guardan en la clave grado-informatica-v1-tfg, separada del progreso.

## Progreso y copia de seguridad

La página [Mi progreso](https://marcosvg9.github.io/grado-informatica/#progreso) descarga y recupera una copia con todo lo guardado en el navegador. Incluye las claves que empiezan por `grado-informatica-v1`, así que una sección nueva entra en la copia sin hacer nada.

## JavaScript

La [sección de JavaScript](https://marcosvg9.github.io/grado-informatica/#javascript) tiene 12 lecciones con 24 retos que se ejecutan en el navegador. Están en src/secciones/javascript/datos/lecciones.js. `check.mjs` ejecuta los ejemplos, compara su salida y prueba las soluciones.

## Enlaces y datos que caducan

GitHub Actions revisa las direcciones externas el día 1 de cada mes con `node herramientas/revisar-enlaces.mjs`. También avisa de las fichas con `revisada:'AAAA-MM-DD'` que lleven más de seis meses sin repasar. Pon ese campo en la primera línea de una ficha con leyes, precios o versiones.

## Uso local

Ejecuta `node build.mjs` para generar index.html y ábrelo en el navegador. También puedes descargar [la web completa en un solo archivo](https://marcosvg9.github.io/grado-informatica/completa.html). El progreso y los borradores se guardan en el almacenamiento local del navegador. La copia descargada y la web pública mantienen datos independientes.

El editor utiliza Skulpt 1.2.0 y admite Python básico. Los ejemplos se ejecutan en un trabajador web con tiempo limitado. Consulta la [licencia incluida](vendor/LICENSE-skulpt).

El laboratorio SQL incluye [sql.js 1.13.0](vendor/LICENSE-sql.js.txt). Ejecuta SQLite en memoria con una base nueva por ejecución. Los borradores de las consultas se conservan en el navegador.

## Desarrollo

Para añadir una sección nueva, sigue [src/secciones/LEEME.md](src/secciones/LEEME.md).

Con Node.js 22, ejecuta desde la raíz del proyecto:

```sh
node build.mjs
node check.mjs
node herramientas/validar-fichas.mjs
```

El tercero necesita python3. Ejecuta el código de las fichas con el intérprete de la página y con Python 3, resuelve los ejercicios y prueba los retos. Acepta números de bloque, por ejemplo `node herramientas/validar-fichas.mjs 12`.

El primer comando genera index.html, con todo dentro, y dist, que es lo que se publica: una página ligera y el contenido en partes que se cargan cuando hacen falta. Las fichas están en src/bloques, un archivo por bloque, y src/ampliadas.js las muestra. src/partes.js carga las partes y src/sw.js las guarda para usar la web sin conexión. El segundo comprueba la estructura del temario y ejemplos de grafos, planificación, autómatas, compilación, SQL, diseño adaptable, pruebas, balanceo, permisos, series, entrenamiento, proyección, control y medición cuántica. GitHub Actions repite estos pasos en cada pull request y al actualizar main, y publica dist en GitHub Pages.
