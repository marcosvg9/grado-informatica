# Grado autodidacta de Informática e Ingeniería del Software

[Abrir la web](https://marcosvg9.github.io/grado-informatica/) · [Plan de estudios](PLAN_INFORMATICA.md)

El índice reúne 240 temas en 24 bloques. Hay 110 fichas disponibles con preguntas explicadas, 12 rutas de aprendizaje y 11 laboratorios. Para empezar, combina las fichas de introducción con las de Python.

## Experimentos

- [Compara dos rutas en un grafo](https://marcosvg9.github.io/grado-informatica/#grafos).
- [Estima π con muestras aleatorias](https://marcosvg9.github.io/grado-informatica/#azar).
- [Compara los turnos de CPU](https://marcosvg9.github.io/grado-informatica/#procesos).
- [Sigue una petición HTTPS simulada](https://marcosvg9.github.io/grado-informatica/#red).

## Uso local

Descarga el archivo index.html y ábrelo en el navegador. El progreso y los borradores se guardan en el almacenamiento local del navegador. La copia descargada y la web pública mantienen datos independientes.

El editor utiliza Skulpt 1.2.0 y admite Python básico. Los ejemplos se ejecutan en un trabajador web con tiempo limitado. Consulta la [licencia incluida](vendor/LICENSE-skulpt).

## Desarrollo

Con Node.js 22, ejecuta desde la raíz del proyecto:

```sh
node build.mjs
node check.mjs
```

El primer comando genera index.html a partir del plan, src y vendor. El segundo comprueba la estructura del temario y ejemplos de grafos y planificación. GitHub Actions repite ambos pasos al actualizar main y publica únicamente el HTML generado en GitHub Pages.
