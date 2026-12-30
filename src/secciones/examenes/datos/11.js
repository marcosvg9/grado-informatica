dato('11',{
test:[
['11.01','Un array dinámico duplica su capacidad al llenarse y empieza en 1. Tras añadir 1.000 elementos, ¿cuántas casillas quedan sin usar?',['24','0','1.000','488'],'La capacidad pasa por 1, 2, 4… hasta 1.024. Sobran 24.'],
['11.01','Borras de una lista de n elementos los que no cumplen una condición, uno a uno con `del`. ¿Qué coste tiene en el peor caso, y cómo mejora?',['Cuadrático, y lineal creando otra lista','Lineal, y constante con `pop`','n log n, y lineal ordenando antes','Cuadrático, y no se puede mejorar'],'Cada `del` desplaza los siguientes. Construir una lista con los que se quedan los copia una sola vez.'],
['11.02',['¿Qué muestra?',{codigo:'m = [[0] * 2] * 3\nm[0][0] = 9\nprint(m[2][0])'}],['9','0','Un error','[9, 0]'],'Las tres filas son la misma lista. Hay que crearlas por separado con una comprensión.'],
['11.02','En C, una función devuelve la dirección de una variable local. ¿Qué problema hay?',['La memoria ya no le pertenece al salir','La dirección siempre es cero','El valor se copia dos veces','El compilador la convierte en global'],'El marco de la función desaparece y otra llamada puede pisar esa zona. El fallo aparece más tarde y en otro sitio.'],
['11.03','Quieres saber si una lista enlazada tiene un ciclo usando memoria constante. ¿Qué técnica usas?',['Dos punteros, uno al doble de velocidad','Guardar los nodos vistos en un conjunto','Recorrerla dos veces seguidas','Contar los nodos hasta el final'],'Si hay ciclo, el rápido alcanza al lento. El conjunto también funciona, pero ocupa memoria proporcional a los nodos.'],
['11.03','Una caché LRU mueve un elemento cualquiera al frente en tiempo constante. ¿Qué dos estructuras combina?',['Tabla hash y lista doblemente enlazada','Array ordenado y pila','Montículo y cola','Lista enlazada simple y árbol'],'La tabla localiza el nodo y la lista doble lo desengancha sin buscar al anterior.'],
['11.04','Un algoritmo recursivo agota la pila de llamadas con datos grandes. ¿Qué transformación lo arregla conservando el recorrido?',['Un bucle con una pila propia','Una cola en lugar de la recursión','Dividir los datos entre dos funciones','Pasar los datos por valor'],'La pila propia vive en la memoria general, que es mucho mayor. Una cola cambiaría el orden de visita.'],
['11.04','Buscas para cada día de una lista de temperaturas el siguiente día más cálido. ¿Qué estructura lo resuelve en una pasada?',['Una pila con los días que aún esperan','Una cola con los días ya resueltos','Un montículo de temperaturas','Una tabla hash por temperatura'],'Cada día nuevo resuelve a los más fríos que están en la cima. Cada uno entra y sale una vez.'],
['11.05','Implementas una cola con dos pilas, una de entrada y otra de salida. ¿Cuál es el coste amortizado de desencolar?',['Constante','Lineal','Logarítmico','Cuadrático'],'Cada elemento se mueve como mucho una vez de una pila a otra. Una operación suelta puede ser cara y el promedio no.'],
['11.05','Una cola circular de 8 casillas tiene el frente en 6 y 4 elementos. ¿En qué casilla entra el siguiente?',['2','10','4','0'],'(6 + 4) mód 8 = 2. Los elementos ocupan 6, 7, 0 y 1.'],
['11.06','Un atacante envía miles de claves que caen en la misma cubeta. ¿Qué le pasa a la tabla?',['Cada búsqueda pasa a costar O(n)','La tabla pierde claves','El factor de carga supera 1 y falla','Las claves se ordenan'],'Es el peor caso. Muchos lenguajes mezclan una semilla secreta en la función hash para que no se pueda preparar.'],
['11.06','Una tabla con direccionamiento abierto borra una clave dejando la casilla vacía sin más. ¿Qué se rompe?',['La búsqueda de claves que saltaron esa casilla','El recuento de cubetas','La función hash de las demás claves','La inserción de claves nuevas'],'La búsqueda se detiene en la primera casilla vacía. Por eso se deja una marca de borrado.'],
['11.07','Un árbol de búsqueda tiene 1.000 claves. ¿Qué alturas puede tener, contando aristas?',['De 9 a 999','De 10 a 100','Siempre 9','De 31 a 1.000'],'Lleno por niveles caben 1.023 nodos con altura 9. En forma de cadena hay 999 aristas.'],
['11.07','Buscas en un árbol de búsqueda todas las claves entre 40 y 60. ¿Qué se puede evitar?',['El subárbol izquierdo de un nodo menor que 40','El subárbol derecho de un nodo menor que 40','Los dos subárboles de un nodo igual a 50','Nada, hay que recorrerlo entero'],'A la izquierda de un nodo menor que 40 todo es aún menor. A su derecha sí puede haber claves del intervalo.'],
['11.08','Insertas las claves de 1 a 7 en orden en un AVL. ¿Qué altura tiene, contando aristas?',['2','6','3','1'],'Las rotaciones lo dejan completo: 4 en la raíz, 2 y 6 debajo, y las demás como hojas.'],
['11.08','¿Por qué una base de datos usa árboles B con cientos de claves por nodo y no un AVL?',['Porque reduce el número de lecturas de disco','Porque hace menos comparaciones en total','Porque el AVL no admite claves repetidas','Porque los árboles B no se reequilibran'],'Cada nodo ocupa una página de disco. Con 200 claves por nodo, tres o cuatro niveles alcanzan millones de filas.'],
['11.09','¿Cuál de estas listas es un montículo mínimo?',['[1, 4, 2, 9, 5, 3]','[1, 4, 6, 3, 5, 9]','[2, 1, 3, 4, 5, 6]','[1, 3, 2, 2, 5, 4]'],'Se comprueba que cada padre i no supera a sus hijos 2i + 1 y 2i + 2. En la segunda, el 4 tiene un hijo 3.'],
['11.09','¿Qué operación es lenta en un montículo mínimo?',['Encontrar el máximo','Encontrar el mínimo','Insertar un elemento','Extraer el mínimo'],'El máximo está en alguna de las hojas, que son la mitad de los elementos, y hay que mirarlas todas.'],
['11.10','Un grafo dirigido tiene 5.000 vértices y 20.000 aristas. ¿Cuántas celdas usa la matriz y cuántas entradas las listas?',['25 millones y 20.000','20.000 y 5.000','25 millones y 40.000','10.000 y 20.000'],'La matriz reserva V^{2} celdas. En un grafo dirigido, cada arista aparece en una sola lista.'],
['11.10','Con listas de adyacencia de un grafo dirigido, ¿qué pregunta obliga a recorrerlo entero?',['Quién apunta a un vértice dado','A quién apunta un vértice dado','Cuántas aristas salen de un vértice','Si un vértice no tiene salidas'],'Las listas guardan las salidas. Si se pregunta mucho por las entradas, conviene guardar también el grafo invertido.']
],
problemas:[
{f:'11.04',p:'¿Cuánto vale la expresión postfija 5 1 2 + 4 * + 3 −?',r:14,sol:'1 + 2 = 3, 3 · 4 = 12, 5 + 12 = 17 y 17 − 3 = 14.',py:'print(5+(1+2)*4-3)'},
{f:'11.07',p:'Insertas en un árbol de búsqueda vacío 50, 30, 70, 20, 40, 35 y 45. ¿Cuál es su altura, contando aristas?',r:3,sol:'El camino más largo es 50, 30, 40 y 35 (o 45), con 3 aristas.',py:'t={}\nh=0\nfor k in [50,30,70,20,40,35,45]:\n    n=t;d=0\n    while "k" in n:\n        n=n.setdefault("i" if k<n["k"] else "d",{});d+=1\n    n["k"]=k;h=max(h,d)\nprint(h)'},
{f:'11.09',p:'Extraes el mínimo del montículo [2, 5, 3, 9, 7, 8], poniendo el último en la raíz y bajándolo. ¿Qué lista queda? Escribe los números en orden, separados por espacios.',r:'3 5 8 9 7',sol:'El 8 pasa a la raíz y se cambia por el 3, que es su hijo menor. Ya no tiene hijos y queda [3, 5, 8, 9, 7].',py:'import heapq\nh=[2,5,3,9,7,8]\nheapq.heappop(h)\nprint(*h)'},
{f:'11.06',p:'Una tabla tiene 128 cubetas y se amplía cuando el factor de carga pasa de 0,75. ¿Con cuántas claves se produce la ampliación?',r:97,u:'claves',sol:'128 · 0,75 = 96, que todavía se admite. La clave 97 provoca la ampliación.',py:'n=0\nwhile n/128<=.75:n+=1\nprint(n)'},
{f:'11.01',p:'Un array empieza con capacidad 4 y la duplica al llenarse. ¿Cuántas copias de elementos se hacen en total al añadir 33?',r:60,u:'copias',sol:'Se amplía al llenar 4, 8, 16 y 32. 4 + 8 + 16 + 32 = 60.',py:'c=4;k=0\nfor n in range(33):\n    if n==c:k+=n;c*=2\nprint(k)'},
{f:'11.05',p:'Encolas 1, 2, 3 y 4. Tres veces seguidas sacas el primero y lo vuelves a encolar, y después sacas uno. ¿Cuál sale?',r:4,sol:'Las colas son 2 3 4 1, 3 4 1 2 y 4 1 2 3. Sale el 4.',py:'q=[1,2,3,4]\nfor _ in range(3):q.append(q.pop(0))\nprint(q[0])'}
],
programas:[
{ficha:'11.04',t:'El siguiente mayor',p:['Escribe `siguiente_mayor(v)`, que devuelve una lista con, para cada elemento, el primer valor mayor que él que aparece a su derecha, o `None` si no hay.','Intenta hacerlo con una pila en una sola pasada.'],plantilla:String.raw`def siguiente_mayor(v):
    return []
`,solucion:String.raw`def siguiente_mayor(v):
    r = [None] * len(v)
    esperan = []
    for i, x in enumerate(v):
        while esperan and v[esperan[-1]] < x:
            r[esperan.pop()] = x
        esperan.append(i)
    return r
`,casos:[['siguiente_mayor([2, 5, 3, 7])','[5, 7, 7, None]'],['siguiente_mayor([9, 4, 1])','[None, None, None]'],['siguiente_mayor([])','[]'],['siguiente_mayor([3, 3, 4])','[4, 4, None]'],['siguiente_mayor([1, 2, 3, 4])','[2, 3, 4, None]'],['siguiente_mayor([5, 1, 2, 6])','[6, 2, 6, None]']],comentario:'La pila guarda posiciones cuyos valores van de mayor a menor. Cada posición entra y sale una vez, así que el coste es lineal.'},
{ficha:'11.03',t:'Invertir una lista enlazada',p:['Cada nodo tiene `dato` y `sig`. Escribe `invertir(cabeza)`, que da la vuelta a la lista cambiando los enlaces y devuelve la nueva cabeza.','Las funciones `crear` y `leer` convierten desde y hacia listas de Python.'],plantilla:String.raw`class Nodo:
    def __init__(self, dato, sig=None):
        self.dato = dato
        self.sig = sig

def crear(v):
    cabeza = None
    for x in reversed(v):
        cabeza = Nodo(x, cabeza)
    return cabeza

def leer(n):
    v = []
    while n:
        v.append(n.dato)
        n = n.sig
    return v

def invertir(cabeza):
    return cabeza
`,solucion:String.raw`class Nodo:
    def __init__(self, dato, sig=None):
        self.dato = dato
        self.sig = sig

def crear(v):
    cabeza = None
    for x in reversed(v):
        cabeza = Nodo(x, cabeza)
    return cabeza

def leer(n):
    v = []
    while n:
        v.append(n.dato)
        n = n.sig
    return v

def invertir(cabeza):
    anterior = None
    while cabeza:
        siguiente = cabeza.sig
        cabeza.sig = anterior
        anterior = cabeza
        cabeza = siguiente
    return anterior
`,casos:[['leer(invertir(crear([1, 2, 3])))','[3, 2, 1]'],['leer(invertir(crear(["a", "b"])))','["b", "a"]'],['leer(invertir(crear([])))','[]'],['leer(invertir(crear([5])))','[5]'],['leer(invertir(invertir(crear([1, 2, 3, 4]))))','[1, 2, 3, 4]']],comentario:'Antes de cambiar el enlace hay que guardar el siguiente. Si no, se pierde el resto de la lista.'}
]})
