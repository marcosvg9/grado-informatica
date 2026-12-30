nuevoBloque("26","Criptografía y teoría de la información","VI. Ampliación y ejercicio profesional",["Información y entropía","Códigos de Huffman","Compresión con diccionario","Canales con ruido y capacidad","Detección y corrección de errores","Cifrado por bloques y AES","Modos de operación y números aleatorios","Funciones hash, MAC y contraseñas","Diffie-Hellman y RSA","Curvas elípticas y criptografía poscuántica"])

ampliar('26.01',{
minutos:65,
clave:'Un mensaje informa tanto más cuanto menos lo esperabas. La entropía es la información media de una fuente y pone un suelo a la compresión: por término medio, ningún método sin pérdida puede gastar menos bits que ella.',
objetivos:['Calcular la información de un suceso y la entropía de una fuente.','Explicar qué fuente es más imprevisible.','Usar la entropía como límite de un cuestionario o de un compresor.','Interpretar la entropía cruzada como el precio de un mal modelo.'],
requiere:['02.01','04.04','01.03'],
abre:['26.02','26.04','27.03'],
desarrollo:[
{t:'Medir la sorpresa',p:[
'Te avisan de que mañana saldrá el sol. No has aprendido nada. Te avisan de que mañana nevará en Sevilla y eso sí es noticia. Claude Shannon convirtió esa intuición en una medida en 1948: la información de un suceso depende solo de su probabilidad.',
'Un suceso con probabilidad p aporta −log_{2} p bits. Una moneda equilibrada da 1 bit. Acertar una carta entre 32 iguales da 5 bits, los mismos que cinco monedas. El logaritmo hace que la información de sucesos independientes se sume.']},
{t:'La media de una fuente',p:[
'La **entropía** H es la información media que produce una fuente. Se calcula multiplicando la información de cada símbolo por su probabilidad y sumando.',
'Una moneda trucada que sale cara el 90 % de las veces tiene una entropía de 0,47 bits. Las cruces informan mucho, 3,3 bits, pero llegan poco. Las caras casi no dicen nada.',
{figura:faCurvas({curvas:[['H(p)',p=>p<=0||p>=1?0:-(p*Math.log2(p)+(1-p)*Math.log2(1-p)),'#0e6e62']],maxX:1,maxY:1.1,ejeX:'probabilidad de cara, de 0 a 1',ejeY:'bits por tirada',titulo:'Entropía de una moneda según su probabilidad de cara'}),pie:'La incertidumbre es máxima, 1 bit, cuando la moneda está equilibrada. Si el resultado es seguro, vale 0.'}]},
{t:'Preguntas de sí o no',p:[
'Otra forma de verlo: la entropía indica cuántas preguntas de sí o no necesitas por término medio, si preguntas bien. Para adivinar un número entre 1 y 16 hacen falta 4. Cada pregunta debe partir las posibilidades en dos mitades igual de probables.',
'Si unas respuestas son mucho más probables, conviene preguntar antes por ellas. Esa es la idea de los códigos de Huffman de [[26.02]].']},
{t:'Depende del modelo',p:[
'La entropía es una propiedad de la distribución que supones y no de un texto aislado. Si solo cuentas letras sueltas, el español ronda los 4 bits por letra. Si tienes en cuenta las anteriores, baja mucho, porque tras una q casi siempre viene una u.',
'Cuando usas un modelo equivocado pagas de más. La **entropía cruzada** mide los bits que gastas al codificar datos que siguen p con un código pensado para q. Es la misma cantidad que se reduce al entrenar un modelo de lenguaje.']}
],
formal:[
{n:'Información',f:'I(x) = −log_{2} P(x)',d:'En bits. Un suceso seguro aporta 0.'},
{n:'Entropía',f:'H = −Σ p_{i} · log_{2} p_{i}',d:'Los símbolos de probabilidad 0 no cuentan.'},
{n:'Límites',f:'0 ≤ H ≤ log_{2} n',d:'n es el número de símbolos. El máximo se alcanza si todos son igual de probables.'},
{n:'Entropía cruzada',f:'H(p, q) = −Σ p_{i} · log_{2} q_{i} ≥ H(p)',d:'La diferencia es la divergencia de Kullback-Leibler y vale 0 solo si p = q.'}],
ejemplo:{t:'Una estación meteorológica',p:[
'Una estación envía el estado del cielo cada hora. Hay cuatro posibilidades y un código fijo necesita 2 bits. La tabla añade la contribución de cada una.'],
traza:{cab:['Estado','Probabilidad','Información','Contribución'],filas:[['Sol','1/2','1 bit','0,5'],['Nubes','1/4','2 bits','0,5'],['Lluvia','1/8','3 bits','0,375'],['Niebla','1/8','3 bits','0,375']]},
fin:['La entropía es 0,5 + 0,5 + 0,375 + 0,375 = 1,75 bits. Un código que gaste 1 bit para sol, 2 para nubes y 3 para los otros dos alcanza justo esa media. En un año son 2.190 bits menos que con el código fijo.',
'Si el código se diseñara para cuatro estados igual de probables, la entropía cruzada sería 2 bits. Los 0,25 de diferencia son el precio de no conocer el clima.']},
codigo:[{t:'La entropía de un texto',p:['El programa cuenta símbolos y calcula cuántos bits harían falta como mínimo si cada letra se tratara por separado.'],
src:String.raw`from collections import Counter
import math

def entropia(texto):
    n = len(texto)
    return sum(-c / n * math.log(c / n, 2) for c in Counter(texto).values())

for t in ["aaaaaaaa", "abababab", "abcdefgh", "abracadabra",
          "en un lugar de la mancha"]:
    h = entropia(t)
    print(f"{t[:14]:<15} H = {abs(h):.3f}   mínimo {abs(h) * len(t):.1f} bits")`,
observa:['`abababab` da 1 bit por letra aunque el patrón sea evidente. Este cálculo mira letras sueltas. Un modelo que recuerde la letra anterior vería que no hay ninguna sorpresa.']}],
ejercicios:[
{p:'Un suceso tiene probabilidad 1/8. ¿Cuántos bits de información aporta?',r:3,u:'bits',pista:'¿A qué potencia hay que elevar 2 para llegar a 8?',sol:'−log_{2}(1/8) = 3.',py:'import math\nprint(-math.log2(1/8))'},
{p:'Una moneda sale cara el 90 % de las veces. ¿Cuál es su entropía? Usa tres decimales.',r:.469,tol:.001,u:'bits',pista:'Suma 0,9 · 0,152 y 0,1 · 3,322.',sol:'0,137 + 0,332 = 0,469.',py:'import math\nprint(round(-(.9*math.log2(.9)+.1*math.log2(.1)),3))'},
{p:'Una contraseña tiene 10 caracteres elegidos al azar entre 62. ¿Cuántos bits de entropía tiene? Usa un decimal.',r:59.5,tol:.05,u:'bits',pista:'Las elecciones son independientes, así que las entropías se suman.',sol:['10 · log_{2} 62 = 10 · 5,954 = 59,5.','Solo vale si se elige al azar. Una contraseña inventada por una persona tiene mucha menos.'],py:'import math\nprint(round(10*math.log2(62),1))'}],
reto:{t:'El precio de un mal modelo',p:['Completa `cruzada(p, q)`. Las dos son listas de probabilidades en el mismo orden. Devuelve la entropía cruzada en bits, redondeada a 3 decimales.','Ignora los símbolos con p = 0. Si alguno tiene p positiva y q = 0, devuelve `None`, porque el código no podría representarlo.'],
plantilla:String.raw`import math

def cruzada(p, q):
    # Suma -p * log2(q) con las dos excepciones
    return -1`,
solucion:String.raw`import math

def cruzada(p, q):
    total = 0
    for a, b in zip(p, q):
        if a == 0:
            continue
        if b == 0:
            return None
        total -= a * math.log(b, 2)
    return round(total, 3)`,
casos:[['cruzada([0.5, 0.5], [0.5, 0.5])','1'],['cruzada([0.5, 0.25, 0.125, 0.125], [0.25, 0.25, 0.25, 0.25])','2'],['cruzada([0.5, 0.25, 0.125, 0.125], [0.5, 0.25, 0.125, 0.125])','1.75'],['cruzada([1, 0], [0.5, 0.5])','1'],['cruzada([0.5, 0.5], [1, 0])','None']],
comentario:'Con p = q sale la entropía. Cualquier otro q da un valor mayor.'},
practica:['Antes de comprimir un archivo puedes estimar su entropía. Un ZIP, un JPEG o un archivo cifrado parecen casi aleatorios, cerca de 8 bits por byte, y no ganarás nada comprimiéndolos otra vez.','Los árboles de decisión eligen la pregunta que más reduce la entropía de las respuestas. Es el mismo juego de adivinar con preguntas de sí o no.','En seguridad, la entropía mide cuánto cuesta adivinar un secreto. Importa cómo se generó y no su aspecto. `P4$$w0rd` parece complicada y está en todas las listas de ataque.'],
errores:[
['Atribuir entropía a un dato concreto','La tiene la fuente que lo genera. El número 7 no tiene entropía. Un dado sí.'],
['Tomarla como límite para cualquier archivo','El límite se refiere a la media y a un modelo de la fuente. Un modelo mejor puede dar un límite más bajo.'],
['Confundir información con utilidad','El ruido aleatorio tiene la entropía máxima y no sirve para nada.'],
['Usar otro logaritmo sin decirlo','Con logaritmo natural el resultado está en nats. Un nat son 1,44 bits.']],
test:[
['¿Qué suceso aporta más información?',['Uno de probabilidad 1/2','Uno de probabilidad 1/100','Uno de probabilidad 99/100'],1,'Cuanto menos probable, más informa que ocurra.'],
['¿Cuándo es máxima la entropía de una fuente con 8 símbolos?',['Cuando uno aparece casi siempre','Cuando todos tienen probabilidad 1/8','Cuando la mitad no aparece nunca'],1,'Entonces vale log_{2} 8 = 3 bits.'],
['Una fuente tiene entropía 1,75 bits. ¿Qué dice sobre la compresión sin pérdida?',['Que la media no puede bajar de 1,75 bits por símbolo','Que cada símbolo necesita al menos 1,75 bits','Que el archivo se reduce a la parte 1/1,75'],0,'Es un límite para la media, no para cada símbolo.'],
['¿Qué mide la entropía cruzada?',['El gasto al usar un modelo q con datos que siguen p','La diferencia entre las entropías de p y de q','La información que comparten dos textos'],0,'Es igual a la entropía solo si el modelo acierta.'],
['Un archivo tiene casi 8 bits de entropía por byte. ¿Qué esperas al comprimirlo?',['Que apenas se reduzca','Que quede en la octava parte','Que se corrompa'],0,'Sus bytes ya son casi imprevisibles.']],
fuentes:[['Stanford EE274 · Apuntes de compresión de datos (inglés)','https://stanforddatacompressionclass.github.io/notes/lossless_iid/coverpage.html'],['David MacKay · Information Theory, Inference and Learning Algorithms (inglés)','https://www.cambridge.org/9780521642989']]
})

ampliar('26.02',{
minutos:65,
clave:'Si unos símbolos aparecen más que otros, dales códigos más cortos. Huffman encuentra los mejores uniendo una y otra vez los dos menos frecuentes, y ningún código empieza como otro, así que no hacen falta separadores.',
objetivos:['Construir un árbol de Huffman a mano.','Calcular los bits totales sin escribir los códigos.','Comprobar si un código se puede descifrar sin ambigüedad.','Explicar cuándo Huffman se queda lejos de la entropía.'],
requiere:['26.01','11.09','12.08'],
abre:['26.03'],
desarrollo:[
{t:'Códigos de longitud variable',p:[
'Un código fijo da los mismos bits a la e que a la w. Como la e aparece mucho más, conviene que ocupe menos. El código Morse ya lo hacía hace casi dos siglos.',
'Aparece un problema. Si a es 0, b es 1 y c es 01, el texto 01 puede ser `ab` o `c`. Se evita exigiendo que ningún código sea el comienzo de otro. Esto se llama **código prefijo**, y se descifra leyendo de izquierda a derecha.']},
{t:'El código es un árbol',p:[
'Un código prefijo se dibuja como un árbol binario con los símbolos en las hojas. Ir a la izquierda es un 0 y a la derecha un 1. La profundidad de una hoja es la longitud de su código.',
'El total de bits es la suma de frecuencia por profundidad. Queremos el árbol que la haga mínima.']},
{t:'El método de Huffman',p:[
'David Huffman lo resolvió en 1952 con un algoritmo voraz.',
{pasos:[
['Empieza con las hojas','Cada símbolo es un árbol con su frecuencia.'],
['Une los dos menores','Crea un nodo con ambos como hijos y la suma de sus frecuencias.'],
['Repite','Sigue hasta que quede un solo árbol. Un montículo da los dos menores en tiempo logarítmico.']]},
'Funciona porque en un árbol óptimo los dos símbolos menos frecuentes pueden estar siempre juntos en el nivel más profundo. Unirlos convierte el problema en otro igual con un símbolo menos.']},
{t:'Hasta dónde llega',p:[
'Con símbolos independientes, la longitud media de Huffman queda entre la entropía y la entropía más un bit. Ningún código que asigne un número entero de bits a cada símbolo lo mejora.',
'Ese «más un bit» pesa mucho si un símbolo es casi seguro. Con probabilidad 0,99 la entropía es de 0,08 bits y Huffman gasta 1. La **codificación aritmética** y los métodos ANS evitan ese redondeo tratando el mensaje entero como un solo número.']},
{t:'Enviar también el código',p:[
'Quien recibe necesita el árbol. En la práctica se envían solo las longitudes y se reconstruyen los códigos con un orden acordado. Es el **código canónico**, que usan DEFLATE y JPEG. En archivos muy pequeños, esa tabla puede ocupar más de lo que se ahorra.']}
],
formal:[
{n:'Coste de un código',f:'B = Σ f_{i} · l_{i}',d:'f es la frecuencia y l la longitud del código de cada símbolo.'},
{n:'Coste por uniones',f:'B = suma de los pesos de los nodos internos',d:'Permite calcular el total mientras se construye el árbol.'},
{n:'Desigualdad de Kraft',f:'Σ 2^{−l_i} ≤ 1',d:'Hay un código prefijo binario con esas longitudes si y solo si se cumple.'},
{n:'Límite de Huffman',f:'H ≤ L < H + 1',d:'L es la longitud media en bits por símbolo.'}],
ejemplo:{t:'Comprimir abracadabra',p:[
'Las frecuencias son a 5, b 2, r 2, c 1 y d 1. Con cinco símbolos, un código fijo usa 3 bits por letra: 33 en total. En los empates se une primero lo que menos letras contiene.'],
traza:{cab:['Unión','Peso nuevo','Pendientes','Suma'],filas:[['c + d','2','a 5, b 2, r 2, cd 2','2'],['b + r','4','a 5, cd 2, br 4','6'],['cd + br','6','a 5, cdbr 6','12'],['a + cdbr','11','abracadabra 11','23']]},
fin:['El total es 2 + 4 + 6 + 11 = 23 bits, sin haber escrito ningún código. La a queda a profundidad 1 y las demás a profundidad 3: 5 × 1 + 6 × 3 = 23.',
{figura:faGrafo({nodos:{'11':[280,30],a:[180,80],'6':[380,80],'2':[280,140],'4':[470,140],c:[240,200],d:[320,200],b:[430,200],r:[510,200]},aristas:[['11','a',0],['11','6',1],['6','2',0],['6','4',1],['2','c',0],['2','d',1],['4','b',0],['4','r',1]],alto:230,titulo:'Árbol de Huffman de abracadabra'}),pie:'Códigos: a 0, c 100, d 101, b 110 y r 111.'},
'La entropía por letra es 2,04 bits, y 11 letras darían un mínimo de 22,4. Huffman se queda a menos de un bit.']},
codigo:[{t:'Construir los códigos',p:['El montículo guarda tuplas de peso, orden y árbol. El segundo valor deshace los empates y evita comparar árboles.'],
src:String.raw`import heapq
from collections import Counter

def codigos(texto):
    monton = []
    orden = 0
    for letra, peso in sorted(Counter(texto).items()):
        heapq.heappush(monton, (peso, orden, letra))
        orden += 1
    while len(monton) > 1:
        p1, _, a = heapq.heappop(monton)
        p2, _, b = heapq.heappop(monton)
        heapq.heappush(monton, (p1 + p2, orden, (a, b)))
        orden += 1
    tabla = {}
    def bajar(nodo, codigo):
        if isinstance(nodo, tuple):
            bajar(nodo[0], codigo + "0")
            bajar(nodo[1], codigo + "1")
        else:
            tabla[nodo] = codigo or "0"
    bajar(monton[0][2], "")
    return tabla

texto = "abracadabra"
tabla = codigos(texto)
for letra in sorted(tabla):
    print(letra, tabla[letra])
bits = "".join(tabla[l] for l in texto)
print(bits, len(bits), "bits")`,
observa:['Las longitudes pueden no coincidir con las del ejemplo, porque los empates se resuelven de otra manera. El total sigue siendo 23. Prueba con `"aaaaaaab"`: gasta 8 bits aunque la entropía da 4,3.']}],
ejercicios:[
{p:'Las frecuencias son 1, 1, 2 y 4. ¿Cuántos bits ocupa el mensaje con Huffman?',r:14,u:'bits',pista:'Suma el peso de cada unión.',sol:'1 + 1 = 2, 2 + 2 = 4, 4 + 4 = 8. La suma es 14.',py:'import heapq\nh=[1,1,2,4];t=0\nwhile len(h)>1:\n    s=heapq.heappop(h)+heapq.heappop(h);t+=s;heapq.heappush(h,s)\nprint(t)'},
{p:'¿Cuánto vale la suma de Kraft para longitudes 1, 2, 2 y 3? Usa tres decimales.',r:1.125,tol:.001,u:'',pista:'1/2 + 1/4 + 1/4 + 1/8.',sol:'Da 1,125. Supera 1, así que no existe ningún código prefijo con esas longitudes.',py:'print(sum(2**-l for l in [1,2,2,3]))'},
{p:'Con los códigos a 0, c 100, d 101, b 110 y r 111, ¿qué palabra es 1100111100?',r:'barc',u:'',pista:'Lee hasta completar un código y vuelve a empezar.',sol:'110 es b, 0 es a, 111 es r y 100 es c.',py:String.raw`t={"0":"a","100":"c","101":"d","110":"b","111":"r"}
o=c=""
for x in "1100111100":
    c+=x
    if c in t: o+=t[c];c=""
print(o)`}],
reto:{t:'Descifrar y detectar códigos malos',p:['Completa `descifrar(bits, tabla)`. `tabla` va de símbolo a código. Devuelve el texto. Si sobran bits al final, devuelve `None`.','Antes, comprueba que es un código prefijo. Si algún código es el comienzo de otro, devuelve también `None`.'],
plantilla:String.raw`def descifrar(bits, tabla):
    # 1. Comprueba los prefijos
    # 2. Lee los bits de uno en uno
    return ""`,
solucion:String.raw`def descifrar(bits, tabla):
    codigos = list(tabla.values())
    for i in range(len(codigos)):
        for j in range(len(codigos)):
            if i != j and codigos[j].startswith(codigos[i]):
                return None
    inverso = {c: s for s, c in tabla.items()}
    texto, actual = "", ""
    for b in bits:
        actual += b
        if actual in inverso:
            texto += inverso[actual]
            actual = ""
    return texto if actual == "" else None`,
casos:[['descifrar("0100", {"a": "0", "b": "10"})','"aba"'],['descifrar("011", {"a": "0", "b": "10"})','None'],['descifrar("01", {"a": "0", "b": "01"})','None'],['descifrar("", {"a": "0", "b": "1"})','""'],['descifrar("110", {"x": "11", "y": "0"})','"xy"']],
comentario:'Un descompresor real lee varios bits a la vez y consulta una tabla. La lógica es la misma.'},
practica:['Los formatos ZIP, PNG y gzip aplican Huffman después de buscar repeticiones, como verás en [[26.03]]. JPEG lo aplica tras descartar detalles de la imagen.','Un solo bit perdido descoloca la lectura de todo lo que sigue. Por eso los formatos dividen los datos en bloques y añaden una comprobación, como las de [[26.05]].','En proyectos corrientes, usa `gzip` o `zstandard`. Escribir Huffman tiene sentido para aprender o para formatos muy especiales.'],
errores:[
['Unir símbolos de frecuencia alta','Siempre se toman los dos pesos menores de los que quedan, contando los nodos ya unidos.'],
['Olvidar el nodo nuevo','Tras unir dos árboles, el resultado vuelve al montón y compite con los demás.'],
['Creer que hay un solo árbol correcto','Con empates salen árboles distintos. Todos tienen el mismo coste total.'],
['Dejar código vacío con un solo símbolo','Un texto como `aaaa` produce un árbol sin ramas. Hay que darle un bit o guardar solo la longitud.']],
test:[
['¿Qué propiedad evita los separadores?',['Que ningún código sea el comienzo de otro','Que todos los códigos tengan la misma longitud','Que los más frecuentes sean los más cortos'],0,'Al completar un código no hay duda de que ha terminado.'],
['¿Qué dos árboles se unen en cada paso?',['Los dos de menor peso','Los dos de mayor peso','El de mayor y el de menor peso'],0,'Así los menos frecuentes acaban más profundos.'],
['Una fuente tiene un símbolo con probabilidad 0,99. ¿Qué le pasa a Huffman?',['Gasta al menos 1 bit por símbolo, muy por encima de la entropía','Le asigna un código de 0,014 bits, igual que la entropía','Le da el código más largo de todo el árbol'],0,'Los códigos tienen un número entero de bits. La codificación aritmética evita ese límite.'],
['¿Qué indica una suma de Kraft de 1,2?',['Que no hay código prefijo con esas longitudes','Que el código es prefijo, pero no es óptimo','Que aún se pueden acortar algunos códigos'],0,'La suma no puede pasar de 1.'],
['Dos árboles de Huffman del mismo texto dan códigos distintos. ¿Qué comparten?',['El total de bits','El código más largo','La forma del árbol'],0,'Los empates permiten varias soluciones óptimas.']],
fuentes:[['Stanford EE274 · Apuntes de compresión sin pérdida (inglés)','https://stanforddatacompressionclass.github.io/notes/lossless_iid/coverpage.html'],['RFC 1951 · DEFLATE, con sus códigos de Huffman canónicos (inglés)','https://www.rfc-editor.org/info/rfc1951/']]
})

ampliar('26.03',{
minutos:60,
clave:'Los datos reales repiten fragmentos. LZ77 sustituye cada repetición por una referencia: retrocede tantos bytes y copia tantos. El diccionario es el propio texto ya leído, así que no hay que enviarlo aparte.',
objetivos:['Comprimir y descomprimir un texto corto con LZ77.','Explicar cómo funciona una copia que se solapa consigo misma.','Describir qué hace DEFLATE en cada etapa.','Elegir un formato según velocidad y tamaño.'],
requiere:['26.02','25.03'],
abre:['26.07'],
desarrollo:[
{t:'Lo que Huffman no ve',p:[
'El texto `ababababab` tiene dos letras igual de frecuentes. Huffman le asigna un bit por letra y no gana más. Tú ves enseguida que son cinco copias de `ab`. Para aprovecharlo hay que mirar fragmentos y no símbolos sueltos.',
'Abraham Lempel y Jacob Ziv publicaron en 1977 una solución que sigue dentro de casi todos los compresores.']},
{t:'Literales y referencias',p:[
'El compresor recorre el texto. En cada posición busca hacia atrás el fragmento más largo que coincide con lo que viene. Si lo encuentra, escribe una pareja **(distancia, longitud)**. Si no, escribe la letra tal cual, un **literal**.',
'Una referencia ocupa espacio, así que solo compensa a partir de cierta longitud. DEFLATE exige al menos tres bytes.',
'Solo se busca en una **ventana** con lo más reciente. Una ventana grande encuentra más repeticiones y gasta más memoria.']},
{t:'Copias que se solapan',p:[
'La longitud puede ser mayor que la distancia. En `aaaaaa`, tras el primer literal, la referencia es (1, 5): retrocede uno y copia cinco. Parece imposible, porque esos cinco aún no existen.',
'Funciona porque se copia de uno en uno. Cada letra copiada queda disponible para la siguiente. Así se codifican de un golpe las rachas y los patrones cortos.']},
{t:'DEFLATE y sus descendientes',p:[
'**DEFLATE**, el método de ZIP, gzip y PNG, busca repeticiones en una ventana de 32 KiB y después aplica Huffman a literales, longitudes y distancias. Las dos etapas se complementan: una elimina repeticiones y la otra aprovecha las frecuencias.',
{tabla:{cab:['Formato','Carácter','Uso habitual'],filas:[['gzip','Compatible con todo','Web, registros'],['Brotli','Más compacto, lento al comprimir a fondo','Recursos web preparados de antemano'],['Zstandard','Rápido y con niveles muy variados','Copias, bases de datos, paquetes'],['LZ4','Muy rápido, comprime menos','Datos temporales y memoria'],['xz','Muy compacto y lento','Distribución de software']]}}]},
{t:'No se puede comprimir todo',p:[
'Ningún compresor sin pérdida reduce todos los archivos. Hay 2^{n} archivos de n bits y solo 2^{n} − 1 más cortos. Si todos encogieran, dos distintos darían el mismo resultado y no sabrías cuál recuperar.',
'Un compresor apuesta por los datos que se parecen a los reales. A los demás los alarga un poco.']}
],
formal:[
{n:'Referencia',f:'(d, l): copia l símbolos desde la posición actual − d',d:'Se exige 1 ≤ d ≤ lo ya escrito. l puede superar a d.'},
{n:'Límites de DEFLATE',f:'3 ≤ l ≤ 258, d ≤ 32.768',d:'Por debajo de tres bytes, la referencia no suele compensar.'},
{n:'Razón de compresión',f:'tamaño original / tamaño comprimido',d:'Una razón de 4 deja el archivo en el 25 %. Conviene decir cuál de las dos cifras das.'},
{n:'Argumento del palomar',f:'2^{0} + 2^{1} + … + 2^{n−1} = 2^{n} − 1 < 2^{n}',d:'Hay menos textos cortos que textos de longitud n.'}],
ejemplo:{t:'Descomprimir paso a paso',p:[
'Recibes estas instrucciones: los literales t, r, a, después (3, 4), el literal c y por último (5, 3). Reconstruye el texto.'],
traza:{cab:['Instrucción','Se añade','Texto acumulado'],filas:[['t, r, a','tra','tra'],['(3, 4)','trat','tratrat'],['c','c','tratratc'],['(5, 3)','tra','tratratctra']]},
fin:['En la segunda línea, la longitud 4 supera a la distancia 3. Se copian t, r, a y después la t que se acaba de escribir.',
'En la última, cuenta desde el final de `tratratc`: la c está a distancia 1, la t a 2, la a a 3, la r a 4 y otra t a 5. Desde ahí se copian tres letras, `tra`.']},
codigo:[{t:'LZ77 en los dos sentidos',p:['La búsqueda es exhaustiva para que se lea bien. Los compresores reales usan una tabla hash de fragmentos de tres o cuatro bytes.'],
src:String.raw`def comprimir(texto, ventana=32, minimo=3):
    i, salida = 0, []
    while i < len(texto):
        largo, dist = 0, 0
        for j in range(max(0, i - ventana), i):
            k = 0
            while i + k < len(texto) and texto[j + k] == texto[i + k]:
                k += 1
            if k > largo:
                largo, dist = k, i - j
        if largo >= minimo:
            salida.append((dist, largo))
            i += largo
        else:
            salida.append(texto[i])
            i += 1
    return salida

def descomprimir(piezas):
    texto = ""
    for p in piezas:
        if isinstance(p, tuple):
            for _ in range(p[1]):
                texto += texto[-p[0]]
        else:
            texto += p
    return texto

for t in ["abracadabra", "aaaaaaaa", "tratratctra", "murciélago"]:
    piezas = comprimir(t)
    print(t, piezas, descomprimir(piezas) == t)`,
observa:['`murciélago` no repite nada y queda en diez literales. Un formato real gastaría además algún bit para distinguir literales de referencias, así que ocuparía más que el original.']}],
ejercicios:[
{p:'Descomprime: a, b, (2, 6), c. ¿Qué texto sale?',r:'ababababc',u:'',pista:'Copia de uno en uno.',sol:'`ab` más seis letras que repiten el patrón, `ababab`, y una c.',py:String.raw`s=""
for p in ["a","b",(2,6),"c"]:
    if type(p)==tuple:
        for _ in range(p[1]): s+=s[-p[0]]
    else: s+=p
print(s)`},
{p:'Un literal gasta 9 bits y una referencia 24. ¿Cuántos bits ocupa `abracadabra` codificada como siete literales y (7, 4)?',r:87,u:'bits',pista:'Suma los dos tipos de pieza.',sol:'7 × 9 + 24 = 87. Con 8 bits por letra serían 88: en textos tan cortos casi no se gana.',py:'print(7*9+24)'},
{p:'Con esos mismos costes, ¿cuál es la longitud mínima de una repetición para que la referencia ocupe menos que los literales?',r:3,u:'letras',pista:'Compara 24 con 9, 18, 27…',sol:'Dos literales cuestan 18, menos que 24. Tres cuestan 27, así que desde 3 compensa.',py:'l=1\nwhile 9*l<=24: l+=1\nprint(l)'}],
reto:{t:'Un descompresor que no se fía',p:['Completa `expandir(piezas, maximo)`. Las piezas son letras o parejas `(distancia, longitud)`. Devuelve el texto.','Devuelve `None` si una distancia es menor que 1 o apunta antes del comienzo, o si el resultado supera `maximo` letras.'],
plantilla:String.raw`def expandir(piezas, maximo):
    texto = ""
    # Procesa cada pieza y vigila los límites
    return "pendiente"`,
solucion:String.raw`def expandir(piezas, maximo):
    texto = ""
    for p in piezas:
        if isinstance(p, tuple):
            d, l = p
            if d < 1 or d > len(texto) or len(texto) + l > maximo:
                return None
            for _ in range(l):
                texto += texto[-d]
        else:
            texto += p
            if len(texto) > maximo:
                return None
    return texto`,
casos:[['expandir(["a", (1, 5)], 100)','"aaaaaa"'],['expandir(["a", "b", "c", (3, 4)], 100)','"abcabca"'],['expandir([(1, 2)], 100)','None'],['expandir(["a", (1, 1000000)], 50)','None'],['expandir([], 10)','""'],['expandir(["a", (0, 2)], 10)','None']],
comentario:'El límite protege de las bombas de descompresión, archivos diminutos que se expanden hasta agotar la memoria. Se comprueba antes de copiar.'},
practica:['Un servidor web envía los textos comprimidos si el navegador anuncia que lo admite. Las imágenes y los vídeos ya vienen comprimidos y no se tocan.','Comprime antes de cifrar, porque los datos cifrados no tienen repeticiones. Hay una excepción: si un atacante puede mezclar su texto con un secreto y ver el tamaño, la longitud delata coincidencias. Los ataques CRIME y BREACH se basaron en eso.','Para elegir, mide con tus datos. Anota la razón de compresión y los megabytes por segundo al comprimir y al descomprimir. Un archivo que se lee mil veces merece una compresión lenta.'],
errores:[
['Copiar el fragmento de golpe','Con longitud mayor que la distancia, el fragmento aún no está completo. Hay que copiar símbolo a símbolo.'],
['Comprimir lo ya comprimido','Un ZIP de un ZIP suele crecer, porque el resultado parece aleatorio.'],
['Confiar en los tamaños del archivo','Quien lo creó pudo falsearlos. Cuenta lo que vas escribiendo y corta al llegar a tu límite.'],
['Comparar formatos en su nivel por defecto','Los niveles no son equivalentes. Compara a igual tiempo o a igual tamaño.']],
test:[
['¿Qué significa la referencia (4, 6)?',['Retrocede 4 y copia 6 símbolos','Copia 4 símbolos desde 6 posiciones atrás','Repite 4 veces los 6 últimos'],0,'Primero va la distancia y después la longitud.'],
['¿Por qué no se envía un diccionario aparte?',['Porque es el texto ya descomprimido','Porque va al final del archivo','Porque es siempre el mismo y viene con el programa'],0,'Quien descomprime ha reconstruido ya todo lo anterior.'],
['¿Qué hace DEFLATE después de buscar repeticiones?',['Aplica Huffman','Cifra el resultado','Elimina detalles'],0,'Las piezas más frecuentes reciben códigos más cortos.'],
['¿Existe un compresor sin pérdida que reduzca cualquier archivo?',['No, porque hay menos textos cortos que largos','Sí, repitiendo el mismo compresor','Sí, pero solo si el archivo es grande'],0,'Dos archivos distintos acabarían siendo iguales.'],
['¿Qué orden conviene en una copia de seguridad?',['Comprimir y después cifrar','Cifrar y después comprimir','Da igual'],0,'El cifrado elimina las repeticiones que el compresor necesita.']],
fuentes:[['RFC 1951 · DEFLATE Compressed Data Format (inglés)','https://www.rfc-editor.org/info/rfc1951/'],['Stanford EE274 · Apuntes de compresión de datos (inglés)','https://stanforddatacompressionclass.github.io/notes/lossless_iid/coverpage.html']]
})

ampliar('26.04',{
minutos:60,
clave:'Todo canal con ruido tiene una velocidad máxima, su capacidad. Por debajo de ella se puede transmitir con tan pocos errores como quieras, añadiendo redundancia bien pensada. Por encima, ningún código lo consigue.',
objetivos:['Calcular la capacidad de un canal binario.','Medir lo que gana y lo que cuesta repetir los bits.','Aplicar la fórmula de Shannon-Hartley a un enlace de radio.','Explicar qué promete el teorema de Shannon y qué no.'],
requiere:['26.01','04.05','08.02'],
abre:['26.05'],
desarrollo:[
{t:'Un canal que se equivoca',p:[
'Una radio, un cable o un disco cambian algún bit de vez en cuando. Un modelo sencillo es el **canal binario simétrico**: cada bit llega invertido con probabilidad p, sin que importe lo que pasó con los demás.',
'Otro modelo es el **canal con borrado**. Algunos bits se pierden, pero sabes cuáles. Se parece a una red que descarta paquetes. Saber dónde está el fallo ayuda mucho.']},
{t:'Repetir ayuda y sale caro',p:[
'La defensa más simple es enviar cada bit tres veces y decidir por mayoría. Con p = 0,1, el error baja del 10 % al 2,8 %. A cambio, envías a un tercio de velocidad.',
'Con cinco repeticiones baja al 0,86 %, a un quinto de velocidad. Parece que un error casi nulo exige una velocidad casi nula. Durante mucho tiempo se creyó eso.']},
{t:'El teorema de Shannon',p:[
'Shannon demostró en 1948 que no es así. Cada canal tiene una **capacidad** C, en bits útiles por uso. Para cualquier velocidad menor que C existen códigos con un error tan pequeño como quieras. Para velocidades mayores, no.',
'El truco consiste en proteger bloques largos y no bits sueltos. En un bloque grande, la proporción de errores es muy estable, y se pueden elegir mensajes lo bastante separados para que no se confundan.',
'El teorema dice que esos códigos existen, sin dar uno práctico. Se tardó décadas. Los códigos turbo, LDPC y polares, que usan el wifi y la telefonía móvil, se quedan muy cerca del límite.']},
{t:'Ancho de banda y ruido',p:[
'En un canal de radio, la capacidad depende del ancho de banda B y de la relación entre señal y ruido. Doblar el ancho dobla la capacidad. Doblar la potencia, con buena señal, añade solo 1 bit por segundo y hercio.',
'La relación se suele dar en decibelios: 10 dB es 10 veces, 20 dB son 100 y 30 dB son 1.000. Hay que pasarla a proporción antes de usar la fórmula.']}
],
formal:[
{n:'Canal binario simétrico',f:'C = 1 − H(p)',d:'H es la entropía de una moneda con probabilidad p. Con p = 1/2, la capacidad es 0.'},
{n:'Canal con borrado',f:'C = 1 − ε',d:'ε es la probabilidad de perder el bit.'},
{n:'Repetición de tres',f:'P(error) = 3p^{2} − 2p^{3}',d:'Fallan dos o las tres copias.'},
{n:'Shannon-Hartley',f:'C = B · log_{2}(1 + S/N)',d:'En bits por segundo. B en hercios y S/N como proporción de potencias.'},
{n:'Decibelios',f:'S/N = 10^{dB/10}',d:'20 dB equivalen a 100.'}],
ejemplo:{t:'Un canal que falla una de cada diez veces',p:[
'Un sensor transmite por un canal con p = 0,1. Comparamos repetir los bits con el límite teórico.'],
traza:{cab:['Copias','Velocidad útil','Error tras votar'],filas:[['1','1','10 %'],['3','0,333','2,8 %'],['5','0,2','0,86 %'],['7','0,143','0,27 %']]},
fin:['La capacidad es 1 − H(0,1) = 1 − 0,469 = 0,531. Existen códigos que transmiten a 0,5 con un error minúsculo. Son más rápidos que la triple repetición y fallan mucho menos.',
'Para enviar 1.000 bits útiles hacen falta al menos 1.000 / 0,531 = 1.883 usos del canal. Con siete copias serían 7.000 y aún quedarían unos tres errores.']},
codigo:[{t:'Repetición y capacidad',p:['La primera función suma las formas de que falle la mayoría. La segunda calcula el límite de Shannon.'],
src:String.raw`import math

def comb(n, k):
    r = 1
    for i in range(k):
        r = r * (n - i) // (i + 1)
    return r

def error(p, n):
    return sum(comb(n, k) * p**k * (1 - p)**(n - k)
               for k in range(n // 2 + 1, n + 1))

def capacidad(p):
    if p in (0, 1):
        return 1.0
    return 1 + p * math.log(p, 2) + (1 - p) * math.log(1 - p, 2)

print("   p   capacidad  error x1  error x3  error x7")
for p in [0.01, 0.05, 0.1, 0.3, 0.5]:
    print(f"{p:>5.2f} {capacidad(p):>9.3f} {error(p,1):>10.4f}"
          f" {error(p,3):>9.4f} {error(p,7):>9.4f}")`,
observa:['Con p = 0,5 la capacidad es cero y repetir no sirve de nada. Prueba con p = 0,99: la capacidad vuelve a ser alta, porque basta invertir todo lo que llega.']}],
ejercicios:[
{p:'Un canal invierte cada bit con probabilidad 0,1. Envías cada bit tres veces. ¿Qué porcentaje de bits queda mal tras votar? Usa un decimal.',r:2.8,tol:.01,u:'%',pista:'3 · 0,01 − 2 · 0,001.',sol:'0,03 − 0,002 = 0,028.',py:'print(round((3*.01-2*.001)*100,1))'},
{p:'Una red pierde el 20 % de los paquetes y sabes cuáles. ¿Cuántos paquetes útiles puedes entregar, como máximo teórico, por cada 1.000 enviados?',r:800,u:'paquetes',pista:'Es un canal con borrado.',sol:'La capacidad es 1 − 0,2 = 0,8. Códigos como Reed-Solomon se acercan mucho.',py:'print(1000*(1-.2))'},
{p:'Un canal de 20 MHz tiene una relación señal ruido de 20 dB. ¿Cuál es su capacidad en megabits por segundo? Redondea al entero.',r:133,u:'Mbit/s',pista:'20 dB son 100 veces. Calcula log_{2} 101.',sol:'20 · 6,658 = 133,2 Mbit/s.',py:'import math\nprint(round(20*math.log2(101)))'}],
reto:{t:'Cuántas copias hacen falta',p:['Completa `copias(p, maximo)`. Devuelve el menor número impar de repeticiones con el que el error por mayoría no pasa de `maximo`.','Si p es 0,5 o más, repetir no mejora: devuelve `None`, salvo que una sola copia ya cumpla.'],
plantilla:String.raw`def copias(p, maximo):
    # Prueba n = 1, 3, 5... y suma las formas de fallar
    pass`,
solucion:String.raw`def copias(p, maximo):
    def comb(n, k):
        r = 1
        for i in range(k):
            r = r * (n - i) // (i + 1)
        return r
    if p <= maximo:
        return 1
    if p >= 0.5:
        return None
    n = 3
    while True:
        error = sum(comb(n, k) * p**k * (1 - p)**(n - k)
                    for k in range(n // 2 + 1, n + 1))
        if error <= maximo:
            return n
        n += 2`,
casos:[['copias(0.1, 0.1)','1'],['copias(0.1, 0.03)','3'],['copias(0.1, 0.01)','5'],['copias(0.1, 0.001)','9'],['copias(0.5, 0.1)','None'],['copias(0, 0)','1']],
comentario:'Para un error de uno entre mil hacen falta nueve copias. Un buen código lograría lo mismo enviando algo más del doble.'},
practica:['Tu móvil mide la señal continuamente y cambia de esquema. Cerca de la antena envía muchos bits por símbolo con poca protección. Lejos, envía menos y con más redundancia.','La fórmula explica por qué se buscan frecuencias nuevas. Aumentar la potencia rinde poco y molesta a los vecinos. Aumentar el ancho de banda multiplica la capacidad.','Las velocidades anunciadas de una red son máximas y brutas. Descuenta cabeceras, esperas, reintentos y el reparto con otros usuarios antes de calcular cuánto tardará una copia.'],
errores:[
['Usar decibelios en la fórmula','30 dB no es S/N = 30. Es 1.000.'],
['Creer que un canal con p = 0,9 es malo','Casi siempre invierte. Si lo sabes, das la vuelta a los bits y tienes un canal con p = 0,1. El peor es p = 0,5.'],
['Leer el teorema como una receta','Garantiza que existen buenos códigos con bloques largos. No dice cómo construirlos ni que decodificarlos sea rápido.'],
['Olvidar que los errores pueden venir juntos','El modelo supone fallos independientes. Un rayón en un disco o una interferencia producen ráfagas, y se combaten mezclando el orden de los bits.']],
test:[
['¿Qué ocurre por debajo de la capacidad del canal?',['Se puede reducir el error tanto como se quiera','El canal deja de alterar los bits que envías','El error no baja de un mínimo fijo'],0,'Es lo que afirma el teorema de Shannon, con bloques suficientemente largos.'],
['¿Cuándo es nula la capacidad de un canal binario simétrico?',['Con p = 0,5','Con p = 1','Con p = 0,1'],0,'Lo que llega no guarda ninguna relación con lo enviado.'],
['¿Qué efecto tiene doblar el ancho de banda, con la misma relación señal ruido?',['Dobla la capacidad','Suma 1 bit por segundo','No cambia nada'],0,'B multiplica directamente al logaritmo.'],
['¿Por qué un borrado es menos grave que un error?',['Porque sabes qué posición falta','Porque el dato llega, aunque sea dudoso','Porque altera menos bits'],0,'Con la posición conocida, la misma redundancia recupera el doble de fallos.'],
['Una relación de 30 dB, ¿qué proporción es?',['1.000','30','10.000'],0,'10 elevado a 30/10.']],
fuentes:[['David MacKay · Information Theory, Inference and Learning Algorithms (inglés)','https://www.cambridge.org/9780521642989'],['Universidad de Edimburgo · Programa del curso Information Theory (inglés)','https://www.drps.ed.ac.uk/21-22/dpt/cxinfr11087.htm']]
})

ampliar('26.05',{
minutos:70,
clave:'Añadir unos pocos bits calculados permite notar que algo ha cambiado, y si están bien elegidos, saber qué bit es y arreglarlo. Todo depende de lo separados que estén entre sí los mensajes válidos.',
objetivos:['Calcular la distancia mínima de un código y lo que permite.','Codificar y corregir un bloque con Hamming (7,4).','Obtener un CRC con una división de bits.','Elegir entre detectar y pedir de nuevo, o corregir.'],
requiere:['26.04','05.05','03.10'],
abre:['26.08'],
desarrollo:[
{t:'Notar que algo ha cambiado',p:[
'La letra del DNI es un código detector. Se obtiene del resto de dividir el número entre 23. Si te equivocas en una cifra, el resto cambia y la letra no encaja.',
'En binario, lo más simple es el **bit de paridad**: se añade un bit para que el número de unos sea par. Detecta un error, o cualquier cantidad impar. Dos errores se anulan y pasan inadvertidos.']},
{t:'La distancia lo decide todo',p:[
'La **distancia de Hamming** entre dos palabras es el número de posiciones en que difieren. La de un código es la menor distancia entre dos palabras válidas distintas.',
'Si es 3, un solo error te deja a distancia 1 de la palabra correcta y al menos a 2 de cualquier otra. Basta con elegir la más cercana. Con distancia 5 se corrigen dos errores.']},
{t:'El código de Hamming',p:[
'Richard Hamming trabajaba en los años cuarenta con una máquina que se detenía al detectar un error. Ideó un código que indica la posición del fallo.',
'En la versión (7,4), las posiciones se numeran de 1 a 7. Las posiciones 1, 2 y 4 son de paridad y las otras llevan datos. La paridad 1 vigila las posiciones cuyo número en binario acaba en 1: 1, 3, 5 y 7. La 2 vigila 2, 3, 6 y 7. La 4 vigila 4, 5, 6 y 7.',
'Al recibir, se suman los números de las paridades que fallan. El resultado, el **síndrome**, es la posición del error. Si es 0, no se ha detectado nada.']},
{t:'CRC: ráfagas de errores',p:[
'En redes y discos los errores suelen venir juntos. El **CRC** trata el mensaje como un número binario muy largo y lo divide entre otro fijo, restando con XOR. El resto se envía detrás. Ethernet, ZIP y PNG usan un CRC de 32 bits.',
'Detecta todas las ráfagas que no superan su longitud. No sirve contra un atacante, que puede recalcularlo. Para eso está [[26.08]].']},
{t:'Corregir o volver a pedir',p:[
'Si el coste de repetir es bajo, basta detectar. Es lo que hace TCP. Si no se puede repetir, hay que corregir: un disco rayado, una sonda espacial o un código QR manchado.',
'**Reed-Solomon** trabaja con bytes enteros. Con k bytes de datos y r añadidos recupera r bytes perdidos si sabe cuáles son, o la mitad si no lo sabe. Está en los QR, los DVD y muchos sistemas de almacenamiento.']}
],
formal:[
{n:'Distancia mínima',f:'d = mín { diferencias entre dos palabras válidas }',d:'En un código lineal es el menor número de unos de una palabra distinta de cero.'},
{n:'Detección',f:'detecta d − 1 errores',d:'Con menos cambios no se llega a otra palabra válida.'},
{n:'Corrección',f:'corrige ⌊(d − 1)/2⌋ errores',d:'Elegir la palabra más cercana es correcto hasta ese número.'},
{n:'Hamming',f:'n = 2^{r} − 1, k = n − r, d = 3',d:'r bits de paridad. Con r = 3, el código (7,4).'},
{n:'CRC',f:'resto de M(x) · x^{r} entre G(x)',d:'G es un polinomio de grado r con coeficientes 0 y 1.'}],
ejemplo:{t:'Corregir un bit',p:[
'Quieres enviar los datos 1011. Van a las posiciones 3, 5, 6 y 7.',
{pasos:[
['Calcula las paridades','La 1 mira 3, 5 y 7: 1, 0, 1, un número par de unos, así que vale 0. La 2 mira 3, 6 y 7: 1, 1, 1, vale 1. La 4 mira 5, 6 y 7: 0, 1, 1, vale 0.'],
['Envía','La palabra completa es 0 1 1 0 0 1 1.'],
['Llega con un fallo','Se invierte la posición 5: 0 1 1 0 1 1 1.']]},
'Quien recibe repite las tres comprobaciones.'],
traza:{cab:['Paridad','Posiciones','Bits recibidos','¿Par?','Suma'],filas:[['1','1, 3, 5, 7','0 1 1 1','No','1'],['2','2, 3, 6, 7','1 1 1 1','Sí','1'],['4','4, 5, 6, 7','0 1 1 1','No','5']]},
fin:['El síndrome es 1 + 4 = 5. Se invierte la posición 5 y se recuperan los datos 1011.',
'Si hubieran fallado dos bits, el síndrome señalaría una tercera posición y la corrección empeoraría el resultado. Por eso las memorias ECC añaden una paridad más: corrigen un error y detectan dos.']},
codigo:[{t:'Hamming (7,4) completo',p:['El síndrome se calcula de una forma compacta: el XOR de los números de todas las posiciones que contienen un 1.'],
src:String.raw`def codificar(d):
    p = [0, 0, d[0], 0, d[1], d[2], d[3]]
    s = sindrome(p)
    for r in (1, 2, 4):
        if s & r:
            p[r - 1] = 1
    return p

def sindrome(p):
    s = 0
    for i, bit in enumerate(p):
        if bit:
            s ^= i + 1
    return s

enviado = codificar([1, 0, 1, 1])
print("Enviado: ", enviado, "síndrome", sindrome(enviado))
for fallos in [[5], [2], [3, 6]]:
    llega = enviado[:]
    for f in fallos:
        llega[f - 1] ^= 1
    s = sindrome(llega)
    if s:
        llega[s - 1] ^= 1
    print("Fallan", fallos, "síndrome", s, "recuperado:", llega == enviado)`,
observa:['Con dos fallos, el programa «corrige» una posición que estaba bien. El código no sabe distinguir ese caso de un error único.']}],
ejercicios:[
{p:'Un código tiene distancia mínima 7. ¿Cuántos errores puede corregir?',r:3,u:'errores',pista:'(7 − 1)/2.',sol:'Con tres errores sigues más cerca de la palabra original que de ninguna otra.',py:'print((7-1)//2)'},
{p:'La letra del DNI sale del resto entre 23, con la lista TRWAGMYFPDXBNJZSQVHLCKE. ¿Qué letra corresponde a 12345678?',r:'Z',u:'',pista:'El resto es 14. La T ocupa la posición 0.',sol:'12345678 = 23 × 536768 + 14. La letra en la posición 14 es la Z.',py:'print("TRWAGMYFPDXBNJZSQVHLCKE"[12345678%23])'},
{p:'Llega la palabra Hamming 1 0 1 1 0 0 1. ¿Qué posición corriges?',r:1,u:'',pista:'Haz el XOR de las posiciones con un 1: 1, 3, 4 y 7.',sol:'1 ⊕ 3 = 2, 2 ⊕ 4 = 6, 6 ⊕ 7 = 1. Falla el bit de paridad 1 y los datos estaban bien.',py:'from functools import reduce\nprint(reduce(lambda a,b:a^b,[i+1 for i,x in enumerate([1,0,1,1,0,0,1]) if x]))'}],
reto:{t:'Calcular un CRC',p:['Completa `crc(mensaje, generador)`. Las dos son cadenas de bits y el generador empieza por 1. Añade al mensaje tantos ceros como bits tiene el generador menos uno. Divide usando XOR y devuelve el resto como cadena de esa longitud.','La división alinea el generador con cada 1 que encuentra dentro de la parte del mensaje.'],
plantilla:String.raw`def crc(mensaje, generador):
    r = len(generador) - 1
    bits = [int(b) for b in mensaje] + [0] * r
    # Recorre las posiciones del mensaje
    return ""`,
solucion:String.raw`def crc(mensaje, generador):
    r = len(generador) - 1
    bits = [int(b) for b in mensaje] + [0] * r
    for i in range(len(mensaje)):
        if bits[i]:
            for j, g in enumerate(generador):
                bits[i + j] ^= int(g)
    return "".join(str(b) for b in bits[len(mensaje):])`,
casos:[['crc("1101011011", "10011")','"1110"'],['crc("0000", "1011")','"000"'],['crc("1", "11")','"1"'],['crc("1011", "11")','"1"'],['crc("110", "11")','"0"']],
comentario:'Con el generador 11, el CRC es el bit de paridad. Quien recibe divide el mensaje junto con el CRC y espera un resto cero.'},
practica:['Las memorias de los servidores usan ECC. Un bit cambiado en una base de datos sin protección puede copiarse a todas las réplicas antes de que nadie lo note.','Los sistemas de almacenamiento reparten cada archivo en varios trozos con Reed-Solomon. Con 10 trozos de datos y 4 de paridad sobreviven a cuatro discos rotos ocupando 1,4 veces el original. Guardar tres copias completas ocuparía 3 veces y soportaría dos fallos.','Al diseñar un formulario, comprueba en el navegador los dígitos de control de un IBAN o un DNI. Evita viajes al servidor, aunque no demuestra que la cuenta exista.'],
errores:[
['Usar un CRC como protección contra manipulaciones','Cualquiera puede recalcularlo. Detecta accidentes y no ataques.'],
['Suponer que síndrome cero es ausencia de errores','Tres errores pueden transformar una palabra válida en otra. Solo se garantiza hasta d − 1.'],
['Contar corrección y detección a la vez','Un código de distancia 3 corrige uno o detecta dos. No puede hacer las dos cosas con la misma palabra.'],
['Olvidar los errores en los bits de control','También viajan por el canal y pueden fallar. En Hamming, el síndrome señala entonces su propia posición.']],
test:[
['¿Qué detecta un bit de paridad?',['Un número impar de errores','Cualquier número de errores','Un error y su posición'],0,'Un número par de cambios conserva la paridad.'],
['Un código tiene distancia 4. ¿Qué puede hacer?',['Corregir uno y detectar dos','Corregir dos y detectar uno','Corregir hasta tres'],0,'Es lo que hacen las memorias ECC.'],
['En Hamming (7,4), el síndrome vale 6. ¿Qué haces?',['Inviertes la posición 6','Pides el mensaje de nuevo','Inviertes las posiciones 2 y 4'],0,'Fallan las paridades 2 y 4, y la única posición vigilada solo por esas dos es la 6.'],
['¿Por qué usa Ethernet un CRC y no un código corrector?',['Porque es barato volver a enviar la trama','Porque no se pueden corregir tramas','Porque el cable no produce errores'],0,'Detectar cuesta 4 bytes. La trama dañada se descarta y otra capa la repite si hace falta.'],
['Reed-Solomon añade 4 bytes. ¿Cuántos bytes perdidos en posiciones conocidas recupera?',['4','2','8'],0,'Si no se conocen las posiciones, solo la mitad.']],
fuentes:[['David MacKay · Information Theory, Inference and Learning Algorithms (inglés)','https://www.cambridge.org/9780521642989'],['Universidad de Edimburgo · Programa del curso Information Theory (inglés)','https://www.drps.ed.ac.uk/21-22/dpt/cxinfr11087.htm']]
})

ampliar('26.06',{
minutos:75,
clave:'AES transforma bloques de 16 bytes con una clave secreta. Repite varias rondas de cuatro pasos sencillos: sustituir, desplazar, mezclar y sumar la clave. Ninguno protege por sí solo. Juntos hacen que cada bit de salida dependa de toda la entrada.',
objetivos:['Explicar qué es un cifrado por bloques y qué se espera de él.','Seguir los cuatro pasos de una ronda de AES.','Multiplicar bytes en el cuerpo que usa AES.','Estimar el coste de probar todas las claves.'],
requiere:['19.05','03.10','01.03'],
abre:['26.07','26.08'],
desarrollo:[
{t:'Una caja con llave para 16 bytes',p:[
'Un **cifrado por bloques** toma un bloque de tamaño fijo y una clave, y devuelve otro bloque del mismo tamaño. Con la clave se puede deshacer. Sin ella, el resultado debe parecer elegido al azar.',
'**AES** trabaja con bloques de 128 bits y claves de 128, 192 o 256. Es el resultado de un concurso público que ganó Rijndael, de Joan Daemen y Vincent Rijmen, y es estándar en Estados Unidos desde 2001. El método es conocido por todos. El único secreto es la clave, como pide el **principio de Kerckhoffs**.']},
{t:'Confusión y difusión',p:[
'Shannon propuso dos objetivos para un buen cifrado. La **confusión** esconde la relación entre la clave y el resultado. La **difusión** reparte la influencia de cada bit de entrada por toda la salida.',
'Si cambias un solo bit del mensaje, deben cambiar más o menos la mitad de los bits cifrados. Es el efecto avalancha.']},
{t:'Una ronda',p:[
'Los 16 bytes se colocan en una tabla de 4 por 4, por columnas. Cada ronda aplica cuatro pasos.',
{pasos:[
['SubBytes','Cada byte se cambia por otro según una tabla fija, la caja S. Es el único paso no lineal y aporta la confusión.'],
['ShiftRows','La fila 0 se queda igual y las demás giran 1, 2 y 3 posiciones. Así los bytes de una columna se reparten entre todas.'],
['MixColumns','Cada columna se multiplica por una matriz. Cada byte nuevo depende de los cuatro anteriores.'],
['AddRoundKey','Se hace XOR con una clave de ronda, derivada de la clave principal.']]},
'Hay 10, 12 o 14 rondas según el tamaño de la clave. La última omite MixColumns. Tras dos rondas, cada byte ya depende de los 16 de la entrada.']},
{t:'Una aritmética donde nada se desborda',p:[
'MixColumns multiplica bytes, y un producto normal no cabría en un byte. AES usa un **cuerpo finito** de 256 elementos. Sumar es hacer XOR. Multiplicar por 2 es desplazar un bit a la izquierda y, si se sale un 1, hacer XOR con 0x1B.',
'Con eso se multiplica por cualquier número. Por 3, por ejemplo, es el doble más el original: 2x ⊕ x.']},
{t:'¿Se puede romper?',p:[
'Probar las 2^{128} claves es inviable. Los mejores ataques conocidos contra AES completo apenas mejoran esa búsqueda. En la práctica, los fallos vienen de otro lado: claves mal generadas, modos mal usados o programas que filtran información por el tiempo que tardan.',
{nota:'Este código es para entender el método. En un proyecto usa siempre una biblioteca revisada. Los procesadores tienen instrucciones propias para AES, más rápidas y sin tiempos delatores.'}]}
],
formal:[
{n:'Cifrado por bloques',f:'E_{k}: {0,1}^{128} → {0,1}^{128}, invertible',d:'Para cada clave es una permutación de los bloques.'},
{n:'Suma en el cuerpo',f:'a + b = a ⊕ b',d:'Restar es la misma operación.'},
{n:'Producto por 2',f:'2·a = (a << 1) ⊕ (0x1B si a ≥ 0x80)',d:'Quedándose con 8 bits.'},
{n:'MixColumns',f:'b_{0} = 2a_{0} ⊕ 3a_{1} ⊕ a_{2} ⊕ a_{3}',d:'Las otras tres filas giran los coeficientes 2, 3, 1, 1.'},
{n:'Rondas',f:'10, 12 o 14',d:'Para claves de 128, 192 y 256 bits.'}],
ejemplo:{t:'Mezclar una columna',p:[
'La columna de entrada es DB, 13, 53, 45 en hexadecimal. Calcula el primer byte: 2·DB ⊕ 3·13 ⊕ 53 ⊕ 45.'],
traza:{cab:['Término','Cálculo','Resultado'],filas:[['2 · DB','DB empieza por 1. Desplazado, B6. Con XOR 1B','AD'],['3 · 13','2 · 13 = 26, y 26 ⊕ 13','35'],['53','Queda igual','53'],['45','Queda igual','45'],['XOR de todos','AD ⊕ 35 = 98, 98 ⊕ 53 = CB, CB ⊕ 45','8E']]},
fin:['El primer byte es 8E. Con las otras filas salen 4D, A1 y BC. Cambia un bit de la entrada y verás que cambian los cuatro.']},
codigo:[{t:'Multiplicar como AES',p:['`por` multiplica dos bytes sumando los desplazamientos que hacen falta. Es la multiplicación de la escuela, en binario y sin llevadas.'],
src:String.raw`def doble(a):
    a <<= 1
    return (a ^ 0x1B) & 0xFF if a & 0x100 else a

def por(a, b):
    r = 0
    while b:
        if b & 1:
            r ^= a
        a = doble(a)
        b >>= 1
    return r

def mezclar(col):
    m = [2, 3, 1, 1]
    return [por(m[(0 - i) % 4], col[0]) ^ por(m[(1 - i) % 4], col[1])
            ^ por(m[(2 - i) % 4], col[2]) ^ por(m[(3 - i) % 4], col[3])
            for i in range(4)]

def hexa(col):
    return " ".join(f"{b:02X}" for b in col)

print("57 x 83 =", f"{por(0x57, 0x83):02X}")
a = [0xDB, 0x13, 0x53, 0x45]
b = [0xDA, 0x13, 0x53, 0x45]
print(hexa(a), "->", hexa(mezclar(a)))
print(hexa(b), "->", hexa(mezclar(b)))`,
observa:['Las dos columnas se diferencian en un bit y las salidas, en los cuatro bytes. Eso es difusión. MixColumns es lineal, así que por sí sola no protegería nada: hace falta la caja S.']}],
ejercicios:[
{p:'Un bloque AES tiene 128 bits. Si cambias un bit de la entrada, ¿cuántos bits de la salida esperas que cambien de media?',r:64,u:'bits',pista:'La salida debe parecer aleatoria.',sol:'Cada bit cambia con probabilidad cercana a 1/2, así que cambian unos 64.',py:'print(128//2)'},
{p:'En la aritmética de AES, ¿cuánto vale 2 · 0x80? Responde en decimal.',r:27,u:'',pista:'Al desplazar se sale un 1.',sol:'0x80 desplazado queda en 0 con un 1 fuera. Se hace XOR con 0x1B, que es 27.',py:'a=0x80<<1\nprint((a^0x1B)&0xFF)'},
{p:'Un ordenador prueba 10^{18} claves por segundo. ¿Cuántos billones de años tarda en recorrer 2^{128}? Un billón es 10^{12}. Usa un decimal.',r:10.8,tol:.1,u:'billones de años',pista:'2^{128} ≈ 3,4 · 10^{38}. Un año tiene unos 3,15 · 10^{7} segundos.',sol:'3,4 · 10^{20} segundos son unos 1,08 · 10^{13} años.',py:'print(round(2**128/1e18/(365.25*86400)/1e12,1))'}],
reto:{t:'Desplazar las filas',p:['Completa `desplazar(b)`. Recibe los 16 bytes de un bloque como lista. AES los coloca por columnas: el byte i está en la fila `i % 4` y la columna `i // 4`.','La fila f gira f posiciones a la izquierda. Devuelve la lista nueva, también por columnas.'],
plantilla:String.raw`def desplazar(b):
    # El byte de la fila f y columna c viene de la columna c + f
    return b`,
solucion:String.raw`def desplazar(b):
    return [b[4 * ((i // 4 + i % 4) % 4) + i % 4] for i in range(16)]`,
casos:[['desplazar(list(range(16)))','[0, 5, 10, 15, 4, 9, 14, 3, 8, 13, 2, 7, 12, 1, 6, 11]'],['desplazar([1, 0, 0, 0] * 4)','[1, 0, 0, 0] * 4'],['desplazar([0, 1] + [0] * 14)','[0] * 13 + [1, 0, 0]'],['desplazar(desplazar(desplazar(desplazar(list(range(16))))))','list(range(16))']],
comentario:'Al aplicarlo cuatro veces, cada fila da un número entero de vueltas y se recupera el bloque.'},
practica:['AES está en el wifi, en HTTPS y en el cifrado de discos. Con apoyo del procesador, un núcleo cifra varios gigabytes por segundo. Sin él, en dispositivos pequeños, suele elegirse ChaCha20.','AES-128 basta para casi todo. Algunas normas piden 256 bits, y ese tamaño deja más margen frente a futuros ordenadores cuánticos.','El cifrado por bloques es una pieza. Para proteger un mensaje entero necesitas un modo de operación, que verás en [[26.07]]. Una biblioteca de alto nivel te da ya la combinación correcta.'],
errores:[
['Confiar en que el método sea secreto','Los algoritmos caseros se rompen. Uno público ha pasado por años de análisis.'],
['Programar AES para un producto','Aunque dé los resultados correctos, puede filtrar la clave por el tiempo que tarda en consultar la tabla.'],
['Usar una contraseña como clave','Una clave AES son 16 o 32 bytes aleatorios. Una contraseña debe pasar antes por una función de derivación lenta.'],
['Pensar que más bits arreglan un mal uso','AES-256 con las claves guardadas en el repositorio no protege nada.']],
test:[
['¿Qué paso de AES es no lineal?',['SubBytes','ShiftRows','AddRoundKey'],0,'Sin la caja S, todo el cifrado sería un sistema de ecuaciones lineales fácil de resolver.'],
['¿Cuánto mide un bloque de AES-256?',['128 bits','256 bits','192 bits'],0,'El 256 es el tamaño de la clave. El bloque es siempre de 128 bits.'],
['¿Qué dice el principio de Kerckhoffs?',['Que la seguridad depende solo de la clave','Que el método y la clave deben ser secretos','Que la clave debe medir como el mensaje'],0,'Se debe suponer que el atacante conoce el método.'],
['¿Para qué sirve ShiftRows?',['Para repartir los bytes de una columna entre todas','Para que cada byte dependa de la clave','Para sustituir cada byte por otro de la caja S'],0,'Junto con MixColumns extiende cualquier cambio a todo el bloque.'],
['En el cuerpo de AES, ¿cuánto es 0x57 + 0x57?',['0','0xAE','0x57'],0,'Sumar es XOR, y todo valor con XOR consigo mismo da cero.']],
fuentes:[['NIST · FIPS 197, Advanced Encryption Standard (inglés)','https://csrc.nist.gov/pubs/fips/197/final'],['Boneh y Shoup · A Graduate Course in Applied Cryptography, libro gratuito (inglés)','https://cryptobook.us']]
})

ampliar('26.07',{
minutos:70,
clave:'Un cifrado por bloques protege 16 bytes. El modo de operación decide cómo proteger un mensaje entero, y una mala elección lo arruina todo. Usa cifrado autenticado y no repitas nunca un nonce con la misma clave.',
objetivos:['Explicar por qué ECB deja ver patrones.','Describir CTR y lo que ocurre si se repite un nonce.','Distinguir cifrar de autenticar.','Elegir una fuente de números aleatorios adecuada.'],
requiere:['26.06','19.05','04.02'],
abre:['26.08','26.09'],
desarrollo:[
{t:'El problema de trocear',p:[
'La idea inmediata es partir el mensaje en bloques y cifrar cada uno por separado. Se llama **ECB** y es un error. Dos bloques iguales dan el mismo resultado, así que quien mira sabe qué partes se repiten. En una imagen cifrada con ECB se sigue reconociendo la silueta.',
'Un buen cifrado debe dar resultados distintos aunque envíes dos veces lo mismo. Para eso necesita un ingrediente nuevo cada vez: un **nonce** o vector de inicialización. No es secreto y viaja junto al mensaje.']},
{t:'CTR: fabricar una secuencia',p:[
'El modo **CTR** cifra números y no el mensaje. Cifra el nonce con un contador, 0, 1, 2 y así, y obtiene una secuencia que parece aleatoria. Luego hace XOR con el mensaje. Para descifrar se repite la misma operación.',
'Es rápido, se puede hacer en paralelo y no necesita relleno. Tiene una regla estricta: la pareja de clave y nonce no se puede repetir. Si se repite, la secuencia es la misma y al hacer XOR de los dos cifrados desaparece. Queda el XOR de los dos mensajes, y de ahí se sacan ambos con paciencia.']},
{t:'Cifrar no impide modificar',p:[
'En CTR, si alguien invierte un bit del cifrado, se invierte el mismo bit del mensaje. Sin conocer la clave, un atacante puede convertir «pagar 100» en «pagar 900» si sabe dónde está la cifra.',
'El **cifrado autenticado** añade una etiqueta que depende de la clave y del contenido. Al recibir se comprueba primero. Si no coincide, se descarta todo. AES-GCM y ChaCha20-Poly1305 son los más usados.',
'Muchos admiten además **datos asociados**, que no se ocultan pero sí se protegen contra cambios. Sirven para cabeceras o para el identificador del usuario.']},
{t:'Nonces en la práctica',p:[
'GCM usa nonces de 96 bits. Puedes llevar un contador, si estás seguro de no reiniciarlo, o generarlos al azar. Al azar hay riesgo de repetir, y por eso NIST limita a 2^{32} los mensajes con una misma clave. Con repetición, GCM también pierde la protección de las etiquetas.',
'Existen variantes que toleran mejor los descuidos, como AES-GCM-SIV, y otras con nonces de 192 bits, como XChaCha20-Poly1305.']},
{t:'Azar que no se pueda predecir',p:[
'Claves y nonces necesitan un generador **criptográfico**. El sistema operativo reúne ruido de los dispositivos y lo expande. En Python se accede con `secrets` u `os.urandom`. El módulo `random` sirve para simulaciones: con unas pocas salidas se puede reconstruir su estado y predecir las siguientes.']}
],
formal:[
{n:'ECB',f:'C_{i} = E_{k}(P_{i})',d:'Bloques iguales dan cifrados iguales. No se debe usar para mensajes.'},
{n:'CBC',f:'C_{i} = E_{k}(P_{i} ⊕ C_{i−1})',d:'Necesita relleno y un vector inicial imprevisible.'},
{n:'CTR',f:'C_{i} = P_{i} ⊕ E_{k}(nonce, i)',d:'Descifrar es la misma operación.'},
{n:'Nonce repetido',f:'C ⊕ C′ = P ⊕ P′',d:'La secuencia desaparece y queda la relación entre los mensajes.'},
{n:'Repetición al azar',f:'P ≈ q^{2} / 2^{b+1}',d:'q nonces de b bits. Es la paradoja del cumpleaños.'}],
ejemplo:{t:'Un nonce repetido',p:[
'Un sensor cifra una letra por mensaje en modo CTR y usa siempre el mismo nonce. Capturas dos cifrados: 5A y 39 en hexadecimal. Averiguas que el primer mensaje era A, que es 41.'],
traza:{cab:['Paso','Operación','Resultado'],filas:[['Secuencia','5A ⊕ 41','1B'],['Segundo mensaje','39 ⊕ 1B','22'],['Comprobación','5A ⊕ 39 y 41 ⊕ 22','63 y 63']]},
fin:['El segundo mensaje es 22, unas comillas. No has roto AES ni conoces la clave. Has recuperado la secuencia de esa posición, y vale para todos los mensajes con ese nonce.']},
codigo:[{t:'ECB frente a CTR',p:['Se usa un cifrado de juguete con bloques de dos letras. No es seguro, pero basta para ver la diferencia entre los modos.'],
src:String.raw`def cifra(clave, bloque):
    izq, der = bloque >> 8, bloque & 255
    for ronda in range(6):
        f = ((der * 167 + clave * (ronda + 3)) ^ (der >> 3)) & 255
        izq, der = der, izq ^ f
    return izq << 8 | der

def bloques(texto):
    return [ord(texto[i]) << 8 | ord(texto[i + 1])
            for i in range(0, len(texto), 2)]

def ecb(clave, texto):
    return [cifra(clave, b) for b in bloques(texto)]

def ctr(clave, nonce, texto):
    return [b ^ cifra(clave, nonce + i)
            for i, b in enumerate(bloques(texto))]

def ver(nombre, c):
    print(f"{nombre:<14}", " ".join(f"{x:04x}" for x in c))

texto = "SISISISINO"
ver("ECB", ecb(77, texto))
ver("CTR nonce 100", ctr(77, 100, texto))
ver("CTR nonce 200", ctr(77, 200, texto))
otro = ctr(77, 100, "NONONONONO")
ver("XOR de los dos", [a ^ b for a, b in zip(ctr(77, 100, texto), otro)])`,
observa:['La última línea repite nonce. Los bloques iguales a cero señalan dónde coinciden los dos mensajes, y los demás son siempre `SI` XOR `NO`.']}],
ejercicios:[
{p:'Un modo con relleno PKCS#7 usa bloques de 16 bytes. ¿Cuántos bytes se añaden a un mensaje de 45?',r:3,u:'bytes',pista:'El múltiplo siguiente es 48.',sol:'Se añaden 3 bytes, cada uno con el valor 3. Si midiera 48 se añadiría un bloque entero de 16.',py:'print(16-45%16)'},
{p:'Dos mensajes de una letra comparten clave y nonce. Los cifrados son 0x71 y 0x7D, y el primero era S (0x53). ¿Qué letra es el segundo?',r:'_',u:'',pista:'0x71 ⊕ 0x7D ⊕ 0x53.',sol:'0x71 ⊕ 0x7D = 0x0C. 0x0C ⊕ 0x53 = 0x5F.',py:'print(chr(0x71^0x7D^0x53))'},
{p:'¿Cuántos bloques de 16 bytes tiene un archivo de 1 MiB?',r:65536,u:'bloques',pista:'1 MiB son 2^{20} bytes.',sol:'2^{20} / 2^{4} = 2^{16} = 65.536.',py:'print(2**20//16)'}],
reto:{t:'Quitar el relleno con cuidado',p:['Completa `quitar(datos, tam)`. `datos` es una lista de bytes con relleno PKCS#7: si faltan n, se añaden n bytes con valor n, entre 1 y `tam`.','Devuelve los datos sin relleno. Devuelve `None` si la longitud no es múltiplo de `tam`, si está vacía o si el relleno es incorrecto.'],
plantilla:String.raw`def quitar(datos, tam):
    # Mira el último byte y comprueba todos los del relleno
    return datos`,
solucion:String.raw`def quitar(datos, tam):
    if not datos or len(datos) % tam != 0:
        return None
    n = datos[-1]
    if n < 1 or n > tam or datos[-n:] != [n] * n:
        return None
    return datos[:-n]`,
casos:[['quitar([9, 9, 2, 2], 4)','[9, 9]'],['quitar([4, 4, 4, 4], 4)','[]'],['quitar([9, 9, 1, 2], 4)','None'],['quitar([9, 9, 9, 0], 4)','None'],['quitar([9, 9, 1], 4)','None'],['quitar([], 4)','None']],
comentario:'En un servicio real, un error de relleno visible permite a un atacante descifrar mensajes a base de preguntas. La solución es autenticar antes y no llegar nunca a este paso con datos alterados.'},
practica:['Busca en tu biblioteca una función de alto nivel. En Python, el paquete `cryptography` ofrece Fernet, AES-GCM y ChaCha20-Poly1305. En la documentación de cada una comprueba tres cosas: cómo se crea la clave, quién elige el nonce y qué pasa si falla la etiqueta.','Guarda el nonce delante del texto cifrado. No es secreto y sin él no se puede descifrar. Lo que hay que proteger es la clave, como viste en [[19.07]].','Cambia de clave cada cierto tiempo y anota con cuál se cifró cada dato. Así puedes renovarla sin tener que descifrarlo todo el mismo día.'],
errores:[
['Usar ECB porque es el valor por defecto','Algunas bibliotecas antiguas lo aplican si no dices nada. Indica siempre el modo.'],
['Dejar un nonce fijo en el código','Funciona en las pruebas y expone todos los mensajes.'],
['Procesar los datos antes de comprobar la etiqueta','Un mensaje manipulado ya habrá causado efectos. Se verifica primero.'],
['Reiniciar el contador al encender','Un dispositivo que guarda el contador solo en memoria repite nonces después de un corte de luz.']],
test:[
['¿Qué revela ECB?',['Qué bloques se repiten','La clave','La longitud de la clave'],0,'El mismo bloque produce siempre el mismo cifrado.'],
['¿Debe ser secreto el nonce?',['No, pero no se puede repetir con la misma clave','Sí, y se guarda junto a la clave para que nadie lo vea','No, y puede repetirse si cambia el mensaje'],0,'Se envía junto al mensaje.'],
['Con CTR sin autenticación, un atacante invierte un bit del cifrado. ¿Qué ocurre?',['Se invierte ese mismo bit del mensaje','Se altera solo ese bloque entero','El descifrado falla y avisa'],0,'El XOR traslada el cambio de forma exacta. Por eso hace falta una etiqueta.'],
['¿Qué usarías en Python para crear una clave?',['`secrets.token_bytes(32)`','`random.getrandbits(256)`','`hashlib.sha256(b"clave")`'],0,'`secrets` usa el generador criptográfico del sistema.'],
['La etiqueta de GCM no coincide. ¿Qué haces con el mensaje?',['Descartarlo','Mostrarlo con un aviso','Descifrarlo con ECB'],0,'No se puede confiar en ningún byte.']],
fuentes:[['RFC 8439 · ChaCha20 and Poly1305 (inglés)','https://www.rfc-editor.org/info/rfc8439/'],['OWASP · Cryptographic Storage Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html'],['NIST · Técnicas de cifrado por bloques y sus publicaciones (inglés)','https://csrc.nist.gov/Projects/block-cipher-techniques/publications']]
})

ampliar('26.08',{
minutos:70,
clave:'Una función hash resume cualquier dato en una huella corta que nadie sabe falsificar. Para demostrar quién envía un mensaje hace falta mezclarla con una clave. Para guardar contraseñas hace falta que sea lenta a propósito.',
objetivos:['Distinguir resistencia a preimagen y a colisión.','Usar la paradoja del cumpleaños para elegir una longitud.','Explicar por qué un MAC necesita clave.','Guardar contraseñas con sal y una función lenta.'],
requiere:['11.06','26.05','26.07'],
abre:['26.09','24.04'],
desarrollo:[
{t:'Una huella de tamaño fijo',p:[
'SHA-256 toma un texto de cualquier longitud y devuelve 256 bits. El mismo texto da siempre la misma huella. Cambiar una coma la cambia por completo.',
'Las tablas hash de [[11.06]] solo necesitan repartir bien. Aquí se exige más: que nadie pueda buscar coincidencias a propósito.',
{lista:['**Preimagen.** Dada una huella, no se puede encontrar un texto que la produzca.','**Segunda preimagen.** Dado un texto, no se puede encontrar otro con la misma huella.','**Colisión.** No se pueden encontrar dos textos cualesquiera con la misma huella.']},
'MD5 y SHA-1 están rotas para colisiones. No las uses para firmas ni para verificar archivos de terceros.']},
{t:'El cumpleaños',p:[
'Las colisiones existen, porque hay más textos que huellas. La cuestión es cuánto cuesta dar con una. En un grupo de 23 personas hay más de un 50 % de probabilidad de que dos cumplan años el mismo día. Hay pocas personas, pero 253 parejas.',
'Con huellas de b bits basta probar unos 2^{b/2} textos. Una huella de 64 bits cae con unos miles de millones de intentos, al alcance de cualquier ordenador. Con 256 bits serían 2^{128}, inviable.']},
{t:'Con clave: MAC',p:[
'Publicar la huella junto a un archivo protege de errores. No protege de un atacante, que cambia el archivo y también la huella. Un **MAC** incluye una clave secreta: solo quien la conoce puede crear o comprobar la etiqueta.',
'Hacer `hash(clave + mensaje)` parece suficiente y no lo es con SHA-256. Por su construcción, se puede continuar el cálculo y añadir texto al final sin saber la clave. **HMAC** aplica el hash dos veces y evita ese problema.',
'Compara las etiquetas con una función de tiempo constante, como `hmac.compare_digest`. Un `==` corriente termina antes cuanto antes difieren, y ese tiempo da pistas.']},
{t:'Contraseñas: lento a propósito',p:[
'Si roban tu base de datos, el atacante probará millones de contraseñas y comparará. SHA-256 es rapidísima, y eso aquí le favorece a él.',
{pasos:[
['Sal','Un valor aleatorio distinto para cada usuario, guardado junto a la huella. Impide usar tablas calculadas de antemano y que dos contraseñas iguales se vean iguales.'],
['Función lenta','Argon2id, scrypt o bcrypt gastan tiempo, y las dos primeras también mucha memoria. Una comprobación cuesta unas décimas de segundo. Miles de millones, siglos.'],
['Parámetros guardados','Se almacenan junto a la huella para poder subirlos cuando mejoren los equipos.']]},
'OWASP recomienda Argon2id con al menos 19 MiB de memoria, 2 iteraciones y paralelismo 1.']}
],
formal:[
{n:'Función hash',f:'h: {0,1}* → {0,1}^{b}',d:'Entrada de cualquier longitud y salida de b bits.'},
{n:'Coste de una preimagen',f:'≈ 2^{b} intentos',d:'Probando textos al azar.'},
{n:'Coste de una colisión',f:'≈ 1,18 · 2^{b/2} intentos para un 50 %',d:'La mitad de los bits de seguridad.'},
{n:'HMAC',f:'h((k ⊕ opad) ‖ h((k ⊕ ipad) ‖ m))',d:'opad e ipad son constantes. ‖ significa unir.'},
{n:'Contraseña',f:'guardar (sal, parámetros, F(contraseña, sal))',d:'F es una función lenta. La contraseña no se guarda.'}],
ejemplo:{t:'Cuánto aguanta una contraseña robada',p:[
'La contraseña tiene 8 letras minúsculas al azar: 26^{8}, unos 209.000 millones de combinaciones. Suponemos un equipo que calcula 10.000 millones de SHA-256 por segundo y solo 1.000 huellas lentas.'],
traza:{cab:['Protección','Intentos por segundo','Tiempo para probarlas todas'],filas:[['SHA-256','10.000.000.000','21 segundos'],['SHA-256 con sal','10.000.000.000','21 segundos por usuario'],['Argon2id','1.000','6,6 años por usuario'],['Argon2id y 12 letras','1.000','3 millones de años']]},
fin:['La sal no hace más lento un ataque a una persona concreta. Evita atacar a todas a la vez. La función lenta multiplica el coste por diez millones.',
'Si la contraseña es `futbol`, está entre las primeras que se prueban y nada de esto la salva. Por eso conviene rechazar las más usadas.']},
codigo:[{t:'Buscar una colisión corta',p:['El programa usa una huella de juguete y se queda con 12, 16 o 20 bits. Cuenta cuántos textos hace falta probar hasta que dos coinciden.'],
src:String.raw`def huella(texto, bits):
    h = 2166136261
    for c in texto:
        h = ((h ^ ord(c)) * 16777619) % 2**32
    h ^= h >> 15
    h = h * 2246822519 % 2**32
    h ^= h >> 13
    return h % 2**bits

def colision(bits):
    vistos = {}
    i = 0
    while True:
        t = "doc" + str(i)
        h = huella(t, bits)
        if h in vistos:
            return i + 1, vistos[h], t
        vistos[h] = t
        i += 1

for bits in [12, 16, 20]:
    n, a, b = colision(bits)
    print(f"{bits} bits: {2**bits:>8} huellas, colisión tras {n:>5}: {a} y {b}")`,
observa:['Los intentos se parecen a la raíz cuadrada del número de huellas, con bastante variación. Cuatro bits más multiplican por 16 las huellas y solo por unas 4 el trabajo.']}],
ejercicios:[
{p:'¿Cuántas personas hacen falta para que la probabilidad de compartir cumpleaños supere el 50 %, con 365 días igual de probables?',r:23,u:'personas',pista:'Multiplica 364/365 · 363/365 · … hasta bajar de 0,5.',sol:'Con 22 personas es del 47,6 % y con 23, del 50,7 %.',py:'p=1;n=1\nwhile 1-p<=.5:\n    p*=(365-n)/365;n+=1\nprint(n)'},
{p:'¿Cuántos caracteres hexadecimales ocupa una huella SHA-256?',r:64,u:'caracteres',pista:'Cada carácter hexadecimal son 4 bits.',sol:'256 / 4 = 64.',py:'import hashlib\nprint(len(hashlib.sha256(b"").hexdigest()))'},
{p:'Quieres que encontrar una colisión cueste unos 2^{80} intentos. ¿Cuántos bits debe tener la huella?',r:160,u:'bits',pista:'El coste es 2^{b/2}.',sol:'b = 160. Era el tamaño de SHA-1, que además tenía debilidades propias. Hoy se pide al menos 2^{112}.',py:'print(80*2)'}],
reto:{t:'Un árbol de huellas',p:['Un **árbol de Merkle** resume muchos bloques en una sola huella. Completa `raiz(hojas)`. Calcula `h` de cada hoja. Después une las huellas de dos en dos con `h(a + b)` hasta que quede una.','Si en un nivel hay un número impar, la última sube sin cambios. Sin hojas, devuelve `None`. La función `h` ya está escrita.'],
plantilla:String.raw`def h(t):
    x = 7
    for c in t:
        x = (x * 131 + ord(c)) % 1000003
    return str(x)

def raiz(hojas):
    nivel = [h(x) for x in hojas]
    # Une de dos en dos hasta que quede una
    return ""`,
solucion:String.raw`def h(t):
    x = 7
    for c in t:
        x = (x * 131 + ord(c)) % 1000003
    return str(x)

def raiz(hojas):
    nivel = [h(x) for x in hojas]
    if not nivel:
        return None
    while len(nivel) > 1:
        sube = []
        for i in range(0, len(nivel), 2):
            if i + 1 < len(nivel):
                sube.append(h(nivel[i] + nivel[i + 1]))
            else:
                sube.append(nivel[i])
        nivel = sube
    return nivel[0]`,
casos:[['raiz(["a"])','h("a")'],['raiz(["a", "b"])','h(h("a") + h("b"))'],['raiz(["a", "b", "c"])','h(h(h("a") + h("b")) + h("c"))'],['raiz(["a", "b"]) == raiz(["b", "a"])','False'],['raiz([])','None']],
comentario:'Para demostrar que un bloque pertenece a un conjunto de un millón bastan 20 huellas, una por nivel. Git y las cadenas de bloques se apoyan en esta idea.'},
practica:['Git identifica cada confirmación por una huella. Si cambias un archivo antiguo, cambia su huella y la de todo lo posterior.','Un servicio que recibe avisos por internet suele comprobar un HMAC en la cabecera. La clave la comparten los dos extremos. Incluye la fecha en lo que se firma para rechazar mensajes repetidos.','No escribas tu propio sistema de contraseñas. Los marcos web traen uno correcto. Revisa qué función usa, con qué parámetros y si los actualiza cuando el usuario entra.'],
errores:[
['Decir que la contraseña está cifrada','Cifrar es reversible. Una contraseña se guarda con una función que no se puede deshacer.'],
['Usar la misma sal para todos','Dos usuarios con igual contraseña tendrían la misma huella y se podría atacar a todos a la vez.'],
['Aplicar SHA-256 mil veces por tu cuenta','Las tarjetas gráficas lo hacen muy rápido. Las funciones como Argon2id gastan memoria, que es más cara de multiplicar.'],
['Confundir una huella publicada con una firma','Quien puede cambiar el archivo en el servidor puede cambiar también la huella que está al lado.']],
test:[
['¿Por qué una huella de 64 bits es corta para evitar colisiones?',['Porque bastan unos 2^{32} intentos','Porque se puede invertir','Porque hacen falta 2^{64} intentos'],0,'Es la paradoja del cumpleaños: la raíz cuadrada del número de huellas.'],
['¿Para qué sirve la sal?',['Para que contraseñas iguales den huellas distintas','Para que nadie lea la huella sin conocer la sal','Para que la huella sea mucho más larga'],0,'Obliga a atacar a cada usuario por separado.'],
['¿Qué añade un MAC a una función hash?',['Una clave secreta compartida','Una sal distinta en cada mensaje','El cifrado del mensaje'],0,'Sin la clave no se puede crear una etiqueta válida.'],
['¿Qué función elegirías para guardar contraseñas?',['Argon2id','SHA-256','HMAC-SHA-256'],0,'Es lenta y consume memoria a propósito.'],
['¿Por qué comparar etiquetas en tiempo constante?',['Para no revelar cuántos bytes coinciden','Para que todas tarden lo menos posible','Para detectar etiquetas repetidas'],0,'Una comparación que para en la primera diferencia da información con su duración.']],
fuentes:[['OWASP · Password Storage Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html'],['Boneh y Shoup · A Graduate Course in Applied Cryptography, libro gratuito (inglés)','https://cryptobook.us']]
})

ampliar('26.09',{
minutos:80,
clave:'Dos personas que nunca se han visto pueden acordar un secreto por un canal que todos escuchan. Se apoyan en operaciones fáciles de hacer y muy difíciles de deshacer: elevar en aritmética modular y multiplicar primos grandes.',
objetivos:['Calcular un intercambio Diffie-Hellman con números pequeños.','Generar claves RSA, cifrar y descifrar un número.','Obtener un inverso modular con el algoritmo de Euclides.','Explicar por qué hace falta autenticar y añadir relleno.'],
requiere:['03.10','25.07','26.08'],
abre:['26.10','19.06'],
desarrollo:[
{t:'El problema de repartir claves',p:[
'AES necesita que los dos extremos tengan la misma clave. ¿Cómo la acuerdas con una tienda que visitas por primera vez, si alguien puede estar escuchando? En 1976, Whitfield Diffie y Martin Hellman publicaron una respuesta.']},
{t:'Diffie-Hellman',p:[
'Hay un primo p y un número g públicos. Ana elige un secreto a y envía g^{a} mod p. Bruno elige b y envía g^{b} mod p. Cada uno eleva lo que recibe a su secreto y los dos llegan a g^{ab} mod p.',
'Quien escucha ve g^{a} y g^{b}. Para sacar a tendría que resolver el **logaritmo discreto**. Elevar es rápido: con cuadrados sucesivos, un exponente de 2.048 bits exige unos miles de multiplicaciones. Para el camino contrario no se conoce un método eficiente en ordenadores corrientes con números bien elegidos.',
'Si los secretos son nuevos en cada conexión, robar una clave más tarde no permite leer conversaciones antiguas. Es el **secreto hacia delante**, y TLS 1.3 lo exige en las conexiones con certificado.']},
{t:'RSA',p:[
'RSA apareció en 1977. Cada persona tiene una clave pública, que reparte, y otra privada, que guarda.',
{pasos:[
['Elige dos primos','p y q, grandes y al azar. Su producto es n.'],
['Calcula φ','φ = (p − 1)(q − 1). Se mantiene en secreto, igual que p y q.'],
['Elige e','Sin factores comunes con φ. Suele ser 65.537. La clave pública es (n, e).'],
['Calcula d','El inverso de e módulo φ. Es la clave privada.']]},
'Cifrar es c = m^{e} mod n y descifrar, m = c^{d} mod n. Quien pudiera factorizar n obtendría φ y d. Con primos de 1.024 bits o más, nadie sabe hacerlo.']},
{t:'El RSA de los libros no se usa tal cual',p:[
'La fórmula sola es insegura. El mismo mensaje da siempre el mismo cifrado, así que se puede adivinar probando. Además, multiplicar dos cifrados da el cifrado del producto. Se usan rellenos con azar: **OAEP** para cifrar y **PSS** para firmar.',
'También es lento y solo admite mensajes más cortos que n. En la práctica protege una clave AES, o una firma, y el resto lo hace el cifrado simétrico.']},
{t:'¿Con quién estoy hablando?',p:[
'Diffie-Hellman no dice quién está al otro lado. Un intruso puede hacer un intercambio con Ana y otro con Bruno, y pasar los mensajes leyéndolos. Para impedirlo, los valores se firman, y un certificado une la clave de firma con un nombre. Lo viste en [[19.06]].']}
],
formal:[
{n:'Diffie-Hellman',f:'(g^{b})^{a} ≡ (g^{a})^{b} ≡ g^{ab} (mod p)',d:'Los valores enviados son g^{a} y g^{b}.'},
{n:'Claves RSA',f:'n = p · q, e · d ≡ 1 (mod φ(n))',d:'φ(n) = (p − 1)(q − 1).'},
{n:'Corrección de RSA',f:'(m^{e})^{d} ≡ m (mod n)',d:'Se deduce del teorema de Euler y vale para todo m menor que n.'},
{n:'Identidad de Bézout',f:'e · x + φ · y = mcd(e, φ)',d:'Si el mcd es 1, x mod φ es el inverso de e.'},
{n:'Tamaños',f:'RSA de 2.048 bits ≈ 112 bits de seguridad, 3.072 ≈ 128',d:'Equivalencias de NIST frente a ordenadores clásicos.'}],
ejemplo:{t:'Los dos métodos con números pequeños',p:[
'Diffie-Hellman con p = 23 y g = 5. Ana elige 6 y Bruno, 15. RSA con primos 61 y 53, y e = 17.'],
traza:{cab:['Paso','Cálculo','Resultado'],filas:[['Ana envía','5^{6} mod 23','8'],['Bruno envía','5^{15} mod 23','19'],['Secreto de Ana','19^{6} mod 23','2'],['Secreto de Bruno','8^{15} mod 23','2'],['n y φ de RSA','61 · 53 y 60 · 52','3.233 y 3.120'],['Inverso de 17','17 · 2.753 = 46.801 = 15 · 3.120 + 1','d = 2.753'],['Cifrar 65','65^{17} mod 3.233','2.790'],['Descifrar','2.790^{2.753} mod 3.233','65']]},
fin:['Con números así, un atacante prueba los 22 exponentes o factoriza 3.233 en un instante. Los reales tienen más de 600 cifras decimales.']},
codigo:[{t:'De la clave al ataque',p:['El programa genera las claves, cifra una palabra letra a letra y después la rompe factorizando n.'],
src:String.raw`def euclides(a, b):
    x0, x1 = 1, 0
    while b:
        q = a // b
        a, b = b, a % b
        x0, x1 = x1, x0 - q * x1
    return a, x0

p, q, e = 61, 53, 17
n, fi = p * q, (p - 1) * (q - 1)
d = euclides(e, fi)[1] % fi
print("Pública:", (n, e), " Privada:", d)

cifrado = [pow(ord(c), e, n) for c in "HOLA"]
print("Cifrado:", cifrado)
print("Descifrado:", "".join(chr(pow(c, d, n)) for c in cifrado))

f = 2
while n % f:
    f += 1
fi2 = (f - 1) * (n // f - 1)
d2 = euclides(e, fi2)[1] % fi2
print("Factores:", f, n // f, " Clave recuperada:", d2)`,
observa:['Cifra `"AAAA"` y mira el resultado: cuatro números iguales. Es lo que evita el relleno con azar.']}],
ejercicios:[
{p:'Con p = 23 y g = 5, Ana elige 4 y Bruno 3. ¿Cuál es el secreto común?',r:18,u:'',pista:'Es 5^{12} mod 23. Empieza por 5^{2} = 25.',sol:'5^{2} ≡ 2, así que 5^{12} ≡ 2^{6} = 64 ≡ 18.',py:'print(pow(5,12,23))'},
{p:'En RSA, p = 11, q = 3 y e = 3. ¿Cuánto vale d?',r:7,u:'',pista:'φ = 20. Busca un número que multiplicado por 3 deje resto 1.',sol:'3 × 7 = 21 = 20 + 1.',py:'print(pow(3,-1,20))'},
{p:'Con esa clave pública, (33, 3), ¿cuál es el cifrado de 4?',r:31,u:'',pista:'4^{3} = 64.',sol:'64 mod 33 = 31. Al descifrar, 31^{7} mod 33 devuelve 4.',py:'print(pow(4,3,33))'}],
reto:{t:'El inverso modular',p:['Completa `inverso(e, m)`. Devuelve el número d entre 0 y m − 1 tal que `e * d % m` vale 1. Si no existe, devuelve `None`.','Usa el algoritmo de Euclides extendido. Un caso tiene números grandes y no se puede resolver probando.'],
plantilla:String.raw`def inverso(e, m):
    # Lleva la cuenta del coeficiente de e mientras calculas el mcd
    pass`,
solucion:String.raw`def inverso(e, m):
    a, b = e, m
    x0, x1 = 1, 0
    while b:
        q = a // b
        a, b = b, a % b
        x0, x1 = x1, x0 - q * x1
    return x0 % m if a == 1 else None`,
casos:[['inverso(17, 3120)','2753'],['inverso(3, 20)','7'],['inverso(4, 20)','None'],['inverso(1, 5)','1'],['inverso(65537, 2147483647)','65535']],
comentario:'El número de vueltas crece con las cifras de m y no con su valor. Es lo que permite generar claves de miles de bits.'},
practica:['Cuando abres una página HTTPS, el navegador y el servidor hacen un intercambio Diffie-Hellman, casi siempre con curvas elípticas. El servidor firma con la clave de su certificado y todo lo demás va con AES o ChaCha20.','RSA sigue en muchos certificados y firmas. Para claves nuevas usa al menos 2.048 bits, o mejor 3.072. En muchos sistemas nuevos se prefieren las firmas con curvas, por tamaño y velocidad.','En 2012, dos equipos de investigación encontraron miles de claves RSA en internet que compartían un primo, creadas por dispositivos con mal azar. Con dos claves que comparten un primo, un simple máximo común divisor las rompe a las dos.'],
errores:[
['Cifrar mensajes largos con RSA','No caben y sería muy lento. Se cifra una clave simétrica.'],
['Usar RSA sin relleno','Es determinista y se puede manipular. Usa las funciones con OAEP o PSS de la biblioteca.'],
['Fiarse de Diffie-Hellman sin firmas','Protege del que solo escucha, no del que se pone en medio.'],
['Creer que la clave pública sirve para descifrar','Lo cifrado con la pública solo se abre con la privada. Para firmar se usa la privada y se comprueba con la pública.']],
test:[
['¿Qué ve quien escucha un intercambio Diffie-Hellman?',['g^{a} y g^{b}','Los secretos a y b','La clave común'],0,'Para obtener la clave tendría que resolver un logaritmo discreto.'],
['¿Qué permitiría calcular la clave privada de RSA?',['Factorizar n en p y q','Conocer e','Tener muchos cifrados'],0,'Con p y q se calculan φ y d.'],
['¿Qué aporta el secreto hacia delante?',['Que robar una clave después no abre conversaciones pasadas','Que quien robe la clave no pueda suplantar al servidor','Que los mensajes futuros sigan a salvo tras un robo'],0,'Cada sesión usa secretos nuevos que se borran.'],
['¿Cuándo no tiene inverso un número e módulo m?',['Cuando comparten algún factor','Cuando e es un número primo','Cuando m no es primo'],0,'El máximo común divisor tiene que ser 1.'],
['¿Por qué se combina RSA con AES?',['Porque RSA es lento y solo admite mensajes cortos','Porque AES necesita una clave pública','Porque así la clave de AES puede ser más corta'],0,'La parte asimétrica protege la clave y la simétrica, los datos.']],
fuentes:[['RFC 8446 · TLS 1.3 (inglés)','https://www.rfc-editor.org/info/rfc8446/'],['Boneh y Shoup · A Graduate Course in Applied Cryptography, libro gratuito (inglés)','https://cryptobook.us']]
})

ampliar('26.10',{
minutos:80,
clave:'Las curvas elípticas dan la misma seguridad que RSA con claves mucho más pequeñas. Un ordenador cuántico grande rompería las dos. Por eso se están sustituyendo por métodos poscuánticos, empezando por lo que debe seguir siendo secreto dentro de muchos años.',
objetivos:['Sumar puntos en una curva pequeña.','Comparar tamaños de clave de RSA, curvas y ML-KEM.','Explicar qué rompen los algoritmos de Shor y de Grover.','Decidir qué datos conviene proteger antes.'],
requiere:['26.09','24.01','02.02'],
abre:['24.04'],
desarrollo:[
{t:'Sumar puntos',p:[
'Una **curva elíptica** es el conjunto de puntos que cumplen y^{2} = x^{3} + ax + b, con cuentas módulo un primo p. A esos puntos se les añade uno especial, el punto en el infinito, que hace de cero.',
'Se pueden sumar. Con números reales tiene un dibujo: la recta que pasa por P y Q corta la curva en un tercer punto, y su reflejo es P + Q. Módulo p no hay dibujo, pero las fórmulas son las mismas.',
'Sumar un punto consigo mismo k veces se escribe kP. Se hace rápido doblando y sumando. Averiguar k a partir de P y kP es el **logaritmo discreto en curvas**, y no se conoce un atajo como los que existen para los enteros.']},
{t:'Claves pequeñas',p:[
'Como el problema es más difícil, bastan números menores. Una curva de 256 bits equivale a RSA de 3.072. Las claves ocupan 32 bytes, las firmas 64 y todo va más deprisa.',
'Diffie-Hellman funciona igual cambiando potencias por múltiplos: Ana envía aG, Bruno bG y ambos calculan abG. **X25519** es la versión más usada, diseñada para que sea difícil equivocarse al programarla. Para firmas están **Ed25519** y ECDSA.']},
{t:'Lo que cambia con un ordenador cuántico',p:[
'El algoritmo de **Shor** factoriza y calcula logaritmos discretos con eficiencia. Un ordenador cuántico suficientemente grande y fiable rompería RSA, Diffie-Hellman y las curvas. Los actuales no pueden hacerlo, y no hay acuerdo sobre cuándo podrán.',
'El de **Grover** acelera la búsqueda de claves simétricas, pero solo a la raíz cuadrada. AES-256 conserva unos 128 bits de seguridad.',
'El riesgo ya existe para datos duraderos. Alguien puede guardar hoy tráfico cifrado y abrirlo dentro de quince años.']},
{t:'Los nuevos estándares',p:[
'NIST publicó los tres primeros en agosto de 2024.',
{tabla:{cab:['Norma','Método','Para qué'],filas:[['FIPS 203','ML-KEM, basado en retículos','Acordar claves'],['FIPS 204','ML-DSA, basado en retículos','Firmar'],['FIPS 205','SLH-DSA, basado en funciones hash','Firmar, como alternativa conservadora']]}},
'Un **retículo** es una red de puntos regular en muchas dimensiones. Encontrar el punto más cercano a uno dado parece difícil también para los ordenadores cuánticos. NIST eligió después HQC, basado en códigos correctores, como respaldo de ML-KEM.']},
{t:'Dos cerraduras a la vez',p:[
'Los métodos nuevos llevan menos años de análisis. Por eso se combinan: la clave de sesión sale de X25519 y de ML-KEM-768 juntos. Quien quiera romperla tiene que romper los dos. Los navegadores y muchos servidores ya usan esta mezcla en TLS.',
'El precio es el tamaño. Un valor de X25519 son 32 bytes y una clave pública de ML-KEM-768, 1.184.']}
],
formal:[
{n:'Curva',f:'y^{2} ≡ x^{3} + ax + b (mod p)',d:'Con 4a^{3} + 27b^{2} distinto de 0 módulo p.'},
{n:'Pendiente',f:'λ = (y_{2} − y_{1}) / (x_{2} − x_{1}), o (3x_{1}^{2} + a) / (2y_{1}) si P = Q',d:'Dividir es multiplicar por el inverso módulo p.'},
{n:'Suma',f:'x_{3} = λ^{2} − x_{1} − x_{2}, y_{3} = λ(x_{1} − x_{3}) − y_{1}',d:'Si los dos puntos tienen la misma x y las y son opuestas, la suma es el infinito.'},
{n:'Seguridad de una curva de b bits',f:'≈ b/2 bits',d:'El mejor ataque clásico conocido cuesta unos 2^{b/2} pasos.'},
{n:'Desigualdad de Mosca',f:'si x + y > z, llegas tarde',d:'x: años que el dato debe ser secreto. y: años que tardas en migrar. z: años hasta que exista la amenaza.'}],
ejemplo:{t:'Doblar un punto',p:[
'La curva es y^{2} = x^{3} + 2x + 2 módulo 17, y G = (5, 1). Calcula 2G.',
{pasos:[
['Pendiente','(3 · 25 + 2) / (2 · 1) = 77 / 2. Módulo 17, 77 es 9 y el inverso de 2 es 9. λ = 81 mod 17 = 13.'],
['Coordenada x','13^{2} − 5 − 5 = 159, que módulo 17 es 6.'],
['Coordenada y','13 · (5 − 6) − 1 = −14, que módulo 17 es 3.']]},
'Así 2G = (6, 3). La tabla sigue sumando G.'],
traza:{cab:['k','kG','Comprobación'],filas:[['1','(5, 1)','1 = 125 + 10 + 2 = 137 mod 17'],['2','(6, 3)','9 = 216 + 12 + 2 = 230 mod 17'],['3','(10, 6)','36 mod 17 = 2 y 1.022 mod 17 = 2'],['4','(3, 1)','1 = 27 + 6 + 2 = 35 mod 17'],['19','infinito','La secuencia vuelve a empezar']]},
fin:['Los puntos saltan sin orden aparente. Esa irregularidad es lo que hace difícil deshacer la multiplicación. Con 19 puntos se prueba a mano. X25519 tiene un grupo de unos 2^{252}.']},
codigo:[{t:'Un intercambio en la curva pequeña',p:['`multiplicar` dobla y suma según los bits de k, como la potencia rápida. `None` representa el punto en el infinito.'],
src:String.raw`p, a = 17, 2
G = (5, 1)

def sumar(P, Q):
    if P is None:
        return Q
    if Q is None:
        return P
    if P[0] == Q[0] and (P[1] + Q[1]) % p == 0:
        return None
    if P == Q:
        m = (3 * P[0] ** 2 + a) * pow(2 * P[1], p - 2, p)
    else:
        m = (Q[1] - P[1]) * pow((Q[0] - P[0]) % p, p - 2, p)
    x = (m * m - P[0] - Q[0]) % p
    return (x, (m * (P[0] - x) - P[1]) % p)

def multiplicar(k, P):
    R = None
    while k:
        if k & 1:
            R = sumar(R, P)
        P = sumar(P, P)
        k >>= 1
    return R

print([multiplicar(k, G) for k in range(1, 6)])
ana, bruno = 7, 11
A, B = multiplicar(ana, G), multiplicar(bruno, G)
print("Ana envía", A, "y Bruno envía", B)
print("Secretos:", multiplicar(ana, B), multiplicar(bruno, A))

k, P = 1, G
while P != A:
    P = sumar(P, G)
    k += 1
print("Un espía encuentra", k, "probando todos")`,
observa:['El inverso se calcula como x^{p−2}, por el pequeño teorema de Fermat. El ataque final tarda tanto como puntos hay. Con 2^{252} no terminaría.']}],
ejercicios:[
{p:'La curva y^{2} = x^{3} + 2x + 2 módulo 17 tiene 18 puntos más el infinito. Si 19G es el infinito, ¿a qué múltiplo de G, entre 0 y 18, equivale 40G?',r:2,u:'',pista:'Los múltiplos se repiten cada 19.',sol:'40 = 2 · 19 + 2, así que 40G = 2G = (6, 3).',py:'print(40%19)'},
{p:'El cliente de TLS envía a la vez un valor X25519 (32 bytes) y una clave ML-KEM-768 (1.184 bytes). ¿Cuántas veces más ocupa que solo X25519?',r:38,u:'veces',pista:'Suma los dos y divide entre 32.',sol:'1.216 / 32 = 38.',py:'print((32+1184)//32)'},
{p:'Unos historiales deben ser secretos 25 años. Migrar los sistemas llevará 5. Supón que la amenaza llega en 20 años. ¿Cuántos años quedarán expuestos los últimos datos cifrados con el método antiguo?',r:10,u:'años',pista:'x + y − z.',sol:'Lo cifrado justo antes de terminar la migración, dentro de 5 años, debe durar hasta el año 30. La amenaza llega en el 20.',py:'print(25+5-20)'}],
reto:{t:'¿Está en la curva?',p:['Aceptar puntos sin comprobarlos ha provocado ataques reales. Completa `valido(P, a, b, p)`.','Devuelve `True` si `P` es una pareja de enteros entre 0 y p − 1 que cumple la ecuación. El punto en el infinito, `None`, se rechaza.'],
plantilla:String.raw`def valido(P, a, b, p):
    # Comprueba el infinito, el rango y la ecuación
    pass`,
solucion:String.raw`def valido(P, a, b, p):
    if P is None:
        return False
    x, y = P
    if not (0 <= x < p and 0 <= y < p):
        return False
    return (y * y - (x ** 3 + a * x + b)) % p == 0`,
casos:[['valido((5, 1), 2, 2, 17)','True'],['valido((5, 2), 2, 2, 17)','False'],['valido(None, 2, 2, 17)','False'],['valido((22, 1), 2, 2, 17)','False'],['valido((10, 6), 2, 2, 17)','True']],
comentario:'Si se aceptan puntos de otra curva más débil, las respuestas revelan la clave privada poco a poco. X25519 está diseñada para resistir ese descuido.'},
practica:['Para empezar a migrar, haz un inventario: dónde usas criptografía, con qué algoritmo y cuánto tiempo debe durar cada secreto. Muchas organizaciones descubren ahí certificados y protocolos que nadie recordaba.','Diseña para poder cambiar. Si el algoritmo es un parámetro y no una constante repartida por el código, sustituirlo es una tarea y no un proyecto.','Las firmas corren algo menos de prisa que el intercambio de claves, porque falsificarlas exige tener el ordenador cuántico en ese momento. Las que validan software o documentos durante décadas son la excepción.'],
errores:[
['Pensar que lo cuántico rompe todo','AES y las funciones hash resisten con tamaños suficientes. El problema está en la criptografía de clave pública actual.'],
['Confundir poscuántico con cuántico','ML-KEM funciona en ordenadores corrientes. Solo resiste ataques de los cuánticos.'],
['Repetir el número aleatorio de ECDSA','Dos firmas con el mismo valor revelan la clave privada. Así se rompió la firma de una consola famosa en 2010.'],
['Programar curvas para producción','Las fórmulas tienen casos especiales y tiempos que delatan la clave. Usa una biblioteca.']],
test:[
['¿Qué tamaño de RSA equivale a una curva de 256 bits?',['3.072 bits','256 bits','1.024 bits'],0,'Ambas ofrecen unos 128 bits de seguridad clásica.'],
['¿Qué hace el algoritmo de Shor?',['Factoriza y resuelve logaritmos discretos','Busca la clave de AES en la mitad de tiempo','Encuentra colisiones en SHA-256'],0,'Afecta a RSA, Diffie-Hellman y las curvas elípticas.'],
['¿Por qué preocupa hoy un ordenador que aún no existe?',['Porque se puede guardar tráfico cifrado y abrirlo después','Porque ya se pueden falsificar los certificados','Porque las claves actuales caducan antes'],0,'Importa sobre todo en datos que deben ser secretos muchos años.'],
['¿Por qué se combina X25519 con ML-KEM?',['Para que haga falta romper los dos','Para que el intercambio tarde menos','Para que baste uno'],0,'Protege si aparece un fallo en el método nuevo o un ordenador cuántico.'],
['¿Qué es kP en una curva?',['P sumado consigo mismo k veces','P con sus dos coordenadas multiplicadas por k','El punto número k de la curva'],0,'Se calcula rápido doblando y sumando.']],
fuentes:[['NIST · FIPS 203, ML-KEM (inglés)','https://csrc.nist.gov/pubs/fips/203/final'],['Wikipedia · NIST Post-Quantum Cryptography Standardization (inglés)','https://en.wikipedia.org/wiki/NIST_Post-Quantum_Cryptography_Standardization'],['Boneh y Shoup · A Graduate Course in Applied Cryptography, libro gratuito (inglés)','https://cryptobook.us']]
})
