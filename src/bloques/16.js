// Bloque 16 · Desarrollo web y móvil
ampliar('16.01',{
minutos:50,
clave:'HTML describe qué es cada parte de una página, no cómo se ve. Si marcas un título como título y un botón como botón, el navegador, el buscador y el lector de pantalla saben qué hacer con ellos sin que programes nada.',
objetivos:['Elegir el elemento adecuado por su significado y no por su aspecto.','Estructurar una página con regiones y una jerarquía de títulos sin saltos.','Escribir formularios con etiquetas asociadas y tipos de campo correctos.','Detectar errores de estructura que la vista no revela.'],
requiere:['08.08','03.09'],
abre:['16.02','16.03','16.04'],
desarrollo:[
{t:'Dos páginas iguales a la vista',p:[
'Una página de carreras está hecha solo con `<div>` y estilos. Otra usa `<h1>`, `<nav>`, `<table>` y `<button>`. En pantalla son idénticas. Prueba a usarlas sin ratón: en la primera no puedes llegar al botón «Inscribirme» con el tabulador ni pulsarlo con Intro. En la segunda, sí.',
'Un `<div>` no significa nada. Un `<button>` trae de serie el foco, el teclado, el nombre y el papel de botón que anuncian los lectores de pantalla. A escribir pensando en ese significado se le llama **HTML semántico**.']},
{t:'Las regiones de la página',p:[
{tabla:{cab:['Elemento','Contiene'],filas:[['`<header>`','Cabecera del sitio o de un artículo'],['`<nav>`','Un grupo importante de enlaces de navegación'],['`<main>`','El contenido propio de esta página. Solo uno visible'],['`<article>`','Una pieza que se entiende sola: una noticia, una ficha de carrera'],['`<section>`','Un apartado con su propio título'],['`<aside>`','Contenido relacionado pero secundario'],['`<footer>`','Pie del sitio o de un artículo']]}},
'Quien usa un lector de pantalla puede saltar de región en región, igual que tú buscas con la vista. Si necesitas una caja solo para aplicar estilos, un `<div>` es lo correcto: no añade significado donde no lo hay.']},
{t:'Los títulos forman un índice',p:[
'Los niveles de `<h1>` a `<h6>` expresan jerarquía. `<h2>` es un apartado de la página y `<h3>`, una parte de ese apartado. Si lees solo los títulos deberías obtener un índice razonable.',
'No elijas el nivel por el tamaño de letra, que se cambia con CSS. Y evita saltar de `<h2>` a `<h4>`: quien navega por títulos pensará que se ha perdido algo.']},
{t:'Listas y tablas',p:[
'Si hay varios elementos del mismo tipo, usa una lista. Un lector de pantalla anuncia «lista de ocho elementos» y permite saltarla. `<ol>` es para cuando el orden importa, como los pasos de una inscripción. `<ul>`, para lo demás. Los menús de navegación también son listas de enlaces.',
'Una `<table>` sirve para datos que se leen cruzando filas y columnas: una clasificación, un horario. Marca las cabeceras con `<th scope="col">` y `<th scope="row">`, y pon un `<caption>` que diga qué contiene. Así, al llegar a la celda «38:12», se oye «Ana, tiempo, 38:12». Usar tablas para colocar bloques en la página produce el efecto contrario: se anuncian filas y columnas que no significan nada.']},
{t:'Enlaces, botones e imágenes',p:[
{lista:['Un **enlace** lleva a otro sitio: `<a href="/carreras/12">`. Debe poder abrirse en otra pestaña.','Un **botón** hace algo aquí: `<button type="button">`. Sin `type`, dentro de un formulario lo envía.','Una **imagen** con información lleva `alt` con lo que aporta. Si es decorativa, `alt=""` para que se ignore. Si omites el atributo, algunos lectores leen el nombre del archivo.']},
'El texto del enlace debe entenderse fuera de contexto. Una lista de diez «pulsa aquí» no orienta a nadie.']},
{t:'Formularios',p:[
'Cada campo necesita una etiqueta unida por su identificador. Así, pulsar el texto activa el campo y el lector de pantalla lo anuncia:',
{codigo:String.raw`<label for="correo">Correo</label>
<input id="correo" name="correo" type="email"
       autocomplete="email" required>`},
'`type="email"` muestra el teclado con arroba en el móvil y comprueba el formato básico. `autocomplete` permite rellenarlo solo. El `placeholder` no sustituye a la etiqueta, porque desaparece en cuanto escribes.',
'Estas comprobaciones ayudan a quien rellena, pero cualquiera puede saltárselas. El servidor tiene que validar de nuevo, como verás en [[16.09]].']}
],
formal:[
{n:'Documento',f:'árbol de nodos con raíz <html> e hijos <head> y <body>',d:'El navegador construye este árbol aunque el HTML tenga errores. Es el DOM.'},
{n:'Elemento',f:'<nombre atributo="valor">contenido</nombre>',d:'Los elementos vacíos, como `<img>` o `<input>`, no tienen contenido ni cierre.'},
{n:'Jerarquía sin saltos',f:'nivel_{i+1} ≤ nivel_{i} + 1',d:'Al bajar se avanza de uno en uno. Al subir se puede volver a cualquier nivel anterior.'},
{n:'Nombre accesible de un campo',f:'aria-labelledby, si no aria-label, si no <label>, si no title',d:'Orden simplificado en que el navegador busca el nombre que anuncia.'},
{n:'Asociación de etiqueta',f:'label.for = input.id, con id único en el documento',d:'Si dos elementos comparten `id`, la etiqueta apunta solo al primero.'}],
ejemplo:{t:'Convertir una ficha de carrera',p:[
'El original es este:',{codigo:String.raw`<div class="titulo">10K de Jaca</div>
<div class="rojo">Quedan 12 plazas</div>
<img src="recorrido.png">
<div onclick="inscribir()">Inscribirme</div>`}],
traza:{cab:['Parte','Cambio','Qué se gana'],filas:[['Todo el bloque','`<article>`','Se entiende como una pieza independiente'],['Título','`<h2>`','Aparece al navegar por títulos'],['Plazas','`<p>`','Es un párrafo. El color no puede ser la única señal de urgencia'],['Fecha, que faltaba','`<time datetime="2027-05-09">9 de mayo</time>`','Un programa puede leerla sin ambigüedad'],['Imagen','`alt="Circuito urbano de dos vueltas, casi llano"`','Transmite lo que aporta el mapa'],['Botón','`<button type="button">`','Foco, Intro, espacio y papel de botón']]},
fin:['El resultado puede verse exactamente igual con la misma hoja de estilos. La diferencia aparece con el teclado, con un lector de pantalla y en los resultados de un buscador.']},
codigo:[{t:'Un revisor de estructura',p:['El programa extrae las etiquetas con una expresión regular sencilla. Sirve para textos controlados como este; una página real necesita un analizador de HTML completo.'],
src:String.raw`import re

pagina = """
<main>
<h1>Carreras</h1>
<h2>Mayo</h2>
<h4>10K de Jaca</h4>
<img src="mapa.png">
<img src="adorno.png" alt="">
<label for="correo">Correo</label>
<input id="correo">
<input id="telefono">
</main>
"""

avisos = []
anterior = 0
for nivel in re.findall(r"<h([1-6])", pagina):
    nivel = int(nivel)
    if nivel > anterior + 1:
        avisos.append(f"salto de h{anterior} a h{nivel}")
    anterior = nivel
for img in re.findall(r"<img[^>]*>", pagina):
    if "alt=" not in img:
        avisos.append("imagen sin alt: " + img)
etiquetados = re.findall(r'<label for="([^"]*)"', pagina)
for campo in re.findall(r'<input id="([^"]*)"', pagina):
    if campo not in etiquetados:
        avisos.append("campo sin etiqueta: " + campo)
for a in avisos:
    print("-", a)`,
observa:['El `alt` vacío no da aviso, porque es la forma correcta de marcar un adorno. Una herramienta detecta que falta un texto, pero no si el que hay es útil. Eso tiene que juzgarlo una persona.']}],
ejercicios:[
{p:'Los títulos de una página tienen los niveles 1, 2, 3, 3, 2, 4, 2, 3, 5. ¿Cuántos saltos incorrectos hay?',r:2,u:'saltos',pista:'Solo cuenta cuando el nivel aumenta en más de uno.',sol:'De 2 a 4 y de 3 a 5. Pasar de 3 a 2 o de 4 a 2 es correcto: se cierra un apartado.',py:'x=[1,2,3,3,2,4,2,3,5]\nprint(sum(b>a+1 for a,b in zip(x,x[1:])))'},
{p:'Quieres un control que abre un menú en la misma página. ¿Qué elemento usas? Escribe solo su nombre.',r:'BUTTON',pista:'¿Lleva a otra dirección o hace algo aquí?',sol:'`button`. No cambia de página, así que no es un enlace.',py:'print("BUTTON")'},
{p:'Un listado tiene 40 tarjetas y cada una, tres enlaces al mismo destino: foto, título y «ver más». ¿Cuántas pulsaciones de tabulador se ahorran en total si dejas un solo enlace por tarjeta?',r:80,u:'pulsaciones',pista:'Cada enlace es una parada del tabulador.',sol:'Pasas de 40 × 3 = 120 paradas a 40. Se ahorran 80.',py:'print(40*3-40)'}],
reto:{t:'Construir el índice de la página',p:['Completa `indice(titulos)`. Recibe tuplas `(nivel, texto)` y devuelve una lista de textos numerados: `"1 Carreras"`, `"1.1 Mayo"`, `"1.2 Junio"`.','Si el nivel salta más de uno, como de 1 a 3, el título se trata como hijo directo del anterior.'],
plantilla:String.raw`def indice(titulos):
    # Mantén una pila de (nivel, contador)
    return [texto for nivel, texto in titulos]`,
solucion:String.raw`def indice(titulos):
    pila = []
    salida = []
    for nivel, texto in titulos:
        contador = 1
        while pila and pila[-1][0] >= nivel:
            contador = pila.pop()[1] + 1
        pila.append((nivel, contador))
        numero = ".".join(str(c) for _, c in pila)
        salida.append(numero + " " + texto)
    return salida`,
casos:[['indice([(1, "A")])','["1 A"]'],['indice([(1, "A"), (2, "B"), (2, "C")])','["1 A", "1.1 B", "1.2 C"]'],['indice([(1, "A"), (3, "B")])','["1 A", "1.1 B"]'],['indice([(1, "A"), (2, "B"), (3, "C"), (2, "D")])','["1 A", "1.1 B", "1.1.1 C", "1.2 D"]'],['indice([])','[]'],['indice([(2, "A"), (2, "B")])','["1 A", "2 B"]']],
comentario:'La pila guarda el camino desde la raíz hasta el título actual. Al llegar uno de nivel igual o menor se sacan los que ya están cerrados. Es la misma idea con la que un navegador cierra elementos.'},
practica:['Haz dos pruebas de un minuto en cualquier página: recórrela solo con el tabulador y desactiva la hoja de estilos. Si sigues entendiendo el orden y puedes completar la tarea, la estructura es buena.','Los buscadores y las vistas previas de los mensajes leen también la cabecera del documento. `<title>`, la descripción y el idioma en `<html lang="es">` cuestan una línea cada uno. El idioma decide con qué voz se lee la página.','En un proyecto con componentes, el significado se pierde poco a poco: cada componente añade un `<div>`. Mira de vez en cuando el HTML que llega de verdad al navegador.'],
errores:[
['Usar un div con clic como botón','No recibe foco ni responde al teclado. Imitar todo lo que hace `<button>` cuesta más que usarlo.'],
['Elegir el título por su tamaño','El nivel indica jerarquía. El tamaño se ajusta con CSS.'],
['Describir la imagen con «imagen de»','El lector ya anuncia que es una imagen. Escribe lo que comunica.'],
['Usar section para todo','Sin un título propio no aporta estructura. Para agrupar con fines de estilo está `<div>`.']],
test:[
['¿Qué ventaja tiene `<button>` frente a un `<div>` con clic?',['Se dibuja más rápido en la página','Funciona con teclado y se anuncia como botón','Envía datos sin necesitar formulario'],1,'El comportamiento viene incluido en el elemento.'],
['Una imagen es un adorno sin información. ¿Qué pones?',['`alt="adorno"`','`alt=""`','Nada, sin atributo'],1,'El texto vacío indica que se puede ignorar. Sin el atributo, el lector puede leer el nombre del archivo.'],
['¿Para qué sirve `for` en una etiqueta?',['Para unirla al campo con ese `id`','Para darle el nombre con el que se envía el dato','Para aplicarle el estilo del campo'],0,'Al pulsar la etiqueta se activa el campo y queda nombrado.'],
['¿Qué elemento encaja con una noticia dentro de un listado?',['`<article>`','`<aside>`','`<section>` sin título'],0,'Es una pieza que tiene sentido por sí sola.'],
['La comprobación de `type="email"` en el navegador…',['basta si el campo lleva `required`','ayuda al usuario, pero no sustituye a la del servidor','confirma que la dirección existe'],1,'Una petición se puede enviar sin pasar por el formulario.']],
fuentes:[['MDN · Estructura web y documentación','https://developer.mozilla.org/es/docs/Learn/HTML/Introduction_to_HTML/Document_and_website_structure'],['MDN · Referencia de elementos HTML (inglés)','https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements'],['WHATWG · HTML Standard, secciones (inglés)','https://html.spec.whatwg.org/multipage/sections.html']]
})
ampliar('16.02',{
minutos:65,
clave:'Una página adaptable se escribe con reglas relativas en lugar de medidas fijas. Partes de una columna que funciona en cualquier ancho, dejas que rejilla y texto crezcan entre un mínimo y un máximo, y añades un cambio de diseño solo donde el contenido lo pide.',
objetivos:['Calcular qué regla gana en la cascada comparando especificidades.','Repartir espacio con flexbox y con una rejilla de columnas automáticas.','Usar `rem`, porcentajes, `clamp()` y consultas de medios con criterio.','Encontrar la causa de un desbordamiento horizontal.'],
requiere:['16.01'],
abre:['16.03','16.06'],
desarrollo:[
{t:'El ancho que no conoces',p:[
'Diseñas a 1.200 píxeles y queda perfecto. En un móvil de 390 aparece una barra de desplazamiento horizontal. Con la ventana a la mitad, las tarjetas se aplastan. Y alguien con poca vista ha duplicado el tamaño de letra y los textos se montan.',
'No puedes diseñar para cada caso. Lo que funciona es describir relaciones: «tan ancho como quepa, sin pasar de 70 caracteres», «tantas columnas como entren de 240 píxeles». El navegador hace las cuentas.',
'Para que el móvil no simule una pantalla ancha hace falta esta línea en la cabecera: `<meta name="viewport" content="width=device-width, initial-scale=1">`.']},
{t:'La cascada: quién gana',p:[
'Cuando varias reglas afectan a la misma propiedad, el navegador compara por orden: el origen y `!important`, las capas, la **especificidad** y, si empatan, la última escrita.',
'La especificidad se cuenta con tres números: identificadores, clases y elementos. `#menu a` vale (1, 0, 1) y `.menu .enlace.activo`, (0, 3, 0). Gana la primera, porque se compara de izquierda a derecha y un identificador pesa más que cualquier número de clases.',
'Por eso conviene usar una clase por regla. Si todas pesan lo mismo, el orden decide y no hay que pelear con `!important`.']},
{t:'Cajas, flexbox y rejilla',p:[
'Cada elemento es una caja con contenido, relleno, borde y margen. Por defecto, `width` mide solo el contenido, y el relleno se suma. Con `box-sizing: border-box` el ancho incluye relleno y borde, que es lo que casi siempre quieres.',
{lista:['**Flexbox** coloca elementos en una dirección y reparte lo que sobra. Va bien en barras, menús y grupos de botones.','**Grid** define filas y columnas. Va bien en páginas y galerías.']},
'Esta rejilla no necesita ninguna consulta de medios:',
{codigo:String.raw`.tarjetas {
  display: grid;
  gap: 16px;
  grid-template-columns:
    repeat(auto-fit, minmax(min(240px, 100%), 1fr));
}`},
'Mete todas las columnas de al menos 240 píxeles que quepan y reparte el sobrante. El `min(240px, 100%)` evita que desborde en un hueco más estrecho.',
{figura:'<svg viewBox="0 0 560 204" role="img" aria-label="Dos cajas con ancho 200, relleno 20 y borde 5: con content-box ocupa 250 píxeles y con border-box, 200"><text x="150" y="24" text-anchor="middle" fill="#10312b">content-box</text><rect x="25" y="38" width="250" height="110" fill="#aa491d"/><rect x="30" y="43" width="240" height="100" fill="#f6ddcf"/><rect x="50" y="63" width="200" height="60" fill="#b4edcf"/><text x="150" y="98" text-anchor="middle" fill="#10312b">contenido 200</text><path d="M150 168L34 168" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M25 168L36 163L36 173Z" fill="#0e6e62"/><path d="M150 168L266 168" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M275 168L264 173L264 163Z" fill="#0e6e62"/><text x="150" y="190" text-anchor="middle" fill="#0e6e62">ocupa 250 px</text><text x="425" y="24" text-anchor="middle" fill="#10312b">border-box</text><rect x="325" y="38" width="200" height="110" fill="#aa491d"/><rect x="330" y="43" width="190" height="100" fill="#f6ddcf"/><rect x="350" y="63" width="150" height="60" fill="#b4edcf"/><text x="425" y="98" text-anchor="middle" fill="#10312b">contenido 150</text><path d="M425 168L334 168" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M325 168L336 163L336 173Z" fill="#0e6e62"/><path d="M425 168L516 168" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M525 168L514 173L514 163Z" fill="#0e6e62"/><text x="425" y="190" text-anchor="middle" fill="#0e6e62">ocupa 200 px</text></svg>',pie:'Las dos cajas declaran `width: 200px`, relleno de 20 y borde de 5. Solo cambia `box-sizing`.'}]},
{t:'Unidades que se adaptan',p:[
'`rem` es el tamaño de letra de la raíz, 16 píxeles si nadie lo cambia. Si alguien elige letra grande en su navegador, todo lo medido en `rem` crece con ella. En píxeles no.',
'`clamp(mínimo, preferido, máximo)` hace que un valor crezca con la pantalla sin pasarse: `font-size: clamp(1.75rem, 1rem + 3vw, 3rem)`. Conserva una parte en `rem`, porque un tamaño definido solo con `vw` no responde al zoom.',
'Limita el ancho del texto. `max-width: 65ch` deja unas 65 letras por línea, cómodas de leer.']},
{t:'Consultas de medios y de contenedor',p:[
'Una consulta de medios aplica reglas según la pantalla: `@media (min-width: 48rem) { … }`. Empieza por el diseño estrecho, sin consulta, y añade las anchas. El punto de corte se elige estirando la ventana hasta que el diseño empieza a quedar mal, no copiando medidas de teléfonos concretos.',
'Una tarjeta puede estar en una columna lateral estrecha dentro de una pantalla enorme. Las **consultas de contenedor**, con `container-type: inline-size` y `@container (min-width: 24rem)`, miran el hueco que tiene el componente.',
'También puedes atender preferencias: `prefers-reduced-motion` para quitar animaciones y `prefers-color-scheme` para el tema oscuro.']}
],
formal:[
{n:'Especificidad',f:'(a, b, c) = (identificadores; clases, atributos y pseudoclases; elementos y pseudoelementos)',d:'Se compara a, después b y después c. No es una suma en base diez.'},
{n:'Columnas automáticas',f:'k = ⌊(W + g) / (m + g)⌋,  ancho = (W − (k − 1)g) / k',d:'W es el ancho disponible, g la separación y m el mínimo de columna.'},
{n:'Ajuste acotado',f:'clamp(mín, v, máx) = máx(mín, mín(v, máx))',d:'Si el mínimo fuera mayor que el máximo, ganaría el mínimo.'},
{n:'Reparto en flexbox',f:'ancho_{i} = base_{i} + sobrante · grow_{i} / Σ grow',d:'Con `flex: 1` la base es 0 y todos quedan iguales.'},
{n:'Ancho total de una caja',f:'content-box: width + relleno + borde   border-box: width',d:'El margen queda fuera en los dos casos.'}],
ejemplo:{t:'Cuántas columnas salen',p:[
'La rejilla anterior tiene mínimo de 240 píxeles y separación de 16. Calcula las columnas y el ancho de cada una para distintos espacios.'],
traza:{cab:['Ancho disponible','(W + 16) / 256','Columnas','Ancho de cada una'],filas:[['358 (móvil)','1,46','1','358'],['720 (tableta)','2,88','2','352'],['960','3,81','3','309,3'],['1.200','4,75','4','288']]},
fin:['Hay que sumar una separación antes de dividir, porque k columnas tienen solo k − 1 huecos.','En la tableta faltan 32 píxeles para la tercera columna: 3 × 240 + 2 × 16 = 752. Las dos que hay crecen hasta 352 y no queda ningún hueco sin usar.']},
codigo:[{t:'La cascada en pequeño',p:['El programa calcula la especificidad de cada selector y decide qué color se aplica. Admite selectores sencillos, sin pseudoelementos ni `:not()`.'],
src:String.raw`import re

def especificidad(selector):
    ids = len(re.findall(r"#[\w-]+", selector))
    clases = len(re.findall(r"\.[\w-]+|\[[^\]]*\]|:[\w-]+", selector))
    elementos = len(re.findall(r"(?:^|[ >+~])([a-z][\w-]*)", selector))
    return ids, clases, elementos

# Todas afectan al mismo enlace, en este orden
reglas = [("#menu a", "verde"), (".menu .enlace.activo", "azul"),
          ("nav ul li a", "rojo"), ("a:hover", "negro")]

gana = None
for orden, (selector, color) in enumerate(reglas):
    e = especificidad(selector)
    print(f"{selector:<22} {e} {color}")
    if gana is None or (e, orden) > gana[0]:
        gana = ((e, orden), color)
print("Se aplica:", gana[1])`,
observa:['Python compara tuplas de izquierda a derecha, igual que la cascada. El orden solo decide cuando las tres cifras coinciden. Añade `("#menu a", "gris")` al final para comprobarlo.']}],
ejercicios:[
{p:'Una rejilla usa `repeat(auto-fit, minmax(200px, 1fr))` y `gap: 20px`. El espacio disponible es de 900 píxeles y hay elementos de sobra. ¿Cuántas columnas salen?',r:4,u:'columnas',pista:'Aplica (W + g) / (m + g).',sol:'920 / 220 = 4,18, así que 4. Cada una mide (900 − 60) / 4 = 210 píxeles.',py:'print((900+20)//(200+20))'},
{p:'Una caja tiene `width: 300px`, relleno de 20 píxeles por lado y borde de 2. Sin cambiar `box-sizing`, ¿cuánto ocupa de ancho sin contar el margen?',r:344,u:'px',pista:'Relleno y borde están a los dos lados.',sol:'300 + 2 × 20 + 2 × 2 = 344. Con `border-box` serían 300.',py:'print(300+40+4)'},
{p:'`font-size: clamp(20px, 12px + 2vw, 36px)` en una pantalla de 800 píxeles. ¿Qué tamaño se aplica?',r:28,u:'px',pista:'1vw es el 1 % del ancho de la pantalla.',sol:'12 + 2 × 8 = 28, que está entre 20 y 36.',py:'print(max(20,min(12+0.02*800,36)))'},
{p:'¿Cuál es la especificidad de `nav .enlace[href]:hover`? Escríbela como tres cifras seguidas.',r:'031',pista:'Clases, atributos y pseudoclases cuentan en el mismo grupo.',sol:'Cero identificadores. Una clase, un atributo y una pseudoclase: 3. Un elemento: 1. Es (0, 3, 1).',py:'print("031")'}],
reto:{t:'Repartir el espacio como flexbox',p:['Completa `repartir(ancho, elementos)`. Cada elemento es `(base, grow)`. Reparte el espacio sobrante en proporción a `grow` y devuelve la lista de anchos.','Si la suma de `grow` es 0 o no sobra espacio, devuelve las bases sin cambios. No tienes que encoger elementos.'],
plantilla:String.raw`def repartir(ancho, elementos):
    # sobrante = ancho - suma de bases
    return [0 for base, grow in elementos]`,
solucion:String.raw`def repartir(ancho, elementos):
    sobrante = ancho - sum(b for b, g in elementos)
    total = sum(g for b, g in elementos)
    if total == 0 or sobrante <= 0:
        return [b for b, g in elementos]
    return [b + sobrante * g / total for b, g in elementos]`,
casos:[['repartir(600, [(0, 1), (0, 1), (0, 1)])','[200, 200, 200]'],['repartir(600, [(100, 0), (0, 1)])','[100, 500]'],['repartir(500, [(100, 1), (100, 2)])','[200, 300]'],['repartir(500, [(100, 0), (100, 0)])','[100, 100]'],['repartir(100, [(80, 1), (80, 1)])','[80, 80]'],['repartir(300, [])','[]']],
comentario:'En el tercer caso, un elemento con `grow` 2 no acaba el doble de ancho: recibe el doble del sobrante. Para que el tamaño final sea proporcional, la base tiene que ser 0, que es lo que hace `flex: 2`. El algoritmo real reparte también la reducción y respeta mínimos y máximos.'},
practica:['Para cazar un desbordamiento, abre las herramientas del navegador a 390 píxeles y busca el elemento más ancho que la pantalla. Suele ser una imagen sin `max-width: 100%`, una tabla, un bloque de código o una palabra muy larga. Las tablas y el código se meten en un contenedor con desplazamiento propio.','En flexbox y grid, un elemento no se encoge por debajo de su contenido salvo que pongas `min-width: 0`. Es la explicación de muchos desbordamientos raros.','Reserva el hueco de las imágenes con `width`, `height` o `aspect-ratio`. Si no, el texto salta cuando terminan de cargar.'],
errores:[
['Tapar el desbordamiento con overflow: hidden','Oculta el síntoma y puede cortar contenido. Encuentra el elemento que sobra.'],
['Fijar alturas a cajas con texto','Con letra grande o en otro idioma, el texto se sale. Usa `min-height` o deja que crezca.'],
['Impedir el zoom','`user-scalable=no` deja sin leer a quien necesita ampliar.'],
['Cambiar el orden visual con order','El tabulador y los lectores siguen el orden del HTML. Si no coinciden, la navegación confunde.']],
test:[
['¿Qué regla gana, `.a.b.c.d` o `#x`?',['`.a.b.c.d`, porque suma más','`#x`, por ser un identificador','La última escrita en el archivo'],1,'Un identificador se compara antes que cualquier número de clases.'],
['¿Por qué medir la letra en `rem`?',['Porque respeta el tamaño elegido por el usuario','Porque se adapta al ancho de la pantalla','Porque los píxeles cambian en cada navegador'],0,'Depende del tamaño de letra de la raíz.'],
['Un componente debe cambiar según el hueco que ocupa. ¿Qué usas?',['Una consulta de medios','Una consulta de contenedor','Un ancho en porcentaje'],1,'La de medios mira la pantalla, no el hueco.'],
['¿Dónde conviene poner un punto de corte?',['En el ancho de cada modelo de móvil','Donde el contenido empieza a verse mal','En 1.000 píxeles para todas las webs'],1,'Los tamaños de pantalla cambian cada año. El contenido es lo que manda.'],
['¿Qué hace `box-sizing: border-box`?',['Incluye relleno y borde en el ancho','Quita el borde al calcular el ancho','Suma el relleno y el borde al ancho declarado'],0,'El ancho declarado es el que ocupa la caja, sin contar el margen.']],
fuentes:[['MDN · Responsive web design (inglés)','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design'],['MDN · CSS container queries (inglés)','https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries'],['web.dev · Responsive web design basics (inglés)','https://web.dev/articles/responsive-web-design-basics']]
})
ampliar('16.03',{
minutos:60,
clave:'Una web accesible la puede usar alguien que no ve la pantalla, que no usa ratón o que necesita más contraste. Una parte se comprueba con números y herramientas. La otra exige recorrer la tarea con el teclado y un lector de pantalla.',
objetivos:['Aplicar los cuatro principios de las WCAG a una pantalla concreta.','Calcular el contraste entre dos colores y saber si cumple.','Hacer que un componente funcione con teclado y conserve el foco visible.','Decidir cuándo hace falta ARIA y cuándo sobra.'],
requiere:['16.01','01.10'],
abre:['16.06','16.07'],
desarrollo:[
{t:'Quién se queda fuera',p:[
'Un formulario marca los errores en rojo, sin texto. Una persona que no distingue el rojo no sabe qué ha fallado. Un menú se abre al pasar el ratón: quien usa teclado no puede entrar. Un vídeo sin subtítulos deja fuera a quien no oye y también a quien va en un autobús sin auriculares.',
'Algunas limitaciones son permanentes, otras duran unas semanas, como un brazo roto, y otras dependen del momento, como el sol en la pantalla. Las soluciones suelen ser las mismas.']},
{t:'Las WCAG y sus cuatro principios',p:[
'Las pautas del W3C, las **WCAG**, están en la versión 2.2 y se organizan en cuatro principios:',
{lista:['**Perceptible.** La información llega por algún sentido disponible: textos alternativos, subtítulos, contraste.','**Operable.** Todo se puede manejar con teclado y con tiempo suficiente.','**Comprensible.** El idioma está declarado, los errores se explican y la navegación es estable.','**Robusto.** El código funciona con navegadores y productos de apoyo.']},
'Cada criterio tiene un nivel: A, AA o AAA. El objetivo habitual, y el que suelen pedir las leyes, es **AA**. En la Unión Europea, la norma EN 301 549 recoge estas pautas para las administraciones y para muchos servicios privados.']},
{t:'Contraste con números',p:[
'El contraste compara la luminancia de dos colores y va de 1 a 21. El nivel AA pide **4,5** para el texto normal y **3** para el grande, desde 24 píxeles, o 18,66 si va en negrita. También pide 3 para los bordes de los campos y los iconos que transmiten información.',
'El color nunca puede ser la única señal. Junto al borde rojo pon un texto: «Falta la arroba en el correo».']},
{t:'Teclado y foco',p:[
'Suelta el ratón y prueba. El tabulador debe llegar a todos los controles en un orden lógico, y siempre tienes que ver dónde estás. Quitar el contorno con `outline: none` sin poner otro deja a ciegas a quien usa teclado.',
'Los componentes propios necesitan reglas añadidas. Al abrir un diálogo, el foco entra en él. Mientras está abierto, no se escapa al fondo. Escape lo cierra y el foco vuelve al botón que lo abrió. El elemento `<dialog>` abierto con `showModal()` resuelve casi todo eso.',
'Los objetivos táctiles también cuentan: el nivel AA pide al menos 24 por 24 píxeles, o separación equivalente.']},
{t:'ARIA, solo cuando falta algo',p:[
'**ARIA** es un conjunto de atributos que cambia lo que se anuncia, no lo que hace el elemento. `role="button"` en un `<div>` dice «botón», pero sigue sin responder al teclado. Has hecho una promesa que no se cumple.',
'La primera regla es usar el elemento nativo si existe. ARIA sirve para lo que HTML no expresa: `aria-expanded` en el botón de un menú, `aria-live="polite"` para que se anuncie «3 resultados» sin mover el foco, o `aria-describedby` para unir un campo con su mensaje de error.']},
{t:'Errores, tiempo y memoria',p:[
'La accesibilidad también consiste en no exigir más atención de la necesaria. Un mensaje útil dice qué ha fallado y cómo arreglarlo, junto al campo: «El dorsal tiene 4 cifras y has escrito 3». «Dato no válido» obliga a adivinar.',
'Si una sesión caduca, avisa antes y permite ampliarla. No pidas dos veces la misma información dentro de un proceso: es un criterio de nivel A desde la versión 2.2. Y en el inicio de sesión, deja pegar la contraseña y usar un gestor. Obligar a recordarla o a resolver un acertijo sin alternativa incumple el nivel AA.']}
],
formal:[
{n:'Canal lineal',f:'c = s / 12,92 si s ≤ 0,04045;  c = ((s + 0,055) / 1,055)^{2,4} si no',d:'s es el valor del canal entre 0 y 1. Deshace la codificación de la pantalla.'},
{n:'Luminancia relativa',f:'L = 0,2126 R + 0,7152 G + 0,0722 B',d:'El verde pesa más porque el ojo es más sensible a él. Va de 0, negro, a 1, blanco.'},
{n:'Contraste',f:'(L_{claro} + 0,05) / (L_{oscuro} + 0,05)',d:'Entre 1 y 21. El orden de los colores no cambia el resultado.'},
{n:'Umbrales AA',f:'texto normal ≥ 4,5   texto grande ≥ 3   controles e iconos ≥ 3',d:'No se redondea: 4,49 no cumple.'},
{n:'Componente accesible',f:'nombre + papel + estado + manejo con teclado',d:'Si falta uno de los cuatro, alguien no podrá usarlo.'}],
ejemplo:{t:'Un desplegable de preguntas frecuentes',p:[
'El original es un `<div class="pregunta">` que al pulsarlo muestra la respuesta. Recorre los cambios en el orden en que los haría un equipo.'],
traza:{cab:['Prueba','Resultado','Arreglo'],filas:[['Tabulador','No llega a la pregunta','Usar `<button type="button">`'],['Intro y espacio','No hacen nada','Vienen con el botón'],['Lector de pantalla','Dice «botón», sin estado','`aria-expanded="false"`, que cambia al abrir'],['Foco visible','El diseño lo había quitado','`:focus-visible` con contorno de contraste 3 o más'],['Texto gris claro #999999','Contraste 2,85 sobre blanco','Pasar a #595959, que da 7,00'],['Animación','Marea a algunas personas','Anularla con `prefers-reduced-motion`']]},
fin:['Los cuatro primeros problemas desaparecen si se usan los elementos nativos `<details>` y `<summary>`. Antes de construir un componente, mira si el navegador ya lo tiene.']},
codigo:[{t:'Calcular el contraste',p:['Es la fórmula de las WCAG. Prueba los colores de tu propia página.'],
src:String.raw`def luminancia(hexa):
    canales = []
    for i in (1, 3, 5):
        s = int(hexa[i:i + 2], 16) / 255
        canales.append(s / 12.92 if s <= 0.04045
                       else ((s + 0.055) / 1.055) ** 2.4)
    r, g, b = canales
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contraste(a, b):
    x, y = sorted([luminancia(a), luminancia(b)])
    return (y + 0.05) / (x + 0.05)

pares = [("#000000", "#ffffff"), ("#999999", "#ffffff"),
         ("#767676", "#ffffff"), ("#777777", "#ffffff"),
         ("#ff0000", "#ffffff"), ("#0e6e62", "#ffffff")]
for texto, fondo in pares:
    c = contraste(texto, fondo)
    normal = "sí" if c >= 4.5 else "no"
    grande = "sí" if c >= 3 else "no"
    print(f"{texto} sobre {fondo}: {c:5.2f}  normal {normal}  grande {grande}")`,
observa:['Los grises #767676 y #777777 son casi iguales y uno cumple y el otro no. El rojo puro sobre blanco tampoco llega para texto normal. El último es el verde de esta web.']}],
ejercicios:[
{p:'Dos colores tienen luminancias 0,75 y 0,15. ¿Cuál es su contraste?',r:4,pista:'Suma 0,05 a las dos y divide la mayor entre la menor.',sol:'0,80 / 0,20 = 4. Vale para texto grande, pero no para texto normal.',py:'print((0.75+0.05)/(0.15+0.05))'},
{p:'El fondo es blanco, con luminancia 1. ¿Cuál es la luminancia máxima que puede tener un texto normal para cumplir AA? Da tres decimales.',r:.183,tol:.001,pista:'Despeja L en 1,05 / (L + 0,05) = 4,5.',sol:'L = 1,05 / 4,5 − 0,05 = 0,183.',py:'print(1.05/4.5-0.05)'},
{p:'Una herramienta automática encuentra 18 problemas y una revisión manual con teclado y lector de pantalla, otros 27 distintos. ¿Qué porcentaje del total detectó la herramienta?',r:40,u:'%',pista:'El total es la suma.',sol:'18 / 45 = 0,4, el 40 %. Una herramienta sin avisos no demuestra que la página sea accesible.',py:'print(18/45*100)'}],
reto:{t:'Revisar un componente',p:['Completa `fallos(c)`. Recibe un diccionario con `nombre` (texto), `foco` y `teclado` (booleanos), `contraste` (número) y `grande` (booleano, si el texto es grande).','Devuelve una lista con los fallos, en este orden: `"nombre"` si está vacío o solo tiene espacios, `"foco"`, `"teclado"` y `"contraste"` si no llega a 4,5, o a 3 en texto grande.'],
plantilla:String.raw`def fallos(c):
    # Añade cada fallo en el orden pedido
    return []`,
solucion:String.raw`def fallos(c):
    f = []
    if not c["nombre"].strip():
        f.append("nombre")
    if not c["foco"]:
        f.append("foco")
    if not c["teclado"]:
        f.append("teclado")
    if c["contraste"] < (3 if c["grande"] else 4.5):
        f.append("contraste")
    return f`,
casos:[['fallos({"nombre": "Cerrar", "foco": True, "teclado": True, "contraste": 7, "grande": False})','[]'],['fallos({"nombre": "  ", "foco": True, "teclado": True, "contraste": 7, "grande": False})','["nombre"]'],['fallos({"nombre": "Ir", "foco": True, "teclado": True, "contraste": 4.49, "grande": False})','["contraste"]'],['fallos({"nombre": "Ir", "foco": True, "teclado": True, "contraste": 3, "grande": True})','[]'],['fallos({"nombre": "", "foco": False, "teclado": False, "contraste": 1, "grande": True})','["nombre", "foco", "teclado", "contraste"]']],
comentario:'El límite se incluye: 3 cumple y 4,49 no. Una revisión así puede ejecutarse en cada cambio, como cualquier otra prueba.'},
practica:['Combina tres niveles: una herramienta automática en cada cambio, como axe o Lighthouse; un recorrido con teclado antes de publicar; y pruebas con personas que usan productos de apoyo en los flujos importantes.','Windows tiene el lector gratuito NVDA, y los sistemas de Apple traen VoiceOver. Diez minutos comprando una entrada con la pantalla apagada enseñan más que muchas guías.','Sale mucho más barato arreglar el componente compartido que cada página. Si el botón, el campo y el diálogo del sistema de diseño son accesibles, casi todo lo demás lo hereda.'],
errores:[
['Dar por buena la página porque la herramienta no avisa','Las herramientas detectan que falta un texto alternativo, no que el que hay sea absurdo.'],
['Añadir ARIA para arreglar un div','Cambia el anuncio, no el comportamiento. Usa el elemento nativo.'],
['Quitar el contorno del foco','Quien usa teclado pierde la referencia de dónde está. Rediseña el contorno en vez de eliminarlo.'],
['Informar solo con color','Añade texto, un icono con nombre o una forma distinta.']],
test:[
['¿Qué contraste mínimo pide AA para texto normal?',['3 a 1','4,5 a 1','7 a 1'],1,'El 3 es para texto grande y el 7 corresponde al nivel AAA.'],
['¿Qué hace `role="button"` en un `<div>`?',['Lo anuncia como botón, sin añadir teclado','Lo anuncia y añade el teclado','Le da el aspecto de un botón del sistema'],0,'El comportamiento tendrías que programarlo.'],
['Se cierra un diálogo. ¿Dónde debe ir el foco?',['Al principio de la página','Al botón que abrió el diálogo','Al siguiente campo del formulario'],1,'Así la persona continúa donde estaba.'],
['El número de resultados cambia mientras escribes. ¿Cómo lo anuncias?',['Con una región `aria-live="polite"`','Llevando el foco al número','Con un `alert()` en cada cambio'],0,'Se lee cuando hay una pausa y no interrumpe la escritura.'],
['¿Cuál es un criterio de «operable»?',['Todo se maneja con teclado','El idioma está declarado','Las imágenes tienen texto alternativo'],0,'El idioma corresponde a comprensible y el texto alternativo, a perceptible.']],
fuentes:[['W3C · WCAG 2.2 (inglés)','https://www.w3.org/TR/WCAG22/'],['W3C · Contrast (Minimum), explicación (inglés)','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html'],['W3C · How to Meet WCAG, guía rápida (inglés)','https://www.w3.org/WAI/WCAG22/quickref/']]
})
ampliar('16.04',{
minutos:65,
clave:'JavaScript cambia la página modificando un árbol de objetos, el DOM, cuando ocurre algo. Todo corre en un solo hilo: mientras tu código trabaja, la página no responde. Entender el orden en que se atienden las tareas explica casi todos los comportamientos raros.',
objetivos:['Buscar, crear y modificar nodos del DOM sin abrir la puerta a código ajeno.','Seguir un evento en su recorrido por el árbol y usar la delegación.','Predecir el orden de ejecución entre código normal, promesas y temporizadores.','Pedir datos con `fetch` tratando la carga, el error y las respuestas atrasadas.'],
requiere:['16.01','10.10','11.05'],
abre:['16.05','16.06'],
desarrollo:[
{t:'El DOM es un árbol vivo',p:[
'El navegador lee el HTML y construye un árbol de objetos. Cada elemento es un nodo con padre, hijos y propiedades. JavaScript lo consulta y lo cambia, y la pantalla se actualiza:',
{codigo:String.raw`const lista = document.querySelector('#carreras')
const li = document.createElement('li')
li.textContent = nombre
lista.append(li)`},
'Se usa `textContent` porque trata el valor como texto. Con `innerHTML`, si `nombre` lo ha escrito otra persona y contiene una etiqueta con código, el navegador lo ejecutaría. Es un ataque **XSS**, que se trata en [[19.08]].']},
{t:'Eventos que suben',p:[
'Con `addEventListener` registras una función que se ejecutará cuando ocurra algo: un clic, una tecla, un envío. El evento no se queda en el elemento pulsado. Baja desde la raíz hasta él, la fase de captura, y vuelve a **subir** por todos sus antepasados.',
'Eso permite la **delegación**. En lugar de registrar 500 funciones en 500 botones, registras una en la lista y miras de dónde viene el evento con `e.target.closest(\'button\')`. Funciona también con los botones que añadas después.',
'`preventDefault()` anula la acción del navegador, como enviar un formulario. `stopPropagation()` detiene la subida. Son cosas distintas y rara vez necesitas la segunda.',
{figura:'<svg viewBox="0 0 560 226" role="img" aria-label="El evento baja desde body hasta el botón pulsado y vuelve a subir por li y ul"><rect x="220" y="16" width="120" height="32" rx="7" fill="#b4edcf"/><text x="280" y="37" text-anchor="middle" fill="#10312b">&lt;body&gt;</text><rect x="220" y="71" width="120" height="32" rx="7" fill="#b4edcf"/><text x="280" y="92" text-anchor="middle" fill="#10312b">&lt;ul&gt;</text><rect x="220" y="126" width="120" height="32" rx="7" fill="#b4edcf"/><text x="280" y="147" text-anchor="middle" fill="#10312b">&lt;li&gt;</text><rect x="220" y="181" width="120" height="32" rx="7" fill="#103b34"/><text x="280" y="202" text-anchor="middle" fill="#ffffff">&lt;button&gt;</text><path d="M190 32L190 188" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M190 197L185 186L195 186Z" fill="#0e6e62"/><path d="M370 197L370 41" stroke="#aa491d" stroke-width="2.5" fill="none"/><path d="M370 32L375 43L365 43Z" fill="#aa491d"/><text x="176" y="110" text-anchor="end" fill="#0e6e62">1. captura</text><text x="384" y="150" fill="#aa491d">2. burbuja</text><text x="384" y="92" fill="#49645f">aquí escuchas</text></svg>',pie:'Recorrido de un clic en el botón. Con la delegación, la función registrada en `<ul>` lo recibe cuando sube.'}]},
{t:'Un solo hilo y dos colas',p:[
'El navegador ejecuta tu código en un hilo y el **bucle de eventos** reparte el trabajo. Coge una tarea, la ejecuta hasta el final, atiende **todas** las microtareas pendientes, pinta si toca y pasa a la siguiente tarea.',
{lista:['**Tareas:** el código inicial, los eventos, los temporizadores de `setTimeout`.','**Microtareas:** lo que sigue a un `await` y las funciones de `.then()`.']},
'Por eso `setTimeout(f, 0)` no significa «ahora». Espera a que termine lo que está en marcha y a que se vacíen las microtareas. Y si un bucle tarda dos segundos, durante ese tiempo no hay clics ni desplazamiento. Ese trabajo se parte en trozos o se lleva a un Web Worker.']},
{t:'Cuándo se ejecuta el script',p:[
'Un `<script src="app.js">` en la cabecera detiene la construcción de la página hasta que se descarga y se ejecuta. Además, los elementos que vienen después todavía no existen, así que `querySelector` devuelve `null` y la línea siguiente falla.',
'Con `defer`, el archivo se descarga en paralelo y se ejecuta cuando el árbol está completo. Los módulos, con `type="module"`, se comportan así por defecto. Los que llevan `async` se ejecutan en cuanto llegan, en cualquier orden, y encajan con piezas independientes como la medición de visitas.']},
{t:'Pedir datos',p:[
{codigo:String.raw`async function cargar(id) {
  const r = await fetch('/api/carreras/' + id)
  if (!r.ok) throw new Error('Respuesta ' + r.status)
  return r.json()
}`},
'La comprobación de `r.ok` es necesaria: `fetch` solo falla por problemas de red. Un 404 o un 500 se consideran respuestas recibidas.',
'Toda petición tiene al menos tres estados que mostrar: cargando, error y datos. Si olvidas el error, la persona verá un círculo girando para siempre.']},
{t:'Respuestas que llegan tarde',p:[
'Escribes «ja» y después «jaca» en un buscador. Salen dos peticiones. Si la primera tarda más, llega la última y pinta los resultados de «ja» debajo de la palabra «jaca». Se llama **condición de carrera**, aunque haya un solo hilo.',
'Se resuelve cancelando la anterior con `AbortController` o ignorando toda respuesta que no corresponda a la última petición. Esperar 200 o 300 milisegundos sin pulsaciones antes de pedir reduce el número de peticiones, pero no elimina el problema.']}
],
formal:[
{n:'Recorrido de un evento',f:'captura: raíz → objetivo;  burbuja: objetivo → raíz',d:'Por defecto, las funciones se registran para la fase de burbuja.'},
{n:'Vuelta del bucle',f:'1 tarea → todas las microtareas → pintar si toca',d:'Las microtareas creadas por otra microtarea se atienden en la misma vuelta.'},
{n:'Fotograma',f:'1.000 ms / 60 = 16,7 ms',d:'Tiempo entre fotogramas a 60 por segundo. Una tarea más larga provoca saltos.'},
{n:'Delegación',f:'1 función en el antepasado en lugar de n en los hijos',d:'Usa que el evento sube por el árbol.'},
{n:'Última petición',f:'pintar(respuesta_{k}) solo si k = última',d:'Se numera cada petición y se descartan las anteriores.'}],
ejemplo:{t:'¿En qué orden se imprime?',p:[
{codigo:String.raw`console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve()
  .then(() => console.log('C'))
  .then(() => console.log('D'))
console.log('E')`},'Escribe tu respuesta antes de descubrir los pasos.'],
traza:{cab:['Momento','Se imprime','Microtareas','Tareas'],filas:[['Línea 1','A','',''],['`setTimeout`','','','B'],['`Promise.resolve().then`','','C','B'],['Última línea','E','C','B'],['Termina el código inicial','C','D','B'],['Siguen las microtareas','D','','B'],['Siguiente tarea','B','','']]},
fin:['Sale A, E, C, D, B. El segundo `then` no está en la cola desde el principio: se añade cuando termina el primero, pero entra en la misma vuelta y se adelanta al temporizador.']},
codigo:[{t:'Un bucle de eventos en Python',p:['Dos colas y una regla. Cada función puede encolar más trabajo.'],
src:String.raw`from collections import deque

tareas, micro, salida = deque(), deque(), []

def programa():
    salida.append("A")
    tareas.append(lambda: salida.append("B"))
    def c():
        salida.append("C")
        micro.append(lambda: salida.append("D"))
    micro.append(c)
    salida.append("E")

tareas.append(programa)
while tareas:
    tareas.popleft()()
    while micro:
        micro.popleft()()
print(" ".join(salida))`,
observa:['Haz que `c` se añada a sí misma con `micro.append(c)` y piensa qué ocurriría: las microtareas nunca se vacían y la página quedaría congelada. No lo ejecutes sin un límite.']},
{t:'Descartar respuestas atrasadas',p:['Cada petición lleva un número y las respuestas llegan en otro orden.'],
src:String.raw`peticiones = [("j", 300), ("ja", 900), ("jaca", 200)]   # texto y retraso en ms
llegadas = sorted((i * 150 + ms, i, texto)
                  for i, (texto, ms) in enumerate(peticiones))
ultima = len(peticiones) - 1
sin_control = con_control = None
for instante, i, texto in llegadas:
    sin_control = texto
    if i == ultima:
        con_control = texto
    print(f"{instante} ms llega {texto}")
print("Sin control se ve:", sin_control)
print("Con control se ve:", con_control)`,
observa:['La petición de «ja» llega la última y ocupa la pantalla. Con conexiones rápidas en tu ordenador este fallo no aparece nunca.']}],
ejercicios:[
{p:'¿Qué imprime `console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4)`? Escribe las cifras seguidas.',r:'1432',pista:'Primero todo el código normal, después las microtareas.',sol:'1 y 4 son código normal. 3 es una microtarea. 2 es otra tarea.',py:'print("1432")'},
{p:'Una tarea ocupa el hilo 200 ms. A 60 fotogramas por segundo, ¿cuántos fotogramas completos se pierden?',r:12,u:'fotogramas',pista:'Cada fotograma dura 1.000/60 ms.',sol:'200 / 16,67 = 12.',py:'print(round(200/(1000/60)))'},
{p:'Una tabla tiene 250 filas con 3 botones cada una. ¿Cuántas funciones registradas te ahorras con delegación, usando una sola en la tabla?',r:749,u:'funciones',pista:'Resta la que queda.',sol:'250 × 3 − 1 = 749.',py:'print(250*3-1)'}],
reto:{t:'Seguir la burbuja',p:['Completa `burbuja(padre, objetivo, escuchas, corta)`. `padre` asocia cada nodo con su padre; la raíz tiene `None`. `escuchas` es el conjunto de nodos con una función registrada. `corta` es un nodo cuya función llama a `stopPropagation()`, o `None`.','Devuelve los nodos cuyas funciones se ejecutan, en orden de burbuja.'],
plantilla:String.raw`def burbuja(padre, objetivo, escuchas, corta):
    # Sube desde el objetivo hasta la raíz
    return []`,
solucion:String.raw`def burbuja(padre, objetivo, escuchas, corta):
    salida = []
    nodo = objetivo
    while nodo is not None:
        if nodo in escuchas:
            salida.append(nodo)
            if nodo == corta:
                break
        nodo = padre[nodo]
    return salida`,
casos:[['burbuja({"body": None, "ul": "body", "li": "ul"}, "li", {"li", "ul", "body"}, None)','["li", "ul", "body"]'],['burbuja({"body": None, "ul": "body", "li": "ul"}, "li", {"li", "ul", "body"}, "ul")','["li", "ul"]'],['burbuja({"body": None, "ul": "body", "li": "ul"}, "li", {"ul"}, None)','["ul"]'],['burbuja({"body": None}, "body", set(), None)','[]'],['burbuja({"body": None, "ul": "body", "li": "ul"}, "ul", {"li", "body"}, "li")','["body"]']],
comentario:'La delegación es el tercer caso: el clic ocurre en `li` y lo atiende `ul`. Si una función intermedia corta la propagación, las de arriba no se enteran, y por eso conviene no usarla a la ligera.'},
practica:['La pestaña de rendimiento del navegador muestra las tareas largas. Las que pasan de 50 milisegundos se notan. Parte el trabajo, deja lo que no se ve para después o mueve el cálculo a un Worker.','Leer una medida, como `offsetHeight`, justo después de cambiar un estilo obliga a recalcular la posición de los elementos. Hacerlo en un bucle, alternando lectura y escritura, es una causa clásica de lentitud. Lee todo primero y escribe después.','Para guardar algo en el navegador, `localStorage` admite textos y sobrevive al cierre de la pestaña. Es adecuado para un borrador o una preferencia, y esta web lo usa para tu progreso. No guardes ahí datos sensibles: cualquier script de la página puede leerlos. Envuelve la lectura en un `try`, porque el navegador puede tenerlo desactivado y porque lo guardado puede estar dañado.','Para averiguar por qué algo no funciona, abre la consola y lee el primer error, no el último. Los demás suelen ser consecuencia suya. Un punto de interrupción en la función del evento enseña los valores reales y ahorra muchas suposiciones.','Empieza por lo que funciona sin JavaScript. Un formulario que se envía con HTML sigue sirviendo si el script no llega a cargar.'],
errores:[
['Usar innerHTML con datos de otras personas','Permite que un texto se convierta en código. Usa `textContent` o una biblioteca que limpie el contenido.'],
['Creer que fetch falla con un 500','La promesa se resuelve. Hay que mirar `r.ok` o `r.status`.'],
['Pensar que await detiene la página','Solo pausa esa función. El hilo sigue libre para otras tareas.'],
['Registrar la misma función en cada actualización','Cada clic la ejecuta varias veces. Regístrala una vez o usa delegación.']],
test:[
['¿Qué se ejecuta antes al terminar el código actual?',['Un `setTimeout` de 0 ya programado','Una función de `.then()` pendiente','El clic que estaba esperando'],1,'Las microtareas se vacían antes de pasar a otra tarea.'],
['¿Por qué se prefiere `textContent` para mostrar un nombre?',['Porque no interpreta etiquetas','Porque conserva el formato del texto','Porque comprueba que el nombre sea válido'],0,'Lo que escriba otra persona se muestra tal cual.'],
['El servidor devuelve 404. ¿Qué hace `fetch`?',['Rechaza la promesa y salta al `catch`','Resuelve la promesa con `ok` a falso','Resuelve la promesa con `null`'],1,'Solo rechaza la promesa cuando no llega respuesta.'],
['¿En qué se basa la delegación?',['En que los eventos suben por el árbol','En que cada elemento copia la función del padre','En que `preventDefault()` reenvía el evento'],0,'La función del antepasado recibe los eventos de sus descendientes.'],
['Un cálculo de 3 segundos bloquea la página. ¿Qué ayuda?',['Envolverlo en una función `async`','Llevarlo a un Web Worker','Añadir un `await` al principio'],1,'`async` no crea otro hilo. El cálculo seguiría ocupando el mismo.']],
fuentes:[['MDN · JavaScript execution model (inglés)','https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model'],['MDN · DOM events (inglés)','https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events'],['javascript.info · Bubbling and capturing (inglés)','https://javascript.info/bubbling-and-capturing']]
})
ampliar('16.05',{
minutos:60,
clave:'TypeScript añade a JavaScript una descripción de la forma de los datos y la comprueba antes de ejecutar. Los tipos desaparecen al compilar, así que protegen de tus propios despistes, pero no de lo que llegue de fuera.',
objetivos:['Describir objetos, uniones y funciones con tipos útiles.','Usar el estrechamiento para que cada rama trabaje con el tipo correcto.','Modelar estados que no permitan combinaciones imposibles.','Validar los datos externos en el borde del programa.'],
requiere:['16.04','14.06'],
abre:['16.06','16.07'],
desarrollo:[
{t:'Un error que se ve antes',p:[
'En JavaScript, `carrera.distancia.toFixed(1)` funciona hasta que llega una carrera sin distancia. El fallo lo encuentra un usuario. **TypeScript** es JavaScript con anotaciones y un comprobador que lo señala mientras escribes:',
{codigo:String.raw`type Carrera = {
  id: number
  nombre: string
  distancia?: number      // puede faltar
}
function km(c: Carrera): string {
  return c.distancia.toFixed(1)
  //     ^ error: 'distancia' puede faltar
}`},
'Al compilar se borran las anotaciones y queda JavaScript normal. En ejecución no hay ninguna comprobación adicional.']},
{t:'Lo que importa es la forma',p:[
'En Java, dos clases con los mismos campos son tipos distintos. En TypeScript el tipado es **estructural**: un objeto encaja si tiene al menos lo que se pide. Una función que recibe `{ nombre: string }` acepta una carrera, un corredor o un perro, siempre que tengan nombre.',
'Muchas veces no hace falta anotar. De `const n = 5` se infiere el tipo. Anota los parámetros, lo que devuelven las funciones públicas y las estructuras de datos principales.']},
{t:'Uniones y estrechamiento',p:[
'Una **unión** dice que un valor puede ser de varios tipos: `string | null`. Antes de usarlo tienes que distinguir, y el comprobador sigue tus condiciones. Dentro de `if (x !== null)`, `x` es `string`. A eso se le llama **estrechamiento**.',
'Las uniones de textos literales sustituyen a muchos valores sueltos: `type Estado = \'abierta\' | \'cerrada\'`. Escribir `\'cerada\'` pasa a ser un error visible.']},
{t:'Hacer imposibles los estados absurdos',p:[
'Es habitual describir una carga con tres campos sueltos: `cargando`, `error` y `datos`. Con ellos se puede representar «cargando, con error y con datos», que no tiene sentido y que alguna pantalla acabará mostrando. Una **unión discriminada** lo evita:',
{codigo:String.raw`type Carga =
  | { tipo: 'cargando' }
  | { tipo: 'error', mensaje: string }
  | { tipo: 'lista', datos: Carrera[] }`},
'El campo `tipo` dice en qué caso estás, y `datos` solo existe cuando la carga ha terminado. Con un `switch` y una rama final que asigne el valor a `never`, el comprobador te avisará de los sitios que falten cuando añadas un cuarto estado.']},
{t:'Genéricos: conservar lo que ya se sabe',p:[
'Escribes una función que devuelve el primer elemento de una lista. Si la declaras con `any`, funciona con todo y pierde la información: el resultado puede ser cualquier cosa. Un **genérico** usa una variable de tipo, `T`, que se rellena en cada llamada. Con una lista de carreras devuelve una carrera y con una de textos, un texto.',
'También se puede limitar: `<T extends { id: number }>` acepta cualquier objeto que tenga un `id` numérico. Ya usas genéricos aunque no los escribas, porque `Array<Carrera>`, `Promise<string>` y `Map<string, number>` lo son.',
'TypeScript trae además tipos que transforman otros. `Partial<Carrera>` hace opcionales todos los campos, y es útil para una modificación. `Pick<Carrera, \'id\' | \'nombre\'>` se queda con dos. Evitan copiar la definición y que las dos versiones acaben siendo distintas.']},
{t:'El borde: datos de fuera',p:[
'`const c = await r.json() as Carrera` no comprueba nada. Es una promesa tuya al compilador. Si la API cambia, el tipo miente y el error aparecerá lejos del origen.',
'Usa `unknown` para lo que llega de fuera. Obliga a comprobar antes de usar, al contrario que `any`, que desactiva todas las comprobaciones y se contagia a lo que toca. La comprobación puede ser una función con `typeof` o un esquema de una biblioteca como Zod. Una vez validado en la entrada, el resto del programa puede fiarse del tipo.',
'Activa `strict` en `tsconfig.json`. Sin esa opción, los valores nulos y los ausentes se cuelan en cualquier tipo y se pierde buena parte de la utilidad.']}
],
formal:[
{n:'Subtipo estructural',f:'S <: T ⟸ S tiene todos los campos de T, con tipos compatibles',d:'Los campos de más no estorban, salvo en literales escritos en el sitio, donde se avisa por si es una errata.'},
{n:'Unión',f:'v : A | B',d:'Sin distinguir el caso, solo puedes usar lo que A y B tienen en común.'},
{n:'Estrechamiento',f:'x : A | B, y la condición descarta B ⟹ x : A en esa rama',d:'Se consigue con `typeof`, `in`, `===` o el campo discriminante.'},
{n:'Genérico',f:'function primero<T>(xs: T[]): T | null',d:'T se deduce en cada llamada. El resultado conserva el tipo de los elementos.'},
{n:'Número de estados',f:'campos sueltos: Π |tipo_{i}|   unión: Σ |variante_{i}|',d:'Un producto de posibilidades frente a una suma. Cuantas menos combinaciones, menos casos absurdos.'}],
ejemplo:{t:'Seguir el tipo línea a línea',p:[
{codigo:String.raw`function texto(v: string | number | null): string {
  if (v === null) return 'sin dato'
  if (typeof v === 'number') return v.toFixed(1)
  return v.toUpperCase()
}`},'¿Qué tipo tiene `v` en cada punto?'],
traza:{cab:['Punto','Tipo de v','Motivo'],filas:[['Entrada','string | number | null','El declarado'],['Tras la primera línea','string | number','El caso nulo ya ha devuelto'],['Dentro del segundo if','number','Lo dice `typeof`'],['Última línea','string','Es lo único que queda']]},
fin:['Si cambias `v === null` por `!v`, la primera línea atrapa también el 0 y el texto vacío, y `texto(0)` devolvería «sin dato». El programa compila, porque el tipo es correcto. Los tipos no comprueban la lógica.']},
codigo:[{t:'Validar en el borde',p:['La página ejecuta Python, así que el ejemplo muestra la idea con un esquema: una descripción de la forma y una función que devuelve todos los errores.'],
src:String.raw`ESQUEMA = {"id": (int, True), "nombre": (str, True), "distancia": (float, False)}

def validar(dato, esquema):
    if not isinstance(dato, dict):
        return ["no es un objeto"]
    errores = []
    for campo, (tipo, obligatorio) in esquema.items():
        if campo not in dato or dato[campo] is None:
            if obligatorio:
                errores.append("falta " + campo)
        elif not isinstance(dato[campo], tipo):
            errores.append(f"{campo} debe ser {tipo.__name__}")
    return errores

respuestas = [
    {"id": 1, "nombre": "10K Jaca", "distancia": 10.0},
    {"id": 2, "nombre": "Trail"},
    {"id": "3", "nombre": None},
    ["no", "es", "carrera"],
]
for r in respuestas:
    print(validar(r, ESQUEMA) or "correcta")`,
observa:['El tercer dato tiene dos fallos y se informa de los dos a la vez. En TypeScript, una función así puede declararse como `dato is Carrera`, y a partir de ahí el comprobador confía en ella.']}],
ejercicios:[
{p:'Un estado se describe con tres campos independientes: `cargando` (booleano), `error` (booleano) y `hayDatos` (booleano). Solo son válidas cuatro situaciones. ¿Cuántas combinaciones absurdas permite el tipo?',r:4,u:'combinaciones',pista:'Cada booleano tiene dos valores.',sol:'2 × 2 × 2 = 8 combinaciones, menos 4 válidas: sobran 4. Una unión con cuatro variantes no permite ninguna.',py:'print(2**3-4)'},
{p:'¿Cuántos valores distintos admite el tipo `{ talla: \'S\' | \'M\' | \'L\', color: \'rojo\' | \'azul\' } | { talla: \'única\' }`?',r:7,u:'valores',pista:'Dentro de un objeto se multiplica. Entre variantes se suma.',sol:'3 × 2 + 1 = 7.',py:'print(3*2+1)'},
{p:'¿Qué tipo es adecuado para el resultado de leer un JSON externo antes de comprobarlo: `any`, `unknown` o `never`?',r:'UNKNOWN',pista:'Buscas el que te obliga a comprobar.',sol:'`unknown`. Con `any` no habría avisos y `never` representa algo que no puede ocurrir.',py:'print("UNKNOWN")'}],
reto:{t:'¿Encaja un tipo en otro?',p:['Completa `encaja(s, t)`. Los tipos de objeto son diccionarios de campo a tipo. Un tipo es un texto, como `"string"`, u otro diccionario. Un campo cuyo nombre acaba en `?` es opcional.','`s` encaja en `t` si, para cada campo obligatorio de `t`, `s` tiene un campo obligatorio que encaja, y para cada campo opcional de `t`, o `s` no lo tiene o encaja. Los textos encajan si son iguales.'],
plantilla:String.raw`def encaja(s, t):
    # Los campos de más en s no molestan
    return s == t`,
solucion:String.raw`def encaja(s, t):
    if not isinstance(s, dict) or not isinstance(t, dict):
        return s == t
    for campo, tipo in t.items():
        opcional = campo.endswith("?")
        nombre = campo[:-1] if opcional else campo
        if nombre in s:
            if not encaja(s[nombre], tipo):
                return False
        elif nombre + "?" in s:
            if not opcional or not encaja(s[nombre + "?"], tipo):
                return False
        elif not opcional:
            return False
    return True`,
casos:[['encaja("string", "string")','True'],['encaja({"id": "number", "nombre": "string"}, {"nombre": "string"})','True'],['encaja({"id": "number"}, {"nombre": "string"})','False'],['encaja({"km?": "number"}, {"km": "number"})','False'],['encaja({}, {"km?": "number"})','True'],['encaja({"a": {"b": "string"}}, {"a": {"b": "number"}})','False']],
comentario:'El cuarto caso es el error del principio: un campo que puede faltar no sirve donde se exige. TypeScript aplica esta comprobación a cada argumento de cada llamada.'},
practica:['Para pasar un proyecto de JavaScript, no hace falta convertirlo de golpe. Los dos tipos de archivo conviven. Se empieza por los módulos de los que dependen otros y se activa `strict` lo antes posible.','Los tipos ayudan mucho al cambiar código. Si renombras un campo, el comprobador lista todos los sitios afectados. En un proyecto grande, esa es la razón principal para usarlo.','Si la API tiene una descripción en OpenAPI, se pueden generar los tipos a partir de ella. Evita que el cliente y el servidor describan por separado la misma respuesta.'],
errores:[
['Silenciar un error con as','`as Carrera` no convierte ni comprueba. Si el comprobador protesta, averigua antes qué caso falta.'],
['Usar any para avanzar','Desactiva las comprobaciones también en el código que recibe ese valor. `unknown` expresa lo mismo sin perderlas.'],
['Creer que los tipos existen al ejecutar','No puedes escribir `if (x instanceof MiTipo)` con un `type`: ha desaparecido al compilar.'],
['Escribir un tipo distinto para cada variante posible con campos opcionales','Diez campos opcionales permiten más de mil combinaciones. Una unión discriminada nombra las que existen.']],
test:[
['¿Qué queda de los tipos en el programa que se ejecuta?',['Nada','Una comprobación en cada función','Un archivo aparte con los tipos'],0,'Se eliminan al generar JavaScript.'],
['¿Qué diferencia hay entre `any` y `unknown`?',['`any` solo acepta objetos','`unknown` obliga a comprobar antes de usar','`any` es el más estricto de los dos'],1,'Los dos aceptan cualquier valor, pero solo uno te protege después.'],
['¿Qué es el tipado estructural?',['Dos tipos son compatibles si su forma encaja','Dos tipos son compatibles si se llaman igual','Dos tipos son compatibles si uno hereda del otro'],0,'No importa el nombre ni dónde se declaró.'],
['¿Para qué sirve el campo `tipo` de una unión discriminada?',['Para saber en qué variante estás','Para convertir una variante en otra','Para que el servidor valide los datos'],0,'Al compararlo, el comprobador conoce qué campos existen.'],
['La respuesta de una API se declara con `as Usuario`. ¿Qué garantiza?',['Que tienen todos los campos','Que se convierten al tipo indicado','Nada sobre los datos reales'],2,'Hace falta validarlos en ejecución.']],
fuentes:[['TypeScript · Everyday Types (inglés)','https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'],['TypeScript · Narrowing (inglés)','https://www.typescriptlang.org/docs/handbook/2/narrowing.html'],['TypeScript · Para programadores de JavaScript (inglés)','https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html']]
})
ampliar('16.06',{
minutos:65,
clave:'En React describes cómo debe verse la pantalla para unos datos y la biblioteca hace los cambios necesarios en el DOM. Un componente es una función: recibe propiedades y devuelve interfaz. Si depende solo de lo que recibe, es fácil de entender, reutilizar y probar.',
objetivos:['Dividir una pantalla en componentes con una responsabilidad clara.','Decidir qué llega por propiedades y qué se guarda como estado.','Explicar qué pasa entre un cambio de estado y la actualización del DOM.','Elegir claves correctas en las listas y saber qué falla con el índice.'],
requiere:['16.04','16.05','10.06'],
abre:['16.07','16.10'],
desarrollo:[
{t:'Sincronizar a mano se complica',p:[
'Una lista de carreras tiene un contador, un filtro y un botón de favoritas en cada fila. Con el DOM directo, al marcar una favorita hay que cambiar el icono, el contador y, si el filtro está activo, quitar la fila. Cada función nueva añade sitios que recordar, y tarde o temprano el contador dice 3 y se ven 4.',
'React cambia el planteamiento. Guardas los datos en un lugar y escribes una función que dice cómo es la pantalla para esos datos. Cuando cambian, la función se ejecuta de nuevo y React ajusta el DOM. No escribes cómo pasar de una pantalla a otra.']},
{t:'Componentes y propiedades',p:[
{codigo:String.raw`function Fila({ carrera, favorita, alMarcar }) {
  return (
    <li>
      {carrera.nombre}, {carrera.km} km
      <button type="button" aria-pressed={favorita}
              onClick={() => alMarcar(carrera.id)}>
        Favorita
      </button>
    </li>
  )
}`},
'Eso es JSX: se parece a HTML y se convierte en llamadas a funciones que crean objetos. Lo que va entre llaves es JavaScript. React muestra los textos como texto, así que un nombre con etiquetas no se ejecuta.',
'Las **propiedades** bajan del padre al hijo y el hijo no las modifica. Para avisar de algo, el padre le pasa una función, aquí `alMarcar`. Los datos van hacia abajo y los avisos, hacia arriba. Cuando algo está mal, sabes en qué dirección buscar.']},
{t:'Estado: lo que recuerda un componente',p:[
'Una variable normal se pierde en cada ejecución de la función. `useState` guarda un valor entre ejecuciones y, al cambiarlo, pide volver a dibujar:',
{codigo:String.raw`const [soloFav, setSoloFav] = useState(false)`},
'Guarda lo mínimo. Si el contador de favoritas se puede calcular a partir de la lista, calcúlalo al dibujar. Un estado duplicado es otra cosa que puede quedar desincronizada, justo lo que querías evitar.',
'Si dos componentes necesitan el mismo dato, súbelo al antepasado común y pásalo por propiedades.']},
{t:'De un cambio a la pantalla',p:[
{pasos:[['Aviso','Se llama a `setSoloFav(true)`.'],['Dibujo','React ejecuta el componente y, normalmente, sus descendientes. Obtiene un nuevo árbol de objetos.'],['Comparación','Lo contrasta con el anterior y anota las diferencias.'],['Confirmación','Aplica al DOM solo esas diferencias.']]},
'La función del componente debe ser **pura**: con las mismas propiedades y estado, el mismo resultado, sin modificar nada de fuera. React puede ejecutarla más veces de las que esperas, y en desarrollo lo hace dos a propósito para descubrir impurezas.',
'Pedir datos o conectar con algo externo va en la respuesta a un evento o, si depende de que el componente esté en pantalla, en un `useEffect`.']},
{t:'Listas y claves',p:[
'Al comparar dos listas, React necesita saber qué elemento es cada uno. Se lo dices con `key`, un identificador estable: `<Fila key={c.id} … />`.',
'Si usas la posición como clave y añades un elemento al principio, el que era primero pasa a tener otra clave. React cree que el 0 sigue siendo el mismo componente con un texto distinto, y conserva su estado. El texto que habías escrito en una fila aparece en otra.',
'La clave solo tiene que ser única entre hermanos, y no puede inventarse en cada dibujo. Con `Math.random()` todos parecen nuevos cada vez y se pierde lo escrito.']}
],
formal:[
{n:'Componente',f:'interfaz = f(propiedades, estado)',d:'Es la idea central. La función no guarda nada por su cuenta.'},
{n:'Dato derivado',f:'visibles = filtrar(carreras, filtro)',d:'Se calcula en cada dibujo. No se guarda como estado.'},
{n:'Comparación por clave',f:'conservados = claves viejas ∩ nuevas;  creados = nuevas − viejas;  eliminados = viejas − nuevas',d:'Los conservados mantienen su estado aunque cambien de posición.'},
{n:'Regla del tipo',f:'mismo lugar y mismo tipo ⟹ se conserva el estado',d:'Si en ese lugar aparece otro tipo de componente, se destruye el anterior y se crea uno nuevo.'},
{n:'Flujo de datos',f:'propiedades ↓   avisos ↑',d:'Un hijo nunca cambia directamente los datos del padre.'}],
ejemplo:{t:'Repartir una pantalla de carreras',p:[
'La pantalla tiene un buscador, una casilla «solo favoritas», la lista y un contador. ¿Dónde vive cada dato?'],
traza:{cab:['Dato','¿Estado?','Dónde','Motivo'],filas:[['Lista de carreras','Sí','Página','Llega del servidor y la usan varios'],['Texto de búsqueda','Sí','Página','Lo escribe el buscador y lo usa la lista'],['Solo favoritas','Sí','Página','Igual que el anterior'],['Identificadores favoritos','Sí','Página','Los cambian las filas y los usa el contador'],['Carreras visibles','No','Se calcula','Salen de los cuatro anteriores'],['Número de favoritas','No','Se calcula','Es la longitud de los identificadores'],['Menú de la fila abierto','Sí','Fila','A nadie más le importa']]},
fin:['Quedan cinco datos con estado. Todo lo demás se deduce, así que es imposible que el contador y la lista se contradigan.','Los componentes salen de la misma tabla: `Pagina` guarda, `Buscador` y `Lista` reciben, y `Fila` recibe y avisa.']},
codigo:[{t:'Comparar dos listas con claves',p:['El programa imita el paso de comparación. Cada fila tiene un estado propio, lo que el usuario escribió en ella, y se ve a quién acaba perteneciendo.'],
src:String.raw`def reconciliar(estado, nuevas, clave):
    # estado: clave -> texto escrito por el usuario
    resultado = []
    for posicion, nombre in enumerate(nuevas):
        k = clave(posicion, nombre)
        resultado.append((nombre, estado.get(k, "")))
    return resultado

antes = ["Jaca", "Teruel"]
notas = {"Jaca": "llevar chubasquero", "Teruel": ""}
despues = ["Huesca", "Jaca", "Teruel"]       # llega una al principio

por_indice = {i: notas[n] for i, n in enumerate(antes)}
por_id = {n: notas[n] for n in antes}

print("Clave = posición")
for fila in reconciliar(por_indice, despues, lambda i, n: i):
    print("  ", fila)
print("Clave = identificador")
for fila in reconciliar(por_id, despues, lambda i, n: n):
    print("  ", fila)`,
observa:['Con la posición, la nota de Jaca aparece en Huesca. Ninguna línea es incorrecta por separado: el error está en decir que la fila 0 de ahora es la misma que la fila 0 de antes.']}],
ejercicios:[
{p:'Una lista pasa de tener las claves a, b, c, d a tener c, a, e. ¿Cuántos componentes conserva React?',r:2,u:'componentes',pista:'Busca las claves presentes en las dos.',sol:'Se conservan a y c, aunque hayan cambiado de sitio. Se crea e y se eliminan b y d.',py:'print(len(set("abcd")&set("cae")))'},
{p:'Con las mismas listas pero usando la posición como clave, ¿cuántos componentes se conservan?',r:3,u:'componentes',pista:'Las posiciones antiguas son 0, 1, 2 y 3. Las nuevas, 0, 1 y 2.',sol:'Se conservan 3, pero ahora muestran otros datos: el que era a muestra c. Conservar más no es mejor si se mezclan los estados.',py:'print(len(set(range(4))&set(range(3))))'},
{p:'Un formulario guarda como estado `precio`, `cantidad`, `subtotal`, `iva` y `total`, con un tipo de IVA fijo. ¿Cuántos de los cinco sobran?',r:3,u:'datos',pista:'¿Cuáles se calculan a partir de otros?',sol:'`subtotal`, `iva` y `total` se deducen del precio y la cantidad.',py:'print(3)'}],
reto:{t:'Diferencias entre dos listas',p:['Completa `diferencias(viejas, nuevas)`. Recibe dos diccionarios de clave a contenido. Devuelve una tupla con tres listas ordenadas: claves creadas, claves eliminadas y claves conservadas cuyo contenido ha cambiado.'],
plantilla:String.raw`def diferencias(viejas, nuevas):
    creadas, eliminadas, cambiadas = [], [], []
    return creadas, eliminadas, cambiadas`,
solucion:String.raw`def diferencias(viejas, nuevas):
    creadas = sorted(k for k in nuevas if k not in viejas)
    eliminadas = sorted(k for k in viejas if k not in nuevas)
    cambiadas = sorted(k for k in nuevas
                       if k in viejas and nuevas[k] != viejas[k])
    return creadas, eliminadas, cambiadas`,
casos:[['diferencias({1: "a"}, {1: "a"})','([], [], [])'],['diferencias({1: "a"}, {1: "b", 2: "c"})','([2], [], [1])'],['diferencias({}, {3: "x", 1: "y"})','([1, 3], [], [])'],['diferencias({1: "a", 2: "b"}, {})','([], [1, 2], [])'],['diferencias({1: "a", 2: "b"}, {2: "b", 1: "z"})','([], [], [1])']],
comentario:'El coste es proporcional al número de elementos porque cada clave se busca en un diccionario. Comparar dos árboles cualesquiera sin claves es mucho más caro, y por eso React usa estas reglas sencillas.'},
practica:['Que un componente se ejecute de nuevo no significa que el DOM cambie, y casi siempre es barato. Mide con el perfilador antes de optimizar. React ofrece un compilador que evita muchas ejecuciones repetidas sin que escribas nada.','La mayoría de los proyectos usan React dentro de un marco como Next.js o React Router, que añade rutas y carga de datos. Los conceptos de esta ficha no cambian.','Las ideas también valen fuera de React. Vue, Svelte, SwiftUI y Jetpack Compose describen la interfaz a partir del estado y se diferencian en cómo detectan los cambios.'],
errores:[
['Usar el índice como clave en listas que cambian','Mezcla el estado de unas filas con otras. El índice solo sirve si la lista nunca se reordena, inserta ni borra.'],
['Modificar el estado directamente','`lista.push(x)` no avisa a React y la pantalla no cambia. Crea una lista nueva: `setLista([...lista, x])`.'],
['Copiar propiedades al estado','El estado se queda con el valor inicial aunque la propiedad cambie. Úsala directamente.'],
['Definir un componente dentro de otro','En cada ejecución es una función nueva, o sea, otro tipo. React destruye y recrea todo, y los campos pierden lo escrito.']],
test:[
['¿Qué guarda React entre dos ejecuciones de un componente?',['Las variables declaradas con `let`','El estado de `useState`','Las propiedades modificadas por el hijo'],1,'Las variables se crean de nuevo cada vez.'],
['¿Cómo avisa un hijo a su padre?',['Llamando a una función recibida por propiedades','Asignando otro valor a la propiedad','Buscando al padre en el DOM'],0,'Las propiedades son de solo lectura.'],
['El número de elementos seleccionados se obtiene de la selección. ¿Cómo lo tratas?',['Como otro estado','Calculándolo al dibujar','En un `useEffect` que lo actualice'],1,'Así no puede quedar desincronizado.'],
['Se inserta una fila al principio y las claves son posiciones. ¿Qué pasa?',['El estado se asocia a filas equivocadas','React mueve cada estado con su fila','Se pierde el estado de las filas'],0,'Cada posición conserva el estado del elemento que la ocupaba antes.'],
['¿Por qué debe ser pura la función del componente?',['Porque React puede ejecutarla varias veces','Porque JSX no admite variables externas','Porque así React no tiene que volver a llamarla'],0,'Si modificara algo de fuera, el efecto se repetiría sin control.']],
fuentes:[['React · Quick Start (inglés)','https://react.dev/learn'],['React · Rendering Lists (inglés)','https://react.dev/learn/rendering-lists'],['React · Preserving and Resetting State (inglés)','https://react.dev/learn/preserving-and-resetting-state']]
})
ampliar('16.07',{
minutos:60,
clave:'Un formulario pasa por varios momentos: se rellena, se valida, se envía, falla o termina. Si escribes esos momentos como una lista cerrada con sus transiciones, desaparecen los dobles envíos, los errores que no se borran y las pantallas contradictorias.',
objetivos:['Modelar un formulario como una máquina de estados.','Evitar errores por usar un valor de estado anticuado.','Validar en el momento adecuado y mostrar mensajes que ayuden.','Impedir envíos duplicados también cuando falla la red.'],
requiere:['16.06','05.10'],
abre:['16.09','16.10'],
desarrollo:[
{t:'El formulario que cobró dos veces',p:[
'Alguien paga una inscripción de 25 euros. La conexión va lenta, no ve ninguna respuesta y pulsa otra vez. Llegan dos peticiones y se cobran 50 euros. El código funcionaba en todas las pruebas, porque en tu ordenador la respuesta tardaba 30 milisegundos.',
'Un formulario no es solo un conjunto de campos. Tiene **fases**, y en cada una se permiten unas acciones. Ese es el comportamiento que hay que describir primero.']},
{t:'Escribir las fases',p:[
{tabla:{cab:['Desde','Ocurre','Pasa a'],filas:[['editando','Enviar con errores','editando, con mensajes'],['editando','Enviar correcto','enviando'],['enviando','El servidor acepta','terminado'],['enviando','El servidor rechaza un campo','editando, con mensajes'],['enviando','Falla la red','fallo'],['fallo','Reintentar','enviando']]}},
'Lo que no está en la tabla se ignora. Pulsar «Enviar» en la fase `enviando` no hace nada. Es una máquina de estados como las de [[05.10]].',
'Un solo valor `fase` sustituye a `cargando`, `hayError` y `enviado`. Con tres booleanos podrías tener los tres verdaderos a la vez.',
{figura:'<svg viewBox="0 0 560 206" role="img" aria-label="Fases del formulario: de editando a enviando, y de ahí a terminado, a fallo o de vuelta a editando"><rect x="20" y="44" width="110" height="32" rx="7" fill="#b4edcf"/><text x="75" y="65" text-anchor="middle" fill="#10312b">editando</text><rect x="230" y="44" width="110" height="32" rx="7" fill="#b4edcf"/><text x="285" y="65" text-anchor="middle" fill="#10312b">enviando</text><rect x="435" y="44" width="110" height="32" rx="7" fill="#103b34"/><text x="490" y="65" text-anchor="middle" fill="#ffffff">terminado</text><rect x="230" y="159" width="110" height="32" rx="7" fill="#f6ddcf"/><text x="285" y="180" text-anchor="middle" fill="#10312b">fallo</text><path d="M130 52L221 52" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M230 52L219 57L219 47Z" fill="#0e6e62"/><text x="180" y="43" text-anchor="middle" fill="#0e6e62">correcto</text><path d="M230 68L139 68" stroke="#aa491d" stroke-width="2.5" fill="none"/><path d="M130 68L141 63L141 73Z" fill="#aa491d"/><text x="180" y="88" text-anchor="middle" fill="#aa491d">rechazado</text><path d="M340 60L426 60" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M435 60L424 65L424 55Z" fill="#0e6e62"/><text x="387" y="50" text-anchor="middle" fill="#0e6e62">aceptado</text><path d="M275 76L275 150" stroke="#aa491d" stroke-width="2.5" fill="none"/><path d="M275 159L270 148L280 148Z" fill="#aa491d"/><text x="266" y="122" text-anchor="end" fill="#aa491d">falla la red</text><path d="M295 159L295 85" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M295 76L300 87L290 87Z" fill="#0e6e62"/><text x="305" y="122" fill="#0e6e62">reintentar</text></svg>',pie:'Las mismas transiciones, dibujadas. De `terminado` no sale ninguna flecha, así que no se puede enviar otra vez.'}]},
{t:'El estado es una foto',p:[
'En React, cada ejecución del componente ve los valores de ese momento. Este código suma uno, no tres:',
{codigo:String.raw`setCuenta(cuenta + 1)
setCuenta(cuenta + 1)
setCuenta(cuenta + 1)`},
'Las tres líneas leen la misma foto. Si `cuenta` vale 0, las tres piden «pon 1». Cuando el valor nuevo depende del anterior, pasa una función: `setCuenta(c => c + 1)`. React las encadena y el resultado es 3.',
'Tras un `await` ocurre lo mismo. El valor que tienes en la mano es el de cuando empezó la función, no el actual. Si el usuario ha seguido escribiendo, guardar una copia antigua borra sus cambios.']},
{t:'Quién guarda lo escrito',p:[
'En un campo **controlado**, el valor está en el estado y cada tecla lo actualiza. Permite dar formato, contar caracteres o activar el botón al momento. En uno **no controlado**, lo guarda el navegador y tú lo lees al enviar con `new FormData(form)`. Es más sencillo y suficiente para muchos formularios.',
'Elige uno de los dos por campo. Un campo que empieza sin valor y después recibe uno cambia de tipo a mitad de camino, y React avisa.']},
{t:'Cuándo y cómo avisar de un error',p:[
{lista:['No marques un campo como erróneo mientras alguien lo rellena por primera vez. Espera a que salga de él o a que envíe.','Una vez marcado, vuelve a comprobarlo en cada tecla, para que el aviso desaparezca en cuanto se corrige.','Al enviar con errores, lleva el foco al primero. Une cada mensaje a su campo con `aria-describedby` y marca `aria-invalid`.','Conserva siempre lo escrito. Un fallo del servidor no puede vaciar el formulario.']},
'La validación del navegador ahorra tiempo a la persona. La del servidor es la que protege los datos. Además, hay reglas que solo puede conocer el servidor, como si un correo ya está registrado, así que el formulario tiene que saber mostrar también esos errores.']}
],
formal:[
{n:'Transición',f:'δ : Fase × Suceso → Fase',d:'Si el par no está definido, la fase no cambia.'},
{n:'Reductor',f:'estado_{n+1} = reducir(estado_{n}, acción)',d:'Una función pura que concentra todos los cambios. En React se usa con `useReducer`.'},
{n:'Actualización con función',f:'cola [f_{1}, f_{2}, f_{3}] ⟹ f_{3}(f_{2}(f_{1}(s)))',d:'Cada una recibe el resultado de la anterior. Un valor fijo equivale a una función que ignora el anterior.'},
{n:'Error visible',f:'mostrar(campo) = error(campo) ∧ (visitado(campo) ∨ intentó enviar)',d:'Evita avisar antes de tiempo.'},
{n:'Envío seguro',f:'misma clave de idempotencia ⟹ un solo efecto',d:'El servidor recuerda la clave y responde lo mismo a las repeticiones.'}],
ejemplo:{t:'Un envío con la red cortada',p:[
'Sigue el formulario de inscripción. La clave `k1` se genera una vez, al empezar el pago.'],
traza:{cab:['Suceso','Fase','Qué ve la persona','Petición'],filas:[['Pulsa enviar sin correo','editando','«Escribe tu correo» y el foco en el campo',''],['Lo corrige y envía','enviando','Botón ocupado, «Enviando…»','k1'],['Pulsa otra vez','enviando','Nada cambia',''],['Se corta la red','fallo','«No hemos recibido respuesta» y un botón para reintentar',''],['Reintenta','enviando','«Enviando…»','k1 de nuevo'],['El servidor responde','terminado','«Inscripción confirmada»','']]},
fin:['Al cortarse la red no se sabe si el cobro se hizo. Por eso el mensaje no dice «el pago ha fallado». La segunda petición lleva la misma clave: si la primera llegó, el servidor devuelve su resultado sin cobrar otra vez.','Deshabilitar el botón evita el doble clic. No evita una repetición por red ni dos pestañas abiertas. Hacen falta las dos medidas.']},
codigo:[{t:'La máquina del formulario',p:['Las transiciones se guardan en un diccionario. Lo que no aparece se ignora.'],
src:String.raw`TRANSICIONES = {
    ("editando", "enviar"): "enviando",
    ("enviando", "aceptado"): "terminado",
    ("enviando", "rechazado"): "editando",
    ("enviando", "red"): "fallo",
    ("fallo", "enviar"): "enviando",
}

fase, peticiones = "editando", 0
for suceso in ["enviar", "enviar", "enviar", "red", "enviar", "aceptado", "enviar"]:
    nueva = TRANSICIONES.get((fase, suceso))
    if nueva is None:
        print(f"{fase:<10} {suceso:<9} se ignora")
        continue
    if nueva == "enviando":
        peticiones += 1
    print(f"{fase:<10} {suceso:<9} -> {nueva}")
    fase = nueva
print("Peticiones enviadas:", peticiones)`,
observa:['La persona pulsa enviar cinco veces y salen dos peticiones: la primera y el reintento tras el fallo.']},
{t:'Fotos y funciones',p:['La cola de actualizaciones admite valores fijos y funciones, como en React.'],
src:String.raw`def aplicar(estado, cola):
    for x in cola:
        estado = x(estado) if callable(x) else x
    return estado

cuenta = 0
mas_uno = lambda c: c + 1
print(aplicar(cuenta, [cuenta + 1, cuenta + 1, cuenta + 1]))
print(aplicar(cuenta, [mas_uno, mas_uno, mas_uno]))
print(aplicar(cuenta, [cuenta + 5, mas_uno]))
print(aplicar(cuenta, [mas_uno, 42]))`,
observa:['En la última, el valor fijo descarta lo que hubiera antes en la cola.']}],
ejercicios:[
{p:'`cuenta` vale 2 y se ejecuta `setCuenta(cuenta + 3); setCuenta(c => c * 2); setCuenta(c => c + 1)`. ¿Qué valor queda?',r:11,pista:'La primera pide un valor fijo. Las otras dos reciben el resultado anterior.',sol:'5, después 10 y después 11.',py:'s=2\nq=[2+3,lambda c:c*2,lambda c:c+1]\nfor x in q: s=x(s) if callable(x) else x\nprint(s)'},
{p:'Un formulario se describe con 4 booleanos: `cargando`, `error`, `enviado` y `tocado`. ¿Cuántas combinaciones puede representar?',r:16,u:'combinaciones',pista:'Cada booleano duplica.',sol:'2^{4} = 16. La máquina de esta ficha tiene 4 fases. Las que sobran son pantallas que nadie ha pensado.',py:'print(2**4)'},
{p:'Alguien escribe un correo de 18 caracteres. Se valida en el servidor en cada tecla y la primera comprobación se hace desde el sexto carácter. ¿Cuántas peticiones se ahorran si se valida una sola vez al salir del campo?',r:12,u:'peticiones',pista:'Cuenta las teclas de la 6 a la 18.',sol:'De la 6 a la 18 hay 13 peticiones. Con una sola, se ahorran 12.',py:'print(len(range(6,19))-1)'}],
reto:{t:'Validar una inscripción',p:['Completa `validar(datos)`. `datos` tiene los textos `nombre`, `correo` y `edad`. Devuelve un diccionario de campo a mensaje, solo con los campos erróneos.',{lista:['`nombre`: vacío o solo espacios, `"obligatorio"`.','`correo`: sin una única `@`, o con algún lado vacío, `"no válido"`.','`edad`: si no son solo dígitos, `"debe ser un número"`; si es menor de 18, `"mínimo 18"`.']},'Ignora los espacios de los extremos en los tres.'],
plantilla:String.raw`def validar(datos):
    errores = {}
    # Comprueba cada campo por separado
    return errores`,
solucion:String.raw`def validar(datos):
    errores = {}
    if not datos["nombre"].strip():
        errores["nombre"] = "obligatorio"
    partes = datos["correo"].strip().split("@")
    if len(partes) != 2 or not partes[0] or not partes[1]:
        errores["correo"] = "no válido"
    edad = datos["edad"].strip()
    if not edad.isdigit():
        errores["edad"] = "debe ser un número"
    elif int(edad) < 18:
        errores["edad"] = "mínimo 18"
    return errores`,
casos:[['validar({"nombre": "Ana", "correo": "ana@x.es", "edad": " 18 "})','{}'],['validar({"nombre": "  ", "correo": "ana@x.es", "edad": "20"})','{"nombre": "obligatorio"}'],['validar({"nombre": "Ana", "correo": "a@b@c", "edad": "17"})','{"correo": "no válido", "edad": "mínimo 18"}'],['validar({"nombre": "Ana", "correo": "@x.es", "edad": "-5"})','{"correo": "no válido", "edad": "debe ser un número"}'],['validar({"nombre": "", "correo": "", "edad": ""})["edad"]','"debe ser un número"']],
comentario:'Devuelve todos los errores a la vez: obligar a corregirlos de uno en uno cansa. Con el correo basta una comprobación ligera, porque la única forma de saber si existe es enviar un mensaje.'},
practica:['Simula una red lenta desde las herramientas del navegador, en la pestaña de red. Pulsa dos veces, corta la conexión a mitad y vuelve atrás. Son cinco minutos y ahí aparecen los fallos reales.','El estado no siempre va en el componente. El filtro de un listado puede ir en la dirección de la página, para que se pueda compartir y funcione el botón atrás. Los datos del servidor conviene dejarlos en una biblioteca que gestione su caché y su actualización.','Para formularios grandes hay bibliotecas que guardan valores, campos visitados y errores. Entender las fases ayuda a usarlas bien: la biblioteca no decide qué pasa si se corta la red.'],
errores:[
['Confiar en deshabilitar el botón','Evita el doble clic, no la repetición por red. El servidor debe reconocer un envío repetido.'],
['Vaciar el formulario cuando algo falla','La persona pierde lo escrito y muchas veces abandona.'],
['Usar el estado justo después de cambiarlo','`setNombre("Ana"); console.log(nombre)` muestra el valor anterior. El nuevo existe en la siguiente ejecución.'],
['Mostrar «Error» sin más','Di qué campo es, qué ocurre y qué puede hacer. Si es un fallo tuyo, ofrece reintentar.']],
test:[
['¿Qué aporta una sola variable `fase` frente a varios booleanos?',['Impide combinaciones contradictorias','Evita que el componente se vuelva a dibujar','Guarda el valor al recargar la página'],0,'Solo puede tener un valor de una lista cerrada.'],
['`n` vale 0 y se llama dos veces a `setN(n + 1)` en el mismo clic. ¿Cuánto vale después?',['2','1','0'],1,'Las dos leen la misma foto y piden el valor 1.'],
['Falla la red durante un pago. ¿Qué se sabe?',['Que no se ha cobrado','Que se ha cobrado una vez','Nada seguro sobre el cobro'],2,'La petición pudo llegar y perderse solo la respuesta.'],
['¿Cuándo conviene mostrar por primera vez el error de un campo?',['Al salir del campo o al enviar','Con la primera tecla que se pulsa','Al cargar la página'],0,'Avisar antes señala como error algo que está a medias.'],
['¿Quién protege los datos guardados?',['La validación del navegador','La validación del servidor','El atributo `required` del campo'],1,'Una petición puede llegar sin pasar por tu página.']],
fuentes:[['React · State as a Snapshot (inglés)','https://react.dev/learn/state-as-a-snapshot'],['React · Reacting to Input with State (inglés)','https://react.dev/learn/reacting-to-input-with-state'],['React · Choosing the State Structure (inglés)','https://react.dev/learn/choosing-the-state-structure']]
})
ampliar('16.08',{
minutos:65,
clave:'Una API REST expone recursos con direcciones estables y los maneja con los métodos de HTTP, que ya tienen un significado acordado. Si lo respetas, quien la usa puede reintentar, guardar en caché y entender un error sin leer tu código.',
objetivos:['Diseñar direcciones de recursos y elegir el método adecuado.','Responder con el código de estado que describe lo ocurrido.','Explicar qué métodos se pueden repetir sin riesgo y proteger los que no.','Paginar y ampliar una API sin romper a quien ya la usa.'],
requiere:['08.08','15.05'],
abre:['16.09','18.01'],
desarrollo:[
{t:'Un contrato con desconocidos',p:[
'Publicas `/obtenerCarreras`, `/borrarCarrera?id=5` y `/nuevaInscripcion2`. Quien quiera usarlo tiene que aprender cada nombre. Un programa que recorre enlaces visita `/borrarCarrera?id=5` y borra la carrera, porque visitar una dirección debería ser inofensivo.',
'HTTP ya define un vocabulario para leer, crear, modificar y borrar. El estilo **REST** consiste en usarlo sobre **recursos**: cosas con una dirección propia. Roy Fielding lo describió en su tesis en el año 2000. Muchas API que se llaman REST siguen solo una parte de sus ideas, y para empezar esa parte es la útil.']},
{t:'Direcciones para cosas, métodos para acciones',p:[
{tabla:{cab:['Petición','Hace'],filas:[['`GET /carreras`','Lista'],['`GET /carreras/12`','Una carrera'],['`POST /carreras`','Crea una. El servidor elige la dirección'],['`PUT /carreras/12`','Sustituye la carrera completa'],['`PATCH /carreras/12`','Cambia algunos campos'],['`DELETE /carreras/12`','La borra'],['`GET /carreras/12/inscripciones`','Las inscripciones de esa carrera']]}},
'Los nombres van en plural y sin verbos. Lo que filtra u ordena va en los parámetros: `/carreras?provincia=huesca&orden=fecha`. Cuando una acción no encaja, conviértela en recurso. En lugar de `/cancelarInscripcion`, crea `POST /inscripciones/8/cancelacion`.']},
{t:'Repetir sin miedo',p:[
'Un método es **seguro** si no pide cambios: `GET`. Es **idempotente** si repetirlo deja el servidor igual que hacerlo una vez: `GET`, `PUT` y `DELETE`. Borrar dos veces la carrera 12 la deja borrada, aunque la segunda respuesta sea un 404.',
'`POST` no lo es. Dos `POST /inscripciones` crean dos inscripciones. Como la red puede perder la respuesta y el cliente reintentar, hay que protegerlo: el cliente envía una cabecera `Idempotency-Key` con un valor único y el servidor guarda el resultado asociado. Si llega la misma clave, devuelve lo mismo sin repetir la operación.',
'`PATCH` depende de su contenido. «Pon el precio a 20» se puede repetir. «Suma 5 al precio», no.',
{figura:'<svg viewBox="0 0 560 270" role="img" aria-label="El cliente envía la clave k1, se pierde la respuesta, la repite y el servidor devuelve la misma inscripción"><rect x="60" y="8" width="100" height="32" rx="7" fill="#b4edcf"/><text x="110" y="29" text-anchor="middle" fill="#10312b">Cliente</text><rect x="400" y="8" width="100" height="32" rx="7" fill="#b4edcf"/><text x="450" y="29" text-anchor="middle" fill="#10312b">Servidor</text><path d="M110 42L110 262" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M450 42L450 262" stroke="#8fa8a0" stroke-width="2" fill="none"/><path d="M110 72L441 72" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M450 72L439 77L439 67Z" fill="#0e6e62"/><text x="280" y="63" text-anchor="middle" fill="#10312b">POST, clave k1</text><text x="462" y="92" fill="#0e6e62">crea la 8</text><path d="M450 122L290 122" stroke="#aa491d" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/><path d="M272 114L288 130" stroke="#aa491d" stroke-width="3" fill="none"/><path d="M288 114L272 130" stroke="#aa491d" stroke-width="3" fill="none"/><text x="368" y="113" text-anchor="middle" fill="#10312b">201, inscripción 8</text><text x="262" y="127" text-anchor="end" fill="#aa491d">se pierde</text><path d="M110 182L441 182" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M450 182L439 187L439 177Z" fill="#0e6e62"/><text x="280" y="173" text-anchor="middle" fill="#10312b">POST, clave k1 otra vez</text><text x="462" y="202" fill="#0e6e62">ya la tiene</text><path d="M450 237L119 237" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M110 237L121 232L121 242Z" fill="#0e6e62"/><text x="280" y="228" text-anchor="middle" fill="#10312b">201, inscripción 8</text></svg>',pie:'La inscripción se crea una sola vez, aunque la petición llegue dos.'}]},
{t:'El código de estado informa',p:[
{lista:['**2xx, bien.** 200 con datos, 201 si se ha creado algo, 204 sin contenido.','**4xx, la petición no vale.** 400 mal escrita, 401 falta identificarse, 403 identificado pero sin permiso, 404 no existe, 409 choca con el estado actual, 422 datos que incumplen una regla, 429 demasiadas peticiones.','**5xx, fallo del servidor.** 500 inesperado, 503 no disponible por ahora.']},
'La diferencia entre 4xx y 5xx decide si tiene sentido reintentar. Repetir un 422 dará otro 422. Un 503 puede arreglarse solo.',
'Acompaña el error con un cuerpo que un programa pueda leer. La RFC 9457 propone un formato con `type`, `title`, `status` y `detail`, al que puedes añadir la lista de campos erróneos.']},
{t:'Páginas y cambios',p:[
'Nunca devuelvas una colección entera sin límite. Con `?limite=50&despues=c8f1`, un **cursor** señala el último elemento visto. Es más estable que el número de página: si entra una carrera nueva mientras alguien navega, con páginas numeradas verá una repetida.',
'Añadir un campo a la respuesta suele ser compatible. Quitarlo, cambiar su tipo o hacer obligatorio un parámetro rompe a quien ya la usa. Para esos cambios se publica una versión nueva, por ejemplo `/v2/`, y se mantiene la anterior durante un plazo anunciado. Describir la API con **OpenAPI** permite generar documentación, clientes y pruebas a partir del mismo archivo.']}
],
formal:[
{n:'Seguro',f:'estado(tras la petición) = estado(antes)',d:'`GET` y `HEAD`. El servidor puede anotar la visita, pero el cliente no pide ningún cambio.'},
{n:'Idempotente',f:'f(f(s)) = f(s)',d:'Se refiere al estado del servidor, no a que las respuestas sean iguales.'},
{n:'Relación entre las dos',f:'seguro ⟹ idempotente',d:'Lo contrario es falso: `DELETE` es idempotente y no es seguro.'},
{n:'Petición condicional',f:'If-Match: "v7" ⟹ se aplica solo si la versión actual es v7; si no, 412',d:'Evita pisar los cambios de otra persona. Es el bloqueo optimista de [[15.07]].'},
{n:'Peticiones para recorrer n elementos',f:'⌈n / límite⌉',d:'Con un límite mayor hay menos viajes y respuestas más pesadas.'}],
ejemplo:{t:'Diseñar las inscripciones',p:[
'Un corredor identificado se apunta a una carrera, consulta su inscripción y la cancela. Decide la petición y el código de cada situación.'],
traza:{cab:['Situación','Petición','Respuesta'],filas:[['Se apunta','`POST /carreras/12/inscripciones`','201 y `Location: /inscripciones/870`'],['Se pierde la respuesta y repite con la misma clave','El mismo `POST`','201 con la inscripción 870, sin crear otra'],['Intenta apuntarse de nuevo con otra clave','`POST` a la misma carrera','409, ya está inscrito'],['La carrera no existe','`POST /carreras/99/inscripciones`','404'],['Falta la talla de camiseta','`POST` a la carrera 12','422 con el campo `talla`'],['Mira la inscripción de otra persona','`GET /inscripciones/871`','404, para no confirmar que existe'],['Cancela','`POST /inscripciones/870/cancelacion`','201. La inscripción pasa a «cancelada»']]},
fin:['La cancelación no usa `DELETE` porque hay que conservar el histórico y calcular una devolución. Es un hecho nuevo con su fecha y su motivo.','En el sexto caso, un 403 también sería correcto, pero revelaría que la inscripción 871 existe.']},
codigo:[{t:'Un servidor con claves de idempotencia',p:['La función `post` guarda la respuesta de cada clave. La red pierde la primera respuesta y el cliente repite.'],
src:String.raw`inscripciones = {}
respuestas = {}

def post(corredor, carrera, clave):
    if clave in respuestas:
        return respuestas[clave]
    if (corredor, carrera) in inscripciones.values():
        r = (409, "ya inscrito")
    else:
        nuevo = 870 + len(inscripciones)
        inscripciones[nuevo] = (corredor, carrera)
        r = (201, f"/inscripciones/{nuevo}")
    respuestas[clave] = r
    return r

def borrar(id):
    if id not in inscripciones:
        return 404
    del inscripciones[id]
    return 204

print("envío      ", post("ana", 12, "k1"), "(se pierde)")
print("reintento  ", post("ana", 12, "k1"))
print("otra clave ", post("ana", 12, "k2"))
print("guardadas  ", len(inscripciones))
print("DELETE     ", borrar(870), "y de nuevo", borrar(870), "quedan", len(inscripciones))`,
observa:['El segundo `DELETE` responde otra cosa, pero el servidor queda igual. Eso es lo que significa idempotente.','Con varias peticiones a la vez, comprobar la clave y guardarla debe ocurrir en una transacción con una restricción única.']}],
ejercicios:[
{p:'Una colección tiene 1.230 elementos y el límite por petición es de 50. ¿Cuántas peticiones hacen falta para recorrerla?',r:25,u:'peticiones',pista:'La última página puede ir incompleta.',sol:'1.230 / 50 = 24,6, así que 25. La última trae 30.',py:'print(-(-1230//50))'},
{p:'Un cliente pide editar un recurso ajeno. Está bien identificado, pero no tiene permiso, y no te importa revelar que existe. ¿Qué código devuelves?',r:403,pista:'401 significa que falta identificarse.',sol:'403. Con 401 el cliente intentaría identificarse otra vez, sin conseguir nada.',py:'print(403)'},
{p:'Partiendo de precio 10, llegan estas peticiones y todas se envían dos veces seguidas: `PUT precio=12`, `PATCH sumar 3`, `PATCH precio=30`, `PATCH sumar 1`. ¿Qué precio queda?',r:32,pista:'Repetir una asignación no cambia nada. Repetir una suma, sí.',sol:'12, 12, 15, 18, 30, 30, 31, 32. Si nada se repitiera quedarían 31.',py:'p=10\nfor f in [lambda p:12,lambda p:p+3,lambda p:30,lambda p:p+1]:\n    p=f(f(p))\nprint(p)'}],
reto:{t:'Paginar con cursor',p:['Completa `pagina(ids, limite, despues)`. `ids` es una lista ordenada de identificadores. Devuelve una tupla con los siguientes `limite` identificadores mayores que `despues` y el cursor para continuar.','Si `despues` es `None`, empieza por el principio. El cursor es el último identificador devuelto, o `None` si no quedan más elementos después.'],
plantilla:String.raw`def pagina(ids, limite, despues):
    # No uses posiciones: la lista puede cambiar entre dos peticiones
    return ids[:limite], None`,
solucion:String.raw`def pagina(ids, limite, despues):
    quedan = [i for i in ids if despues is None or i > despues]
    trozo = quedan[:limite]
    cursor = trozo[-1] if len(quedan) > limite else None
    return trozo, cursor`,
casos:[['pagina([1, 2, 3, 4, 5], 2, None)','([1, 2], 2)'],['pagina([1, 2, 3, 4, 5], 2, 2)','([3, 4], 4)'],['pagina([1, 2, 3, 4, 5], 2, 4)','([5], None)'],['pagina([1, 2, 3, 4], 2, 2)','([3, 4], None)'],['pagina([], 10, None)','([], None)'],['pagina([1, 3, 4, 5], 2, 2)','([3, 4], 4)']],
comentario:'En el último caso el elemento 2 ya no existe, y aun así la página siguiente es correcta. En una base de datos se escribe `WHERE id > 2 ORDER BY id LIMIT 3`: se pide uno de más para saber si hay otra página.'},
practica:['Prueba tu propia API antes de publicarla escribiendo el cliente. Si para pintar una pantalla necesitas ocho peticiones, falta una vista que las reúna.','Escribe los errores pensando en quien los leerá de madrugada: qué campo, qué valor se esperaba y un identificador de la petición para encontrarla en los registros. No incluyas consultas SQL ni trazas internas.','REST no es la única opción. GraphQL deja que el cliente elija los campos y gRPC encaja entre servicios internos. Para una API pública, HTTP con JSON sigue siendo lo que casi cualquiera sabe usar.'],
errores:[
['Responder 200 con un error dentro','Los programas intermedios, las cachés y las alarmas creen que todo va bien. Usa el código que corresponde.'],
['Modificar datos con GET','Un navegador, un buscador o una caché pueden repetir esa petición cuando quieran.'],
['Reintentar un POST sin protección','Puede crear dos pagos. Usa una clave de idempotencia.'],
['Copiar las tablas tal cual','Quedas atado a la estructura interna y puedes publicar columnas privadas. Decide campo a campo qué expones.']],
test:[
['¿Qué método es idempotente pero no seguro?',['`GET`','`DELETE`','`POST`'],1,'Cambia el servidor, pero repetirlo no añade más cambios.'],
['Se ha creado un recurso. ¿Qué respuesta encaja?',['201 con su dirección','204 sin contenido','302 hacia la lista de recursos'],0,'La cabecera `Location` indica dónde está.'],
['El JSON es correcto, pero la fecha de fin es anterior a la de inicio. ¿Qué código usas?',['500','422','401'],1,'El servidor ha entendido la petición y los datos incumplen una regla. Algunas API usan 400 para esto.'],
['¿Qué cambio puede romper a los clientes actuales?',['Añadir un campo a la respuesta','Cambiar un campo de número a texto','Añadir un parámetro opcional'],1,'Quien hacía cuentas con él dejará de funcionar.'],
['¿Qué ventaja tiene el cursor frente al número de página?',['Que no repite ni salta elementos si entran otros','Que permite ir directo a la página 37','Que funciona sin ordenar los elementos'],0,'Se continúa a partir de un elemento, no de una posición.']],
fuentes:[['IETF · RFC 9110, HTTP Semantics (inglés)','https://www.rfc-editor.org/rfc/rfc9110.html'],['IETF · RFC 9205, Building Protocols with HTTP (inglés)','https://datatracker.ietf.org/doc/html/rfc9205'],['Transferencia de estado representacional · Wikipedia','https://es.wikipedia.org/wiki/Transferencia_de_Estado_Representacional']]
})
ampliar('16.09',{
minutos:70,
clave:'El servidor es el único sitio donde las reglas se cumplen de verdad. Recibe una petición en la que no confía, comprueba quién es y qué puede hacer, aplica las reglas en una transacción y responde. Cada paso tiene su lugar en el código.',
objetivos:['Ordenar los pasos de una petición y separar transporte, reglas y datos.','Mantener la sesión con cookies seguras y comprobar permisos en cada acción.','Cambiar la estructura de la base de datos sin parar el servicio.','Detectar el problema de las N + 1 consultas y otros costes ocultos.'],
requiere:['16.08','15.07'],
abre:['17.06','17.08','18.01','19.08'],
desarrollo:[
{t:'El recorrido de una petición',p:[
'Llega `POST /carreras/12/inscripciones`. Antes de guardar nada, el servidor contesta en orden a varias preguntas:',
{pasos:[['Ruta','¿Qué código atiende esta dirección y este método?'],['Identidad','¿Quién lo pide? Si no se sabe, 401.'],['Forma','¿Los datos tienen los campos y tipos esperados? Si no, 422.'],['Permiso','¿Puede hacer esto sobre este recurso? Si no, 403 o 404.'],['Reglas','¿Está abierto el plazo? ¿Quedan plazas?'],['Persistencia','Guardar en una transacción.'],['Respuesta','Elegir el código y los campos que se enseñan.']]},
'El orden ahorra trabajo y evita filtraciones. Si compruebas las plazas antes que el permiso, el mensaje de error puede contar algo a quien no debía saberlo.']},
{t:'Tres capas',p:[
'Si metes todo en una función, no puedes probar las reglas sin arrancar un servidor. Una separación sencilla:',
{lista:['**Transporte.** Traduce HTTP a llamadas y resultados a códigos. No contiene reglas.','**Aplicación.** Funciones como `inscribir(corredor, carrera)`. No saben si las llama una web, una tarea nocturna o una prueba.','**Datos.** Consultas y transacciones.']},
'No es obligatorio crear una clase por capa. Basta con que las reglas no dependan de la petición. En [[17.06]] se desarrolla esta idea.']},
{t:'Identidad y sesión',p:[
'HTTP no recuerda nada entre peticiones. Tras comprobar la contraseña, el servidor crea un identificador aleatorio largo, guarda la sesión y lo envía en una cookie. El navegador la adjunta en cada petición.',
{codigo:String.raw`Set-Cookie: sesion=9f2c…; HttpOnly; Secure; SameSite=Lax; Path=/`},
'`HttpOnly` impide que JavaScript la lea, `Secure` la limita a HTTPS y `SameSite` evita que se envíe en la mayoría de las peticiones que nacen en otra web, el ataque **CSRF**. Al iniciar sesión se cambia el identificador y al salir se borra en el servidor.',
'Las contraseñas nunca se guardan. Se guarda el resultado de una función lenta con sal, como Argon2id. Y el permiso se comprueba **en cada acción**: que la pantalla no muestre el botón de borrar no impide enviar la petición.']},
{t:'Migraciones: cambiar la base en marcha',p:[
'La estructura de la base cambia con el código. Cada cambio se escribe en un archivo numerado, una **migración**, que se guarda en Git y se aplica en el mismo orden en todos los entornos. Una tabla anota las que ya se han ejecutado.',
'Durante un despliegue conviven la versión antigua y la nueva del programa. Si renombras una columna de golpe, la antigua falla. Se hace en pasos compatibles: añadir la columna nueva, escribir en las dos, copiar los datos viejos, leer de la nueva y, en un despliegue posterior, eliminar la antigua. Se conoce como **ampliar y contraer**.']},
{t:'Configuración y consultas',p:[
'La dirección de la base de datos, las claves y los límites cambian entre tu ordenador y producción. Van en variables de entorno, no en el código. Una prueba rápida: ¿podrías publicar el repositorio sin revelar ningún secreto?',
'Un fallo de rendimiento muy común es el de las **N + 1 consultas**. Pides 50 carreras y después, dentro del bucle, el club de cada una: 51 viajes a la base. Con 2 milisegundos por viaje, son más de 100 solo en esperas. Se resuelve con un `JOIN` o con una segunda consulta que pida todos los clubes a la vez.']}
],
formal:[
{n:'Autenticación y autorización',f:'quién(petición) → usuario;  puede(usuario, acción, recurso) → sí o no',d:'Son dos preguntas distintas. La segunda depende del recurso concreto.'},
{n:'Coste de N + 1',f:'(1 + n) · latencia   frente a   2 · latencia',d:'n es el número de elementos de la lista.'},
{n:'Versión de la base',f:'estructura_{k} = m_{k}(… m_{2}(m_{1}(vacía)))',d:'Cada entorno aplica las migraciones que le faltan, en orden.'},
{n:'Compatibilidad en un despliegue',f:'la estructura nueva sirve al código anterior y al nuevo',d:'Permite volver atrás si algo falla.'},
{n:'Capacidad aproximada',f:'peticiones/s ≈ trabajadores / segundos por petición',d:'10 trabajadores con peticiones de 50 ms atienden unas 200 por segundo.'}],
ejemplo:{t:'La última plaza',p:[
'A la carrera 12 le queda una plaza y dos personas se apuntan a la vez. La primera versión del código cuenta las inscripciones y después inserta.'],
traza:{cab:['Instante','Ana','Luis','Inscripciones (máximo 100)'],filas:[['1','Cuenta: 99','','99'],['2','','Cuenta: 99','99'],['3','Inserta','','100'],['4','','Inserta','101']]},
fin:['Es la actualización perdida de [[15.07]] con otra forma. Una solución es llevar el número de plazas libres en la fila de la carrera y reservarla con una sola instrucción, en la misma transacción que inserta:',{codigo:String.raw`UPDATE carrera SET libres = libres - 1
WHERE id = 12 AND libres > 0;`},'Si afecta a una fila, hay plaza y se inserta la inscripción. Si afecta a cero, se responde 409. La base ordena las dos peticiones, aunque haya diez servidores.']},
codigo:[{t:'Una petición de principio a fin',p:['Cada paso puede cortar el recorrido con un código. Las reglas están en `inscribir`, que no sabe nada de HTTP.'],
src:String.raw`class Regla(Exception):
    pass

sesiones = {"s1": "ana", "s2": "luis"}
carreras = {12: {"abierta": True, "libres": 1}, 13: {"abierta": False, "libres": 9}}
inscritos = set()

def inscribir(usuario, id_carrera):
    c = carreras[id_carrera]
    if not c["abierta"]:
        raise Regla("plazo cerrado")
    if (usuario, id_carrera) in inscritos:
        raise Regla("ya inscrito")
    if c["libres"] == 0:
        raise Regla("completa")
    c["libres"] -= 1
    inscritos.add((usuario, id_carrera))

def atender(cookie, id_carrera, datos):
    usuario = sesiones.get(cookie)
    if usuario is None:
        return 401, "identifícate"
    if datos.get("talla") not in ("S", "M", "L"):
        return 422, "talla no válida"
    if id_carrera not in carreras:
        return 404, "no existe"
    try:
        inscribir(usuario, id_carrera)
    except Regla as e:
        return 409, str(e)
    return 201, "inscripción creada"

for p in [("x", 12, {"talla": "M"}), ("s1", 12, {}), ("s1", 12, {"talla": "M"}),
          ("s1", 12, {"talla": "M"}), ("s2", 12, {"talla": "L"}),
          ("s2", 13, {"talla": "L"}), ("s2", 99, {"talla": "L"})]:
    print(p[0], p[1], *atender(*p))`,
observa:['La función `inscribir` se puede probar sin red ni servidor. Mañana puede llamarla un programa que importe inscripciones desde un archivo.']}],
ejercicios:[
{p:'Un listado muestra 80 pedidos y consulta por separado el cliente de cada uno. Cada viaje a la base tarda 3 ms. ¿Cuántos milisegundos se pasan esperando?',r:243,u:'ms',pista:'Cuenta también la consulta de la lista.',sol:'(1 + 80) × 3 = 243 ms. Con dos consultas serían 6.',py:'print((1+80)*3)'},
{p:'Un servicio tiene 8 trabajadores y cada petición ocupa a uno durante 40 ms. ¿Cuántas peticiones por segundo puede atender como máximo?',r:200,u:'peticiones/s',pista:'¿Cuántas hace un trabajador en un segundo?',sol:'Cada uno hace 1.000 / 40 = 25 y entre los ocho, 200. Cerca de ese límite las esperas crecen mucho.',py:'print(8*1000/40)'},
{p:'Hay migraciones del 1 al 14. Un entorno tiene aplicadas hasta la 9, y otro, hasta la 12. ¿Cuántas ejecuciones de migraciones faltan entre los dos?',r:7,u:'ejecuciones',pista:'Cada entorno aplica solo las que le faltan.',sol:'(14 − 9) + (14 − 12) = 7.',py:'print((14-9)+(14-12))'}],
reto:{t:'Migraciones pendientes',p:['Completa `pendientes(archivos, aplicadas)`. Los archivos son textos como `"0003_talla.sql"` y `aplicadas`, el conjunto de números ya ejecutados. Devuelve los archivos que faltan, por orden de número.','Si falta por aplicar un número menor que alguno ya aplicado, el historial es incoherente: devuelve `None`.'],
plantilla:String.raw`def pendientes(archivos, aplicadas):
    # El número es la parte anterior al primer guion bajo
    return sorted(archivos)`,
solucion:String.raw`def pendientes(archivos, aplicadas):
    numero = lambda a: int(a.split("_")[0])
    faltan = sorted((a for a in archivos if numero(a) not in aplicadas), key=numero)
    if faltan and aplicadas and numero(faltan[0]) < max(aplicadas):
        return None
    return faltan`,
casos:[['pendientes(["0002_club.sql", "0001_inicio.sql"], set())','["0001_inicio.sql", "0002_club.sql"]'],['pendientes(["0001_a.sql", "0002_b.sql"], {1})','["0002_b.sql"]'],['pendientes(["0001_a.sql"], {1})','[]'],['pendientes(["0001_a.sql", "0002_b.sql", "0003_c.sql"], {1, 3})','None'],['pendientes(["10_j.sql", "9_i.sql"], {8})','["9_i.sql", "10_j.sql"]'],['pendientes([], {1})','[]']],
comentario:'El caso incoherente aparece cuando dos personas crean migraciones en ramas distintas y se aplica primero la de número mayor. El quinto caso muestra por qué se comparan números y no textos.'},
practica:['Deja que otro proceso haga lo lento. Enviar el correo de confirmación dentro de la petición añade segundos y otra forma de fallar. Se apunta en una cola y se responde ya. Lo verás en [[18.05]].','No devuelvas la fila completa de la base. Elige los campos. Así, una columna interna añadida mañana no aparece publicada sin que nadie lo decida.','Empieza con un solo programa y una base de datos. Aguanta mucho más de lo que se cree, y los servicios separados traen problemas que todavía no tienes.'],
errores:[
['Comprobar permisos solo en la interfaz','La petición se puede enviar a mano. Cada acción del servidor comprueba si ese usuario puede tocar ese recurso.'],
['Fiarse del identificador que envía el cliente','Si el cuerpo dice `usuario_id: 7`, ignóralo. La identidad sale de la sesión.'],
['Editar una migración ya aplicada','Los entornos que la ejecutaron no la repetirán y quedarán distintos. Crea una nueva.'],
['Guardar secretos en el repositorio','Permanecen en el historial aunque los borres. Hay que considerarlos filtrados y cambiarlos.']],
test:[
['¿Qué impide `HttpOnly` en una cookie?',['Que se envíe por HTTP sin cifrar','Que JavaScript la lea','Que se envíe a otros dominios'],1,'Limita el daño de un XSS. Para lo primero está `Secure`.'],
['¿Dónde se decide si un usuario puede borrar un recurso?',['En el servidor, en cada petición','En el navegador, ocultando el botón','En el inicio de sesión, una vez'],0,'El permiso depende del usuario, de la acción y del recurso concreto.'],
['Se listan 20 artículos y se hacen 21 consultas. ¿Cómo se llama?',['Interbloqueo','Problema N + 1','Condición de carrera'],1,'Una consulta para la lista y otra por cada elemento.'],
['Quieres renombrar una columna sin parar el servicio. ¿Qué haces?',['Renombrarla en un solo paso durante el despliegue','Añadir la nueva, escribir en las dos y retirar la antigua','Desplegar el código nuevo y renombrarla después'],1,'El código anterior sigue funcionando mientras dura el cambio.'],
['¿Por qué separar las reglas del transporte?',['Para probarlas y reutilizarlas sin HTTP','Para que cada petición tarde menos','Para no tener que validar los datos que llegan'],0,'La misma función sirve para la web, una tarea programada o una prueba.']],
fuentes:[['OWASP · Session Management (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html'],['OWASP · Cross-Site Request Forgery Prevention (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html'],['The Twelve-Factor App · Config (inglés)','https://12factor.net/config']]
})
ampliar('16.10',{
minutos:60,
clave:'Una aplicación móvil vive en un entorno hostil: el sistema puede cerrarla en cualquier momento, la red va y viene y la batería es de otra persona. Se diseña para guardar pronto, funcionar sin conexión y sincronizar después sin perder ni duplicar nada.',
objetivos:['Elegir entre web, web instalable, multiplataforma y nativa.','Decidir qué guardar según el ciclo de vida de la aplicación.','Diseñar una cola de cambios para trabajar sin conexión.','Aplicar una regla de resolución de conflictos y conocer sus límites.'],
requiere:['16.07','16.09'],
abre:['18.03','23.09','24.07'],
desarrollo:[
{t:'¿Hace falta una aplicación?',p:[
{tabla:{cab:['Opción','A favor','En contra'],filas:[['Web adaptable','Un solo código, sin tienda, enlaces','Acceso limitado a funciones del teléfono'],['Web instalable (PWA)','Icono propio, uso sin red, avisos','El soporte varía entre sistemas'],['Multiplataforma','Un código para Android e iOS','Otra capa que mantener. A veces hace falta código nativo'],['Nativa','Acceso completo, mejor integración','Dos equipos o dos códigos']]}},
'React Native y Flutter son las opciones multiplataforma más conocidas. En nativo se usa Kotlin en Android y Swift en iOS.',
'Empieza por la necesidad. Un listado de carreras funciona bien como web. Registrar una ruta por GPS con la pantalla apagada necesita permisos y ejecución en segundo plano que la web no da.']},
{t:'El sistema manda',p:[
'En un ordenador la persona cierra los programas. En un teléfono los cierra el sistema cuando necesita memoria, sin preguntar y a veces sin avisar. Tu aplicación pasa de **activa** a **en segundo plano** y puede desaparecer desde ahí.',
{lista:['Lo que la persona ha escrito se guarda en cuanto se puede, no al pulsar «Guardar» diez minutos después.','Al volver, la pantalla debe quedar como estaba, aunque el proceso sea nuevo.','En Android, girar el teléfono puede destruir y recrear la pantalla. Es una buena forma de probar lo anterior.','En segundo plano no puedes seguir trabajando sin límite. Hay que pedir al sistema una tarea y él elige el momento.']}]},
{t:'Primero en local',p:[
'En un trail de montaña no hay cobertura. Si cada toque necesita al servidor, la aplicación no sirve justo donde hace falta. En un diseño **sin conexión primero**, la pantalla lee siempre de una base local, normalmente SQLite. La red solo la mantiene al día.',
'Cada cambio se aplica en local y se añade a una **cola** en el propio dispositivo. Cuando vuelve la conexión, se envían en orden. Si se corta a mitad, se repite. Por eso cada operación lleva un identificador creado en el teléfono: el servidor reconoce las repetidas, como en [[16.08]].']},
{t:'Dos personas cambian lo mismo',p:[
'Marcas un avituallamiento como cerrado en tu teléfono y otra persona cambia su horario en el suyo. Al sincronizar hay un **conflicto**. Las reglas más usadas:',
{lista:['**Gana el último.** Sencilla. Pierde uno de los dos cambios en silencio, y depende de unos relojes que pueden ir mal.','**Fusionar por campos.** Si uno cambió el estado y otro el horario, se conservan los dos.','**Preguntar.** Se enseñan las dos versiones. Adecuado para textos importantes, molesto para todo lo demás.']},
'La regla depende del dato. Para la posición de un corredor vale la última. Para el stock de una tienda no: hay que sincronizar operaciones, como «vende 2», y no el resultado, «quedan 8».',
{figura:'<svg viewBox="0 0 560 250" role="img" aria-label="Fusión de tres versiones: se conserva el cambio de estado de una persona y el cambio de horario de la otra"><rect x="10" y="87" width="170" height="76" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="95" y="108" text-anchor="middle" fill="#49645f">Partida</text><text x="95" y="130" text-anchor="middle" fill="#10312b">abierto</text><text x="95" y="151" text-anchor="middle" fill="#10312b">de 10 a 14</text><rect x="195" y="12" width="170" height="76" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="280" y="33" text-anchor="middle" fill="#49645f">Tu teléfono</text><text x="280" y="55" text-anchor="middle" fill="#aa491d">cerrado</text><text x="280" y="76" text-anchor="middle" fill="#10312b">de 10 a 14</text><rect x="195" y="162" width="170" height="76" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="280" y="183" text-anchor="middle" fill="#49645f">Otra persona</text><text x="280" y="205" text-anchor="middle" fill="#10312b">abierto</text><text x="280" y="226" text-anchor="middle" fill="#aa491d">de 10 a 15</text><rect x="380" y="87" width="170" height="76" rx="7" fill="#b4edcf"/><text x="465" y="108" text-anchor="middle" fill="#49645f">Resultado</text><text x="465" y="130" text-anchor="middle" fill="#aa491d">cerrado</text><text x="465" y="151" text-anchor="middle" fill="#aa491d">de 10 a 15</text><path d="M120 87L184.8 58.6" stroke="#8fa8a0" stroke-width="2.5" fill="none"/><path d="M193 55L184.9 64L180.9 54.8Z" fill="#8fa8a0"/><path d="M120 163L184.8 191.4" stroke="#8fa8a0" stroke-width="2.5" fill="none"/><path d="M193 195L180.9 195.2L184.9 186Z" fill="#8fa8a0"/><path d="M367 55L431.7 81.6" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M440 85L427.9 85.4L431.7 76.2Z" fill="#0e6e62"/><path d="M367 195L431.7 168.4" stroke="#0e6e62" stroke-width="2.5" fill="none"/><path d="M440 165L431.7 173.8L427.9 164.6Z" fill="#0e6e62"/></svg>',pie:'Fusión por campos. En naranja, lo que cambió respecto a la partida.'}]},
{t:'Permisos, batería y versiones',p:[
'Pide cada permiso cuando haga falta y explica para qué. Si se deniega, la aplicación debe seguir sirviendo para lo demás. Pide la ubicación aproximada si te basta.',
'La radio y el GPS consumen mucha batería. Es mejor enviar un grupo de datos cada varios minutos que un dato por segundo.',
'Una web se actualiza al recargar. Una aplicación instalada puede tener dos años. El servidor tiene que atender a versiones antiguas durante mucho tiempo, y conviene poder avisar de que una ya no es compatible. Todo lo que está dentro de la aplicación se puede extraer, así que no guardes en ella claves secretas.']}
],
formal:[
{n:'Fuente que ve la pantalla',f:'interfaz = f(base local)',d:'La red actualiza la base local, nunca la pantalla directamente.'},
{n:'Estado con cambios pendientes',f:'vista = aplicar(cola, último estado del servidor)',d:'Se muestran los cambios propios antes de que el servidor los confirme.'},
{n:'Gana el último',f:'fusión(a, b) = el de mayor instante',d:'Los empates necesitan un criterio fijo, como el identificador del dispositivo, para que todos lleguen al mismo resultado.'},
{n:'Fusión de tres versiones',f:'campo = a si b = base;  b si a = base;  conflicto si los tres difieren',d:'Hay que recordar la versión de partida. Es la idea que usa Git al mezclar.'},
{n:'Consumo de radio',f:'coste ≈ envíos · coste de activar + bytes · coste por byte',d:'Agrupar envíos reduce el primer término, que suele dominar con datos pequeños.'}],
ejemplo:{t:'Controles de paso sin cobertura',p:[
'Un voluntario registra dorsales en un collado. La aplicación los guarda y sincroniza cuando puede.'],
traza:{cab:['Hora','Suceso','Cola local','Servidor'],filas:[['10:02','Registra el 31, sin red','[a1]','vacío'],['10:05','Registra el 8','[a1, a2]','vacío'],['10:06','El sistema cierra la aplicación','[a1, a2] en disco','vacío'],['10:20','Se abre y hay algo de señal. Envía a1 y se pierde la respuesta','[a1, a2]','{a1}'],['10:24','Vuelve a enviar a1. El servidor lo reconoce','[a2]','{a1}'],['10:24','Envía a2','[ ]','{a1, a2}']]},
fin:['Cada elemento sale de la cola solo cuando el servidor confirma. Si se quitara al enviarlo, el registro de las 10:20 podría perderse en otro caso parecido.','La hora del paso se guarda en el teléfono junto al dorsal. La de llegada al servidor sería 22 minutos posterior.']},
codigo:[{t:'Fusionar por campos',p:['Se comparan las dos versiones con la de partida. Solo hay conflicto si los dos lados cambiaron el mismo campo de forma distinta.'],
src:String.raw`def fusionar(base, a, b):
    resultado, conflictos = {}, []
    for campo in base:
        if a[campo] == b[campo] or b[campo] == base[campo]:
            resultado[campo] = a[campo]
        elif a[campo] == base[campo]:
            resultado[campo] = b[campo]
        else:
            resultado[campo] = a[campo]
            conflictos.append(campo)
    return resultado, conflictos

base = {"lugar": "Collado", "abre": "09:00", "estado": "abierto"}
telefono = {"lugar": "Collado", "abre": "09:00", "estado": "cerrado"}
oficina = {"lugar": "Collado Alto", "abre": "09:30", "estado": "abierto"}
print(fusionar(base, telefono, oficina))

oficina["estado"] = "agua agotada"
print(fusionar(base, telefono, oficina))`,
observa:['En la primera mezcla se conservan los tres cambios. Con «gana el último» se habrían perdido uno o dos. En la segunda, el campo `estado` necesita una decisión.']}],
ejercicios:[
{p:'Activar la radio gasta 12 unidades y cada dato enviado, 0,5. Hay que enviar 60 datos. ¿Cuántas unidades se ahorran enviándolos en 3 grupos en lugar de uno a uno?',r:684,u:'unidades',pista:'La parte de los datos es igual en los dos casos.',sol:'Uno a uno: 60 × 12 + 30 = 750. En 3 grupos: 3 × 12 + 30 = 66. La diferencia es 684.',py:'print((60*12+60*.5)-(3*12+60*.5))'},
{p:'Quedan 10 camisetas. El teléfono A vende 2 y el B vende 3, los dos sin conexión. Si cada uno envía el resultado, 8 y 7, y gana el último, que es B, ¿cuántas camisetas de más cree tener el servidor?',r:2,u:'camisetas',pista:'Compara con lo que queda de verdad.',sol:'Quedan 10 − 5 = 5 y el servidor guarda 7. Enviando operaciones, «vende 2» y «vende 3», el resultado sería 5.',py:'print(7-(10-2-3))'},
{p:'El 4 % de los usuarios usa una versión con más de un año. Con 250.000 usuarios, ¿a cuántos afectas si retiras del servidor lo que necesita esa versión?',r:10000,u:'usuarios',pista:'Calcula el 4 %.',sol:'250.000 × 0,04 = 10.000. Es la razón de mantener la compatibilidad y de medir qué versiones están en uso.',py:'print(int(250000*0.04))'}],
reto:{t:'Sincronizar sin duplicar',p:['Completa `sincronizar(cola, servidor, recibidas)`. `cola` es una lista de operaciones `(id, dorsal)` en orden. `servidor` es un diccionario de id a dorsal. `recibidas` es cuántas operaciones consiguen enviarse antes de perder la red.','Añade al servidor las que falten, sin repetir las que ya tiene, y devuelve la cola que queda pendiente.'],
plantilla:String.raw`def sincronizar(cola, servidor, recibidas):
    # Lo confirmado sale de la cola, aunque ya estuviera en el servidor
    return cola`,
solucion:String.raw`def sincronizar(cola, servidor, recibidas):
    for id, dorsal in cola[:recibidas]:
        if id not in servidor:
            servidor[id] = dorsal
    return cola[recibidas:]`,
casos:[['(lambda s: (sincronizar([("a1", 31), ("a2", 8)], s, 2), s))({})','([], {"a1": 31, "a2": 8})'],['(lambda s: (sincronizar([("a1", 31), ("a2", 8)], s, 1), s))({})','([("a2", 8)], {"a1": 31})'],['(lambda s: (sincronizar([("a1", 31), ("a2", 8)], s, 2), s))({"a1": 31})','([], {"a1": 31, "a2": 8})'],['(lambda s: (sincronizar([("a1", 31)], s, 0), s))({})','([("a1", 31)], {})'],['(lambda s: (sincronizar([], s, 3), s))({"x": 1})','([], {"x": 1})'],['(lambda s: (sincronizar([("a1", 99)], s, 1), s))({"a1": 31})','([], {"a1": 31})']],
comentario:'En el último caso, la misma operación llega con otro dorsal y el servidor conserva la primera. Un identificador representa una operación que no cambia. Para corregir el dorsal se envía otra operación nueva.'},
practica:['Prueba con el modo avión, con la batería baja y con un teléfono barato de hace cuatro años. En tu teléfono nuevo con wifi no verás casi ninguno de los problemas de esta ficha.','Publicar en las tiendas tiene requisitos propios: política de privacidad, declaración de los datos que recoges, versión mínima del sistema y una revisión que puede tardar. Consulta las normas vigentes antes de fijar una fecha.','Las versiones se publican por porcentajes: primero al 1 % de los usuarios, y si no suben los cierres inesperados, al resto. En una aplicación instalada no puedes corregir un fallo en un minuto, como en una web.'],
errores:[
['Guardar solo al cerrar','El sistema puede terminar el proceso sin avisar. Guarda cada cambio cuando se produce.'],
['Tratar la falta de red como un error raro','Es una situación normal. La pantalla debe decir qué está pendiente de enviar y permitir seguir.'],
['Fiarse del reloj del teléfono para decidir quién gana','Puede ir mal o cambiarse a mano. Combínalo con versiones asignadas por el servidor.'],
['Esconder una clave secreta en la aplicación','Cualquiera puede descargarla y mirar dentro. Las claves se quedan en el servidor.']],
test:[
['¿De dónde debe leer la pantalla en un diseño sin conexión primero?',['Del servidor, si hay red','De la base local','De la cola de envío'],1,'Así responde igual con red y sin ella.'],
['¿Cuándo sale una operación de la cola?',['En cuanto se envía por la red','Cuando el servidor la confirma','Cuando se muestra en la pantalla'],1,'Si se pierde la respuesta, hay que poder repetir el envío.'],
['¿Qué problema tiene «gana el último» con un stock?',['Descarta ventas de otro dispositivo','Suma dos veces la misma venta','Bloquea el stock hasta que haya red'],0,'Se debe sincronizar la operación y no el resultado.'],
['Una fusión de tres versiones necesita conocer…',['la versión de partida','la hora de cada teléfono','el número de cambios de cada una'],0,'Sin ella no se sabe quién cambió cada campo.'],
['¿Por qué el servidor debe aceptar versiones antiguas de la aplicación?',['Porque mucha gente tarda en actualizar','Porque las tiendas no dejan retirar versiones','Porque la base local impide actualizar'],0,'A diferencia de una web, cada instalación puede tener una versión distinta.']],
fuentes:[['Android · Build an offline-first app (inglés)','https://developer.android.com/topic/architecture/data-layer/offline-first'],['Android · Guide to app architecture (inglés)','https://developer.android.com/topic/architecture'],['Android · Save UI states (inglés)','https://developer.android.com/topic/libraries/architecture/saving-states']]
})
