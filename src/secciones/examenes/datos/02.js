dato('02',{
test:[
['02.01','Un algoritmo hace log_{2} n pasos y con n = 1.000 tarda 10. ¿Cuántos hará con n = 1.000.000.000?',['30','10.000','100','20'],'Mil millones es 1.000^{3}, así que el logaritmo se multiplica por 3.'],
['02.01','¿A qué es igual log_{2}(8x) si x es positivo?',['3 + log_{2} x','8 · log_{2} x','3 · log_{2} x','8 + log_{2} x'],'El logaritmo de un producto es la suma de logaritmos y log_{2} 8 = 3.'],
['02.02','Dos textos hablan de lo mismo y uno es diez veces más largo. Los representas con recuentos de palabras. ¿Qué medida los verá parecidos?',['El coseno, que ignora la longitud','La distancia euclídea, que ignora la dirección','La diferencia de normas','La suma de coordenadas'],'El texto largo da un vector con la misma dirección y mayor longitud. El coseno compara solo direcciones.'],
['02.02','u = (1, 2) y v = (k, 3). ¿Qué valor de k hace perpendiculares los dos vectores?',['−6','6','−3/2','2/3'],'El producto escalar k + 6 tiene que ser 0.'],
['02.03','A mide 2 × 5, B mide 5 × 3 y C mide 3 × 1. ¿Qué tamaño tiene ABC?',['2 × 1','5 × 5','2 × 3','No se puede calcular'],'Las dimensiones interiores coinciden y desaparecen. Quedan las filas de A y las columnas de C.'],
['02.03','Para calcular ABx con matrices de 1.000 × 1.000 y un vector x, ¿qué orden cuesta menos?',['A(Bx), con dos millones de productos','(AB)x, con dos millones de productos','Los dos cuestan lo mismo','(AB)x, porque reutiliza AB'],'Cada matriz por vector son un millón de productos. Calcular antes AB cuesta mil millones.'],
['02.04','Un sistema tiene 3 incógnitas y al eliminar quedan 2 filas útiles y una fila 0 0 0 | 0. ¿Qué soluciones hay?',['Infinitas, con un parámetro libre','Ninguna','Una sola','Exactamente dos'],'La fila nula no aporta nada. Con 2 condiciones para 3 incógnitas, una queda libre.'],
['02.04','¿Para qué valor de k no tiene solución el sistema x + 2y = 3, 2x + ky = 7?',['4','2','7','0'],'Con k = 4 la segunda ecuación tiene el doble del primer miembro y no el doble del segundo. Las rectas son paralelas.'],
['02.05','Una matriz de 2 × 2 tiene determinante −3. ¿Qué le hace a un cuadrado de área 2?',['Lo lleva a una figura de área 6 y cambia la orientación','Lo lleva a una figura de área −6','Lo aplasta en un segmento','Lo gira sin cambiar el área'],'El valor absoluto escala el área y el signo negativo indica que la figura queda como en un espejo.'],
['02.05','¿Qué matriz deshace un giro de 30 grados a la izquierda?',['La de un giro de 330 grados a la izquierda','La de un giro de 60 grados a la derecha','La misma matriz aplicada otra vez','La que tiene todos los números cambiados de signo'],'30 + 330 = 360, una vuelta completa. Es lo mismo que girar 30 grados a la derecha.'],
['02.06','¿A qué tiende (3n^{2} + 5n) / (6n^{2} + 1) cuando n crece?',['0,5','0','3','Infinito'],'Mandan los términos con n^{2}, y su cociente es 3/6.'],
['02.06','Ordena de más lento a más rápido el crecimiento de n^{2}, 2^{n}, n log n y log n.',['log n, n log n, n^{2}, 2^{n}','n log n, log n, 2^{n}, n^{2}','log n, n^{2}, n log n, 2^{n}','2^{n}, n^{2}, n log n, log n'],'Cualquier exponencial con base mayor que 1 acaba superando a cualquier potencia.'],
['02.07','¿Cuál es la derivada de (3x + 1)^{2}?',['6(3x + 1)','2(3x + 1)','9x^{2} + 1','6x'],'Por la regla de la cadena se deriva el cuadrado y se multiplica por 3, la derivada de lo de dentro.'],
['02.07','f′(a) = 0. ¿Qué se puede asegurar sobre x = a?',['Que la tangente es horizontal','Que hay un máximo','Que hay un mínimo','Que la función vale 0'],'x^{3} tiene derivada 0 en 0 y allí no hay máximo ni mínimo. Hace falta mirar el cambio de signo.'],
['02.08','Un coche va a 20 m/s durante 5 s y después frena a ritmo constante hasta pararse en 4 s. ¿Cuánto recorre?',['140 m','180 m','100 m','120 m'],'Es el área bajo la velocidad: un rectángulo de 100 y un triángulo de 20 · 4 / 2 = 40.'],
['02.08','La integral de f entre 0 y 5 vale 12 y entre 0 y 2 vale 15. ¿Cuánto vale entre 2 y 5?',['−3','3','27','−27'],'Las dos partes suman el total, así que 12 − 15 = −3. En ese tramo pesa más el área bajo el eje.'],
['02.09','Minimizas f(x) = x^{2} con pasos x ← x − 0,5 · f′(x) desde x = 8. ¿Dónde estás tras un paso?',['En 0','En 4','En −8','En 7,5'],'f′(8) = 16 y 0,5 · 16 = 8. Con esta función y esta tasa se llega al mínimo de una vez.'],
['02.09','El gradiente de la pérdida es muy grande para un peso y casi cero para otro. ¿Qué suele ayudar?',['Escalar las variables de entrada','Aumentar la tasa de aprendizaje','Empezar con todos los pesos a cero','Quitar el peso con gradiente grande'],'Con escalas muy distintas el valle es estrecho y ninguna tasa va bien en ambas direcciones.'],
['02.10',['¿Por qué puede no terminar este bucle?',{codigo:'x = 0.0\nwhile x != 1.0:\n    x += 0.1'}],['La suma acumulada no llega a ser exactamente 1','El valor de x se desborda','La condición se evalúa antes del cuerpo','Python convierte x en entero'],'0,1 no es exacto en binario y tras diez sumas queda un valor muy cercano a 1. Conviene contar las vueltas con un entero.'],
['02.10','Mides 100 con un error de 1 y 2 con un error de 0,1. ¿Qué medida es mejor en términos relativos?',['La de 100, con un 1 %','La de 2, con un 0,1 %','La de 2, porque su error es menor','Son iguales'],'El error relativo de la segunda es 0,1 / 2 = 5 %. El error absoluto por sí solo no permite compararlas.']
],
problemas:[
{f:'02.02',p:'¿Cuál es la distancia entre los puntos (1, 2, 3) y (3, 5, 9)?',r:7,sol:'La diferencia es (2, 3, 6) y su norma es √(4 + 9 + 36) = √49 = 7.',py:'print((4+9+36)**.5)'},
{f:'02.04',p:'Resuelve 2x + y = 11, x − 3y = −5. ¿Cuánto vale x?',r:4,sol:'De la segunda, x = 3y − 5. Al sustituir, 7y − 10 = 11, así que y = 3 y x = 4.',py:'print((11*-3-1*-5)/(2*-3-1*1))'},
{f:'02.05',p:'¿Cuál es el determinante de la matriz con filas (4, 7) y (2, 5)?',r:6,sol:'4 · 5 − 7 · 2 = 20 − 14 = 6.',py:'print(4*5-7*2)'},
{f:'02.07',p:'¿Cuál es el valor mínimo de f(x) = x^{2} − 6x + 14?',r:5,sol:'f′(x) = 2x − 6 se anula en x = 3, y f(3) = 9 − 18 + 14 = 5.',py:'print(min(x*x-6*x+14 for x in range(-50,50)))'},
{f:'02.08',p:'Aproxima la integral de x^{2} entre 0 y 4 con la regla del trapecio y 2 tramos iguales.',r:24,sol:'Los valores son 0, 4 y 16. Con tramos de 2 sale 2 · (0/2 + 4 + 16/2) = 24. El valor exacto es 21,33.',py:'print(2*(0/2+4+16/2))'},
{f:'02.09',p:'Haces descenso por gradiente con f(x) = (x − 5)^{2}, tasa 0,1 y x = 0 al empezar. ¿Dónde estás tras 2 pasos?',r:1.8,tol:0.001,sol:'f′(0) = −10 lleva a x = 1. f′(1) = −8 lleva a x = 1,8.',py:'x=0\nfor _ in range(2): x-=.1*2*(x-5)\nprint(x)'}
],
programas:[
{ficha:'02.03',t:'Producto de matrices',p:['Escribe `producto(A, B)`, que multiplica dos matrices dadas como listas de filas con enteros.','Si las dimensiones no encajan, devuelve `None`.'],plantilla:String.raw`def producto(A, B):
    return A
`,solucion:String.raw`def producto(A, B):
    if len(A[0]) != len(B):
        return None
    C = []
    for fila in A:
        nueva = []
        for j in range(len(B[0])):
            nueva.append(sum(fila[k] * B[k][j] for k in range(len(B))))
        C.append(nueva)
    return C
`,casos:[['producto([[1, 2], [3, 4]], [[5, 6], [7, 8]])','[[19, 22], [43, 50]]'],['producto([[1, 2, 3]], [[1, 2, 3]])','None'],['producto([[1, 2, 3]], [[4], [5], [6]])','[[32]]'],['producto([[2], [3]], [[4, 5]])','[[8, 10], [12, 15]]'],['producto([[0, 1], [1, 0]], [[7, 8, 9], [1, 2, 3]])','[[1, 2, 3], [7, 8, 9]]']],comentario:'Cada celda es el producto escalar de una fila de A por una columna de B. Encajan cuando las columnas de A son tantas como las filas de B.'},
{ficha:'02.07',t:'Raíz por bisección',p:['La función f(x) = x^{3} + x − n es creciente, así que corta el cero una sola vez.','Escribe `raiz(n)`, que recibe un entero n entre 0 y 1.000 y devuelve la solución de x^{3} + x = n con un error menor que 0,0001.'],plantilla:String.raw`def raiz(n):
    return 0.0
`,solucion:String.raw`def raiz(n):
    a, b = 0.0, 10.0
    while b - a > 0.00001:
        m = (a + b) / 2
        if m ** 3 + m < n:
            a = m
        else:
            b = m
    return (a + b) / 2
`,casos:[['abs(raiz(10) - 2) < 0.0001','True'],['abs(raiz(30) - 3) < 0.0001','True'],['abs(raiz(1) - 0.682328) < 0.0001','True'],['abs(raiz(0)) < 0.0001','True'],['abs(raiz(1000) - 9.966667) < 0.0001','True']],comentario:'En [0, 10] la función cambia de signo. Cada vuelta se queda con la mitad donde sigue el cambio, y con 20 vueltas el intervalo ya mide menos de 0,00001.'}
]})
