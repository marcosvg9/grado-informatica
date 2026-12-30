// Bloque 13 · Teoría de la computación
// Dibuja un autómata. estados: {q:[x,y]}. trans: [desde,hacia,rótulo,curva]. Doble círculo si acepta.
const fa13Automata=({estados,trans,inicial,acepta=[],alto=190,R=24,titulo})=>{
  const gris='#5f7f76'
  const punta=(x,y,a)=>`<path fill="${gris}" d="M${x} ${y}L${x-11*Math.cos(a-.45)} ${y-11*Math.sin(a-.45)}L${x-11*Math.cos(a+.45)} ${y-11*Math.sin(a+.45)}Z"/>`
  const lineas=trans.map(([a,b,t,c=0])=>{
    const [x1,y1]=estados[a],[x2,y2]=estados[b]
    if(a===b)return `<path d="M${x1-12} ${y1-R+3}C${x1-32} ${y1-R-42} ${x1+32} ${y1-R-42} ${x1+12} ${y1-R+3}" fill="none" stroke="${gris}" stroke-width="2"/>${punta(x1+12,y1-R+3,1.98)}<text x="${x1}" y="${y1-R-37}" text-anchor="middle" fill="#10312b">${faEscapar(t)}</text>`
    const d=Math.hypot(x2-x1,y2-y1),nx=(y2-y1)/d,ny=-(x2-x1)/d,mx=(x1+x2)/2+nx*c*2,my=(y1+y2)/2+ny*c*2
    const a1=Math.atan2(my-y1,mx-x1),a2=Math.atan2(y2-my,x2-mx),fx=x2-R*Math.cos(a2),fy=y2-R*Math.sin(a2)
    const lado=c<0?-1:1
    return `<path d="M${x1+R*Math.cos(a1)} ${y1+R*Math.sin(a1)}Q${mx} ${my} ${fx-6*Math.cos(a2)} ${fy-6*Math.sin(a2)}" fill="none" stroke="${gris}" stroke-width="2"/>${punta(fx,fy,a2)}<text x="${(x1+x2)/2+nx*(c+lado*13)}" y="${(y1+y2)/2+ny*(c+lado*13)+(ny*lado>0?9:5)}" text-anchor="middle" fill="#10312b">${faEscapar(t)}</text>`
  }).join('')
  const [ix,iy]=estados[inicial]
  return `<svg viewBox="0 0 560 ${alto}" role="img" aria-label="${faEscapar(titulo)}"><path d="M${ix-66} ${iy}H${ix-R-8}" stroke="${gris}" stroke-width="2"/>${punta(ix-R,iy,0)}${lineas}`+
    Object.entries(estados).map(([q,[x,y]])=>`<circle cx="${x}" cy="${y}" r="${R}" fill="#b4edcf" stroke="#103b34" stroke-width="${acepta.includes(q)?2:0}"/>${acepta.includes(q)?`<circle cx="${x}" cy="${y}" r="${R-5}" fill="none" stroke="#103b34" stroke-width="2"/>`:''}<text x="${x}" y="${y+5}" text-anchor="middle" fill="#10312b">${faEscapar(q)}</text>`).join('')+'</svg>'
}

ampliar('13.01',{
minutos:40,
clave:'Para preguntar con precisión qué puede hacer un ordenador, los problemas se convierten en conjuntos de palabras. Resolver el problema es decidir si una palabra está en el conjunto. Con alfabeto, palabra y lenguaje se construye toda la teoría.',
objetivos:['Definir alfabeto, palabra y lenguaje.','Operar con palabras y lenguajes.','Traducir un problema de sí o no a un lenguaje.','Distinguir la palabra vacía del lenguaje vacío.'],
requiere:['03.03','03.06'],
abre:['13.02','13.04','13.05'],
desarrollo:[
{t:'Símbolos y palabras',p:[
'Un **alfabeto** es un conjunto finito de símbolos. Puede ser {0, 1}, las letras o los movimientos de un ascensor {subir, bajar}. Se suele escribir con la letra griega Σ.',
'Una **palabra** es una secuencia finita de esos símbolos. 0110 es una palabra sobre {0, 1}, de longitud 4. No tiene que significar nada en ningún idioma. Hay una palabra especial, la **palabra vacía**, que se escribe ε y tiene longitud 0. En Python es `""`.']},
{t:'Un lenguaje es un conjunto de palabras',p:[
'Cualquier conjunto sirve: las palabras de longitud 2, las que terminan en 1, las contraseñas válidas o los programas de Python bien escritos. Puede ser finito o infinito.',
'Cada palabra es finita, aunque haya infinitas. No existe una palabra de longitud infinita. Igual que los números naturales: hay infinitos y todos son finitos.',
{nota:'No confundas el lenguaje vacío, que no tiene ninguna palabra, con {ε}, que tiene una: la vacía. Una caja sin nada no es lo mismo que una caja con una hoja en blanco.'}]},
{t:'Operaciones',p:[
{tabla:{cab:['Operación','Qué da','Ejemplo con A = {a, ab} y B = {b, ε}'],filas:[['Unión A ∪ B','Las de uno u otro','{a, ab, b, ε}'],['Concatenación AB','Una de A seguida de una de B','{ab, a, abb}'],['Potencia A²','Dos de A seguidas','{aa, aab, aba, abab}'],['Estrella A*','Cero o más de A seguidas','{ε, a, ab, aa, aab, …}'],['Complemento','Todas las que no están en A','{ε, b, aa, ba, …}']]}},
'En AB hay cuatro parejas pero solo tres palabras, porque a·b y ab·ε dan lo mismo. En un conjunto no se repiten.']},
{t:'Todo problema de sí o no es un lenguaje',p:[
'«¿Es primo el número n?» equivale a «¿está la palabra que representa n en el lenguaje de los primos?». «¿Hay un camino de A a B en este mapa?» también: escribes el mapa como texto y preguntas si pertenece al lenguaje de los mapas que tienen camino.',
'Así se comparan problemas muy distintos con la misma vara: qué máquina hace falta para reconocer su lenguaje. En este bloque veremos una escalera de máquinas, de la más sencilla a la más potente.']},
{t:'Hay más lenguajes que programas',p:[
'Los programas son textos finitos, así que se pueden poner en fila: primero los de longitud 1, después los de 2, y así todos. Los lenguajes no se pueden poner en fila. Hay muchos más, con un infinito de otro tamaño.',
'Conclusión: hay lenguajes para los que no existe ningún programa. No porque nadie lo haya encontrado, sino porque no hay suficientes. En [[13.09]] verás uno concreto.']}
],
formal:[
{n:'Todas las palabras',f:'Σ* = Σ⁰ ∪ Σ¹ ∪ Σ² ∪ …',d:'Σⁿ son las palabras de longitud n. Σ⁰ = {ε}.'},
{n:'Cuántas hay',f:'|Σⁿ| = |Σ|ⁿ',d:'Con dos símbolos y longitud 8 hay 256.'},
{n:'Neutro y nulo',f:'{ε}L = L{ε} = L      ∅L = ∅',d:'El primero no cambia nada. Con el segundo no se puede formar ninguna pareja.'},
{n:'Lenguaje',f:'L ⊆ Σ*',d:'Cualquier subconjunto, finito o infinito.'}],
ejemplo:{t:'Contar palabras de longitud 4 sin dos unos seguidos',p:['Alfabeto {0, 1}. Se construyen las palabras alargando las de longitud anterior. Una que termina en 0 admite 0 o 1. Una que termina en 1 solo admite 0.'],
traza:{cab:['Longitud','Terminan en 0','Terminan en 1','Total'],filas:[['1','1','1','2'],['2','2 (00, 10)','1 (01)','3'],['3','3','2','5'],['4','5','3','8']]},
fin:['De las 16 palabras de longitud 4, 8 están en el lenguaje. Los totales 2, 3, 5, 8 son números de Fibonacci: cada uno suma los dos anteriores.']},
codigo:[{t:'Lenguajes como conjuntos',p:['`palabras` genera todas las de longitud n. Un lenguaje infinito se describe con una función que dice sí o no.'],
src:String.raw`from itertools import product

def palabras(alfabeto, n):
    return ["".join(p) for p in product(alfabeto, repeat=n)]

def concatenar(A, B):
    return {x + y for x in A for y in B}

def mostrar(L):
    return [p or "ε" for p in sorted(L, key=lambda p: (len(p), p))]

print(palabras("01", 2))

A, B = {"a", "ab"}, {"b", ""}
print("A ∪ B ", mostrar(A | B))
print("AB    ", mostrar(concatenar(A, B)))
print("A²    ", mostrar(concatenar(A, A)))

def estrella(L, maximo):
    resultado = {""}
    nuevas = {""}
    while nuevas:
        nuevas = {p for p in concatenar(nuevas, L) if len(p) <= maximo} - resultado
        resultado |= nuevas
    return resultado
print("A* hasta 3", mostrar(estrella(A, 3)))

sin_11 = lambda p: "11" not in p
for n in range(1, 9):
    print(n, len([p for p in palabras("01", n) if sin_11(p)]), "de", 2 ** n)`,
observa:['`concatenar` devuelve 3 palabras para AB, no 4.','Cambia `sin_11` por `p == p[::-1]` y contarás palíndromos.']}],
ejercicios:[
{p:'¿Cuántas palabras de longitud 5 hay sobre un alfabeto de 3 símbolos?',r:243,u:'palabras',pista:'3 opciones en cada posición.',sol:'3^{5} = 243.',py:'print(3**5)'},
{p:'¿Cuántas palabras de longitud 6 sobre {0, 1} son palíndromos?',r:8,u:'palabras',pista:'La segunda mitad queda decidida por la primera.',sol:'Se eligen libremente los tres primeros símbolos: 2^{3} = 8.',py:'print(sum(bin(64+i)[3:]==bin(64+i)[3:][::-1] for i in range(64)))'},
{p:'A = {a, aa} y B = {a, aa, aaa}. ¿Cuántas palabras distintas tiene AB?',r:4,u:'palabras',pista:'Fíjate solo en las longitudes posibles.',sol:'Longitudes 2, 3, 4 y 5. Hay seis parejas, pero solo cuatro resultados distintos.',py:'print(len({x+y for x in ("a","aa") for y in ("a","aa","aaa")}))'}],
reto:{t:'¿Se puede cortar en palabras?',p:['Escribe `en_estrella(p, L)`, que dice si la palabra p pertenece a L*. Es decir, si se puede partir en trozos que estén todos en L. La palabra vacía siempre pertenece.','Pista: calcula para cada posición si el principio de p hasta ahí se puede partir.'],
plantilla:String.raw`def en_estrella(p, L):
    # posible[i]: el prefijo p[:i] se puede partir
    posible = [False] * (len(p) + 1)
    posible[0] = True
    return posible[0]`,
solucion:String.raw`def en_estrella(p, L):
    # posible[i]: el prefijo p[:i] se puede partir
    posible = [False] * (len(p) + 1)
    posible[0] = True
    for i in range(1, len(p) + 1):
        for w in L:
            if w and len(w) <= i and posible[i - len(w)] and p[i - len(w):i] == w:
                posible[i] = True
    return posible[len(p)]`,
casos:[['en_estrella("", {"a"})','True'],['en_estrella("abaab", {"ab", "a"})','True'],['en_estrella("abba", {"ab", "a"})','False'],['en_estrella("solarrio", {"sol", "solar", "río", "rio"})','True'],['en_estrella("b", set())','False']],
comentario:'Es programación dinámica, como en [[12.09]]. Cortar siempre por el primer trozo que encaja fallaría en casos como "solarrio": tras `sol` no se puede seguir.'},
practica:['Validar un código postal, un correo o una matrícula es decidir si una palabra pertenece a un lenguaje.','Los lenguajes de programación se definen igual: hay un conjunto de textos que el compilador acepta. El resto son errores de sintaxis.','Al probar un validador, incluye siempre la palabra vacía. Es el caso que más se olvida.'],
errores:[
['Confundir ε con ∅','ε es una palabra. ∅ es un conjunto sin palabras.'],
['Pensar que un lenguaje infinito tiene palabras infinitas','Cada palabra termina, aunque no haya límite de longitud.'],
['Olvidar que la estrella incluye ε','Cero repeticiones siempre están permitidas.'],
['Contar parejas en vez de palabras','Dos formas de concatenar pueden dar el mismo resultado.']],
test:[
['¿Cuántas palabras binarias de longitud 2 terminan en 1?',['1','2','4'],1,'Son 01 y 11.'],
['¿Cuántos elementos tiene {ε}?',['Uno','Cero','Infinitos'],0,'Contiene la palabra vacía, que es una palabra.'],
['¿Qué es Σ*?',['Las palabras que repiten un mismo símbolo de Σ','El conjunto de símbolos de Σ más la palabra ε','Todas las palabras finitas sobre Σ, incluida ε'],2,'Es la unión de todas las longitudes desde cero.'],
['¿Qué da ∅ concatenado con L?',['L','∅','{ε}'],1,'No hay ninguna palabra que poner delante.'],
['¿Por qué hay lenguajes sin ningún programa que los reconozca?',['Porque hay más lenguajes que programas','Porque los ordenadores son lentos','Porque faltan símbolos'],0,'Los programas se pueden enumerar en una lista y los lenguajes no.']],
fuentes:[['Lenguaje formal · Wikipedia','https://es.wikipedia.org/wiki/Lenguaje_formal'],['Introducción a la teoría de la computación · MIT 18.404J','https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/']]
})

ampliar('13.02',{
minutos:55,
clave:'Un autómata finito es una máquina que solo recuerda en qué estado está. Lee la entrada una vez, símbolo a símbolo, y al final dice sí o no. Con esa memoria tan pequeña ya se controlan puertas, máquinas de venta y buscadores de texto.',
objetivos:['Leer y dibujar un diagrama de estados.','Diseñar un autómata decidiendo qué hay que recordar.','Simularlo con una tabla en Python.','Demostrar que un lenguaje no cabe en memoria finita.'],
requiere:['13.01','05.10'],
abre:['13.03','13.04','14.02'],
desarrollo:[
{t:'Una máquina con memoria mínima',p:[
'Un torno del metro está bloqueado o abierto. Metes una moneda y se abre. Pasas y se bloquea. No recuerda cuántas personas han pasado, solo su **estado** actual. Con eso y lo que ocurra ahora sabe qué hacer.',
'Un **autómata finito determinista**, o AFD, es eso mismo: unos pocos estados, uno inicial, algunos marcados como de **aceptación** y una regla que dice, para cada estado y símbolo, a qué estado pasar. Exactamente uno.']},
{t:'Paridad: el primer ejemplo',p:[
'Queremos aceptar las palabras binarias con un número **par** de unos. ¿Qué hay que recordar? No cuántos llevamos, solo si son pares o impares. Dos estados bastan.',
{figura:fa13Automata({titulo:'Autómata con dos estados, P e I. El 0 deja en el mismo estado y el 1 cambia de uno a otro. P es inicial y de aceptación',estados:{P:[190,125],I:[390,125]},inicial:'P',acepta:['P'],trans:[['P','P','0'],['I','I','0'],['P','I','1',18],['I','P','1',18]],alto:190}),pie:'P: par. I: impar. El doble círculo indica aceptación.'},
'La palabra se acepta si, **después de leerla entera**, el estado es de aceptación. Pasar por él a mitad de camino no cuenta. La palabra vacía se acepta aquí porque el estado inicial acepta: cero es par.']},
{t:'Cómo se diseña uno',p:[
{pasos:[['Pregunta qué hay que recordar','Imagina que lees la palabra por una rendija y te interrumpen. ¿Qué necesitas saber de lo anterior para poder terminar?'],['Un estado por cada situación distinta','Ponles nombre con significado, no q₁ y q₂.'],['Completa todas las flechas','Desde cada estado, una por símbolo. Si algo ya no tiene arreglo, llévalo a un estado **trampa** del que no se sale.'],['Marca los de aceptación y prueba','Incluye la palabra vacía y las más cortas.']]}]},
{t:'Terminar en 01',p:[
'¿Qué hay que recordar para saber si una palabra termina en 01? Cuánto del final buscado llevamos: nada, un 0, o el 01 completo. Tres estados.',
{figura:fa13Automata({titulo:'Autómata que acepta las palabras terminadas en 01, con los estados nada, 0 y 01',estados:{nada:[110,95],'0':[285,95],'01':[460,95]},inicial:'nada',acepta:['01'],trans:[['nada','nada','1'],['nada','0','0'],['0','0','0'],['0','01','1',16],['01','0','0',16],['01','nada','1',62]],alto:190}),pie:'Desde 01, si llega un 0 puede empezar otro final. Si llega un 1, se vuelve a empezar.'}]},
{t:'Lo que no cabe',p:[
'Considera las palabras con n ceros seguidos de n unos: 01, 0011, 000111… Para comprobar una hay que recordar cuántos ceros llevas, y ese número no tiene límite. Con 10 estados, al leer 11 ceros has pasado dos veces por el mismo. Desde ahí la máquina ya no distingue una cantidad de la otra y se equivocará con alguna.',
'Ese argumento sirve para demostrar que un lenguaje **no es regular**, es decir, que ningún autómata finito lo reconoce. Para contar sin límite hace falta más memoria, como la pila de [[13.06]].']}
],
formal:[
{n:'AFD',f:'M = (Q, Σ, δ, q₀, F)',d:'Estados, alfabeto, transición, estado inicial y estados de aceptación.'},
{n:'Transición',f:'δ : Q × Σ → Q',d:'Es una función: a cada pareja le corresponde exactamente un estado.'},
{n:'Aceptación',f:'M acepta w si δ*(q₀, w) ∈ F',d:'δ* aplica la transición símbolo a símbolo. δ*(q, ε) = q.'},
{n:'Lema de bombeo',f:'w = xyz con |xy| ≤ p, |y| ≥ 1 y xyⁱz ∈ L para todo i ≥ 0',d:'Todo lenguaje regular lo cumple para las palabras de longitud al menos p. Si uno no lo cumple, no es regular.'}],
ejemplo:{t:'Leer 0101 y 010 con «termina en 01»',p:['Sigue la segunda figura con el dedo.'],
traza:{cab:['Leído','Símbolo','Estado','Si acabara aquí'],filas:[['ε','','nada','rechaza'],['0','0','0','rechaza'],['01','1','01','acepta'],['010','0','0','rechaza'],['0101','1','01','acepta']]},
fin:['0101 se acepta y 010 se rechaza. En el recorrido de 0101 se pasa dos veces por el estado 01, pero solo cuenta el del final.','La lectura da un paso por símbolo. No importa lo larga que sea la palabra: el tiempo es lineal y la memoria, constante.']},
codigo:[{t:'Un simulador para cualquier autómata',p:['La máquina es una tabla. El programa que la ejecuta no cambia nunca.'],
src:String.raw`from itertools import product

def acepta(afd, palabra, ver=False):
    estado = afd["inicial"]
    camino = [estado]
    for s in palabra:
        estado = afd["tabla"][estado][s]
        camino.append(estado)
    if ver:
        print(repr(palabra), " > ".join(camino))
    return estado in afd["finales"]

termina_01 = {
    "inicial": "nada",
    "finales": {"01"},
    "tabla": {
        "nada": {"0": "0", "1": "nada"},
        "0":    {"0": "0", "1": "01"},
        "01":   {"0": "0", "1": "nada"},
    },
}
print(acepta(termina_01, "0101", ver=True))
print(acepta(termina_01, "010", ver=True))
print(acepta(termina_01, "", ver=True))

# Comprobación: todas las palabras de hasta 10 símbolos
fallos = total = 0
for n in range(11):
    for p in product("01", repeat=n):
        w = "".join(p)
        total += 1
        fallos += acepta(termina_01, w) != w.endswith("01")
print(total, "palabras,", fallos, "fallos")

# Múltiplos de 3 en binario: el estado es el resto
multiplo_3 = {
    "inicial": "0", "finales": {"0"},
    "tabla": {str(r): {b: str((2 * r + int(b)) % 3) for b in "01"} for r in range(3)},
}
print([n for n in range(25) if acepta(multiplo_3, bin(n)[2:])])`,
observa:['El último autómata divide números enormes entre 3 con tres estados. Al leer una cifra más, el número pasa de n a 2n + b y el resto se actualiza igual.','Cambia la transición de "01" con 0 a "nada". La comprobación masiva encontrará los fallos.']}],
ejercicios:[
{p:'¿Cuántos estados necesita como mínimo un AFD que acepte las palabras sobre {a} cuya longitud sea múltiplo de 5?',r:5,u:'estados',pista:'¿Qué restos hay que distinguir?',sol:'Uno por resto: 0, 1, 2, 3 y 4. El 0 es inicial y de aceptación.',py:'print(5)'},
{p:'¿Cuántas transiciones tiene un AFD completo con 6 estados y un alfabeto de 4 símbolos?',r:24,u:'transiciones',pista:'Una por cada pareja de estado y símbolo.',sol:'6 × 4 = 24.',py:'print(6*4)'},
{p:'Un autómata lee binario y su estado es el resto entre 5. Empieza en 0 y lee 11011. ¿En qué estado termina?',r:2,pista:'Con cada cifra b, el resto r pasa a (2r + b) mod 5.',sol:'1, 3, 1 (6 mod 5), 3, 2 (7 mod 5). Comprobación: 11011 es 27 y 27 mod 5 = 2.',py:'print(0b11011%5)'}],
reto:{t:'Palabras que contienen 11',p:['Completa la tabla de un AFD que acepte las palabras sobre {0, 1} que **contienen 11** en algún lugar. Usa los estados `"nada"`, `"uno"` y `"visto"`. Después completa `acepta`.'],
plantilla:String.raw`TABLA = {
    "nada":  {"0": "nada", "1": "nada"},
    "uno":   {"0": "nada", "1": "nada"},
    "visto": {"0": "nada", "1": "nada"},
}
INICIAL = "nada"
FINALES = {"visto"}

def acepta(w):
    estado = INICIAL
    return estado in FINALES`,
solucion:String.raw`TABLA = {
    "nada":  {"0": "nada", "1": "uno"},
    "uno":   {"0": "nada", "1": "visto"},
    "visto": {"0": "visto", "1": "visto"},
}
INICIAL = "nada"
FINALES = {"visto"}

def acepta(w):
    estado = INICIAL
    for s in w:
        estado = TABLA[estado][s]
    return estado in FINALES`,
casos:[['acepta("0110")','True'],['acepta("10101")','False'],['acepta("")','False'],['acepta("1")','False'],['all(acepta(bin(n)[2:]) == ("11" in bin(n)[2:]) for n in range(256))','True']],
comentario:'`visto` es un estado del que no se sale, pero de aceptación. Cambiando FINALES por los otros dos estados obtienes el lenguaje contrario: las palabras sin 11.'},
practica:['Los protocolos de red, los semáforos, los menús y los personajes de un videojuego se programan a menudo como máquinas de estados.','Si en tu código hay tres o cuatro variables booleanas que solo tienen sentido en ciertas combinaciones, sustitúyelas por un único estado con nombre.','Los analizadores léxicos de los compiladores son autómatas finitos generados de forma automática, como verás en [[14.02]].'],
errores:[
['Aceptar al pasar por un estado final','Solo cuenta el estado al terminar de leer.'],
['Dejar transiciones sin definir','En un AFD, cada estado necesita una por símbolo. Usa un estado trampa.'],
['Intentar contar sin límite','El número de estados es fijo. Si necesitas recordar un número cualquiera, no hay autómata finito.'],
['Olvidar la palabra vacía','Se acepta si y solo si el estado inicial es de aceptación.']],
test:[
['Con la regla de unos en cantidad par, ¿se acepta 101?',['Sí, tiene dos unos','No, tiene un cero','Solo si empieza en I'],0,'Los dos cambios devuelven al estado par.'],
['¿Qué recuerda un autómata finito de lo que ya ha leído?',['Toda la palabra','Cuántos símbolos de cada tipo','Solo su estado actual'],2,'Toda su memoria es ese estado, elegido entre un número fijo.'],
['¿Cuándo se acepta una palabra?',['Al pasar por primera vez por un estado final','Si el estado tras leerla entera es de aceptación','Si vuelve al estado inicial'],1,'Los estados intermedios no cuentan.'],
['¿Cuál de estos lenguajes NO reconoce ningún autómata finito?',['Palabras que terminan en 01','Números binarios múltiplos de 3','n ceros seguidos de n unos'],2,'Exige recordar una cantidad sin límite.'],
['¿Qué es un estado trampa?',['Uno del que ya no se sale y que rechaza','Uno de aceptación del que no se puede salir','El estado al que se vuelve al empezar'],0,'Recoge las palabras que ya no tienen arreglo.']],
fuentes:[['Autómata finito determinista · Wikipedia','https://es.wikipedia.org/wiki/Aut%C3%B3mata_finito_determinista'],['Teoría de la computación · MIT 18.404J','https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/']]
})

ampliar('13.03',{
minutos:55,
clave:'Un autómata no determinista puede seguir varios caminos a la vez y acepta si alguno llega bien. Es más fácil de diseñar, pero no más potente: siempre hay un autómata normal que hace lo mismo, a veces mucho más grande.',
objetivos:['Trazar todas las ramas de una lectura.','Diseñar autómatas usando la idea de adivinar.','Convertir uno no determinista en determinista.','Explicar la relación entre comodidad y tamaño.'],
requiere:['13.02'],
abre:['13.04','13.06','13.10'],
desarrollo:[
{t:'Varias opciones para el mismo símbolo',p:[
'En un laberinto llegas a un cruce y no sabes por dónde ir. Si pudieras mandar una copia tuya por cada pasillo, bastaría con que **una** encontrara la salida.',
'Un autómata finito **no determinista**, o AFN, hace eso. Desde un estado puede haber varias flechas con el mismo símbolo, o ninguna. También puede haber flechas ε, que se siguen sin leer nada.',
'Una rama sin flecha para el símbolo que llega muere. La palabra se acepta si **al menos una** rama consume toda la entrada y termina en un estado de aceptación.']},
{t:'Diseñar adivinando',p:[
'Queremos las palabras cuyo **penúltimo** símbolo es un 1. Leyendo de izquierda a derecha, no sabes cuál es el penúltimo hasta que acaba. El no determinismo permite «adivinarlo»: en cada 1 una rama apuesta por que es ese y otra sigue leyendo.',
{figura:fa13Automata({titulo:'Autómata no determinista con estados A, B y C. A se queda con 0 y 1 y con 1 también puede ir a B. De B se pasa a C con 0 o 1. C acepta',estados:{A:[120,115],B:[280,115],C:[440,115]},inicial:'A',acepta:['C'],trans:[['A','A','0, 1'],['A','B','1'],['B','C','0, 1']],alto:165}),pie:'De C no sale ninguna flecha: si queda algo por leer, esa apuesta era mala y muere.'}]},
{t:'Cómo se simula: conjuntos de estados',p:[
'No hace falta crear copias ni volver atrás. Lleva el **conjunto** de estados en los que podrías estar. Con cada símbolo, calcula todos los destinos posibles. Al final, mira si en el conjunto hay alguno de aceptación.',
'Con k estados y una palabra de longitud n cuesta del orden de n · k², sin explosión ninguna. Los buscadores de texto rápidos funcionan así.']},
{t:'Construcción de subconjuntos',p:[
'Ese conjunto es el truco para eliminar el no determinismo. Cada conjunto posible se convierte en **un estado** de un AFD nuevo. Como los conjuntos de estados son finitos, el autómata resultante también.',
'Con k estados hay 2^{k} conjuntos. En la práctica se alcanzan pocos, pero hay casos en que la explosión es real. Para «el símbolo número k desde el final es un 1», el AFN necesita k + 1 estados y cualquier AFD al menos 2^{k}: tiene que recordar los últimos k símbolos.']},
{t:'No es azar ni paralelismo real',p:[
'El no determinismo es una forma de **definir**. No se lanza una moneda ni existe una máquina que adivine. Dice «hay un camino que lo consigue».',
'Con autómatas finitos no aporta potencia. En [[13.06]] sí la aporta. Y al hablar de tiempo, saber si aporta algo es la pregunta más famosa de la informática, la de [[13.10]].']}
],
formal:[
{n:'Transición no determinista',f:'δ : Q × (Σ ∪ {ε}) → subconjuntos de Q',d:'El resultado puede ser vacío, de un estado o de varios.'},
{n:'Aceptación',f:'δ*({q₀}, w) ∩ F ≠ ∅',d:'Hay al menos un estado de aceptación entre los alcanzables tras leer w.'},
{n:'Construcción de subconjuntos',f:'δ′(S, a) = ∪ δ(q, a) para q ∈ S',d:'El inicial es {q₀}. Aceptan los conjuntos que contienen algún estado de F. Con flechas ε se añade lo alcanzable sin leer.'},
{n:'Equivalencia',f:'L es reconocido por un AFN ⟺ lo es por un AFD',d:'A cambio de hasta 2^{k} estados.'}],
ejemplo:{t:'¿Es 1 el penúltimo símbolo de 0110?',p:['Se lleva el conjunto de estados posibles, con el autómata de la figura.'],
traza:{cab:['Leído','Símbolo','Estados posibles','Qué ocurre'],filas:[['ε','','{A}','Inicio'],['0','0','{A}','A se queda'],['01','1','{A, B}','Una rama apuesta por este 1'],['011','1','{A, B, C}','La apuesta anterior llega a C, y otra rama apuesta por el nuevo 1'],['0110','0','{A, C}','C muere, B pasa a C']]},
fin:['El conjunto final contiene C, así que se acepta. En efecto, el penúltimo símbolo es un 1.','Tras leer 011 también había una C: el penúltimo de 011 es un 1. Al llegar otro símbolo, esa rama murió y la sustituyó otra.']},
codigo:[{t:'Simular y convertir',p:['La primera función lleva el conjunto de estados. La segunda construye el AFD con los conjuntos que se alcanzan.'],
src:String.raw`from itertools import product

afn = {("A", "0"): {"A"}, ("A", "1"): {"A", "B"},
       ("B", "0"): {"C"}, ("B", "1"): {"C"}}

def paso(afn, S, a):
    return frozenset(q2 for q in S for q2 in afn.get((q, a), ()))

def acepta(afn, inicial, finales, w):
    S = frozenset([inicial])
    for a in w:
        S = paso(afn, S, a)
    return bool(S & finales)

def determinizar(afn, inicial, alfabeto):
    inicio = frozenset([inicial])
    tabla, pendientes = {}, [inicio]
    while pendientes:
        S = pendientes.pop(0)
        if S in tabla:
            continue
        tabla[S] = {a: paso(afn, S, a) for a in alfabeto}
        pendientes.extend(tabla[S][a] for a in alfabeto)
    return tabla

nombre = lambda S: "{" + ",".join(sorted(S)) + "}"
F = frozenset("C")
for S, fila in determinizar(afn, "A", "01").items():
    print(f"{nombre(S):<9}", {a: nombre(T) for a, T in fila.items()},
          "acepta" if S & F else "")

ok = all(acepta(afn, "A", F, "".join(p)) == (n >= 2 and p[-2] == "1")
         for n in range(9) for p in product("01", repeat=n))
print("comprobado:", ok)

def desde_el_final(k):
    # El símbolo k desde el final es un 1
    d = {(0, "0"): {0}, (0, "1"): {0, 1}}
    for i in range(1, k):
        d[(i, "0")] = d[(i, "1")] = {i + 1}
    return d
for k in range(1, 8):
    print(k + 1, "estados en el AFN,", len(determinizar(desde_el_final(k), 0, "01")), "en el AFD")`,
observa:['La tabla del AFD recuerda en realidad los dos últimos símbolos leídos.','La última lista duplica los estados del AFD con cada k. Es la explosión exponencial.']}],
ejercicios:[
{p:'Un AFN tiene 5 estados. ¿Cuántos estados puede tener como máximo el AFD que da la construcción de subconjuntos, contando el conjunto vacío?',r:32,u:'estados',pista:'Subconjuntos de un conjunto de 5.',sol:'2^{5} = 32.',py:'print(2**5)'},
{p:'Con el AFN de la ficha (A, B, C), ¿cuántos estados hay en el conjunto posible tras leer 10111?',r:3,u:'estados',pista:'Solo importan los dos últimos símbolos.',sol:'A está siempre. B está si el último fue 1. C está si el penúltimo fue 1. Con 11 al final están los tres.',py:'S={"A"}\nd={("A","0"):"A",("A","1"):"AB",("B","0"):"C",("B","1"):"C"}\nfor a in "10111": S={r for q in S for r in d.get((q,a),"")}\nprint(len(S))'},
{p:'¿Cuántos estados necesita como mínimo un AFD para «el quinto símbolo desde el final es un 1»?',r:32,u:'estados',pista:'Hay que recordar los cinco últimos.',sol:'2^{5} = 32. Si dos combinaciones de los cinco últimos símbolos compartieran estado, añadiendo los símbolos adecuados se confundirían. El AFN lo hace con 6.',py:'print(2**5)'}],
reto:{t:'Simular con flechas vacías',p:['Escribe `acepta(d, inicial, finales, w)`. `d` asocia parejas `(estado, símbolo)` con conjuntos de destinos. El símbolo `""` representa una flecha ε. Antes de empezar y después de cada símbolo hay que añadir todo lo alcanzable con flechas ε, en uno o en varios saltos.','El autómata de prueba reconoce a*b*.'],
plantilla:String.raw`def cierre(d, S):
    # Añade a S lo alcanzable con flechas vacías
    return set(S)

def acepta(d, inicial, finales, w):
    S = cierre(d, {inicial})
    return bool(S & finales)

AB = {("p", "a"): {"p"}, ("p", ""): {"q"}, ("q", "b"): {"q"}}`,
solucion:String.raw`def cierre(d, S):
    # Añade a S lo alcanzable con flechas vacías
    S = set(S)
    pendientes = list(S)
    while pendientes:
        q = pendientes.pop()
        for r in d.get((q, ""), ()):
            if r not in S:
                S.add(r)
                pendientes.append(r)
    return S

def acepta(d, inicial, finales, w):
    S = cierre(d, {inicial})
    for a in w:
        S = cierre(d, {r for q in S for r in d.get((q, a), ())})
    return bool(S & finales)

AB = {("p", "a"): {"p"}, ("p", ""): {"q"}, ("q", "b"): {"q"}}`,
casos:[['acepta(AB, "p", {"q"}, "aabbb")','True'],['acepta(AB, "p", {"q"}, "")','True'],['acepta(AB, "p", {"q"}, "aba")','False'],['acepta(AB, "p", {"q"}, "b")','True'],['sorted(cierre({(1, ""): {2}, (2, ""): {3, 1}}, {1}))','[1, 2, 3]']],
comentario:'El cierre es un recorrido de grafos. Marcar los estados visitados evita dar vueltas sin fin si las flechas vacías forman un ciclo.'},
practica:['Las expresiones regulares se traducen de forma natural a un AFN. Algunas herramientas lo convierten en AFD y otras lo simulan con conjuntos, como aquí.','Otros motores exploran las ramas de una en una y vuelven atrás. Con ciertos patrones tardan un tiempo exponencial. Ese fallo ha tumbado servicios reales.','Pensar «adivina y comprueba» es útil también fuera de los autómatas: separa encontrar una solución de verificarla.'],
errores:[
['Rechazar porque una rama falla','Basta con que una acepte.'],
['Aceptar porque una rama pasó por un estado final','Debe estar en él al terminar la palabra.'],
['Intercambiar estados finales para obtener el lenguaje contrario','Con un AFN no funciona: una palabra puede tener ramas de los dos tipos. Primero hay que determinizar.'],
['Creer que adivina de verdad','Es una definición. El programa explora el conjunto de posibilidades.']],
test:[
['¿Cuándo acepta un AFN?',['Si todas las ramas consumen la palabra y acaban en un estado final','Si al menos una rama consume la palabra y acaba en un estado final','Si alguna rama pasa por un estado final en algún momento'],1,'Las ramas que fallan no perjudican.'],
['¿Qué puede reconocer un AFN que no pueda un AFD?',['Nada','Los palíndromos','n ceros seguidos de n unos'],0,'Tienen la misma potencia. Solo cambia el tamaño.'],
['En la construcción de subconjuntos, ¿qué representa cada estado del AFD?',['Un único estado del AFN sin sus transiciones ε','Una palabra leída hasta ahí','Un conjunto de estados del AFN'],2,'Son los lugares en los que podría estar la máquina original.'],
['¿Qué pasa con una rama que no tiene flecha para el símbolo leído?',['Vuelve al inicio','Muere','Acepta'],1,'Esa apuesta queda descartada.'],
['¿Cuánto puede crecer el número de estados al determinizar?',['Hasta 2 elevado al número de estados','Como mucho, el doble de los que tenía el AFN','Nunca crece, se queda igual o baja'],0,'Hay lenguajes en los que ese crecimiento es inevitable.']],
fuentes:[['Autómata finito no determinista · Wikipedia','https://es.wikipedia.org/wiki/Aut%C3%B3mata_finito_no_determinista'],['Teoría de la computación · MIT 18.404J','https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/']]
})

ampliar('13.04',{
minutos:55,
clave:'Una expresión regular describe un conjunto de textos con tres operaciones: poner cosas seguidas, elegir y repetir. Describe exactamente lo mismo que puede reconocer un autómata finito. Con eso se busca, se valida y se extrae texto.',
objetivos:['Leer y escribir expresiones con las tres operaciones básicas.','Usar los atajos prácticos de Python.','Distinguir buscar dentro de un texto y validarlo entero.','Saber qué no se puede describir con ellas.'],
requiere:['13.01','13.03'],
abre:['14.02','20.03'],
desarrollo:[
{t:'Tres operaciones',p:[
{tabla:{cab:['Operación','Se escribe','Describe'],filas:[['Concatenación','ab','una a seguida de una b'],['Alternativa','a|b','una a o una b'],['Repetición','a*','cero o más aes'],['Agrupar','(ab)*','ε, ab, abab, …']]}},
'La estrella es la que más fuerza tiene, después va la concatenación y por último la alternativa. `ab*` es una a y varias bes. `a|bc` es a, o bien bc. Si dudas, pon paréntesis.',
'`(0|1)*01` se lee: cualquier cosa hecha con ceros y unos, seguida de 01. Es el lenguaje del autómata de [[13.02]].']},
{t:'Atajos de uso diario',p:[
{tabla:{cab:['Escribes','Significa'],filas:[['a+','una o más'],['a?','cero o una'],['a{2,4}','entre dos y cuatro'],['[abc] o [a-z]','un carácter de esa lista o intervalo'],['[^0-9]','un carácter que no sea cifra'],['\\d, \\w, \\s','cifra, carácter de palabra, espacio'],['.','cualquier carácter menos el salto de línea'],['^ y $','principio y final'],['\\.','un punto de verdad']]}},
'Los tres primeros se pueden escribir con las operaciones básicas: `a+` es `aa*` y `a?` es `(a|ε)`. No añaden potencia, solo comodidad.']},
{t:'Buscar no es validar',p:[
'`re.search` mira si el patrón aparece en algún lugar. `re.match` exige que empiece al principio, pero no que llegue al final. `re.fullmatch` pide que encaje el texto **entero**.',
'Para comprobar que alguien ha escrito cinco cifras, buscar `\\d{5}` acepta `abc1234567`. Hay que usar `fullmatch` o añadir los límites `^` y `$`. El intérprete de esta página no trae `fullmatch`, así que aquí usaremos los límites. Ten en cuenta que `$` también encaja justo antes de un salto de línea final. En tu ordenador, `fullmatch` evita esa sorpresa.']},
{t:'Lo codicioso y lo perezoso',p:[
'Por defecto, las repeticiones toman **todo lo que pueden**. En `<b>uno</b><b>dos</b>`, el patrón `<.*>` se lleva el texto completo. Con `<.*?>` toma lo menos posible y se detiene en el primer cierre. Suele ser más claro aún decir qué no puede aparecer: `<[^>]*>`.']},
{t:'Expresiones, autómatas y sus límites',p:[
'Un resultado de Stephen Kleene, de los años cincuenta, dice que las expresiones regulares y los autómatas finitos describen los **mismos** lenguajes: los regulares. De ahí sus límites. No pueden comprobar paréntesis anidados a cualquier profundidad, porque hace falta contar.',
'Las bibliotecas añaden extras que salen de la teoría, como repetir lo capturado antes. Dan potencia y quitan garantías: algunos patrones pueden tardar un tiempo exponencial. Para HTML, JSON o código, usa un analizador de verdad, como los del bloque 14.']}
],
formal:[
{n:'Definición',f:'∅, ε y a son expresiones; si R y S lo son, también RS, R|S y R*',d:'a es cualquier símbolo del alfabeto.'},
{n:'Significado',f:'L(RS) = L(R)L(S);  L(R|S) = L(R) ∪ L(S);  L(R*) = L(R)*',d:'Cada operación corresponde a una de lenguajes, vistas en [[13.01]].'},
{n:'Teorema de Kleene',f:'expresiones regulares ⟺ autómatas finitos',d:'Hay algoritmos para pasar de una forma a otra en los dos sentidos.'},
{n:'Algunas igualdades',f:'(R*)* = R*      R|R = R      (R|S)T = RT|ST',d:'Sirven para simplificar.'}],
ejemplo:{t:'Construir el patrón de una hora de 24 h',p:['Debe aceptar 00:00 a 23:59 con dos cifras. Empieza por algo sencillo y prueba casos que deberían fallar.'],
traza:{cab:['Intento','Acepta por error','Mejora'],filas:[['`\\d\\d:\\d\\d`','99:99','Limitar los minutos'],['`\\d\\d:[0-5]\\d`','29:30','Limitar las horas'],['`[0-2]\\d:[0-5]\\d`','25:10','Separar los casos 0 a 19 y 20 a 23'],['`([01]\\d|2[0-3]):[0-5]\\d`','«a las 12:301» si solo se busca','Añadir los límites'],['`^([01]\\d|2[0-3]):[0-5]\\d$`','nada','Terminado']]},
fin:['Los paréntesis de la alternativa son necesarios. Sin ellos, `[01]\\d|2[0-3]:[0-5]\\d` significaría «una hora de 00 a 19 sin minutos, o una de 20 a 23 con minutos».']},
codigo:[{t:'Validar, extraer y contar',p:['La `r` delante del texto evita que Python interprete las barras invertidas. Escríbela siempre en los patrones.'],
src:String.raw`import re

HORA = r"^([01]\d|2[0-3]):[0-5]\d$"
for t in ["09:30", "23:59", "24:00", "9:30", "12:301"]:
    print(f"{t:<8}", bool(re.match(HORA, t)))

registro = """09:12 salida Río 12.5 km
10:47 llegada Puerto 34 km
11:05 aviso sin batería
12:30 llegada Costa 8.25 km"""

print(re.findall(r"\d+(?:\.\d+)? km", registro))
for linea in registro.split("\n"):
    m = re.match(r"^(\d\d:\d\d) (\w+) (.*) (\d+(?:\.\d+)?) km$", linea)
    if m:
        hora, tipo, lugar, km = m.groups()
        print(hora, tipo, lugar, float(km))
    else:
        print("sin distancia:", linea)

texto = "<b>uno</b><b>dos</b>"
print(re.findall(r"<.*>", texto))
print(re.findall(r"<[^>]*>", texto))`,
observa:['`(?:…)` agrupa sin guardar lo encontrado. Con un paréntesis normal, `findall` devolvería solo ese trozo.','Cambia `^` y `$` de HORA y mira qué hora incorrecta empieza a aceptarse.']}],
ejercicios:[
{p:'¿Cuántas palabras de longitud 4 describe `(a|b)*aa`?',r:4,u:'palabras',pista:'Las dos últimas letras están fijadas.',sol:'Quedan dos posiciones libres con dos opciones cada una: 2² = 4.',py:'import re,itertools\nprint(sum(bool(re.fullmatch("(a|b)*aa","".join(p))) for p in itertools.product("ab",repeat=4)))'},
{p:'¿Cuántas palabras de longitud 5 describe `a*b*`?',r:6,u:'palabras',pista:'Elige cuántas aes hay al principio.',sol:'De 0 a 5 aes, y el resto bes: aaaaa, aaaab, …, bbbbb. Son 6.',py:'import re,itertools\nprint(sum(bool(re.fullmatch("a*b*","".join(p))) for p in itertools.product("ab",repeat=5)))'},
{p:'¿Cuántos resultados da `re.findall(r"\\d+", "3 de 12, 7.5 y 2030")`?',r:5,pista:'El punto no es una cifra.',sol:'3, 12, 7, 5 y 2030. El decimal 7.5 se parte en dos.',py:'import re\nprint(len(re.findall(r"\\d+","3 de 12, 7.5 y 2030")))'}],
reto:{t:'Matrículas y duraciones',p:['Escribe dos funciones. `matricula(t)` dice si t es una matrícula española actual en forma compacta: cuatro cifras y tres consonantes mayúsculas, sin vocales, Ñ ni Q. `minutos(t)` convierte textos como `"1h30m"`, `"45m"` o `"2h"` en minutos y devuelve `None` si el formato no es válido.'],
plantilla:String.raw`import re

def matricula(t):
    return bool(re.search(r"\d", t))

def minutos(t):
    m = re.match(r"^(\d+)m$", t)
    if not m:
        return None
    return int(m.group(1))`,
solucion:String.raw`import re

def matricula(t):
    return bool(re.match(r"^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$", t))

def minutos(t):
    m = re.match(r"^(\d+)h$", t)
    if m:
        return int(m.group(1)) * 60
    m = re.match(r"^(\d+)m$", t)
    if m:
        return int(m.group(1))
    m = re.match(r"^(\d+)h(\d+)m$", t)
    if m:
        return int(m.group(1)) * 60 + int(m.group(2))
    return None`,
casos:[['matricula("1234BCD")','True'],['matricula("1234ABC")','False'],['matricula("X1234BCD")','False'],['minutos("1h30m")','90'],['[minutos(t) for t in ["45m", "2h", "", "h30m", "10"]]','[45, 120, None, None, None]']],
comentario:'Un solo patrón, `^(?:(\\d+)h)?(?:(\\d+)m)?$`, casi sirve. Acepta también el texto vacío, y habría que descartarlo aparte. Tres patrones claros se leen mejor.'},
practica:['Los editores permiten buscar y reemplazar con expresiones regulares. Con `(\\w+), (\\w+)` y el reemplazo `\\2 \\1` cambias «García, Ana» por «Ana García» en todo un archivo.','No valides correos con un patrón enorme. Comprueba que hay algo a cada lado de una arroba y envía un mensaje de confirmación.','Guarda con cada patrón una lista de textos que deben pasar y otra de los que no. Es la mejor documentación.'],
errores:[
['Olvidar los límites al validar','El patrón encaja en un trozo y se acepta basura alrededor.'],
['Escribir . por un punto','`3.5` también encaja con 3x5. Se escribe `3\\.5`.'],
['Usar .* sin pensar','Se lleva más de lo esperado. Di qué caracteres permites.'],
['Repetir dentro de una repetición','Patrones como `(a+)+$` pueden bloquear algunos motores con textos cortos que no encajan.']],
test:[
['¿Qué palabra pertenece a (0|1)*01?',['1101','110','ε'],0,'Es 11 seguido de 01.'],
['¿Qué describe `ab*`?',['Cero o más repeticiones del par ab','Una a seguida de cero o más bes','Una a seguida de una o más bes'],1,'La estrella solo afecta a la b.'],
['¿Qué función comprueba que el texto entero encaja?',['re.search','re.findall','re.fullmatch'],2,'Las otras aceptan que sobre texto.'],
['¿Qué NO se puede describir con una expresión regular clásica?',['Textos con un número par de letras','Paréntesis anidados a cualquier profundidad','Textos que no contienen ninguna vocal'],1,'Hay que recordar cuántos siguen abiertos, sin límite.'],
['¿Qué relación hay entre expresiones regulares y autómatas finitos?',['Describen los mismos lenguajes','Las expresiones son más potentes','Los autómatas son más potentes'],0,'Es el teorema de Kleene.']],
fuentes:[['Expresiones regulares · Guía de Python','https://docs.python.org/es/3/howto/regex.html'],['Expresión regular · Wikipedia','https://es.wikipedia.org/wiki/Expresi%C3%B3n_regular']]
})

ampliar('13.05',{
minutos:55,
clave:'Una gramática es un conjunto de reglas para construir textos sustituyendo símbolos. Como una regla puede mencionarse a sí misma, describe estructuras anidadas, justo lo que las expresiones regulares no alcanzan. Con gramáticas se definen los lenguajes de programación.',
objetivos:['Derivar una palabra a partir de unas reglas.','Dibujar el árbol de una derivación.','Detectar una gramática ambigua y corregirla.','Escribir una gramática para un lenguaje sencillo.'],
requiere:['13.01','13.04','03.05'],
abre:['13.06','14.01','14.03'],
desarrollo:[
{t:'Reglas de sustitución',p:[
'Piensa en una frase: «sujeto verbo complemento». No es todavía una frase, es un esquema. Se completa sustituyendo cada pieza: el sujeto por «la ciclista», el verbo por «sube» y así hasta que solo quedan palabras.',
'Una **gramática** formaliza eso. Los símbolos que hay que sustituir son **no terminales** y se escriben con mayúscula. Los definitivos son **terminales**. Cada regla, o **producción**, dice por qué se puede cambiar un no terminal. Se empieza por el **símbolo inicial**, normalmente S.']},
{t:'La recursión hace la magia',p:[
'Con dos reglas, S → aSb y S → ε, se describen infinitas palabras: ε, ab, aabb, aaabbb… Cada uso de la primera añade una a y una b **a la vez**, una a cada lado. Por eso siempre hay las mismas.',
'Este lenguaje no era regular. La gramática no cuenta: garantiza la igualdad por la forma en que construye.']},
{t:'El árbol de derivación',p:[
'Una derivación se dibuja como un árbol: el inicial arriba, cada sustitución como sus hijos y los terminales en las hojas. Leídas de izquierda a derecha, las hojas dan la palabra.',
{figura:faGrafo({titulo:'Árbol de derivación de aabb: S con hijos a, S y b; el S interior con hijos a, S y b; el último S con hijo épsilon',nodos:{S:[280,30],a:[180,95],'S ':[280,95],b:[380,95],'a ':[180,160],'S  ':[280,160],'b ':[380,160],'ε':[280,225]},aristas:[['S','a'],['S','S '],['S','b'],['S ','a '],['S ','S  '],['S ','b '],['S  ','ε']],radio:18,alto:250}),pie:'De izquierda a derecha, las hojas forman a a ε b b, es decir, aabb.'},
'El árbol importa porque expresa la **estructura**. En un programa dice qué se calcula antes.']},
{t:'Ambigüedad',p:[
'La gramática E → E + E | E * E | n parece describir bien las sumas y productos. Pero `n + n * n` tiene dos árboles: uno hace primero el producto y otro la suma. Si una palabra tiene más de un árbol, la gramática es **ambigua**.',
'Para un ordenador es inaceptable: 2 + 3 * 4 debe valer 14 siempre. Se arregla con un nivel por prioridad.',
{codigo:'E → E + T | T        (expresión: sumas de términos)\nT → T * F | F        (término: productos de factores)\nF → ( E ) | n        (factor: un número o un paréntesis)'},
'Ahora un producto nunca puede contener una suma sin paréntesis, y solo queda un árbol. Además, al poner la repetición a la izquierda, `8 - 3 - 2` se agruparía como `(8 - 3) - 2`.']},
{t:'La jerarquía de Chomsky',p:[
'Según cómo sean las reglas se obtienen familias cada vez más amplias. Las de esta ficha son **independientes del contexto**: a la izquierda de la flecha hay un único no terminal.',
{tabla:{cab:['Familia','Máquina que la reconoce','Ejemplo'],filas:[['Regular','Autómata finito','Palabras que terminan en 01'],['Independiente del contexto','Autómata de pila','aⁿbⁿ, paréntesis'],['Sensible al contexto','Máquina de Turing con cinta limitada','aⁿbⁿcⁿ'],['Recursivamente enumerable','Máquina de Turing','Programas que terminan']]}}]}
],
formal:[
{n:'Gramática',f:'G = (N, Σ, P, S)',d:'No terminales, terminales, producciones y símbolo inicial.'},
{n:'Paso de derivación',f:'αAβ ⇒ αγβ si A → γ ∈ P',d:'Se sustituye un no terminal sin mirar lo que tiene alrededor.'},
{n:'Lenguaje generado',f:'L(G) = {w ∈ Σ* : S ⇒* w}',d:'⇒* significa en cero o más pasos.'},
{n:'Árboles de n + n + … con k operadores',f:'número de Catalan: (2k)! / (k! (k + 1)!)',d:'1, 2, 5, 14, 42… Es lo que crece la ambigüedad de E → E + E | n.'}],
ejemplo:{t:'Derivar n + n * n con la gramática por niveles',p:['En cada paso se sustituye el no terminal de más a la izquierda.'],
traza:{cab:['Paso','Regla','Queda'],filas:[['0','','E'],['1','E → E + T','E + T'],['2','E → T','T + T'],['3','T → F','F + T'],['4','F → n','n + T'],['5','T → T * F','n + T * F'],['6','T → F','n + F * F'],['7','F → n','n + n * F'],['8','F → n','n + n * n']]},
fin:['La suma se eligió en el primer paso, así que está en la raíz del árbol y se calcula **la última**. El producto queda dentro de su operando derecho.','¿Se podría haber empezado con el producto? No: la única forma de llegar a un * es desde T, y desde T no se obtiene una suma sin paréntesis.']},
codigo:[{t:'Generar y contar árboles',p:['La primera función genera todas las palabras cortas de una gramática. La segunda cuenta de cuántas formas se puede obtener una palabra, y así detecta la ambigüedad.'],
src:String.raw`from functools import lru_cache

def generar(reglas, inicial, maximo):
    resultado, vistos, pendientes = set(), {inicial}, [inicial]
    while pendientes:
        forma = pendientes.pop()
        i = next((i for i, c in enumerate(forma) if c in reglas), None)
        if i is None:
            resultado.add(forma)
            continue
        for lado in reglas[forma[i]]:
            nueva = forma[:i] + lado + forma[i + 1:]
            fijos = sum(c not in reglas for c in nueva)
            if fijos <= maximo and nueva not in vistos:
                vistos.add(nueva)
                pendientes.append(nueva)
    return sorted(resultado, key=lambda w: (len(w), w))

print(generar({"S": ["aSb", ""]}, "S", 8))
print(generar({"S": ["(S)S", ""]}, "S", 6))

def arboles(reglas, inicial, w):
    @lru_cache(None)
    def simbolo(X, i, j):
        if X not in reglas:
            return 1 if w[i:j] == X else 0
        return sum(serie(lado, i, j) for lado in reglas[X])
    @lru_cache(None)
    def serie(lado, i, j):
        if len(lado) == 1:
            return simbolo(lado, i, j)
        return sum(simbolo(lado[0], i, k) * serie(lado[1:], k, j)
                   for k in range(i + 1, j - len(lado) + 2))
    return simbolo(inicial, 0, len(w))

ambigua = {"E": ["E+E", "E*E", "n"]}
niveles = {"E": ["E+T", "T"], "T": ["T*F", "F"], "F": ["(E)", "n"]}
for w in ["n", "n+n*n", "n+n+n+n", "n*n+n*n+n"]:
    print(f"{w:<11} ambigua {arboles(ambigua, 'E', w):>3}   niveles {arboles(niveles, 'E', w)}")`,
observa:['La gramática por niveles da siempre un único árbol.','La segunda gramática genera los paréntesis equilibrados. Añade la opción `"[S]S"` y aparecerán también corchetes.']}],
ejercicios:[
{p:'Con S → aSb y S → ε, ¿cuántos pasos de derivación hacen falta para obtener aaaabbbb?',r:5,u:'pasos',pista:'No olvides el último paso.',sol:'Cuatro veces la primera regla y una vez S → ε.',py:'print(4+1)'},
{p:'Con la gramática S → (S)S | ε, ¿cuántas palabras distintas de longitud 6 se generan?',r:5,u:'palabras',pista:'Son los paréntesis equilibrados con tres parejas.',sol:'((())), (()()), (())(), ()(()) y ()()(). Es el número de Catalan de 3.',py:'import math\nprint(math.factorial(6)//(math.factorial(3)*math.factorial(4)))'},
{p:'Con E → E + E | n, ¿cuántos árboles distintos tiene n + n + n + n + n?',r:14,u:'árboles',pista:'Hay cuatro operadores.',sol:'El número de Catalan de 4 es 8! / (4! · 5!) = 40.320 / 2.880 = 14.',py:'import math\nprint(math.factorial(8)//(math.factorial(4)*math.factorial(5)))'}],
reto:{t:'Una gramática de palíndromos',p:['Escribe en `REGLAS` una gramática cuyo lenguaje sean todos los palíndromos sobre {a, b}, incluidos la palabra vacía y los de longitud impar. Usa solo el no terminal `S`. La función `genera(w)` ya está escrita y comprueba si tu gramática produce w.'],
plantilla:String.raw`REGLAS = {"S": ["aS", ""]}

def genera(w, forma="S"):
    i = forma.find("S")
    if i < 0:
        return forma == w
    if len(forma) - forma.count("S") > len(w) or len(forma) > len(w) + 3:
        return False
    if not w.startswith(forma[:i]):
        return False
    return any(genera(w, forma[:i] + r + forma[i + 1:]) for r in REGLAS["S"])

def todas(n):
    return [""] if n == 0 else [x + c for x in todas(n - 1) for c in "ab"]`,
solucion:String.raw`REGLAS = {"S": ["aSa", "bSb", "a", "b", ""]}

def genera(w, forma="S"):
    i = forma.find("S")
    if i < 0:
        return forma == w
    if len(forma) - forma.count("S") > len(w) or len(forma) > len(w) + 3:
        return False
    if not w.startswith(forma[:i]):
        return False
    return any(genera(w, forma[:i] + r + forma[i + 1:]) for r in REGLAS["S"])

def todas(n):
    return [""] if n == 0 else [x + c for x in todas(n - 1) for c in "ab"]`,
casos:[['genera("abba")','True'],['genera("aba")','True'],['genera("")','True'],['genera("ab")','False'],['all(genera(w) == (w == w[::-1]) for n in range(6) for w in todas(n))','True']],
comentario:'Cada regla añade la misma letra en los dos extremos. Las tres últimas opciones deciden qué queda en el centro.'},
practica:['La documentación de Python incluye la gramática completa del lenguaje. Los manuales de otros lenguajes también, a menudo en la notación BNF, que es esta misma con otros signos.','Hay herramientas que reciben una gramática y generan el programa que la analiza.','Los formatos de datos, como JSON, se definen con gramáticas muy cortas. La de JSON cabe en una página.'],
errores:[
['Detenerse con un no terminal pendiente','aaSbb no es una palabra del lenguaje. Falta sustituir S.'],
['Olvidar la regla que termina','Con solo S → aSb no se obtiene ninguna palabra.'],
['Creer que dos derivaciones son siempre ambigüedad','Cambiar el orden de los pasos no importa. Es ambigua si cambia el árbol.'],
['Describir igualdad con repeticiones separadas','S → AB, A → aA | ε, B → bB | ε da a*b*, donde las cantidades no tienen por qué coincidir.']],
test:[
['Usas S → aSb dos veces y después S → ε. ¿Qué obtienes?',['aabb','abab','aSb'],0,'aSb, aaSbb, aabb.'],
['¿Cuándo es ambigua una gramática?',['Si dos reglas distintas empiezan por el mismo símbolo','Si alguna palabra tiene dos árboles distintos','Si genera infinitas palabras'],1,'La estructura, y con ella el significado, quedaría sin decidir.'],
['¿Por qué separar E, T y F en la gramática de expresiones?',['Para que la suma se calcule antes que el producto si no hay paréntesis','Para que la gramática tenga menos reglas en total','Para que el producto quede por debajo de la suma en el árbol'],2,'Cada nivel es una prioridad.'],
['¿Qué puede describir una gramática y no una expresión regular?',['Paréntesis anidados','Palabras que empiezan por a','Números de tres cifras'],0,'La recursión empareja cada apertura con su cierre.'],
['¿Qué son los terminales?',['Los símbolos que aún hay que sustituir','Las reglas sin salida','Los símbolos que forman la palabra final'],2,'La derivación acaba cuando solo quedan terminales.']],
fuentes:[['Gramática libre de contexto · Wikipedia','https://es.wikipedia.org/wiki/Gram%C3%A1tica_libre_de_contexto'],['Especificación completa de la gramática · Python','https://docs.python.org/es/3/reference/grammar.html']]
})

ampliar('13.06',{
minutos:50,
clave:'Al darle una pila a un autómata, puede recordar cuántas cosas ha dejado abiertas y en qué orden. Es justo lo que hace falta para paréntesis, etiquetas o bloques de código. Reconoce exactamente los lenguajes de las gramáticas de la ficha anterior.',
objetivos:['Seguir la configuración de un autómata de pila.','Diseñar uno para lenguajes con emparejamientos.','Relacionarlo con las gramáticas.','Reconocer cuándo una sola pila no basta.'],
requiere:['13.02','13.05','11.04'],
abre:['13.07','14.03'],
desarrollo:[
{t:'Lo que le faltaba al autómata finito',p:[
'Un autómata finito no puede comprobar que hay tantos cierres como aperturas, porque el número no tiene límite y sus estados sí. Añadámosle una **pila**: memoria ilimitada, pero de la que solo se ve la cima.',
'En cada paso, un **autómata de pila** mira tres cosas: su estado, el símbolo que llega y la cima. Con eso decide a qué estado pasa y qué pone o quita de la pila.']},
{t:'Paréntesis: el diseño',p:[
{lista:['Llega `(`: apila una marca.','Llega `)`: si hay una marca, la quita. Si la pila está vacía, rechaza.','Se acaba la palabra: acepta solo si la pila está vacía.']},
'Las dos comprobaciones son necesarias. `)(` tiene las cantidades correctas y falla la segunda regla. `(()` no viola ninguna durante la lectura y falla al final.',
'Con un único tipo de paréntesis la pila solo contiene marcas iguales, así que un contador haría lo mismo. Con varios tipos ya no: en `([)]` importa **qué** se abrió el último.']},
{t:'Marcar el cambio: ceros y unos',p:[
'Para n ceros seguidos de n unos hacen falta dos estados. En el primero se apila por cada 0. Con el primer 1 se pasa al segundo, en el que cada 1 quita una marca y un 0 ya no está permitido.',
{figura:fa13Automata({titulo:'Autómata de pila con dos estados. En ceros, cada 0 apila. Al llegar un 1 se desapila y se pasa a unos. En unos, cada 1 desapila',estados:{ceros:[190,115],unos:[410,115]},inicial:'ceros',acepta:['ceros','unos'],R:31,trans:[['ceros','ceros','0: apila'],['ceros','unos','1: desapila'],['unos','unos','1: desapila']],alto:165}),pie:'Acepta si al terminar la pila está vacía. Un 1 con la pila vacía o un 0 en el segundo estado hacen rechazar.'}]},
{t:'Aquí el no determinismo sí cuenta',p:[
'Para los palíndromos de longitud par, como 0110, la idea es apilar la primera mitad y compararla con la segunda. El problema es saber **dónde está la mitad**. Leyendo de izquierda a derecha no hay forma de saberlo.',
'Un autómata de pila no determinista lo adivina: en cada posición, una rama apuesta por que ya ha llegado. Se puede demostrar que ninguno determinista reconoce este lenguaje. Con los autómatas finitos las dos versiones eran equivalentes. Con pila, no.',
'Los lenguajes de programación se diseñan para que baste la versión determinista, que analiza el programa en un tiempo lineal.']},
{t:'Una pila no lo resuelve todo',p:[
'Para comprobar n ceros, n unos y n doses seguidos, la pila sirve para igualar los ceros con los unos. Pero al hacerlo se vacía, y ya no queda nada con que comparar los doses. Ese lenguaje no es independiente del contexto.',
'Con **dos** pilas, en cambio, se puede simular cualquier algoritmo. Es el salto a la máquina de Turing de [[13.07]].']}
],
formal:[
{n:'Autómata de pila',f:'M = (Q, Σ, Γ, δ, q₀, Z₀, F)',d:'Γ es el alfabeto de la pila y Z₀ la marca del fondo.'},
{n:'Configuración',f:'(estado, entrada pendiente, pila)',d:'Describe por completo el momento de la ejecución.'},
{n:'Equivalencia',f:'L tiene un autómata de pila ⟺ L tiene una gramática independiente del contexto',d:'La versión no determinista. Las deterministas reconocen una parte estricta.'},
{n:'Fuera de alcance',f:'{0ⁿ1ⁿ2ⁿ : n ≥ 0} no es independiente del contexto',d:'Se demuestra con una variante del lema de bombeo.'}],
ejemplo:{t:'Seguir ([])[ y ([)]',p:['La cima está a la derecha. Se apila cada apertura y se compara en cada cierre.'],
traza:{cab:['Palabra','Leído','Pila','Situación'],filas:[['([])[','(','(','sigue'],['','([','( [','sigue'],['','([]','(','la pareja coincide'],['','([])','vacía','la pareja coincide'],['','([])[','[','fin con pila no vacía: rechaza'],['([)]','([','( [','sigue'],['','([)','( [','la cima es [ y llega ): rechaza']]},
fin:['En la segunda palabra se rechaza sin terminar de leer. Un editor de código usa ese momento exacto para señalar el error donde está.']},
codigo:[{t:'Tres reconocedores',p:['El último es no determinista: prueba todas las mitades posibles, que es lo que haría la máquina al adivinar.'],
src:String.raw`from itertools import product

def ceros_unos(w):
    estado, pila = "ceros", []
    for s in w:
        if s == "0":
            if estado == "unos":
                return False
            pila.append("X")
        else:
            estado = "unos"
            if not pila:
                return False
            pila.pop()
    return not pila

print([w for w in ["", "01", "0011", "001", "0101", "10"] if ceros_unos(w)])

def parentesis(w):
    pareja, pila = {")": "(", "]": "["}, []
    for i, s in enumerate(w):
        if s in "([":
            pila.append(s)
        elif not pila or pila.pop() != pareja[s]:
            return f"falla en la posición {i}"
    return "acepta" if not pila else f"quedan {len(pila)} sin cerrar"

for w in ["([])[", "([)]", "([][])"]:
    print(w, parentesis(w))

def palindromo_par(w):
    pila = []
    for mitad in range(len(w) + 1):
        # Rama que apuesta por que la mitad es esta
        p = pila[:]
        if all(p and p.pop() == s for s in w[mitad:]) and not p:
            return True
        if mitad < len(w):
            pila.append(w[mitad])
    return False

ok = all(palindromo_par(w) == (w == w[::-1] and len(w) % 2 == 0)
         for n in range(9) for w in ("".join(p) for p in product("01", repeat=n)))
print("palíndromos pares:", ok)`,
observa:['En `ceros_unos`, quita la comprobación del estado. Aceptará `0101`: las cantidades cuadran y el orden no.','`palindromo_par` puede costar O(n²) porque recorre varias ramas.']}],
ejercicios:[
{p:'Al leer 00001111 con el autómata de ceros y unos, ¿cuántas marcas tiene la pila después del sexto símbolo?',r:2,u:'marcas',pista:'Cuatro entran y después salen.',sol:'Tras cuatro ceros hay 4. El quinto y el sexto símbolo quitan una cada uno: quedan 2.',py:'print(4-2)'},
{p:'¿Cuántas palabras de longitud 4 sobre los símbolos ( y ) están equilibradas?',r:2,u:'palabras',pista:'De las 16 posibles.',sol:'(()) y ()(). De las 16, solo 6 tienen dos de cada tipo, y de esas, 2 no cierran antes de abrir.',py:'from itertools import product\ndef ok(w):\n    n=0\n    for c in w:\n        n+=1 if c=="(" else -1\n        if n<0:return False\n    return n==0\nprint(sum(ok(w) for w in product("()",repeat=4)))'},
{p:'Un autómata de pila lee xⁿ y dobla: por cada x apila dos marcas y por cada y quita una. Para que la pila acabe vacía con 7 equis, ¿cuántas íes griegas deben llegar?',r:14,pista:'Dos marcas por equis.',sol:'2 × 7 = 14. El lenguaje es n equis seguidas de 2n íes griegas.',py:'print(7*2)'}],
reto:{t:'Etiquetas bien anidadas',p:['Escribe `bien_formado(tokens)`. Recibe una lista de etiquetas como `["<a>", "<b>", "</b>", "</a>"]`. Devuelve `True` si todas se cierran en el orden correcto. Las que acaban en `/>`, como `"<br/>"`, se cierran solas.'],
plantilla:String.raw`def bien_formado(tokens):
    abiertas = 0
    for t in tokens:
        abiertas += -1 if t.startswith("</") else 1
    return abiertas == 0`,
solucion:String.raw`def bien_formado(tokens):
    pila = []
    for t in tokens:
        if t.endswith("/>"):
            continue
        if t.startswith("</"):
            if not pila or pila.pop() != t[2:-1]:
                return False
        else:
            pila.append(t[1:-1])
    return not pila`,
casos:[['bien_formado(["<a>", "<b>", "</b>", "</a>"])','True'],['bien_formado(["<a>", "<b>", "</a>", "</b>"])','False'],['bien_formado(["<p>", "<br/>", "</p>"])','True'],['bien_formado(["</p>", "<p>"])','False'],['bien_formado(["<p>"])','False']],
comentario:'La plantilla solo contaba. Aceptaba etiquetas cruzadas y cierres antes de abrir. Es la diferencia entre un contador y una pila.'},
practica:['Los editores resaltan la pareja del paréntesis en el que está el cursor con este algoritmo.','El sangrado de Python también usa una pila. Al aumentar el margen se apila y al reducirlo se desapila hasta encontrar uno igual. Si no hay ninguno, da error de sangrado.','Al validar un formato anidado que llega de internet, limita la profundidad. Un archivo con un millón de aperturas puede agotar la memoria.'],
errores:[
['Mirar solo la cantidad','El orden y el tipo también importan.'],
['Aceptar sin comprobar la pila al final','Quedan aperturas pendientes.'],
['Leer debajo de la cima','No está permitido. Si lo necesitas, el lenguaje quizá no sea independiente del contexto.'],
['Dar por hecho que determinista y no determinista equivalen','Con pila no es cierto.']],
test:[
['¿Por qué se rechaza `)(`?',['Porque tiene distinto número de aperturas y de cierres','Porque el primer cierre no tiene ninguna apertura','Porque la pila acaba llena'],1,'La pila está vacía cuando llega el cierre.'],
['¿Qué parte de la pila ve el autómata?',['Solo la cima','Todos sus elementos','El fondo'],0,'Para ver lo de debajo hay que quitar lo de encima.'],
['¿Qué lenguajes reconocen los autómatas de pila no deterministas?',['Solo los regulares, igual que los finitos','Los independientes del contexto','Todos los que reconoce un ordenador'],1,'Los mismos que describen esas gramáticas.'],
['¿Qué lenguaje no se puede reconocer con una pila?',['Paréntesis equilibrados','n ceros y n unos','n ceros, n unos y n doses'],2,'La pila se gasta con la primera comparación.'],
['¿Para qué se necesita adivinar en los palíndromos pares?',['Para saber dónde está la mitad','Para elegir el alfabeto','Para vaciar la pila'],0,'Leyendo de izquierda a derecha no se sabe hasta el final.']],
fuentes:[['Autómata con pila · Wikipedia','https://es.wikipedia.org/wiki/Aut%C3%B3mata_con_pila'],['Teoría de la computación · MIT 18.404J','https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/']]
})

ampliar('13.07',{
minutos:60,
clave:'Una máquina de Turing es un autómata con una cinta en la que puede leer, escribir y moverse en los dos sentidos. Es muy lenta y muy simple, y aun así puede calcular todo lo que calcula cualquier ordenador. Por eso sirve para estudiar los límites de todos a la vez.',
objetivos:['Seguir la ejecución de una tabla de transiciones.','Diseñar máquinas pequeñas.','Explicar la tesis de Church y Turing.','Entender qué es una máquina universal.'],
requiere:['13.02','13.06'],
abre:['13.08','13.09','24.02'],
desarrollo:[
{t:'Lápiz, papel y una regla fija',p:[
'En 1936, antes de los ordenadores, Alan Turing se preguntó qué hace una persona cuando calcula siguiendo unas instrucciones. Mira un símbolo del papel, decide según lo que tenga en mente, escribe algo y pasa a mirar otro lugar.',
'Eso es una **máquina de Turing**. Tiene una **cinta** dividida en casillas, sin límite de longitud. Un **cabezal** está sobre una casilla. Y un número finito de **estados**. La cinta empieza con la entrada escrita y el resto en blanco, que aquí escribimos con `_`.']},
{t:'Una transición',p:[
'Cada regla dice: en este estado y leyendo este símbolo, **escribe** otro, **muévete** una casilla a izquierda (I) o derecha (D) y **pasa** a otro estado. Si llega al estado de parada, termina.',
{tabla:{cab:['Estado','Lee','Escribe','Mueve','Pasa a'],filas:[['avanza','1','1','D','avanza'],['avanza','_','1','D','fin']],pie:'Suma uno en unario: 111 pasa a 1111.'}},
'La diferencia con el autómata de pila es que puede volver a cualquier casilla sin borrar las demás. La cinta es a la vez entrada, memoria y salida.']},
{t:'Un ejemplo con vuelta: sumar uno en binario',p:[
'Para sumar 1 a 1011 a mano, empiezas por la derecha. Si hay un 1, pones 0 y te llevas una. Al encontrar un 0, pones 1 y acabas.',
{tabla:{cab:['Estado','Lee','Escribe','Mueve','Pasa a'],filas:[['derecha','0 o 1','lo mismo','D','derecha'],['derecha','_','_','I','suma'],['suma','1','0','I','suma'],['suma','0 o _','1','I','fin']]}},
'Con cuatro reglas suma uno a números de cualquier tamaño.']},
{t:'La tesis de Church y Turing',p:[
'Se han propuesto muchos modelos distintos: varias cintas, no determinismo, funciones recursivas, el cálculo lambda, lenguajes como Python. Todos resultan capaces de calcular **exactamente lo mismo**. Cambia la velocidad, no lo que es posible.',
'La **tesis de Church y Turing** afirma que todo lo que se puede calcular con un procedimiento mecánico lo puede hacer una máquina de Turing. No es un teorema, porque «procedimiento mecánico» es una idea informal. Pero en casi un siglo nadie ha encontrado un contraejemplo.',
'Los ordenadores cuánticos tampoco lo son. Pueden ser más rápidos en algunos problemas, pero no resuelven nada que una máquina de Turing no pueda.']},
{t:'La máquina universal',p:[
'La tabla de una máquina es un texto. Se puede escribir en la cinta de otra. Turing diseñó una máquina **universal** que lee la descripción de cualquier otra junto con su entrada y hace lo que ella haría.',
'Es la idea del ordenador de uso general: la máquina es siempre la misma y lo que cambia es el programa, guardado como un dato más. También abre la puerta a programas que analizan otros programas, y a sus límites.']}
],
formal:[
{n:'Máquina de Turing',f:'M = (Q, Σ, Γ, δ, q₀, q_{sí}, q_{no})',d:'Γ es el alfabeto de la cinta. Contiene a Σ y al blanco.'},
{n:'Transición',f:'δ : Q × Γ → Q × Γ × {I, D}',d:'Estado nuevo, símbolo escrito y movimiento.'},
{n:'Tres finales posibles',f:'acepta, rechaza o no se detiene',d:'La tercera opción no existía en los autómatas finitos.'},
{n:'Coste de simular',f:'t pasos con varias cintas → O(t²) con una',d:'Una ralentización polinómica. Por eso la clase P de [[13.10]] no depende del modelo elegido.'}],
ejemplo:{t:'Sumar uno a 1011',p:['El corchete marca la casilla del cabezal. 1011 es 11 en decimal.'],
traza:{cab:['Pasos','Estado','Cinta'],filas:[['0','derecha','[1]011_'],['4','derecha','1011[_]'],['5','suma','101[1]_'],['6','suma','10[1]0_'],['7','suma','1[0]00_'],['8','fin','[1]100_']]},
fin:['El resultado es 1100, que es 12. Con 1111, el estado suma llegaría al blanco de la izquierda y escribiría ahí el 1: 10000. La regla «0 o _» cubre los dos casos.']},
codigo:[{t:'Un simulador de máquinas de Turing',p:['La cinta es un diccionario de posición a símbolo, así que crece hacia los dos lados. El límite de pasos evita quedarse sin fin.'],
src:String.raw`def ejecutar(tabla, entrada, inicio, limite=1000, ver=False):
    cinta = dict(enumerate(entrada))
    pos, estado, pasos = 0, inicio, 0
    while estado not in ("fin", "si", "no") and pasos < limite:
        leido = cinta.get(pos, "_")
        if ver:
            izq, der = min(list(cinta) + [pos]), max(list(cinta) + [pos])
            dibujo = "".join(f"[{cinta.get(i, '_')}]" if i == pos else cinta.get(i, "_")
                             for i in range(izq, der + 1))
            print(f"{pasos:>3} {estado:<8} {dibujo}")
        escribe, mueve, estado = tabla[estado, leido]
        cinta[pos] = escribe
        pos += 1 if mueve == "D" else -1
        pasos += 1
    texto = "".join(cinta[i] for i in sorted(cinta)).strip("_")
    return texto, estado, pasos

suma_uno = {
    ("derecha", "0"): ("0", "D", "derecha"),
    ("derecha", "1"): ("1", "D", "derecha"),
    ("derecha", "_"): ("_", "I", "suma"),
    ("suma", "1"): ("0", "I", "suma"),
    ("suma", "0"): ("1", "I", "fin"),
    ("suma", "_"): ("1", "I", "fin"),
}
print(ejecutar(suma_uno, "1011", "derecha", ver=True))
print(all(int(ejecutar(suma_uno, bin(n)[2:], "derecha")[0], 2) == n + 1
          for n in range(200)))

# n ceros, n unos y n doses: imposible con una sola pila
iguales = {
    ("a", "0"): ("X", "D", "b"), ("a", "Y"): ("Y", "D", "e"), ("a", "_"): ("_", "D", "si"),
    ("b", "0"): ("0", "D", "b"), ("b", "Y"): ("Y", "D", "b"), ("b", "1"): ("Y", "D", "c"),
    ("c", "1"): ("1", "D", "c"), ("c", "Z"): ("Z", "D", "c"), ("c", "2"): ("Z", "I", "d"),
    ("e", "Y"): ("Y", "D", "e"), ("e", "Z"): ("Z", "D", "e"), ("e", "_"): ("_", "D", "si"),
    ("d", "X"): ("X", "D", "a"),
}
for s in "01YZ":
    iguales["d", s] = (s, "I", "d")
for q in "abce":
    for s in "012XYZ_":
        iguales.setdefault((q, s), (s, "D", "no"))
for w in ["012", "001122", "00112", "010122", ""]:
    _, final, pasos = ejecutar(iguales, w, "a")
    print(f"{w!r:<9} {final} en {pasos} pasos")`,
observa:['La última máquina tacha un 0, un 1 y un 2 en cada viaje, cambiándolos por X, Y y Z.','Prueba con una entrada de 10 símbolos de cada. Los pasos crecen con el cuadrado de la longitud.']}],
ejercicios:[
{p:'La máquina de sumar uno en unario recibe 11111. ¿Cuántos pasos da hasta el estado fin?',r:6,u:'pasos',pista:'Pasa por cada 1 y por el primer blanco.',sol:'Cinco pasos sobre los unos y uno más para escribir en el blanco.',py:'print(5+1)'},
{p:'La máquina que suma uno en binario recibe 111. ¿Cuántos pasos da en total?',r:8,u:'pasos',pista:'Ida, vuelta y escritura en el blanco izquierdo.',sol:'3 a la derecha, 1 sobre el blanco, 3 cambiando unos por ceros y 1 para escribir el nuevo 1. El resultado es 1000.',py:'print(3+1+3+1)'},
{p:'Una máquina tiene 5 estados que no son de parada y un alfabeto de cinta de 3 símbolos. ¿Cuántas reglas necesita como máximo su tabla?',r:15,u:'reglas',pista:'Una por pareja de estado y símbolo.',sol:'5 × 3 = 15. Con una tabla tan pequeña se pueden escribir máquinas de comportamiento muy difícil de predecir.',py:'print(5*3)'}],
reto:{t:'Programar en la cinta',p:['Escribe la tabla de una máquina que cambie cada 0 por 1 y cada 1 por 0, y se detenga en el primer blanco. El estado inicial es `"cambia"` y el de parada, `"fin"`. Cada entrada tiene la forma `(estado, leído): (escribe, mueve, estado nuevo)`.','Debe terminar para cualquier entrada, también la vacía.'],
plantilla:String.raw`TABLA = {
    ("cambia", "_"): ("_", "D", "fin"),
}

def ejecutar(entrada, limite=500):
    cinta = dict(enumerate(entrada))
    pos, estado = 0, "cambia"
    for _ in range(limite):
        if estado == "fin":
            return "".join(cinta[i] for i in sorted(cinta)).strip("_")
        leido = cinta.get(pos, "_")
        if (estado, leido) not in TABLA:
            return f"falta la regla de {leido}"
        escribe, mueve, estado = TABLA[estado, leido]
        cinta[pos] = escribe
        pos += 1 if mueve == "D" else -1
    return "no termina"`,
solucion:String.raw`TABLA = {
    ("cambia", "0"): ("1", "D", "cambia"),
    ("cambia", "1"): ("0", "D", "cambia"),
    ("cambia", "_"): ("_", "D", "fin"),
}

def ejecutar(entrada, limite=500):
    cinta = dict(enumerate(entrada))
    pos, estado = 0, "cambia"
    for _ in range(limite):
        if estado == "fin":
            return "".join(cinta[i] for i in sorted(cinta)).strip("_")
        leido = cinta.get(pos, "_")
        if (estado, leido) not in TABLA:
            return f"falta la regla de {leido}"
        escribe, mueve, estado = TABLA[estado, leido]
        cinta[pos] = escribe
        pos += 1 if mueve == "D" else -1
    return "no termina"`,
casos:[['ejecutar("0110")','"1001"'],['ejecutar("1")','"0"'],['ejecutar("")','""'],['ejecutar("000")','"111"'],['ejecutar("10" * 20)','"01" * 20']],
comentario:'Prueba a mover a la izquierda en una de las dos reglas. Con algunas entradas, la máquina irá y vendrá entre dos casillas sin terminar nunca.'},
practica:['Nadie programa con máquinas de Turing. Se usan para demostrar cosas: si algo es imposible para ellas, lo es para cualquier ordenador.','Un sistema es **Turing completo** si puede simular cualquier máquina de Turing. Lo son casi todos los lenguajes de programación, y también, por accidente, algunos juegos y hojas de cálculo.','Que algo no sea Turing completo puede ser una ventaja. Un formato de configuración que siempre termina es más seguro.'],
errores:[
['Pensar que es una máquina que alguien construyó para usar','Es un modelo matemático para razonar.'],
['Olvidar que puede no terminar','Es la diferencia fundamental con los autómatas finitos.'],
['Creer que más cintas permiten calcular más cosas','Solo aceleran. El conjunto de lo calculable es el mismo.'],
['Decir que la tesis está demostrada','Conecta una idea intuitiva con una definición. Hay mucha evidencia, no una demostración.']],
test:[
['Tras sumar uno en unario a 111, ¿qué queda en la cinta?',['1111','112','1000'],0,'Se añade una marca al final.'],
['¿Qué puede hacer esta máquina que no puede un autómata de pila?',['Aceptar lenguajes con infinitas palabras distintas','Volver a cualquier casilla sin borrar las demás','Leer la entrada símbolo a símbolo'],1,'La cinta se recorre en los dos sentidos.'],
['¿Qué hace una máquina universal?',['Resolver cualquier problema que se pueda enunciar','Decidir si otra máquina va a parar','Simular cualquier máquina a partir de su descripción'],2,'La descripción se le da como un dato más.'],
['¿Qué afirma la tesis de Church y Turing?',['Que una máquina de Turing puede resolver cualquier problema que esté bien definido','Que lo calculable de forma mecánica lo calcula una máquina de Turing','Que todo programa acaba parando si tiene memoria suficiente'],1,'No amplía los límites: dice que son los mismos para todos.'],
['¿Qué aporta tener varias cintas?',['Más velocidad, pero no más potencia','Resolver problemas imposibles','Nada en absoluto'],0,'Una sola cinta puede simularlas con más pasos.']],
fuentes:[['Máquina de Turing · Wikipedia','https://es.wikipedia.org/wiki/M%C3%A1quina_de_Turing'],['Teoría de la computación · MIT 18.404J','https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/']]
})

ampliar('13.08',{
minutos:50,
clave:'Un problema es decidible si hay un algoritmo que siempre termina con un sí o un no correctos. Hay un punto intermedio: problemas en los que el sí se puede confirmar, pero el no quizá te deje esperando para siempre.',
objetivos:['Distinguir decidir de reconocer.','Justificar que un procedimiento siempre termina.','Usar una reducción para comparar dos problemas.','Dar ejemplos de cada categoría.'],
requiere:['13.07','03.05'],
abre:['13.09','13.10'],
desarrollo:[
{t:'Terminar siempre',p:[
'Preguntas por teléfono si queda una entrada. Si la hay, te lo dicen enseguida. Si no, te piden que esperes mientras miran. Y no cuelgan nunca. ¿Cuándo sabes que la respuesta es no? Nunca con seguridad.',
'Un algoritmo **decide** un problema si para cualquier entrada termina y responde bien. Uno que **reconoce** solo garantiza terminar cuando la respuesta es sí. Si es no, puede decirlo o seguir sin fin.']},
{t:'Cómo justificar que algo termina',p:[
'Busca una cantidad entera que baje en cada paso y no pueda bajar de cero. En un recorrido de texto, los símbolos que faltan. En la búsqueda binaria, el tamaño del intervalo. En Euclides, el segundo número.',
'Otra forma es ver que hay un número finito de posibilidades y no se repite ninguna. Un laberinto de 100 casillas se explora entero marcando las visitadas.',
'Que haya **muchas** posibilidades no impide decidir. Las partidas de ajedrez posibles son una barbaridad, pero son finitas. En teoría es decidible quién gana. En la práctica es inviable, y de eso trata [[13.10]].']},
{t:'Tres categorías',p:[
{tabla:{cab:['Categoría','Sí','No','Ejemplo'],filas:[['Decidible','Termina','Termina','¿Este autómata finito acepta esta palabra? ¿Es primo n?'],['Reconocible, no decidible','Termina','Puede no terminar','¿Este programa se detiene con esta entrada?'],['Ni siquiera reconocible','Puede no terminar','','¿Este programa no se detiene nunca con esta entrada?']]}},
'Si un problema y su contrario son los dos reconocibles, entonces es decidible. Pones en marcha los dos reconocedores y avanzas un paso de cada uno, por turnos. Uno de los dos acabará contestando.']},
{t:'Ejecutar por turnos',p:[
'Quieres saber si un programa imprime «hola» con **alguna** entrada. Probar la primera hasta que acabe es un error, porque puede no acabar, y la segunda habría funcionado.',
'La solución es repartir el tiempo: un paso de la entrada 1; dos de la 1 y dos de la 2; tres de la 1, la 2 y la 3… Toda combinación de entrada y número de pasos acaba llegando. Se llama ejecución **entrelazada**.']},
{t:'Reducciones: comparar problemas',p:[
'Reducir A a B es traducir cada caso de A a un caso de B con la misma respuesta. Entonces, quien sepa resolver B sabe resolver A.',
{lista:['Si B es decidible, A también.','Si A **no** es decidible, B tampoco. Es la dirección que más se usa para demostrar imposibilidades.']},
'El sentido confunde a todo el mundo al principio. Para probar que un problema nuevo es difícil, se reduce **el difícil conocido al nuevo**, y no al revés.']}
],
formal:[
{n:'Decidible',f:'existe M que se detiene con toda entrada y acepta w ⟺ w ∈ L',d:'También se dice recursivo.'},
{n:'Reconocible',f:'existe M que acepta w ⟺ w ∈ L',d:'También, recursivamente enumerable. Con w ∉ L, M puede no detenerse.'},
{n:'Teorema del complemento',f:'L es decidible ⟺ L y su complemento son reconocibles',d:'La demostración ejecuta los dos reconocedores por turnos.'},
{n:'Reducción',f:'A ≤ B si hay una función calculable f con w ∈ A ⟺ f(w) ∈ B',d:'La traducción f tiene que terminar siempre.'}],
ejemplo:{t:'Una reducción completa',p:['Se quiere decidir si dos autómatas finitos A y B aceptan **las mismas** palabras. Se sabe decidir si un autómata no acepta ninguna: basta con ver si se puede llegar del estado inicial a uno final.'],
traza:{cab:['Paso','Qué se hace','Por qué termina'],filas:[['1','Construir un autómata que avance por A y B a la vez, con parejas de estados','Hay |A| × |B| parejas'],['2','Marcar como finales las parejas en las que uno acepta y el otro no','Es una lista finita'],['3','Buscar si se llega a alguna desde el inicio','Recorrido de un grafo finito'],['4','Si no se llega, son equivalentes','']]},
fin:['El problema de la igualdad se ha reducido al del lenguaje vacío. El camino hasta una pareja final es, además, una palabra concreta en la que discrepan.','Con dos gramáticas en lugar de dos autómatas, el mismo problema es **indecidible**. Un pequeño aumento de potencia cambia de categoría la pregunta.']},
codigo:[{t:'Comparar autómatas y ejecutar por turnos',p:['La primera parte decide la equivalencia y da la palabra más corta que los distingue. La segunda entrelaza procesos representados con generadores.'],
src:String.raw`from collections import deque

def diferencia(A, B, alfabeto="01"):
    inicio = (A["inicial"], B["inicial"])
    cola, vistos = deque([(inicio, "")]), {inicio}
    while cola:
        (a, b), w = cola.popleft()
        if (a in A["finales"]) != (b in B["finales"]):
            return w or "ε"
        for s in alfabeto:
            p = (A["tabla"][a][s], B["tabla"][b][s])
            if p not in vistos:
                vistos.add(p)
                cola.append((p, w + s))
    return None

def contador(m, finales):
    # El estado cuenta unos módulo m
    return {"inicial": 0, "finales": set(finales),
            "tabla": {i: {"0": i, "1": (i + 1) % m} for i in range(m)}}

par2, par4 = contador(2, [0]), contador(4, [0, 2])
print("mod 2 y mod 4 con {0,2}:", diferencia(par2, par4))
print("mod 2 y mod 4 con {0}:  ", diferencia(par2, contador(4, [0])))

def programa(entrada):
    # Se detiene solo con la entrada 3, tras 20 pasos
    pasos = 0
    while entrada != 3 or pasos < 20:
        pasos += 1
        yield

def alguna_termina(rondas):
    vivos = {}
    for ronda in range(rondas):
        vivos[ronda] = programa(ronda)
        for entrada, p in vivos.items():
            try:
                next(p)
            except StopIteration:
                return f"termina con la entrada {entrada}, ronda {ronda}"
    return "sin respuesta todavía"

print(alguna_termina(10))
print(alguna_termina(50))`,
observa:['Con 10 rondas no hay respuesta, y eso no significa que sea no. Con más tiempo aparece.','Probar primero la entrada 0 hasta el final no habría acabado nunca.']}],
ejercicios:[
{p:'Dos autómatas finitos tienen 6 y 7 estados. ¿Cuántas parejas hay que explorar como máximo para decidir si son equivalentes?',r:42,u:'parejas',pista:'Todas las combinaciones.',sol:'6 × 7 = 42. Como son finitas y no se repiten, el algoritmo termina siempre.',py:'print(6*7)'},
{p:'En la ejecución por turnos, en la ronda k se añade la entrada k y cada programa vivo da un paso. Empezando por la ronda 1, ¿en qué ronda da su paso número 10 el programa de la entrada 4?',r:13,pista:'Su primer paso es en la ronda 4.',sol:'Pasos 1 a 10 en las rondas 4 a 13. Ninguna entrada queda olvidada.',py:'print(4+10-1)'},
{p:'De estos problemas, ¿cuántos son decidibles? Si un número es primo; si un autómata finito acepta alguna palabra; si un programa cualquiera se detiene; si hay un camino entre dos cruces de un mapa.',r:3,pista:'Solo uno habla de programas cualesquiera.',sol:'Todos menos el de la parada, que se estudia en la ficha siguiente.',py:'print(3)'}],
reto:{t:'¿Acepta alguna palabra?',p:['Escribe `mas_corta(afd)`. Devuelve la palabra más corta que acepta el autómata, o `None` si no acepta ninguna. En caso de empate, la menor en orden alfabético. `afd` tiene las claves `inicial`, `finales` y `tabla`, y el alfabeto es "01".','El algoritmo debe terminar siempre. ¿Qué lo garantiza?'],
plantilla:String.raw`from collections import deque

def mas_corta(afd):
    return None

def lineal(n, finales):
    # n estados en fila; el 1 avanza y el 0 vuelve al principio
    return {"inicial": 0, "finales": set(finales),
            "tabla": {i: {"0": 0, "1": min(i + 1, n - 1)} for i in range(n)}}`,
solucion:String.raw`from collections import deque

def mas_corta(afd):
    cola = deque([(afd["inicial"], "")])
    vistos = {afd["inicial"]}
    while cola:
        q, w = cola.popleft()
        if q in afd["finales"]:
            return w
        for s in "01":
            r = afd["tabla"][q][s]
            if r not in vistos:
                vistos.add(r)
                cola.append((r, w + s))
    return None

def lineal(n, finales):
    # n estados en fila; el 1 avanza y el 0 vuelve al principio
    return {"inicial": 0, "finales": set(finales),
            "tabla": {i: {"0": 0, "1": min(i + 1, n - 1)} for i in range(n)}}`,
casos:[['mas_corta(lineal(4, [3]))','"111"'],['mas_corta(lineal(3, [0]))','""'],['mas_corta(lineal(3, []))','None'],['mas_corta({"inicial": 0, "finales": {2}, "tabla": {0: {"0": 1, "1": 1}, 1: {"0": 0, "1": 2}, 2: {"0": 2, "1": 2}}})','"01"'],['mas_corta({"inicial": 0, "finales": {5}, "tabla": {0: {"0": 0, "1": 0}, 5: {"0": 5, "1": 5}}})','None']],
comentario:'Cada estado entra en la cola una sola vez, y hay un número finito. Eso garantiza que termina, incluso si el autómata tiene ciclos.'},
practica:['Los verificadores automáticos comprueban propiedades de circuitos y protocolos reduciéndolos a grafos finitos. Funcionan porque han elegido un modelo decidible.','Un analizador de código no puede acertar siempre. Por eso algunos avisan de errores que no lo son y otros dejan pasar algunos: es una consecuencia teórica, no pereza.','Cuando un proceso pueda no terminar, pon un límite y devuelve tres respuestas: sí, no y «no lo sé».'],
errores:[
['Confundir indecidible con difícil','Un problema puede tardar millones de años y ser decidible.'],
['Hacer la reducción al revés','Para demostrar que B es imposible, se traduce el imposible conocido a B.'],
['Interpretar la espera como un no','Un reconocedor que aún no ha contestado no ha dicho nada.'],
['Pensar en una sola entrada','Indecidible significa que no hay un algoritmo para **todas**. Muchos casos concretos tienen respuesta.']],
test:[
['¿Qué garantiza que termine un recorrido símbolo a símbolo de una entrada finita?',['Que los símbolos pendientes disminuyen en cada paso','Que siempre se acaba encontrando el símbolo que se buscaba','Que el alfabeto tiene pocos símbolos'],0,'Es una cantidad entera que baja y no puede ser negativa.'],
['¿Qué puede pasar con un reconocedor cuando la respuesta es no?',['Que diga que sí','Que no termine nunca','Que borre la entrada'],1,'Solo está garantizado que termina con las respuestas afirmativas.'],
['Se reduce A a B y se sabe que A es indecidible. ¿Qué se concluye?',['Nada sobre B','B es decidible','B es indecidible'],2,'Si B se pudiera decidir, también A.'],
['Un problema y su contrario son reconocibles. ¿Qué se deduce?',['Que es decidible','Que es indecidible','Que es regular'],0,'Se ejecutan los dos por turnos y uno contestará.'],
['¿Es decidible quién gana el ajedrez con juego perfecto?',['No, porque hay demasiadas partidas para recorrerlas','Sí, en teoría, porque las posiciones son finitas','No, por el problema de la parada'],1,'Es inviable en la práctica, que es otra cosa.']],
fuentes:[['Problema de decisión · Wikipedia','https://es.wikipedia.org/wiki/Problema_de_decisi%C3%B3n'],['Teoría de la computación · MIT 18.404J','https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/']]
})

ampliar('13.09',{
minutos:55,
clave:'No puede existir un programa que diga, para cualquier programa y cualquier entrada, si acabará o se quedará en un bucle. No es falta de ingenio: si existiera, se podría construir con él una contradicción.',
objetivos:['Reproducir la demostración de Turing paso a paso.','Explicar por qué un límite de tiempo no resuelve el problema.','Reconocer otras preguntas imposibles de automatizar.','Usar respuestas parciales útiles en la práctica.'],
requiere:['13.07','13.08'],
abre:['13.10','14.06'],
desarrollo:[
{t:'La pregunta',p:[
'Has lanzado un programa y lleva diez minutos sin responder. ¿Está trabajando o se ha quedado atascado? Sería estupendo tener una herramienta `se_detiene(programa, entrada)` que contestara siempre bien.',
'Ejecutarlo y esperar no sirve. Si termina, lo sabes. Si no, no sabes si le faltaba un segundo más. La herramienta tendría que **analizarlo** sin limitarse a ejecutarlo.']},
{t:'Un caso que nadie sabe resolver',p:[
'Este bucle parece inofensivo. Si n es par, lo divide entre dos. Si es impar, lo multiplica por tres y suma uno.',
{codigo:'while n != 1:\n    n = n // 2 if n % 2 == 0 else 3 * n + 1'},
'Con 6 da 6, 3, 10, 5, 16, 8, 4, 2, 1. Se ha comprobado para cantidades astronómicas de números y siempre termina. Nadie ha demostrado que lo haga para todos. Es la **conjetura de Collatz**. Una herramienta perfecta ayudaría a resolverla, y muchas otras preguntas abiertas de las matemáticas.']},
{t:'La demostración',p:[
'Se supone que la herramienta existe y se llega a algo imposible.',
{pasos:[['Suposición','Existe `se_detiene(p, x)`, que termina siempre y responde True o False sin equivocarse.'],['Construimos un rebelde','`rebelde(p)` pregunta `se_detiene(p, p)`. Si la respuesta es sí, entra en un bucle infinito. Si es no, termina.'],['Le damos su propio texto','¿Qué hace `rebelde(rebelde)`?'],['Si se detiene','Entonces la herramienta contestó «sí», y por eso entró en el bucle. Luego no se detiene.'],['Si no se detiene','Entonces la herramienta contestó «no», y por eso terminó. Luego se detiene.'],['Conclusión','Las dos opciones se contradicen. La herramienta no puede existir.']]},
'Darle un programa a sí mismo no es un truco raro. Un programa es un texto, y puedes contar las líneas de un contador de líneas con él mismo.']},
{t:'La diagonal',p:[
'Haz una tabla con los programas en las filas y sus textos como entradas en las columnas. En cada casilla, si se detiene o no. El rebelde hace **lo contrario de la diagonal**: difiere del programa 1 en la columna 1, del 2 en la 2 y así con todos. No puede ser ninguna de las filas.',
{tabla:{cab:['','entrada P1','entrada P2','entrada P3'],filas:[['P1','**sí**','no','sí'],['P2','no','**no**','sí'],['P3','sí','sí','**sí**'],['rebelde','no','sí','no']]}},
'Es el argumento con el que Cantor demostró que hay más números reales que naturales.']},
{t:'Otras preguntas imposibles',p:[
'El **teorema de Rice** lo generaliza: cualquier pregunta sobre **lo que hace** un programa, que unos cumplan y otros no, es indecidible. ¿Devuelve siempre un número positivo? ¿Hacen lo mismo estos dos programas? ¿Es un virus? Ninguna se puede decidir en general.',
'Las preguntas sobre el **texto** sí se pueden: cuántas líneas tiene o si usa la palabra `while`.',
'Y esto no significa rendirse. Para muchos programas concretos se puede demostrar que terminan. Hay herramientas que lo consiguen con frecuencia. Lo imposible es que ninguna falle ni se calle nunca.']}
],
formal:[
{n:'Problema de la parada',f:'H = {(p, x) : p se detiene con entrada x}',d:'Es reconocible, porque basta con ejecutarlo. No es decidible.'},
{n:'El rebelde',f:'R(p) se detiene ⟺ (p, p) ∉ H',d:'Con p = R: R(R) se detiene ⟺ R(R) no se detiene.'},
{n:'Complemento',f:'{(p, x) : p no se detiene con x} no es reconocible',d:'Si lo fuera, H sería decidible por el teorema de [[13.08]].'},
{n:'Teorema de Rice',f:'toda propiedad no trivial del comportamiento de los programas es indecidible',d:'No trivial: algunos la cumplen y otros no.'}],
ejemplo:{t:'Reducir la parada a otra pregunta',p:['Alguien dice tener `imprime_hola(p)`, que decide si un programa sin entrada llega a mostrar «hola». Demostremos que es imposible.'],
traza:{cab:['Paso','Qué se hace'],filas:[['1','Tomamos cualquier programa p y entrada x de los que queramos saber si se detiene'],['2','Escribimos q: ejecuta p con x sin mostrar nada y después imprime «hola»'],['3','q imprime «hola» exactamente cuando p se detiene con x'],['4','`imprime_hola(q)` contestaría entonces al problema de la parada'],['5','Como eso es imposible, `imprime_hola` no puede existir']]},
fin:['Construir q es fácil y siempre termina: es escribir un texto. No hace falta ejecutar p. Esa es la reducción de [[13.08]], del problema imposible al nuevo.']},
codigo:[{t:'Derrotar a cualquier detector',p:['Aquí un programa es un generador: cada `yield` es un paso. `derrotar` recibe un detector y construye el programa que lo contradice. Probamos tres detectores.'],
src:String.raw`def derrotar(detector):
    def rebelde():
        if detector(rebelde):
            while True:
                yield        # el detector dijo que se detiene: no lo hace
        yield                # el detector dijo que no: termina
    return rebelde

def realidad(programa, limite=5000):
    n = 0
    for _ in programa():
        n += 1
        if n >= limite:
            return "sigue tras 5.000 pasos"
    return "se detiene"

def siempre_si(p):
    return True

def siempre_no(p):
    return False

llamadas = 0
def con_limite(p, limite=100):
    # Ejecuta unos pasos y, si no ha acabado, dice que no se detiene
    global llamadas
    llamadas += 1
    if llamadas > 50:
        return False
    for i, _ in enumerate(p()):
        if i >= limite:
            return False
    return True

for d in (siempre_si, siempre_no, con_limite):
    r = derrotar(d)
    dice = "se detiene" if d(r) else "no se detiene"
    llamadas = 0
    print(f"{d.__name__:<11} dice: {dice:<14} realidad: {realidad(r)}")

def collatz(n):
    pasos = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        pasos += 1
    return pasos
print("Collatz:", {n: collatz(n) for n in (6, 7, 27, 97)})`,
observa:['Cada detector falla con el programa construido contra él. Uno mejor tendría también su rebelde.','El 27 tarda 111 pasos y sube hasta 9.232. Nada en el número lo hacía sospechar.']}],
ejercicios:[
{p:'¿Cuántas veces se aplica la regla de Collatz para llegar de 12 a 1?',r:9,u:'pasos',pista:'12, 6, 3, 10…',sol:'12, 6, 3, 10, 5, 16, 8, 4, 2, 1. Son 9 pasos.',py:'n=12;c=0\nwhile n!=1:\n    n=n//2 if n%2==0 else 3*n+1;c+=1\nprint(c)'},
{p:'Un programa sin entrada usa solo 3 variables que valen de 0 a 9 y una posición entre 20 líneas. ¿En cuántas situaciones distintas puede estar como máximo?',r:20000,u:'situaciones',pista:'10 · 10 · 10 · 20',sol:'20.000. Si da más pasos que eso, ha repetido una situación y está en un bucle. Con memoria finita, la parada **sí** es decidible, aunque el número suele ser inabarcable.',py:'print(10**3*20)'},
{p:'De estas cuatro preguntas sobre un programa cualquiera, ¿cuántas son decidibles? Si tiene más de 100 líneas; si devuelve siempre 0; si contiene la palabra while; si se detiene en menos de 1.000 pasos con la entrada 5.',r:3,pista:'Una de ellas habla de lo que hace con todas las entradas.',sol:'Dos miran el texto. La última se responde ejecutando 1.000 pasos. La segunda es indecidible por el teorema de Rice.',py:'print(3)'}],
reto:{t:'Tres respuestas honestas',p:['Escribe `analizar(paso, inicial, limite)`. `paso(estado)` devuelve el estado siguiente, o `None` si el programa se detiene. Devuelve `"termina"`, `"bucle"` si se repite un estado, o `"no se sabe"` si se dan `limite` pasos sin una cosa ni la otra.'],
plantilla:String.raw`def analizar(paso, inicial, limite):
    estado = inicial
    for _ in range(limite):
        estado = paso(estado)
        if estado is None:
            return "termina"
    return "bucle"

resta = lambda n: None if n == 0 else n - 1
gira = lambda n: (n + 3) % 7
crece = lambda n: n + 1`,
solucion:String.raw`def analizar(paso, inicial, limite):
    estado = inicial
    vistos = {estado}
    for _ in range(limite):
        estado = paso(estado)
        if estado is None:
            return "termina"
        if estado in vistos:
            return "bucle"
        vistos.add(estado)
    return "no se sabe"

resta = lambda n: None if n == 0 else n - 1
gira = lambda n: (n + 3) % 7
crece = lambda n: n + 1`,
casos:[['analizar(resta, 5, 100)','"termina"'],['analizar(gira, 0, 100)','"bucle"'],['analizar(crece, 0, 100)','"no se sabe"'],['analizar(resta, 500, 100)','"no se sabe"'],['analizar(gira, 0, 5)','"no se sabe"']],
comentario:'Si el siguiente estado depende solo del actual, repetir uno demuestra que hay un bucle infinito. Es una respuesta segura. Cuando no hay seguridad, se dice.'},
practica:['Los servicios que ejecutan código ajeno ponen un límite de tiempo y de memoria. No resuelve el problema, pero protege la máquina.','Los antivirus combinan listas conocidas, reglas y comportamiento sospechoso. No puede existir uno perfecto.','Hay lenguajes que solo admiten programas con terminación demostrada. Renuncian a poder expresarlo todo a cambio de esa garantía.'],
errores:[
['Creer que basta con esperar más','Ningún tiempo de espera distingue lo muy largo de lo infinito.'],
['Pensar que nunca se puede demostrar que un programa termina','Se puede en muchísimos casos. Lo imposible es un método que valga para todos.'],
['Confiar en un ordenador más rápido','La demostración no menciona la velocidad.'],
['Olvidar la memoria finita','Un ordenador real tiene un número finito de estados. El argumento se aplica a la idealización sin límite, que es la que mejor describe lo que nos importa.']],
test:[
['¿Qué demuestra que un programa no haya acabado tras 100 pasos?',['Que no ha acabado en 100 pasos','Que nunca va a acabar, con esos datos','Que tiene un error en algún bucle'],0,'Podría terminar en el siguiente.'],
['¿Qué hace el programa rebelde?',['Lo mismo que el detector haya predicho sobre él','Lo contrario de lo que el detector predice sobre él','Un bucle infinito, sea cual sea la predicción'],1,'Por eso cualquier respuesta es incorrecta.'],
['¿Es reconocible el problema de la parada?',['No, porque es indecidible y eso lo impide también','Sí, porque siempre se puede saber si no va a acabar','Sí, ejecutando el programa y esperando a que acabe'],2,'Si se detiene, lo acabarás viendo. El problema son los que no.'],
['Según el teorema de Rice, ¿qué es indecidible?',['Cuántas líneas tiene un programa','Si dos programas calculan siempre lo mismo','Si el texto contiene un for'],1,'Es una propiedad de lo que hacen, no de cómo están escritos.'],
['¿Qué puede hacer una herramienta práctica?',['Responder siempre y sin fallos','Nada útil','Responder sí, no o no lo sé'],2,'Renunciar a contestar siempre permite no equivocarse.']],
fuentes:[['Problema de la parada · Wikipedia','https://es.wikipedia.org/wiki/Problema_de_la_parada'],['Conjetura de Collatz · Wikipedia','https://es.wikipedia.org/wiki/Conjetura_de_Collatz']]
})

ampliar('13.10',{
minutos:60,
clave:'P reúne los problemas que se resuelven en un tiempo razonable. NP, los que tienen soluciones fáciles de comprobar. Nadie sabe si son lo mismo. Mientras tanto, reconocer un problema NP-completo te ahorra buscar un algoritmo rápido que probablemente no existe.',
objetivos:['Distinguir resolver de comprobar.','Escribir un verificador y calcular su coste.','Explicar qué significa NP-completo.','Elegir qué hacer ante un problema difícil.'],
requiere:['13.08','12.02','12.10'],
abre:['19.05','12.10'],
desarrollo:[
{t:'Resolver y comprobar',p:[
'Un sudoku puede costarte una hora. Comprobar uno ya resuelto, un minuto. Hacer un puzle y mirar si está bien hecho no se parecen en nada.',
'¿Esa diferencia es real, o solo indica que no hemos encontrado un buen método? Es, en el fondo, la pregunta **P frente a NP**. Está entre los problemas del milenio, con un premio de un millón de dólares.']},
{t:'La clase P',p:[
'P son los problemas de sí o no que un algoritmo resuelve en un **tiempo polinómico**: n, n², n³… donde n es el tamaño de la entrada. Buscar un camino en un mapa, saber si un número es primo o si un grafo está conectado son de P.',
'La frontera entre polinómico y exponencial es enorme. Con n = 60, n² son 3.600 pasos. 2ⁿ es más de un trillón: a mil millones por segundo, 36 años.',
'n¹⁰⁰ también es polinómico y no es nada rápido. En la práctica, los problemas naturales de P suelen tener exponentes pequeños.']},
{t:'La clase NP',p:[
'NP son los problemas en los que un **sí** se puede comprobar en tiempo polinómico si alguien te da la prueba adecuada, el **certificado**.',
{tabla:{cab:['Problema','Certificado','Cómo se comprueba'],filas:[['¿Se pasa por todas las ciudades una sola vez?','El orden','Cada tramo existe y no hay repeticiones'],['¿Hay un subconjunto que sume 100?','El subconjunto','Sumar'],['¿Se puede colorear el mapa con 3 colores?','El color de cada país','Mirar cada frontera'],['¿Se puede hacer cierta esta fórmula?','El valor de cada variable','Evaluarla']]}},
'NP **no** significa «no polinómico». Viene de «polinómico no determinista»: una máquina que adivinara el certificado lo comprobaría enseguida. Todo problema de P está en NP, porque quien sabe resolver no necesita que le ayuden a comprobar.']},
{t:'Los más difíciles: NP-completos',p:[
'En 1971 Stephen Cook demostró algo asombroso, y Leonid Levin llegó a lo mismo por su cuenta. **Cualquier** problema de NP se puede traducir en tiempo polinómico al de las fórmulas lógicas. Un problema así se llama **NP-completo**.',
'Desde entonces se han encontrado miles: horarios, mochilas, rutas, empaquetado, sudokus de cualquier tamaño. Todos se traducen unos a otros. Un algoritmo polinómico para **uno solo** los resolvería todos, y P sería igual a NP. En más de cincuenta años, nadie lo ha conseguido. La mayoría cree que no existe.']},
{t:'Qué hacer cuando te toca uno',p:[
{lista:['**Mira el tamaño.** Con 20 elementos, la búsqueda completa con poda de [[12.10]] basta.','**Busca una estructura especial.** Muchos problemas difíciles son fáciles en árboles o con números pequeños.','**Acepta una aproximación** con garantía, por ejemplo como mucho el doble del óptimo.','**Usa heurísticas** o un resolutor existente. Los modernos resuelven casos enormes que aparecen en la industria.']},
'NP-completo habla del **peor caso**. No dice que tu caso concreto sea difícil.']}
],
formal:[
{n:'P',f:'L ∈ P si se decide en tiempo O(n^{k}) para algún k',d:'n es la longitud de la entrada escrita, no el valor de los números.'},
{n:'NP',f:'w ∈ L ⟺ existe c con |c| ≤ p(|w|) y V(w, c) = sí',d:'V es un verificador polinómico y p un polinomio.'},
{n:'NP-completo',f:'L ∈ NP y todo problema de NP se reduce a L en tiempo polinómico',d:'Si solo se cumple la segunda parte, se llama NP-difícil.'},
{n:'Lo que se sabe',f:'P ⊆ NP ⊆ EXP      P ≠ EXP',d:'Al menos una de las dos inclusiones es estricta. No se sabe cuál.'}],
ejemplo:{t:'Subconjunto con suma exacta',p:['¿Hay números de [3, 34, 4, 12, 5, 2] que sumen 9? ¿Y 30? Compara lo que cuesta buscar con lo que cuesta comprobar.'],
traza:{cab:['Pregunta','Certificado','Comprobar','Buscar a ciegas'],filas:[['Suma 9','{4, 5}','4 + 5 = 9, una suma','Hasta 2⁶ = 64 subconjuntos'],['Suma 30','no hay','No existe una prueba corta evidente','Los 64, para estar seguro'],['Con 60 números','un subconjunto','menos de 60 sumas','2⁶⁰, más de un trillón']]},
fin:['La segunda fila muestra la asimetría de NP. El **sí** tiene una prueba corta. Para el **no**, ¿qué le enseñarías a alguien para convencerlo sin repasarlo todo? No se sabe si siempre existe algo así.','La programación dinámica resuelve este problema en O(n · suma). Parece polinómico, pero la suma puede ser enorme con pocas cifras. Se le llama pseudopolinómico.']},
codigo:[{t:'Comprobar en un instante, buscar sin fin',p:['El verificador recibe un orden de ciudades. El buscador tiene que encontrarlo. Contamos cuántas llamadas hace.'],
src:String.raw`def verificar(grafo, orden):
    # ¿Es un camino que visita cada vértice una sola vez?
    return (sorted(orden) == sorted(grafo)
            and all(b in grafo[a] for a, b in zip(orden, orden[1:])))

def buscar(grafo):
    llamadas = [0]
    def seguir(camino):
        llamadas[0] += 1
        if len(camino) == len(grafo):
            return camino
        for v in grafo[camino[-1]]:
            if v not in camino:
                r = seguir(camino + [v])
                if r:
                    return r
        return None
    for inicio in grafo:
        r = seguir([inicio])
        if r:
            return r, llamadas[0]
    return None, llamadas[0]

mapa = {"A": "BC", "B": "ACD", "C": "ABDE", "D": "BCF", "E": "C", "F": "D"}
print(verificar(mapa, list("EABDF")), verificar(mapa, list("ECABDF")))
print(buscar(mapa))

def sin_solucion(n):
    # n vértices unidos todos entre sí y dos aislados
    g = {i: [j for j in range(n) if j != i] for i in range(n)}
    g["x"], g["y"] = [], []
    return g
for n in range(2, 7):
    print(f"{n + 2} vértices: {buscar(sin_solucion(n))[1]:>5} llamadas")`,
observa:['`EABDF` falla porque no hay camino directo de E a A y porque falta C.','Cuando la respuesta es no, el buscador recorre todo. Cada vértice más multiplica el trabajo por un número cada vez mayor.']}],
ejercicios:[
{p:'Un verificador comprueba un camino por 50 ciudades mirando cada tramo entre dos consecutivas. ¿Cuántos tramos mira?',r:49,u:'tramos',pista:'Uno menos que ciudades.',sol:'49. En cambio, hay 50! órdenes posibles, un número de 65 cifras.',py:'print(50-1)'},
{p:'¿Cuántas formas hay de asignar 3 colores a 8 países, sin mirar si son válidas?',r:6561,pista:'3 opciones por país.',sol:'3⁸ = 6.561. Con 40 países serían unos 12 trillones. Comprobar una es mirar cada frontera.',py:'print(3**8)'},
{p:'Un algoritmo exponencial hace 2ⁿ pasos y resuelve en una hora casos de n = 50. Con un ordenador 1.024 veces más rápido, ¿qué n resuelve en una hora?',r:60,pista:'1.024 = 2^{10}',sol:'2^{50} × 2^{10} = 2^{60}. Mil veces más de potencia solo suma 10 al tamaño. Con un algoritmo de n² pasos, lo multiplicaría por 32.',py:'import math\nprint(50+int(math.log2(1024)))'}],
reto:{t:'Un verificador de coloreado',p:['Escribe `valido(fronteras, colores, k)`. `fronteras` es una lista de parejas de países. `colores` asocia cada país con un número. Devuelve `True` si todos los países que aparecen tienen color, los colores van de 0 a k − 1 y ninguna frontera une dos iguales.','Debe costar un tiempo proporcional a los países más las fronteras.'],
plantilla:String.raw`def valido(fronteras, colores, k):
    return len(colores) > 0`,
solucion:String.raw`def valido(fronteras, colores, k):
    if any(not 0 <= c < k for c in colores.values()):
        return False
    for a, b in fronteras:
        if a not in colores or b not in colores or colores[a] == colores[b]:
            return False
    return True`,
casos:[['valido([("A", "B"), ("B", "C")], {"A": 0, "B": 1, "C": 0}, 2)','True'],['valido([("A", "B"), ("B", "C"), ("A", "C")], {"A": 0, "B": 1, "C": 0}, 2)','False'],['valido([("A", "B")], {"A": 0}, 3)','False'],['valido([("A", "B")], {"A": 0, "B": 5}, 3)','False'],['valido([], {}, 3)','True']],
comentario:'Este verificador demuestra que colorear está en NP. Con dos colores el problema es de P. Con tres ya es NP-completo.'},
practica:['La criptografía necesita problemas fáciles de comprobar y difíciles de resolver. Si P fuera igual a NP y el algoritmo fuese práctico, habría que rehacer la seguridad de internet.','Antes de pasar semanas optimizando, busca si tu problema es un clásico NP-completo con otro nombre. Repartir tareas entre máquinas para acabar antes lo es.','Los resolutores de fórmulas lógicas, llamados SAT, verifican chips y planifican dependencias de paquetes cada día.'],
errores:[
['Leer NP como «no polinómico»','Significa verificable en tiempo polinómico. Incluye todos los de P.'],
['Decir que NP-completo es imposible','Se resuelve, pero no se conoce un método rápido para todos los casos.'],
['Medir con el valor del número','Un número de 100 cifras es una entrada de tamaño 100. Probar todos sus divisores es exponencial.'],
['Afirmar que P es distinto de NP como un hecho','Es lo que se cree. No está demostrado.']],
test:[
['¿Qué muestra comprobar rápidamente un camino propuesto?',['Que encontrarlo también es rápido','Que el problema está en NP','Que P es igual a NP'],1,'Hay un certificado que se verifica en tiempo polinómico.'],
['¿Está todo problema de P en NP?',['Sí','No','No se sabe'],0,'Si se puede resolver rápido, la comprobación es resolverlo de nuevo.'],
['Alguien encuentra un algoritmo polinómico para un problema NP-completo. ¿Qué implica?',['Nada para los demás','Que ese problema estaba mal clasificado','Que P = NP'],2,'Todos los de NP se traducen a él en tiempo polinómico.'],
['Tienes un problema NP-completo con 15 elementos. ¿Qué haces?',['Abandonar','Una búsqueda exacta con poda','Esperar a que se demuestre P = NP'],1,'2¹⁵ son solo 32.768 combinaciones.'],
['¿Qué es un certificado?',['Una prueba corta de que la respuesta es sí','Un programa que resuelve el problema en tiempo polinómico','El tiempo que tarda el verificador'],0,'El verificador la usa para confirmarlo rápidamente.']],
fuentes:[['Complejidad · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec19/'],['NP-Hardness · Jeff Erickson','https://jeffe.cs.illinois.edu/teaching/algorithms/book/12-nphard.pdf']]
})
