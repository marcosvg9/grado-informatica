// Bloque 25 · Algoritmos avanzados y optimización
nuevoBloque('25','Algoritmos avanzados y optimización','VI. Ampliación y ejercicio profesional',['Análisis amortizado','Conjuntos disjuntos y árbol de expansión mínima','Búsqueda de patrones en texto','Tries y arrays de sufijos','Flujo máximo y corte mínimo','Emparejamientos en grafos bipartitos','Algoritmos aleatorizados','Aproximación y búsqueda local','Programación lineal','Programación entera y ramificación y poda'])

ampliar('25.01',{
minutos:60,
clave:'Algunas operaciones son baratas casi siempre y muy caras de vez en cuando. El análisis amortizado suma el coste de toda la secuencia y lo reparte. No usa probabilidades: la cuenta vale también para la peor secuencia posible.',
objetivos:['Calcular un coste amortizado sumando la secuencia completa.','Justificar una cota con el método contable y con el del potencial.','Elegir una política de crecimiento y de reducción para un array.','Reconocer cuándo el coste amortizado no basta.'],
requiere:['12.01','12.02','11.01'],
abre:['25.02','25.03'],
desarrollo:[
{t:'El peor caso aislado engaña',p:[
'En [[12.01]] viste que añadir al final de una lista cuesta casi siempre una escritura, y que a veces obliga a copiarla entera. Si multiplicas ese peor caso por n operaciones obtienes una cota de n^{2}. Es cierta y no sirve de mucho, porque el programa real tarda un tiempo proporcional a n.',
'El fallo está en suponer que todas las operaciones pueden ser caras. Para que una inserción copie mil elementos, antes han tenido que entrar mil elementos baratos. El **análisis amortizado** aprovecha esa relación: acota el total de cualquier secuencia de n operaciones y lo divide entre n.']},
{t:'Tres maneras de hacer la cuenta',p:[
{lista:['**Método agregado.** Sumas directamente el coste de toda la secuencia.','**Método contable.** Cobras una cuota fija por operación. Lo que sobra en las baratas queda como crédito para pagar las caras. El saldo no puede ser negativo en ningún momento.','**Método del potencial.** Defines una función Φ que mide lo cargada que está la estructura. El coste amortizado es el real más lo que cambia Φ.']},
'Los tres dan la misma clase de garantía. El agregado es el más directo cuando hay un solo tipo de operación. Los otros dos ayudan cuando se mezclan inserciones, borrados y consultas, porque asignan un coste a cada tipo.']},
{t:'La política de crecimiento decide',p:[
'Si la capacidad de un array se duplica, las copias son 1 + 2 + 4 + …, menos de 2n en total. Si aumenta en 10 posiciones cada vez, hay n/10 ampliaciones y copian 10, 20, 30 y así sucesivamente. La suma ronda n^{2}/20.',
'Cualquier factor mayor que 1 mantiene el coste constante por inserción. Un factor de 1,5 desperdicia menos memoria y copia más veces. Uno de 3 copia menos y puede dejar dos tercios del espacio vacíos.',
'Al reducir hay una trampa. Si el array se encoge en cuanto baja de la mitad, alternar una inserción y un borrado justo en la frontera provoca una copia en cada paso. Por eso se suele esperar a que quede ocupado solo un cuarto y entonces reducir a la mitad.']},
{t:'Lo que no garantiza',p:[
'Un coste amortizado constante admite operaciones sueltas que cuestan n. En un cálculo por lotes da igual, porque importa el total. En un videojuego que dispone de 16 milisegundos por fotograma, una pausa para copiar un millón de elementos se nota.',
'Hay dos remedios habituales. Uno es reservar la capacidad al principio si sabes cuántos datos llegarán. El otro es repartir la copia: se mantienen los dos arrays durante un tiempo y cada operación mueve unos pocos elementos.',
{nota:'No confundas esta garantía con el caso medio. El caso medio supone que unas entradas son más probables que otras. El coste amortizado no supone nada sobre los datos.'}]}
],
formal:[
{n:'Coste amortizado',f:'(coste total de n operaciones) / n',d:'El total se toma en la peor secuencia de n operaciones.'},
{n:'Condición del método contable',f:'cuotas cobradas ≥ costes pagados, en todo momento',d:'Si el saldo llega a ser negativo, la cuota elegida es demasiado baja.'},
{n:'Método del potencial',f:'ĉ_{i} = c_{i} + Φ_{i} − Φ_{i−1}',d:'c es el coste real y ĉ el amortizado. Se pide que Φ empiece en 0 y no sea nunca negativa.'},
{n:'Potencial de un array que se duplica',f:'Φ = 2 · longitud − capacidad',d:'Vale 0 justo después de ampliar y crece hasta pagar la copia siguiente.'}],
ejemplo:{t:'Un contador binario',p:[
'Un contador de bits suma uno en cada paso y pagas una unidad por cada bit que cambia. Pasar de 0111 a 1000 cambia los cuatro. Con k bits, el peor incremento cuesta k.',
{pasos:[
['Suma por columnas','El bit de la derecha cambia en todos los pasos. El siguiente, uno de cada dos. El tercero, uno de cada cuatro.'],
['Acota el total','En n incrementos hay n + n/2 + n/4 + … cambios. Esa suma no llega a 2n.'],
['Comprueba el contador','Avanza la tabla y mira cómo un paso caro llega siempre después de varios baratos.']]}],
traza:{cab:['Incremento','Resultado','Bits cambiados','Total','Total dividido entre pasos'],filas:[['1','0001','1','1','1'],['2','0010','2','3','1,5'],['3','0011','1','4','1,33'],['4','0100','3','7','1,75'],['5','0101','1','8','1,6'],['6','0110','2','10','1,67'],['7','0111','1','11','1,57'],['8','1000','4','15','1,88']]},
fin:['Con el método contable, cobra 2 por incremento. Cada paso pone un único bit a 1: gasta una unidad y deja la otra guardada sobre él. Cuando ese bit vuelva a 0, el cambio ya estará pagado. El saldo es el número de unos, que nunca es negativo.']},
codigo:[{t:'Duplicar o sumar una cantidad fija',p:['El programa cuenta solo los elementos copiados en las ampliaciones. Antes de ejecutarlo, piensa qué columna se multiplicará por cuatro cuando n se duplique.'],
src:String.raw`def copias(n, crecer):
    capacidad, total = 1, 0
    for longitud in range(n):
        if longitud == capacidad:
            total += longitud
            capacidad = crecer(capacidad)
    return total

print("   n  duplicar  sumar 10")
for n in [500, 1000, 2000, 4000]:
    a = copias(n, lambda c: 2 * c)
    b = copias(n, lambda c: c + 10)
    print(f"{n:>4} {a:>9} {b:>9}")`,
observa:['Prueba con `lambda c: c + 100`. Las copias bajan diez veces, pero al duplicar n se siguen multiplicando por cuatro. Cambiar la constante no cambia el crecimiento.']}],
ejercicios:[
{p:'Un contador binario empieza en 0 y se incrementa 16 veces. ¿Cuántos bits han cambiado en total?',r:31,u:'cambios',pista:'El primer bit cambia 16 veces, el segundo 8, el tercero 4.',sol:'16 + 8 + 4 + 2 + 1 = 31, por debajo de 2 × 16.',py:'print(sum(bin(i^(i+1)).count("1") for i in range(16)))'},
{p:'Un array empieza con capacidad 1 y la triplica al llenarse. ¿Cuántos elementos ha copiado después de 30 inserciones?',r:40,u:'copias',pista:'Las capacidades son 1, 3, 9, 27 y 81.',sol:'Se amplía con 1, 3, 9 y 27 elementos. La suma es 40, menos de 1,5 veces 30.',py:'cap=1;c=0\nfor n in range(30):\n    if n==cap:\n        c+=n;cap*=3\nprint(c)'},
{p:'Un array empieza con capacidad 10 y añade 10 huecos al llenarse. ¿Cuántos elementos ha copiado después de 100 inserciones?',r:450,u:'copias',pista:'Se llena al llegar a 10, 20, 30… La última ampliación ocurre al insertar el elemento 91.',sol:'10 + 20 + … + 90 = 10 × 45 = 450. Con 200 inserciones serían 1.900, más del cuádruple.',py:'print(sum(range(10,100,10)))'}],
reto:{t:'Una cola con dos pilas',p:['Completa `simular(ops)`. Los números se añaden a la cola y cada `"x"` extrae el más antiguo. Usa dos listas y solo `append` y `pop()` al final.','Cuando la pila de salida esté vacía, vuelca en ella toda la de entrada. Devuelve la lista de valores extraídos. Si la cola está vacía, el valor es `None`.'],
plantilla:String.raw`def simular(ops):
    entrada, salida, extraidos = [], [], []
    for op in ops:
        pass  # añade a entrada o extrae de salida
    return extraidos`,
solucion:String.raw`def simular(ops):
    entrada, salida, extraidos = [], [], []
    for op in ops:
        if op != "x":
            entrada.append(op)
            continue
        if not salida:
            while entrada:
                salida.append(entrada.pop())
        extraidos.append(salida.pop() if salida else None)
    return extraidos`,
casos:[['simular([1, 2, "x", 3, "x", "x"])','[1, 2, 3]'],['simular(["x"])','[None]'],['simular([5, "x", "x", 6, "x"])','[5, None, 6]'],['simular([1, 2, 3])','[]'],['simular([4, 5, "x", 6, 7, "x", "x", "x"])','[4, 5, 6, 7]']],
comentario:'Una extracción puede volcar n elementos. Aun así, cada elemento entra y sale como mucho una vez de cada pila, cuatro movimientos en total. El coste amortizado es constante.'},
practica:['Los arrays dinámicos, las tablas hash y los búferes de texto dependen de este argumento. Cuando una biblioteca promete inserción en tiempo constante, casi siempre quiere decir amortizado. La documentación suele aclararlo.','Si sabes el tamaño final, dilo. Reservar de una vez evita las copias y los picos de memoria, porque durante una ampliación conviven el bloque viejo y el nuevo.','En un servicio web, vigila los percentiles altos además de la media. Una tabla hash que se redimensiona o un índice que se compacta apenas mueven la media y sí aparecen en el 1 % de peticiones más lentas.'],
errores:[
['Llamarlo caso medio','El caso medio depende de la distribución de las entradas. El coste amortizado se cumple con cualquier secuencia.'],
['Dividir por operaciones que no se han hecho','El crédito tiene que existir antes de gastarlo. No puedes pagar una copia con las inserciones baratas que quizá lleguen después.'],
['Encoger en el mismo umbral en el que se amplía','Una secuencia que alterne alrededor del límite copiará todo en cada paso. Deja margen entre los dos umbrales.'],
['Prometer una latencia máxima','Una operación concreta puede costar n. Para limitar la espera de cada llamada hay que estudiar el peor caso individual.']],
test:[
['Un array crece en 100 posiciones cada vez que se llena. ¿Cómo crece el total de copias?',['Proporcional a n^{2}','Proporcional a n','Proporcional a n log n'],0,'Hay n/100 ampliaciones y cada una copia todo lo anterior. El 100 reduce el total, pero no cambia la forma de crecer.'],
['¿Qué asegura un coste amortizado constante?',['Que cada operación cuesta un tiempo constante, sin excepción','Que n operaciones cuestan un tiempo proporcional a n','Que el coste medio es constante si los datos llegan al azar'],1,'Es una cota sobre el total de cualquier secuencia.'],
['En el método contable, el saldo sale negativo tras varias operaciones. ¿Qué significa?',['La cuota es demasiado baja','El algoritmo es incorrecto','Hay que esperar a que se recupere'],0,'Las operaciones baratas no han cubierto las caras. Hay que cobrar más por operación.'],
['¿Cuándo conviene reducir a la mitad un array que duplica su capacidad?',['Al quedar por debajo de la mitad','Al quedar ocupado un cuarto','Después de cada borrado'],1,'Ese margen obliga a hacer muchas operaciones entre un cambio de tamaño y el siguiente.'],
['Un contador que solo suma tiene coste amortizado constante. ¿Qué pasa si también resta?',['Sigue constante, porque restar es simétrico','Puede costar k por operación al alternar 0111 y 1000','Pasa a costar k solo la primera vez'],1,'Alternar en esa frontera cambia todos los bits en cada paso y no deja operaciones baratas que acumulen crédito.']],
fuentes:[['MIT 6.046J · Lección 11, Amortized analysis (inglés)','https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2012/resources/mit6_046js12_lec11/'],['Sedgewick y Wayne · Algorithms, sitio del libro (inglés)','https://algs4.cs.princeton.edu/home/']]
})

ampliar('25.02',{
minutos:70,
clave:'Para conectar todos los puntos de una red con el menor coste total basta elegir los enlaces más baratos que no cierren un ciclo. La parte delicada es saber al instante si dos puntos ya están conectados.',
objetivos:['Construir un árbol de expansión mínima con Kruskal.','Explicar por qué elegir la arista más barata es correcto en este problema.','Programar conjuntos disjuntos con unión por tamaño y compresión de caminos.','Distinguir un árbol mínimo de un árbol de caminos mínimos.'],
requiere:['03.09','11.10','12.08'],
abre:['25.05','25.08'],
desarrollo:[
{t:'Conectar gastando lo mínimo',p:[
'Tienes que unir varios edificios con fibra y conoces el precio de cada tramo posible. Todos deben quedar conectados, aunque sea pasando por otros. ¿Qué tramos compras?',
'En la mejor solución no hay ciclos. Si los hubiera, podrías quitar un tramo del ciclo y todo seguiría conectado. Lo que queda es un árbol que toca los n edificios con n − 1 tramos: un **árbol de expansión**. El más barato de todos es el **árbol de expansión mínima**.']},
{t:'Dos algoritmos voraces',p:[
'**Kruskal** ordena los tramos por precio y los recorre. Compra cada uno si une dos grupos que aún estaban separados y descarta los demás.',
'**Prim** empieza en un edificio y compra siempre el tramo más barato que sale del grupo ya conectado hacia uno nuevo. Se parece a Dijkstra ([[12.07]]), pero compara el precio del tramo y no la distancia acumulada.',
'En [[12.08]] viste que un algoritmo voraz puede fallar. Aquí hay una razón para confiar, la **propiedad del corte**. Reparte los edificios en dos grupos cualesquiera. El tramo más barato entre ambos forma parte de algún árbol mínimo. Si un árbol usara otro tramo para cruzar, podrías cambiarlo por ese y el precio no subiría.']},
{t:'Saber si ya están conectados',p:[
'Kruskal pregunta en cada paso si dos vértices pertenecen al mismo grupo. Recorrer el grafo cada vez sería lento. Los **conjuntos disjuntos**, también llamados union-find, lo resuelven con un truco: cada grupo es un árbol de punteros y su raíz hace de representante.',
{lista:['`buscar(x)` sube de padre en padre hasta la raíz.','`unir(a, b)` busca las dos raíces y cuelga una de la otra.','Dos vértices están en el mismo grupo si `buscar` devuelve lo mismo.']},
'Sin cuidado, esos árboles pueden acabar siendo cadenas largas. La **unión por tamaño** cuelga siempre el grupo pequeño del grande. La **compresión de caminos** acerca a la raíz los vértices por los que se pasa.']},
{t:'Casi tiempo constante',p:[
'Con las dos mejoras, cada operación cuesta de forma amortizada α(n), la inversa de la función de Ackermann. Crece tan despacio que no pasa de 4 con ningún tamaño que quepa en un ordenador. En Kruskal, lo que más tarda es ordenar las aristas.',
'La estructura admite uniones y consultas. No permite separar un grupo en dos de forma general, así que no sirve para redes donde los enlaces también desaparecen.']},
{t:'No es el camino más corto',p:[
'El árbol minimiza la suma de lo que compras. El trayecto entre dos edificios concretos puede ser largo. Si te importa la distancia desde la central hasta cada edificio, necesitas un árbol de caminos mínimos, que calcula Dijkstra y suele costar más en total.']}
],
formal:[
{n:'Árbol de expansión',f:'n vértices, n − 1 aristas, sin ciclos',d:'Si el grafo tiene varias componentes sale un bosque, con un árbol en cada una.'},
{n:'Propiedad del corte',f:'la arista de menor peso que cruza un corte es segura',d:'Segura quiere decir que pertenece a algún árbol mínimo.'},
{n:'Coste de Kruskal',f:'O(E log E)',d:'E es el número de aristas. Domina la ordenación.'},
{n:'Coste de Prim con montículo binario',f:'O(E log V)',d:'V es el número de vértices. Encaja bien con listas de adyacencia.'},
{n:'Conjuntos disjuntos',f:'O(α(n)) amortizado por operación',d:'Necesita unión por tamaño, o por altura, y compresión de caminos.'}],
ejemplo:{t:'Cinco edificios',p:[
'El grafo muestra el precio de cada tramo en miles de euros. Kruskal los mira en este orden: BC, AC, DE, AB, BD, CD, CE.',
{figura:faGrafo({nodos:{A:[60,110],B:[200,40],C:[200,180],D:[380,40],E:[490,150]},aristas:[['A','B',4],['A','C',2],['B','C',1],['B','D',5],['C','D',8],['C','E',10],['D','E',2]],ruta:['A','C','B','D','E'],alto:230,titulo:'Grafo de cinco edificios con el árbol de expansión mínima resaltado'}),pie:'En oscuro, los tramos elegidos: AC, BC, BD y DE.'}],
traza:{cab:['Tramo','Precio','Decisión','Grupos después'],filas:[['BC','1','Se compra','{B, C} {A} {D} {E}'],['AC','2','Se compra','{A, B, C} {D} {E}'],['DE','2','Se compra','{A, B, C} {D, E}'],['AB','4','Se descarta: A y B ya están unidos','{A, B, C} {D, E}'],['BD','5','Se compra','{A, B, C, D, E}']]},
fin:['Con cuatro tramos y cinco edificios ya se puede parar. El total es 1 + 2 + 2 + 5 = 10.','Si CD costara 5,5, el camino más corto de C a D sería ese tramo directo. El árbol seguiría eligiendo BD, y para ir de C a D recorrería 1 + 5 = 6.']},
codigo:[{t:'Kruskal con conjuntos disjuntos',p:['`buscar` incluye una compresión sencilla: cada vértice por el que pasa salta al abuelo.'],
src:String.raw`aristas = [("A","B",4), ("A","C",2), ("B","C",1), ("B","D",5),
           ("C","D",8), ("C","E",10), ("D","E",2)]
padre = {v: v for v in "ABCDE"}
tam = {v: 1 for v in "ABCDE"}

def buscar(x):
    while padre[x] != x:
        padre[x] = padre[padre[x]]
        x = padre[x]
    return x

def unir(a, b):
    a, b = buscar(a), buscar(b)
    if a == b:
        return False
    if tam[a] < tam[b]:
        a, b = b, a
    padre[b] = a
    tam[a] += tam[b]
    return True

total = 0
for a, b, peso in sorted(aristas, key=lambda t: t[2]):
    if unir(a, b):
        total += peso
        print("Compro", a + b, "por", peso)
    else:
        print("Descarto", a + b)
print("Total:", total)`,
observa:['Baja el precio de CD a 3. El árbol cambia BD por CD y el total pasa a 8.']}],
ejercicios:[
{p:'Un grafo tiene 12 vértices repartidos en 3 componentes sin conexión entre sí. ¿Cuántas aristas acepta Kruskal?',r:9,u:'aristas',pista:'Una componente con k vértices aporta k − 1 aristas.',sol:'Cada componente resta uno: 12 − 3 = 9.',py:'print(12-3)'},
{p:'Las aristas son AB 3, BC 4, CD 6, DA 5 y AC 1. ¿Cuánto pesa el árbol de expansión mínima?',r:9,u:'',pista:'Empieza por AC y AB. ¿Qué pasa con BC?',sol:'Se aceptan AC (1) y AB (3). BC cierra un ciclo. DA (5) conecta D. El total es 1 + 3 + 5 = 9.',py:String.raw`p={v:v for v in "ABCD"}
def f(x):
    while p[x]!=x: x=p[x]
    return x
t=0
for w,a,b in sorted([(3,"A","B"),(4,"B","C"),(6,"C","D"),(5,"D","A"),(1,"A","C")]):
    if f(a)!=f(b):
        p[f(a)]=f(b);t+=w
print(t)`},
{p:'Sumas 7 al peso de todas las aristas de un grafo conexo con 5 vértices. El árbol mínimo pesaba 10. ¿Cuánto pesa ahora?',r:38,u:'',pista:'Todos los árboles de expansión tienen el mismo número de aristas.',sol:['Todos tienen 4 aristas y suben 28, así que el mejor sigue siendo el mismo. Pesa 10 + 28 = 38.','Con caminos mínimos no podrías decir lo mismo, porque los caminos tienen distinta longitud.'],py:'print(10+4*7)'}],
reto:{t:'Cuántas redes separadas hay',p:['Completa `componentes(n, enlaces)`. Los equipos van de 0 a n − 1 y cada enlace es una pareja. Devuelve cuántos grupos sin conexión entre sí quedan.','Empieza con n grupos y resta uno cada vez que un enlace una dos distintos.'],
plantilla:String.raw`def componentes(n, enlaces):
    padre = list(range(n))
    grupos = n
    # Une los extremos de cada enlace
    return None`,
solucion:String.raw`def componentes(n, enlaces):
    padre = list(range(n))
    grupos = n
    def buscar(x):
        while padre[x] != x:
            padre[x] = padre[padre[x]]
            x = padre[x]
        return x
    for a, b in enlaces:
        ra, rb = buscar(a), buscar(b)
        if ra != rb:
            padre[ra] = rb
            grupos -= 1
    return grupos`,
casos:[['componentes(5, [])','5'],['componentes(4, [(0, 1), (2, 3)])','2'],['componentes(4, [(0, 1), (1, 2), (2, 0)])','2'],['componentes(3, [(0, 1), (1, 2)])','1'],['componentes(1, [(0, 0)])','1']],
comentario:'Un enlace repetido o que cierra un ciclo no cambia el número de grupos, porque sus extremos ya comparten raíz.'},
practica:['El árbol mínimo aparece en el diseño de redes eléctricas, de fibra y de tuberías. En los casos reales se añaden enlaces de reserva, porque un árbol se parte en dos con una sola avería.','También sirve para agrupar datos. Si detienes Kruskal cuando quedan tres grupos, obtienes el agrupamiento de enlace simple, que une primero los puntos más cercanos.','Los conjuntos disjuntos se usan por su cuenta para etiquetar regiones de una imagen, fusionar cuentas duplicadas o comprobar si un laberinto generado al azar tiene salida.'],
errores:[
['Usar el árbol para calcular rutas','El árbol minimiza la suma de todos los tramos. Para ir de un punto a otro por el camino más corto necesitas Dijkstra.'],
['Comparar padres en lugar de raíces','Dos vértices del mismo grupo pueden tener padres distintos. Compara siempre `buscar(a)` con `buscar(b)`.'],
['Colgar un vértice en vez de su raíz','Escribir `padre[a] = b` sin buscar antes las raíces separa a `a` del resto de su grupo.'],
['Aplicarlo a grafos dirigidos','Si los enlaces tienen sentido, el problema es otro, la arborescencia mínima, y necesita un algoritmo distinto.']],
test:[
['Kruskal encuentra una arista cuyos extremos tienen la misma raíz. ¿Qué hace?',['La descarta','La acepta por ser la más barata pendiente','La cambia por otra ya elegida'],0,'Ya existe un camino entre los dos extremos. Añadirla cerraría un ciclo.'],
['¿Qué hace la compresión de caminos?',['Quita las aristas que sobran','Acerca a la raíz los vértices visitados','Cuelga el árbol bajo del alto'],1,'Modifica los punteros auxiliares para que las búsquedas siguientes sean más cortas.'],
['¿En qué se diferencia Prim de Dijkstra?',['Prim compara el peso de la arista y Dijkstra la distancia acumulada','Prim compara la distancia acumulada y Dijkstra el peso de la arista','Prim admite pesos negativos y Dijkstra los exige iguales'],0,'La estructura es parecida, pero optimizan cosas distintas.'],
['Todos los pesos son diferentes. ¿Cuántos árboles mínimos hay en un grafo conexo?',['Exactamente uno','Puede haber varios','Tantos como vértices'],0,'Si hubiera dos, cambiar una arista de uno por otra más barata del otro lo mejoraría. Con empates sí puede haber varios.'],
['¿Qué parte de Kruskal domina el tiempo?',['Ordenar las aristas','Unir los conjuntos','Buscar las raíces'],0,'Las operaciones de conjuntos disjuntos son casi constantes. Ordenar cuesta E log E.']],
fuentes:[['Sedgewick y Wayne · Minimum Spanning Trees (inglés)','https://algs4.cs.princeton.edu/43mst/'],['Sedgewick y Wayne · Case Study: Union-Find (inglés)','https://algs4.cs.princeton.edu/15uf/'],['CP-Algorithms · Disjoint Set Union (inglés)','https://cp-algorithms.com/data_structures/disjoint_set_union.html']]
})

ampliar('25.03',{
minutos:70,
clave:'Buscar una palabra probando cada posición repite comparaciones que ya se habían hecho. KMP aprovecha lo leído para no retroceder nunca en el texto. Rabin-Karp convierte cada fragmento en un número y compara números.',
objetivos:['Calcular a mano la tabla de fallos de un patrón corto.','Seguir una búsqueda con KMP y explicar por qué es lineal.','Actualizar una huella móvil en tiempo constante.','Elegir entre búsqueda directa, KMP y Rabin-Karp.'],
requiere:['11.06','12.02','13.02'],
abre:['25.04'],
desarrollo:[
{t:'La búsqueda directa y su punto débil',p:[
'Para encontrar un patrón de m letras en un texto de n puedes colocarlo en cada posición y comparar letra a letra. Con textos corrientes funciona bien, porque casi todos los intentos fallan en la primera o la segunda letra.',
'El problema llega con las repeticiones. Si buscas `aaab` en un texto lleno de letras a, cada intento recorre casi todo el patrón antes de fallar. En el peor caso se hacen cerca de n · m comparaciones.']},
{t:'KMP: no volver a leer',p:[
'Supón que has emparejado `ababa` y falla la letra siguiente. No hace falta volver atrás en el texto, porque ya sabes qué ponía: `ababa`. Lo único que importa es si el final de ese trozo puede ser el comienzo de otra aparición.',
'Un trozo que es a la vez principio y final se llama **borde**. El borde más largo de `ababa`, sin contar la palabra entera, es `aba`. Knuth-Morris-Pratt desplaza el patrón hasta alinear ese borde y continúa con tres letras ya comprobadas.',
'Los bordes se calculan una vez, antes de buscar, en la **tabla de fallos**. Es una versión compacta del autómata que reconoce el patrón, como los de [[13.02]].']},
{t:'Rabin-Karp: comparar números',p:[
'Otra idea es tratar cada ventana de m letras como un número escrito en cierta base y quedarse con su resto al dividir por un módulo. Ese resto es la **huella**. Si la del patrón y la de la ventana son distintas, los textos también lo son.',
'Al avanzar una posición no hay que recalcularla. Restas la letra que sale, multiplicas por la base y sumas la que entra. Cuando las huellas coinciden se comparan las letras, porque dos textos diferentes pueden compartir huella.']},
{t:'Cuál elegir',p:[
{tabla:{cab:['Método','Coste','Cuándo encaja'],filas:[['Directo','n · m en el peor caso','Patrones cortos y textos variados'],['KMP','n + m garantizado','Datos que llegan en flujo, sin poder retroceder'],['Rabin-Karp','n + m esperado','Muchos patrones de la misma longitud'],['Boyer-Moore','A menudo menos de n','Buscadores de texto con patrones largos']]}},
'Boyer-Moore compara el patrón de derecha a izquierda. Si encuentra una letra que no está en él, salta varias posiciones de golpe. Para buscar muchas palabras de longitudes distintas se usa Aho-Corasick, que extiende KMP a un árbol de palabras.']}
],
formal:[
{n:'Tabla de fallos',f:'f(i) = longitud del borde más largo de los i primeros caracteres',d:'Se construye en un tiempo proporcional a m.'},
{n:'Coste de KMP',f:'O(n + m)',d:'El contador de letras emparejadas sube como mucho uno por letra leída. No puede bajar más veces de las que sube.'},
{n:'Huella de una ventana',f:'h = (s_{0}·B^{m−1} + s_{1}·B^{m−2} + … + s_{m−1}) mod M',d:'B es la base y M el módulo.'},
{n:'Huella móvil',f:'h′ = ((h − sale · B^{m−1}) · B + entra) mod M',d:'Tres operaciones por posición, sea cual sea m.'}],
ejemplo:{t:'Buscar ababaca paso a paso',p:[
'El texto es `abababacaba` y el patrón `ababaca`. Su tabla de fallos es 0, 0, 1, 2, 3, 0, 1.',
{pasos:[
['Empareja hasta fallar','Coinciden las cinco primeras letras. La sexta del patrón es c y en el texto hay una b.'],
['Consulta la tabla','Con cinco letras emparejadas, el borde mide 3. Conservas `aba` y comparas la misma b con la cuarta letra del patrón. Coincide.'],
['Sigue leyendo','Las tres letras siguientes también coinciden y se completa el patrón.']]}],
traza:{cab:['Posición','Letra','Emparejadas antes','Qué ocurre','Emparejadas después'],filas:[['0 a 4','a b a b a','0','Coinciden todas','5'],['5','b','5','Falla con c, baja a 3 y coincide','4'],['6','a','4','Coincide','5'],['7','c','5','Coincide','6'],['8','a','6','Coincide y completa','7']]},
fin:['La aparición termina en la posición 8 y empieza en 8 − 7 + 1 = 2, contando desde cero. Cada letra del texto se ha leído una sola vez.']},
codigo:[{t:'KMP completo',p:['La misma lógica construye la tabla y recorre el texto. En la primera función, el patrón se busca dentro de sí mismo.'],
src:String.raw`def fallos(p):
    f, k = [0] * len(p), 0
    for i in range(1, len(p)):
        while k > 0 and p[i] != p[k]:
            k = f[k - 1]
        if p[i] == p[k]:
            k += 1
        f[i] = k
    return f

def buscar(texto, p):
    f, k, posiciones = fallos(p), 0, []
    for i, letra in enumerate(texto):
        while k > 0 and letra != p[k]:
            k = f[k - 1]
        if letra == p[k]:
            k += 1
        if k == len(p):
            posiciones.append(i - k + 1)
            k = f[k - 1]
    return posiciones

print("Tabla:", fallos("ababaca"))
print("Posiciones:", buscar("abababacaba", "ababaca"))
print("Solapadas:", buscar("aaaa", "aa"))`,
observa:['La última línea encuentra tres apariciones de `aa` en `aaaa`. Si cambias `k = f[k - 1]` por `k = 0` tras completar el patrón, se pierde la del centro.']}],
ejercicios:[
{p:'Escribe la tabla de fallos de `aabaaab` como siete cifras seguidas.',r:'0101223',u:'',pista:'En la sexta letra el borde `aa` no se puede ampliar. Prueba con el borde de ese borde.',sol:'0, 1, 0, 1, 2, 2, 3. En la sexta letra se retrocede de `aa` a `a` y se amplía de nuevo a `aa`. La séptima forma `aab`.',py:String.raw`p="aabaaab"
print("".join(str(max(k for k in range(i) if p[:k]==p[i-k:i])) for i in range(1,8)))`},
{p:'KMP ha emparejado `abcab` y falla la letra siguiente. ¿Cuántas letras conserva?',r:2,u:'letras',pista:'Busca el trozo más largo que sea principio y final.',sol:'El borde más largo es `ab`.',py:String.raw`p="abcab"
print(max(k for k in range(5) if p[:k]==p[5-k:]))`},
{p:'Con base 10 y módulo 13, la huella de la ventana 314 es 314 mod 13 = 2. La ventana avanza, sale el 3 y entra un 1. ¿Cuál es la nueva huella?',r:11,u:'',pista:'La ventana nueva es 141.',sol:['Con la fórmula: (314 − 300) × 10 + 1 = 141, y 141 mod 13 = 11.','Puedes trabajar solo con restos: 100 mod 13 = 9, y ((2 − 3 × 9) × 10 + 1) mod 13 también da 11.'],py:'print(((2-3*9)*10+1)%13)'}],
reto:{t:'El periodo de una cadena',p:['Completa `periodo(s)`. Devuelve la longitud del trozo más corto que, repetido un número entero de veces, forma `s`. Si no se repite, devuelve la longitud de `s`.','Pista: si el borde más largo mide b, el único candidato es `len(s) - b`, y sirve si divide a la longitud. Las cadenas no están vacías.'],
plantilla:String.raw`def periodo(s):
    # Calcula el borde más largo de s y comprueba el candidato
    pass`,
solucion:String.raw`def periodo(s):
    n = len(s)
    f, k = [0] * n, 0
    for i in range(1, n):
        while k > 0 and s[i] != s[k]:
            k = f[k - 1]
        if s[i] == s[k]:
            k += 1
        f[i] = k
    p = n - f[-1]
    return p if n % p == 0 else n`,
casos:[['periodo("abcabcabc")','3'],['periodo("aaaa")','1'],['periodo("abac")','4'],['periodo("ababa")','5'],['periodo("z")','1'],['periodo("abaaba")','3']],
comentario:'En `ababa` el candidato es 2, pero 5 no es múltiplo de 2, así que no hay repetición completa.'},
practica:['Los editores y el comando `grep` combinan varios métodos y saltan partes del texto. Antes de programar tu propio buscador usa el del lenguaje, que está muy afinado. En Python, `texto.find(patron)`.','Rabin-Karp inspira muchos detectores de copia. Se calculan las huellas de todos los fragmentos de cierta longitud, se guarda una selección y se comparan documentos por las huellas que comparten.','Las herramientas de copia de seguridad usan huellas móviles para partir archivos en bloques según su contenido. Si insertas una línea al principio, casi todos los bloques siguen siendo iguales y no hay que volver a guardarlos.'],
errores:[
['Dar por buena una huella igual','Dos ventanas distintas pueden tener el mismo resto. Hay que comparar las letras antes de anunciar el resultado.'],
['Empezar de cero tras una aparición','Se pierden las apariciones solapadas. Continúa desde el borde del patrón completo.'],
['Contar la palabra entera como borde','El borde debe ser más corto que el trozo. Si no, el patrón no avanzaría.'],
['Usar una base conocida con datos ajenos','Quien conozca la base y el módulo puede preparar textos llenos de colisiones. Elegir la base al azar lo dificulta.']],
test:[
['¿Cuándo se acerca la búsqueda directa a n · m comparaciones?',['Con texto y patrón muy repetitivos','Cuando las letras son poco frecuentes','Cuando el patrón no cabe en el texto'],0,'Cada intento avanza mucho antes de fallar.'],
['¿Por qué KMP no retrocede en el texto?',['Porque compara el patrón empezando por el final','Porque lo ya emparejado coincide con el principio del patrón','Porque descarta las letras ajenas al patrón'],1,'Esa información basta para saber desde dónde continuar.'],
['¿Qué aporta la huella móvil?',['Asegura que no haya dos huellas iguales','Permite pasar de una ventana a la siguiente en tiempo constante','Evita calcular la huella del patrón'],1,'Sin ella, cada huella costaría m operaciones.'],
['Debes buscar 10.000 frases de 50 letras en un documento. ¿Qué encaja mejor?',['KMP, una vez por cada frase','Rabin-Karp con una tabla de huellas','Búsqueda directa ordenada'],1,'Todas miden lo mismo. Basta recorrer el documento una vez y consultar cada huella en la tabla.'],
['¿Cuál es el borde más largo de `abcd`?',['La cadena vacía','`a`','`abc`'],0,'Ningún principio coincide con un final, salvo la palabra entera, que no cuenta.']],
fuentes:[['CP-Algorithms · Prefix function, Knuth-Morris-Pratt (inglés)','https://cp-algorithms.com/string/prefix-function.html'],['Sedgewick y Wayne · Strings (inglés)','https://algs4.cs.princeton.edu/50strings/']]
})

ampliar('25.04',{
minutos:70,
clave:'Si vas a hacer muchas búsquedas sobre los mismos textos, prepara un índice. Un trie agrupa las palabras por su comienzo. Un array de sufijos ordena todos los finales del texto y encuentra cualquier fragmento con búsqueda binaria.',
objetivos:['Dibujar un trie y contar sus nodos.','Construir el array de sufijos de una palabra corta.','Buscar un fragmento con dos búsquedas binarias.','Usar el array LCP para encontrar repeticiones.'],
requiere:['11.07','12.03','25.03'],
abre:['26.03','27.08'],
desarrollo:[
{t:'Preparar una vez, consultar muchas',p:[
'KMP recorre el texto entero en cada búsqueda. Para una consulta está bien. Para un millón de consultas sobre la misma enciclopedia es un derroche. Aquí se invierte el planteamiento: se trabaja antes para que cada consulta dependa sobre todo de lo que buscas y poco del tamaño del texto.']},
{t:'El trie',p:[
'Un **trie** es un árbol en el que cada arista lleva una letra. Las palabras que empiezan igual comparten camino. Encontrar una palabra de m letras cuesta m pasos, haya mil palabras guardadas o un millón.',
'Hace falta una marca de fin de palabra. Si guardas `casa`, el camino `cas` existe, pero `cas` no está en el diccionario.',
'Una tabla hash también encuentra palabras exactas. El trie añade algo que la tabla no da: listar todo lo que empieza por `ca`. Eso es un autocompletado. A cambio gasta más memoria, y por eso existen los **árboles radix**, que juntan en una arista las cadenas de nodos con un solo hijo.']},
{t:'El array de sufijos',p:[
'Un trie de palabras solo encuentra comienzos. Para buscar en cualquier parte sirve una observación: todo fragmento de un texto es el comienzo de alguno de sus **sufijos**. En `banana`, el fragmento `nan` es el comienzo del sufijo `nana`.',
'El **array de sufijos** guarda la posición inicial de cada sufijo, en orden alfabético. Los que empiezan por el patrón quedan juntos, como las palabras que empiezan igual en un diccionario. Dos búsquedas binarias dan el principio y el final de ese tramo.']},
{t:'El array LCP',p:[
'LCP son las siglas inglesas de prefijo común más largo. Para cada sufijo se guarda cuántas letras iniciales comparte con el anterior de la lista ordenada. El valor máximo señala la repetición más larga del texto.',
'También permite contar fragmentos distintos. Cada sufijo de longitud k aporta k fragmentos, menos los que ya aparecieron en el sufijo anterior, que son justo los que indica el LCP.']},
{t:'El coste de construirlo',p:[
'Ordenar los sufijos con la función de siempre es fácil de escribir. Sin embargo, cada comparación puede recorrer muchas letras. Para textos grandes hay algoritmos de coste n log n e incluso lineales.',
'En genética se combina esta idea con la transformada de Burrows-Wheeler para buscar en genomas de miles de millones de letras sin ocupar demasiada memoria.']}
],
formal:[
{n:'Búsqueda en un trie',f:'O(m)',d:'m es la longitud de la palabra. No depende de cuántas haya guardadas.'},
{n:'Sufijo i',f:'texto[i:]',d:'Un texto de n letras tiene n sufijos no vacíos.'},
{n:'Búsqueda con array de sufijos',f:'O(m · log n)',d:'Cada paso de la búsqueda binaria compara hasta m letras.'},
{n:'Fragmentos distintos',f:'n(n + 1)/2 − Σ LCP',d:'El primer término cuenta todos los fragmentos y la suma descuenta los repetidos.'}],
ejemplo:{t:'Los sufijos de banana',p:[
'La palabra tiene seis sufijos. La tabla los muestra en orden alfabético, con su posición inicial y las letras que comparten con el de arriba.'],
traza:{cab:['Orden','Posición','Sufijo','LCP'],filas:[['0','5','a','0'],['1','3','ana','1'],['2','1','anana','3'],['3','0','banana','0'],['4','4','na','0'],['5','2','nana','2']]},
fin:['Para buscar `ana`, la búsqueda binaria delimita las filas 1 y 2. Hay apariciones en las posiciones 3 y 1, y se solapan en una letra.',
'El LCP más alto es 3, así que la repetición más larga es `ana`. La fórmula da 6 × 7 / 2 = 21 fragmentos y la suma del LCP es 6. Quedan 15 distintos.']},
codigo:[{t:'Un índice en pocas líneas',p:['`limite` hace la búsqueda binaria. Con `incluir=False` localiza la primera fila que empieza por el patrón y con `True`, la primera que queda detrás.'],
src:String.raw`texto = "banana"
sufijos = sorted(range(len(texto)), key=lambda i: texto[i:])

def comun(a, b):
    k = 0
    while k < min(len(a), len(b)) and a[k] == b[k]:
        k += 1
    return k

lcp = [0]
for i in range(1, len(sufijos)):
    lcp.append(comun(texto[sufijos[i - 1]:], texto[sufijos[i]:]))

def limite(p, incluir):
    izq, der = 0, len(sufijos)
    while izq < der:
        medio = (izq + der) // 2
        inicio = sufijos[medio]
        trozo = texto[inicio:inicio + len(p)]
        if trozo < p or (incluir and trozo == p):
            izq = medio + 1
        else:
            der = medio
    return izq

p = "ana"
tramo = sufijos[limite(p, False):limite(p, True)]
print("Sufijos:", sufijos)
print("LCP:", lcp)
print("Apariciones de", p, sorted(tramo))
n = len(texto)
print("Fragmentos distintos:", n * (n + 1) // 2 - sum(lcp))`,
observa:['Cambia el texto por `abracadabra` y busca `abra`. Deberían salir las posiciones 0 y 7. Busca después algo que no esté: el tramo queda vacío.']}],
ejercicios:[
{p:'Un trie guarda `sol`, `sola` y `solo`. ¿Cuántos nodos tiene, contando la raíz?',r:6,u:'nodos',pista:'Las tres palabras comparten s, o, l.',sol:'La raíz, tres nodos para s, o, l, y dos para las terminaciones a y o. La palabra `sol` se distingue por su marca de fin.',py:String.raw`print(len({w[:i] for w in ["sol","sola","solo"] for i in range(len(w)+1)}))`},
{p:'Escribe el array de sufijos de `casa` como cuatro cifras seguidas.',r:'3102',u:'',pista:'Los sufijos son casa, asa, sa y a.',sol:'En orden alfabético: a (3), asa (1), casa (0), sa (2).',py:String.raw`t="casa"
print("".join(map(str,sorted(range(4),key=lambda i:t[i:]))))`},
{p:'¿Cuántos fragmentos distintos y no vacíos tiene `aaaa`?',r:4,u:'fragmentos',pista:'El LCP es 0, 1, 2, 3.',sol:'4 × 5 / 2 = 10 y la suma del LCP es 6. Quedan 4: a, aa, aaa y aaaa.',py:String.raw`t="aaaa"
print(len({t[i:j] for i in range(4) for j in range(i+1,5)}))`}],
reto:{t:'Un autocompletado',p:['Completa `sugerir(palabras, prefijo)` con un trie. Devuelve, en orden alfabético y sin repetidos, las palabras que empiezan por el prefijo.','Puedes representar cada nodo con un diccionario y usar la clave `"$"` como marca de fin.'],
plantilla:String.raw`def sugerir(palabras, prefijo):
    raiz = {}
    # 1. Inserta las palabras
    # 2. Baja por el prefijo
    # 3. Recoge las palabras del subárbol
    return None`,
solucion:String.raw`def sugerir(palabras, prefijo):
    raiz = {}
    for palabra in palabras:
        nodo = raiz
        for letra in palabra:
            nodo = nodo.setdefault(letra, {})
        nodo["$"] = True
    nodo = raiz
    for letra in prefijo:
        if letra not in nodo:
            return []
        nodo = nodo[letra]
    halladas = []
    def recorrer(nodo, texto):
        if "$" in nodo:
            halladas.append(texto)
        for letra in sorted(nodo):
            if letra != "$":
                recorrer(nodo[letra], texto + letra)
    recorrer(nodo, prefijo)
    return halladas`,
casos:[['sugerir(["casa", "caso", "cama", "perro"], "cas")','["casa", "caso"]'],['sugerir(["sol", "solo"], "sol")','["sol", "solo"]'],['sugerir(["sol"], "luna")','[]'],['sugerir(["b", "a", "b"], "")','["a", "b"]'],['sugerir(["casa"], "cas")','["casa"]']],
comentario:'Bajar por el prefijo cuesta su longitud. El resto del tiempo se va en recoger resultados, y un autocompletado real limita cuántos devuelve o los ordena por popularidad.'},
practica:['Los routers eligen el camino de un paquete buscando el prefijo más largo que coincide con su dirección. Es una búsqueda en un trie de bits, y lo viste sin nombrarlo en [[08.05]].','Los buscadores de documentos suelen usar un índice inverso, que lleva de cada palabra a los documentos donde aparece. Los índices de sufijos se reservan para buscar fragmentos arbitrarios, como en código fuente o en ADN.','Estas estructuras encajan con textos estables. Insertar una letra puede cambiar muchas posiciones, así que en datos que se editan continuamente conviene reindexar por partes.'],
errores:[
['Olvidar la marca de fin','Sin ella, un trie con `casa` respondería que también contiene `cas`.'],
['Buscar en mitad de palabra con un trie corriente','Solo localiza comienzos. Para fragmentos interiores hay que indexar los sufijos.'],
['Guardar los sufijos como textos','Un texto de n letras tendría n(n + 1)/2 letras en total. Guarda solo las posiciones.'],
['Unir dos documentos sin separador','Al buscar fragmentos comunes aparecerían coincidencias que cruzan la frontera. Pon entre ambos un símbolo que no salga en ninguno.']],
test:[
['¿Qué resuelve un trie mejor que una tabla hash?',['Listar las palabras con un prefijo','Comprobar una palabra exacta','Ahorrar memoria con palabras muy distintas'],0,'Llegas al nodo del prefijo y recorres su subárbol.'],
['¿Por qué quedan juntos los sufijos que empiezan por el patrón?',['Porque el orden compara primero las letras iniciales','Porque sus posiciones en el texto son consecutivas','Porque se agrupan según su longitud'],0,'Todo lo que cae entre dos textos con el mismo prefijo comparte ese prefijo.'],
['Un texto tiene un millón de letras. ¿Cuántos sufijos compara cada búsqueda binaria?',['Unos 20','Unos 1.000','Un millón'],0,'El logaritmo en base 2 de un millón es casi 20.'],
['El LCP entre dos sufijos vecinos vale 0. ¿Qué indica?',['Que son iguales de principio a fin','Que empiezan por letras distintas','Que uno es el comienzo del otro'],1,'No comparten ni la primera letra.'],
['¿Cómo encuentras la repetición más larga de un texto?',['Con el valor máximo del LCP','Con el sufijo más largo','Con la primera fila del array'],0,'Dos sufijos vecinos que comparten k letras son dos apariciones del mismo fragmento de longitud k.']],
fuentes:[['Sedgewick y Wayne · Tries (inglés)','https://algs4.cs.princeton.edu/52trie/'],['CP-Algorithms · Suffix Array (inglés)','https://cp-algorithms.com/string/suffix-array.html']]
})

ampliar('25.05',{
minutos:75,
clave:'El flujo máximo dice cuánto puede circular por una red con capacidades. Coincide siempre con el corte más estrecho que separa el origen del destino, así que el algoritmo entrega la solución y también la prueba de que no se puede mejorar.',
objetivos:['Comprobar si un flujo respeta capacidades y conservación.','Usar el grafo residual para corregir una mala elección.','Localizar el corte mínimo y explicar qué enlace conviene ampliar.','Modelar un límite de vértice o varias fuentes.'],
requiere:['03.08','12.06'],
abre:['25.06','25.09'],
desarrollo:[
{t:'Cuánto cabe en la red',p:[
'Una **red de flujo** es un grafo dirigido con una fuente s, un sumidero t y una capacidad en cada arista. Pueden ser litros por segundo, coches por hora o megabits. Quieres llevar de s a t la mayor cantidad posible.',
'Un flujo válido cumple dos reglas. Ninguna arista lleva más de su capacidad. En cada vértice intermedio entra tanto como sale, porque ahí no se guarda ni se crea nada.']},
{t:'Buscar caminos con hueco',p:[
'El método de **Ford-Fulkerson** es directo. Busca un camino de s a t por el que quepa algo, envía todo lo que admite la arista más estrecha y repite.',
'Hecho sin más, puede atascarse: una primera elección mala ocupa aristas que hacían falta para otra cosa. La solución es poder arrepentirse. El **grafo residual** contiene, para cada arista, el hueco que le queda y además una arista inversa con el flujo ya enviado. Recorrer la inversa significa cancelar parte de ese envío y desviarlo.']},
{t:'El corte mínimo',p:[
'Un **corte** separa los vértices en dos lados, con s en uno y t en el otro. Su capacidad es la suma de las aristas que van del lado de s al de t. Todo lo que circula tiene que cruzarlo, así que ningún flujo supera a ningún corte.',
'Cuando ya no quedan caminos en el grafo residual, mira qué vértices se alcanzan desde s. Las aristas que salen de ese grupo están llenas y las que entran, vacías. El flujo es igual a la capacidad de ese corte, y por tanto los dos son óptimos.',
'Esto tiene una lectura práctica. El corte mínimo es el cuello de botella. Ampliar una arista que no esté en él no sirve de nada.']},
{t:'Elegir bien el camino',p:[
'Si los caminos se eligen sin criterio, el número de vueltas puede depender de lo grandes que sean las capacidades. **Edmonds-Karp** toma siempre el camino con menos aristas, usando BFS, y garantiza un número de vueltas que solo depende del grafo. El algoritmo de **Dinic** agrupa caminos por niveles y suele ser más rápido.']},
{t:'Problemas que se convierten en flujo',p:[
{lista:['Varias fuentes: añade una superfuente unida a todas.','Un vértice con límite: pártelo en entrada y salida, unidas por una arista con esa capacidad.','Caminos que no comparten enlaces: pon capacidad 1 a cada arista. El flujo máximo es el número de caminos.']},
'Si las capacidades son enteras, el flujo máximo que se obtiene también lo es. Gracias a eso se puede usar para repartir tareas, como verás en [[25.06]].']}
],
formal:[
{n:'Capacidad',f:'0 ≤ f(u, v) ≤ c(u, v)',d:'Se cumple en cada arista.'},
{n:'Conservación',f:'Σ f que entra en v = Σ f que sale de v',d:'En todos los vértices salvo s y t.'},
{n:'Capacidad residual',f:'c − f hacia delante, f hacia atrás',d:'La arista inversa permite rectificar.'},
{n:'Flujo máximo y corte mínimo',f:'máx |f| = mín c(S, T)',d:'S contiene a s y T a t. Solo cuentan las aristas de S a T.'},
{n:'Edmonds-Karp',f:'O(V · E^{2})',d:'La cota no depende del valor de las capacidades.'}],
ejemplo:{t:'Un camino que rectifica',p:[
'Todas las aristas de esta red tienen capacidad 1. El primer camino encontrado es s, a, b, t.',
{figura:faGrafo({nodos:{s:[70,110],a:[260,40],b:[260,180],t:[450,110]},aristas:[['s','a',1],['s','b',1],['a','b',1],['a','t',1],['b','t',1]],ruta:['s','a','b','t'],dirigido:true,titulo:'Red de cuatro vértices con el primer camino resaltado'}),pie:'El primer camino usa la arista del centro y parece bloquear el resto.'},
{pasos:[
['Envía 1 por s, a, b, t','El flujo vale 1. Quedan llenas s→a, a→b y b→t.'],
['Busca otro camino','Desde s solo hay hueco hacia b. La arista b→t está llena. Pero en el residual existe b→a, porque a→b lleva una unidad.'],
['Rectifica','El camino s, b, a, t tiene hueco 1. Al sumarlo, a→b se queda vacía.']]}],
fin:['El resultado son dos caminos limpios, s→a→t y s→b→t, con flujo 2. De s salen dos aristas de capacidad 1, así que el corte que aísla a s vale 2 y no se puede mejorar.']},
codigo:[{t:'Edmonds-Karp y su corte',p:['La red tiene capacidades sa 10, sb 5, ab 15, at 5 y bt 10. El programa muestra cada camino y, al final, las aristas del corte.'],
src:String.raw`cap = {("s","a"): 10, ("s","b"): 5, ("a","b"): 15,
       ("a","t"): 5, ("b","t"): 10}
res = dict(cap)
for u, v in cap:
    res.setdefault((v, u), 0)

def alcanzables(origen):
    previo, cola = {origen: None}, [origen]
    for u in cola:
        for x, v in sorted(res):
            if x == u and res[(x, v)] > 0 and v not in previo:
                previo[v] = u
                cola.append(v)
    return previo

flujo = 0
while True:
    previo = alcanzables("s")
    if "t" not in previo:
        break
    camino, v = [], "t"
    while previo[v] is not None:
        camino.append((previo[v], v))
        v = previo[v]
    hueco = min(res[e] for e in camino)
    for u, v in camino:
        res[(u, v)] -= hueco
        res[(v, u)] += hueco
    flujo += hueco
    print(" ".join(u + v for u, v in reversed(camino)), "+", hueco)

lado = alcanzables("s")
print("Flujo:", flujo)
print("Corte:", [u + v for u, v in sorted(cap)
                 if u in lado and v not in lado])`,
observa:['Sube la capacidad de bt a 20 y ejecuta. El flujo sigue en 15, porque de s no pueden salir más de 10 + 5. Para mejorar habría que ampliar sa o sb, y también bt o at.']}],
ejercicios:[
{p:'De s salen aristas a a (4) y b (6). Hay a→t (5), b→t (3) y b→a (2). ¿Cuánto vale el flujo máximo?',r:8,u:'',pista:'Mira cuánto puede entrar en t.',sol:['A t llegan 5 + 3 = 8 como mucho. Se alcanza enviando 4 por s→a, 4 por s→b, de las que 3 van a t y 1 pasa a a.','El corte que aísla a t vale 8 y demuestra que es óptimo.'],py:String.raw`print(max(sa+sb for sa in range(5) for sb in range(7) for ba in range(3) if sa+ba<=5 and 0<=sb-ba<=3))`},
{p:'Un corte tiene hacia delante aristas de capacidad 7, 4 y 2, y una hacia atrás de capacidad 9. ¿Cuál es la capacidad del corte?',r:13,u:'',pista:'Fíjate en el sentido de las aristas.',sol:'Solo cuentan las que van del lado de s al de t: 7 + 4 + 2 = 13.',py:'print(7+4+2)'},
{p:'Todas las aristas tienen capacidad 1. De s salen 4, a t llegan 5 y hay un corte intermedio de 3 aristas. ¿Cuántos caminos sin aristas compartidas puede haber como mucho?',r:3,u:'caminos',pista:'Cada camino gasta una arista de cada corte.',sol:'El corte más estrecho manda: 3. Si además es el mínimo, ese número se alcanza.',py:'print(min(4,5,3))'}],
reto:{t:'¿Es un flujo válido?',p:['Completa `valor(cap, f)`. Los dos son diccionarios con claves `(u, v)`. Si el flujo respeta capacidades y conservación, devuelve lo que sale de `"s"` menos lo que entra. Si no, devuelve `None`.','Un flujo por una arista que no está en `cap` no es válido.'],
plantilla:String.raw`def valor(cap, f):
    # Comprueba cada arista y después cada vértice intermedio
    return -1`,
solucion:String.raw`def valor(cap, f):
    saldo = {}
    for (u, v), x in f.items():
        if x < 0 or x > cap.get((u, v), 0):
            return None
        saldo[u] = saldo.get(u, 0) + x
        saldo[v] = saldo.get(v, 0) - x
    for v in saldo:
        if v not in ("s", "t") and saldo[v] != 0:
            return None
    return saldo.get("s", 0)`,
casos:[['valor({("s","a"): 5, ("a","t"): 3}, {("s","a"): 3, ("a","t"): 3})','3'],['valor({("s","a"): 5, ("a","t"): 3}, {("s","a"): 4, ("a","t"): 3})','None'],['valor({("s","a"): 5, ("a","t"): 3}, {("s","a"): 4, ("a","t"): 4})','None'],['valor({("s","t"): 2}, {})','0'],['valor({("s","t"): 2}, {("s","b"): 1, ("b","t"): 1})','None']],
comentario:'El segundo caso incumple la conservación y el tercero, la capacidad. Comprobar una solución es mucho más sencillo que encontrarla.'},
practica:['En redes de datos, el corte mínimo dice cuántos enlaces tienen que fallar para dejar aislada una zona. Sirve para decidir dónde contratar una línea de reserva.','En visión artificial se ha usado para separar un objeto del fondo. Cada píxel es un vértice, las aristas entre píxeles parecidos son difíciles de cortar y el corte mínimo dibuja el contorno.','En los problemas reales suele importar también el precio de cada arista. Entonces se busca el flujo de coste mínimo, que resuelven bibliotecas como OR-Tools.'],
errores:[
['Olvidar las aristas inversas','El algoritmo se convierte en un voraz que se detiene antes de tiempo.'],
['Sumar las aristas que vuelven','En la capacidad de un corte solo cuentan las que van del lado de s al de t.'],
['Buscar el corte con menos aristas','Se mide por capacidad. Una sola arista ancha puede superar a tres estrechas.'],
['Ampliar cualquier arista llena','Puede haber varios cortes mínimos. El flujo solo aumenta si amplías una arista que esté en todos ellos.']],
test:[
['¿Qué representa recorrer una arista inversa del grafo residual?',['Cancelar flujo enviado antes','Enviar más flujo al revés','Ampliar la capacidad de la red'],0,'El envío se desvía y el resultado final respeta el sentido de las aristas.'],
['Existe un corte de capacidad 8. ¿Qué sabes del flujo máximo?',['Vale exactamente 8','Vale como mucho 8','Vale como mínimo 8'],1,'Todo corte es una cota superior. Solo el mínimo la alcanza con seguridad.'],
['Tienes un flujo de 23 y un corte de 23. ¿Qué concluyes?',['Que ambos son óptimos','Que falta un camino','Que el corte está mal'],0,'Ningún flujo supera a ningún corte. Si se igualan, ninguno se puede mejorar.'],
['Una red solo admite límites en aristas y un servidor soporta 100 peticiones. ¿Cómo lo modelas?',['Lo partes en dos vértices unidos por una arista de capacidad 100','Limitas a 100 cada una de las aristas que llegan a él','Quitas aristas hasta que las entradas sumen 100'],0,'Lo que entra llega al primero y lo que sale parte del segundo. Todo pasa por esa arista.'],
['¿Qué elige Edmonds-Karp en cada vuelta?',['El camino con menos aristas','El camino con más capacidad','Un camino al azar'],0,'Lo encuentra con BFS sobre el grafo residual.']],
fuentes:[['CP-Algorithms · Maximum flow, Ford-Fulkerson and Edmonds-Karp (inglés)','https://cp-algorithms.com/graph/edmonds_karp.html'],['Jeff Erickson · Algorithms, libro gratuito con capítulos sobre flujos (inglés)','https://jeffe.cs.illinois.edu/teaching/algorithms/']]
})

ampliar('25.06',{
minutos:65,
clave:'Emparejar es repartir personas y tareas sin repetir a nadie. Cuando una elección bloquea a otra persona, casi siempre se puede reorganizar la cadena de asignaciones. Si no se puede, hay un grupo que compite por demasiadas pocas opciones.',
objetivos:['Modelar un reparto como un grafo bipartito.','Encontrar un camino aumentante y aplicarlo.','Usar la condición de Hall para explicar por qué falta una asignación.','Distinguir cantidad máxima, coste mínimo y estabilidad.'],
requiere:['03.08','12.06','25.05'],
abre:['25.09','25.10'],
desarrollo:[
{t:'Dos grupos y sus compatibilidades',p:[
'Un **grafo bipartito** tiene los vértices repartidos en dos grupos y solo hay aristas entre grupos distintos. A un lado puedes poner personas y al otro tareas. Una arista indica que esa persona sabe hacer esa tarea.',
'Un **emparejamiento** es un conjunto de aristas que no comparten vértices. Nadie hace dos tareas y ninguna tarea se asigna dos veces. Buscamos el que tenga más aristas.']},
{t:'Por qué asignar por orden falla',p:[
'Ana sabe hacer la API y la web. Bruno solo la API. Si atiendes primero a Ana y le das la API, Bruno se queda sin nada. Bastaba con dar a Ana la web.',
'No hace falta empezar de nuevo. Se puede preguntar a Ana si puede cambiar. Si su otra tarea está ocupada por Carla, se pregunta a Carla, y así sucesivamente.']},
{t:'Caminos aumentantes',p:[
'Esa cadena de cambios es un **camino aumentante**. Empieza en una persona libre, termina en una tarea libre y alterna aristas que no están en el emparejamiento con otras que sí. Al intercambiarlas se gana una asignación.',
'El teorema de Berge dice que un emparejamiento es máximo justo cuando no queda ningún camino aumentante. De ahí sale el algoritmo de Kuhn: intenta colocar a cada persona y, si hace falta, desplaza a otras de forma recursiva.',
'También puedes verlo como un problema de flujo. Une una fuente a cada persona y cada tarea a un sumidero, todo con capacidad 1. El flujo máximo es el número de parejas. Los caminos aumentantes son los mismos de [[25.05]].']},
{t:'Cuando no hay solución completa',p:[
'La **condición de Hall** explica el motivo. Todas las personas pueden recibir una tarea si y solo si cada grupo de k personas conoce en conjunto al menos k tareas. Si tres personas solo saben hacer dos cosas entre todas, una se quedará fuera.',
'Esta explicación es útil fuera del aula. Decir que el programa no encuentra asignación ayuda poco. Señalar a las tres personas y las dos tareas permite decidir a quién formar.']},
{t:'Otros problemas parecidos',p:[
{lista:['**Asignación de coste mínimo.** Cada pareja tiene un precio y se busca el total más bajo. Lo resuelve el algoritmo húngaro.','**Emparejamiento estable.** Cada parte ordena sus preferencias y se busca que ninguna pareja prefiera romper el acuerdo. Lo resuelve Gale-Shapley, que se usa en admisiones y residencias médicas de varios países.']},
'Son objetivos distintos. Un reparto con el máximo de parejas puede ser caro o inestable.']}
],
formal:[
{n:'Emparejamiento',f:'M ⊆ E, sin dos aristas con un vértice común',d:'Su tamaño es el número de aristas.'},
{n:'Teorema de Berge',f:'M es máximo ⇔ no hay camino aumentante',d:'Vale para cualquier grafo, sea o no bipartito.'},
{n:'Condición de Hall',f:'|N(S)| ≥ |S| para todo grupo S',d:'N(S) son las tareas que conoce alguien de S.'},
{n:'Teorema de König',f:'emparejamiento máximo = cubrimiento mínimo de vértices',d:'Solo en grafos bipartitos. El cubrimiento es un conjunto de vértices que toca todas las aristas.'},
{n:'Coste',f:'Kuhn O(V · E), Hopcroft-Karp O(E · √V)',d:'Hopcroft-Karp aplica muchos caminos a la vez.'}],
ejemplo:{t:'Tres personas y tres tareas',p:[
'Ana sabe hacer API y web. Bruno, solo API. Carla, web y datos. El algoritmo los atiende en ese orden.'],
traza:{cab:['Turno','Qué ocurre','Asignación'],filas:[['Ana','La API está libre','Ana → API'],['Bruno','Solo puede la API. Ana puede pasar a la web, que está libre','Bruno → API, Ana → web'],['Carla','La web es de Ana. Ana podría volver a la API, pero es de Bruno, que no tiene otra opción','Se prueba la siguiente tarea de Carla'],['Carla','Datos está libre','Bruno → API, Ana → web, Carla → datos']]},
fin:['El segundo turno aplica el camino aumentante Bruno, API, Ana, web. Tiene una arista más fuera del emparejamiento que dentro, y por eso se gana una pareja.',
'Si Carla solo supiera hacer la web, el grupo formado por Ana, Bruno y Carla conocería dos tareas. Hall diría que una persona queda fuera, sea cual sea el algoritmo.']},
codigo:[{t:'El algoritmo de Kuhn',p:['`colocar` intenta dar una tarea a una persona. Si está ocupada, pide a su dueño que se mueva. El conjunto `vistas` evita preguntar dos veces por la misma tarea en un intento.'],
src:String.raw`sabe = {"Ana": ["API", "web"], "Bruno": ["API"], "Carla": ["web", "datos"]}
duena = {}

def colocar(persona, vistas):
    for tarea in sabe[persona]:
        if tarea in vistas:
            continue
        vistas.add(tarea)
        if tarea not in duena or colocar(duena[tarea], vistas):
            duena[tarea] = persona
            return True
    return False

total = 0
for persona in sabe:
    if colocar(persona, set()):
        total += 1
    print(persona, {t: duena[t] for t in sorted(duena)})
print("Parejas:", total)`,
observa:['Deja a Carla solo con `["web"]`. El total baja a 2. Añade después `"datos"` a Bruno y comprueba que vuelve a 3 aunque Bruno no sea quien tenía el problema.']}],
ejercicios:[
{p:'A sabe hacer 1 y 2. B, solo 1. C, solo 2. D, 2 y 3. ¿Cuántas parejas tiene el emparejamiento máximo?',r:3,u:'parejas',pista:'Cuenta las tareas.',sol:'Hay tres tareas, así que no puede haber más de tres parejas. Se alcanza con B → 1, C → 2, D → 3.',py:String.raw`from itertools import permutations
s=[{1,2},{1},{2},{2,3}]
print(max(sum(1 for q,t in zip(p,[1,2,3]) if t in s[q]) for p in permutations(range(4),3)))`},
{p:'Hay 5 personas. Tres de ellas solo saben hacer las tareas X e Y. Las otras dos saben hacerlo todo y hay 5 tareas. ¿Cuántas personas pueden trabajar como mucho?',r:4,u:'personas',pista:'Aplica Hall al grupo de tres.',sol:'De las tres primeras trabajan dos. Con las otras dos, que toman tareas distintas de X e Y, son cuatro.',py:'print(min(3,2)+2)'},
{p:'En una red, 8 personas conocen exactamente 3 tareas cada una, y cada una de las 8 tareas la conocen exactamente 3 personas. ¿Cuántas parejas tiene el emparejamiento máximo?',r:8,u:'parejas',pista:'Un grupo de k personas tiene 3k aristas. ¿A cuántas tareas llegan como mínimo?',sol:'Las 3k aristas llegan a tareas que reciben 3 como mucho, así que tocan al menos k tareas. Se cumple Hall y todas las personas tienen pareja.',py:String.raw`s=[[i,(i+1)%8,(i+3)%8] for i in range(8)]
d={}
def c(p,v):
    for t in s[p]:
        if t in v: continue
        v.add(t)
        if t not in d or c(d[t],v):
            d[t]=p
            return True
    return False
print(sum(c(p,set()) for p in range(8)))`}],
reto:{t:'El grupo que bloquea',p:['Completa `bloqueo(sabe)`. Recibe un diccionario de persona a lista de tareas. Devuelve la lista ordenada del grupo más pequeño que incumple Hall. Si hay varios del mismo tamaño, el primero en orden alfabético. Si no hay ninguno, devuelve `[]`.','Los casos son pequeños, así que puedes probar todos los grupos con `itertools.combinations`.'],
plantilla:String.raw`from itertools import combinations

def bloqueo(sabe):
    # Recorre los grupos de menor a mayor tamaño
    pass`,
solucion:String.raw`from itertools import combinations

def bloqueo(sabe):
    personas = sorted(sabe)
    for k in range(1, len(personas) + 1):
        for grupo in combinations(personas, k):
            tareas = set()
            for p in grupo:
                tareas.update(sabe[p])
            if len(tareas) < k:
                return list(grupo)
    return []`,
casos:[['bloqueo({"A": [1, 2], "B": [1], "C": [2]})','["A", "B", "C"]'],['bloqueo({"A": [1], "B": [1], "C": [2, 3]})','["A", "B"]'],['bloqueo({"A": [1], "B": [2]})','[]'],['bloqueo({"A": [1], "B": []})','["B"]'],['bloqueo({})','[]']],
comentario:'Probar todos los grupos crece como 2^{n}. En la práctica, el grupo se obtiene de la última búsqueda fallida: las personas alcanzadas desde quien se quedó sin tarea.'},
practica:['Los repartos de turnos, aulas o conductores suelen empezar por un emparejamiento. Después aparecen descansos, preferencias y costes, y el problema pasa a programación entera, que verás en [[25.10]].','La estabilidad importa cuando las partes pueden ignorar el resultado. En un sistema de admisión, si una alumna y un centro se prefieren entre sí a lo asignado, acabarán buscándose por su cuenta.','Antes de programar, mira si tu biblioteca lo trae. SciPy y OR-Tools resuelven asignaciones de miles de elementos.'],
errores:[
['Asignar por orden y dar el resultado por bueno','Un reparto que no admite más parejas sin mover a nadie puede estar lejos del máximo. Hay que probar los cambios en cadena.'],
['Compartir las tareas vistas entre intentos','El conjunto se vacía al empezar con cada persona. Si no, se descartan opciones que ahora sí serían posibles.'],
['Mirar Hall solo persona a persona','Que cada uno sepa hacer algo no basta. El conflicto suele estar en grupos.'],
['Confundir máximo con óptimo en coste','El emparejamiento con más parejas puede no ser el más barato. Si hay precios, usa el algoritmo húngaro.']],
test:[
['¿Dónde termina un camino aumentante que empieza en una persona libre?',['En una tarea libre','En otra persona libre','En la persona inicial'],0,'Así tiene una arista más fuera del emparejamiento que dentro.'],
['¿Cuándo es máximo un emparejamiento?',['Cuando todas las personas tienen tarea','Cuando no hay ningún camino aumentante','Cuando se han mirado todas las aristas'],1,'Es el teorema de Berge. Puede ser máximo aunque quede gente libre.'],
['Tres personas conocen en total dos tareas. ¿Qué asegura Hall?',['Que al menos una quedará sin tarea','Que el emparejamiento máximo es de dos','Que las dos tareas quedarán libres'],0,'En ese grupo caben como mucho dos asignaciones.'],
['¿Cómo se convierte en un problema de flujo?',['Con capacidad 1 desde la fuente a cada persona y de cada tarea al sumidero','Con capacidad infinita entre la fuente, las personas y las tareas','Con una arista de capacidad 1 entre cada dos personas'],0,'La capacidad 1 impide usar dos veces a la misma persona o tarea.'],
['¿Qué busca un emparejamiento estable?',['Que haya el mayor número posible de parejas','Que ninguna pareja prefiera romper lo asignado para juntarse','Que todos reciban su primera preferencia'],1,'Se basa en listas de preferencias, no en cantidades ni precios.']],
fuentes:[['CP-Algorithms · Kuhn’s Algorithm, Maximum Bipartite Matching (inglés)','https://cp-algorithms.com/graph/kuhn_maximum_bipartite_matching.html'],['Google OR-Tools · Solving an Assignment Problem (inglés)','https://developers.google.com/optimization/assignment/assignment_example']]
})

ampliar('25.07',{
minutos:70,
clave:'Un algoritmo puede tirar una moneda para decidir. Con eso evita que exista una entrada que siempre le haga ir mal, o cambia una pequeña probabilidad de error por mucha velocidad. El azar está en el algoritmo y no en los datos.',
objetivos:['Distinguir algoritmos de Las Vegas y de Monte Carlo.','Calcular cuántas repeticiones hacen falta para un error dado.','Explicar por qué un pivote al azar protege la ordenación rápida.','Elegir una muestra uniforme sin conocer el tamaño de los datos.'],
requiere:['04.04','12.05','03.10'],
abre:['25.08','26.09'],
desarrollo:[
{t:'El azar como defensa',p:[
'La ordenación rápida de [[12.05]] que toma como pivote el primer elemento tarda un tiempo cuadrático con una lista ya ordenada. Es un caso muy corriente. Además, quien conozca el método puede enviar a propósito la peor entrada.',
'Si el pivote se elige al azar, ya no hay una entrada mala. Puede haber una tirada mala, pero es muy improbable y no depende de quien envía los datos. El tiempo esperado es proporcional a n log n para cualquier lista.']},
{t:'Las Vegas y Monte Carlo',p:[
{tabla:{cab:['Tipo','Resultado','Tiempo','Ejemplo'],filas:[['Las Vegas','Siempre correcto','Varía','Ordenación rápida con pivote al azar'],['Monte Carlo','Puede fallar con probabilidad conocida','Acotado','Test de primalidad de Miller-Rabin']]}},
'Un algoritmo de Monte Carlo se puede repetir. Si cada ejecución falla con probabilidad p como mucho y las tiradas son independientes, k repeticiones fallan todas con probabilidad p^{k}. Con p = 1/4 y 20 repeticiones, el error es menor que uno entre un billón.',
'Eso funciona cuando el error tiene un solo sentido. En Miller-Rabin, la respuesta «compuesto» es siempre segura. Solo «primo» puede estar equivocado, así que basta con que una repetición encuentre la prueba.']},
{t:'Comprobar sin rehacer',p:[
'Alguien te da el producto C de dos matrices A y B, de tamaño n. Multiplicar otra vez para comprobarlo cuesta n^{3} operaciones con el método escolar. El método de **Freivalds** elige un vector r de ceros y unos al azar y compara A(Br) con Cr. Son tres productos de matriz por vector, unas 3n^{2} operaciones.',
'Si C es correcta, coinciden siempre. Si no lo es, difieren al menos la mitad de las veces. Con 30 vectores, un error pasaría inadvertido una vez entre mil millones.']},
{t:'Una muestra de algo que no cabe',p:[
'Quieres una línea al azar de un archivo enorme y no sabes cuántas tiene. El **muestreo de reserva** guarda la primera. Al llegar la línea i, la cambia por la guardada con probabilidad 1/i.',
'Al final todas tienen la misma probabilidad. La línea 3 entra con probabilidad 1/3 y sobrevive a la cuarta con 3/4, a la quinta con 4/5 y así hasta (n − 1)/n. Al multiplicar se cancela todo y queda 1/n.']},
{t:'De dónde sale el azar',p:[
'Los ordenadores suelen usar generadores **pseudoaleatorios**: una fórmula que parte de una semilla. Fijar la semilla permite repetir un experimento. Para claves y contraseñas hace falta un generador criptográfico, como el módulo `secrets` de Python, porque el normal se puede predecir.']}
],
formal:[
{n:'Repetición independiente',f:'P(fallan las k) ≤ p^{k}',d:'Para errores de un solo sentido. Si el error puede ir en los dos, se decide por mayoría.'},
{n:'Repeticiones necesarias',f:'k ≥ log δ / log p',d:'δ es el error que aceptas. Se redondea hacia arriba.'},
{n:'Miller-Rabin',f:'error ≤ 4^{−k}',d:'Para un número compuesto impar y k bases elegidas al azar.'},
{n:'Comparaciones de la ordenación rápida',f:'E = Σ 2 / (j − i + 1) ≈ 1,39 · n · log_{2} n',d:'Dos elementos en las posiciones finales i < j se comparan con probabilidad 2/(j − i + 1).'}],
ejemplo:{t:'¿Es primo 561?',p:[
'El pequeño teorema de Fermat dice que si n es primo y no divide a a, entonces a^{n−1} deja resto 1. Con a = 2 y n = 561 se cumple, y sin embargo 561 = 3 × 11 × 17. Es un número de Carmichael, que engaña a este test.',
'Miller-Rabin mira además el camino. Escribe 560 = 35 × 2^{4}, calcula 2^{35} y eleva al cuadrado hasta llegar a 2^{560}.'],
traza:{cab:['Potencia','Resto al dividir por 561','Comentario'],filas:[['2^{35}','263','Ni 1 ni 560'],['2^{70}','166','Sigue sin ser 560'],['2^{140}','67','Sigue sin ser 560'],['2^{280}','1','Es 1 y el anterior no era 560']]},
fin:['Si n es primo, las únicas raíces cuadradas de 1 son 1 y n − 1. Aquí 67 × 67 deja resto 1 y 67 no es ninguno de los dos. Por tanto 561 es compuesto, y el 2 es un **testigo**.',
'La prueba no da los factores. Afirma con seguridad que existen.']},
codigo:[{t:'El elemento central sin ordenar',p:['`quickselect` busca el k-ésimo menor. Reparte alrededor de un pivote y sigue solo por el lado que interesa. Se usa un generador sencillo con semilla para que el resultado se pueda repetir.'],
src:String.raw`semilla = 7
def azar(n):
    global semilla
    semilla = (semilla * 1103515245 + 12345) % 2147483648
    return semilla // 65536 % n

def seleccionar(datos, k, elegir):
    comparaciones = 0
    while True:
        pivote = datos[elegir(len(datos))]
        comparaciones += len(datos)
        menores = [x for x in datos if x < pivote]
        iguales = [x for x in datos if x == pivote]
        if k < len(menores):
            datos = menores
        elif k < len(menores) + len(iguales):
            return pivote, comparaciones
        else:
            k -= len(menores) + len(iguales)
            datos = [x for x in datos if x > pivote]

ordenados = list(range(600))
print("Primer elemento:", seleccionar(ordenados, 300, lambda n: 0))
for intento in range(4):
    print("Pivote al azar: ", seleccionar(ordenados, 300, azar))`,
observa:['Con la lista ordenada, el primer pivote descarta un solo elemento cada vez y hace más de cien mil comparaciones. Los pivotes al azar varían entre intentos y se quedan muy por debajo.']}],
ejercicios:[
{p:'Un test falla con probabilidad 1/4 como mucho en cada repetición. ¿Cuántas repeticiones hacen falta para que el error baje de uno entre un millón?',r:10,u:'repeticiones',pista:'4^{k} tiene que superar un millón.',sol:'4^{9} = 262.144 y 4^{10} = 1.048.576. Hacen falta 10.',py:'k=0\nwhile 0.25**k>=1e-6: k+=1\nprint(k)'},
{p:'En la ordenación rápida con pivotes al azar, ¿con qué probabilidad se comparan los elementos que acabarán en las posiciones 3 y 7?',r:.4,tol:.001,u:'',pista:'Solo se comparan si uno de los dos sale como pivote antes que cualquiera de los que quedan entre ellos.',sol:'Entre las posiciones 3 y 7 hay cinco elementos, contando los extremos. Dos de los cinco son buenos: 2/5 = 0,4.',py:'print(2/(7-3+1))'},
{p:'Usas muestreo de reserva sobre 10 líneas. ¿Con qué probabilidad queda la tercera?',r:.1,tol:.001,u:'',pista:'Multiplica 1/3 por 3/4, 4/5… hasta 9/10.',sol:'Entra con 1/3 y sobrevive con 3/4 · 4/5 · … · 9/10 = 3/10. El producto es 1/10.',py:'p=1/3\nfor i in range(4,11): p*=(i-1)/i\nprint(p)'}],
reto:{t:'Buscar un testigo',p:['Completa `testigo(n, a)`. Devuelve `True` si la base `a` demuestra que el número impar `n` es compuesto según Miller-Rabin.','Escribe n − 1 = d · 2^{s} con d impar. Calcula a^{d} mod n con `pow(a, d, n)`. No hay testigo si sale 1 o n − 1, o si aparece n − 1 al elevar al cuadrado hasta s − 1 veces.'],
plantilla:String.raw`def testigo(n, a):
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    # Calcula la potencia y repite los cuadrados
    pass`,
solucion:String.raw`def testigo(n, a):
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    x = pow(a, d, n)
    if x == 1 or x == n - 1:
        return False
    for _ in range(s - 1):
        x = x * x % n
        if x == n - 1:
            return False
    return True`,
casos:[['testigo(561, 2)','True'],['testigo(13, 2)','False'],['testigo(2047, 2)','False'],['testigo(2047, 3)','True'],['testigo(97, 5)','False'],['testigo(9, 2)','True']],
comentario:'2047 = 23 × 89 es compuesto y engaña a la base 2. Con la base 3 se descubre. Por eso se prueban varias bases al azar.'},
practica:['Las bibliotecas criptográficas generan primos grandes probando candidatos al azar con tests de este tipo. Una prueba completa sería más lenta y el error que queda es menor que el de un fallo del propio ordenador.','Varios lenguajes añaden un valor aleatorio a sus tablas hash. Así, quien envía datos a un servidor no puede preparar miles de claves que choquen entre sí y lo bloqueen.','En sistemas distribuidos se elige el servidor menos cargado entre dos tomados al azar. Es casi tan bueno como mirarlos todos y mucho más barato. Los reintentos también se separan con una espera aleatoria, como en [[18.02]].'],
errores:[
['Confundir azar en el algoritmo con azar en los datos','El tiempo esperado de un algoritmo aleatorizado vale para cualquier entrada. El caso medio de un algoritmo normal exige suponer cómo son las entradas.'],
['Repetir con la misma semilla','Si todas las repeticiones hacen las mismas tiradas, repetir no reduce el error.'],
['Generar claves con `random`','Es un generador previsible. Para secretos usa `secrets`.'],
['Decir que un número pasa el test y por tanto es primo','Es muy probable que lo sea. La afirmación segura es la contraria: si hay un testigo, es compuesto.']],
test:[
['¿Qué caracteriza a un algoritmo de Las Vegas?',['Siempre acierta y su tiempo varía','Su tiempo es fijo y puede fallar','Solo funciona con datos aleatorios'],0,'El azar afecta a lo que tarda y no al resultado.'],
['¿Por qué elegir el pivote al azar?',['Para que no exista una entrada mala fija','Para que las dos partes sean iguales','Para que el peor caso sea n log n'],0,'Una lista ordenada deja de ser un caso especialmente malo.'],
['Un test de error 1/2 en un solo sentido se repite 10 veces. ¿Cuál es el error?',['Menos de 0,001','Cerca de 0,05','Sigue siendo 1/2'],0,'1/2 elevado a 10 es 1/1024.'],
['Miller-Rabin encuentra un testigo para n. ¿Qué sabes?',['Que n es compuesto con seguridad','Que n es primo con mucha probabilidad','Que conviene repetir'],0,'El testigo es una prueba. El error solo puede darse al declarar primo un compuesto.'],
['En el muestreo de reserva, ¿con qué probabilidad se guarda la línea 20 al llegar?',['1/20','1/2','19/20'],0,'La línea i sustituye a la guardada con probabilidad 1/i.']],
fuentes:[['CP-Algorithms · Primality tests (inglés)','https://cp-algorithms.com/algebra/primality_tests.html'],['MIT 6.046J · Apuntes de Design and Analysis of Algorithms (inglés)','https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/']]
})

ampliar('25.08',{
minutos:70,
clave:'Para muchos problemas no se conoce un algoritmo exacto y rápido. Puedes aceptar una solución que nunca se aleje del óptimo más de un factor demostrado, o mejorar poco a poco una solución cualquiera sin garantía pero con buenos resultados.',
objetivos:['Calcular la razón entre una solución aproximada y la óptima.','Demostrar una garantía usando una cota inferior.','Mejorar una ruta con intercambios locales.','Explicar cómo el recocido simulado escapa de un óptimo local.'],
requiere:['12.08','13.10','25.02'],
abre:['25.10','30.09'],
desarrollo:[
{t:'Cuando el óptimo es demasiado caro',p:[
'Repartir trabajos entre máquinas, planificar rutas o elegir dónde poner antenas son problemas NP-difíciles. No se conoce un algoritmo que dé siempre el óptimo en tiempo polinómico, y muchos especialistas creen que no existe.',
'Aun así hay que tomar una decisión. Tienes tres salidas: resolver de forma exacta los casos pequeños, usar un **algoritmo de aproximación** con garantía o usar una **heurística** que suele ir bien.']},
{t:'Una garantía demostrada',p:[
'Un algoritmo de minimización tiene razón de aproximación ρ si su resultado nunca cuesta más de ρ veces el óptimo. ¿Cómo se demuestra algo así sin conocer el óptimo? Comparando con una cota que el óptimo tampoco puede superar.',
'Un ejemplo es el **cubrimiento de vértices**: elegir cruces donde poner cámaras para vigilar todas las calles. El algoritmo toma una calle sin vigilar, pone cámara en sus dos extremos y repite. Las calles elegidas no comparten cruces, y cualquier solución necesita al menos una cámara por cada una. El algoritmo pone dos. Nunca gasta más del doble.']},
{t:'Repartir carga entre máquinas',p:[
'Quieres repartir tareas entre m máquinas para acabar cuanto antes. Una regla sencilla ordena las tareas de mayor a menor y da cada una a la máquina menos cargada. Se conoce como LPT.',
'Hay dos cotas para el óptimo: no puede bajar de la carga media ni de la tarea más larga. Con ellas, Graham demostró que LPT no pasa de 4/3 del óptimo.']},
{t:'Búsqueda local',p:[
'La **búsqueda local** parte de una solución y prueba cambios pequeños. Si uno mejora, lo aplica y sigue. En una ruta se puede quitar un par de tramos y reconectar al revés el trozo central. Ese movimiento se llama **2-opt** y deshace los cruces.',
'Se detiene en un **óptimo local**: ningún cambio pequeño ayuda, aunque haya algo mucho mejor lejos. Lanzarla varias veces desde puntos distintos es un remedio barato.']},
{t:'Empeorar para mejorar',p:[
'El **recocido simulado** acepta a veces un cambio malo. La probabilidad depende de cuánto empeora y de una temperatura que baja con el tiempo. Al principio explora casi sin restricciones y al final se comporta como una búsqueda local.',
'Los algoritmos genéticos y la búsqueda tabú persiguen lo mismo por otros caminos. Ninguno garantiza lo cerca que estás del óptimo. Para saberlo necesitas una cota, por ejemplo la que da la programación lineal de [[25.09]].']}
],
formal:[
{n:'Razón de aproximación',f:'coste(A) ≤ ρ · óptimo',d:'Para problemas de minimizar, con ρ ≥ 1. Debe cumplirse en todas las entradas.'},
{n:'Cubrimiento de vértices',f:'ρ = 2',d:'Con el algoritmo que elige los dos extremos de cada arista sin cubrir.'},
{n:'Reparto LPT en m máquinas',f:'ρ = 4/3 − 1/(3m)',d:'Con dos máquinas, 7/6.'},
{n:'Ruta por el árbol mínimo',f:'árbol ≤ óptimo, ruta ≤ 2 · árbol',d:'Solo si ir directo nunca es más largo que dar un rodeo.'},
{n:'Aceptación en el recocido',f:'P = e^{−Δ/T}',d:'Δ es cuánto empeora el cambio y T la temperatura.'}],
ejemplo:{t:'El peor caso de LPT',p:[
'Hay dos máquinas y cinco tareas de 3, 3, 2, 2 y 2 horas. Sigue el reparto.'],
traza:{cab:['Tarea','Va a','Carga de la 1','Carga de la 2'],filas:[['3','Máquina 1','3','0'],['3','Máquina 2','3','3'],['2','Máquina 1','5','3'],['2','Máquina 2','5','5'],['2','Máquina 1','7','5']]},
fin:['LPT termina en 7 horas. Existe un reparto mejor: 3 + 3 en una máquina y 2 + 2 + 2 en la otra, 6 horas en ambas. Como la suma es 12, no se puede bajar de 6.',
'La razón es 7/6, justo la garantía de la fórmula para m = 2. Este ejemplo demuestra que la cota no se puede mejorar para este algoritmo.']},
codigo:[{t:'Deshacer cruces con 2-opt',p:['La ruta pasa por ocho puntos y vuelve al inicio. El programa invierte trozos mientras alguno acorte el recorrido.'],
src:String.raw`import math
puntos = [(0,0), (6,5), (1,4), (5,0), (3,6), (6,2), (0,2), (3,1)]

def largo(ruta):
    total = 0
    for i in range(len(ruta)):
        x1, y1 = puntos[ruta[i - 1]]
        x2, y2 = puntos[ruta[i]]
        total += math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2)
    return total

ruta = list(range(8))
print("Inicio", ruta, round(largo(ruta), 2))
mejora = True
while mejora:
    mejora = False
    for i in range(1, 7):
        for j in range(i + 1, 8):
            nueva = ruta[:i] + ruta[i:j + 1][::-1] + ruta[j + 1:]
            if largo(nueva) < largo(ruta) - 1e-9:
                ruta, mejora = nueva, True
                print("Cambio", ruta, round(largo(ruta), 2))`,
observa:['Cambia el orden inicial, por ejemplo con `ruta = [0, 4, 2, 6, 1, 3, 5, 7]`. Puede terminar en otra ruta. Quédate con la mejor de varios intentos.']}],
ejercicios:[
{p:'Repartes con LPT tareas de 5, 4, 3, 3 y 3 horas entre dos máquinas. ¿Cuándo termina la última?',r:10,u:'horas',pista:'Cada tarea va a la máquina que menos carga tiene en ese momento.',sol:['5 | 4, después 5 | 7, 8 | 7 y 8 | 10. Termina en 10.','El óptimo es 9: 5 + 4 en una y 3 + 3 + 3 en la otra.'],py:'c=[0,0]\nfor t in [5,4,3,3,3]:\n    i=c.index(min(c));c[i]+=t\nprint(max(c))'},
{p:'Una calle recta tiene seis cruces en fila y cinco tramos. El algoritmo de las cámaras elige los tramos 1, 3 y 5. ¿Cuántas cámaras pone y cuántas bastaban? Escribe las dos cifras seguidas.',r:'63',u:'',pista:'Pone dos por tramo elegido.',sol:'Pone 6. Bastan 3, por ejemplo en los cruces 2, 4 y 5. No se puede con menos, porque los tramos 1, 3 y 5 no comparten cruces.',py:String.raw`from itertools import combinations
e=[(i,i+1) for i in range(5)]
k=min(k for k in range(7) for s in combinations(range(6),k) if all(a in s or b in s for a,b in e))
print("6"+str(k))`},
{p:'En un recocido simulado, un cambio empeora la solución en 2 y la temperatura es 4. ¿Con qué probabilidad se acepta? Redondea a tres decimales.',r:.607,tol:.001,u:'',pista:'Calcula e elevado a −2/4.',sol:'e^{−0,5} ≈ 0,607. Con temperatura 1 sería 0,135 y con 0,2 casi cero.',py:'import math\nprint(round(math.exp(-0.5),3))'}],
reto:{t:'Reparto y garantía',p:['Completa `reparto(tareas, m)`. Aplica LPT y devuelve la pareja `(fin, cota)`. `fin` es la carga de la máquina más ocupada. `cota` es el mínimo que ningún reparto puede mejorar: el mayor entre la tarea más larga y la media redondeada hacia arriba.','Los tiempos son enteros positivos. Sin tareas, devuelve `(0, 0)`.'],
plantilla:String.raw`def reparto(tareas, m):
    cargas = [0] * m
    # Ordena, reparte y calcula la cota
    return None`,
solucion:String.raw`def reparto(tareas, m):
    if not tareas:
        return (0, 0)
    cargas = [0] * m
    for t in sorted(tareas, reverse=True):
        i = cargas.index(min(cargas))
        cargas[i] += t
    media = (sum(tareas) + m - 1) // m
    return (max(cargas), max(max(tareas), media))`,
casos:[['reparto([3, 3, 2, 2, 2], 2)','(7, 6)'],['reparto([], 3)','(0, 0)'],['reparto([9, 1, 1], 3)','(9, 9)'],['reparto([2, 4, 6], 1)','(12, 12)'],['reparto([1, 1, 1, 1, 1], 2)','(3, 3)']],
comentario:'Si `fin` coincide con `cota`, sabes que el reparto es óptimo sin buscar más. Si no, el óptimo está entre los dos.'},
practica:['Las empresas de reparto usan heurísticas de búsqueda local con reglas propias: horarios, capacidad de los vehículos o descansos. Rara vez persiguen el óptimo, porque los datos cambian antes de que termine el cálculo.','Una solución sin cota deja una duda: no sabes si merece la pena seguir. Calcular un límite, aunque sea flojo, permite decir que estás como mucho a un 3 % y parar.','Compara siempre con algo simple. Si un algoritmo genético complicado mejora un 0,5 % a la regla voraz, quizá no compense mantenerlo.'],
errores:[
['Medir la razón con un solo ejemplo','La garantía habla de todas las entradas. Un ejemplo bueno no la demuestra. Un ejemplo malo sí puede desmentirla.'],
['Aplicar la cota del árbol a cualquier distancia','La ruta que recorre el árbol mínimo solo está garantizada si se cumple la desigualdad triangular. Con precios de vuelos puede fallar.'],
['Llamar óptimo a un óptimo local','Que ningún cambio pequeño mejore no dice nada de soluciones lejanas.'],
['Enfriar demasiado deprisa','El recocido se queda atrapado como una búsqueda local corriente. Hay que darle tiempo a temperaturas intermedias.']],
test:[
['Un algoritmo de minimización tiene razón 2. ¿Qué significa?',['Que su coste nunca supera el doble del óptimo','Que su coste es siempre el doble del óptimo','Que encuentra el óptimo la mitad de las veces'],0,'Es una garantía sobre el resultado en todas las entradas.'],
['¿Cómo se demuestra una razón sin conocer el óptimo?',['Con una cota que el óptimo no puede mejorar','Con el peor resultado de muchos ejemplos','Con la media de varias ejecuciones'],0,'En las cámaras, la cota es el número de tramos elegidos que no comparten cruces.'],
['¿Qué es un óptimo local?',['Una solución que ningún cambio pequeño mejora','La mejor de todas las soluciones posibles','La primera solución que es válida'],0,'Puede haber soluciones mejores fuera de su vecindad.'],
['¿Qué ocurre en el recocido simulado cuando la temperatura es casi cero?',['Se aceptan casi todos los cambios','Casi solo se aceptan mejoras','Se reinicia la búsqueda'],1,'El exponente se vuelve muy negativo y la probabilidad de aceptar un empeoramiento casi desaparece.'],
['LPT termina en 20 horas y la cota inferior es 20. ¿Qué sabes?',['Que el reparto es óptimo','Que falta por repartir una tarea','Nada, porque LPT es aproximado'],0,'Ningún reparto baja de la cota y este la alcanza.']],
fuentes:[['CP-Algorithms · Simulated Annealing (inglés)','https://cp-algorithms.com/num_methods/simulated_annealing.html'],['MIT 6.046J · Apuntes, con una lección de algoritmos de aproximación (inglés)','https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/']]
})

ampliar('25.09',{
minutos:75,
clave:'Si el objetivo y los límites se escriben con sumas y multiplicaciones por números fijos, la mejor decisión está en una esquina de la región posible. Además, el cálculo dice cuánto ganarías con una unidad más de cada recurso.',
objetivos:['Traducir un problema de recursos a variables, objetivo y restricciones.','Resolver un caso de dos variables mirando los vértices.','Interpretar un precio sombra.','Reconocer problemas imposibles, no acotados y no lineales.'],
requiere:['02.04','02.09','25.05'],
abre:['25.10','29.07'],
desarrollo:[
{t:'Decidir con recursos limitados',p:[
'Un taller monta dos modelos de bicicleta. Con el urbano gana 40 euros y con el infantil, 30. Los dos necesitan una hora de montaje. En pintura, el urbano ocupa dos horas y el infantil una. Esta semana hay 40 horas de montaje y 60 de pintura. ¿Cuántas de cada tipo conviene hacer?',
'Un **programa lineal** tiene tres partes. Las **variables** son lo que decides: x urbanas, y infantiles. El **objetivo** es lo que maximizas: 40x + 30y. Las **restricciones** son los límites: x + y ≤ 40, 2x + y ≤ 60, y ninguna cantidad negativa.']},
{t:'La respuesta está en una esquina',p:[
'Cada restricción parte el plano en dos y permite un lado. Lo que queda es un polígono, la **región factible**. Todas las parejas (x, y) con la misma ganancia forman una recta. Al subir la ganancia, la recta se desplaza sin girar.',
'El último punto que toca antes de salir de la región es un vértice, o un lado entero si la recta es paralela a él. Por eso basta con mirar los vértices.',
'Con dos variables se hace a mano. Con cientos, el número de vértices es enorme. El método **símplex** va de un vértice a otro vecino mejor hasta que ninguno mejora. Los métodos de **punto interior** avanzan por dentro de la región. Los programas actuales resuelven casos con millones de variables.']},
{t:'El precio de un recurso',p:[
'¿Cuánto pagarías por una hora más de montaje? El **problema dual** responde. Asigna a cada recurso un precio, el **precio sombra**, que mide cuánto mejora el objetivo por unidad extra.',
'En el óptimo, el valor de los recursos a esos precios es igual a la ganancia. Un recurso que sobra tiene precio cero, porque otra unidad no cambiaría nada. El precio vale para cambios pequeños. Si amplías mucho, otra restricción pasa a mandar.']},
{t:'Casos sin respuesta',p:[
{lista:['**Imposible.** Las restricciones se contradicen y la región está vacía.','**No acotado.** El objetivo puede crecer sin límite. Casi siempre falta una restricción en el modelo.','**No lineal.** Aparecen productos de variables o descuentos por cantidad. Hace falta reformularlo o usar otro tipo de método.']},
'Tampoco sirve directamente si las variables tienen que ser enteras. Fabricar 12,5 bicicletas puede no tener sentido. Eso cambia el problema por completo y es el tema de [[25.10]].']}
],
formal:[
{n:'Forma habitual',f:'máx c·x, con A x ≤ b, x ≥ 0',d:'c son las ganancias, A el consumo de recursos y b lo disponible.'},
{n:'Vértice',f:'punto factible donde se cruzan n restricciones independientes',d:'n es el número de variables.'},
{n:'Problema dual',f:'mín b·y, con A^{T} y ≥ c, y ≥ 0',d:'Cada variable y es el precio de un recurso.'},
{n:'Dualidad fuerte',f:'máx c·x = mín b·y',d:'Se cumple cuando existe un óptimo finito. El dual sirve de comprobante.'},
{n:'Holgura complementaria',f:'y_{i} · (b_{i} − (A x)_{i}) = 0',d:'Si sobra un recurso, su precio es cero.'}],
ejemplo:{t:'La semana del taller',p:[
'La región tiene cuatro vértices. Tres están en los ejes y el cuarto donde se cruzan las dos restricciones: x + y = 40 y 2x + y = 60. Al restar sale x = 20 y por tanto y = 20.'],
traza:{cab:['Vértice (x, y)','Montaje usado','Pintura usada','Ganancia'],filas:[['(0, 0)','0','0','0'],['(30, 0)','30','60','1.200'],['(0, 40)','40','40','1.200'],['(20, 20)','40','60','1.400']]},
fin:['Conviene montar 20 de cada tipo y ganar 1.400 euros. Ninguno de los dos recursos sobra.',
'Para los precios sombra se resuelve u + 2v = 40 y u + v = 30, donde u es la hora de montaje y v la de pintura. Sale u = 20 y v = 10. Comprobación: 40 × 20 + 60 × 10 = 1.400. Una hora extra de montaje vale 20 euros, siempre que puedas aprovecharla.']},
codigo:[{t:'Recorrer los vértices',p:['El programa cruza las restricciones de dos en dos, descarta los puntos que incumplen alguna y se queda con el mejor. Solo sirve para dos variables, pero deja ver la idea.'],
src:String.raw`def resolver(objetivo, restricciones):
    # Cada restricción (a, b, c) significa a*x + b*y <= c
    todas = restricciones + [(-1, 0, 0), (0, -1, 0)]
    mejor = None
    for i in range(len(todas)):
        for j in range(i):
            a1, b1, c1 = todas[i]
            a2, b2, c2 = todas[j]
            det = a1 * b2 - a2 * b1
            if det == 0:
                continue
            x = (c1 * b2 - c2 * b1) / det
            y = (a1 * c2 - a2 * c1) / det
            if all(a * x + b * y <= c + 1e-9 for a, b, c in todas):
                valor = objetivo[0] * x + objetivo[1] * y
                if mejor is None or valor > mejor[0] + 1e-9:
                    mejor = (valor, x, y)
    return mejor

base = resolver((40, 30), [(1, 1, 40), (2, 1, 60)])
print(f"Ganancia {base[0]:.0f} con {base[1]:.0f} y {base[2]:.0f}")
for nombre, r in [("montaje", [(1, 1, 41), (2, 1, 60)]),
                  ("pintura", [(1, 1, 40), (2, 1, 61)])]:
    mas = resolver((40, 30), r)
    print(f"Una hora más de {nombre}: +{mas[0] - base[0]:.0f}")`,
observa:['Sube la ganancia del modelo urbano a 70. El óptimo salta al vértice (30, 0) y sobra montaje. Vuelve a mirar cuánto vale entonces una hora de montaje.']}],
ejercicios:[
{p:'Maximiza 3x + 2y con x + y ≤ 4, x + 3y ≤ 6, x ≤ 3 y variables no negativas. ¿Cuál es el valor máximo?',r:11,u:'',pista:'Prueba el vértice donde x = 3.',sol:'Con x = 3 queda y ≤ 1 por las dos primeras. En (3, 1) el valor es 9 + 2 = 11. En (3, 0) es 9 y en (0, 2), 4.',py:'print(max(3*x/60+2*y/60 for x in range(181) for y in range(241) if x+y<=240 and x+3*y<=360))'},
{p:'En el taller, el montaje vale 20 euros la hora. Una empresa te ofrece 3 horas extra a 15 euros cada una. ¿Cuánto ganas en total si aceptas?',r:15,u:'euros',pista:'Compara lo que aporta con lo que cuesta.',sol:['Con 43 horas, el cruce es x = 17, y = 26, con ganancia 680 + 780 = 1.460. Son 60 más.','Pagas 45, así que ganas 15.'],py:'x=60-43;y=43-x\nprint(40*x+30*y-1400-45)'},
{p:'Maximiza 5x + 4y con 6x + 4y ≤ 24 y x + 2y ≤ 6, sin exigir enteros. ¿Cuál es el valor máximo?',r:21,u:'',pista:'Resuelve el cruce de las dos rectas.',sol:'Se cruzan en x = 3, y = 1,5. El valor es 15 + 6 = 21. Guarda este número para la ficha siguiente.',py:'print(max(5*x/20+4*y/20 for x in range(81) for y in range(61) if 6*x+4*y<=480 and x+2*y<=120))'}],
reto:{t:'Comprobar un plan',p:['Completa `revisar(plan, consumo, disponible)`. `plan` es la cantidad de cada producto, `consumo[i][j]` lo que gasta el producto j del recurso i y `disponible[i]` lo que hay.','Devuelve la lista de lo que sobra de cada recurso. Si el plan es imposible, o tiene cantidades negativas, devuelve `None`.'],
plantilla:String.raw`def revisar(plan, consumo, disponible):
    # Calcula el gasto de cada recurso
    return "pendiente"`,
solucion:String.raw`def revisar(plan, consumo, disponible):
    if any(x < 0 for x in plan):
        return None
    sobra = []
    for fila, tope in zip(consumo, disponible):
        gasto = sum(c * x for c, x in zip(fila, plan))
        if gasto > tope:
            return None
        sobra.append(tope - gasto)
    return sobra`,
casos:[['revisar([20, 20], [[1, 1], [2, 1]], [40, 60])','[0, 0]'],['revisar([30, 0], [[1, 1], [2, 1]], [40, 60])','[10, 0]'],['revisar([30, 10], [[1, 1], [2, 1]], [40, 60])','None'],['revisar([-1, 0], [[1, 1]], [5])','None'],['revisar([0, 0], [[3, 2]], [7])','[7]']],
comentario:'Los recursos con sobrante cero son los que limitan el plan. Son los candidatos a tener un precio sombra positivo.'},
practica:['La programación lineal se usa para mezclar combustibles, planificar producción, comprar energía o diseñar dietas. El trabajo difícil suele ser conseguir datos fiables y escribir bien las restricciones.','Resuelve con una biblioteca. En Python tienes `scipy.optimize.linprog`, OR-Tools o PuLP. Escribe el modelo con nombres claros, porque alguien tendrá que revisarlo.','Enseña los precios sombra junto al resultado. A quien decide le interesa saber qué recurso conviene ampliar, y suele aportar más que la cifra óptima.'],
errores:[
['Olvidar que las cantidades no son negativas','El resultado puede ser fabricar −5 unidades de un producto. Escribe esas restricciones siempre.'],
['Mezclar unidades','Si una restricción va en horas y los datos en minutos, el programa dará una respuesta absurda sin avisar.'],
['Extender el precio sombra demasiado lejos','Vale mientras no cambie el conjunto de restricciones que mandan. Para cambios grandes, vuelve a resolver.'],
['Redondear la solución para obtener enteros','El punto redondeado puede incumplir una restricción o quedar lejos del mejor entero.']],
test:[
['¿Dónde se encuentra siempre algún óptimo, si existe y la región tiene vértices?',['En un vértice','En el centro de la región','En el origen'],0,'La recta de ganancia abandona la región por un vértice o por un lado, que también tiene vértices.'],
['Un recurso sobra en el plan óptimo. ¿Cuál es su precio sombra?',['Cero','El que cueste en el mercado','Negativo'],0,'Tener una unidad más no cambiaría el resultado.'],
['El programa responde que el problema no está acotado. ¿Qué revisas primero?',['Si falta una restricción','Si hay demasiadas variables','Si los números son enteros'],0,'En un problema real las ganancias no son infinitas. Casi siempre falta un límite en el modelo.'],
['¿Cuál de estas expresiones no es lineal en x e y?',['3x + 2y','x · y','x − 5y'],1,'Multiplica dos variables entre sí.'],
['El plan gana 1.400 y los recursos, a los precios del dual, también valen 1.400. ¿Qué indica?',['Que el plan es óptimo','Que conviene comprar más','Que no sobra nada'],0,'El dual es una cota superior de la ganancia. Si se igualan, los dos son óptimos.']],
fuentes:[['Google OR-Tools · Solving an LP Problem (inglés)','https://developers.google.com/optimization/lp/lp_example'],['MIT 15.053 · Apuntes de Optimization Methods in Management Science (inglés)','https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/pages/lecture-notes/']]
})

ampliar('25.10',{
minutos:75,
clave:'Pedir respuestas enteras vuelve difícil un problema lineal. Ramificación y poda lo resuelve partiendo el problema en trozos y descartando los que, según una cota rápida, no pueden mejorar lo mejor que ya tienes.',
objetivos:['Explicar por qué redondear no sirve.','Modelar decisiones de sí o no con variables binarias.','Seguir un árbol de ramificación y justificar cada poda.','Interpretar la diferencia entre la mejor solución y la cota.'],
requiere:['12.10','25.08','25.09'],
abre:['30.10'],
desarrollo:[
{t:'Medio camión no existe',p:[
'En [[25.09]] las cantidades podían tener decimales. Muchas decisiones no los admiten: cuántos camiones alquilar, qué proyectos aprobar, qué turno hace cada persona. Un **programa entero** es un programa lineal con variables que deben ser enteras.',
'Lo primero que se ocurre es resolver sin esa condición y redondear. Puede dar un punto que incumple un límite, o uno permitido que está lejos del mejor.']},
{t:'Variables de sí o no',p:[
'Las variables que solo valen 0 o 1 permiten escribir decisiones lógicas.',
{lista:['Elegir como mucho uno entre tres proyectos: a + b + c ≤ 1.','Si haces B tienes que hacer A: b ≤ a.','Pagar un coste fijo de 500 si produces algo: suma 500z al coste y exige x ≤ M·z, donde M es un tope de producción.']},
'Conviene que M sea lo más pequeño posible. Con un tope exagerado, la versión sin enteros deja z casi en cero y sus cotas no ayudan.']},
{t:'Una cota gratis',p:[
'Si quitas la condición de enteros obtienes la **relajación lineal**. Tiene más soluciones permitidas, así que su óptimo es igual o mejor que el entero. Al maximizar, da un techo.',
'Ese techo es la clave del método. Si la relajación de una rama llega a 18 y ya tienes una solución entera de 20, nada de esa rama interesa.']},
{t:'Ramificar y podar',p:[
{pasos:[
['Relaja','Resuelve sin exigir enteros. Si sale entero, esa rama está terminada.'],
['Ramifica','Elige una variable con decimales, por ejemplo y = 1,5. Crea dos problemas: uno con y ≤ 1 y otro con y ≥ 2. No se pierde ningún entero.'],
['Poda','Descarta una rama si es imposible, si su solución ya es entera o si su cota no supera a la mejor conocida.']]},
'Se parece a la vuelta atrás de [[12.10]], con una cota que permite cortar mucho antes. Encontrar pronto una buena solución ayuda, porque con ella se descartan más ramas. Por eso los programas empiezan con heurísticas como las de [[25.08]].']},
{t:'Parar a tiempo',p:[
'El problema es NP-difícil y el árbol puede ser enorme. En la práctica se detiene cuando la diferencia entre la mejor solución y la mejor cota pendiente es pequeña. Si tienes 980 y la cota es 1.000, sabes que como mucho pierdes 20.']}
],
formal:[
{n:'Programa entero',f:'máx c·x, con A x ≤ b, x ≥ 0, x entero',d:'Si solo algunas variables son enteras se llama entero mixto.'},
{n:'Relajación',f:'óptimo entero ≤ óptimo relajado',d:'Al maximizar. Al minimizar, la desigualdad se invierte.'},
{n:'Ramificación',f:'x ≤ ⌊v⌋ o bien x ≥ ⌊v⌋ + 1',d:'v es el valor decimal de x en la relajación. Entre los dos trozos caben todos los enteros.'},
{n:'Diferencia relativa',f:'(cota − mejor) / |mejor|',d:'Se conoce como gap. Cero significa óptimo demostrado.'}],
ejemplo:{t:'Un árbol completo',p:[
'Maximiza 5x + 4y con 6x + 4y ≤ 24 y x + 2y ≤ 6, ahora con x e y enteros. La relajación da x = 3, y = 1,5 y valor 21.',
'Si redondeas hacia arriba obtienes (3, 2), que gasta 26 y no está permitido. Hacia abajo, (3, 1) vale 19.'],
traza:{cab:['Rama','Relajación','Cota','Decisión'],filas:[['Raíz','x = 3, y = 1,5','21','Ramifica en y'],['y ≥ 2','x = 2, y = 2','18','Entera. Mejor hasta ahora: 18'],['y ≤ 1','x = 3,33, y = 1','20,67','Ramifica en x'],['y ≤ 1, x ≤ 3','x = 3, y = 1','19','Entera. Mejor: 19'],['y ≤ 1, x ≥ 4','x = 4, y = 0','20','Entera. Mejor: 20']]},
fin:['No quedan ramas y el óptimo es 20, con x = 4 e y = 0. No se parece al punto relajado ni a ninguno de sus redondeos.',
'Hay un atajo. Los coeficientes del objetivo son enteros, así que el valor también lo es. Una cota de 20,67 equivale a 20 y permite parar en cuanto aparece una solución de 20.']},
codigo:[{t:'La mochila con poda',p:['Cada objeto se coge o se deja. La cota llena lo que queda con los objetos más rentables y admite una fracción del último. El programa cuenta cuántos nodos visita.'],
src:String.raw`objetos = [(60, 10), (100, 20), (120, 30), (75, 15), (40, 12),
           (90, 25), (30, 8), (55, 14), (20, 7), (85, 22)]
objetos.sort(key=lambda o: -o[0] / o[1])
capacidad = 60

def cota(i, queda, valor):
    while i < len(objetos) and objetos[i][1] <= queda:
        valor += objetos[i][0]
        queda -= objetos[i][1]
        i += 1
    if i < len(objetos):
        valor += objetos[i][0] * queda / objetos[i][1]
    return valor

def buscar(podar):
    mejor, nodos = 0, 0
    pila = [(0, capacidad, 0)]
    while pila:
        i, queda, valor = pila.pop()
        nodos += 1
        mejor = max(mejor, valor)
        if i == len(objetos):
            continue
        if podar and cota(i, queda, valor) <= mejor:
            continue
        v, p = objetos[i]
        pila.append((i + 1, queda, valor))
        if p <= queda:
            pila.append((i + 1, queda - p, valor + v))
    return mejor, nodos

print("Cota inicial:", round(cota(0, capacidad, 0), 1))
print("Sin poda (valor, nodos):", buscar(False))
print("Con poda (valor, nodos):", buscar(True))`,
observa:['Las dos búsquedas dan el mismo valor. Cambia el orden de los objetos quitando el signo menos de la clave de ordenación: la cota deja de ser válida y la poda puede perder el óptimo.']}],
ejercicios:[
{p:'Una mochila admite 50 kg. Los objetos valen 60, 100 y 120 y pesan 10, 20 y 30. Sin partirlos, ¿cuál es el valor máximo?',r:220,u:'',pista:'Prueba a dejar fuera el más rentable por kilo.',sol:'Los dos últimos pesan 50 y valen 220. Coger primero el más rentable, el de 10 kg, lleva a 160 o 180.',py:String.raw`from itertools import combinations
o=[(60,10),(100,20),(120,30)]
print(max(sum(v for v,p in s) for k in range(4) for s in combinations(o,k) if sum(p for v,p in s)<=50))`},
{p:'En esa mochila, la relajación permite partir objetos y da 240. ¿Cuál es la diferencia relativa entre la cota y el óptimo, en porcentaje? Usa un decimal.',r:9.1,tol:.05,u:'%',pista:'Divide la diferencia entre el valor de la mejor solución.',sol:'(240 − 220) / 220 = 0,0909, un 9,1 %.',py:'print(round((240-220)/220*100,1))'},
{p:'Un problema tiene 30 variables de sí o no. Si pruebas un millón de combinaciones por segundo, ¿cuántos minutos tardas en verlas todas? Redondea al entero.',r:18,u:'minutos',pista:'Son 2^{30} combinaciones.',sol:'2^{30} = 1.073.741.824. Son unos 1.074 segundos, casi 18 minutos. Con 40 variables serían más de 12 días.',py:'print(round(2**30/1e6/60))'}],
reto:{t:'La cota de la mochila',p:['Completa `cota(objetos, capacidad)`. Cada objeto es `(valor, peso)` con peso positivo. Devuelve el valor máximo si se pueden partir.','Los objetos llegan desordenados.'],
plantilla:String.raw`def cota(objetos, capacidad):
    # Empieza por los de mayor valor por kilo
    pass`,
solucion:String.raw`def cota(objetos, capacidad):
    total = 0
    for valor, peso in sorted(objetos, key=lambda o: -o[0] / o[1]):
        if peso <= capacidad:
            total += valor
            capacidad -= peso
        else:
            total += valor * capacidad / peso
            break
    return total`,
casos:[['cota([(120, 30), (60, 10), (100, 20)], 50)','240'],['cota([(10, 4)], 2)','5'],['cota([(10, 4), (7, 1)], 10)','17'],['cota([], 5)','0'],['cota([(8, 2)], 0)','0']],
comentario:'Con objetos divisibles, el método voraz es exacto. Por eso sirve como cota rápida del problema con objetos enteros.'},
practica:['La programación entera planifica turnos, rutas, horarios escolares y cortes de material. Los programas comerciales y libres combinan ramificación con cortes, que son restricciones añadidas para acercar la relajación a los enteros.','Dos modelos correctos del mismo problema pueden tardar segundos u horas. Suele ayudar que la relajación quede ajustada y que se rompan las simetrías, por ejemplo exigiendo que el camión 1 lleve al menos tanto como el 2.','Decide antes cuánto vale el óptimo exacto. Si los datos tienen un error del 5 %, parar con una diferencia del 1 % es razonable.'],
errores:[
['Redondear la relajación','El resultado puede ser imposible. En el ejemplo, ni siquiera el redondeo permitido era el mejor.'],
['Podar comparando al revés','Al maximizar se descarta una rama si su cota es menor o igual que la mejor solución. Al minimizar, si es mayor o igual.'],
['Usar una cota que no lo es','Si la estimación puede quedar por debajo del valor real de la rama, la poda elimina soluciones buenas.'],
['Elegir una M enorme','La relajación se vuelve inútil y aparecen errores de redondeo. Usa el tope real de la variable.']],
test:[
['Al maximizar, ¿qué da la relajación lineal?',['Un techo para el óptimo entero','Un suelo para el óptimo entero','El óptimo entero'],0,'Tiene más soluciones permitidas, así que no puede ser peor.'],
['Tienes una solución de 50 y una rama con cota 48, maximizando. ¿Qué haces?',['La podas','La ramificas','Cambias la solución por 48'],0,'Nada de esa rama supera los 48.'],
['¿Cómo escribes que el proyecto B exige hacer A, con variables 0 y 1?',['b ≤ a','a ≤ b','a + b = 1'],0,'Si b vale 1, a tiene que valer 1. Si b vale 0, a queda libre.'],
['La relajación da x = 2,7. ¿Qué dos ramas creas?',['x ≤ 2 y x ≥ 3','x = 2 y x = 3','x ≤ 3 y x ≥ 3'],0,'Fijar solo 2 y 3 descartaría sin motivo otros enteros.'],
['El programa se detiene con una diferencia del 2 %. ¿Qué garantiza?',['Que el óptimo supera a tu solución en un 2 % como mucho','Que tu solución incumple un 2 % de los límites','Que falta por explorar el 2 % de las ramas'],0,'La cota limita cuánto se puede mejorar todavía.']],
fuentes:[['MIT 15.053 · Integer programming techniques, branch and bound (inglés)','https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/resources/mit15_053s13_lec12/'],['Google OR-Tools · Solving a MIP Problem (inglés)','https://developers.google.com/optimization/mip/mip_example']]
})
