dato('03',{
test:[
['03.01','¿Cuál es la negación de «si llueve, cojo el coche»?',['Llueve y no cojo el coche','Si no llueve, no cojo el coche','Si llueve, no cojo el coche','No llueve y cojo el coche'],'Una implicación solo falla cuando se da la condición y no la consecuencia.'],
['03.01','Una fórmula tiene 4 variables y es verdadera en 15 filas de su tabla. ¿Cómo se llama?',['Ni tautología ni contradicción','Tautología','Contradicción','Equivalencia'],'La tabla tiene 16 filas. Una sola fila falsa basta para que no sea tautología.'],
['03.02','¿Qué frase significa ∃y ∀x (x ha leído y), con x personas e y libros?',['Hay un libro que ha leído todo el mundo','Todo el mundo ha leído algún libro','Alguien ha leído todos los libros','Ningún libro ha quedado sin leer'],'El libro se elige antes y tiene que servir para todas las personas.'],
['03.02','Quieres refutar «todos los usuarios activos tienen correo verificado». ¿Qué buscas?',['Un usuario activo sin correo verificado','Un usuario inactivo sin correo verificado','Un usuario inactivo con correo verificado','Que nadie tenga el correo verificado'],'Un contraejemplo cumple la condición y no la conclusión.'],
['03.03','En una clase de 30, 18 hablan inglés, 12 francés y 7 los dos. ¿Cuántas personas no hablan ninguno?',['7','0','5','12'],'La unión tiene 18 + 12 − 7 = 23 personas, y 30 − 23 = 7.'],
['03.03','¿Cuántos elementos tiene el conjunto de las partes de {a, b, c, d}?',['16','8','4','24'],'Cada elemento entra o no entra, así que hay 2^{4} subconjuntos.'],
['03.04','En los enteros, a ~ b si a − b es múltiplo de 3. ¿Cuántas clases de equivalencia hay?',['3','Infinitas','2','9'],'Los restos posibles al dividir entre 3 son 0, 1 y 2, y cada uno da una clase.'],
['03.04','La relación «comparte al menos un hobby con» entre personas, todas con hobbies, ¿por qué no es de equivalencia?',['Porque no es transitiva','Porque no es simétrica','Porque no es reflexiva','Porque relaciona a demasiada gente'],'Ana y Beto pueden compartir ajedrez, y Beto y Carla pesca, sin que Ana y Carla compartan nada.'],
['03.05','Para demostrar que √2 no es racional se supone que sí lo es y se llega a algo imposible. ¿Qué método es?',['Reducción al absurdo','Inducción fuerte','Demostración directa','Contraejemplo'],'Si suponer lo contrario lleva a una contradicción, la suposición era falsa.'],
['03.05','En una inducción se prueba P(1) y que P(n) implica P(n + 2). ¿Qué queda demostrado?',['P(n) para los impares','P(n) para todo n ≥ 1','P(n) para los pares','Solo P(1) y P(3)'],'Desde 1 se llega a 3, 5, 7 y así sucesivamente. Para los pares haría falta probar también P(2).'],
['03.06','¿Cuántas contraseñas de 4 cifras contienen al menos un 7?',['3.439','4.000','6.561','1.000'],'Hay 10.000 en total y 9^{4} = 6.561 sin ningún 7. La resta da 3.439.'],
['03.06','¿De cuántas formas se ordenan las letras de ANA?',['3','6','9','2'],'Hay 3! = 6 ordenaciones, y cada una aparece dos veces porque las dos A son iguales.'],
['03.07','T(n) = 2T(n/2) + 1. ¿Cómo crece?',['Como n','Como n log n','Como log n','Como n^{2}'],'Se hacen 1 + 2 + 4 + … + n operaciones, que suman unas 2n. El nivel de las hojas domina.'],
['03.07','Subes una escalera de n peldaños de 1 en 1 o de 2 en 2. ¿Qué recurrencia cuenta las formas?',['f(n) = f(n − 1) + f(n − 2)','f(n) = 2f(n − 1)','f(n) = f(n − 1) + 2','f(n) = f(n/2) + f(n/2)'],'El último paso fue de 1 o de 2 peldaños. Son casos separados, así que se suman.'],
['03.08','En una fiesta de 9 personas cada una dice que ha saludado exactamente a 3. ¿Qué concluyes?',['Que alguien se equivoca','Que hubo 27 saludos','Que hubo 13 saludos','Que hay tres grupos de tres'],'La suma de grados sería 27, y tiene que ser par porque cada saludo cuenta para dos personas.'],
['03.08','Un grafo conexo tiene exactamente dos vértices de grado impar. ¿Qué recorrido admite?',['Uno por todas las aristas que empieza en uno y acaba en otro','Uno por todas las aristas que vuelve al inicio','Ninguno que use todas las aristas una vez','Uno por todos los vértices sin repetir'],'Los dos impares son el principio y el final. Para volver al inicio harían falta todos pares.'],
['03.09','Un bosque tiene 20 vértices y 16 aristas. ¿Cuántos árboles lo forman?',['4','3','5','16'],'Cada árbol tiene un vértice más que aristas, así que la diferencia da el número de árboles.'],
['03.09','El recorrido en inorden de un árbol binario es D B E A C y el preorden es A B D E C. ¿Cuál es el postorden?',['D E B C A','D B E C A','E D B A C','C E D B A'],'La raíz es A. A su izquierda está B con hijos D y E, y a su derecha C.'],
['03.10','Hoy es martes. ¿Qué día será dentro de 100 días?',['Jueves','Miércoles','Viernes','Martes'],'100 deja resto 2 al dividir entre 7. Martes más dos días es jueves.'],
['03.10','¿Cuál es la última cifra de 7^{100}?',['1','7','9','3'],'Las últimas cifras se repiten como 7, 9, 3 y 1. Como 100 es múltiplo de 4, toca la cuarta.']
],
problemas:[
{f:'03.06',p:'Un equipo tiene 6 programadoras y 4 diseñadores. ¿Cuántos grupos de 3 programadoras y 2 diseñadores se pueden formar?',r:120,sol:'C(6, 3) · C(4, 2) = 20 · 6 = 120.',py:'from math import comb\nprint(comb(6,3)*comb(4,2))'},
{f:'03.10',p:'¿Cuál es el máximo común divisor de 1.071 y 462?',r:21,sol:'1.071 = 2 · 462 + 147, 462 = 3 · 147 + 21 y 147 = 7 · 21. El último resto no nulo es 21.',py:'from math import gcd\nprint(gcd(1071,462))'},
{f:'03.07',p:'a_{0} = 1 y a_{n} = 3a_{n−1} + 2. ¿Cuánto vale a_{4}?',r:161,sol:'La sucesión es 1, 5, 17, 53, 161.',py:'a=1\nfor _ in range(4): a=3*a+2\nprint(a)'},
{f:'03.03',p:'¿Cuántos números del 1 al 100 son múltiplos de 4 o de 6?',r:33,sol:'Hay 25 múltiplos de 4, 16 de 6 y 8 de los dos (los de 12). 25 + 16 − 8 = 33.',py:'print(sum(n%4==0 or n%6==0 for n in range(1,101)))'},
{f:'03.09',p:'¿Cuántas hojas tiene un árbol en el que 7 nodos internos tienen exactamente 3 hijos cada uno?',r:15,sol:'Hay 7 · 3 = 21 hijos, que con la raíz son 22 nodos. Quitando los 7 internos quedan 15.',py:'print(7*3+1-7)'},
{f:'03.08',p:'Un grafo sin lazos ni aristas repetidas tiene 8 vértices y todos tienen grado 5. ¿Cuántas aristas tiene?',r:20,sol:'La suma de grados es 40 y cada arista se cuenta dos veces.',py:'print(8*5//2)'}
],
programas:[
{ficha:'03.10',t:'Potencia modular rápida',p:['Escribe `potencia(b, e, m)`, que calcula el resto de b^{e} entre m con cuadrados sucesivos. No uses `pow` ni calcules la potencia completa.','Los números cumplen b ≥ 0, e ≥ 0 y m ≥ 1.'],plantilla:String.raw`def potencia(b, e, m):
    return 0
`,solucion:String.raw`def potencia(b, e, m):
    r = 1 % m
    b = b % m
    while e > 0:
        if e % 2 == 1:
            r = r * b % m
        b = b * b % m
        e = e // 2
    return r
`,casos:[['potencia(3, 13, 7)','3'],['potencia(2, 10, 1000)','24'],['potencia(5, 0, 9)','1'],['potencia(5, 0, 1)','0'],['potencia(7, 1000000, 13)','9'],['potencia(123, 456, 789)','699']],comentario:'El exponente se lee en binario. Cada bit cuesta un cuadrado y, si vale 1, un producto más. Un exponente de un millón necesita unas 20 vueltas.'},
{ficha:'03.08',t:'Contar las piezas de un grafo',p:['Escribe `piezas(n, aristas)`, que devuelve cuántas componentes conexas tiene un grafo no dirigido con vértices de 0 a n − 1.'],plantilla:String.raw`def piezas(n, aristas):
    return n
`,solucion:String.raw`def piezas(n, aristas):
    vecinos = {v: [] for v in range(n)}
    for a, b in aristas:
        vecinos[a].append(b)
        vecinos[b].append(a)
    vistos = set()
    total = 0
    for v in range(n):
        if v in vistos:
            continue
        total += 1
        pendientes = [v]
        while pendientes:
            x = pendientes.pop()
            if x in vistos:
                continue
            vistos.add(x)
            pendientes.extend(vecinos[x])
    return total
`,casos:[['piezas(5, [(0, 1), (1, 2), (3, 4)])','2'],['piezas(3, [(0, 1), (1, 2), (2, 0)])','1'],['piezas(4, [])','4'],['piezas(0, [])','0'],['piezas(6, [(5, 0), (4, 5), (2, 3), (3, 2)])','3']],comentario:'Cada vez que aparece un vértice sin visitar empieza una pieza nueva, y el recorrido marca todos los que alcanza.'}
]})
