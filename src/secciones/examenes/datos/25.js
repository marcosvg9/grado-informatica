dato('25',{
test:[
['25.01','Un contador binario de k bits suma 1 muchas veces desde cero. ¿Cuántos bits cambia de media por suma?',['Menos de 2','k','k/2','log_{2} k'],'El último cambia siempre, el siguiente una de cada dos, el otro una de cada cuatro… 1 + 1/2 + 1/4 + … < 2.'],
['25.01','Un array se duplica al llenarse y se reduce a la mitad en cuanto queda por debajo de la mitad. ¿Qué secuencia lo hace lento?',['Añadir y quitar justo en la frontera','Añadir muchos elementos seguidos','Quitar muchos elementos seguidos','Leer elementos al azar mientras crece'],'Cada operación provoca una copia completa. Por eso se espera a que quede en un cuarto.'],
['25.02','Un árbol de expansión mínima ya calculado. Sumas 10 al peso de todas las aristas. ¿Qué pasa con el árbol y con los caminos mínimos?',['El árbol sigue siendo mínimo y los caminos pueden cambiar','Los dos siguen igual','El árbol puede cambiar y los caminos no','Los dos pueden cambiar, según el orden de las aristas'],'Todos los árboles tienen n − 1 aristas y suben lo mismo. Los caminos tienen distinto número de aristas.'],
['25.02','Diez ciudades se unen con un árbol mínimo. Quieres dejarlas en 3 grupos lo más separados posible. ¿Qué haces?',['Quitar las 2 aristas más caras del árbol','Quitar las 3 aristas más baratas del árbol','Empezar Kruskal por las aristas más caras','Añadir 3 aristas al árbol'],'Cada arista que se quita separa una pieza en dos. Quitar k − 1 deja k grupos.'],
['25.03','¿Cuál es la tabla de bordes de KMP para `abab`, con la longitud del borde de cada prefijo?',['0, 0, 1, 2','0, 1, 2, 3','0, 0, 0, 2','1, 1, 2, 2'],'`aba` empieza y acaba en `a`, y `abab` empieza y acaba en `ab`.'],
['25.03','Rabin-Karp encuentra una huella igual a la del patrón. ¿Qué falta?',['Comparar las letras para confirmarlo','Recalcular la huella del patrón con otra base','Nada, porque la huella es única','Avanzar una ventana completa antes de seguir'],'Textos distintos pueden dar la misma huella. La comprobación mantiene el resultado correcto.'],
['25.04','Un trie guarda «casa», «caso» y «cama». ¿Cuántos nodos tiene, contando la raíz?',['8','13','12','5'],'La raíz, c, a, s, a, o, m y a. Los prefijos comunes se comparten.'],
['25.04','Buscas un patrón de 10 letras en un texto de mil millones que no cambia, miles de veces al día. ¿Qué preparas?',['Un índice de sufijos del texto','La tabla de bordes de KMP del texto','Una copia del texto ordenada por palabras y sin espacios','Un filtro que descarte los textos cortos'],'KMP prepara el patrón y recorre el texto cada vez. El índice se paga una vez y las búsquedas no dependen casi del tamaño.'],
['25.05','El flujo máximo de una red es 30 y aumentas la capacidad de una arista que no está en ningún corte mínimo. ¿Qué ocurre?',['El flujo máximo sigue en 30','El flujo máximo sube siempre','El flujo máximo baja','Aparece un segundo sumidero en la red'],'El corte mínimo sigue valiendo 30. Para mejorar hay que ampliar el cuello de botella.'],
['25.05','Quieres saber cuántos caminos sin aristas comunes hay entre dos nodos. ¿Cómo lo calculas?',['Con flujo máximo y capacidad 1 en cada arista','Con BFS repetido y borrando los nodos visitados','Con Dijkstra y pesos iguales a 1','Con un árbol de expansión mínima entre los dos'],'Cada unidad de flujo usa un camino distinto. El corte mínimo dice cuántas aristas hay que romper para separarlos.'],
['25.06','Ana puede hacer las tareas 1 y 2, y Beto solo la 1. El programa da la 1 a Ana. ¿Qué hace el camino aumentante?',['Pasa a Ana a la 2 y da la 1 a Beto','Quita la tarea 1 a los dos','Deja a Beto sin tarea y termina','Crea una tercera tarea para Beto'],'Alterna aristas libres y usadas: Beto, 1, Ana, 2. Al cambiarlas todas hay una pareja más.'],
['25.06','En el algoritmo de Gale y Shapley, ¿a quién favorece el resultado?',['A quien hace las propuestas','A quien recibe las propuestas','A los dos lados por igual','A quien se apuntó primero'],'Cada proponente consigue la mejor pareja posible entre todos los emparejamientos estables. Por eso importa quién propone.'],
['25.07','Un filtro de Bloom dice que un correo «está» en la lista. ¿Qué sabes?',['Que probablemente está, sin seguridad','Que está con total seguridad','Que no está','Que el filtro se ha llenado del todo'],'Puede dar falsos positivos y nunca falsos negativos. Si dice que no está, es seguro.'],
['25.07','Quieres 100 líneas al azar de un archivo enorme cuyo tamaño no conoces, en una sola pasada. ¿Qué usas?',['Muestreo de reserva','Las 100 primeras líneas','Una de cada 100 líneas','Dos pasadas, la primera para contar'],'Las 100 primeras no son una muestra. El muestreo de reserva da a cada línea la misma probabilidad.'],
['25.08','Un voraz para cubrir vértices toma los dos extremos de cada arista sin cubrir. ¿Por qué usa como mucho el doble del óptimo?',['El óptimo necesita al menos un extremo de cada una','El grafo tiene como mucho el doble de aristas que vértices','Cada arista se examina dos veces','El óptimo siempre usa la mitad de los vértices del grafo'],'Las aristas elegidas no comparten vértices. Cualquier cobertura necesita uno por arista y el voraz toma dos.'],
['25.08','Una búsqueda local para el viajante se atasca. ¿Qué técnica no ayuda a salir?',['Repetir los mismos cambios desde el mismo punto','Empezar desde varias rutas distintas','Aceptar a veces un cambio peor','Permitir cambios que tocan más aristas a la vez'],'Desde el mismo óptimo local, los mismos cambios no mejoran nada.'],
['25.09','Maximizas 3x + 2y con x + y ≤ 4, x ≤ 3, x ≥ 0 e y ≥ 0. ¿Cuál es el óptimo?',['11, en (3, 1)','12, en (4, 0)','9, en (3, 0)','8, en (0, 4)'],'Los vértices son (0, 0), (3, 0), (3, 1) y (0, 4). El punto (4, 0) incumple x ≤ 3.'],
['25.09','Un recurso tiene precio sombra 5 €. Te ofrecen una unidad más por 7. ¿La compras?',['No, porque aporta 5','Sí, porque siempre conviene tener más recursos','Sí, porque 7 es mayor que 5','No se puede saber sin volver a resolver con otra función objetivo'],'El precio sombra dice cuánto mejora el objetivo por cada unidad extra, mientras no cambie la base óptima.'],
['25.10','La relajación de un problema da x = 3,9 e y = 2,8. Redondeas a 4 y 3. ¿Qué puede pasar?',['Que se incumpla alguna restricción','Que el valor sea siempre el óptimo entero','Que el problema deje de ser lineal','Que la cota superior baje de golpe'],'Redondear hacia arriba puede gastar más recursos de los que hay. Y redondear hacia abajo puede quedar lejos del óptimo.'],
['25.10','Activar una fábrica cuesta 1.000 € fijos y produce hasta 500 unidades. ¿Cómo se escribe con y igual a 0 o 1?',['x ≤ 500y, y sumar 1.000y al coste','x = 500y, y sumar 1.000x al coste','x + y ≤ 500, y sumar 1.000 al coste','x · y ≤ 500, y sumar 1.000y al coste'],'Si y = 0 no se puede producir. Si y = 1 se paga el fijo y hay hasta 500 unidades.']
],
problemas:[
{f:'25.02',p:'¿Cuánto pesa el árbol de expansión mínima con las aristas AB 4, AC 1, BC 2, BD 5, CD 8 y DE 3?',r:11,sol:'Kruskal toma AC (1), BC (2), DE (3) y BD (5). AB cerraría un ciclo.',py:'p={c:c for c in "ABCDE"}\ndef r(x):\n    while p[x]!=x:x=p[x]\n    return x\nt=0\nfor w,a,b in sorted([(4,"A","B"),(1,"A","C"),(2,"B","C"),(5,"B","D"),(8,"C","D"),(3,"D","E")]):\n    if r(a)!=r(b):p[r(a)]=r(b);t+=w\nprint(t)'},
{f:'25.05',p:'De S salen A (10) y B (5). De A salen T (4) y B (3). De B sale T (9). ¿Cuál es el flujo máximo de S a T?',r:12,sol:'Por A pasan 4 a T y 3 a B, y por B llegan 5 más. A T entran 4 + 8 = 12. El corte {S, A} vale 5 + 4 + 3 = 12.',py:'print(min(10+5,4+9,5+4+3,10+9))'},
{f:'25.07',p:'Un test se equivoca con probabilidad 1/4 en cada ronda independiente, solo en un sentido. ¿Cuántas rondas hacen falta como mínimo para bajar de uno entre un millón?',r:10,u:'rondas',sol:'4^{10} = 1.048.576 supera el millón y 4^{9} = 262.144 no.',py:'n=1\nwhile .25**n>=1e-6:n+=1\nprint(n)'},
{f:'25.08',p:'Trabajos de 7, 6, 5, 4 y 3 horas en 2 máquinas con la regla de asignar el más largo a la menos cargada. ¿Cuándo termina la última?',r:14,u:'horas',sol:'7 | 6, 5 a la segunda (11), 4 a la primera (11) y 3 a cualquiera: 14. El óptimo es 13, con 7 + 6 y 5 + 4 + 3.',py:'c=[0,0]\nfor t in [7,6,5,4,3]:\n    i=c.index(min(c));c[i]+=t\nprint(max(c))'},
{f:'25.09',p:'Maximiza 5x + 4y con 6x + 4y ≤ 24, x + 2y ≤ 6 y las dos variables no negativas. ¿Cuánto vale el óptimo?',r:21,sol:'Las dos restricciones se cortan en (3, 1,5), que da 15 + 6 = 21. Los otros vértices dan 20 y 12.',py:'print(max(5*a+4*b for a,b in [(0,0),(4,0),(3,1.5),(0,3)]))'},
{f:'25.01',p:'Un contador binario pasa de 0 a 8 sumando 1 cada vez. ¿Cuántos cambios de bit hay en total?',r:15,u:'cambios',sol:'El último bit cambia 8 veces, el siguiente 4, después 2 y 1.',py:'print(sum(bin(i^(i+1)).count("1") for i in range(8)))'}
],
programas:[
{ficha:'25.03',t:'Todas las apariciones con KMP',p:['Escribe `bordes(p)`, que devuelve para cada prefijo de `p` la longitud de su borde más largo, y `buscar(t, p)`, que devuelve las posiciones en las que aparece `p` en `t`, también si se solapan.','El patrón no está vacío. No uses `find`, `index` ni rodajas para comparar.'],plantilla:String.raw`def bordes(p):
    return [0] * len(p)

def buscar(t, p):
    return []
`,solucion:String.raw`def bordes(p):
    b = [0] * len(p)
    k = 0
    for i in range(1, len(p)):
        while k > 0 and p[i] != p[k]:
            k = b[k - 1]
        if p[i] == p[k]:
            k += 1
        b[i] = k
    return b

def buscar(t, p):
    b = bordes(p)
    salida = []
    k = 0
    for i in range(len(t)):
        while k > 0 and t[i] != p[k]:
            k = b[k - 1]
        if t[i] == p[k]:
            k += 1
        if k == len(p):
            salida.append(i - k + 1)
            k = b[k - 1]
    return salida
`,casos:[['buscar("abababa", "aba")','[0, 2, 4]'],['bordes("aabaaab")','[0, 1, 0, 1, 2, 2, 3]'],['buscar("aaaa", "aa")','[0, 1, 2]'],['buscar("abc", "abcd")','[]'],['bordes("abcd")','[0, 0, 0, 0]'],['len(buscar("a" * 3000, "a" * 50))','2951']],comentario:'Tras una aparición, k no vuelve a cero sino al borde del patrón, y así se encuentran las que se solapan. El índice del texto nunca retrocede.'},
{ficha:'25.02',t:'Kruskal con conjuntos disjuntos',p:['Escribe `kruskal(n, aristas)`. Los vértices van de 0 a n − 1 y las aristas son tuplas (peso, a, b). Devuelve el peso total del árbol de expansión mínima, o `None` si el grafo no es conexo.'],plantilla:String.raw`def kruskal(n, aristas):
    return sum(peso for peso, a, b in aristas)
`,solucion:String.raw`def kruskal(n, aristas):
    padre = list(range(n))

    def raiz(x):
        while padre[x] != x:
            padre[x] = padre[padre[x]]
            x = padre[x]
        return x

    total = 0
    unidas = 0
    for peso, a, b in sorted(aristas):
        ra, rb = raiz(a), raiz(b)
        if ra != rb:
            padre[ra] = rb
            total += peso
            unidas += 1
    if unidas != n - 1:
        return None
    return total
`,casos:[['kruskal(4, [(4, 0, 1), (1, 0, 2), (2, 1, 2), (5, 1, 3)])','8'],['kruskal(3, [(1, 0, 1)])','None'],['kruskal(1, [])','0'],['kruskal(3, [(7, 0, 1), (3, 0, 1), (2, 1, 2)])','5'],['kruskal(4, [(1, 0, 1), (1, 1, 2), (1, 2, 0), (9, 2, 3)])','11']],comentario:'Un árbol con n vértices tiene n − 1 aristas. Contarlas basta para saber si el grafo era conexo.'}
]})
