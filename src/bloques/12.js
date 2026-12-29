// Bloque 12 · Algoritmos y complejidad
ampliar('12.01',{
minutos:50,
clave:'Un algoritmo se mide contando cuántas operaciones hace y cuánta memoria pide cuando crece la entrada. El cronómetro cambia con cada ordenador. El recuento se mantiene y te dice qué pasará con diez veces más datos.',
objetivos:['Contar las operaciones de un programa con bucles y expresarlas en función de n.','Distinguir el mejor caso, el peor caso y el caso medio.','Separar la memoria auxiliar de la que ocupan los datos de entrada.','Explicar por qué añadir al final de una lista sale barato aunque a veces haya que copiarla entera.'],
requiere:['09.05','11.01'],
abre:['12.02','12.03','12.04'],
desarrollo:[
{t:'Por qué no basta con un cronómetro',p:[
'Imagina dos programas que buscan dorsales repetidos en una carrera. El primero tarda 0,02 segundos y el segundo 0,05. Parece que gana el primero, pero esa medida mezcla demasiadas cosas: el procesador, el lenguaje, lo que hacía el ordenador en ese momento y, sobre todo, el tamaño de la lista que has probado.',
'Con 100 corredores casi cualquier método es rápido. La pregunta útil es otra: si la carrera pasa de 100 a 10.000 participantes, ¿el programa tardará cien veces más, diez mil veces más o casi lo mismo? Para responder hace falta una medida que dependa del algoritmo y no de la máquina.',
'Esa medida es el **coste temporal**: el número de operaciones elementales que ejecuta el algoritmo en función del tamaño de la entrada, que solemos llamar n. El cronómetro sigue siendo necesario para afinar un programa concreto, pero llega después.']},
{t:'Qué cuenta como una operación',p:[
'Se consideran elementales las operaciones que tardan un tiempo acotado sin depender de n: una suma de números pequeños, una comparación, leer `datos[i]` o asignar una variable. Es un modelo simplificado del ordenador. No distingue si una multiplicación cuesta más que una suma, porque esa diferencia es un factor fijo.',
'En la práctica no hace falta contarlo todo. Se elige la **operación dominante**, la que más veces se repite, y se cuenta solo esa. En una búsqueda son las comparaciones con el objetivo. En una ordenación, las comparaciones entre elementos.',
{lista:['Dos bucles seguidos de n vueltas suman: n + n = 2n.','Un bucle dentro de otro multiplica: n vueltas por n vueltas son n^{2}.','Si el bucle interior depende del exterior, hay que sumar término a término. Con `for j in range(i)` salen 0 + 1 + 2 + … + (n − 1) = n(n − 1)/2 vueltas.']},
'Cuidado con las operaciones que parecen elementales y no lo son. En Python, `x in lista` recorre la lista y puede costar n comparaciones. `x in conjunto` cuesta de media un tiempo constante. Las dos ocupan una línea.']},
{t:'Mejor caso, peor caso y caso medio',p:[
'El coste puede depender también de qué datos llegan. Al buscar un dorsal recorriendo la lista de principio a fin, si está el primero basta una comparación. Si está el último o no está, hacen falta n.',
'El **peor caso** es el que más se usa porque da una garantía: nunca tardará más. El **caso medio** exige decir qué entradas consideras probables. Si el dorsal está en la lista y cualquier posición es igual de probable, la media es (1 + 2 + … + n)/n = (n + 1)/2 comparaciones. El **mejor caso** informa poco por sí solo, ya que casi cualquier algoritmo tiene alguna entrada con la que acaba enseguida.']},
{t:'La memoria también se mide',p:[
'El **coste espacial** cuenta la memoria que necesita el algoritmo. Para comparar métodos interesa la **memoria auxiliar**, la que se añade a la entrada. Sumar una lista con un acumulador usa una variable, sea cual sea n. Guardar todas las sumas parciales en otra lista usa n posiciones.',
'La recursión gasta memoria aunque no crees ninguna lista. Cada llamada pendiente ocupa un hueco en la pila, así que una función que se llama a sí misma n veces antes de volver necesita espacio proporcional a n. Lo viste en [[09.08]].',
'Tiempo y memoria se intercambian a menudo. Recordar lo ya visto en un conjunto permite detectar repetidos en una sola pasada a cambio de guardar hasta n elementos.']},
{t:'Coste amortizado: caro a veces, barato en total',p:[
'Una lista de Python reserva algo más de sitio del que usa. Mientras queda hueco, `append` escribe en la siguiente posición. Cuando se llena, reserva un espacio mayor y copia todos los elementos. Esa operación concreta cuesta n.',
'Si la capacidad se duplica cada vez, las copias son 1 + 2 + 4 + 8 + … y su suma no llega a 2n después de n inserciones. Repartido entre todas, cada `append` sale a un número constante de operaciones. A ese reparto se le llama **coste amortizado**. No es una media sobre entradas probables: es una garantía para cualquier secuencia de n inserciones.',
{nota:'El crecimiento real de las listas en CPython es menor que el doble. El argumento funciona igual con cualquier factor fijo mayor que uno. Si creciera sumando siempre 10 huecos, el total de copias sería cuadrático.'}]}
],
formal:[
{n:'Coste temporal',f:'T(n) = número de operaciones con una entrada de tamaño n',d:'Hay que decir qué es n. En una lista es su longitud. En un grafo suelen hacer falta dos medidas, vértices y aristas.'},
{n:'Peor caso',f:'T_{peor}(n) = máx { T(x) : x tiene tamaño n }',d:'La garantía. Vale para todas las entradas de ese tamaño.'},
{n:'Caso medio',f:'T_{medio}(n) = Σ P(x) · T(x)',d:'Suma sobre las entradas de tamaño n, cada una con su probabilidad. Sin declarar esas probabilidades el dato no significa nada.'},
{n:'Suma de los primeros enteros',f:'0 + 1 + 2 + … + (n − 1) = n(n − 1) / 2',d:'Aparece siempre que se comparan todas las parejas de una lista.'},
{n:'Coste amortizado',f:'(coste total de n operaciones) / n',d:'Con capacidad que se duplica, las copias suman menos de 2n, así que el cociente queda por debajo de una constante.'}],
ejemplo:{t:'Dorsales repetidos en una carrera',p:[
'Tienes los dorsales leídos en la meta y quieres saber si hay alguno repetido. Compara dos métodos en el peor caso, que se da cuando no hay ninguno.',
{pasos:[
['Método A: comparar todas las parejas','El primer dorsal se compara con los n − 1 siguientes, el segundo con n − 2, y así hasta el penúltimo. En total n(n − 1)/2 comparaciones. Solo usa dos índices, de modo que la memoria auxiliar es constante.'],
['Método B: recordar los vistos','Se recorre la lista una vez. Para cada dorsal se pregunta si está en un conjunto y, si no está, se añade. Son n consultas y n inserciones. A cambio, el conjunto llega a guardar n elementos.'],
['Pon números','Pulsa para ver cada tamaño. Fíjate en cuánto crece cada columna cuando n se multiplica por diez.']]}],
traza:{cab:['Corredores (n)','A: comparaciones','B: consultas','A dividido entre B'],filas:[['10','45','10','4,5'],['100','4.950','100','49,5'],['1.000','499.500','1.000','499,5'],['10.000','49.995.000','10.000','4.999,5']]},
fin:['Al multiplicar n por diez, el método B hace diez veces más trabajo y el A unas cien veces más. Con una lista de diez dorsales da igual cuál elijas. Con diez mil, el método A hace casi cincuenta millones de comparaciones.','La decisión final depende también de la memoria. En un ordenador, guardar 10.000 enteros no es problema. En un microcontrolador con muy poca RAM, quizá prefieras ordenar los datos en su sitio y comparar vecinos.']},
codigo:[{t:'Cuenta las operaciones en lugar de medir segundos',p:['El programa ejecuta los dos métodos con listas sin repetidos y lleva la cuenta. Antes de pulsar, calcula a mano qué debería salir para n = 200.'],
src:String.raw`def por_parejas(datos):
    cuenta = 0
    for i in range(len(datos)):
        for j in range(i + 1, len(datos)):
            cuenta += 1
            if datos[i] == datos[j]:
                return True, cuenta
    return False, cuenta

def con_conjunto(datos):
    cuenta = 0
    vistos = set()
    for d in datos:
        cuenta += 1
        if d in vistos:
            return True, cuenta
        vistos.add(d)
    return False, cuenta

print("   n  parejas  conjunto")
for n in [10, 100, 200]:
    dorsales = list(range(n))
    a = por_parejas(dorsales)[1]
    b = con_conjunto(dorsales)[1]
    print(f"{n:>4} {a:>8} {b:>9}")`,
observa:['Cambia `dorsales` por `[7] * n` y vuelve a ejecutar. Los dos métodos acaban en una o dos operaciones: has pasado del peor al mejor caso sin tocar el algoritmo.']}],
ejercicios:[
{p:'¿Cuántas veces se ejecuta `total += 1` con n = 20? El programa es `for i in range(n):` y dentro `for j in range(i): total += 1`.',r:190,u:'veces',pista:'La vuelta i del bucle exterior hace i vueltas del interior, empezando por cero.',sol:['Se suma 0 + 1 + 2 + … + 19. Con la fórmula, 20 × 19 / 2 = 190.','Escribir 20 × 20 = 400 es el error habitual: el bucle interior no siempre da n vueltas.'],py:'print(sum(1 for i in range(20) for j in range(i)))'},
{p:'Buscas un dorsal que seguro está en una lista de 99, y cualquier posición es igual de probable. ¿Cuántas comparaciones hace de media la búsqueda de principio a fin?',r:50,u:'comparaciones',pista:'Usa la media de 1, 2, 3, …, 99.',sol:'La media es (n + 1)/2 = 100/2 = 50. Si el dorsal pudiera no estar, habría que añadir ese caso, que cuesta 99, con su probabilidad.',py:'print(sum(range(1,100))/99)'},
{p:'Una lista empieza con capacidad para 1 elemento y duplica la capacidad cada vez que se llena. ¿Cuántos elementos ha copiado en total después de 17 inserciones?',r:31,u:'copias',pista:'Anota la capacidad justo antes de cada ampliación: 1, 2, 4…',sol:['Se amplía al insertar los elementos 2, 3, 5, 9 y 17. En cada ampliación copia los que había: 1 + 2 + 4 + 8 + 16 = 31.','Son menos de 2 × 17 = 34, como anuncia el coste amortizado.'],py:'cap=1;n=0;c=0\nfor _ in range(17):\n    if n==cap:\n        c+=n;cap*=2\n    n+=1\nprint(c)'}],
reto:{t:'El primer dorsal que se repite',p:['Completa `primer_repetido(datos)`. Debe devolver el primer valor que aparece por segunda vez al recorrer la lista de izquierda a derecha, o `None` si no hay repetidos. Hazlo en una sola pasada.','En `[4, 7, 7, 4]` la respuesta es 7, porque su segunda aparición llega antes que la del 4.'],
plantilla:String.raw`def primer_repetido(datos):
    # Recorre los datos una vez y recuerda los que ya has visto
    pass`,
solucion:String.raw`def primer_repetido(datos):
    vistos = set()
    for d in datos:
        if d in vistos:
            return d
        vistos.add(d)
    return None`,
casos:[['primer_repetido([4, 7, 7, 4])','7'],['primer_repetido([1, 2, 3])','None'],['primer_repetido([])','None'],['primer_repetido([5, 1, 2, 5, 1])','5'],['primer_repetido(["ana", "luis", "ana"])','"ana"']],
comentario:'Hace como mucho n consultas y guarda hasta n valores. Con dos bucles también funcionaría, con n(n − 1)/2 comparaciones en el peor caso.'},
practica:['Contar operaciones sirve para detectar problemas antes de que lleguen los datos reales. Un caso muy común es un bucle que hace una consulta a la base de datos por cada elemento de una lista. Con los diez registros de prueba no se nota. Con diez mil en producción son diez mil viajes por la red.','Cuando revises código, busca bucles y pregúntate qué hay dentro. Un `in` sobre una lista, un `lista.insert(0, x)` o una concatenación de textos que crece en cada vuelta esconden recorridos completos.','Después mide. Un perfilador te dirá en qué función se va el tiempo. El análisis explica por qué y qué pasará cuando crezcan los datos. Las dos herramientas se complementan.'],
errores:[
['Contar líneas en lugar de operaciones','Una línea como `max(datos)` recorre toda la lista. El coste depende de lo que hace cada instrucción y de cuántas veces se repite, no de lo corto que quede el programa.'],
['Tomar el mejor caso como referencia','Que una búsqueda pueda acabar a la primera no la hace rápida. Usa el peor caso si necesitas una garantía, o el medio si conoces la distribución de las entradas.'],
['Olvidar la pila en los algoritmos recursivos','Una función recursiva sin listas auxiliares puede necesitar memoria proporcional a n por las llamadas pendientes.'],
['Confundir coste amortizado con caso medio','El caso medio habla de probabilidades sobre las entradas. El amortizado reparte un coste seguro entre una secuencia de operaciones.']],
test:[
['Un programa tiene un bucle de n vueltas y, al terminar, otro de n vueltas. ¿Cuántas vueltas da en total?',['n^{2}','2n','n'],1,'Los bucles van uno detrás del otro, así que se suman. Se multiplicarían si uno estuviera dentro del otro.'],
['¿Qué describe el peor caso?',['El máximo de operaciones entre las entradas de tamaño n','La entrada más grande que admite el programa','Un error de ejecución'],0,'Se fija el tamaño n y se busca la entrada de ese tamaño que más trabajo da.'],
['¿Cuánta memoria auxiliar usa sumar una lista con un acumulador?',['Proporcional a n','Constante','Depende de los valores'],1,'Solo hace falta el acumulador y la posición actual. La lista es la entrada y no se cuenta como auxiliar.'],
['En Python, ¿qué puede costar `x in lista` en el peor caso?',['Una comparación','n comparaciones','n^{2} comparaciones'],1,'Una lista no está indexada por valor. Si x no está, hay que mirar todos los elementos.'],
['¿Por qué `append` tiene coste amortizado constante?',['Porque nunca copia la lista','Porque las copias son poco frecuentes y su suma es proporcional a n','Porque Python usa varios núcleos'],1,'Algunas inserciones copian todo, pero la capacidad crece en proporción y el total de copias queda acotado por una constante por n.']],
fuentes:[['Sedgewick y Wayne · Analysis of Algorithms (inglés)','https://algs4.cs.princeton.edu/14analysis'],['MIT 6.006 · Lección 1, Introduction (inglés)','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec1/'],['Python · Coste de las operaciones con listas, diccionarios y conjuntos (inglés)','https://wiki.python.org/moin/TimeComplexity']]
})
