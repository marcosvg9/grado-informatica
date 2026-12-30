dato('12',{
test:[
['12.01','Un algoritmo tarda 2 segundos con 10.000 datos y 8 con 20.000. ¿Cuánto tardará con 80.000 si sigue el patrón?',['128 segundos','32 segundos','64 segundos','16 segundos'],'Al duplicar n, el tiempo se multiplica por 4. Duplicar dos veces más da 8 · 16 = 128.'],
['12.01','Buscar un elemento al azar en una lista sin ordenar de n elementos, sabiendo que está. ¿Cuántas comparaciones hace de media?',['Unas n/2','n','Unas log_{2} n','1'],'El elemento puede estar en cualquier posición con igual probabilidad, y la posición media es la del centro.'],
['12.02',['¿Qué orden tiene este código?',{codigo:'i = 1\nwhile i < n:\n    for j in range(n):\n        paso()\n    i = i * 2'}],['Θ(n log n)','Θ(n^{2})','Θ(n)','Θ(log n)'],'El bucle exterior duplica i y da log n vueltas. El interior da n en cada una.'],
['12.02','A es Θ(n^{2}) con 2 operaciones por paso y B es Θ(n) con 1.000. ¿Desde qué tamaño gana B?',['Desde n = 500','Siempre','Desde n = 2.000','Nunca'],'2n^{2} supera a 1.000n cuando n > 500. El orden decide para tamaños grandes, no para todos.'],
['12.03','Una versión rota de un programa es alguna de las 1.000 últimas y a partir de ella todas fallan. ¿Cuántas versiones hay que probar como mucho?',['10','500','999','32'],'Es una búsqueda de frontera: 2^{10} = 1.024. Es lo que hace `git bisect`.'],
['12.03',['En esta búsqueda, `j` es exclusivo. ¿Qué pasa si se escribe `i = m` en lugar de `i = m + 1`?',{codigo:'while i < j:\n    m = (i + j) // 2\n    if v[m] < x: i = m + 1\n    else: j = m'}],['Puede quedarse en un bucle infinito','Devuelve siempre una posición menos','Se sale de la lista','Funciona igual y da una vuelta más'],'Con i = 3 y j = 4, m vale 3. Si `v[3] < x`, i seguiría siendo 3 para siempre.'],
['12.04','Ordenación por inserción sobre una lista con 5 inversiones y un millón de elementos. ¿Cuántos desplazamientos hace?',['5','Un millón','Unos 250.000 millones','20'],'Cada desplazamiento elimina una inversión. Además hace casi un millón de comparaciones para recorrerla.'],
['12.04','Ordenas por apellido y después por ciudad con un método estable. ¿Qué obtienes?',['Agrupado por ciudad y, en cada una, por apellido','Agrupado por apellido y, en cada uno, por ciudad','Solo el orden por ciudad, sin garantía del resto','El mismo resultado que con uno inestable'],'La segunda ordenación conserva el orden previo en los empates.'],
['12.05','Ordenas 50 GB de registros con 4 GB de memoria. ¿Qué método se adapta?',['Mezcla de trozos ordenados en disco','Rápida sobre el archivo completo','Inserción leyendo línea a línea','Montículo con todos los registros'],'Se ordenan trozos que caben en memoria y se fusionan leyendo cada uno de forma secuencial.'],
['12.05','Las notas de un millón de exámenes son enteros de 0 a 10. ¿Cómo las ordenas en tiempo lineal?',['Contando cuántas hay de cada valor','Con ordenación rápida y pivote al azar','Con mezcla sin memoria auxiliar','No se puede bajar de n log n'],'El límite n log n vale para métodos que solo comparan. Con pocos valores posibles basta contar.'],
['12.06','En una red social quieres a las personas a exactamente dos saltos de ti. ¿Qué recorrido usas?',['Anchura, parando en el nivel 2','Profundidad con límite 2','Dijkstra desde la persona más lejana','Orden topológico hasta 2'],'Los niveles de la anchura son las distancias. La profundidad puede llegar a alguien por un camino de 2 cuando hay otro de 1.'],
['12.06','Cursos con requisitos: A antes que C, B antes que C y C antes que D. ¿Cuántos órdenes válidos hay?',['2','1','4','24'],'A y B pueden ir en cualquier orden, y después C y D quedan fijos.'],
['12.07','Un mapa tiene todos los tramos con el mismo coste. ¿Qué algoritmo basta para el camino mínimo?',['BFS','Bellman-Ford','DFS','Floyd-Warshall'],'Con pesos iguales, el camino con menos tramos es el más barato, y BFS cuesta menos que Dijkstra.'],
['12.07','A* usa una heurística que a veces supera la distancia real. ¿Qué se pierde?',['La garantía de que el camino sea mínimo','La garantía de que termine','La capacidad de encontrar algún camino','La posibilidad de usar pesos decimales'],'Una estimación exagerada puede esconder el buen camino. A cambio suele explorar menos.'],
['12.08','Tienes que cubrir los puntos 1, 2, 5, 6 y 9 de una recta con intervalos de longitud 2. ¿Qué criterio voraz da el mínimo?',['Empezar cada intervalo en el primer punto sin cubrir','Centrar cada intervalo en la zona más densa','Empezar por el punto central','Usar un intervalo por punto y unir los que se toquen'],'El primer punto pendiente obliga a algún intervalo, y lo mejor es que llegue lo más a la derecha posible. Salen 3.'],
['12.08','Codificas con Huffman un texto con frecuencias a: 50, b: 25, c: 15 y d: 10. ¿Cuántos bits usa el código de la a?',['1','2','3','4'],'Se unen d y c en 25, después con b en 50 y por último con a. La a queda a un paso de la raíz.'],
['12.09','¿Qué recurrencia da el camino de menor coste en una rejilla si solo se avanza a la derecha o hacia abajo?',['c[i][j] + min(m[i−1][j], m[i][j−1])','c[i][j] + m[i−1][j−1]','max(m[i−1][j], m[i][j−1])','c[i][j] + m[i−1][j] + m[i][j−1]'],'A cada casilla se llega desde arriba o desde la izquierda, y se elige la opción más barata.'],
['12.09','La distancia de edición entre «casa» y «cosas» es…',['2','1','3','4'],'Se cambia la primera a por o y se añade una s al final.'],
['12.10','Colocas 8 reinas fila a fila sin que se ataquen. Al colocar una, compruebas las columnas y diagonales ya ocupadas. ¿Qué ventaja da comprobarlo en cada fila y no al final?',['Descarta de golpe muchos tableros imposibles','Encuentra una solución distinta','Convierte el problema en polinómico','Evita tener que deshacer movimientos'],'Un conflicto en la fila 2 elimina todas las formas de completar las otras seis.'],
['12.10','Una vuelta atrás genera soluciones correctas y también algunas repetidas con otro orden: [1, 3] y [3, 1]. ¿Qué cambio lo evita?',['Elegir solo elementos posteriores al último','Ordenar las soluciones al final','Aumentar la poda por suma','Copiar la solución antes de guardarla'],'Con un orden fijo cada subconjunto se construye de una sola forma, y además se explora menos.']
],
problemas:[
{f:'12.02',p:['¿Cuántas veces se llama a `paso()` con n = 10?',{codigo:'for i in range(n):\n    for j in range(i, n):\n        paso()'}],r:55,sol:'Son 10 + 9 + … + 1 = 55.',py:'print(sum(1 for i in range(10) for j in range(i,10)))'},
{f:'12.04',p:'¿Cuántas inversiones tiene la lista [4, 1, 5, 2, 3]?',r:5,sol:'Son las parejas (4, 1), (4, 2), (4, 3), (5, 2) y (5, 3).',py:'v=[4,1,5,2,3]\nprint(sum(v[i]>v[j] for i in range(5) for j in range(i+1,5)))'},
{f:'12.07',p:'Un grafo dirigido tiene A→B (4), A→C (1), C→B (2), B→D (5), C→D (8). ¿Cuál es el coste mínimo de A a D?',r:8,sol:'A, C, B, D cuesta 1 + 2 + 5 = 8. Por A, C, D son 9 y por A, B, D también 9.',py:'print(min(4+5,1+2+5,1+8))'},
{f:'12.09',p:'Con monedas de 1, 5 y 8, ¿cuántas hacen falta como mínimo para pagar 15?',r:3,u:'monedas',sol:'5 + 5 + 5 usa 3. El voraz empieza por 8, sigue con 5 y acaba con dos de 1, que son 4.',py:'c=[0]+[99]*15\nfor x in range(1,16):c[x]=1+min(c[x-m] for m in (1,5,8) if m<=x)\nprint(c[15])'},
{f:'12.09',p:'Mochila de 10 kg sin partir objetos. Pesos y valores: (6, 30), (5, 24), (5, 22), (4, 16). ¿Cuál es el valor máximo?',r:46,sol:'Los de 5 y 5 dan 24 + 22 = 46. Los de 6 y 4 también llenan la mochila y dan 30 + 16 = 46.',py:'from itertools import combinations\no=[(6,30),(5,24),(5,22),(4,16)]\nprint(max(sum(v for _,v in c) for r in range(5) for c in combinations(o,r) if sum(p for p,_ in c)<=10))'},
{f:'12.08',p:'Actividades (inicio, fin): (1, 4), (3, 5), (0, 6), (5, 7), (6, 9), (8, 10). Una puede empezar cuando acaba otra. ¿Cuántas compatibles se pueden hacer como máximo?',r:3,sol:'Al elegir la que antes termina salen (1, 4), (5, 7) y (8, 10).',py:'n=0;t=0\nfor a,b in sorted([(1,4),(3,5),(0,6),(5,7),(6,9),(8,10)],key=lambda x:x[1]):\n    if a>=t:n+=1;t=b\nprint(n)'}
],
programas:[
{ficha:'12.06',t:'Salir del laberinto',p:['Un laberinto es una lista de textos: `#` es pared, `.` es paso, `E` la entrada y `S` la salida. Se avanza en horizontal y en vertical.','Escribe `pasos(mapa)`, que devuelve el número mínimo de pasos de E a S, o −1 si no se puede llegar.'],plantilla:String.raw`from collections import deque

def pasos(mapa):
    return 0
`,solucion:String.raw`from collections import deque

def pasos(mapa):
    for f in range(len(mapa)):
        if "E" in mapa[f]:
            inicio = (f, mapa[f].index("E"))
    dist = {inicio: 0}
    cola = deque([inicio])
    while cola:
        f, c = cola.popleft()
        if mapa[f][c] == "S":
            return dist[(f, c)]
        for a, b in [(f + 1, c), (f - 1, c), (f, c + 1), (f, c - 1)]:
            if 0 <= a < len(mapa) and 0 <= b < len(mapa[a]):
                if mapa[a][b] != "#" and (a, b) not in dist:
                    dist[(a, b)] = dist[(f, c)] + 1
                    cola.append((a, b))
    return -1
`,casos:[['pasos(["E.S"])','2'],['pasos(["E#S", "..."])','4'],['pasos(["E#S"])','-1'],['pasos(["E..", ".#.", "..S"])','4'],['pasos(["#####", "#E#S#", "#...#", "#####"])','4'],['pasos(["ES"])','1']],comentario:'La anchura visita las casillas por distancia, así que la primera vez que sale S ya es por el camino más corto.'},
{ficha:'12.09',t:'La subsecuencia común más larga',p:['Una subsecuencia se obtiene quitando caracteres sin cambiar el orden. Escribe `comun(a, b)`, que devuelve la longitud de la subsecuencia común más larga de dos textos.','Los casos incluyen textos de más de 30 caracteres, así que probar todas las posibilidades no termina a tiempo.'],plantilla:String.raw`def comun(a, b):
    return 0
`,solucion:String.raw`def comun(a, b):
    fila = [0] * (len(b) + 1)
    for x in a:
        nueva = [0]
        for j, y in enumerate(b):
            if x == y:
                nueva.append(fila[j] + 1)
            else:
                nueva.append(max(fila[j + 1], nueva[j]))
        fila = nueva
    return fila[-1]
`,casos:[['comun("casa", "cosas")','3'],['comun("abc", "xyz")','0'],['comun("", "abc")','0'],['comun("AGGTAB", "GXTXAYB")','4'],['comun("ab" * 20, "ba" * 20)','39'],['comun("abcde", "abcde")','5']],comentario:'Si las últimas letras coinciden se suman a lo anterior. Si no, se quita una de un texto o del otro. Basta guardar la fila anterior.'}
]})
