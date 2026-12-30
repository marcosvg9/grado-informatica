// salida es lo que imprime src con el motor de la página. comprobar.mjs lo ejecuta y lo compara.
const R=String.raw
dato('lecciones',[
{id:'valores',titulo:'Variables, tipos y comparaciones',fichas:['16.04','09.02'],
clave:'Declara con `const` y usa `let` solo si el valor cambia. Compara siempre con `===`, porque `==` convierte los tipos por su cuenta y da sorpresas.',
p:['En Python escribes `ritmo = 5` y ya existe la variable. En JavaScript hay que declararla. `const` impide asignarle otro valor y `let` lo permite. `var` es la forma antigua y ya no hace falta.',
'Los bloques van entre llaves y no por sangría. Aun así, sangra el código: quien lo lee lo agradece.',
{tabla:{cab:['Python','JavaScript'],filas:[['`True`, `False`, `None`','`true`, `false`, `null` y `undefined`'],['`and`, `or`, `not`','`&&`, `||`, `!`'],['`f"{km} km"`','`` `${km} km` `` con acentos graves'],['`7 // 2`','`Math.floor(7 / 2)`'],['`2 ** 3`','`2 ** 3`']]}},
'Solo hay un tipo de número corriente, con decimales. Por eso `7 / 2` da 3.5 y `4 / 2` da 2. `undefined` es lo que vale algo que nadie ha rellenado, y `null` lo escribes tú para decir que está vacío.'],
antes:'Antes de ejecutar, escribe qué dará cada una de las tres comparaciones.',
src:R`const km = 42
let minutos = 90
minutos = minutos + 15
console.log(${'`'}${'$'}{km} km en ${'$'}{minutos} minutos${'`'})

console.log('5' == 5)
console.log('5' === 5)
console.log('5' + 1, '5' - 1)

console.log(typeof km, typeof 'km', typeof undefined)`,
salida:"42 km en 105 minutos\ntrue\nfalse\n51 4\nnumber string undefined",
observa:['Con `+`, un texto y un número se pegan. Con `-`, el texto se convierte en número. Ninguno de los dos da un error, y ese es el peligro: el fallo aparece más tarde y en otro sitio.'],
retos:[
{t:'Velocidad media',p:['Escribe `velocidad(km, minutos)`, que devuelve los kilómetros por hora. Si los minutos no son mayores que 0, devuelve `null`.'],
pista:'Una hora tiene 60 minutos. Comprueba el caso raro primero y sal con return.',
plantilla:R`function velocidad(km, minutos) {
  // escribe aquí
}`,
solucion:R`function velocidad(km, minutos) {
  if (minutos <= 0) return null
  return km * 60 / minutos
}`,
casos:[['velocidad(45, 90)','30'],['velocidad(10, 60)','10'],['velocidad(10, 0)','null'],['velocidad(0, 30)','0']]},
{t:'Leer un formulario',p:['Lo que se escribe en un formulario llega como texto. Escribe `total(precio, unidades)`, que recibe dos textos y devuelve el importe como número. Si alguno no es un número, devuelve `null`.'],
pista:'Number("abc") da NaN, y NaN no es igual ni a sí mismo. Usa Number.isNaN. Un texto vacío se convierte en 0, así que compruébalo aparte.',
plantilla:R`function total(precio, unidades) {
  return precio + unidades
}`,
solucion:R`function total(precio, unidades) {
  if (precio.trim() === '' || unidades.trim() === '') return null
  const importe = Number(precio) * Number(unidades)
  return Number.isNaN(importe) ? null : importe
}`,
casos:[["total('2.5', '4')",'10'],["total('3', '0')",'0'],["total('dos', '4')",'null'],["total('', '4')",'null']]}],
errores:[['Comparar con ==','`0 == ""` es verdadero y `null == 0` es falso. Con `===` no hay que recordar ninguna de esas reglas.'],['Creer que const congela el contenido','`const lista = []` impide poner otra lista en esa variable, pero sí permite `lista.push(1)`.']]},

{id:'funciones',titulo:'Funciones y flechas',fichas:['10.07','09.06'],
clave:'Una función es un valor como otro cualquiera: se guarda, se pasa a otra función y se devuelve. Las flechas son la forma corta de escribirla.',
p:['`function doble(n) { return n * 2 }` y `const doble = n => n * 2` hacen lo mismo. Si detrás de la flecha no hay llaves, el valor se devuelve solo. Si las hay, tienes que escribir `return`.',
'Los parámetros pueden tener un valor por defecto, como en Python. Lo que cambia es que **JavaScript no protesta si faltan o sobran argumentos**: los que faltan valen `undefined`.',
'`...numeros` en los parámetros recoge todos los que lleguen en un array. Los mismos tres puntos al llamar hacen lo contrario y reparten el array.'],
antes:'¿Qué imprime la llamada a la que le falta un argumento?',
src:R`const doble = n => n * 2
const saludar = (nombre, hora = 'día') => 'Buen ' + hora + ', ' + nombre
const suma = (...numeros) => {
  let s = 0
  for (const n of numeros) s += n
  return s
}

console.log(doble(21))
console.log(saludar('Ada'))
console.log(saludar())
console.log(suma(1, 2, 3), Math.max(...[4, 9, 2]))`,
salida:"42\nBuen día, Ada\nBuen día, undefined\n6 9",
observa:['El saludo sin nombre no falla: dice «undefined». Si un dato es obligatorio, compruébalo tú.'],
retos:[
{t:'Aplicar dos veces',p:['Escribe `dosVeces(f)`, que recibe una función y devuelve otra que la aplica dos veces.'],
pista:'Tienes que devolver una función. Dentro, el resultado de f vuelve a entrar en f.',
plantilla:R`const dosVeces = f => f`,
solucion:R`const dosVeces = f => x => f(f(x))`,
casos:[['dosVeces(n => n + 3)(10)','16'],['dosVeces(n => n * n)(3)','81'],["dosVeces(t => t + '!')('eh')","'eh!!'"]]},
{t:'Media con cualquier cantidad',p:['Escribe `media(...notas)`. Sin notas devuelve 0.'],
pista:'notas es un array. Su tamaño está en notas.length.',
plantilla:R`function media(...notas) {
  return notas
}`,
solucion:R`function media(...notas) {
  if (notas.length === 0) return 0
  let suma = 0
  for (const n of notas) suma += n
  return suma / notas.length
}`,
casos:[['media(5, 7)','6'],['media(4)','4'],['media()','0'],['media(...[1, 2, 3, 6])','3']]}],
errores:[['Poner llaves y olvidar return','`n => { n * 2 }` devuelve undefined. Quita las llaves o añade return.'],['Llamar en vez de pasar','`boton.onclick = guardar()` ejecuta la función ya. Para que se ejecute al pulsar, escribe `boton.onclick = guardar`.']]},

{id:'arrays',titulo:'Arrays: transformar, filtrar y resumir',fichas:['10.08','09.07'],
clave:'`map` cambia cada elemento, `filter` elige algunos y `reduce` los junta en un solo valor. Encadenados dicen qué quieres sin escribir el bucle.',
p:['Un array es la lista de Python: `push` añade al final, `pop` quita el último y `length` da el tamaño. No hay índices negativos con corchetes. Para el último usa `v.at(-1)`.',
{tabla:{cab:['Python','JavaScript'],filas:[['`[x * 2 for x in v]`','`v.map(x => x * 2)`'],['`[x for x in v if x > 3]`','`v.filter(x => x > 3)`'],['`sum(v)`','`v.reduce((s, x) => s + x, 0)`'],['`x in v`','`v.includes(x)`'],['`v[1:3]`','`v.slice(1, 3)`']]}},
'`map`, `filter` y `slice` devuelven un array nuevo. `push`, `sort` y `reverse` **cambian el que ya tienes**. Confundirlos es una fuente habitual de errores.'],
antes:'Mira bien la línea de sort. ¿En qué orden saldrán los números?',
src:R`const rutas = [
  { nombre: 'Río', km: 42 },
  { nombre: 'Puerto', km: 88 },
  { nombre: 'Costa', km: 15 }
]
console.log(rutas.map(r => r.nombre))
console.log(rutas.filter(r => r.km > 20).length)
console.log(rutas.reduce((s, r) => s + r.km, 0))

console.log([10, 9, 1].sort())
console.log([10, 9, 1].sort((a, b) => a - b))`,
salida:'["Río", "Puerto", "Costa"]\n2\n145\n[1, 10, 9]\n[1, 9, 10]',
observa:['Sin instrucciones, `sort` compara como textos, y «10» va antes que «9». La función de comparación devuelve un número negativo si `a` va antes.'],
retos:[
{t:'Kilómetros de las rutas largas',p:['Escribe `kmLargas(rutas, minimo)`, que suma los `km` de las rutas que llegan al mínimo.'],
pista:'Filtra primero y suma después. No olvides el 0 inicial de reduce.',
plantilla:R`function kmLargas(rutas, minimo) {
  return 0
}`,
solucion:R`function kmLargas(rutas, minimo) {
  return rutas.filter(r => r.km >= minimo).reduce((s, r) => s + r.km, 0)
}`,
casos:[['kmLargas([{km: 10}, {km: 50}, {km: 70}], 50)','120'],['kmLargas([{km: 10}], 50)','0'],['kmLargas([], 1)','0']]},
{t:'Ordenar sin estropear',p:['Escribe `clasificacion(tiempos)`, que devuelve los tiempos de menor a mayor **sin cambiar el array recibido**.'],
pista:'Haz una copia con [...tiempos] antes de ordenar.',
plantilla:R`function clasificacion(tiempos) {
  return tiempos.sort()
}`,
solucion:R`function clasificacion(tiempos) {
  return [...tiempos].sort((a, b) => a - b)
}`,
casos:[['clasificacion([30, 4, 100])','[4, 30, 100]'],['(() => { const t = [3, 1, 2]; clasificacion(t); return t })()','[3, 1, 2]'],['clasificacion([])','[]']]}],
errores:[['reduce sin valor inicial','Con un array vacío lanza un error. Escribe siempre el segundo argumento.'],['Usar map para recorrer','Si no usas el array que devuelve, lo que quieres es `for (const x of v)`.']]},

{id:'objetos',titulo:'Objetos y desestructuración',fichas:['16.04','09.07'],
clave:'Un objeto guarda datos con nombre. Es el formato en el que hablan las páginas y los servidores, así que conviene leerlo, copiarlo y convertirlo a JSON con soltura.',
p:['Se parece al diccionario de Python, pero las claves se escriben sin comillas y se leen con un punto: `ruta.km`. Los corchetes sirven cuando el nombre está en una variable: `ruta[campo]`.',
'`const { km, desnivel = 0 } = ruta` saca varias propiedades a la vez y permite un valor por defecto. `{ ...ruta, km: 50 }` hace una copia con un cambio.',
'La copia es **superficial**: los objetos que haya dentro se comparten. Para copiarlo todo existe `structuredClone(ruta)`.',
'Pedir una propiedad que no existe da `undefined`, sin error. Pedir algo de ese `undefined` sí falla. `ruta.meta?.nombre` se detiene a tiempo y devuelve undefined.'],
antes:'¿Cambiará la ruta original al modificar los puntos de la copia?',
src:R`const ruta = { nombre: 'Costa', km: 15, puntos: ['Faro'] }
const { nombre, desnivel = 0 } = ruta
console.log(nombre, desnivel)

const copia = { ...ruta, km: 20 }
copia.puntos.push('Playa')
console.log(ruta.km, ruta.puntos)

console.log(ruta.meta?.nombre)
console.log(Object.keys(ruta))
console.log(JSON.stringify({ km: 15, hecha: true }))`,
salida:'Costa 0\n15 ["Faro", "Playa"]\nundefined\n["nombre", "km", "puntos"]\n{"km":15,"hecha":true}',
observa:['Los kilómetros no han cambiado, los puntos sí. `...` copia las propiedades, y la propiedad `puntos` es una referencia al mismo array.'],
retos:[
{t:'Actualizar sin modificar',p:['Escribe `cambiarKm(rutas, id, km)`, que devuelve un array nuevo en el que la ruta con ese `id` tiene los kilómetros nuevos. No cambies los objetos recibidos. Así se actualiza el estado en React.'],
pista:'Con map, devuelve una copia cambiada si el id coincide y el mismo objeto si no.',
plantilla:R`function cambiarKm(rutas, id, km) {
  return rutas
}`,
solucion:R`function cambiarKm(rutas, id, km) {
  return rutas.map(r => r.id === id ? { ...r, km } : r)
}`,
casos:[['cambiarKm([{id: 1, km: 5}, {id: 2, km: 8}], 2, 9)','[{id: 1, km: 5}, {id: 2, km: 9}]'],['(() => { const r = [{id: 1, km: 5}]; cambiarKm(r, 1, 7); return r[0].km })()','5'],['cambiarKm([], 1, 7)','[]']]},
{t:'Contar por categoría',p:['Escribe `contar(palabras)`, que devuelve un objeto con cuántas veces sale cada una.'],
pista:'La primera vez el contador vale undefined. (cuenta[p] ?? 0) + 1 lo resuelve.',
plantilla:R`function contar(palabras) {
  const cuenta = {}
  return cuenta
}`,
solucion:R`function contar(palabras) {
  const cuenta = {}
  for (const p of palabras) cuenta[p] = (cuenta[p] ?? 0) + 1
  return cuenta
}`,
casos:[["contar(['a', 'b', 'a'])",'{a: 2, b: 1}'],['contar([])','{}'],["contar(['x'])",'{x: 1}']]}],
errores:[['Comparar objetos con ===','`{a: 1} === {a: 1}` es falso. Compara si son el mismo objeto, no si tienen lo mismo.'],['Usar || para el valor por defecto','`km || 10` cambia también un 0 legítimo. `km ?? 10` solo actúa con null y undefined.']]},

{id:'cierres',titulo:'Cierres: funciones que recuerdan',fichas:['10.03','10.07'],
clave:'Una función recuerda las variables del lugar donde se creó, incluso cuando ese lugar ya terminó. Así se guardan datos privados sin escribir una clase.',
p:['Al llamar a `contador()` se crea una variable `n` nueva. Las funciones que devuelve la siguen viendo. Nadie más puede tocarla, porque fuera no tiene nombre.',
'Cada llamada crea su propia `n`. Dos contadores no se mezclan.',
'Casi todo el código de una página usa cierres: la función que se ejecuta al pulsar un botón recuerda a qué ruta pertenece ese botón.'],
antes:'¿Cuánto valdrá el segundo contador al final?',
src:R`function contador(inicio = 0) {
  let n = inicio
  return {
    subir: () => ++n,
    leer: () => n
  }
}
const vueltas = contador()
const series = contador(10)
vueltas.subir()
vueltas.subir()
series.subir()
console.log(vueltas.leer(), series.leer())
console.log(vueltas.n)`,
salida:'2 11\nundefined',
observa:['`vueltas.n` no existe. Solo se llega al dato con las funciones que has decidido ofrecer.'],
retos:[
{t:'Guardar resultados ya calculados',p:['Escribe `recordar(f)`, que devuelve una función con el mismo resultado que `f` pero que solo la llama una vez por cada argumento.'],
pista:'Crea un Map fuera de la función que devuelves. Tiene has, get y set.',
plantilla:R`function recordar(f) {
  return f
}`,
solucion:R`function recordar(f) {
  const vistos = new Map()
  return x => {
    if (!vistos.has(x)) vistos.set(x, f(x))
    return vistos.get(x)
  }
}`,
casos:[['recordar(n => n * 2)(4)','8'],['(() => { let v = 0; const g = recordar(n => { v++; return n }); g(1); g(1); g(2); return v })()','2'],['(() => { let v = 0; const g = recordar(() => { v++ }); g(1); g(1); return v })()','1']]},
{t:'Solo una vez',p:['Escribe `unaVez(f)`. La función que devuelve llama a `f` la primera vez y después repite aquel resultado. Sirve para que un pago no se envíe dos veces.'],
pista:'Necesitas dos variables: si ya se llamó y qué dio.',
plantilla:R`function unaVez(f) {
  return () => f()
}`,
solucion:R`function unaVez(f) {
  let hecho = false
  let resultado
  return () => {
    if (!hecho) {
      hecho = true
      resultado = f()
    }
    return resultado
  }
}`,
casos:[['(() => { let n = 0; const g = unaVez(() => ++n); g(); g(); return g() })()','1'],["unaVez(() => 'ok')()","'ok'"],['(() => { let n = 0; unaVez(() => ++n); return n })()','0']]}],
errores:[['Compartir lo que debía ser privado','Si el Map se crea fuera de `recordar`, todas las funciones lo comparten y se mezclan los resultados.'],['Guardar demasiado','Lo que recuerda un cierre no se libera mientras exista la función. En páginas que están abiertas todo el día se nota.']]},

{id:'clases',titulo:'Clases y el valor de this',fichas:['10.02','10.04'],
clave:'Las clases se parecen a las de Python con otra escritura. La diferencia que más confunde es `this`: depende de cómo se llama a la función y no de dónde se escribió.',
p:['`constructor` hace el papel de `__init__` y `this`, el de `self`, aunque no se escribe en los parámetros. Los objetos se crean con `new`. Un campo que empieza por `#` es privado de verdad: desde fuera ni se puede leer.',
'`get` define una propiedad calculada, como `@property`. Con `extends` se hereda y con `super` se llama a la clase de arriba.',
'En `cuenta.ingresar(5)`, `this` es `cuenta`. Si guardas el método suelto, `const f = cuenta.ingresar`, y llamas a `f(5)`, `this` es undefined. Las flechas no tienen `this` propio: usan el de alrededor.'],
antes:'La última parte usa el método suelto dentro de try. ¿Qué crees que pasará?',
src:R`class Cuenta {
  #saldo = 0
  constructor(titular) {
    this.titular = titular
  }
  ingresar(euros) {
    if (euros <= 0) throw new RangeError('Importe no válido')
    this.#saldo += euros
    return this
  }
  get saldo() {
    return this.#saldo
  }
}
const c = new Cuenta('Ada')
c.ingresar(30).ingresar(20)
console.log(c.titular, c.saldo)

const suelto = c.ingresar
try {
  suelto(5)
} catch (e) {
  console.log(e instanceof TypeError)
}
const bien = euros => c.ingresar(euros)
bien(5)
console.log(c.saldo)`,
salida:'Ada 50\ntrue\n55',
observa:['Devolver `this` permite encadenar llamadas. La flecha del final funciona porque llama al método con su objeto delante.'],
retos:[
{t:'Una pila',p:['Escribe la clase `Pila` con `poner(x)`, `quitar()`, que devuelve el último o `undefined` si está vacía, y la propiedad calculada `tamano`. Los datos deben ser privados.'],
pista:'Guarda un array en un campo #datos. push y pop hacen casi todo.',
plantilla:R`class Pila {
  poner(x) {}
  quitar() {}
}`,
solucion:R`class Pila {
  #datos = []
  poner(x) {
    this.#datos.push(x)
  }
  quitar() {
    return this.#datos.pop()
  }
  get tamano() {
    return this.#datos.length
  }
}`,
casos:[['(() => { const p = new Pila(); p.poner(1); p.poner(2); return [p.quitar(), p.tamano] })()','[2, 1]'],['new Pila().quitar()','undefined'],['new Pila().tamano','0'],['Object.keys(new Pila()).length + new Pila().tamano','0']]},
{t:'Heredar y ampliar',p:['`Producto` ya está escrita. Añade `Rebajado`, que recibe también un descuento en tanto por ciento y cuyo `total()` lo aplica al total de la clase de arriba.'],
pista:'Llama a super(nombre, precio) antes de usar this, y a super.total() para el cálculo.',
plantilla:R`class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre
    this.precio = precio
  }
  total() {
    return this.precio
  }
}
class Rebajado extends Producto {
}`,
solucion:R`class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre
    this.precio = precio
  }
  total() {
    return this.precio
  }
}
class Rebajado extends Producto {
  constructor(nombre, precio, descuento) {
    super(nombre, precio)
    this.descuento = descuento
  }
  total() {
    return super.total() * (100 - this.descuento) / 100
  }
}`,
casos:[["new Rebajado('Casco', 80, 25).total()",'60'],["new Rebajado('Casco', 80, 0).total()",'80'],["new Rebajado('Casco', 80, 25).nombre + new Rebajado('Casco', 80, 25).descuento","'Casco25'"],["new Producto('Luz', 10).total()",'10']]}],
errores:[['Pasar un método suelto','`boton.onclick = this.guardar` pierde el objeto. Escribe `() => this.guardar()`.'],['Usar una clase para todo','Si solo hay datos, basta un objeto. Si solo hay una función, basta la función.']]},

{id:'errores',titulo:'Errores: lanzar, capturar y limpiar',fichas:['09.10'],
clave:'Lanza un error cuando la función no puede cumplir lo que promete. Captúralo solo donde sepas qué hacer con él, y deja pasar los demás.',
p:['`throw new Error(\'mensaje\')` interrumpe la función. `try` y `catch` lo recogen, y lo que pongas en `finally` se ejecuta siempre.',
'A diferencia de Python, solo hay un `catch` y recibe todos los errores. Dentro miras de qué tipo es con `instanceof`. Si no es el que esperabas, vuelve a lanzarlo.',
'Muchas operaciones que en Python fallan aquí siguen adelante. `1 / 0` da Infinity, `Number(\'abc\')` da NaN y leer una clave que no existe da undefined. Comprueba los datos al entrar.'],
antes:'¿En qué orden saldrán las líneas cuando el texto está mal?',
src:R`function leerPedido(texto) {
  try {
    const p = JSON.parse(texto)
    if (!(p.unidades > 0)) throw new RangeError('Faltan unidades')
    return p.unidades
  } catch (e) {
    if (e instanceof SyntaxError) return 'JSON mal escrito'
    throw e
  } finally {
    console.log('Leído')
  }
}
console.log(leerPedido('{"unidades": 3}'))
console.log(leerPedido('{unidades'))
try {
  leerPedido('{"unidades": 0}')
} catch (e) {
  console.log(e.name + ': ' + e.message)
}`,
salida:'Leído\n3\nLeído\nJSON mal escrito\nLeído\nRangeError: Faltan unidades',
observa:['El RangeError atraviesa la función porque quien la escribió no sabe qué hacer sin unidades. Lo decide quien la llama.'],
retos:[
{t:'Un error propio',p:['Crea `ErrorDePago`, que hereda de `Error`, tiene `name` igual a `\'ErrorDePago\'` y guarda un `codigo`. Después escribe `pagar(saldo, importe)`: devuelve el saldo que queda o lanza `ErrorDePago` con el código `\'SIN_SALDO\'`.'],
pista:'En el constructor llama a super(mensaje) y después rellena name y codigo.',
plantilla:R`class ErrorDePago extends Error {}
function pagar(saldo, importe) {
  return saldo - importe
}`,
solucion:R`class ErrorDePago extends Error {
  constructor(mensaje, codigo) {
    super(mensaje)
    this.name = 'ErrorDePago'
    this.codigo = codigo
  }
}
function pagar(saldo, importe) {
  if (importe > saldo) throw new ErrorDePago('No hay saldo suficiente', 'SIN_SALDO')
  return saldo - importe
}`,
casos:[['pagar(50, 20)','30'],['pagar(20, 20)','0'],['(() => { try { pagar(5, 20) } catch (e) { return [e.name, e.codigo, e instanceof Error] } })()',"['ErrorDePago', 'SIN_SALDO', true]"]]},
{t:'Reintentar',p:['Escribe `reintentar(f, veces)`. Llama a `f` hasta que no falle, como mucho ese número de veces, y devuelve su resultado. Si fallan todas, lanza el último error.'],
pista:'Un bucle con try dentro. Guarda el error en una variable declarada fuera del bucle.',
plantilla:R`function reintentar(f, veces) {
  return f()
}`,
solucion:R`function reintentar(f, veces) {
  let ultimo
  for (let i = 0; i < veces; i++) {
    try {
      return f()
    } catch (e) {
      ultimo = e
    }
  }
  throw ultimo
}`,
casos:[["(() => { let n = 0; return reintentar(() => { if (++n < 3) throw new Error('no'); return n }, 5) })()",'3'],["(() => { let n = 0; try { reintentar(() => { n++; throw new Error('no ' + n) }, 2) } catch (e) { return e.message } })()","'no 2'"],['reintentar(() => 7, 1)','7']]}],
errores:[['Un catch vacío','`catch (e) {}` esconde el fallo y obliga a buscarlo después sin pistas. Si no sabes qué hacer, no lo captures.'],['Lanzar un texto','`throw \'mal\'` funciona, pero pierde la lista de llamadas que ayuda a encontrarlo. Lanza siempre un Error.']]},

{id:'colecciones',titulo:'Map, Set y generadores',fichas:['11.06'],
clave:'`Set` guarda valores sin repetir y `Map` asocia una clave de cualquier tipo con un valor. Los dos encuentran sin recorrerlo todo.',
p:['Un objeto sirve de diccionario cuando las claves son textos fijos que conoces. Si las claves son datos, usa `Map`: admite cualquier tipo, sabe su tamaño con `size` y no confunde una clave con las que todo objeto trae de serie, como `constructor`.',
'`new Set(v)` quita repetidos. `[...conjunto]` lo devuelve a array. Los dos recuerdan el orden en que se añadió cada cosa.',
'`Object.groupBy(v, f)` agrupa por lo que diga la función. Existe en los navegadores desde 2024, así que en webs para navegadores antiguos se escribe a mano.',
'Un generador se declara con `function*` y entrega valores con `yield`, igual que en Python.'],
antes:'¿Qué dará preguntar por constructor en el objeto y en el Map?',
src:R`console.log([...new Set([3, 1, 3, 2, 1])])

const stock = new Map([['casco', 4], ['luz', 0]])
stock.set('guantes', 7)
console.log(stock.get('casco'), stock.has('luz'), stock.size)
for (const [cosa, n] of stock) {
  if (n === 0) console.log('Pedir ' + cosa)
}

const objeto = {}
console.log('constructor' in objeto, new Map().has('constructor'))

function* pares(limite) {
  for (let i = 0; i <= limite; i += 2) yield i
}
console.log([...pares(6)])`,
salida:'[3, 1, 2]\n4 true 3\nPedir luz\ntrue false\n[0, 2, 4, 6]',
observa:['Un objeto vacío ya «tiene» `constructor`. Si un usuario se llama así, un programa que cuenta nombres en un objeto falla.'],
retos:[
{t:'Agrupar',p:['Escribe `agrupar(lista, clave)`, que devuelve un `Map` en el que cada valor de esa propiedad lleva a los elementos que lo tienen.'],
pista:'Si el Map no tiene la clave, pon un array vacío. Después, push.',
plantilla:R`function agrupar(lista, clave) {
  return new Map()
}`,
solucion:R`function agrupar(lista, clave) {
  const grupos = new Map()
  for (const x of lista) {
    if (!grupos.has(x[clave])) grupos.set(x[clave], [])
    grupos.get(x[clave]).push(x)
  }
  return grupos
}`,
casos:[["agrupar([{t: 'a', n: 1}, {t: 'b', n: 2}, {t: 'a', n: 3}], 't').get('a').length",'2'],["[...agrupar([{t: 'b'}, {t: 'a'}], 't').keys()]","['b', 'a']"],["agrupar([], 't').size",'0'],["agrupar([{t: 'constructor'}], 't').size",'1']]},
{t:'Los que están en los dos',p:['Escribe `comunes(a, b)`, que devuelve sin repetir los valores que aparecen en los dos arrays, en el orden de `a`. Que no sea lento con listas largas.'],
pista:'Convierte b en un Set y pregunta con has.',
plantilla:R`function comunes(a, b) {
  return a
}`,
solucion:R`function comunes(a, b) {
  const enB = new Set(b)
  return [...new Set(a.filter(x => enB.has(x)))]
}`,
casos:[['comunes([1, 2, 2, 3], [3, 2])','[2, 3]'],['comunes([1], [2])','[]'],['comunes([], [1])','[]'],['comunes(Array.from({length: 30000}, (_, i) => i), Array.from({length: 30000}, (_, i) => i + 29999)).length','1']]}],
errores:[['Escribir mapa[clave]','Los corchetes añaden una propiedad al objeto y el Map no se entera. Usa get y set.'],['Buscar objetos iguales en un Set','Dos objetos con el mismo contenido son distintos. Guarda su id.']]},

{id:'asincronia',titulo:'Promesas y await',fichas:['10.10','16.04'],
clave:'JavaScript hace una sola cosa a la vez y no se queda esperando a la red. Una promesa representa un resultado que llegará, y `await` espera sin bloquear la página.',
p:['Pedir datos a un servidor tarda. Si el programa se parara, la página no respondería. Por eso `fetch(url)` devuelve enseguida una **promesa**, que más tarde se cumple con un valor o se rechaza con un error.',
'Dentro de una función `async`, `await promesa` detiene **esa función** hasta tener el valor. El resto de la página sigue. Una función async devuelve siempre una promesa.',
{pasos:[['Se ejecuta el código normal','Hasta el final, sin interrupciones.'],['Siguen las promesas ya cumplidas','Lo que hay detrás de cada await.'],['Después, los temporizadores y los clics','De uno en uno.']]},
'Aquí no hay red. `esperar(ms)` hace de servidor lento.'],
antes:'Numera las líneas en el orden en que crees que se imprimirán.',
src:R`const esperar = ms => new Promise(listo => setTimeout(listo, ms))

async function pedir(nombre, ms) {
  console.log('Pido ' + nombre)
  await esperar(ms)
  return nombre + ' listo'
}

setTimeout(() => console.log('temporizador de 0'), 0)
Promise.resolve().then(() => console.log('promesa'))
console.log('fin del código normal')

const uno = await pedir('mapa', 30)
console.log(uno)`,
salida:'fin del código normal\nPido mapa\npromesa\ntemporizador de 0\nmapa listo',
observa:['Un temporizador de 0 milisegundos no sale el primero: espera a que acabe el código que ya estaba en marcha y a las promesas cumplidas.'],
retos:[
{t:'Con respaldo',p:['Escribe `conRespaldo(pedir, respaldo)`. Espera a la promesa que devuelve `pedir()`. Si se rechaza, devuelve `respaldo`.'],
pista:'try y catch funcionan con await. Sin await dentro de try, el error se escapa.',
plantilla:R`async function conRespaldo(pedir, respaldo) {
  return pedir()
}`,
solucion:R`async function conRespaldo(pedir, respaldo) {
  try {
    return await pedir()
  } catch {
    return respaldo
  }
}`,
casos:[['await conRespaldo(async () => 5, 0)','5'],["await conRespaldo(async () => { throw new Error('red') }, 0)",'0'],["await conRespaldo(() => Promise.reject(new Error('x')), 'copia')","'copia'"]]},
{t:'Uno detrás de otro',p:['Escribe `enOrden(tareas)`. Cada tarea es una función que devuelve una promesa. Ejecútalas de una en una, sin empezar la siguiente hasta que acabe la anterior, y devuelve los resultados en un array.'],
pista:'for...of con await dentro. forEach no espera.',
plantilla:R`async function enOrden(tareas) {
  return []
}`,
solucion:R`async function enOrden(tareas) {
  const resultados = []
  for (const tarea of tareas) resultados.push(await tarea())
  return resultados
}`,
casos:[['await enOrden([async () => 1, async () => 2])','[1, 2]'],["await (async () => { let dentro = 0, max = 0; const t = async () => { max = Math.max(max, ++dentro); await new Promise(r => setTimeout(r, 5)); dentro-- }; await enOrden([t, t, t]); return max })()",'1'],['await enOrden([])','[]']]}],
errores:[['Olvidar await','La variable contiene una promesa y no el dato. Si al imprimir sale «Promesa» o «[object Promise]», falta un await.'],['Esperar dentro de forEach','forEach no mira lo que devuelve la función. Usa for...of.']]},

{id:'paralelo',titulo:'Varias peticiones a la vez',fichas:['10.09','16.08'],
clave:'Si dos esperas no dependen una de otra, ponlas en marcha juntas con `Promise.all`. El total tarda lo que la más lenta y no la suma.',
p:['`await a(); await b()` hace cola. `await Promise.all([a(), b()])` empieza las dos y espera a que acaben. Los resultados salen en el orden del array, no en el de llegada.',
{tabla:{cab:['Función','Cuándo termina'],filas:[['`Promise.all`','Cuando se cumplen todas. Si una falla, falla'],['`Promise.allSettled`','Cuando acaban todas, bien o mal'],['`Promise.race`','Con la primera que acabe, bien o mal'],['`Promise.any`','Con la primera que se cumpla']]}},
'Esto no usa varios procesadores. Lo que se solapa son las **esperas**. Para repartir cálculo están los trabajadores, como el que ejecuta este programa.',
'Cuidado con lanzar mil peticiones de golpe: el servidor puede rechazarlas. Se pone un límite, y ese es el segundo reto.'],
antes:'Tres esperas de 40, 60 y 50 milisegundos: ¿cuánto tardará cada forma?',
src:R`const pedir = (nombre, ms) => new Promise(listo => setTimeout(() => listo(nombre), ms))

let t = Date.now()
await pedir('a', 40); await pedir('b', 60); await pedir('c', 50)
const enCola = Date.now() - t

t = Date.now()
const juntos = await Promise.all([pedir('a', 40), pedir('b', 60), pedir('c', 50)])
const aLaVez = Date.now() - t

console.log(juntos)
console.log('En cola, 150 ms o más:', enCola >= 145)
console.log('A la vez tarda menos:', aLaVez < enCola)

const todo = await Promise.allSettled([pedir('a', 5), Promise.reject(new Error('caído'))])
console.log(todo.map(r => r.status))`,
salida:'["a", "b", "c"]\nEn cola, 150 ms o más: true\nA la vez tarda menos: true\n["fulfilled", "rejected"]',
observa:['«b» es la más lenta y aun así sale en segundo lugar, porque se respeta el orden en que se pidieron.'],
retos:[
{t:'Los que respondan',p:['Escribe `losBuenos(promesas)`, que espera a todas y devuelve solo los valores de las que se cumplieron, en orden.'],
pista:'allSettled da objetos con status y, si fue bien, value.',
plantilla:R`async function losBuenos(promesas) {
  return []
}`,
solucion:R`async function losBuenos(promesas) {
  const todas = await Promise.allSettled(promesas)
  return todas.filter(r => r.status === 'fulfilled').map(r => r.value)
}`,
casos:[["await losBuenos([Promise.resolve(1), Promise.reject(new Error('x')), Promise.resolve(3)])",'[1, 3]'],['await losBuenos([])','[]'],["await losBuenos([Promise.reject(new Error('x'))])",'[]']]},
{t:'Con un límite',p:['Escribe `conLimite(tareas, n)`. Ejecuta todas las tareas con un máximo de `n` a la vez y devuelve los resultados en orden. Es un reto difícil.'],
pista:'Crea n obreros. Cada uno repite: coge el siguiente índice, espera a esa tarea y guarda el resultado en su sitio.',
plantilla:R`async function conLimite(tareas, n) {
  return Promise.all(tareas.map(t => t()))
}`,
solucion:R`async function conLimite(tareas, n) {
  const resultados = []
  let siguiente = 0
  async function obrero() {
    while (siguiente < tareas.length) {
      const i = siguiente++
      resultados[i] = await tareas[i]()
    }
  }
  await Promise.all(Array.from({ length: n }, obrero))
  return resultados
}`,
casos:[['await conLimite([async () => 1, async () => 2, async () => 3], 2)','[1, 2, 3]'],['await (async () => { let dentro = 0, max = 0; const t = async () => { max = Math.max(max, ++dentro); await new Promise(r => setTimeout(r, 5)); dentro-- }; await conLimite([t, t, t, t, t], 2); return max })()','2'],['await conLimite([], 3)','[]']]}],
errores:[['Creer que Promise.all las pone en marcha','Las promesas ya estaban en marcha desde que llamaste a cada función. Promise.all solo espera.'],['Una sola que falla','Con Promise.all pierdes los resultados buenos. Si te sirven por separado, usa allSettled.']]},

{id:'textos',titulo:'Textos, plantillas y HTML seguro',fichas:['19.08','13.04'],
clave:'Una página se construye juntando textos. Lo que escribe un usuario nunca se pone tal cual dentro del HTML: primero se cambian los caracteres que el navegador entendería como código.',
p:['Los textos no se pueden modificar: cada método devuelve uno nuevo. Los que más usarás son `trim`, `split`, `includes`, `slice`, `padStart` y `replaceAll`. `join` es del array: `[1, 2].join(\', \')`.',
'Las expresiones regulares van entre barras: `/\\d+/g`. La `g` pide todas las apariciones. `texto.matchAll(/(\\w+)=(\\d+)/g)` recorre las coincidencias con sus grupos.',
'Si pones el nombre de un usuario dentro de `innerHTML` y ese nombre contiene una etiqueta con código, el navegador lo ejecuta. Se llama **XSS**. En la página, usa `textContent`, que trata todo como texto. Si construyes HTML a mano, **escapa** cada dato.'],
antes:'¿Qué vería el navegador si no se escapara el segundo nombre?',
src:R`const linea = '  km=42; min=105  '
console.log(linea.trim().split('; '))
for (const [, clave, valor] of linea.matchAll(/(\w+)=(\d+)/g)) {
  console.log(clave.padEnd(5, '.') + valor)
}

const escapar = t => t
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('"', '&quot;')

for (const nombre of ['Ada', '<img src=x onerror=robar()>']) {
  console.log('<li>' + escapar(nombre) + '</li>')
}`,
salida:'["km=42", "min=105"]\nkm...42\nmin..105\n<li>Ada</li>\n<li>&lt;img src=x onerror=robar()></li>',
observa:['El `&` se cambia el primero. Si fuera el último, estropearía los `&lt;` que acabas de escribir.'],
retos:[
{t:'Formato de tiempo',p:['Escribe `reloj(segundos)`, que devuelve el tiempo como `\'1:05:09\'`, con dos cifras en minutos y segundos.'],
pista:'Math.floor para dividir, % para el resto, y String(n).padStart(2, "0").',
plantilla:R`function reloj(segundos) {
  return String(segundos)
}`,
solucion:R`function reloj(segundos) {
  const dos = n => String(n).padStart(2, '0')
  const h = Math.floor(segundos / 3600)
  const m = Math.floor(segundos / 60) % 60
  return h + ':' + dos(m) + ':' + dos(segundos % 60)
}`,
casos:[['reloj(3909)',"'1:05:09'"],['reloj(59)',"'0:00:59'"],['reloj(3600)',"'1:00:00'"],['reloj(0)',"'0:00:00'"]]},
{t:'Una lista segura',p:['Escribe `lista(nombres)`, que devuelve el HTML `<ul><li>…</li></ul>` con cada nombre escapado. Sin nombres devuelve `\'<p>Vacío</p>\'`.'],
pista:'map para cada elemento y join("") para unirlos sin comas.',
plantilla:R`function lista(nombres) {
  return '<ul>' + nombres + '</ul>'
}`,
solucion:R`function lista(nombres) {
  if (nombres.length === 0) return '<p>Vacío</p>'
  const escapar = t => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  return '<ul>' + nombres.map(n => '<li>' + escapar(n) + '</li>').join('') + '</ul>'
}`,
casos:[["lista(['Ada', 'Alan'])","'<ul><li>Ada</li><li>Alan</li></ul>'"],["lista(['<b>'])","'<ul><li>&lt;b></li></ul>'"],["lista(['a & b'])","'<ul><li>a &amp; b</li></ul>'"],['lista([])',"'<p>Vacío</p>'"]]}],
errores:[['Unir un array sin join','`\'<ul>\' + filas` mete comas entre los elementos, porque así se convierte un array en texto.'],['replace cambia solo la primera','Usa `replaceAll` o una expresión con la marca `g`.']]},

{id:'aplicacion',titulo:'Una aplicación pequeña: estado y acciones',fichas:['16.07','10.06'],
clave:'Una pantalla es una función del estado. Las acciones producen un estado nuevo y la pantalla se vuelve a dibujar. Con esa idea funcionan React y muchas otras bibliotecas.',
p:['Vas a unir todo lo anterior en una lista de la compra. Hay tres piezas y ninguna sabe más de lo necesario.',
{pasos:[['Estado','Un objeto con todos los datos. Nadie lo modifica por su cuenta.'],['Reductor','Recibe el estado y una acción, y devuelve el estado siguiente. Es una función pura, así que se prueba sin abrir el navegador.'],['Vista','Recibe el estado y devuelve lo que hay que enseñar.']]},
'En una página real, la vista escribiría en el documento y los botones llamarían a `enviar`. Aquí la vista devuelve texto.'],
antes:'Sigue el estado a mano después de cada acción.',
src:R`function reductor(estado, accion) {
  switch (accion.tipo) {
    case 'añadir':
      return { ...estado, cosas: [...estado.cosas, { id: estado.sig, texto: accion.texto, hecha: false }], sig: estado.sig + 1 }
    case 'marcar':
      return { ...estado, cosas: estado.cosas.map(c => c.id === accion.id ? { ...c, hecha: !c.hecha } : c) }
    default:
      return estado
  }
}
const vista = e => e.cosas.map(c => (c.hecha ? '[x] ' : '[ ] ') + c.texto).join('\n')

let estado = { cosas: [], sig: 1 }
const historia = [estado]
function enviar(accion) {
  estado = reductor(estado, accion)
  historia.push(estado)
}
enviar({ tipo: 'añadir', texto: 'Pan' })
enviar({ tipo: 'añadir', texto: 'Café' })
enviar({ tipo: 'marcar', id: 1 })
console.log(vista(estado))
console.log('Antes de marcar:')
console.log(vista(historia[2]))`,
salida:'[x] Pan\n[ ] Café\nAntes de marcar:\n[ ] Pan\n[ ] Café',
observa:['Como ningún estado se modifica, los anteriores siguen intactos. Deshacer es volver a uno de la lista.'],
retos:[
{t:'Borrar y vaciar',p:['Escribe un `reductor(estado, accion)` para `{cosas: […]}` con dos acciones: `borrar`, que quita la de ese `id`, y `limpiar`, que quita las hechas. Con cualquier otra devuelve el mismo estado.'],
pista:'filter resuelve las dos. Devuelve siempre un objeto nuevo.',
plantilla:R`function reductor(estado, accion) {
  return { cosas: [] }
}`,
solucion:R`function reductor(estado, accion) {
  switch (accion.tipo) {
    case 'borrar':
      return { ...estado, cosas: estado.cosas.filter(c => c.id !== accion.id) }
    case 'limpiar':
      return { ...estado, cosas: estado.cosas.filter(c => !c.hecha) }
    default:
      return estado
  }
}`,
casos:[["reductor({cosas: [{id: 1}, {id: 2}]}, {tipo: 'borrar', id: 1})",'{cosas: [{id: 2}]}'],["reductor({cosas: [{id: 1, hecha: true}, {id: 2, hecha: false}]}, {tipo: 'limpiar'})",'{cosas: [{id: 2, hecha: false}]}'],["(() => { const e = {cosas: [{id: 1}]}; return reductor(e, {tipo: 'otra'}) === e })()",'true'],["(() => { const e = {cosas: [{id: 1}]}; reductor(e, {tipo: 'borrar', id: 1}); return e.cosas.length })()",'1']]},
{t:'Deshacer y rehacer',p:['Escribe `crearHistoria(inicial)`, que devuelve un objeto con `hacer(estado)`, `deshacer()`, `rehacer()` y `actual()`. Deshacer al principio y rehacer al final no hacen nada. Hacer algo nuevo después de deshacer borra lo que se podía rehacer.'],
pista:'Guarda un array de estados y la posición actual. Al hacer, corta el array por la posición antes de añadir.',
plantilla:R`function crearHistoria(inicial) {
  return {
    hacer(estado) {},
    deshacer() {},
    rehacer() {},
    actual: () => inicial
  }
}`,
solucion:R`function crearHistoria(inicial) {
  let estados = [inicial]
  let i = 0
  return {
    hacer(estado) {
      estados = [...estados.slice(0, i + 1), estado]
      i++
    },
    deshacer() {
      if (i > 0) i--
    },
    rehacer() {
      if (i < estados.length - 1) i++
    },
    actual: () => estados[i]
  }
}`,
casos:[["(() => { const h = crearHistoria('a'); h.hacer('b'); h.hacer('c'); h.deshacer(); return h.actual() })()","'b'"],["(() => { const h = crearHistoria('a'); h.hacer('b'); h.deshacer(); h.deshacer(); h.rehacer(); return h.actual() })()","'b'"],["(() => { const h = crearHistoria('a'); h.hacer('b'); h.deshacer(); h.hacer('c'); h.rehacer(); return h.actual() })()","'c'"],["crearHistoria('a').actual()","'a'"]]}],
errores:[['Modificar el estado','`estado.cosas.push(x)` cambia también los estados anteriores, y la biblioteca puede no enterarse de que hay algo que dibujar.'],['Hacer peticiones en el reductor','Un reductor solo calcula. Pide los datos antes y envía una acción con el resultado.']]}
])
