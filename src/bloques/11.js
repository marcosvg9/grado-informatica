// Bloque 11 · Estructuras de datos
ampliar('11.01',{
minutos:50,
clave:'Un array guarda los elementos seguidos en memoria, y por eso llegar a cualquiera cuesta lo mismo. Uno dinámico reserva espacio de sobra y, cuando se llena, copia todo a un bloque mayor. Si el bloque se duplica, esas copias salen baratas en promedio.',
objetivos:['Calcular la dirección de un elemento a partir de su índice.','Distinguir longitud y capacidad.','Justificar que añadir al final tiene coste amortizado constante.','Prever el coste de insertar o borrar en cada posición.'],
requiere:['09.07','12.01','06.08'],
abre:['11.02','11.03','11.05','11.09'],
desarrollo:[
{t:'Elementos seguidos en memoria',p:[
'La memoria es una fila larguísima de casillas numeradas. Un **array** ocupa casillas seguidas y todos sus elementos tienen el mismo tamaño. Si empieza en la dirección 1.000 y cada elemento ocupa 8 bytes, el elemento 5 está en 1.000 + 5 × 8 = 1.040.',
'Una multiplicación y una suma bastan para llegar a cualquiera, sea el primero o el que ocupa el puesto un millón. Eso es el **acceso en tiempo constante**. También explica por qué se cuenta desde cero: el índice es la distancia al inicio.']},
{t:'El problema de crecer',p:[
'Justo detrás del array puede haber otros datos, así que no siempre se puede alargar. Para crecer hay que reservar otro bloque mayor, copiar todos los elementos y liberar el antiguo.',
'Un **array dinámico** se adelanta y reserva de más. La **longitud** es cuántos elementos hay. La **capacidad**, cuántos caben. Mientras sobre sitio, añadir es escribir en la siguiente casilla.']},
{t:'¿Cuánto reservar de más?',p:[
'Supón que cada vez que se llena añades 10 casillas. Para llegar a 1.000 elementos copiarás 10 + 20 + 30 + … + 990, que son 49.500 elementos. Con 10.000, casi 5 millones. El coste total es cuadrático.',
'Si en cambio **duplicas** la capacidad, copias 1 + 2 + 4 + 8 + … Esa suma nunca llega al doble del último término. Para n elementos se hacen menos de 2n copias, es decir, menos de dos por inserción.',
'Por eso se dice que añadir cuesta O(1) **amortizado**: una inserción concreta puede ser cara, pero el total repartido es constante. La lista de Python usa esta idea con un margen menor, de aproximadamente un octavo, que gasta menos memoria.']},
{t:'Insertar y borrar en medio',p:[
'Para insertar en la posición 0 hay que desplazar todos los elementos una casilla. Para borrar el primero, también. Al final no hay nada que mover.',
{tabla:{cab:['Operación','Coste','Motivo'],filas:[['Leer o cambiar v[i]','O(1)','Se calcula la dirección'],['Añadir al final','O(1) amortizado','A veces hay copia'],['Quitar el último','O(1) amortizado','No se mueve nada'],['Insertar o borrar en i','O(n − i)','Se desplaza lo que hay detrás'],['Buscar un valor','O(n)','Hay que mirar uno a uno'],['Unir dos listas','O(n + m)','Se copian ambas']]}}]},
{t:'La ventaja de estar juntos',p:[
'El procesador no trae de la memoria un dato suelto, sino un bloque de varias decenas de bytes. Al recorrer un array, los siguientes elementos ya están en la caché, como viste en [[06.08]].',
'Por eso un array suele ganar en la práctica a estructuras con mejor coste sobre el papel, sobre todo con pocos cientos de elementos.']}
],
formal:[
{n:'Dirección de un elemento',f:'dir(v[i]) = base + i · t',d:'t es el tamaño en bytes de cada elemento.'},
{n:'Copias al duplicar',f:'1 + 2 + 4 + … + 2^{k} = 2^{k+1} − 1 < 2n',d:'2^{k} es la última capacidad que se llenó, menor que n.'},
{n:'Copias al sumar c',f:'c + 2c + 3c + … ≈ n² / (2c)',d:'Aumentar una cantidad fija da un coste total cuadrático.'},
{n:'Coste amortizado',f:'(coste total de n operaciones) / n, en el peor caso de la secuencia',d:'No es una media sobre datos al azar. Es una garantía para cualquier secuencia.'}],
ejemplo:{t:'Nueve inserciones desde capacidad 1',p:['Se duplica la capacidad cuando no queda sitio. Cuenta las copias de elementos antiguos.'],
traza:{cab:['Inserción','Capacidad antes','¿Llena?','Copias','Capacidad después'],filas:[['1.ª','1','No','0','1'],['2.ª','1','Sí','1','2'],['3.ª','2','Sí','2','4'],['4.ª','4','No','0','4'],['5.ª','4','Sí','4','8'],['6.ª a 8.ª','8','No','0','8'],['9.ª','8','Sí','8','16']],pie:'Copias: 1 + 2 + 4 + 8 = 15.'},
fin:['Son 15 copias para 9 inserciones, menos de 2 por cada una. La novena ha sido cara, con 8 copias, pero las siete siguientes serán gratis.','Al terminar hay 9 elementos y 16 casillas. Ese espacio vacío es el precio que se paga.']},
codigo:[{t:'Medir las copias con dos políticas',p:['La clase simula un array dinámico y cuenta cuántos elementos mueve.'],
src:String.raw`class Array:
    def __init__(self, crecer):
        self.crecer = crecer
        self.capacidad = 1
        self.casillas = [None]
        self.longitud = 0
        self.copias = 0

    def anadir(self, x):
        if self.longitud == self.capacidad:
            nueva = self.crecer(self.capacidad)
            bloque = [None] * nueva
            for i in range(self.longitud):
                bloque[i] = self.casillas[i]
                self.copias += 1
            self.casillas, self.capacidad = bloque, nueva
        self.casillas[self.longitud] = x
        self.longitud += 1

print("     n   duplicar   sumar 10")
for n in (10, 100, 1000):
    a = Array(lambda c: c * 2)
    b = Array(lambda c: c + 10)
    for i in range(n):
        a.anadir(i)
        b.anadir(i)
    print(f"{n:6} {a.copias:10} {b.copias:10}")
print("capacidad final:", a.capacidad, "y", b.capacidad)`,
observa:['Al multiplicar n por 10, la columna de duplicar crece unas 10 veces. La otra crece casi 100.','Prueba `lambda c: c * 3 // 2 + 1`. Copia algo más y desperdicia menos espacio.']}],
ejercicios:[
{p:'Un array empieza en la dirección 2.000 y cada elemento ocupa 4 bytes. ¿En qué dirección está el elemento de índice 25?',r:2100,pista:'Base más índice por tamaño.',sol:'2.000 + 25 × 4 = 2.100. Es el elemento número 26, porque se cuenta desde cero.',py:'print(2000+25*4)'},
{p:'Desde capacidad 1 y duplicando, ¿cuántas copias se hacen en total para insertar 100 elementos?',r:127,u:'copias',pista:'¿Qué capacidades se llenan antes de llegar a 100?',sol:'Se llenan 1, 2, 4, 8, 16, 32 y 64. Suman 127. La capacidad final es 128.',py:'c=1;t=0\nwhile c<100:\n    t+=c;c*=2\nprint(t)'},
{p:'Una lista tiene 1.000 elementos. Se insertan 3 elementos, uno tras otro, en la posición 0. ¿Cuántos desplazamientos hacen falta en total?',r:3003,u:'desplazamientos',pista:'La lista crece después de cada inserción.',sol:'1.000 + 1.001 + 1.002 = 3.003. Al final de la lista habrían sido cero.',py:'print(1000+1001+1002)'}],
reto:{t:'Insertar en una posición',p:['Escribe `insertar(casillas, n, i, x)`. `casillas` es una lista de tamaño fijo con n elementos útiles al principio y el resto a `None`. Desplaza lo necesario y coloca x en la posición i. Devuelve la lista. Si está llena, devuelve `None`. No uses `insert`.'],
plantilla:String.raw`def insertar(casillas, n, i, x):
    # Desplaza desde el final hacia i
    casillas[i] = x
    return casillas`,
solucion:String.raw`def insertar(casillas, n, i, x):
    if n == len(casillas):
        return None
    for j in range(n, i, -1):
        casillas[j] = casillas[j - 1]
    casillas[i] = x
    return casillas`,
casos:[['insertar([1, 2, 4, None], 3, 2, 3)','[1, 2, 3, 4]'],['insertar([5, 6, None, None], 2, 0, 9)','[9, 5, 6, None]'],['insertar([5, None], 1, 1, 7)','[5, 7]'],['insertar([1, 2], 2, 0, 9)','None'],['insertar([None], 0, 0, 3)','[3]']],
comentario:'El orden importa. Si desplazas de izquierda a derecha, el primer valor se copia sobre todos los demás.'},
practica:['Es la estructura por defecto: `list` en Python, `ArrayList` en Java, `vector` en C++. Úsala salvo que tengas una razón medida para cambiar.','Si sabes cuántos elementos habrá, reserva el tamaño desde el principio cuando el lenguaje lo permita. Te ahorras las copias.','La lista de Python guarda referencias, no los propios objetos. Para muchos números, los arrays de NumPy guardan los valores juntos y son mucho más compactos.'],
errores:[
['Confundir longitud y capacidad','Las casillas reservadas pero vacías no forman parte de la lista y no se pueden leer.'],
['Usar pop(0) o insert(0, x) en un bucle','Cada operación mueve toda la lista. Para una cola usa `deque`, que verás en [[11.05]].'],
['Decir que append es siempre O(1)','Lo es amortizado. En un sistema que no tolera una pausa puntual hay que tenerlo en cuenta.'],
['Buscar con in dentro de un bucle','Cada búsqueda recorre la lista. Si usas un `set`, el total pasa de cuadrático a lineal en promedio.']],
test:[
['Con las capacidades 2 y 4 llenas, ¿cuántas copias se hacen en esas dos ampliaciones?',['4','6','8'],1,'La primera ampliación copia 2 elementos y la segunda 4.'],
['¿Por qué v[1000000] cuesta lo mismo que v[0]?',['Porque Python guarda una copia de cada elemento','Porque la dirección se calcula con una fórmula','Porque la lista está ordenada'],1,'Base más índice por tamaño, sin recorrer nada.'],
['¿Qué política de crecimiento da inserciones O(1) amortizadas?',['Sumar 100 casillas cada vez','Ajustar siempre al tamaño exacto','Multiplicar la capacidad por un factor'],2,'Con una cantidad fija el total de copias es cuadrático.'],
['¿Qué operación mueve más elementos en una lista de n?',['Insertar al principio','Añadir al final','Leer el elemento central'],0,'Los n elementos se desplazan una casilla.'],
['¿Qué ventaja da que los elementos estén seguidos?',['Se mantienen ordenados sin hacer nada','El procesador trae varios de una vez a la caché','Insertar al principio sale igual de barato'],1,'Recorrerlos es muy rápido en la práctica.']],
fuentes:[['Estructuras de datos y arrays dinámicos · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec2/'],['Coste de las operaciones · Python','https://docs.python.org/es/3/builtins/time-complexity.html']]
})

ampliar('11.02',{
minutos:45,
clave:'Una referencia dice dónde está un objeto. Un puntero es esa dirección guardada como un dato más. Entender quién apunta a quién explica por qué a veces un cambio aparece en dos sitios, y es la base de las listas enlazadas y los árboles.',
objetivos:['Dibujar un diagrama de variables y objetos.','Distinguir asignar, copiar por encima y copiar en profundidad.','Predecir qué cambia al pasar un objeto a una función.','Explicar qué pasa con la memoria que nadie usa.'],
requiere:['11.01','09.02'],
abre:['11.03','11.07','06.06'],
desarrollo:[
{t:'La dirección y la cosa',p:[
'La dirección de una casa no es la casa. Puedes apuntarla en diez papeles y sigue habiendo una sola. Si alguien pinta la fachada, todos los que tengan la dirección verán el color nuevo.',
'En un programa ocurre lo mismo. El objeto está en algún lugar de la memoria. Las variables guardan cómo llegar a él.']},
{t:'Punteros en C',p:[
'En C el programador maneja las direcciones. `&x` es la dirección de x. `*p` es lo que hay en la dirección que guarda p.',
{codigo:'int x = 5;\nint *p = &x;   /* p guarda dónde está x */\n*p = 9;        /* cambia x a través de p */\nprintf("%d", x);   /* muestra 9 */'},
'Esa libertad es rápida y delicada. Seguir una dirección que ya no es válida puede dar basura, cerrar el programa o abrir un agujero de seguridad. Un puntero que no apunta a nada vale `NULL`, y seguirlo es un error.']},
{t:'Referencias en Python',p:[
'Python no muestra direcciones, pero toda variable es una referencia. `b = a` copia la referencia y no el objeto. `is` comprueba si dos nombres llevan al mismo sitio.',
'Al llamar a una función se copia la referencia en el parámetro. Si la función **modifica** el objeto, el cambio se ve fuera. Si **reasigna** el parámetro, solo mueve su propia flecha y fuera no pasa nada.',
{figura:faGrafo({titulo:'Las variables a y b apuntan a la misma lista L1. La variable c apunta a otra lista L2',dirigido:true,nodos:{a:[90,45],b:[90,115],c:[90,185],L1:[330,80],L2:[330,185]},aristas:[['a','L1'],['b','L1'],['c','L2']],etiquetas:{L1:'[1, 2]',L2:'[1, 2]'},alto:235}),pie:'b = a comparte la lista. c = a[:] crea otra con el mismo contenido.'}]},
{t:'Copia superficial y profunda',p:[
'`a[:]`, `list(a)` o `dict(d)` crean un contenedor nuevo con **las mismas referencias dentro**. Con números o textos da igual, porque no se pueden modificar. Con listas dentro de listas, las interiores siguen compartidas.',
'`copy.deepcopy(a)` copia todos los niveles. Es más lenta y pocas veces hace falta. Suele bastar con copiar el nivel que vas a cambiar.']},
{t:'Quién limpia la memoria',p:[
'En C reservas memoria con `malloc` y la devuelves con `free`. Si lo olvidas, hay una **fuga**. Si la usas después de liberarla, el comportamiento es impredecible.',
'Python cuenta cuántas referencias llegan a cada objeto y lo libera al llegar a cero. Si dos objetos se apuntan entre sí, el contador nunca baja, y un **recolector de basura** busca esos ciclos de vez en cuando. Aun así puede haber fugas: basta una lista global que acumule datos sin fin.']}
],
formal:[
{n:'Asignación',f:'b = a  ⟹  b is a',d:'Copia la referencia. Cuesta O(1) sea cual sea el tamaño del objeto.'},
{n:'Copia superficial',f:'b = a[:]  ⟹  b is not a, pero b[i] is a[i]',d:'Cuesta O(n) para n elementos.'},
{n:'Copia profunda',f:'ningún objeto modificable alcanzable desde b lo es desde a',d:'El coste es proporcional a todo lo que se alcanza.'},
{n:'Aritmética de punteros en C',f:'p + i apunta a dir(p) + i · tamaño del tipo',d:'Por eso `p[i]` y `*(p + i)` significan lo mismo.'}],
ejemplo:{t:'Dos niveles de listas',p:['Sigue las flechas. La lista exterior de `b` es nueva, las interiores no.',{codigo:'a = [[1], [2]]\nb = a[:]\nb[0].append(9)\nb[1] = [7]\nc = a\nc.append([3])'}],
traza:{cab:['Línea','a','b','Qué se ha tocado'],filas:[['b = a[:]','[[1], [2]]','[[1], [2]]','Lista exterior nueva'],['b[0].append(9)','[[1, 9], [2]]','[[1, 9], [2]]','La interior compartida'],['b[1] = [7]','[[1, 9], [2]]','[[1, 9], [7]]','Solo la flecha de b'],['c = a','igual','igual','Nada, otro nombre'],['c.append([3])','[[1, 9], [2], [3]]','[[1, 9], [7]]','La lista exterior de a']]},
fin:['La regla es siempre la misma. Pregúntate si la línea **sigue** una flecha y cambia lo que encuentra, o si **mueve** la flecha. `append` hace lo primero. El signo igual hace lo segundo.']},
codigo:[{t:'Compartir, copiar y pasar a funciones',p:['Antes de ejecutar, escribe qué esperas en cada línea.'],
src:String.raw`import copy

def modificar(v):
    v.append(99)

def reasignar(v):
    v = [0]
    v.append(99)

a = [1, 2]
modificar(a)
print("tras modificar:", a)
reasignar(a)
print("tras reasignar:", a)

ruta = {"nombre": "Río", "paradas": ["puente", "molino"]}
superficial = dict(ruta)
profunda = copy.deepcopy(ruta)
ruta["nombre"] = "Lago"
ruta["paradas"].append("presa")
print("original    ", ruta["nombre"], ruta["paradas"])
print("superficial ", superficial["nombre"], superficial["paradas"])
print("profunda    ", profunda["nombre"], profunda["paradas"])

# Una matriz mal creada y otra bien creada
mal = [[0] * 3] * 2
bien = [[0] * 3 for _ in range(2)]
mal[0][0] = bien[0][0] = 5
print(mal)
print(bien)`,
observa:['La copia superficial conserva el nombre antiguo pero ve la parada nueva.','En `mal`, las dos filas son la misma lista. Es uno de los fallos más frecuentes al crear matrices en Python.']}],
ejercicios:[
{p:'Tras `a = [1, 2]`, `b = a`, `b.append(3)`, `b = [0]` y `b.append(4)`, ¿cuál es la suma de los elementos de a?',r:6,pista:'¿En qué momento deja b de compartir la lista?',sol:'El 3 se añade a la lista compartida. Desde `b = [0]`, b lleva a otra. Queda a = [1, 2, 3].',py:'a=[1,2];b=a;b.append(3);b=[0];b.append(4)\nprint(sum(a))'},
{p:'Tras `m = [[0] * 2] * 3` y `m[1][0] = 4`, ¿cuánto suman todos los números de m?',r:12,pista:'¿Cuántas filas distintas hay?',sol:'Las tres filas son la misma lista, así que el 4 aparece en las tres: 3 × 4 = 12.',py:'m=[[0]*2]*3\nm[1][0]=4\nprint(sum(map(sum,m)))'},
{p:'En C, un puntero a enteros de 4 bytes vale 5.000. ¿Qué dirección es p + 3?',r:5012,pista:'El desplazamiento se mide en elementos, no en bytes.',sol:'5.000 + 3 × 4 = 5.012.',py:'print(5000+3*4)'}],
reto:{t:'Actualizar sin contaminar',p:['Escribe `cambiar_celda(m, i, j, x)`, que devuelve una matriz nueva con la celda cambiada. La original no debe variar. Además, las filas que no cambian deben ser **las mismas listas**, sin copiarlas.'],
plantilla:String.raw`def cambiar_celda(m, i, j, x):
    m[i][j] = x
    return m

def comprueba(m, i, j, x):
    # Devuelve: resultado, original y qué filas se comparten
    r = cambiar_celda(m, i, j, x)
    return r, m, [r[k] is m[k] for k in range(len(m))]`,
solucion:String.raw`def cambiar_celda(m, i, j, x):
    nueva = m[:]
    nueva[i] = m[i][:]
    nueva[i][j] = x
    return nueva

def comprueba(m, i, j, x):
    # Devuelve: resultado, original y qué filas se comparten
    r = cambiar_celda(m, i, j, x)
    return r, m, [r[k] is m[k] for k in range(len(m))]`,
casos:[['comprueba([[1, 2], [3, 4]], 0, 1, 9)','([[1, 9], [3, 4]], [[1, 2], [3, 4]], [False, True])'],['comprueba([[1], [2], [3]], 2, 0, 0)','([[1], [2], [0]], [[1], [2], [3]], [True, True, False])'],['cambiar_celda([[5]], 0, 0, 6)','[[6]]']],
comentario:'Se copia el camino hasta lo que cambia y se comparte lo demás. Así se guardan versiones anteriores, por ejemplo para deshacer, sin duplicarlo todo.'},
practica:['Cuando un dato cambia sin que sepas quién lo toca, busca una referencia compartida. Imprimir `id(x)` en los dos sitios te dice si son el mismo objeto.','Al devolver o guardar una lista recibida, decide si quieres compartirla o copiarla y déjalo escrito.','El lenguaje Rust comprueba al compilar quién es dueño de cada dato y quién lo tiene prestado. Evita así muchos fallos de memoria sin recolector.'],
errores:[
['Pensar que b = a hace una copia','Es otro nombre para el mismo objeto.'],
['Fiarse de una copia superficial con datos anidados','Los niveles interiores siguen compartidos.'],
['Crear matrices con `[[0] * n] * m`','Repite la misma fila. Usa una comprensión.'],
['Comparar contenido con is','Dice si es el mismo objeto. Para el contenido se usa `==`. `is` se reserva para `None`.']],
test:[
['`a = [9]`, `b = a`, `b.append(2)`. ¿Qué contiene a?',['[9, 2]','[9]','[2]'],0,'Los dos nombres llevan a la misma lista.'],
['¿Qué copia `a[:]` si a es una lista de listas?',['Todos los niveles','Solo la lista exterior','Nada'],1,'Las listas interiores se comparten.'],
['Una función hace `v = [0]` con su parámetro. ¿Qué ve quien la llamó?',['Su lista vale [0]','Un error','Ningún cambio'],2,'Reasignar mueve la flecha local, no la de fuera.'],
['En C, ¿qué significa `*p`?',['El valor que hay en la dirección guardada en p','La dirección de p','p multiplicado por sí mismo'],0,'Seguir el puntero se llama desreferenciar.'],
['¿Por qué hace falta un recolector además de contar referencias?',['Por los objetos sin ninguna referencia','Por los objetos que se apuntan entre sí','Porque el contador solo cuenta variables'],1,'En un ciclo, el contador nunca llega a cero aunque nadie más los use.']],
fuentes:[['Python · Modelo de datos','https://docs.python.org/es/3/reference/datamodel.html'],['Puntero (informática) · Wikipedia','https://es.wikipedia.org/wiki/Puntero_(inform%C3%A1tica)']]
})

ampliar('11.03',{
minutos:55,
clave:'En una lista enlazada cada elemento sabe cuál es el siguiente. Insertar o quitar es cambiar un par de flechas, sin mover nada. A cambio, para llegar al décimo hay que pasar por los nueve anteriores.',
objetivos:['Recorrer, insertar y borrar en una lista enlazada.','Ordenar las asignaciones para no perder nodos.','Invertir una lista cambiando sus enlaces.','Comparar con el array y elegir.'],
requiere:['11.02','09.05'],
abre:['11.04','11.05','11.06','11.07'],
desarrollo:[
{t:'Una búsqueda del tesoro',p:[
'En una búsqueda del tesoro, cada pista lleva a la siguiente. No necesitas saber de antemano dónde están todas, solo la primera. Para añadir una pista en medio basta con cambiar adónde apunta la anterior.',
'Una **lista enlazada** funciona igual. Cada **nodo** guarda un dato y una referencia al siguiente. El último guarda `None`. La lista entera se representa por su primer nodo, la **cabeza**.',
{figura:faGrafo({titulo:'Lista enlazada con los nodos A, B y C, y None al final',dirigido:true,nodos:{A:[70,50],B:[210,50],C:[350,50],None:[490,50]},aristas:[['A','B'],['B','C'],['C','None']],etiquetas:{A:'cabeza'},radio:24,alto:105}),pie:'Los nodos pueden estar en cualquier lugar de la memoria. El orden lo dan las flechas.'}]},
{t:'Recorrer',p:[
{codigo:'actual = cabeza\nwhile actual is not None:\n    print(actual.dato)\n    actual = actual.siguiente'},
'Este esquema sirve para mostrar, contar, buscar o sumar. `actual` es un dedo que avanza. Nunca muevas `cabeza` para recorrer: perderías el principio.']},
{t:'Insertar: el orden importa',p:[
'Para poner X detrás de A, que ahora lleva a C, hacen falta dos asignaciones en este orden.',
{pasos:[['Enlaza el nuevo con el resto','`x.siguiente = a.siguiente`. Ahora X y A llevan a C.'],['Enlaza el anterior con el nuevo','`a.siguiente = x`. La cadena queda A, X, C.']]},
'Al revés, la primera línea borra la única referencia a C y todo lo que venía detrás se pierde. La regla general: **guarda antes de sobrescribir**.']},
{t:'Borrar y el caso de la cabeza',p:[
'Para quitar B basta con que A salte por encima: `a.siguiente = b.siguiente`. Se necesita el nodo **anterior**, así que al buscar conviene llevar dos dedos.',
'El primer nodo no tiene anterior y obliga a tratar un caso especial. El truco habitual es un **nodo centinela**: un nodo falso delante de la cabeza. Con él, todos los nodos reales tienen anterior y el caso especial desaparece.']},
{t:'Variantes y comparación',p:[
'Con un enlace hacia atrás se obtiene una lista **doblemente enlazada**, que permite borrar un nodo sin buscar su anterior. Si el último apunta al primero, es **circular**.',
{tabla:{cab:['','Array dinámico','Lista enlazada'],filas:[['Llegar al elemento i','O(1)','O(i)'],['Insertar al principio','O(n)','O(1)'],['Insertar tras un nodo ya localizado','O(n)','O(1)'],['Insertar en la posición i','O(n)','O(i) por la búsqueda'],['Memoria extra','Casillas vacías','Una o dos referencias por nodo'],['Recorrido','Muy rápido por la caché','Más lento, nodos dispersos']]}}]}
],
formal:[
{n:'Definición recursiva',f:'lista = vacía  o  (dato, lista)',d:'Una lista es nada, o un dato seguido de otra lista. Muchas funciones siguen esa forma.'},
{n:'Inserción tras p',f:'x.sig ← p.sig;  p.sig ← x',d:'Dos asignaciones, sin importar el tamaño.'},
{n:'Borrado tras p',f:'p.sig ← p.sig.sig',d:'Requiere que p.sig no sea None.'},
{n:'Invariante al invertir',f:'previo = parte ya invertida;  actual = parte sin tocar',d:'Entre las dos contienen todos los nodos en cada vuelta.'}],
ejemplo:{t:'Invertir A → B → C',p:['Se usan tres nombres: `previo`, `actual` y `resto`. En cada vuelta se guarda el resto, se gira una flecha y se avanza.',{codigo:'previo = None\nactual = cabeza\nwhile actual is not None:\n    resto = actual.siguiente\n    actual.siguiente = previo\n    previo = actual\n    actual = resto'}],
traza:{cab:['Tras la vuelta','Ya invertido (previo)','Pendiente (actual)'],filas:[['inicio','vacía','A → B → C'],['1','A','B → C'],['2','B → A','C'],['3','C → B → A','vacía']]},
fin:['La nueva cabeza es `previo`. No se ha creado ningún nodo: solo han cambiado tres flechas.','Sin la línea `resto = actual.siguiente`, al girar la primera flecha se perdería el camino hacia B.']},
codigo:[{t:'Una lista enlazada con centinela',p:['El nodo falso evita el caso especial al insertar o borrar al principio.'],
src:String.raw`class Nodo:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente

class Lista:
    def __init__(self, datos=()):
        self.centinela = Nodo(None)
        for d in reversed(datos):
            self.al_principio(d)

    def al_principio(self, dato):
        self.centinela.siguiente = Nodo(dato, self.centinela.siguiente)

    def __iter__(self):
        actual = self.centinela.siguiente
        while actual is not None:
            yield actual.dato
            actual = actual.siguiente

    def borrar(self, dato):
        previo = self.centinela
        while previo.siguiente is not None:
            if previo.siguiente.dato == dato:
                previo.siguiente = previo.siguiente.siguiente
                return True
            previo = previo.siguiente
        return False

    def invertir(self):
        previo, actual = None, self.centinela.siguiente
        while actual is not None:
            resto = actual.siguiente
            actual.siguiente = previo
            previo, actual = actual, resto
        self.centinela.siguiente = previo

def mostrar(l):
    print(" -> ".join(str(x) for x in l) or "vacía")

l = Lista(["puerto", "lago", "río"])
mostrar(l)
l.al_principio("casa")
mostrar(l)
print(l.borrar("casa"), l.borrar("mar"))
l.borrar("lago")
mostrar(l)
l.invertir()
mostrar(l)`,
observa:['`borrar("casa")` quita el primer nodo sin ningún `if` especial.','Al definir `__iter__`, la lista funciona con `for`, con `list(l)` y con `sum`.']}],
ejercicios:[
{p:'Una lista simplemente enlazada tiene 500 nodos. ¿Cuántos enlaces hay que seguir desde la cabeza para llegar al nodo de índice 200?',r:200,u:'enlaces',pista:'La cabeza es el índice 0.',sol:'200. En un array se calcularía la dirección con una sola operación.',py:'print(200)'},
{p:'Insertas 1, 2, 3 y 4, uno a uno, siempre al principio de una lista vacía. Léela desde la cabeza como un número de cuatro cifras.',r:4321,pista:'El último que entra queda delante.',sol:'Queda 4 → 3 → 2 → 1. Insertar al principio invierte el orden de llegada.',py:'v=[]\nfor x in (1,2,3,4): v=[x]+v\nprint("".join(map(str,v)))'},
{p:'En cada nodo, el dato ocupa 4 bytes y la referencia 8. ¿Qué porcentaje de la memoria de la lista se dedica a referencias? Redondea al entero.',r:67,tol:.5,u:'%',pista:'8 de cada 12 bytes.',sol:'8 / 12 = 66,7 %. Con datos pequeños, los enlaces pesan más que el contenido.',py:'print(round(800/12))'}],
reto:{t:'El nodo central en una pasada',p:['Escribe `central(cabeza)`, que devuelve el dato del nodo central recorriendo la lista una sola vez y sin contar sus elementos. Con un número par, devuelve el segundo de los dos centrales. Con la lista vacía, `None`.','Pista: dos dedos, uno avanza de uno en uno y otro de dos en dos.'],
plantilla:String.raw`class Nodo:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente

def crear(datos):
    cabeza = None
    for d in reversed(datos):
        cabeza = Nodo(d, cabeza)
    return cabeza

def central(cabeza):
    return -1`,
solucion:String.raw`class Nodo:
    def __init__(self, dato, siguiente=None):
        self.dato = dato
        self.siguiente = siguiente

def crear(datos):
    cabeza = None
    for d in reversed(datos):
        cabeza = Nodo(d, cabeza)
    return cabeza

def central(cabeza):
    if cabeza is None:
        return None
    lento = rapido = cabeza
    while rapido is not None and rapido.siguiente is not None:
        lento = lento.siguiente
        rapido = rapido.siguiente.siguiente
    return lento.dato`,
casos:[['central(crear([1, 2, 3, 4, 5]))','3'],['central(crear([1, 2, 3, 4]))','3'],['central(crear([7]))','7'],['central(crear([]))','None'],['central(crear(list("ABCDEFG")))','"D"']],
comentario:'Cuando el rápido llega al final, el lento va por la mitad. La misma pareja de dedos detecta si una lista tiene un ciclo: si lo hay, acaban coincidiendo.'},
practica:['En Python casi nunca escribirás una. La aprenderás igualmente porque los árboles, los grafos y muchas estructuras del sistema operativo usan nodos enlazados.','Una lista doblemente enlazada junto con un diccionario forma una caché que descarta lo usado hace más tiempo, con todas las operaciones en O(1).','El historial de deshacer, la lista de bloques libres de memoria y las cubetas de una tabla hash son usos reales.'],
errores:[
['Enlazar en el orden equivocado','Se pierde el resto de la lista. Primero el enlace del nodo nuevo.'],
['Olvidar la lista vacía o de un nodo','Pruébalas siempre. Son donde falla la mayoría de las versiones.'],
['Seguir .siguiente sin comprobar None','Da un `AttributeError`. La condición del bucle debe asegurarse antes.'],
['Decir que insertar en medio es O(1)','Lo es si ya tienes el nodo. Buscarlo cuesta O(n).']],
test:[
['Al insertar X entre A y C, ¿qué se hace primero?',['Que A apunte a X','Que X apunte a C','Borrar C'],1,'Así C sigue siendo accesible cuando A cambie su enlace.'],
['¿Qué coste tiene llegar al elemento de índice i?',['O(1)','O(log i)','O(i)'],2,'Hay que seguir los enlaces desde la cabeza.'],
['¿Para qué sirve un nodo centinela?',['Para que el primer nodo no sea un caso especial','Para guardar la longitud y no contarla cada vez','Para mantener los nodos ordenados'],0,'Todos los nodos reales tienen uno delante.'],
['¿Qué permite una lista doblemente enlazada?',['Acceder a cualquier índice sin recorrerla','Quitar un nodo localizado sin buscar su anterior','Ocupar menos memoria por nodo'],1,'El propio nodo sabe cuál tiene delante. A cambio ocupa más.'],
['¿Por qué recorrer un array suele ser más rápido que recorrer una lista enlazada?',['Porque su recorrido es O(1) y el de la lista es O(n)','Porque la lista guarda más elementos que el array','Porque sus elementos están seguidos y aprovechan la caché'],2,'Los dos recorridos son O(n), pero los nodos están dispersos.']],
fuentes:[['Estructuras de datos · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec2/'],['Lista enlazada · Wikipedia','https://es.wikipedia.org/wiki/Lista_enlazada']]
})

ampliar('11.04',{
minutos:45,
clave:'En una pila lo último que entra es lo primero que sale. Sirve siempre que hay que terminar lo más reciente antes de volver a lo anterior: llamadas a funciones, paréntesis, deshacer o recorrer en profundidad.',
objetivos:['Usar una pila con apilar, desapilar y mirar.','Seguir la pila de llamadas de un programa.','Comprobar símbolos anidados.','Evaluar una expresión en notación postfija.'],
requiere:['11.01','11.03'],
abre:['12.06','13.06','14.10'],
desarrollo:[
{t:'Un montón de platos',p:[
'Pones platos limpios encima y coges siempre el de arriba. El primero que dejaste será el último en usarse. Ese orden se abrevia **LIFO**, del inglés «último en entrar, primero en salir».',
'Solo hay tres operaciones: **apilar** encima, **desapilar** lo de arriba y **mirar** la cima sin quitarla. No se puede tocar lo de en medio. Esa limitación es una ventaja: quien lee el código sabe qué va a pasar.']},
{t:'Implementarla cuesta poco',p:[
'Con un array dinámico, la cima es el final: `append` apila y `pop` desapila, ambas en O(1) amortizado. Con una lista enlazada, la cima es la cabeza.',
'Si pusieras la cima al principio de un array, cada operación movería todos los elementos. Elegir el extremo adecuado es toda la diferencia.']},
{t:'La pila de llamadas',p:[
'Cuando una función llama a otra, debe quedarse esperando y recordar por dónde iba. El sistema guarda en una pila un **marco** con sus variables locales y el punto al que volver.',
'La última función llamada es la primera en terminar, justo el orden de una pila. Si la recursión no se detiene, los marcos se acumulan hasta agotar el espacio. Es el conocido desbordamiento de pila. Python se detiene antes, con un `RecursionError`.',
'Toda recursión se puede escribir con un bucle y una pila propia, como viste en [[09.08]].']},
{t:'Símbolos que se abren y se cierran',p:[
'¿Está bien escrito `[(1 + 2) * {3}]`? Recorre el texto. Con cada apertura, apila. Con cada cierre, desapila y comprueba que la pareja coincide. Al final la pila debe estar vacía.',
'Contar no basta. `([)]` tiene el mismo número de cada uno y está mal, porque el corchete se cierra antes de cerrar el paréntesis que se abrió después.']},
{t:'Calcular sin paréntesis',p:[
'En la **notación postfija** el operador va detrás de sus operandos. `(2 + 3) * 4` se escribe `2 3 + 4 *`. No necesita paréntesis ni prioridades.',
'Para calcularla se apilan los números. Al llegar un operador se desapilan dos, se opera y se apila el resultado. Muchos lenguajes, incluido Python, ejecutan por dentro instrucciones para una máquina de pila, que verás en [[14.10]].']}
],
formal:[
{n:'Ley de la pila',f:'desapilar(apilar(P, x)) = (x, P)',d:'Quitar justo después de poner devuelve el mismo elemento y deja la pila como estaba.'},
{n:'Equilibrio',f:'en todo prefijo, cierres ≤ aperturas;  al final, iguales',d:'Con un solo tipo de paréntesis basta con un contador.'},
{n:'Postfija válida',f:'números = operadores binarios + 1',d:'Además, en ningún momento pueden faltar operandos.'},
{n:'Memoria de la recursión',f:'O(profundidad máxima)',d:'No depende del número total de llamadas, sino de cuántas están abiertas a la vez.'}],
ejemplo:{t:'Evaluar 6 2 3 + / 4 *',p:['Equivale a `6 / (2 + 3) * 4`. La cima está a la derecha. Ojo al orden en la división: el primero que sale es el divisor.'],
traza:{cab:['Símbolo','Acción','Pila después'],filas:[['6','apila','6'],['2','apila','6, 2'],['3','apila','6, 2, 3'],['+','2 + 3','6, 5'],['/','6 / 5','1,2'],['4','apila','1,2, 4'],['*','1,2 × 4','4,8']],pie:'Queda un solo valor: el resultado, 4,8.'},
fin:['Si al terminar queda más de un valor, sobraban números. Si al operar faltan dos en la pila, sobraba un operador. Los dos fallos se detectan sin analizar nada más.']},
codigo:[{t:'Paréntesis y calculadora',p:['El primer programa dice además en qué posición está el fallo. Guarda en la pila la apertura junto con su posición.'],
src:String.raw`PAREJA = {")": "(", "]": "[", "}": "{"}

def revisar(texto):
    pila = []
    for i, c in enumerate(texto):
        if c in "([{":
            pila.append((c, i))
        elif c in PAREJA:
            if not pila:
                return f"sobra '{c}' en la posición {i}"
            abierto, donde = pila.pop()
            if abierto != PAREJA[c]:
                return f"'{c}' en {i} no cierra '{abierto}' de {donde}"
    if pila:
        return f"falta cerrar '{pila[-1][0]}' de {pila[-1][1]}"
    return "correcto"

for t in ["[(1 + 2) * {3}]", "([)]", "(()", "())"]:
    print(f"{t:<18}{revisar(t)}")

def postfija(expresion):
    pila = []
    for s in expresion.split():
        if s in "+-*/":
            b = pila.pop()
            a = pila.pop()
            pila.append(a + b if s == "+" else a - b if s == "-"
                        else a * b if s == "*" else a / b)
        else:
            pila.append(float(s))
        print("  ", s, pila)
    return pila[0]

print(postfija("8 3 - 2 *"))`,
observa:['En la resta, `b` es la cima y `a` el que estaba debajo. Intercambia las dos líneas `pop` y mira el resultado.','Prueba a revisar un fragmento de código tuyo.']}],
ejercicios:[
{p:'¿Cuánto vale la expresión postfija `5 1 2 + 4 * + 3 -`?',r:14,pista:'Primero 1 + 2.',sol:'1 + 2 = 3. 3 × 4 = 12. 5 + 12 = 17. 17 − 3 = 14.',py:'print(5+(1+2)*4-3)'},
{p:'Al revisar `((())())`, ¿cuántos elementos llega a tener la pila como máximo?',r:3,pista:'Cuenta cuántos paréntesis están abiertos a la vez.',sol:'Tras los tres primeros símbolos hay tres abiertos. Después nunca se supera. Es la profundidad de anidamiento.',py:'p=m=0\nfor c in "((())())":\n    p+=1 if c=="(" else -1;m=max(m,p)\nprint(m)'},
{p:'Apilas 1, 2 y 3, desapilas dos, apilas 4 y 5 y desapilas uno. ¿Cuánto suman los que quedan?',r:5,pista:'Dibuja la pila tras cada operación.',sol:'Tras desapilar dos queda 1. Se añaden 4 y 5 y sale el 5. Quedan 1 y 4.',py:'p=[1,2,3];p.pop();p.pop();p+=[4,5];p.pop()\nprint(sum(p))'}],
reto:{t:'Un editor que deshace y rehace',p:['Escribe `editar(ordenes)`. Cada orden es `("escribe", texto)`, `("deshacer",)` o `("rehacer",)`. Devuelve el texto final. Escribir algo nuevo borra lo que se podía rehacer. Deshacer o rehacer sin nada pendiente no hace nada.','Con dos pilas de textos es suficiente.'],
plantilla:String.raw`def editar(ordenes):
    texto = ""
    atras, adelante = [], []
    for orden in ordenes:
        if orden[0] == "escribe":
            texto += orden[1]
    return texto`,
solucion:String.raw`def editar(ordenes):
    texto = ""
    atras, adelante = [], []
    for orden in ordenes:
        if orden[0] == "escribe":
            atras.append(texto)
            adelante = []
            texto += orden[1]
        elif orden[0] == "deshacer" and atras:
            adelante.append(texto)
            texto = atras.pop()
        elif orden[0] == "rehacer" and adelante:
            atras.append(texto)
            texto = adelante.pop()
    return texto`,
casos:[['editar([("escribe", "ho"), ("escribe", "la"), ("deshacer",)])','"ho"'],['editar([("escribe", "a"), ("deshacer",), ("rehacer",)])','"a"'],['editar([("escribe", "a"), ("deshacer",), ("escribe", "b"), ("rehacer",)])','"b"'],['editar([("deshacer",), ("rehacer",)])','""'],['editar([("escribe", "a"), ("escribe", "b"), ("escribe", "c"), ("deshacer",), ("deshacer",), ("rehacer",)])','"ab"']],
comentario:'Deshacer pasa el estado actual a la otra pila. Los editores reales no guardan el texto entero en cada paso, sino la operación contraria.'},
practica:['El botón Atrás del navegador es una pila de páginas. El de Adelante, otra.','Cuando un programa falla, el informe de error muestra la pila de llamadas. En Python la llamada más reciente aparece abajo: empieza a leer por ahí.','Para usar una pila en Python basta una lista. No hace falta escribir una clase salvo que quieras impedir otras operaciones.'],
errores:[
['Desapilar de una pila vacía','Da `IndexError`. Comprueba antes con `if pila`.'],
['Cambiar el orden de los operandos','El primero que sale es el derecho. En la resta y la división importa.'],
['Olvidar comprobar que queda vacía al final','`((` no tiene ningún cierre incorrecto y aun así está mal.'],
['Usar pop(0)','Eso es una cola, y además lenta en una lista.']],
test:[
['La función principal llama a calcular y calcular llama a sumar. ¿Qué marco se retira primero?',['principal','calcular','sumar'],2,'La última en entrar es la primera en terminar.'],
['¿Qué texto detecta una pila y no un simple recuento?',['([)]','(()','())'],0,'Las cantidades coinciden, pero están mal anidados.'],
['¿Cuánto vale `9 4 -` en notación postfija?',['−5','5','13'],1,'El 4 sale primero y es el que se resta.'],
['Con una lista de Python, ¿qué extremo conviene como cima?',['El principio','El final','Da igual'],1,'Al final no hay que desplazar elementos.'],
['¿Qué causa un desbordamiento de pila?',['Demasiadas llamadas abiertas a la vez','Un bucle for largo','Una lista con muchos elementos'],0,'Cada llamada sin terminar ocupa un marco.']],
fuentes:[['Tutorial de Python · Usar listas como pilas','https://docs.python.org/es/3/tutorial/datastructures.html'],['Pila (informática) · Wikipedia','https://es.wikipedia.org/wiki/Pila_(inform%C3%A1tica)']]
})

ampliar('11.05',{
minutos:45,
clave:'Una cola atiende por orden de llegada. Se entra por un extremo y se sale por el otro. Aparece siempre que algo produce trabajo a un ritmo y otro algo lo atiende a otro.',
objetivos:['Usar encolar y desencolar con un coste constante.','Calcular posiciones en una cola circular.','Distinguir cola, cola doble y cola de prioridad.','Razonar qué pasa cuando llegan más tareas de las que se atienden.'],
requiere:['11.01','11.04'],
abre:['12.06','11.09','18.05','07.05'],
desarrollo:[
{t:'Por orden de llegada',p:[
'En la caja del supermercado atienden primero a quien más tiempo lleva esperando. Es una estructura **FIFO**: el primero en entrar es el primero en salir.',
'Las operaciones son **encolar** por el final y **desencolar** por el frente. Al contrario que en la pila, se trabaja en los dos extremos, y ahí está la dificultad.']},
{t:'La versión lenta',p:[
'Con una lista de Python, `append` encola en O(1). Pero `pop(0)` desplaza todos los elementos que quedan. Vaciar así una cola de 100.000 mueve unos 5.000 millones de elementos.',
'Una solución es no mover nada y recordar con un índice dónde está el frente. Cada vez que sale alguien, el índice avanza. El problema es que las casillas del principio quedan vacías y sin uso.']},
{t:'La cola circular',p:[
'Imagina las casillas en círculo. Después de la última viene la primera. Con un tamaño de 5, la siguiente posición de i es `(i + 1) % 5`. El hueco que dejan los que salen se aprovecha para los que llegan.',
{figura:'<svg viewBox="0 0 560 150" role="img" aria-label="Cola circular de cinco casillas con F en la casilla 0, C en la 2, D en la 3 y E en la 4. El frente está en la casilla 2 y la siguiente libre es la 1">'+['F','','C','D','E'].map((t,i)=>'<rect x="'+(60+i*88)+'" y="42" width="80" height="46" rx="6" fill="'+(t?'#b4edcf':'#ffffff')+'" stroke="#8fa8a0" stroke-width="2"/><text x="'+(100+i*88)+'" y="71" text-anchor="middle" fill="#10312b">'+t+'</text><text x="'+(100+i*88)+'" y="108" text-anchor="middle" fill="#49645f" font-size="13">'+i+'</text>').join('')+'<text x="276" y="28" text-anchor="middle" fill="#0e6e62">frente</text><text x="188" y="28" text-anchor="middle" fill="#0e6e62">libre</text><text x="276" y="136" text-anchor="middle" fill="#49645f" font-size="13">Orden de salida: C, D, E, F</text></svg>',pie:'Frente en 2 y cuatro elementos. La posición libre es (2 + 4) % 5 = 1.'},
'Se guardan el índice del frente y el número de elementos. Guardar los dos índices, frente y final, tiene una trampa: cuando coinciden, no se sabe si la cola está llena o vacía.']},
{t:'deque, la opción de Python',p:[
'`collections.deque` es una **cola doble**: añade y quita por los dos extremos en O(1). Se usa `append` para encolar y `popleft` para desencolar. Con `maxlen` conserva solo los últimos elementos, algo práctico para una media móvil.',
'Lo que hace peor que una lista es ir a un elemento del medio por su índice.']},
{t:'Cuando la cola no deja de crecer',p:[
'Si llegan 12 tareas por segundo y se atienden 10, la cola crece 2 por segundo y nunca se vaciará. Una cola absorbe picos, pero no arregla una falta de capacidad permanente.',
'Por eso las colas reales tienen un límite, y hay que decidir qué hacer al alcanzarlo: rechazar, descartar lo más antiguo o frenar a quien envía.',
'Si no todos deben esperar igual, como en urgencias, se usa una **cola de prioridad**, que verás en [[11.09]].']}
],
formal:[
{n:'Posición siguiente',f:'sig(i) = (i + 1) mod N',d:'N es el número de casillas.'},
{n:'Primera casilla libre',f:'(frente + n) mod N',d:'n es el número de elementos. La cola está llena si n = N.'},
{n:'Ley de Little',f:'L = λ · W',d:'En un sistema estable, el número medio de elementos es la tasa de llegada por el tiempo medio de estancia.'},
{n:'Condición de estabilidad',f:'λ < μ',d:'La tasa de llegada debe ser menor que la de servicio.'}],
ejemplo:{t:'Una cola circular de 5 casillas',p:['Se empieza vacía, con el frente en 0. Se encolan A, B, C, D y E; salen dos; entra F; sale uno.'],
traza:{cab:['Operación','Casillas 0 a 4','Frente','Elementos'],filas:[['encolar A, B, C, D, E','A B C D E','0','5'],['desencolar → A','· B C D E','1','4'],['desencolar → B','· · C D E','2','3'],['encolar F en (2 + 3) % 5 = 0','F · C D E','2','4'],['desencolar → C','F · · D E','3','3']],pie:'Quedan por salir D, E y F, en ese orden.'},
fin:['F ocupa la casilla 0 pero es la última en salir. En una cola circular, la posición en memoria no indica el turno. El turno se cuenta desde el frente.']},
codigo:[{t:'Cola circular y simulación de una ventanilla',p:['La segunda parte simula 6 clientes. Cada uno llega en un minuto y necesita un tiempo de atención.'],
src:String.raw`from collections import deque

class ColaCircular:
    def __init__(self, tam):
        self.casillas = [None] * tam
        self.frente = 0
        self.n = 0

    def encolar(self, x):
        if self.n == len(self.casillas):
            return False
        self.casillas[(self.frente + self.n) % len(self.casillas)] = x
        self.n += 1
        return True

    def desencolar(self):
        x = self.casillas[self.frente]
        self.casillas[self.frente] = None
        self.frente = (self.frente + 1) % len(self.casillas)
        self.n -= 1
        return x

c = ColaCircular(3)
print([c.encolar(x) for x in "ABCD"], c.casillas)
print(c.desencolar(), c.encolar("D"), c.casillas)

clientes = deque([("Ana", 0, 4), ("Leo", 1, 3), ("Eva", 2, 1),
                  ("Iker", 9, 2), ("Sol", 10, 5), ("Noa", 11, 1)])
reloj = espera_total = 0
while clientes:
    nombre, llega, tarda = clientes.popleft()
    empieza = max(reloj, llega)
    espera_total += empieza - llega
    print(f"{nombre:<5} llega {llega:>2}, empieza {empieza:>2}, espera {empieza - llega}")
    reloj = empieza + tarda
print(f"Espera media: {espera_total / 6:.2f} minutos")`,
observa:['El cuarto `encolar` devuelve False porque está llena. Tras salir A, D ocupa su casilla.','Cambia el tiempo de Ana a 14 y mira cómo un solo cliente lento retrasa a todos.']}],
ejercicios:[
{p:'Una cola circular de 8 casillas tiene el frente en la 6 y 5 elementos. ¿En qué casilla se guarda el siguiente?',r:3,pista:'(frente + n) mod N',sol:'(6 + 5) mod 8 = 11 mod 8 = 3.',py:'print((6+5)%8)'},
{p:'Llegan 50 peticiones por segundo y se atienden 45. La cola empieza vacía. ¿Cuántas peticiones esperan tras 2 minutos?',r:600,u:'peticiones',pista:'Crece 5 por segundo.',sol:'5 × 120 = 600, y seguirá creciendo mientras no cambien las tasas.',py:'print((50-45)*120)'},
{p:'Vacías una lista de 1.000 elementos con `pop(0)` repetido. En cada extracción se desplazan los que quedan. ¿Cuántos desplazamientos en total?',r:499500,pista:'999 + 998 + … + 0',sol:'999 × 1.000 / 2 = 499.500. Con `deque.popleft()` no se desplaza ninguno.',py:'print(sum(range(1000)))'}],
reto:{t:'La media de los últimos k',p:['Escribe `medias(datos, k)`, que devuelve para cada posición la media de los últimos k valores, o de los que haya al principio. Redondea a un decimal con `round(x, 1)`. Debe costar O(n), así que no vuelvas a sumar la ventana entera en cada paso.'],
plantilla:String.raw`from collections import deque

def medias(datos, k):
    ventana = deque()
    suma = 0
    resultado = []
    return resultado`,
solucion:String.raw`from collections import deque

def medias(datos, k):
    ventana = deque()
    suma = 0
    resultado = []
    for x in datos:
        ventana.append(x)
        suma += x
        if len(ventana) > k:
            suma -= ventana.popleft()
        resultado.append(round(suma / len(ventana), 1))
    return resultado`,
casos:[['medias([10, 20, 30, 40], 2)','[10.0, 15.0, 25.0, 35.0]'],['medias([5, 5, 5], 10)','[5.0, 5.0, 5.0]'],['medias([], 3)','[]'],['medias([1, 2, 4], 1)','[1.0, 2.0, 4.0]'],['medias([60, 62, 70, 64], 3)','[60.0, 61.0, 64.0, 65.3]']],
comentario:'Un reloj deportivo hace esto para suavizar el ritmo o la potencia. Con decimales, sumar y restar durante mucho tiempo acumula pequeños errores de redondeo.'},
practica:['La impresora, el teclado y la tarjeta de red usan colas para no perder datos mientras el programa está ocupado.','En sistemas grandes, una cola de mensajes separa a quien pide de quien trabaja. Si un trabajador se cae, los mensajes esperan. Lo verás en [[18.05]].','Vigila la longitud de tus colas. Que crezca de forma sostenida es el primer aviso de que falta capacidad.'],
errores:[
['Usar pop(0) en una cola grande','Funciona en las pruebas y se arrastra con datos reales.'],
['Olvidar el módulo','El índice se sale del array al dar la vuelta.'],
['Confundir llena y vacía','Con frente y final iguales pueden darse las dos. Guarda el número de elementos.'],
['Creer que una cola más grande arregla la lentitud','Solo retrasa el problema y aumenta la espera de todos.']],
test:[
['Encolas A, B y C, atiendes una petición y encolas D. ¿Quién sigue?',['D','B','C'],1,'A ya ha salido y B es quien más tiempo lleva.'],
['¿Qué estructura quita por el frente en O(1) en Python?',['deque','list','str'],0,'`popleft` no desplaza los demás elementos.'],
['En una cola circular de 5 casillas, ¿qué posición sigue a la 4?',['5','1','0'],2,'(4 + 1) mod 5 = 0.'],
['Llegan más tareas de las que se atienden, de forma permanente. ¿Qué pasa?',['La cola se estabiliza','La cola crece sin límite','Las tareas se ordenan solas'],1,'Hay que aumentar la capacidad o rechazar trabajo.'],
['¿Qué recorrido de grafos usa una cola?',['El recorrido en anchura','El recorrido en profundidad','Ninguno'],0,'Visita primero los más cercanos. El de profundidad usa una pila.']],
fuentes:[['Tutorial de Python · Usar listas como colas','https://docs.python.org/es/3/tutorial/datastructures.html'],['Cola (informática) · Wikipedia','https://es.wikipedia.org/wiki/Cola_(inform%C3%A1tica)']]
})

ampliar('11.06',{
minutos:65,
clave:'Una tabla hash convierte la clave en una posición con un cálculo. En vez de buscar, se va directamente. En promedio cuesta lo mismo con cien elementos que con cien millones, siempre que las claves se repartan bien.',
objetivos:['Calcular la cubeta de una clave.','Resolver colisiones con encadenamiento y con sondeo.','Relacionar el factor de carga con el rendimiento.','Explicar por qué las claves no pueden cambiar.'],
requiere:['11.01','11.03','03.10'],
abre:['12.09','15.08','18.04'],
desarrollo:[
{t:'La idea: calcular dónde está',p:[
'En un guardarropa con mil abrigos sin orden, encontrar el tuyo exige mirar uno a uno. Si te dieron la ficha 312, vas a la percha 312. La **función hash** fabrica esa ficha a partir de la propia clave.',
'Se hace en dos pasos. Primero, la clave se convierte en un entero, normalmente enorme. Después se toma el resto al dividirlo entre el número de casillas, llamadas **cubetas**. Con 5 cubetas, la clave 7 va a la 2 porque 7 = 5 + 2.',
'Una buena función es rápida, da siempre lo mismo para la misma clave y reparte de forma parecida todas las cubetas, incluso con claves casi iguales.']},
{t:'Las colisiones no se pueden evitar',p:[
'7 y 12 van los dos a la cubeta 2. Es una **colisión**. Hay más claves posibles que cubetas, así que tarde o temprano ocurre. Y antes de lo que parece: con 365 cubetas y solo 23 claves al azar, la probabilidad de alguna coincidencia ya supera el 50 %. Es la paradoja del cumpleaños.',
{lista:['**Encadenamiento:** cada cubeta guarda una pequeña lista con todas sus entradas.','**Direccionamiento abierto:** hay una entrada por cubeta. Si está ocupada, se prueba otra siguiendo una regla fija, por ejemplo la siguiente.']},
'En los dos casos se guarda la **clave completa**. Coincidir en la cubeta no significa ser la misma clave, y al buscar hay que compararla.']},
{t:'El factor de carga',p:[
'Es el número de elementos dividido entre el de cubetas. Con encadenamiento y un buen reparto, indica la longitud media de cada lista. Con 10 elementos en 5 cubetas, 2.',
'Al superar un límite, la tabla crece y **recoloca todo**, porque al cambiar el número de cubetas cambian los restos. Es caro, pero ocurre pocas veces y el coste amortizado sigue siendo constante, igual que en [[11.01]].']},
{t:'El peor caso existe',p:[
'Si todas las claves caen en la misma cubeta, buscar es recorrer una lista: O(n). Con datos normales no ocurre. Con datos enviados por alguien que conoce tu función, sí puede: es un ataque real para saturar servidores.',
'Por eso Python mezcla un valor secreto y aleatorio en el hash de los textos. El resultado de `hash("río")` cambia cada vez que arrancas el programa.']},
{t:'Claves que no cambian',p:[
'Si una lista fuera clave y después la modificaras, su hash cambiaría. La buscarías en una cubeta mientras sigue guardada en otra. Python lo impide: solo admite como clave valores que se puedan resumir de forma estable, como números, textos o tuplas de ellos.',
'Un diccionario y un conjunto son tablas hash. Una tabla hash tampoco mantiene las claves ordenadas. Si necesitas «el siguiente mayor que x», hace falta un árbol, que verás en [[11.07]].']}
],
formal:[
{n:'Cubeta',f:'cubeta(k) = h(k) mod m',d:'h da un entero y m es el número de cubetas.'},
{n:'Factor de carga',f:'α = n / m',d:'n elementos repartidos en m cubetas.'},
{n:'Coste esperado con encadenamiento',f:'O(1 + α)',d:'Un cálculo más el recorrido de una lista de longitud media α. Supone un reparto uniforme.'},
{n:'Coherencia',f:'a = b  ⟹  h(a) = h(b)',d:'Al revés no se cumple: dos claves distintas pueden tener el mismo hash.'}],
ejemplo:{t:'Cinco claves en cinco cubetas',p:['Insertamos 7, 12, 8, 20 y 17 con el resto entre 5. Con encadenamiento cada una va a su cubeta. Con sondeo lineal se busca la siguiente libre, dando la vuelta al final.'],
traza:{cab:['Clave','Resto','Con encadenamiento','Con sondeo lineal'],filas:[['7','2','cubeta 2: 7','casilla 2'],['12','2','cubeta 2: 7, 12','2 ocupada, va a 3'],['8','3','cubeta 3: 8','3 ocupada, va a 4'],['20','0','cubeta 0: 20','casilla 0'],['17','2','cubeta 2: 7, 12, 17','2, 3, 4 y 0 ocupadas, va a 1']]},
fin:['Para buscar 17 con encadenamiento se comparan 3 claves. Con sondeo, 5. Fíjate en que 8 quedó desplazada por 12, que ni siquiera compartía su cubeta. El sondeo forma grupos y empeora mucho cuando la tabla se llena.','Por eso las tablas de sondeo crecen antes, por ejemplo al llegar a dos tercios.']},
codigo:[{t:'Una tabla hash desde cero',p:['Tiene encadenamiento y duplica las cubetas cuando el factor de carga supera 1. La función hash para textos es sencilla y siempre da lo mismo, para poder seguirla.'],
src:String.raw`class Tabla:
    def __init__(self, m=4):
        self.cubetas = [[] for _ in range(m)]
        self.n = 0

    def _hash(self, clave):
        h = 0
        for c in clave:
            h = (h * 31 + ord(c)) % 1000003
        return h % len(self.cubetas)

    def poner(self, clave, valor):
        cubeta = self.cubetas[self._hash(clave)]
        for par in cubeta:
            if par[0] == clave:
                par[1] = valor
                return
        cubeta.append([clave, valor])
        self.n += 1
        if self.n > len(self.cubetas):
            self._crecer()

    def _crecer(self):
        pares = [p for cubeta in self.cubetas for p in cubeta]
        self.cubetas = [[] for _ in range(2 * len(self.cubetas))]
        for clave, valor in pares:
            self.cubetas[self._hash(clave)].append([clave, valor])

    def leer(self, clave, defecto=None):
        for k, v in self.cubetas[self._hash(clave)]:
            if k == clave:
                return v
        return defecto

t = Tabla()
for i, nombre in enumerate("río lago puerto costa monte faro".split()):
    t.poner(nombre, i * 10)
    print(f"{nombre:<7} elementos {t.n}  cubetas {len(t.cubetas)}")
t.poner("lago", 99)
print(t.leer("lago"), t.leer("mar", "no está"))
for i, c in enumerate(t.cubetas):
    print(i, [k for k, _ in c])`,
observa:['La tabla pasa de 4 a 8 cubetas con el quinto elemento.','Cambia `_hash` para que devuelva siempre 0. Todo sigue funcionando, pero hay una sola cubeta con todas las claves.']}],
ejercicios:[
{p:'Con 11 cubetas y el resto como función, ¿cuántas de las claves 5, 16, 27, 30, 38 y 44 caen en la cubeta 5?',r:4,pista:'Calcula cada resto entre 11.',sol:'5, 16, 27 y 38 dan resto 5. La clave 30 da 8 y la 44 da 0. Las cuatro forman una lista larga aunque la tabla esté medio vacía.',py:'print(sum(k%11==5 for k in (5,16,27,30,38,44)))'},
{p:'Una tabla con encadenamiento tiene 3.000 elementos y 4.000 cubetas. ¿Cuál es el factor de carga?',r:.75,tol:.001,pista:'Elementos entre cubetas.',sol:'3.000 / 4.000 = 0,75. En promedio hay menos de un elemento por cubeta.',py:'print(3000/4000)'},
{p:'Con sondeo lineal, 7 casillas y el resto entre 7, insertas 10, 17, 4 y 24 en ese orden. ¿En qué casilla queda 24?',r:6,pista:'10, 17 y 24 dan el mismo resto.',sol:'10 va a la 3. 17 encuentra ocupada la 3 y va a la 4. 4 quiere la 4 y va a la 5. 24 prueba 3, 4 y 5 y queda en la 6.',py:'t=[None]*7\nfor k in (10,17,4,24):\n    i=k%7\n    while t[i] is not None:i=(i+1)%7\n    t[i]=k\nprint(t.index(24))'}],
reto:{t:'Dos números que suman un objetivo',p:['Escribe `pareja(v, objetivo)`. Devuelve la tupla `(i, j)` con i menor que j tal que `v[i] + v[j]` sea el objetivo, o `None`. Si hay varias, la que tenga el j más pequeño. Con dos bucles cuesta O(n²). Con un diccionario de valores ya vistos, O(n) en promedio.','Los valores de la lista no se repiten.'],
plantilla:String.raw`def pareja(v, objetivo):
    vistos = {}   # valor -> posición
    return None`,
solucion:String.raw`def pareja(v, objetivo):
    vistos = {}   # valor -> posición
    for j, x in enumerate(v):
        if objetivo - x in vistos:
            return vistos[objetivo - x], j
        vistos[x] = j
    return None`,
casos:[['pareja([4, 9, 1, 7], 8)','(2, 3)'],['pareja([4, 9, 1, 7], 13)','(0, 1)'],['pareja([4, 9], 8)','None'],['pareja([], 5)','None'],['pareja([-3, 5, 10, 3], 0)','(0, 3)']],
comentario:'Se busca antes de guardar. Si se guardara primero, con [4, 9] y objetivo 8 el 4 se emparejaría consigo mismo.'},
practica:['Contar, agrupar, eliminar repetidos, recordar resultados o cruzar dos listas: casi siempre la solución rápida es un diccionario.','Las funciones hash de seguridad, como SHA-256, resuelven otro problema: que sea inviable encontrar dos entradas con el mismo resultado. Son mucho más lentas y no se usan para diccionarios. Para guardar contraseñas se usan otras, lentas a propósito.','Repartir usuarios entre servidores según el hash de su identificador usa la misma idea a gran escala.'],
errores:[
['Pensar que dos claves con igual hash son iguales','Siempre hay que comparar la clave completa.'],
['Decir O(1) sin más','Es el promedio con un buen reparto. El peor caso es O(n).'],
['Definir igualdad sin definir hash','Dos objetos iguales deben tener el mismo hash. Si no, el diccionario no los reconocerá.'],
['Borrar en sondeo dejando un hueco vacío','La búsqueda se detendría ahí y no vería lo que hay detrás. Se deja una marca de borrado.']],
test:[
['Con cinco cubetas y el resto como función, ¿qué clave cae también en la 2?',['17','18','20'],0,'17 = 3 × 5 + 2.'],
['¿Por qué se guarda la clave completa en la cubeta?',['Para poder recorrer las claves en orden','Porque claves distintas pueden compartir cubeta','Para no calcular el hash al insertar'],1,'Al buscar hay que comprobar que es la misma.'],
['¿Qué pasa al aumentar el número de cubetas?',['Nada, las entradas se quedan donde están','Se borran las repetidas','Hay que recolocar todas las entradas'],2,'El resto depende del número de cubetas.'],
['¿Por qué una lista no puede ser clave en Python?',['Porque puede cambiar, y con ella su hash','Porque su hash tarda demasiado en calcularse','Porque puede tener elementos repetidos'],0,'Quedaría guardada en una cubeta y se buscaría en otra.'],
['¿Qué operación NO se hace bien con una tabla hash?',['Comprobar si una clave está entre un millón','Contar cuántas veces aparece cada palabra','Encontrar la clave inmediatamente mayor que otra'],2,'La tabla no mantiene ningún orden entre claves. Un árbol de búsqueda, sí.']],
fuentes:[['Hashing · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec4/'],['Coste de las operaciones · Python','https://docs.python.org/es/3/builtins/time-complexity.html']]
})

ampliar('11.07',{
minutos:65,
clave:'Un árbol binario de búsqueda guarda a la izquierda lo menor y a la derecha lo mayor. Cada comparación descarta una rama entera. Combina la rapidez de la búsqueda binaria con la facilidad de insertar de una lista enlazada, mientras no se desequilibre.',
objetivos:['Usar el vocabulario: raíz, hoja, altura, subárbol.','Buscar, insertar y borrar en un árbol de búsqueda.','Hacer los recorridos en preorden, en orden, en postorden y por niveles.','Relacionar la forma del árbol con su coste.'],
requiere:['11.03','09.08','12.03'],
abre:['11.08','11.09','14.04','15.08'],
desarrollo:[
{t:'Vocabulario',p:[
'Un **árbol binario** está formado por nodos con dos hijos como máximo, izquierdo y derecho. El de arriba es la **raíz**. Uno sin hijos es una **hoja**. Un nodo con todo lo que cuelga de él es un **subárbol**, y esa es la clave: cada parte de un árbol es otro árbol. Por eso las funciones recursivas encajan tan bien.',
'La **profundidad** de un nodo es el número de enlaces desde la raíz. La **altura** del árbol es la mayor profundidad. Un árbol de un solo nodo tiene altura 0.']},
{t:'El orden que permite buscar',p:[
'En un **árbol binario de búsqueda**, para cualquier nodo, todas las claves de su subárbol izquierdo son menores y todas las del derecho son mayores.',
{figura:faGrafo({titulo:'Árbol de búsqueda con raíz 8, hijos 3 y 10, nietos 1 y 6 bajo el 3 y 14 bajo el 10. El camino 8, 3, 6 está resaltado',nodos:{'8':[280,35],'3':[150,110],'10':[410,110],'1':[80,185],'6':[220,185],'14':[480,185]},aristas:[['8','3'],['8','10'],['3','1'],['3','6'],['10','14']],ruta:['8','3','6'],alto:215}),pie:'Buscar el 6: menor que 8, a la izquierda; mayor que 3, a la derecha.'},
'No basta con que cada hijo esté bien colocado respecto a su padre. Un 9 como hijo derecho del 3 cumpliría con el 3, pero está a la izquierda del 8 y no debería ser mayor que él.']},
{t:'Insertar y borrar',p:[
'Insertar es buscar hasta llegar a un hueco y colgar ahí el nodo. El árbol siempre crece por las hojas.',
'Borrar tiene tres casos.',
{lista:['**Es una hoja:** se quita.','**Tiene un hijo:** el hijo ocupa su lugar.','**Tiene dos hijos:** se sustituye su clave por la siguiente en orden, que es la menor del subárbol derecho, y se borra esa de abajo. Como es la menor, no tiene hijo izquierdo y cae en uno de los casos fáciles.']}]},
{t:'Cuatro formas de recorrerlo',p:[
{tabla:{cab:['Recorrido','Orden de visita','Con el árbol dibujado','Uso típico'],filas:[['Preorden','nodo, izquierda, derecha','8 3 1 6 10 14','Copiar o guardar el árbol'],['En orden','izquierda, nodo, derecha','1 3 6 8 10 14','Listar ordenado'],['Postorden','izquierda, derecha, nodo','1 6 3 14 10 8','Calcular a partir de los hijos, liberar'],['Por niveles','de arriba abajo, con una cola','8 3 10 1 6 14','Mostrarlo, buscar lo más cercano']]}},
'Los tres primeros solo se diferencian en qué momento se visita el nodo. Los cuatro cuestan O(n).']},
{t:'Todo depende de la altura',p:[
'Buscar, insertar y borrar cuestan como mucho lo que mide el árbol de arriba abajo. Con un millón de claves bien repartidas, unos 20 niveles.',
'Pero la forma depende del orden de llegada. Si insertas 1, 2, 3, 4 y 5, cada uno cuelga a la derecha del anterior y queda una lista enlazada con otro nombre. Con datos ya ordenados el coste vuelve a ser O(n). La solución está en [[11.08]].']}
],
formal:[
{n:'Propiedad de búsqueda',f:'∀ nodo x: claves(izq(x)) < x < claves(der(x))',d:'Se aplica a los subárboles completos, no solo a los hijos.'},
{n:'Nodos y altura',f:'h + 1 ≤ n ≤ 2^{h+1} − 1',d:'El mínimo es una cadena y el máximo un árbol lleno.'},
{n:'Altura mínima',f:'⌊log₂ n⌋',d:'Con n = 1.000.000 es 19.'},
{n:'Altura recursiva',f:'altura(vacío) = −1;  altura(x) = 1 + máx(altura(izq), altura(der))',d:'Tomar −1 para el vacío hace que una hoja tenga altura 0.'}],
ejemplo:{t:'Borrar la raíz de 8, 3, 10, 1, 6, 14',p:['El 8 tiene dos hijos. Hay que encontrar la siguiente clave en orden.'],
traza:{cab:['Paso','Qué se hace','Resultado'],filas:[['1','Localizar el 8','Es la raíz, con dos hijos'],['2','Ir a la derecha y bajar siempre a la izquierda','Se llega al 10, que no tiene hijo izquierdo'],['3','Copiar el 10 en la raíz','Hay dos 10 por un momento'],['4','Borrar el 10 de abajo, que tiene un hijo','El 14 ocupa su lugar'],['5','Comprobar el recorrido en orden','1, 3, 6, 10, 14']]},
fin:['El 10 es la única clave que puede ocupar la raíz desde la derecha: es mayor que todo lo de la izquierda y menor que lo demás de su lado. También serviría la mayor de la izquierda, el 6.']},
codigo:[{t:'Un árbol de búsqueda completo',p:['Las funciones reciben un nodo y devuelven el que debe quedar en su lugar. Así no hay casos especiales para la raíz.'],
src:String.raw`class Nodo:
    def __init__(self, clave):
        self.clave = clave
        self.izq = self.der = None

def insertar(n, clave):
    if n is None:
        return Nodo(clave)
    if clave < n.clave:
        n.izq = insertar(n.izq, clave)
    elif clave > n.clave:
        n.der = insertar(n.der, clave)
    return n

def borrar(n, clave):
    if n is None:
        return None
    if clave < n.clave:
        n.izq = borrar(n.izq, clave)
    elif clave > n.clave:
        n.der = borrar(n.der, clave)
    elif n.izq is None:
        return n.der
    elif n.der is None:
        return n.izq
    else:
        s = n.der
        while s.izq is not None:
            s = s.izq
        n.clave = s.clave
        n.der = borrar(n.der, s.clave)
    return n

def en_orden(n):
    return [] if n is None else en_orden(n.izq) + [n.clave] + en_orden(n.der)

def altura(n):
    return -1 if n is None else 1 + max(altura(n.izq), altura(n.der))

def dibujar(n, nivel=0):
    if n is not None:
        dibujar(n.der, nivel + 1)
        print("    " * nivel + str(n.clave))
        dibujar(n.izq, nivel + 1)

raiz = None
for k in [8, 3, 10, 1, 6, 14]:
    raiz = insertar(raiz, k)
dibujar(raiz)
print(en_orden(raiz), "altura", altura(raiz))
raiz = borrar(raiz, 8)
print(en_orden(raiz), "raíz", raiz.clave)

cadena = None
for k in range(1, 7):
    cadena = insertar(cadena, k)
print("insertando en orden, altura", altura(cadena))`,
observa:['El dibujo está girado: la raíz queda a la izquierda y las claves mayores arriba.','Seis claves dan altura 2 o altura 5 según el orden de llegada.']}],
ejercicios:[
{p:'Insertas 50, 30, 70, 20, 40, 60 y 45 en un árbol vacío. ¿Cuál es su altura?',r:3,pista:'¿Dónde cuelga el 45?',sol:'50, 30, 40 y 45 forman un camino de tres enlaces. El resto queda en los niveles 0 a 2.',py:'def ins(n,k):\n    if n is None:return [k,None,None]\n    i=1 if k<n[0] else 2\n    n[i]=ins(n[i],k);return n\nh=lambda n:-1 if n is None else 1+max(h(n[1]),h(n[2]))\nr=None\nfor k in (50,30,70,20,40,60,45):r=ins(r,k)\nprint(h(r))'},
{p:'En ese árbol, ¿con cuántas claves comparas para descubrir que el 65 no está?',r:3,u:'claves',pista:'Sigue el camino hasta un hueco.',sol:'50, 70 y 60. A la derecha del 60 no hay nada.',py:'print(3)'},
{p:'¿Cuántas claves caben como máximo en un árbol binario de altura 4?',r:31,u:'claves',pista:'1 + 2 + 4 + 8 + 16',sol:'2^{5} − 1 = 31.',py:'print(2**5-1)'}],
reto:{t:'¿Es un árbol de búsqueda?',p:['Un árbol se representa como `None` o como una tupla `(clave, izquierdo, derecho)`. Escribe `es_abb(t)`, que devuelve `True` si cumple la propiedad de búsqueda con claves estrictamente ordenadas. Cuidado: comparar cada nodo solo con sus hijos no es suficiente.'],
plantilla:String.raw`def es_abb(t, menor=None, mayor=None):
    if t is None:
        return True
    clave, izq, der = t
    # Todas las claves de t deben quedar entre menor y mayor
    if izq is not None and izq[0] >= clave:
        return False
    if der is not None and der[0] <= clave:
        return False
    return es_abb(izq) and es_abb(der)`,
solucion:String.raw`def es_abb(t, menor=None, mayor=None):
    if t is None:
        return True
    clave, izq, der = t
    # Todas las claves de t deben quedar entre menor y mayor
    if menor is not None and clave <= menor:
        return False
    if mayor is not None and clave >= mayor:
        return False
    return es_abb(izq, menor, clave) and es_abb(der, clave, mayor)`,
casos:[['es_abb(None)','True'],['es_abb((8, (3, None, (6, None, None)), (10, None, None)))','True'],['es_abb((8, (3, None, (9, None, None)), (10, None, None)))','False'],['es_abb((8, (3, None, None), (10, (7, None, None), None)))','False'],['es_abb((5, (5, None, None), None))','False']],
comentario:'Al bajar, cada nodo hereda un intervalo permitido. Otra solución es comprobar que el recorrido en orden sale creciente.'},
practica:['Las carpetas del ordenador, los elementos de una página web y los programas ya analizados son árboles, aunque no siempre binarios.','Un árbol de búsqueda responde a preguntas de rango, como «rutas entre 20 y 40 km», que una tabla hash no puede contestar sin mirarlo todo.','Las bases de datos usan árboles con cientos de hijos por nodo, porque leer de disco un bloque grande cuesta casi igual que uno pequeño. Así basta con tres o cuatro niveles.'],
errores:[
['Comprobar solo padre e hijos','La propiedad afecta a todo el subárbol.'],
['Suponer que siempre cuesta O(log n)','Solo si está equilibrado. Una cadena cuesta O(n).'],
['Olvidar qué hacer con claves repetidas','Decide si se ignoran, se cuentan o van siempre al mismo lado.'],
['Perder el resultado de insertar','Si la función devuelve el nodo nuevo, hay que guardarlo: `raiz = insertar(raiz, k)`.']],
test:[
['Insertas 8, 3, 10 y 6. ¿Dónde queda el 6?',['Hijo izquierdo de 3','Hijo derecho de 3','Hijo izquierdo de 10'],1,'Es menor que 8 y mayor que 3.'],
['¿Qué recorrido devuelve las claves ordenadas?',['Preorden','Por niveles','En orden'],2,'Visita todo lo menor, después el nodo y después todo lo mayor.'],
['¿Qué forma tiene el árbol si insertas las claves ya ordenadas?',['Una cadena','Un árbol equilibrado','Un árbol lleno'],0,'Cada clave cuelga a la derecha de la anterior.'],
['Al borrar un nodo con dos hijos, ¿qué clave puede ocupar su lugar?',['La mayor de su subárbol derecho','La menor de su subárbol derecho','La clave de cualquier hoja'],1,'Es la siguiente en orden y respeta la propiedad.'],
['¿De qué depende el coste de buscar?',['De la altura del árbol','Del número de hojas','Del valor de las claves'],0,'En cada comparación se baja un nivel.']],
fuentes:[['Árboles binarios · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec6/'],['Árbol binario de búsqueda · Wikipedia','https://es.wikipedia.org/wiki/%C3%81rbol_binario_de_b%C3%BAsqueda']]
})

ampliar('11.08',{
minutos:60,
clave:'Un árbol equilibrado se corrige a sí mismo cada vez que cambia. Con unos pocos giros locales mantiene una altura proporcional al logaritmo del número de claves, vengan en el orden que vengan.',
objetivos:['Calcular el factor de equilibrio de cada nodo.','Hacer giros simples y dobles sin romper el orden.','Reconocer los cuatro casos de desequilibrio.','Situar los árboles AVL, rojo-negro y B.'],
requiere:['11.07','02.01'],
abre:['15.08','12.10'],
desarrollo:[
{t:'Qué significa equilibrado',p:[
'Un árbol perfecto, con todos los niveles llenos, sería ideal para buscar. Mantenerlo así al insertar obligaría a mover muchos nodos. Hace falta una condición más relajada que siga garantizando poca altura.',
'La de los árboles **AVL**, publicados en 1962 por Adelson-Velski y Landis, es sencilla: en cada nodo, las alturas de los dos lados se diferencian **como mucho en uno**.']},
{t:'El factor de equilibrio',p:[
'Es la altura del lado izquierdo menos la del derecho. Los valores permitidos son −1, 0 y 1. Al insertar una clave solo pueden cambiar los nodos del camino desde la raíz. Alguno puede llegar a 2 o a −2, y ahí se actúa.',
'Se empieza a revisar desde abajo. En una inserción basta con arreglar el primer nodo desequilibrado que se encuentra. En un borrado puede ser necesario seguir hacia arriba.']},
{t:'La rotación',p:[
'Una **rotación a la izquierda** sobre x sube a su hijo derecho, y, y deja a x como hijo izquierdo de y. Lo que y tenía a su izquierda pasa a ser el lado derecho de x.',
{figura:faGrafo({titulo:'A la izquierda, la cadena 1, 2, 3 inclinada a la derecha. A la derecha, el árbol equilibrado con 2 en la raíz y 1 y 3 como hijos',nodos:{'1':[60,35],'2':[120,100],'3':[180,165],'2 ':[420,60],'1 ':[350,130],'3 ':[490,130]},aristas:[['1','2'],['2','3'],['2 ','1 '],['2 ','3 ']],ruta:['2 ','1 '],alto:195}),pie:'Girar a la izquierda sobre el 1. El recorrido en orden es 1, 2, 3 en los dos casos.'},
'¿Por qué es correcto? Las claves que estaban a la izquierda de y son mayores que x y menores que y. Al colgarlas a la derecha de x siguen entre los dos. El orden no cambia y solo se tocan tres enlaces.']},
{t:'Cuatro casos',p:[
{tabla:{cab:['Dónde pesa','Ejemplo de llegada','Arreglo'],filas:[['Izquierda, izquierda','3, 2, 1','Giro a la derecha'],['Derecha, derecha','1, 2, 3','Giro a la izquierda'],['Izquierda, derecha','3, 1, 2','Giro a la izquierda en el hijo y a la derecha en el nodo'],['Derecha, izquierda','1, 3, 2','Giro a la derecha en el hijo y a la izquierda en el nodo']]}},
'Los dos últimos forman un zigzag. Con un solo giro el zigzag pasa al otro lado y no se arregla nada. Primero se endereza el hijo y luego se gira el nodo. En los cuatro ejemplos el resultado es el mismo: el 2 arriba.']},
{t:'Otros árboles equilibrados',p:[
'Los **rojo-negro** permiten algo más de desequilibrio y hacen menos giros al modificar. Muchas bibliotecas los usan para sus mapas ordenados.',
'Los **árboles B** guardan muchas claves por nodo y son la base de los índices de bases de datos y de sistemas de archivos. Python no trae un árbol equilibrado en su biblioteca. Para listas ordenadas de tamaño moderado se usa `bisect`.']}
],
formal:[
{n:'Condición AVL',f:'|altura(izq(x)) − altura(der(x))| ≤ 1 en todo nodo x',d:'La altura del árbol vacío es −1.'},
{n:'Mínimo de nodos con altura h',f:'N(h) = N(h − 1) + N(h − 2) + 1, con N(0) = 1 y N(1) = 2',d:'1, 2, 4, 7, 12, 20… Crece como la sucesión de Fibonacci.'},
{n:'Altura máxima',f:'h ≤ 1,44 · log₂(n + 2)',d:'En el peor caso es un 44 % más alto que el árbol ideal.'},
{n:'Rotación',f:'x(A, y(B, C))  →  y(x(A, B), C)',d:'En orden, ambos dan A x B y C.'}],
ejemplo:{t:'Insertar 10, 20, 30, 25, 28 en un AVL',p:['Se escribe cada árbol como raíz (izquierdo, derecho). Revisa los factores desde la clave nueva hacia arriba.'],
traza:{cab:['Inserta','Nodo desequilibrado','Arreglo','Árbol'],filas:[['10','ninguno','','10'],['20','ninguno','','10 (·, 20)'],['30','10, con factor −2','Giro a la izquierda en 10','20 (10, 30)'],['25','ninguno','','20 (10, 30 (25, ·))'],['28','30, con factor 2, en zigzag','Izquierda en 25 y derecha en 30','20 (10, 28 (25, 30))']]},
fin:['Con cinco claves la altura es 2. Un árbol sin equilibrar habría quedado con altura 4: 10, 20, 30, 25, 28 forman un camino.','Tras el último giro, el nodo 20 tiene factor −1. No ha hecho falta tocarlo porque el subárbol recuperó la altura que tenía antes de insertar.']},
codigo:[{t:'Un AVL en pocas líneas',p:['Cada nodo guarda su altura para no recalcularla. `equilibrar` contiene los cuatro casos.'],
src:String.raw`class Nodo:
    def __init__(self, clave):
        self.clave, self.izq, self.der, self.h = clave, None, None, 0

giros = 0
def h(n):
    return -1 if n is None else n.h

def actualizar(n):
    n.h = 1 + max(h(n.izq), h(n.der))
    return n

def giro_izquierda(x):
    global giros
    giros += 1
    y = x.der
    x.der, y.izq = y.izq, x
    actualizar(x)
    return actualizar(y)

def giro_derecha(x):
    global giros
    giros += 1
    y = x.izq
    x.izq, y.der = y.der, x
    actualizar(x)
    return actualizar(y)

def equilibrar(n):
    actualizar(n)
    factor = h(n.izq) - h(n.der)
    if factor == 2:
        if h(n.izq.izq) < h(n.izq.der):
            n.izq = giro_izquierda(n.izq)
        return giro_derecha(n)
    if factor == -2:
        if h(n.der.der) < h(n.der.izq):
            n.der = giro_derecha(n.der)
        return giro_izquierda(n)
    return n

def insertar(n, clave):
    if n is None:
        return Nodo(clave)
    if clave < n.clave:
        n.izq = insertar(n.izq, clave)
    elif clave > n.clave:
        n.der = insertar(n.der, clave)
    return equilibrar(n)

def texto(n):
    if n is None:
        return "·"
    if n.h == 0:
        return str(n.clave)
    return f"{n.clave} ({texto(n.izq)}, {texto(n.der)})"

raiz = None
for k in [10, 20, 30, 25, 28]:
    raiz = insertar(raiz, k)
    print(f"{k}: {texto(raiz)}")

for total in (15, 127, 1000):
    raiz, giros = None, 0
    for k in range(total):
        raiz = insertar(raiz, k)
    print(f"{total} claves en orden: altura {raiz.h}, {giros} giros")`,
observa:['Con mil claves en orden, un árbol normal tendría altura 999. El AVL tiene altura 9.','Los giros crecen al ritmo de las claves: algo menos de uno por inserción.']}],
ejercicios:[
{p:'¿Cuál es el número mínimo de nodos de un árbol AVL de altura 5?',r:20,u:'nodos',pista:'N(h) = N(h − 1) + N(h − 2) + 1, empezando por 1 y 2.',sol:'1, 2, 4, 7, 12, 20. Con menos de 20 nodos, un AVL no puede llegar a altura 5.',py:'a,b=1,2\nfor _ in range(4):a,b=b,a+b+1\nprint(b)'},
{p:'Insertas 5, 9 y 7 en un AVL vacío. ¿Qué clave queda en la raíz?',r:7,pista:'Es un caso en zigzag.',sol:'5 con 9 a la derecha y 7 a la izquierda del 9. Giro a la derecha en 9 y a la izquierda en 5. Queda el valor central.',py:'print(sorted([5,9,7])[1])'},
{p:'Un nodo tiene a la izquierda un subárbol de altura 3 y a la derecha uno de altura 1. ¿Cuánto vale su factor de equilibrio, izquierda menos derecha?',r:2,pista:'Resta las alturas.',sol:'3 − 1 = 2. Está fuera del intervalo permitido y hay que girar.',py:'print(3-1)'}],
reto:{t:'Comprobar si un árbol es AVL',p:['Un árbol es `None` o una tupla `(clave, izquierdo, derecho)`. Escribe `altura_avl(t)`, que devuelve la altura si todos los nodos cumplen la condición de equilibrio, y `None` si alguno no la cumple. El árbol vacío tiene altura −1. No hace falta comprobar el orden de las claves.','Hazlo con una sola visita a cada nodo.'],
plantilla:String.raw`def altura_avl(t):
    if t is None:
        return -1
    return 0`,
solucion:String.raw`def altura_avl(t):
    if t is None:
        return -1
    i = altura_avl(t[1])
    d = altura_avl(t[2])
    if i is None or d is None or abs(i - d) > 1:
        return None
    return 1 + max(i, d)`,
casos:[['altura_avl(None)','-1'],['altura_avl((1, None, None))','0'],['altura_avl((1, None, (2, None, (3, None, None))))','None'],['altura_avl((2, (1, None, None), (3, None, (4, None, None))))','2'],['altura_avl((5, (3, (2, (1, None, None), None), None), (8, None, (9, None, None))))','None']],
comentario:'Calcular la altura de cada nodo por separado repetiría trabajo y podría costar O(n²). Aquí cada llamada devuelve a la vez la altura y el aviso de fallo.'},
practica:['Usa un mapa ordenado, como `TreeMap` en Java o `map` en C++, cuando necesites recorrer en orden o buscar por rangos. Si solo buscas claves exactas, una tabla hash suele ser más rápida.','Nadie espera que escribas un AVL en el trabajo. Sí que sepas por qué un índice de base de datos sigue siendo rápido con millones de filas.','El kernel de Linux emplea árboles rojo-negro en varias partes internas.'],
errores:[
['Girar una sola vez en un zigzag','El desequilibrio pasa al otro lado. Se necesita un giro doble.'],
['Perder el subárbol central al girar','Lo que estaba entre x e y cambia de padre. Si no lo recolocas, desaparece.'],
['Actualizar las alturas en mal orden','Tras girar, primero el nodo que baja y después el que sube.'],
['Mirar solo la raíz','La condición debe cumplirse en todos los nodos.']],
test:[
['Al insertar 1, 2 y 3 en un AVL, ¿qué clave acaba en la raíz?',['1','2','3'],1,'Se gira a la izquierda sobre el 1.'],
['¿Qué conserva una rotación?',['El recorrido en orden','La raíz','La altura de cada nodo'],0,'Cambian los padres, pero no el orden de las claves.'],
['¿Qué valores puede tener el factor de equilibrio en un AVL?',['Solo 0','Cualquiera positivo','−1, 0 y 1'],2,'La diferencia de alturas es como mucho uno.'],
['Llegan 3, 1, 2. ¿Qué se necesita?',['Ningún giro','Un giro simple','Un giro doble'],2,'Es un zigzag: izquierda y luego derecha.'],
['¿Qué árbol se usa habitualmente en los índices de bases de datos?',['Árbol B o alguna variante','Montículo binario','Árbol binario sin equilibrar'],0,'Con muchas claves por nodo se leen muy pocos bloques de disco.']],
fuentes:[['Árboles binarios equilibrados, AVL · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec7/'],['Árbol AVL · Wikipedia','https://es.wikipedia.org/wiki/%C3%81rbol_AVL']]
})

ampliar('11.09',{
minutos:55,
clave:'Un montículo tiene siempre a mano el elemento más pequeño. No ordena todo, solo lo justo para que el siguiente mínimo aparezca rápido. Es la forma habitual de construir una cola de prioridad.',
objetivos:['Pasar del árbol al array y del array al árbol.','Insertar subiendo y extraer bajando.','Construir un montículo en tiempo lineal.','Elegir los k mejores de una lista muy larga.'],
requiere:['11.01','11.07'],
abre:['12.05','12.07','07.05'],
desarrollo:[
{t:'Una cola en la que no todos esperan igual',p:[
'En urgencias pasa primero el caso más grave, no el que llegó antes. Eso es una **cola de prioridad**: se añade con una prioridad y siempre sale la mejor.',
'Con una lista sin ordenar, añadir es inmediato y buscar el mínimo cuesta O(n). Con una lista ordenada, al revés. Un **montículo** deja las dos operaciones en O(log n).']},
{t:'La regla',p:[
'Es un árbol binario **completo**: todos los niveles están llenos, salvo quizá el último, que se llena de izquierda a derecha. En un montículo mínimo, cada padre es **menor o igual** que sus hijos.',
'La consecuencia es que el mínimo está en la raíz. Entre hermanos no hay ningún orden. Por eso no sirve para buscar un valor cualquiera: habría que mirar por todas partes.']},
{t:'Un árbol sin flechas',p:[
'Como no tiene huecos, se guarda por niveles en un array y sobran los enlaces.',
{figura:faGrafo({titulo:'Montículo mínimo con raíz 2, hijos 5 y 3, y nietos 9, 7 y 8. Debajo de cada nodo aparece su índice en el array',nodos:{'2':[280,35],'5':[160,115],'3':[400,115],'9':[100,195],'7':[220,195],'8':[340,195]},aristas:[['2','5'],['2','3'],['5','9'],['5','7'],['3','8']],etiquetas:{'2':'0','5':'1','3':'2','9':'3','7':'4','8':'5'},alto:240}),pie:'El array es [2, 5, 3, 9, 7, 8]. Bajo cada nodo, su índice.'},
'Los hijos de i están en 2i + 1 y 2i + 2. Su padre está en (i − 1) // 2. Con esas tres cuentas se recorre el árbol entero.']},
{t:'Subir y bajar',p:[
{lista:['**Insertar:** se pone al final del array y **sube**, cambiándose con su padre mientras sea menor.','**Extraer el mínimo:** se saca la raíz, se lleva el último elemento a su lugar y **baja**, cambiándose con el **menor** de sus hijos mientras sea mayor que él.']},
'En los dos casos se recorre como mucho un camino de la raíz a una hoja. Con un millón de elementos son unos 20 intercambios.']},
{t:'Construirlo de golpe y ordenar con él',p:[
'Para convertir una lista en montículo se puede insertar uno a uno, en O(n log n). Es mejor empezar por el último padre y hacer bajar cada nodo hasta llegar a la raíz. Cuesta solo **O(n)**, porque la mitad de los nodos son hojas y no se mueven, y casi todos los demás bajan muy poco.',
'Si después extraes todos, salen ordenados. Es la ordenación por montículo: O(n log n) en cualquier caso y sin memoria extra apreciable.']}
],
formal:[
{n:'Propiedad de montículo mínimo',f:'v[(i − 1) // 2] ≤ v[i] para todo i ≥ 1',d:'En uno máximo, la desigualdad se invierte.'},
{n:'Altura',f:'⌊log₂ n⌋',d:'Siempre es la mínima posible porque el árbol es completo.'},
{n:'Construcción lineal',f:'Σ (nodos a altura h) · h ≤ n · Σ h / 2^{h+1} ≤ n',d:'Hay muchos nodos abajo que se mueven poco y pocos arriba que se mueven más.'},
{n:'Los k menores de n',f:'O(n log k) con un montículo de tamaño k',d:'Con k fijo, casi lineal y sin guardar los n elementos.'}],
ejemplo:{t:'Insertar 1 y después extraer el mínimo',p:['Se parte de [2, 5, 3, 9, 7, 8]. Los índices empiezan en 0.'],
traza:{cab:['Paso','Acción','Array'],filas:[['1','Añadir 1 al final, índice 6','2 5 3 9 7 8 1'],['2','Su padre es el índice 2 (vale 3). Cambio','2 5 1 9 7 8 3'],['3','Su padre es el índice 0 (vale 2). Cambio','1 5 2 9 7 8 3'],['4','Extraer: sale 1 y el último, 3, va a la raíz','3 5 2 9 7 8'],['5','Hijos 5 y 2. El menor es 2. Cambio','2 5 3 9 7 8'],['6','El 3 está en el índice 2, con hijo 8. Se queda','2 5 3 9 7 8']]},
fin:['En el paso 5 hay que elegir el **menor** de los hijos. Si subiera el 5, quedaría por encima del 2 y se rompería la regla.']},
codigo:[{t:'heapq y los mejores de una lista larga',p:['`heapq` trabaja sobre una lista normal. Para quedarse con los k mayores se mantiene un montículo mínimo de tamaño k: su raíz es el que menos merece seguir.'],
src:String.raw`import heapq

urgencias = []
for prioridad, orden, nombre in [(3, 1, "esguince"), (1, 2, "infarto"),
                                 (2, 3, "fractura"), (1, 4, "asma")]:
    heapq.heappush(urgencias, (prioridad, orden, nombre))
while urgencias:
    print(heapq.heappop(urgencias))

def k_mayores(datos, k):
    h = []
    for x in datos:
        if len(h) < k:
            heapq.heappush(h, x)
        elif x > h[0]:
            heapq.heappop(h)
            heapq.heappush(h, x)
    return sorted(h, reverse=True)

datos = [(i * 7919) % 10007 for i in range(1, 2001)]
print(k_mayores(datos, 5))
print(sorted(datos, reverse=True)[:5])

def construir(v):
    v = v[:]
    cambios = 0
    for inicio in range(len(v) // 2 - 1, -1, -1):
        i = inicio
        while 2 * i + 1 < len(v):
            h = 2 * i + 1
            if h + 1 < len(v) and v[h + 1] < v[h]:
                h += 1
            if v[i] <= v[h]:
                break
            v[i], v[h] = v[h], v[i]
            cambios += 1
            i = h
    return v, cambios

print(construir([9, 8, 7, 6, 5, 4, 3, 2, 1]))
print("Cambios con 2.000 datos:", construir(datos)[1])`,
observa:['El número de orden de la tupla desempata entre dos prioridades iguales y respeta la llegada.','El último dato es menor que 2.000, el número de elementos, como promete la construcción lineal.']}],
ejercicios:[
{p:'En un montículo guardado desde el índice 0, ¿cuál es el índice del padre del elemento 22?',r:10,pista:'(i − 1) // 2',sol:'21 // 2 = 10. Comprobación: los hijos de 10 son 21 y 22.',py:'print((22-1)//2)'},
{p:'Partiendo de [1, 4, 2, 7, 5, 3], extraes el mínimo. ¿Qué valor queda en la posición 2?',r:3,pista:'El 3 va a la raíz y después baja.',sol:'Queda [3, 4, 2, 7, 5]. El 3 se cambia con el 2 y resulta [2, 4, 3, 7, 5].',py:'import heapq\nh=[1,4,2,7,5,3];heapq.heappop(h)\nprint(h[2])'},
{p:'¿Cuántos nodos de un montículo de 1.000 elementos son hojas?',r:500,u:'hojas',pista:'Un nodo es hoja si 2i + 1 queda fuera del array.',sol:'2i + 1 ≥ 1.000 a partir de i = 500. Son los índices 500 a 999. Por eso la construcción empieza por la mitad.',py:'print(sum(2*i+1>=1000 for i in range(1000)))'}],
reto:{t:'Mezclar listas ordenadas',p:['Escribe `mezclar(listas)`. Recibe varias listas ordenadas y devuelve una sola lista ordenada con todos los elementos. Usa un montículo que guarde solo el primer elemento pendiente de cada lista. No concatenes y ordenes.'],
plantilla:String.raw`import heapq

def mezclar(listas):
    # En el montículo: (valor, número de lista, posición)
    pendientes = []
    resultado = []
    return resultado`,
solucion:String.raw`import heapq

def mezclar(listas):
    # En el montículo: (valor, número de lista, posición)
    pendientes = []
    for n, l in enumerate(listas):
        if l:
            heapq.heappush(pendientes, (l[0], n, 0))
    resultado = []
    while pendientes:
        valor, n, i = heapq.heappop(pendientes)
        resultado.append(valor)
        if i + 1 < len(listas[n]):
            heapq.heappush(pendientes, (listas[n][i + 1], n, i + 1))
    return resultado`,
casos:[['mezclar([[1, 4, 9], [2, 3], [5]])','[1, 2, 3, 4, 5, 9]'],['mezclar([[], [7], []])','[7]'],['mezclar([])','[]'],['mezclar([[1, 1], [1]])','[1, 1, 1]'],['mezclar([[10, 20], [5, 30], [15]])','[5, 10, 15, 20, 30]']],
comentario:'Con k listas y n elementos cuesta O(n log k). Así se ordenan archivos que no caben en memoria: se ordenan trozos y luego se mezclan.'},
practica:['Los planificadores de tareas y las simulaciones guardan los próximos avisos en un montículo ordenado por hora. Es lo que hacía el bucle de eventos de [[10.10]].','Durante años `heapq` solo ofreció montículos mínimos. Para obtener el máximo se guardaban los números cambiados de signo, un truco que verás en mucho código. Desde Python 3.14 hay también funciones para el caso máximo.','Si solo necesitas el mínimo una vez, usa `min`. Un montículo compensa cuando se mezclan inserciones y extracciones.'],
errores:[
['Creer que el array está ordenado','Solo se garantiza la relación entre padre e hijos. [1, 9, 2] es un montículo válido.'],
['Bajar cambiando con cualquier hijo','Debe ser el menor, o el otro quedará por debajo de uno mayor.'],
['Modificar la lista a mano','Cambiar un elemento o hacer append rompe la propiedad. Usa las funciones de `heapq`.'],
['Guardar tuplas con objetos que no se comparan','Si empatan la prioridad y el orden, Python intenta comparar lo siguiente. Un número de llegada único lo evita.']],
test:[
['En [2, 5, 3, 9, 7, 8], ¿qué hijos tiene el 5?',['3 y 9','9 y 7','7 y 8'],1,'Está en el índice 1 y sus hijos ocupan los índices 3 y 4.'],
['¿Dónde está el mínimo de un montículo mínimo?',['En la última posición','En cualquier hoja','En la raíz'],2,'Todo padre es menor o igual que sus hijos.'],
['Al insertar un elemento, ¿dónde se coloca primero?',['Al final del array','En la raíz, y después baja','En el centro'],0,'Así el árbol sigue completo. Después sube lo que haga falta.'],
['¿Cuánto cuesta convertir una lista de n elementos en montículo empezando por el último padre?',['O(n²)','O(n)','O(log n)'],1,'La mayoría de los nodos están abajo y apenas se mueven.'],
['Para quedarte con los 10 mayores de un millón, ¿qué montículo mantienes?',['Uno máximo con el millón entero','Uno de tamaño 100','Uno mínimo de tamaño 10'],2,'La raíz es el peor de los 10 y se compara con cada dato nuevo.']],
fuentes:[['Montículos binarios · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec8/'],['Módulo heapq · Python','https://docs.python.org/3/library/heapq.html']]
})

ampliar('11.10',{
minutos:50,
clave:'Antes de buscar una ruta hay que guardar el mapa. Un grafo se puede guardar como una tabla de parejas o como una lista de vecinos. La elección decide cuánta memoria ocupa y qué preguntas se responden deprisa.',
objetivos:['Pasar de un dibujo a una matriz y a listas de adyacencia.','Calcular la memoria y el coste de cada opción.','Representar grafos dirigidos y con pesos.','Elegir según las operaciones que harás.'],
requiere:['03.08','11.01','11.06'],
abre:['12.06','12.07','08.05'],
desarrollo:[
{t:'Los mismos datos, dos formas',p:[
'Un grafo tiene **vértices** y **aristas** que los unen. Puede ser un mapa de pueblos y carreteras, una red de amistades o páginas con enlaces. En el papel lo dibujas. En un programa hay que decidir cómo guardarlo.',
{figura:faGrafo({titulo:'Grafo no dirigido con cuatro vértices y aristas A-B, A-C, B-C y C-D',nodos:{A:[110,50],B:[110,150],C:[260,100],D:[420,100]},aristas:[['A','B'],['A','C'],['B','C'],['C','D']],alto:200}),pie:'Cuatro vértices y cuatro aristas. Lo usaremos en toda la ficha.'}]},
{t:'Matriz de adyacencia',p:[
'Es una tabla con una fila y una columna por vértice. En la casilla (i, j) hay un 1 si existe la arista y un 0 si no.',
{tabla:{cab:['','A','B','C','D'],filas:[['A','0','1','1','0'],['B','1','0','1','0'],['C','1','1','0','1'],['D','0','0','1','0']]}},
'Saber si dos vértices están unidos es mirar una casilla: O(1). En un grafo no dirigido la tabla es simétrica. El problema es el tamaño: V² casillas, haya aristas o no.']},
{t:'Listas de adyacencia',p:[
'Cada vértice guarda solo sus vecinos: A: B, C. B: A, C. C: A, B, D. D: C. En Python es un diccionario de listas.',
'La memoria es proporcional a lo que existe: V + 2E, porque cada arista sin dirección se anota en sus dos extremos. Recorrer los vecinos de un vértice cuesta exactamente lo que tiene de vecinos. Comprobar una arista obliga a buscar en una lista, salvo que uses conjuntos.']},
{t:'Disperso o denso',p:[
'Una red de carreteras tiene pocas aristas por cruce: unas 3 o 4, aunque haya un millón de cruces. Es un grafo **disperso**. La matriz tendría un billón de casillas, casi todas a cero. Las listas, unos pocos millones de entradas.',
'Un grafo **denso**, donde casi todos se unen con casi todos, aprovecha bien la matriz.',
{tabla:{cab:['Operación','Matriz','Listas'],filas:[['Memoria','V²','V + 2E'],['¿Hay arista entre u y v?','O(1)','O(grado de u)'],['Recorrer vecinos de u','O(V)','O(grado de u)'],['Recorrer todo el grafo','O(V²)','O(V + E)'],['Añadir un vértice','Rehacer la tabla','O(1)']]}},
'Los recorridos de [[12.06]] preguntan sobre todo por los vecinos. Por eso casi siempre se usan listas.']},
{t:'Dirección, pesos y grafos que no se guardan',p:[
'Si las aristas tienen sentido, cada una se anota una sola vez, en su origen. La matriz deja de ser simétrica. Si tienen **peso**, como kilómetros, se guarda el número: en la casilla o junto al vecino. Para «no hay arista» usa un valor especial, no el cero, que podría ser un peso válido.',
'A veces no hace falta guardarlo. En un laberinto, los vecinos de una casilla se calculan: arriba, abajo, izquierda y derecha. Es un grafo **implícito**. También se puede guardar solo una lista de parejas, que ocupa poco y sirve para algoritmos que recorren todas las aristas.']}
],
formal:[
{n:'Matriz',f:'M[i][j] = 1 si (i, j) ∈ E, y 0 si no',d:'Con pesos, M[i][j] es el peso o ∞.'},
{n:'Suma de grados',f:'Σ grado(v) = 2E',d:'En grafos no dirigidos sin lazos. Es el número total de entradas en las listas.'},
{n:'Máximo de aristas',f:'V(V − 1) / 2',d:'No dirigido y sin repetir. El doble si es dirigido.'},
{n:'Caminos de longitud k',f:'(M^{k})[i][j]',d:'La potencia de la matriz cuenta cuántos recorridos de k aristas van de i a j.'}],
ejemplo:{t:'¿Matriz o listas para una red de 10.000 pueblos?',p:['Hay 10.000 pueblos y 25.000 carreteras de doble sentido. Supón 1 byte por casilla de la matriz y 8 bytes por entrada en las listas.'],
traza:{cab:['','Matriz','Listas'],filas:[['Elementos guardados','10.000² = 100.000.000','2 × 25.000 = 50.000'],['Memoria aproximada','100 MB','0,4 MB más las cabeceras'],['Vecinos de un pueblo','10.000 casillas que mirar','5 entradas de media'],['Recorrido completo','100 millones de pasos','unos 60.000 pasos']]},
fin:['La matriz está llena en un 0,05 %. Las listas ganan en todo menos en comprobar una pareja concreta. Y si esa pregunta es frecuente, guardar los vecinos en conjuntos la responde en O(1) en promedio.']},
codigo:[{t:'De las parejas a las dos representaciones',p:['Se parte de una lista de aristas, que es como suelen llegar los datos. El final multiplica la matriz por sí misma.'],
src:String.raw`aristas = [("A", "B"), ("A", "C"), ("B", "C"), ("C", "D")]
vertices = sorted({v for a in aristas for v in a})
indice = {v: i for i, v in enumerate(vertices)}

n = len(vertices)
matriz = [[0] * n for _ in range(n)]
listas = {v: [] for v in vertices}
for a, b in aristas:
    matriz[indice[a]][indice[b]] = 1
    matriz[indice[b]][indice[a]] = 1
    listas[a].append(b)
    listas[b].append(a)

print("  ", *vertices)
for v, fila in zip(vertices, matriz):
    print(v, "", *fila)
print(listas)
print("grados:", {v: len(l) for v, l in listas.items()},
      "suma", sum(len(l) for l in listas.values()))

# Cuántos recorridos de dos tramos hay entre cada pareja
doble = [[sum(matriz[i][k] * matriz[k][j] for k in range(n))
          for j in range(n)] for i in range(n)]
print("de A a D en dos tramos:", doble[indice["A"]][indice["D"]])
print("de C a C en dos tramos:", doble[indice["C"]][indice["C"]])

# Un grafo implícito: los vecinos se calculan
def vecinos(f, c, filas, columnas):
    for df, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        if 0 <= f + df < filas and 0 <= c + dc < columnas:
            yield f + df, c + dc
print(list(vecinos(0, 0, 3, 3)), len(list(vecinos(1, 1, 3, 3))))`,
observa:['La suma de grados es 8, el doble de las cuatro aristas.','Los recorridos de C a C en dos tramos son 3, su grado: ir y volver por cada vecino.']}],
ejercicios:[
{p:'Un grafo no dirigido tiene 6 vértices con grados 3, 2, 2, 1, 4 y 2. ¿Cuántas aristas tiene?',r:7,u:'aristas',pista:'La suma de grados es el doble.',sol:'La suma es 14 y se divide entre 2. Si la suma saliera impar, los datos estarían mal.',py:'print(sum([3,2,2,1,4,2])//2)'},
{p:'¿Cuántas casillas a cero tiene la matriz de un grafo no dirigido de 50 vértices y 100 aristas, sin lazos?',r:2300,u:'casillas',pista:'Cada arista ocupa dos casillas.',sol:'50² = 2.500 casillas, de las que 200 valen 1. Quedan 2.300.',py:'print(50**2-200)'},
{p:'En una cuadrícula de 4 × 5 casillas, unidas en horizontal y vertical, ¿cuántas aristas hay?',r:31,u:'aristas',pista:'Cuenta las horizontales de cada fila y las verticales de cada columna.',sol:'4 filas × 4 horizontales = 16 y 5 columnas × 3 verticales = 15. Total 31.',py:'print(4*4+5*3)'}],
reto:{t:'Dar la vuelta a todas las flechas',p:['Un grafo dirigido se guarda como diccionario de vértice a lista de destinos. Todos los vértices aparecen como clave. Escribe `invertir(g)`, que devuelve el grafo con las aristas en sentido contrario. Todos los vértices deben seguir apareciendo. Las listas van ordenadas.','Si g dice a qué páginas enlaza cada una, el resultado dice quién enlaza a cada página.'],
plantilla:String.raw`def invertir(g):
    r = {}
    return r`,
solucion:String.raw`def invertir(g):
    r = {v: [] for v in g}
    for origen in g:
        for destino in g[origen]:
            r[destino].append(origen)
    return {v: sorted(l) for v, l in r.items()}`,
casos:[['invertir({"A": ["B", "C"], "B": ["C"], "C": []})','{"A": [], "B": ["A"], "C": ["A", "B"]}'],['invertir({"X": []})','{"X": []}'],['invertir({"A": ["B"], "B": ["A"]})','{"A": ["B"], "B": ["A"]}'],['invertir({})','{}'],['invertir(invertir({"A": ["B", "C"], "B": ["C"], "C": []}))','{"A": ["B", "C"], "B": ["C"], "C": []}']],
comentario:'Cuesta O(V + E): cada arista se visita una vez. Con una matriz sería cambiar filas por columnas, es decir, trasponerla.'},
practica:['Los mapas de navegación guardan listas con cruces y tramos, junto con longitud, velocidad y sentido permitido.','En una base de datos relacional, un grafo es una tabla con dos columnas, origen y destino. Un índice por origen hace de lista de adyacencia.','Los cálculos de redes neuronales con grafos y muchos análisis científicos usan matrices dispersas, que guardan solo los valores distintos de cero.'],
errores:[
['Anotar la arista en un solo extremo','En un grafo no dirigido hay que añadirla en los dos, o habrá caminos que solo existen en un sentido.'],
['Usar cero como «no hay arista» con pesos','Un tramo gratis pesa cero. Usa infinito o `None`.'],
['Olvidar los vértices sin aristas','Si creas el diccionario solo a partir de las parejas, los aislados no aparecen.'],
['Elegir matriz por costumbre','Con 100.000 vértices serían diez mil millones de casillas.']],
test:[
['Un grafo no dirigido tiene las aristas A-B y B-C. ¿Cuántas entradas de vecino hay en total?',['4','2','9'],0,'Cada arista aparece en las listas de sus dos extremos.'],
['¿Qué se consulta más rápido en una matriz?',['Todos los vecinos de un vértice','El número de aristas','Si existe una arista concreta'],2,'Es mirar una casilla.'],
['Una red de un millón de cruces con 4 tramos cada uno, ¿cómo se guarda?',['Con una matriz de adyacencia','Con listas de adyacencia','Con una matriz de bits'],1,'Es muy dispersa. La matriz tendría un billón de casillas.'],
['¿Cuándo es simétrica la matriz de adyacencia?',['Siempre','Cuando el grafo es dirigido','Cuando el grafo no es dirigido'],2,'La arista entre i y j aparece en (i, j) y en (j, i).'],
['¿Qué es un grafo implícito?',['Uno cuyos vecinos se calculan cuando se necesitan','Uno cuyas aristas no tienen peso ni dirección','Uno que se guarda en un archivo aparte'],0,'Un tablero o un laberinto son ejemplos.']],
fuentes:[['Grafos no dirigidos · Sedgewick y Wayne','https://algs4.cs.princeton.edu/41graph/'],['Recorrido en anchura · MIT 6.006','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec9/']]
})
