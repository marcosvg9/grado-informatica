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
['¿Por qué `append` tiene coste amortizado constante?',['Porque Python reserva desde el principio toda la memoria que va a hacer falta','Porque las copias son poco frecuentes y su suma es proporcional a n','Porque nunca llega a copiar la lista'],1,'Algunas inserciones copian todo, pero la capacidad crece en proporción y el total de copias queda acotado por una constante por n.']],
fuentes:[['Sedgewick y Wayne · Analysis of Algorithms (inglés)','https://algs4.cs.princeton.edu/14analysis'],['MIT 6.006 · Lección 1, Introduction (inglés)','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec1/'],['Python · Coste de las operaciones con listas, diccionarios y conjuntos (inglés)','https://docs.python.org/es/3/builtins/time-complexity.html']]
})

ampliar('12.02',{
minutos:60,
clave:'La notación asintótica resume cómo crece un coste cuando n se hace grande. Se queda con el término que manda y olvida las constantes. Sirve para comparar algoritmos sin saber en qué ordenador se van a ejecutar.',
objetivos:['Leer y usar O, Ω y Θ con su significado exacto.','Demostrar una cota buscando las constantes c y n_{0}.','Obtener el orden de un programa a partir de sus bucles y llamadas recursivas.','Estimar cuánto tardará un programa con más datos a partir de una medida.'],
requiere:['12.01','02.01','03.07'],
abre:['12.03','12.05','13.10'],
desarrollo:[
{t:'Qué se conserva y qué se tira',p:[
'Supón que un algoritmo hace 3n^{2} + 10n + 5 operaciones. Con n = 10 los tres términos cuentan: 300, 100 y 5. Con n = 1.000 son 3.000.000, 10.000 y 5. El primero ya aporta el 99,7 % del total.',
'Al crecer n, manda el término de mayor grado. El factor 3 tampoco cambia la forma del crecimiento: si duplicas n, tanto n^{2} como 3n^{2} se multiplican por cuatro. Por eso decimos que el coste es **del orden de n^{2}** y dejamos fuera lo demás.',
'Se pierde información a propósito. Dos algoritmos del mismo orden pueden tardar tiempos muy distintos, y entonces hay que mirar las constantes o medir. Lo que se gana es una comparación que sigue siendo válida al cambiar de máquina.']},
{t:'O, Ω y Θ',p:[
'**O** es una cota superior: el coste crece como mucho así de rápido. **Ω** es una cota inferior: crece al menos así de rápido. **Θ** reúne las dos: crece exactamente a ese ritmo, salvo constantes.',
'Decir que recorrer una lista es O(n^{2}) es cierto y poco útil, igual que decir que una bicicleta pesa menos de una tonelada. Cuando puedas, da la cota más ajustada. En conversaciones de trabajo se suele decir O queriendo decir Θ.',
{nota:'O no significa peor caso. Son dos decisiones separadas: primero eliges qué caso analizas y después das una cota de su crecimiento. Puedes decir que el mejor caso de la búsqueda secuencial es O(1) y que su peor caso es Θ(n).'}]},
{t:'Los órdenes que verás siempre',p:[
'Conviene tener en la cabeza estos ritmos de crecimiento, de menor a mayor. La tabla supone un ordenador que hace cien millones de operaciones por segundo, una cifra redonda para comparar.',
{tabla:{cab:['Orden','Ejemplo','Tamaño n','Tiempo aproximado'],filas:[['log n','Búsqueda binaria','1.000.000','0,2 microsegundos'],['n','Recorrer una lista','1.000.000','0,01 segundos'],['n log n','Ordenar bien','1.000.000','0,2 segundos'],['n^{2}','Comparar todas las parejas','1.000.000','2,8 horas'],['2^{n}','Probar todos los subconjuntos','50','130 días']],pie:'En la última fila n vale 50. Con n = 60 el tiempo se multiplica por 1.024.'}},
{figura:faCurvas({maxX:20,maxY:120,ejeX:'Tamaño de la entrada, n',ejeY:'Operaciones',titulo:'Crecimiento de log n, n, n log n, n al cuadrado y 2 elevado a n',curvas:[['log n',x=>x<1?NaN:Math.log2(x),'#49645f'],['n',x=>x,'#0e6e62'],['n log n',x=>x<1?NaN:x*Math.log2(x),'#2f5f9e'],['n²',x=>x*x,'#a4551a'],['2ⁿ',x=>2**x,'#a12b4c']]}),pie:'Con entradas pequeñas las curvas casi se tocan. La separación aparece enseguida.'}]},
{t:'Cómo se obtiene a partir del código',p:[
{lista:['**Una instrucción detrás de otra:** se suman y queda la mayor. Un recorrido y después un bucle doble dan n + n^{2}, que es Θ(n^{2}).','**Un bucle:** número de vueltas por el coste de cada vuelta.','**Una variable que se duplica o se divide entre dos:** alrededor de log_{2} n vueltas. Con `while n > 1: n //= 2` y n = 1.024 son 10.','**Una condición:** se toma la rama más cara si analizas el peor caso.','**Una llamada a otra función:** cuenta con su propio coste, aunque sea de la biblioteca.']},
'La base del logaritmo da igual dentro de O, porque pasar de una a otra es multiplicar por una constante. Los exponentes no: n^{2} y n^{3} son órdenes distintos.']},
{t:'Programas recursivos',p:[
'Un programa que se llama a sí mismo se describe con una **recurrencia**. Si parte el problema en dos mitades y hace n operaciones para juntar los resultados, T(n) = 2T(n/2) + n.',
'Una forma de resolverla es dibujar los niveles. En el primero hay una parte de tamaño n. En el segundo, dos de n/2. En el tercero, cuatro de n/4. Cada nivel suma n y hay log_{2} n niveles que combinan, así que sale n log n. Lo usarás en [[12.05]].',
'Si solo se sigue por una mitad y el trabajo por nivel es constante, T(n) = T(n/2) + 1. Un paso por nivel da log n, que es el caso de la búsqueda binaria.']}
],
formal:[
{n:'Cota superior',f:'f(n) ∈ O(g(n)) si existen c > 0 y n_{0} tales que f(n) ≤ c · g(n) para todo n ≥ n_{0}',d:'A partir de cierto tamaño, f queda por debajo de un múltiplo fijo de g.'},
{n:'Cota inferior',f:'f(n) ∈ Ω(g(n)) si existen c > 0 y n_{0} tales que f(n) ≥ c · g(n) para todo n ≥ n_{0}',d:'La misma idea por debajo.'},
{n:'Orden exacto',f:'f(n) ∈ Θ(g(n)) si f(n) ∈ O(g(n)) y f(n) ∈ Ω(g(n))',d:'Las constantes de las dos cotas pueden ser distintas.'},
{n:'Suma y producto',f:'O(f) + O(g) = O(máx(f, g))      O(f) · O(g) = O(f · g)',d:'Justifican quedarse con el término mayor y multiplicar los bucles anidados.'},
{n:'Recurrencia de divide y vencerás',f:'T(n) = a · T(n/b) + n^{d}',d:'Con a > b^{d} resulta Θ(n^{log_b a}). Con a = b^{d}, Θ(n^{d} log n). Con a < b^{d}, Θ(n^{d}). Se compara lo que crece el número de partes con lo que baja el trabajo de cada una.'}],
ejemplo:{t:'Demostrar un orden y leer otro en el código',p:[
'Primero una demostración con la definición y después el análisis de un bucle que engaña a primera vista.',
{pasos:[
['Busca la cota superior de 3n^{2} + 10n + 5','Si n ≥ 1, entonces 10n ≤ 10n^{2} y 5 ≤ 5n^{2}. Sumando, 3n^{2} + 10n + 5 ≤ 18n^{2}. Sirven c = 18 y n_{0} = 1, así que está en O(n^{2}).'],
['Busca la cota inferior','Todos los términos son positivos, luego 3n^{2} + 10n + 5 ≥ 3n^{2}. Con c = 3 está en Ω(n^{2}). Las dos cotas juntas dan Θ(n^{2}).'],
['Analiza un bucle doble','El programa hace `for i in range(n):` y dentro `j = 1` y `while j < n: j *= 2`. Hay dos bucles anidados, pero el interior no da n vueltas: j toma los valores 1, 2, 4, 8…'],
['Cuenta las vueltas del interior','Se detiene cuando 2^{k} ≥ n, es decir, tras log_{2} n vueltas redondeando hacia arriba. El total es n · log_{2} n, orden Θ(n log n).']]}],
traza:{cab:['n','Vueltas del while','Total n · vueltas','n^{2}'],filas:[['8','3','24','64'],['100','7','700','10.000'],['1.000','10','10.000','1.000.000'],['1.000.000','20','20.000.000','1.000.000.000.000']]},
fin:['Contar bucles a ojo habría dado n^{2}. Con un millón de elementos esa respuesta se equivoca por un factor de 50.000.']},
codigo:[{t:'La prueba de duplicar la entrada',p:['Si el coste crece como n^{k}, al duplicar n se multiplica por 2^{k}. Mirando ese cociente se reconoce el orden sin conocer la fórmula. El programa cuenta operaciones de tres funciones y calcula el cociente.'],
src:String.raw`def lineal(n):
    cuenta = 0
    for i in range(n):
        cuenta += 1
    return cuenta

def casi_lineal(n):
    cuenta = 0
    for i in range(n):
        j = 1
        while j < n:
            j *= 2
            cuenta += 1
    return cuenta

def cuadratica(n):
    cuenta = 0
    for i in range(n):
        for j in range(i, n):
            cuenta += 1
    return cuenta

for f in [lineal, casi_lineal, cuadratica]:
    print(f.__name__)
    antes = None
    for n in [25, 50, 100, 200]:
        t = f(n)
        razon = "" if antes is None else f"x {t / antes:.2f}"
        print(f"  n={n:<4} {t:>6}  {razon}")
        antes = t`,
observa:['La función lineal se multiplica por 2 y la cuadrática se acerca a 4. En n log n el cociente queda un poco por encima de 2 y baja despacio hacia 2 al crecer n. Por eso cuesta distinguirla de una lineal con pocas medidas.','Añade una función con tres bucles anidados y comprueba que el cociente se acerca a 8. Usa valores de n más pequeños para no agotar el tiempo.']}],
ejercicios:[
{p:'Se cumple 3n + 4 ≤ 4n a partir de cierto entero. ¿Cuál es el menor n_{0} que sirve con c = 4?',r:4,pista:'Resta 3n en los dos lados.',sol:'Queda 4 ≤ n. Con n = 3 se tiene 13 ≤ 12, que es falso. Con n = 4 se tiene 16 ≤ 16. Si eliges c = 7, basta n_{0} = 1. Hay muchas parejas válidas.',py:'print(next(n for n in range(1,99) if all(3*m+4<=4*m for m in range(n,200))))'},
{p:'Un programa de orden n^{2} tarda 2 segundos con 1.000 datos. Si el término cuadrático domina, ¿cuántos segundos tardará con 4.000?',r:32,u:'segundos',pista:'¿Por cuánto se multiplica n? Eleva ese factor al cuadrado.',sol:'La entrada es 4 veces mayor y el tiempo 4^{2} = 16 veces mayor. Son 2 × 16 = 32 segundos.',py:'print(2*(4000/1000)**2)'},
{p:'¿Cuántas vueltas da `while n > 1: n //= 2` empezando con n = 1.000?',r:9,u:'vueltas',pista:'Escribe la serie 1.000, 500, 250, 125, 62…',sol:'La serie sigue con 31, 15, 7, 3, 1. Son 9 divisiones. Coincide con la parte entera de log_{2} 1.000, que vale 9,97.',py:'n=1000;c=0\nwhile n>1:\n    n//=2;c+=1\nprint(c)'},
{p:'Un algoritmo A hace 100n operaciones y otro B hace n^{2}. ¿Cuál es el menor entero n con el que A hace menos operaciones que B?',r:101,pista:'Iguala los dos costes y mira qué pasa justo después.',sol:'Empatan en n = 100. A partir de 101 gana A. Con entradas pequeñas, el algoritmo de peor orden puede ser más rápido, y las bibliotecas lo aprovechan.',py:'print(next(n for n in range(1,999) if 100*n<n*n))'}],
reto:{t:'Adivina el orden a partir de los conteos',p:['`orden(conteos)` recibe las operaciones medidas con n, 2n, 4n… y debe devolver `"constante"`, `"lineal"`, `"cuadratico"` o `"cubico"`. Fíjate en el cociente entre las dos últimas medidas y elige el valor más cercano entre 1, 2, 4 y 8.'],
plantilla:String.raw`def orden(conteos):
    razon = conteos[-1] / conteos[-2]
    # Elige el nombre cuyo cociente (1, 2, 4 u 8) quede más cerca de razon
    return ""`,
solucion:String.raw`def orden(conteos):
    razon = conteos[-1] / conteos[-2]
    nombres = {1: "constante", 2: "lineal", 4: "cuadratico", 8: "cubico"}
    mejor = min(nombres, key=lambda r: abs(razon - r))
    return nombres[mejor]`,
casos:[['orden([100, 200, 400])','"lineal"'],['orden([10, 41, 162, 645])','"cuadratico"'],['orden([8, 64, 512])','"cubico"'],['orden([5, 5, 5])','"constante"'],['orden([325, 1275, 5050, 20100])','"cuadratico"']],
comentario:'Se usa el último cociente porque con entradas mayores pesan menos los términos pequeños. Este método da una pista, no una demostración, y confundiría n con n log n.'},
practica:['La documentación de una biblioteca suele dar el orden de cada operación. Con eso puedes elegir estructura antes de escribir nada: si vas a preguntar muchas veces si un elemento está, un conjunto evita recorrer una lista en cada consulta.','En servicios que reciben datos de usuarios, el orden también afecta a la seguridad. Si una petición permite enviar listas enormes a un proceso cuadrático, pocas peticiones pueden bloquear el servidor. Limitar el tamaño de la entrada es parte del diseño.','Cuando dos opciones tienen el mismo orden, decide midiendo. Recorrer un array seguido en memoria suele ganar a recorrer una lista enlazada, aunque las dos sean Θ(n), porque aprovecha mejor la caché.'],
errores:[
['Creer que O(n) siempre es más rápido que O(n^{2})','El orden compara crecimientos. Con entradas pequeñas pueden mandar las constantes. Con entradas grandes acabará ganando el de menor orden.'],
['Multiplicar bucles que no están anidados','Dos recorridos seguidos son 2n, que es Θ(n).'],
['Contar cada bucle anidado como n','Mira cómo avanza la variable. Si se duplica, da log n vueltas. Si el límite es fijo, da un número constante.'],
['Usar O como sinónimo de peor caso','Primero se elige el caso y después la cota. Son cosas independientes.']],
test:[
['¿Cuál es la cota más ajustada para 2n^{2} + 3n?',['O(n)','O(n^{3})','O(n^{2})'],2,'Para n ≥ 1, la expresión está entre 2n^{2} y 5n^{2}. La cota cúbica es cierta, pero menos precisa.'],
['Un programa recorre una lista entera y después hace una búsqueda binaria. ¿Qué orden tiene?',['Θ(n)','Θ(n log n)','Θ(log n)'],0,'Los costes se suman: n + log n. Manda el término lineal.'],
['¿Qué afirma que un algoritmo sea Θ(n log n)?',['Que n log n es una cota superior e inferior de su crecimiento','Que hace exactamente n log n operaciones con cualquier entrada de tamaño n','Que n log n es solo una cota superior'],0,'Θ permite constantes distintas por arriba y por abajo.'],
['¿Por qué no se escribe la base del logaritmo en O(log n)?',['Porque siempre es la base diez','Porque cambiar de base multiplica por una constante','Porque los logaritmos no afectan al coste'],1,'log_{a} n = log_{b} n / log_{b} a, y ese divisor no depende de n.'],
['¿Qué orden tiene T(n) = 2T(n/2) + n?',['Θ(n)','Θ(n^{2})','Θ(n log n)'],2,'Cada nivel de la recursión suma n y hay del orden de log n niveles.']],
fuentes:[['Notación O grande · Wikipedia','https://es.wikipedia.org/wiki/Cota_superior_asint%C3%B3tica'],['Sedgewick y Wayne · Analysis of Algorithms (inglés)','https://algs4.cs.princeton.edu/14analysis'],['Jeff Erickson · Recursion, capítulo de Algorithms (inglés, libre)','https://jeffe.cs.illinois.edu/teaching/algorithms/book/01-recursion.pdf']]
})

ampliar('12.03',{
minutos:60,
clave:'Si los datos están ordenados, una sola comparación con el elemento central descarta la mitad. Repetirlo encuentra cualquier valor entre un millón con veinte comparaciones. La dificultad está en mover bien los límites.',
objetivos:['Seguir a mano una búsqueda binaria y saber cuándo termina.','Escribirla con un invariante que evite errores en los límites.','Encontrar la primera y la última aparición de un valor repetido.','Aplicar la misma idea para buscar una respuesta numérica y no solo un elemento.'],
requiere:['12.02','11.01'],
abre:['12.05','11.07'],
desarrollo:[
{t:'La idea y su condición',p:[
'Para buscar una palabra en un diccionario de papel lo abres por el medio, miras si tu palabra va antes o después y te olvidas de la otra mitad. La búsqueda binaria hace eso con una lista.',
'Funciona porque los datos están **ordenados según la misma comparación que usas para buscar**. Si el elemento central es menor que el objetivo, todos los que están a su izquierda también lo son. Sin orden, esa conclusión es falsa y el método puede decir que no existe algo que sí está.',
'También hace falta llegar al centro en un paso. En un array basta calcular el índice. En una lista enlazada hay que recorrerla hasta la mitad, así que la ventaja se pierde.']},
{t:'El invariante: qué es cierto en cada vuelta',p:[
'Casi todos los fallos aparecen en los límites. Para evitarlos, fija una frase que sea verdad antes de cada vuelta: **si el objetivo está en la lista, está entre `i` y `j`, los dos incluidos**.',
{lista:['Al empezar, `i = 0` y `j = n − 1` abarcan toda la lista. La frase se cumple.','Si `datos[m]` es menor que el objetivo, ni `m` ni nada a su izquierda sirve. Se pone `i = m + 1`.','Si es mayor, se pone `j = m − 1`.','Si `i` supera a `j`, el intervalo está vacío y el objetivo no está.']},
'El intervalo se acorta en cada vuelta porque `m` queda excluido. Si escribieras `i = m`, con dos elementos podría repetirse la misma situación para siempre.']},
{t:'Valores repetidos: buscar una frontera',p:[
'La versión anterior devuelve alguna posición del valor, no necesariamente la primera. Para saber cuántas veces aparece conviene cambiar la pregunta: ¿cuál es la **primera posición con un valor mayor o igual que x**?',
'Imagina la lista partida en dos zonas. A la izquierda, los menores que x. A la derecha, el resto. Se busca la frontera. Aquí va mejor un intervalo semiabierto, con `i` incluido y `j` sin incluir, y sin parar al encontrar x.',
'Con la primera posición mayor o igual que x y la primera estrictamente mayor que x, la resta da el número de apariciones. En Python son `bisect_left` y `bisect_right`.']},
{t:'Cuánto cuesta',p:[
'Tras cada comparación queda como mucho la mitad de los elementos. Desde n se llega a 1 en la parte entera de log_{2} n pasos, y falta mirar ese último. En el peor caso se examinan ⌊log_{2} n⌋ + 1 elementos: 10 para mil, 20 para un millón y 30 para mil millones.',
'Ordenar cuesta más que una búsqueda lineal. Si solo vas a buscar una vez en datos desordenados, recorrerlos es mejor. La inversión compensa cuando harás muchas búsquedas sobre los mismos datos.']},
{t:'Buscar una respuesta en vez de un elemento',p:[
'La frontera puede estar entre números que nadie ha guardado. Quieres repartir una ruta de varias etapas en 3 días sin cambiar el orden y que el día más largo sea lo más corto posible. Prueba un límite: con 40 km al día, ¿se puede? Si se puede con 40, también con 41, 42 y todos los mayores.',
'Las respuestas forman una fila de noes seguida de síes. Se busca el primer sí por bisección, y comprobar cada límite es un recorrido sencillo. Esta técnica, **búsqueda binaria sobre la respuesta**, sirve siempre que la condición cambie una sola vez.']}
],
formal:[
{n:'Precondición',f:'datos[0] ≤ datos[1] ≤ … ≤ datos[n − 1]',d:'Con el mismo criterio de orden que usa la búsqueda.'},
{n:'Invariante, intervalo cerrado',f:'x está en datos ⟹ x está en datos[i..j]',d:'Se comprueba al empezar y se conserva en cada rama del bucle.'},
{n:'Punto medio',f:'m = i + ⌊(j − i) / 2⌋',d:'Equivale a (i + j) // 2. En lenguajes con enteros de tamaño fijo evita que la suma i + j se desborde.'},
{n:'Coste en el peor caso',f:'T(n) = T(⌊n/2⌋) + 1  ⟹  ⌊log_{2} n⌋ + 1 elementos examinados',d:'Tiempo Θ(log n) y memoria auxiliar constante en la versión con bucle.'},
{n:'Frontera izquierda',f:'izq(x) = primer índice k con datos[k] ≥ x, o n si no hay',d:'El número de apariciones de x es der(x) − izq(x), donde der(x) es el primer índice con datos[k] > x.'}],
ejemplo:{t:'Buscar el 12, que no está',p:['La lista es `[2, 5, 7, 9, 11, 13, 18]`, con índices de 0 a 6. Antes de descubrir cada paso, calcula tú el centro y decide qué mitad se descarta.'],
traza:{cab:['Paso','i','j','m','datos[m]','Decisión'],filas:[['1','0','6','3','9','9 < 12, así que i = 4'],['2','4','6','5','13','13 > 12, así que j = 4'],['3','4','4','4','11','11 < 12, así que i = 5'],['4','5','4','','','i > j. El 12 no está']]},
fin:['Han bastado tres comparaciones, que es el máximo para siete elementos: ⌊log_{2} 7⌋ + 1 = 3.','El valor final de i también informa. Vale 5, justo la posición donde habría que insertar el 12 para mantener la lista ordenada.']},
codigo:[{t:'La frontera, con traza',p:['Esta versión devuelve la primera posición con un valor mayor o igual que x. Fíjate en que el bucle no se detiene al encontrar el valor: sigue hasta dar con el primero.'],
src:String.raw`def izquierda(datos, x):
    i, j = 0, len(datos)
    while i < j:
        m = (i + j) // 2
        print("  i =", i, " j =", j, " m =", m, " valor", datos[m])
        if datos[m] < x:
            i = m + 1
        else:
            j = m
    return i

tiempos = [31, 34, 36, 36, 36, 40, 42]
for x in [36, 37, 99]:
    print("Busco", x)
    print("  posición", izquierda(tiempos, x))`,
observa:['Con 36 devuelve 2, la primera de sus tres apariciones. Con 37 devuelve 5, donde tocaría insertarlo. Con 99 devuelve 7, que es la longitud: antes de leer `datos[7]` hay que comprobar que existe.']},
{t:'Repartir etapas en días',p:['Se busca el menor límite de kilómetros por día que permite completar la ruta en los días disponibles.'],
src:String.raw`def dias_necesarios(etapas, limite):
    dias, hoy = 1, 0
    for km in etapas:
        if hoy + km > limite:
            dias += 1
            hoy = 0
        hoy += km
    return dias

def menor_limite(etapas, dias):
    i, j = max(etapas), sum(etapas)
    while i < j:
        m = (i + j) // 2
        posible = dias_necesarios(etapas, m) <= dias
        print("límite", m, "posible" if posible else "imposible")
        if posible:
            j = m
        else:
            i = m + 1
    return i

print("Respuesta:", menor_limite([12, 18, 9, 22, 15, 11, 14], 3))`,
observa:['El límite no puede ser menor que la etapa más larga ni hace falta que supere la suma. Entre esos dos valores está la frontera.']}],
ejercicios:[
{p:'¿Cuántos elementos examina como máximo la búsqueda binaria en una lista de 1.000.000?',r:20,u:'elementos',pista:'2^{19} = 524.288 y 2^{20} = 1.048.576.',sol:'La parte entera de log_{2} 1.000.000 es 19. Con el último elemento son 20. La búsqueda secuencial podría examinar el millón entero.',py:'import math\nprint(math.floor(math.log2(1000000))+1)'},
{p:'En `[1, 3, 7, 7, 7, 10, 12]`, ¿qué índice devuelve la búsqueda de la primera posición con un valor mayor o igual que 8?',r:5,pista:'El 8 no está. Busca el primer valor que no sea menor que 8.',sol:'Los índices 0 a 4 tienen valores menores que 8. El 10, en el índice 5, es el primero que cumple la condición.',py:'import bisect\nprint(bisect.bisect_left([1,3,7,7,7,10,12],8))'},
{p:'Tienes 1.024 datos desordenados. Ordenarlos cuesta unas 1.024 × 10 comparaciones. Después, cada búsqueda binaria hace 10 y cada búsqueda secuencial 1.024. ¿A partir de cuántas búsquedas compensa ordenar?',r:11,u:'búsquedas',pista:'Plantea 10.240 + 10k < 1.024k.',sol:'Queda 10.240 < 1.014k, es decir, k > 10,1. Desde la undécima búsqueda sale mejor ordenar primero.',py:'print(next(k for k in range(1,99) if 10240+10*k<1024*k))'}],
reto:{t:'Contar apariciones sin recorrerlas',p:['Completa `contar(datos, x)`, que recibe una lista ordenada y devuelve cuántas veces aparece x. Usa dos búsquedas de frontera para que cueste Θ(log n) aunque el valor se repita miles de veces.'],
plantilla:String.raw`def contar(datos, x):
    # 1. Primer índice con valor >= x
    # 2. Primer índice con valor > x
    return 0`,
solucion:String.raw`def frontera(datos, cumple):
    i, j = 0, len(datos)
    while i < j:
        m = (i + j) // 2
        if cumple(datos[m]):
            j = m
        else:
            i = m + 1
    return i

def contar(datos, x):
    izq = frontera(datos, lambda v: v >= x)
    der = frontera(datos, lambda v: v > x)
    return der - izq`,
casos:[['contar([1, 3, 7, 7, 7, 10], 7)','3'],['contar([1, 3, 7, 7, 7, 10], 8)','0'],['contar([], 5)','0'],['contar([4, 4, 4, 4], 4)','4'],['contar(list(range(1000)), 999)','1']],
comentario:'La función `frontera` recibe la condición como argumento, así que la misma sirve para las dos búsquedas. Usar `datos.count(x)` daría el mismo resultado recorriendo toda la lista.'},
practica:['En Python tienes el módulo `bisect`. `insort` mantiene una lista ordenada al insertar, pero la inserción sigue siendo Θ(n) porque hay que desplazar elementos: la búsqueda es rápida y el hueco no.','`git bisect` busca el cambio que introdujo un fallo entre cientos de versiones. Pide marcar una versión buena y otra mala, y prueba siempre la del medio. Es la búsqueda de una frontera.','Los índices de las bases de datos aplican la misma idea con árboles anchos, que reducen los accesos a disco. Verás la relación en [[11.08]] y [[15.08]].','En 2006, Joshua Bloch explicó que la búsqueda binaria de la biblioteca de Java llevaba años con un fallo. Calculaba `(low + high) / 2` y, con arrays de más de mil millones de elementos, la suma se salía del rango de un entero de 32 bits.'],
errores:[
['Buscar en datos sin ordenar','No da error. Devuelve una respuesta que a veces es correcta, y eso lo hace más peligroso.'],
['Mezclar los dos tipos de intervalo','Si `j` empieza en `len(datos)`, el bucle es `while i < j` y se asigna `j = m`. Si empieza en `len(datos) − 1`, es `while i <= j` y `j = m − 1`. Combinar piezas de una y otra produce bucles infinitos o elementos sin mirar.'],
['Dar por hecho que devuelve la primera aparición','La versión clásica para en cualquiera de las repetidas. Si importa cuál, usa la búsqueda de frontera.'],
['Ordenar para una sola búsqueda','Recorrer cuesta Θ(n) y ordenar comparando, Θ(n log n). Ordena si vas a consultar muchas veces.']],
test:[
['¿Qué permite descartar una mitad al mirar el valor central?',['Que la lista tenga una cantidad impar de elementos','Que esté ordenada con la misma comparación','Que no haya valores repetidos'],1,'El orden asegura que los descartados tampoco pueden ser el objetivo. Los repetidos no molestan.'],
['Si duplicas el tamaño de la lista, ¿cuántos elementos más se examinan en el peor caso?',['Uno','El doble','Diez'],0,'El logaritmo en base dos aumenta en uno al duplicar n.'],
['Con intervalo cerrado, `datos[m]` es menor que x. ¿Qué asignación es correcta?',['i = m','j = m − 1','i = m + 1'],2,'La posición m ya está descartada. Con i = m el bucle podría no terminar.'],
['¿Por qué no se usa en listas enlazadas?',['Porque una lista enlazada no se puede ordenar','Porque llegar al centro exige recorrer nodos','Porque no se sabe cuántos nodos tiene'],1,'El ahorro depende de acceder a cualquier posición en tiempo constante.'],
['¿Cuándo se puede buscar una respuesta numérica por bisección?',['Cuando la condición pasa una sola vez de no cumplirse a cumplirse','Cuando la respuesta es un número entero y no un decimal','Cuando la condición se cumple al menos en un punto'],0,'Hace falta una única frontera. Si la condición sube y baja, descartar una mitad puede eliminar la solución.']],
fuentes:[['Python · Módulo bisect (inglés)','https://docs.python.org/3/library/bisect.html'],['Joshua Bloch · Nearly All Binary Searches and Mergesorts are Broken (inglés)','https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/'],['Búsqueda binaria · Wikipedia','https://es.wikipedia.org/wiki/B%C3%BAsqueda_binaria']]
})

ampliar('12.04',{
minutos:60,
clave:'Burbuja, selección e inserción ordenan con dos bucles y casi sin memoria extra. En general son cuadráticos, pero inserción es muy rápida cuando los datos ya están casi en orden, y por eso sigue dentro de las bibliotecas actuales.',
objetivos:['Ejecutar a mano los tres métodos y contar comparaciones y movimientos.','Relacionar el trabajo de inserción con el número de inversiones.','Explicar qué es una ordenación estable y cuándo importa.','Elegir método según el tamaño y el estado de los datos.'],
requiere:['12.01','12.02'],
abre:['12.05'],
desarrollo:[
{t:'Burbuja: arreglar vecinos',p:[
'Se recorre la lista comparando cada elemento con el siguiente. Si están al revés, se intercambian. Al acabar la primera pasada, el mayor ha llegado al final. La segunda pasada puede ignorar esa última posición, la tercera las dos últimas, y así.',
'Una mejora sencilla es anotar si ha habido intercambios. Una pasada sin ninguno indica que la lista está ordenada y se puede parar. Con datos ya ordenados bastan n − 1 comparaciones.']},
{t:'Selección: buscar el mínimo',p:[
'Se busca el menor elemento de toda la lista y se pone en la primera posición. Después, el menor del resto en la segunda. La parte izquierda queda siempre ordenada y con sus valores definitivos.',
'Hace n(n − 1)/2 comparaciones pase lo que pase, porque para asegurar un mínimo hay que mirar todos los pendientes. A cambio, intercambia como mucho n − 1 veces. Interesa cuando mover un elemento cuesta mucho más que compararlo.']},
{t:'Inserción: como ordenar cartas en la mano',p:[
'Se toma el siguiente elemento y se desliza hacia la izquierda hasta su sitio entre los que ya están ordenados. Los mayores que él se desplazan una posición.',
'Si los datos están casi ordenados, cada elemento se mueve poco y el coste se acerca a n. Si llegan justo al revés, cada uno cruza todos los anteriores y salen n(n − 1)/2 desplazamientos.']},
{t:'Inversiones: medir el desorden',p:[
'Una **inversión** es una pareja de elementos que están en orden contrario al deseado. En `[3, 1, 2]` hay dos: 3 con 1 y 3 con 2. Una lista ordenada tiene cero y una invertida tiene el máximo, n(n − 1)/2.',
'Intercambiar dos vecinos desordenados elimina exactamente una inversión. De ahí sale una conclusión potente: cualquier método que solo arregle vecinos necesita tantos intercambios como inversiones haya. Burbuja e inserción hacen justo esa cantidad.',
'Para bajar de n^{2} hay que mover elementos lejos de una vez, y eso hacen los métodos de [[12.05]].']},
{t:'Estabilidad',p:[
'Una ordenación es **estable** si los elementos con la misma clave conservan el orden que traían. Tienes una clasificación ordenada por nombre y la ordenas por tiempo. Con un método estable, quienes empatan siguen por orden alfabético.',
'Burbuja e inserción son estables si solo mueven cuando un elemento es estrictamente mayor que otro. Basta escribir `>=` en lugar de `>` para perderlo. La selección habitual no lo es, porque un intercambio lejano puede saltar por encima de un igual.',
{tabla:{cab:['Método','Mejor caso','Peor caso','Movimientos','Estable'],filas:[['Burbuja con parada','n − 1 comparaciones','n(n − 1)/2','Uno por inversión','Sí'],['Selección','n(n − 1)/2','n(n − 1)/2','Hasta n − 1 intercambios','No'],['Inserción','n − 1 comparaciones','n(n − 1)/2','Uno por inversión','Sí']],pie:'Los tres usan memoria auxiliar constante.'}}]}
],
formal:[
{n:'Comparaciones de selección',f:'(n − 1) + (n − 2) + … + 1 = n(n − 1) / 2',d:'No depende de los datos.'},
{n:'Inversión',f:'pareja (i, j) con i < j y datos[i] > datos[j]',d:'El número de inversiones va de 0 a n(n − 1)/2.'},
{n:'Desplazamientos de inserción',f:'desplazamientos = número de inversiones',d:'Las comparaciones quedan entre ese número y ese número más n − 1.'},
{n:'Media con un orden al azar',f:'inversiones medias = n(n − 1) / 4',d:'Cada pareja tiene la mitad de probabilidad de estar al revés, si no hay repetidos.'},
{n:'Invariante de inserción',f:'antes de la vuelta i, datos[0..i − 1] está ordenado',d:'Contiene los mismos elementos que había al principio en esas posiciones. Al terminar, i = n y toda la lista está ordenada.'}],
ejemplo:{t:'Inserción sobre [5, 2, 4, 1]',p:['La lista tiene cinco inversiones: 5 con 2, 5 con 4, 5 con 1, 2 con 1 y 4 con 1. Según lo anterior, harán falta cinco desplazamientos. Compruébalo paso a paso.'],
traza:{cab:['Elemento','Lista antes','Se desplazan','Lista después'],filas:[['2','5 | 2 4 1','5','2 5 | 4 1'],['4','2 5 | 4 1','5','2 4 5 | 1'],['1','2 4 5 | 1','5, 4 y 2','1 2 4 5']],pie:'La barra separa la parte ordenada de la pendiente.'},
fin:['Son 1 + 1 + 3 = 5 desplazamientos, uno por inversión. Con `[1, 2, 4, 5]` habría cero y solo se harían tres comparaciones.','En el simulador puedes comparar burbuja y selección con los mismos datos y ver cómo cambian los contadores.']},
codigo:[{t:'Los tres métodos con contadores',p:['El programa ordena tres listas: una mezclada, una casi ordenada y una invertida. Antes de ejecutar, piensa qué columna no va a cambiar entre las tres.'],
src:String.raw`def burbuja(a):
    comp = mov = 0
    for fin in range(len(a) - 1, 0, -1):
        cambios = 0
        for j in range(fin):
            comp += 1
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                cambios += 1
        mov += cambios
        if cambios == 0:
            break
    return comp, mov

def seleccion(a):
    comp = mov = 0
    for i in range(len(a) - 1):
        m = i
        for j in range(i + 1, len(a)):
            comp += 1
            if a[j] < a[m]:
                m = j
        if m != i:
            a[i], a[m] = a[m], a[i]
            mov += 1
    return comp, mov

def insercion(a):
    comp = mov = 0
    for i in range(1, len(a)):
        x, j = a[i], i
        while j > 0:
            comp += 1
            if a[j - 1] <= x:
                break
            a[j] = a[j - 1]
            j -= 1
            mov += 1
        a[j] = x
    return comp, mov

listas = {
    "mezclada": [6, 3, 7, 2, 8, 1, 5, 4],
    "casi en orden": [1, 2, 4, 3, 5, 6, 8, 7],
    "al revés": [8, 7, 6, 5, 4, 3, 2, 1],
}
for nombre, datos in listas.items():
    print(nombre)
    for metodo in [burbuja, seleccion, insercion]:
        copia = datos[:]
        comp, mov = metodo(copia)
        print(f"  {metodo.__name__:<10} comparaciones {comp:>2}  movimientos {mov:>2}")`,
observa:['Selección hace 28 comparaciones en las tres. Burbuja e inserción coinciden siempre en movimientos, porque los dos eliminan una inversión cada vez.','Un movimiento de inserción es una asignación y uno de burbuja o selección es un intercambio, que cuesta algo más. No son unidades idénticas.']}],
ejercicios:[
{p:'¿Cuántas inversiones tiene `[3, 1, 4, 2]`?',r:3,u:'inversiones',pista:'Para cada elemento, cuenta cuántos menores tiene a su derecha.',sol:'El 3 tiene a su derecha el 1 y el 2. El 4 tiene el 2. En total, 2 + 1 = 3.',py:'a=[3,1,4,2]\nprint(sum(a[i]>a[j] for i in range(4) for j in range(i+1,4)))'},
{p:'¿Cuántas comparaciones hace selección con 100 elementos ya ordenados?',r:4950,u:'comparaciones',pista:'No puede saber que ya estaban ordenados.',sol:'100 × 99 / 2 = 4.950, las mismas que con cualquier otra lista de 100.',py:'print(100*99//2)'},
{p:'Burbuja, con parada cuando no hay cambios, recibe 50 elementos ya ordenados. ¿Cuántas comparaciones hace?',r:49,u:'comparaciones',pista:'¿Cuántas pasadas necesita para darse cuenta?',sol:'Una pasada compara los 49 pares de vecinos, no cambia nada y termina. Sin la parada haría 1.225.',py:'print(50-1)'}],
reto:{t:'Clasificación por tiempo, con empates en su sitio',p:['Escribe `ordenar(corredores)`. Recibe parejas `(nombre, minutos)` y devuelve una lista nueva ordenada por minutos. Quienes empatan deben mantener el orden de entrada. Prográmalo con inserción, sin usar `sorted` ni `sort`.'],
plantilla:String.raw`def ordenar(corredores):
    a = list(corredores)
    # Inserta cada corredor en su sitio comparando a[j - 1][1] con su tiempo
    return a`,
solucion:String.raw`def ordenar(corredores):
    a = list(corredores)
    for i in range(1, len(a)):
        x, j = a[i], i
        while j > 0 and a[j - 1][1] > x[1]:
            a[j] = a[j - 1]
            j -= 1
        a[j] = x
    return a`,
casos:[['ordenar([("Eva", 40), ("Leo", 35)])','[("Leo", 35), ("Eva", 40)]'],['ordenar([("Ana", 38), ("Bea", 35), ("Carlos", 38), ("Dani", 35)])','[("Bea", 35), ("Dani", 35), ("Ana", 38), ("Carlos", 38)]'],['ordenar([])','[]'],['ordenar([("Ana", 3), ("Bea", 2), ("Carlos", 1)])','[("Carlos", 1), ("Bea", 2), ("Ana", 3)]']],
comentario:'La comparación usa `>` estricto. Con `>=`, Carlos adelantaría a Ana aunque hayan empatado y el segundo caso fallaría.'},
practica:['No uses estos métodos para ordenar listas grandes: `sorted` y `list.sort` son mejores en casi cualquier situación. Lo que vas a reutilizar es el criterio: comparaciones frente a movimientos, estado inicial de los datos y estabilidad.','Inserción sí está en producción. Muchas bibliotecas la aplican a trozos pequeños, donde su sencillez compensa el orden cuadrático. La ordenación de Python aprovecha además los tramos que ya llegan ordenados.','La estabilidad está garantizada en Python, y permite ordenar por varios criterios en pasos: primero por el menos importante y al final por el principal.'],
errores:[
['Creer que selección termina antes si los datos están ordenados','Siempre hace n(n − 1)/2 comparaciones. Los que se benefician son inserción y burbuja con parada.'],
['Perder un valor al desplazar','En inserción hay que guardar el elemento antes de mover los demás. Si no, el primer desplazamiento lo sobrescribe.'],
['Romper la estabilidad con un signo','Cambiar `>` por `>=` sigue ordenando bien los números, pero altera los empates. El fallo solo se ve con registros que tienen más campos.'],
['Comparar métodos por un solo contador','Selección mueve poco y compara mucho. Qué pesa más depende del tipo de dato.']],
test:[
['¿Cuántas comparaciones hace selección con ocho elementos?',['28','7','64'],0,'La suma 7 + 6 + … + 1 vale 28.'],
['¿Qué método conviene para 10.000 datos en los que solo dos vecinos están cambiados?',['Selección','Inserción','Da igual'],1,'Hay una inversión, así que inserción hace un desplazamiento y unas 10.000 comparaciones. Selección haría casi cincuenta millones.'],
['¿Qué garantiza una ordenación estable?',['Que tarda lo mismo aunque los datos lleguen desordenados','Que los elementos con igual clave conservan su orden relativo','Que no necesita memoria extra para ordenar'],1,'Importa cuando ordenas registros que ya tenían un orden previo.'],
['¿Cuántas inversiones elimina intercambiar dos vecinos desordenados?',['Una','Dos','Depende del resto de la lista'],0,'Cambia solo la relación entre esos dos. Con los demás siguen a la izquierda o a la derecha igual que antes.'],
['Tras la primera pasada completa de burbuja, ¿qué es seguro?',['El menor está al principio','La mitad está ordenada','El mayor está al final'],2,'El mayor gana todas las comparaciones y avanza hasta la última posición.']],
fuentes:[['Sedgewick y Wayne · Elementary Sorts (inglés)','https://algs4.cs.princeton.edu/21elementary'],['Python · Técnicas de ordenación (inglés)','https://docs.python.org/3/howto/sorting.html'],['MIT 6.006 · Lección 3, Sorting (inglés)','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec3/']]
})

ampliar('12.05',{
minutos:75,
clave:'Dividir la lista, ordenar las partes y combinarlas baja el coste de n^{2} a n log n. Mezcla reparte sin mirar y trabaja al juntar. Rápida trabaja al repartir y ya no tiene que juntar.',
objetivos:['Fusionar dos listas ordenadas en una sola pasada.','Justificar el coste n log n con el árbol de recursión.','Explicar por qué un mal pivote vuelve cuadrática la ordenación rápida y cómo evitarlo.','Saber qué límite tiene cualquier ordenación basada en comparaciones.'],
requiere:['12.04','09.08','03.07'],
abre:['12.08','11.09'],
desarrollo:[
{t:'Divide y vencerás',p:[
'Los métodos elementales arreglan el desorden de uno en uno. Aquí se cambia de estrategia: partir el problema en trozos más pequeños del mismo tipo, resolver cada uno y combinar los resultados. Una lista de cero o un elemento ya está ordenada, y ese es el caso base.',
'¿Por qué ayuda partir? Ordenar 1.000 elementos comparando parejas cuesta unas 500.000 comparaciones. Dos mitades de 500 cuestan unas 125.000 cada una, 250.000 en total, y juntarlas añade menos de 1.000. Con un solo corte ya se ahorra casi la mitad. Se repite el corte hasta que no queda nada que partir.']},
{t:'Ordenación por mezcla',p:[
'La pieza central es **fusionar** dos listas que ya están ordenadas. Se comparan sus primeros elementos, sale el menor y se avanza en esa lista. Cuando una se acaba, se añade lo que queda de la otra. Cada comparación coloca un elemento, así que fusionar n elementos cuesta como mucho n − 1 comparaciones.',
{figura:faNiveles({titulo:'Árbol de recursión de la ordenación por mezcla con ocho elementos',niveles:[['8'],['4','4'],['2','2','2','2'],['1','1','1','1','1','1','1','1']],notas:['8 al fusionar','4 + 4 = 8','2 × 4 = 8','caso base']}),pie:'Tamaño de cada parte. Hay log₂ 8 = 3 niveles que fusionan y en cada uno se colocan los 8 elementos.'},
'El reparto siempre es por la mitad, sin mirar los valores. Por eso el coste es Θ(n log n) en todos los casos. El precio es la memoria: la fusión habitual en un array necesita espacio auxiliar para n elementos. Si en los empates sale primero el de la izquierda, el método es estable.']},
{t:'Ordenación rápida',p:[
'Se elige un elemento, el **pivote**, y se separan los demás en menores y mayores. Después de repartir, el pivote está en su posición definitiva. Se repite con cada lado y no hace falta fusionar nada.',
'El reparto puede hacerse dentro del propio array, con intercambios. Solo se necesita memoria para la pila de llamadas. Además recorre posiciones seguidas, algo que la caché del procesador agradece. La versión habitual no es estable.']},
{t:'El pivote decide',p:[
'Si el pivote cae cerca del centro, las dos partes son parecidas y el coste es del orden de n log n. Si siempre es el menor o el mayor, un lado queda vacío y el otro con n − 1 elementos. Entonces se hacen (n − 1) + (n − 2) + … + 1 comparaciones, el mismo resultado cuadrático de selección.',
'Con el primer elemento como pivote, el peor caso aparece con datos **ya ordenados**, que en la práctica son muy frecuentes. Elegir el pivote al azar no elimina el peor caso, pero hace que ninguna entrada concreta lo provoque de forma sistemática. La media queda en unas 1,39 n log_{2} n comparaciones.',
'Otro caso delicado es una lista con muchos valores iguales. Si todos van al mismo lado, el reparto vuelve a ser malo. Se resuelve separando en tres zonas: menores, iguales y mayores.']},
{t:'¿Se puede bajar de n log n?',p:[
'Comparando elementos, no. Una lista de n valores distintos puede llegar en n! órdenes. Cada comparación tiene dos respuestas, así que k comparaciones distinguen como mucho 2^{k} situaciones. Para separarlas todas hace falta 2^{k} ≥ n!, es decir, k ≥ log_{2}(n!), que crece como n log n.',
'Hay métodos que no comparan. Si las claves son enteros de un rango pequeño, basta contar cuántas veces aparece cada una y el coste pasa a ser lineal en n más el rango. No contradice el límite, porque usa más información que el resultado de una comparación.']}
],
formal:[
{n:'Mezcla',f:'T(n) = 2T(n/2) + n  ⟹  Θ(n log n)',d:'Mejor, medio y peor caso. Memoria auxiliar Θ(n) en la versión con arrays.'},
{n:'Rápida, reparto equilibrado',f:'T(n) = 2T(n/2) + n  ⟹  Θ(n log n)',d:'También se obtiene ese orden si cada reparto deja, por ejemplo, un 10 % a un lado y un 90 % al otro.'},
{n:'Rápida, peor reparto',f:'T(n) = T(n − 1) + n  ⟹  Θ(n^{2})',d:'El pivote es siempre un extremo.'},
{n:'Invariante de la fusión',f:'la salida contiene los menores elementos ya extraídos, en orden',d:'Los que quedan en cada lista son mayores o iguales que el último que salió.'},
{n:'Límite de las comparaciones',f:'k ≥ log_{2}(n!) ∈ Θ(n log n)',d:'Vale para el peor caso de cualquier algoritmo que solo compare.'}],
ejemplo:{t:'Ordenar [7, 3, 6, 1] por mezcla',p:[
{pasos:[
['Divide','`[7, 3]` y `[6, 1]`. Después, cuatro listas de un elemento.'],
['Fusiona de uno en uno','7 con 3 da `[3, 7]`. 6 con 1 da `[1, 6]`. Llevas dos comparaciones.'],
['Fusiona las mitades','Quedan `[3, 7]` y `[1, 6]`. Sigue la tabla y decide en cada paso qué elemento sale.']]}],
traza:{cab:['Izquierda','Derecha','Comparación','Sale','Resultado'],filas:[['3 7','1 6','3 con 1','1','1'],['3 7','6','3 con 6','3','1 3'],['7','6','7 con 6','6','1 3 6'],['7','vacía','ninguna','7','1 3 6 7']]},
fin:['En total son 1 + 1 + 3 = 5 comparaciones. Comparando todas las parejas serían 6. Con cuatro elementos la diferencia es mínima. Con un millón son unos 20 millones frente a 500.000 millones.']},
codigo:[{t:'Mezcla frente a rápida con distintos pivotes',p:['Se cuentan comparaciones con el pivote en rápida y entre cabeceras en mezcla. La entrada tiene 128 elementos, primero en orden y después mezclados con una fórmula fija para que el resultado sea siempre el mismo.'],
src:String.raw`cuenta = [0]

def mezcla(a):
    if len(a) <= 1:
        return a
    m = len(a) // 2
    izq, der = mezcla(a[:m]), mezcla(a[m:])
    salida, i, j = [], 0, 0
    while i < len(izq) and j < len(der):
        cuenta[0] += 1
        if izq[i] <= der[j]:
            salida.append(izq[i])
            i += 1
        else:
            salida.append(der[j])
            j += 1
    return salida + izq[i:] + der[j:]

def rapida(a, elegir):
    if len(a) <= 1:
        return a
    p = elegir(a)
    pivote = a[p]
    menores, mayores = [], []
    for k in range(len(a)):
        if k != p:
            cuenta[0] += 1
            if a[k] < pivote:
                menores.append(a[k])
            else:
                mayores.append(a[k])
    return rapida(menores, elegir) + [pivote] + rapida(mayores, elegir)

def primero(a):
    return 0

def centro(a):
    return len(a) // 2

n = 128
en_orden = list(range(n))
mezclados = [(i * 37 + 11) % n for i in range(n)]

for nombre, datos in [("en orden", en_orden), ("mezclados", mezclados)]:
    print(nombre)
    for etiqueta, ordenar in [
        ("mezcla", mezcla),
        ("rápida, primero", lambda a: rapida(a, primero)),
        ("rápida, centro", lambda a: rapida(a, centro)),
    ]:
        cuenta[0] = 0
        correcto = ordenar(datos) == en_orden
        print(f"  {etiqueta:<16} {cuenta[0]:>5}", "ok" if correcto else "mal")`,
observa:['Con datos en orden y el primer elemento como pivote salen 8.128 comparaciones, que son 128 × 127 / 2. El mismo algoritmo con el pivote central hace menos de 700.','El pivote central tampoco es una garantía. Se puede construir una entrada que lo haga cuadrático. Lo habitual es usar un pivote al azar o la mediana de varios elementos.','Esta versión crea listas nuevas para que se lea bien. Una implementación seria reparte dentro del mismo array.']}],
ejercicios:[
{p:'¿Cuántas comparaciones hacen falta como máximo para fusionar dos listas ordenadas de 8 elementos cada una?',r:15,u:'comparaciones',pista:'¿Qué ocurre con el último elemento que queda?',sol:'Cada comparación saca un elemento y el último sale solo. Son 16 − 1 = 15. Si todos los de una lista fueran menores que los de la otra, bastarían 8.',py:'print(8+8-1)'},
{p:'Rápida elige siempre el primer elemento como pivote y recibe 20 valores distintos ya ordenados. ¿Cuántas comparaciones con el pivote hace en total?',r:190,u:'comparaciones',pista:'El primer reparto compara 19 veces y deja un lado vacío.',sol:'19 + 18 + … + 1 = 20 × 19 / 2 = 190.',py:'print(sum(range(20)))'},
{p:'Según el límite log_{2}(n!), ¿cuántas comparaciones necesita como mínimo, en el peor caso, cualquier método para ordenar 5 elementos?',r:7,u:'comparaciones',pista:'5! = 120. Busca la primera potencia de dos que no sea menor.',sol:'2^{6} = 64 no alcanza y 2^{7} = 128 sí. Hacen falta al menos 7. Para 5 elementos se conoce un método que las consigue.',py:'import math\nprint(math.ceil(math.log2(math.factorial(5))))'}],
reto:{t:'Fusionar dos clasificaciones',p:['Dos llegadas a meta registran tiempos ya ordenados. Escribe `fusionar(a, b)`, que devuelve una sola lista ordenada recorriendo cada una una vez. No uses `sorted` ni `sort`, y no modifiques las listas recibidas.'],
plantilla:String.raw`def fusionar(a, b):
    salida = []
    i, j = 0, 0
    # Compara a[i] con b[j] y avanza en la lista de la que salga el menor
    return salida`,
solucion:String.raw`def fusionar(a, b):
    salida = []
    i, j = 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            salida.append(a[i])
            i += 1
        else:
            salida.append(b[j])
            j += 1
    return salida + a[i:] + b[j:]`,
casos:[['fusionar([31, 36, 40], [33, 35])','[31, 33, 35, 36, 40]'],['fusionar([], [1, 2])','[1, 2]'],['fusionar([1, 2], [])','[1, 2]'],['fusionar([5, 5], [5])','[5, 5, 5]'],['fusionar([1, 2, 3], [10, 11])','[1, 2, 3, 10, 11]']],
comentario:'Al salir del bucle una de las listas se ha terminado, así que uno de los dos trozos finales está vacío. Usar `b.pop(0)` parecería más corto, pero desplaza toda la lista en cada paso y cambia el orden del algoritmo.'},
practica:['La ordenación de Python combina ideas de esta ficha y de la anterior: detecta tramos ya ordenados, alarga los cortos con inserción y los fusiona. Se conoce como Timsort. En el peor caso es Θ(n log n) y con datos ya ordenados le basta un recorrido.','Fusionar sirve también cuando los datos no caben en memoria. Se ordenan trozos, se guardan en disco y se fusionan leyendo un poco de cada uno. Las bases de datos lo hacen en consultas grandes.','Para obtener los diez mejores de un millón no hace falta ordenarlo todo. Un montículo de diez elementos lo resuelve en una pasada. Repasa [[11.09]].'],
errores:[
['Olvidar el caso base','Sin parar en listas de cero o un elemento, la recursión no termina. Al repartir en rápida puede aparecer una lista vacía.'],
['Dejar el pivote dentro de una de las partes','Si el pivote viaja con los mayores, una lista puede no reducirse nunca. Hay que apartarlo.'],
['Creer que rápida es siempre n log n','Es su comportamiento medio con buenos pivotes. El peor caso sigue siendo cuadrático.'],
['Pensar que ordenar por conteo contradice el límite','El límite solo afecta a los métodos que comparan elementos entre sí.']],
test:[
['Al fusionar [1, 9] y [4, 6], ¿qué valor sale en segundo lugar?',['4','6','9'],0,'Después del 1, las cabeceras son 9 y 4. Sale el 4.'],
['¿Cuándo es cuadrática la ordenación rápida?',['Cuando los pivotes dividen la lista en dos mitades muy parecidas','Cuando los pivotes dejan casi todos los elementos en un lado','Cuando la lista tiene longitud impar'],1,'La recursión baja de uno en uno y se suman n − 1, n − 2, y así sucesivamente.'],
['¿Qué necesita la mezcla habitual sobre arrays que rápida puede evitar?',['Que los datos sean números y no textos','Memoria auxiliar proporcional a n','Que no haya valores repetidos'],1,'La fusión escribe en un espacio aparte.'],
['¿Cuántos niveles que fusionan hay al ordenar 1.024 elementos por mezcla?',['10','32','512'],0,'log_{2} 1.024 = 10. En cada nivel se colocan los 1.024 elementos.'],
['¿Qué se consigue eligiendo el pivote al azar?',['Eliminar por completo la posibilidad del peor caso cuadrático','Que la ordenación sea estable con claves repetidas','Que ninguna entrada fija provoque siempre malos repartos'],2,'El peor caso sigue siendo posible, pero depende del azar y resulta muy improbable en listas grandes.']],
fuentes:[['Sedgewick y Wayne · Mergesort (inglés)','https://algs4.cs.princeton.edu/22mergesort'],['Sedgewick y Wayne · Quicksort (inglés)','https://algs4.cs.princeton.edu/23quicksort'],['Python · Técnicas de ordenación (inglés)','https://docs.python.org/3/howto/sorting.html']]
})

ampliar('12.06',{
minutos:70,
clave:'Recorrer un grafo es visitar todo lo alcanzable sin pasar dos veces por el mismo sitio. BFS usa una cola y avanza en círculos alrededor del origen. DFS usa una pila y sigue un camino hasta el final antes de volver.',
objetivos:['Ejecutar los dos recorridos a mano anotando la cola o la pila.','Obtener distancias en número de aristas y reconstruir el camino con BFS.','Usar DFS para detectar ciclos y ordenar tareas con dependencias.','Calcular el coste según cómo se guarda el grafo.'],
requiere:['03.08','11.04','11.05','11.10'],
abre:['12.07','12.10','13.02'],
desarrollo:[
{t:'Qué significa recorrer un grafo',p:[
'Un grafo son vértices unidos por aristas: cruces y calles, personas y amistades, páginas y enlaces. Recorrerlo responde preguntas como a dónde puedo llegar, cuántos pasos hacen falta o qué partes están desconectadas.',
'A diferencia de una lista, un grafo puede tener **ciclos**. Si sales de A hacia B y desde B vuelves a A, un programa ingenuo no termina. Por eso los dos recorridos guardan un conjunto de vértices ya descubiertos.',
'El esquema es el mismo en ambos casos: hay una colección de pendientes, se saca uno, se miran sus vecinos y se añaden los nuevos. Lo que cambia es **cuál se saca primero**.']},
{t:'BFS: por niveles',p:[
'El recorrido en anchura, o BFS por sus siglas en inglés, saca el pendiente más antiguo. Para eso usa una **cola**. Primero visita el origen, después todos sus vecinos, después los vecinos de estos.',
'Así, cuando descubre un vértice, lo hace por un camino con el mínimo número de aristas. Si alguien estuviera más cerca, habría aparecido en un nivel anterior. Guardando desde quién se descubrió cada vértice, se puede volver atrás desde el destino y reconstruir ese camino.',
'Un detalle importante: se marca el vértice **al meterlo en la cola**, no al sacarlo. Si esperas, varios vecinos pueden añadir el mismo vértice y se repite trabajo.']},
{t:'DFS: hasta el fondo',p:[
'El recorrido en profundidad, o DFS, continúa desde el último descubierto. Usa una **pila**, que puede ser explícita o la propia pila de llamadas de una función recursiva.',
'No garantiza caminos cortos: puede llegar a un vecino del origen dando toda la vuelta. A cambio, sabe en cada momento qué camino está abierto, y eso da información que BFS no tiene.',
{lista:['**Ciclos en un grafo dirigido.** Si llegas a un vértice que todavía está abierto en el camino actual, hay un ciclo.','**Orden de tareas.** Si un vértice se anota cuando ya se han terminado todos los que dependen de él, la lista de anotaciones leída al revés respeta las dependencias. Es el orden topológico.','**Partes conectadas.** Se lanza un recorrido desde cada vértice aún sin visitar. Cada lanzamiento descubre una componente. BFS también sirve para esto.']}]},
{t:'Cuánto cuesta',p:[
'Con **listas de adyacencia**, cada vértice se procesa una vez y cada arista se mira una o dos veces, según sea dirigida o no. El total es Θ(V + E), con V vértices y E aristas.',
'Con una **matriz de adyacencia** hay que leer una fila entera para conocer los vecinos de un vértice, aunque tenga solo dos. El coste sube a Θ(V^{2}). En una red de 10.000 cruces con cuatro calles cada uno, son 40.000 entradas de lista frente a 100 millones de casillas.',
'La memoria adicional es Θ(V) en ambos recorridos. BFS puede acumular un nivel muy ancho en la cola y DFS un camino muy largo en la pila.']}
],
formal:[
{n:'Vecinos',f:'Ady(u) = { v : hay una arista de u a v }',d:'En un grafo no dirigido, cada arista aparece en dos listas.'},
{n:'Distancia sin pesos',f:'d(s, v) = mínimo número de aristas de un camino de s a v',d:'Si no hay camino se toma infinito.'},
{n:'Propiedad de BFS',f:'al descubrir v desde u: d(s, v) = d(s, u) + 1',d:'En la cola conviven como mucho dos niveles consecutivos, y siempre en orden.'},
{n:'Orden topológico',f:'si hay arista u → v, u aparece antes que v',d:'Existe si y solo si el grafo dirigido no tiene ciclos.'},
{n:'Coste con listas de adyacencia',f:'Σ (1 + |Ady(u)|) = Θ(V + E)',d:'La suma recorre los vértices alcanzados. En un grafo no dirigido, la suma de grados es 2E.'}],
ejemplo:{t:'De A a E con el menor número de tramos',p:[
{figura:faGrafo({titulo:'Grafo con aristas A-B, A-C, B-D, C-D, C-F y D-E, y el camino A, B, D, E resaltado',nodos:{A:[70,110],B:[190,45],C:[190,175],D:[320,80],F:[320,190],E:[460,80]},aristas:[['A','B'],['A','C'],['B','D'],['C','D'],['C','F'],['D','E']],ruta:['A','B','D','E'],etiquetas:{A:'0',B:'1',C:'1',D:'2',F:'2',E:'3'},alto:240}),pie:'El número bajo cada vértice es su distancia a A. Entre vecinos se elige por orden alfabético.'},
'Anota en cada paso qué vértice sale de la cola y cuáles entran.'],
traza:{cab:['Sale','Vecinos nuevos','Cola después','Distancia asignada'],filas:[['A','B, C','B, C','B = 1, C = 1'],['B','D (desde B)','C, D','D = 2'],['C','F (desde C)','D, F','F = 2'],['D','E (desde D)','F, E','E = 3'],['F','ninguno','E',''],['E','ninguno','vacía','']]},
fin:['El orden de visita es A, B, C, D, F, E. Para el camino hasta E se retrocede: E llegó desde D, D desde B y B desde A. Al darle la vuelta queda A, B, D, E, con tres tramos.','C también es vecino de D, pero cuando sale de la cola D ya estaba marcado. Por eso el camino pasa por B. Existe otro igual de corto por C.','Un DFS recursivo con el mismo criterio visita A, B, D, C, F, E: desde D entra en C antes que en E.']},
codigo:[{t:'Los dos recorridos sobre el mismo grafo',p:['El grafo se guarda como un diccionario que asocia cada vértice con su lista de vecinos. `deque` permite sacar por el principio sin desplazar el resto.'],
src:String.raw`from collections import deque

g = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D", "F"],
    "D": ["B", "C", "E"],
    "E": ["D"],
    "F": ["C"],
}

def bfs(g, origen):
    distancia = {origen: 0}
    padre = {origen: None}
    cola = deque([origen])
    while cola:
        u = cola.popleft()
        for v in g[u]:
            if v not in distancia:
                distancia[v] = distancia[u] + 1
                padre[v] = u
                cola.append(v)
    return distancia, padre

def camino(padre, destino):
    pasos = []
    while destino is not None:
        pasos.append(destino)
        destino = padre[destino]
    return pasos[::-1]

def dfs(g, u, visitados):
    visitados.append(u)
    for v in g[u]:
        if v not in visitados:
            dfs(g, v, visitados)
    return visitados

distancia, padre = bfs(g, "A")
for v in sorted(distancia):
    print(v, "a", distancia[v], "tramos:", " > ".join(camino(padre, v)))
print("DFS:", " ".join(dfs(g, "A", [])))`,
observa:['Añade la arista entre A y E en las dos listas. La distancia a E baja a 1. DFS seguirá llegando a E desde D, después de dar un rodeo.','En `dfs`, `visitados` es una lista para conservar el orden de visita. Consultar si un elemento está en una lista es lento, así que en un grafo grande conviene añadir un conjunto.']}],
ejercicios:[
{p:'Un grafo tiene estas listas de vecinos: S: A, B. A: S, C. B: S, C, E. C: A, B, D. D: C, E. E: B, D. ¿En qué orden visita BFS los vértices desde S? Respeta el orden de las listas y escribe las letras seguidas.',r:'SABCED',pista:'Después de S, la cola tiene A y B. Al sacar A entra C.',sol:'S mete A y B. A mete C. B mete E, porque C ya está marcado. C mete D. Salen S, A, B, C, E, D.',py:'from collections import deque\ng={"S":"AB","A":"SC","B":"SCE","C":"ABD","D":"CE","E":"BD"}\nv=["S"];q=deque("S")\nwhile q:\n    for x in g[q.popleft()]:\n        if x not in v:\n            v.append(x);q.append(x)\nprint("".join(v))'},
{p:'En el mismo grafo, ¿en qué orden los visita un DFS recursivo desde S?',r:'SACBED',pista:'Desde C, el primer vecino sin visitar es B.',sol:'S va a A, A va a C y C va a B. Desde B, S y C ya están visitados y queda E. E va a D. El orden es S, A, C, B, E, D.',py:'g={"S":"AB","A":"SC","B":"SCE","C":"ABD","D":"CE","E":"BD"}\nv=[]\ndef f(u):\n    v.append(u)\n    for x in g[u]:\n        if x not in v: f(x)\nf("S")\nprint("".join(v))'},
{p:'Un grafo no dirigido, sin lazos, tiene 1.000 vértices y 3.000 aristas. ¿Cuántas entradas suman todas sus listas de adyacencia?',r:6000,u:'entradas',pista:'¿En cuántas listas aparece la arista entre A y B?',sol:'Cada arista aparece en la lista de sus dos extremos: 2 × 3.000 = 6.000. Una matriz tendría 1.000.000 de casillas.',py:'print(2*3000)'}],
reto:{t:'Contar zonas desconectadas',p:['Una red de carriles bici se guarda como un diccionario de listas de vecinos. Escribe `componentes(g)`, que devuelve cuántas zonas separadas tiene. Todas las carreteras son de doble sentido.'],
plantilla:String.raw`def componentes(g):
    visitados = set()
    zonas = 0
    # Lanza un recorrido desde cada vértice que siga sin visitar
    return zonas`,
solucion:String.raw`def componentes(g):
    visitados = set()
    zonas = 0
    for origen in g:
        if origen in visitados:
            continue
        zonas += 1
        visitados.add(origen)
        pendientes = [origen]
        while pendientes:
            u = pendientes.pop()
            for v in g[u]:
                if v not in visitados:
                    visitados.add(v)
                    pendientes.append(v)
    return zonas`,
casos:[['componentes({"A": ["B"], "B": ["A"], "C": []})','2'],['componentes({})','0'],['componentes({1: [2, 3], 2: [1, 3], 3: [1, 2]})','1'],['componentes({1: [2], 2: [1], 3: [4], 4: [3], 5: []})','3'],['componentes({1: [1]})','1']],
comentario:'Aunque hay un bucle dentro de otro, el coste es Θ(V + E). El conjunto de visitados se comparte entre todos los recorridos y ningún vértice se procesa dos veces.'},
practica:['Los gestores de paquetes y las herramientas de compilación ordenan las dependencias con un orden topológico. Cuando avisan de una dependencia circular, han encontrado un ciclo y no existe un orden válido.','Un rastreador web empieza en unas páginas y sigue sus enlaces con una cola, por niveles. Ahí el conjunto de visitados es enorme y se guarda fuera de la memoria principal.','Muchos problemas esconden un grafo que nadie dibuja. En un puzle, cada posición es un vértice y cada movimiento una arista. BFS encuentra la solución con menos movimientos si el número de posiciones cabe en memoria.'],
errores:[
['Marcar los vértices demasiado tarde','Si se marcan al salir de la cola, el mismo vértice puede entrar muchas veces. El resultado suele ser correcto, pero la cola crece sin necesidad.'],
['Usar BFS cuando las aristas tienen distinto coste','BFS minimiza el número de tramos. Una ruta de dos tramos puede ser más larga en kilómetros que otra de cinco. Para eso está [[12.07]].'],
['Usar una lista como cola','`lista.pop(0)` desplaza todos los elementos. Con `deque`, sacar por la izquierda cuesta un tiempo constante.'],
['Confiar en la recursión con grafos profundos','Un camino de muchos miles de vértices agota la pila de llamadas en Python. Usa una pila explícita.']],
test:[
['¿Qué recorrido da la distancia mínima en número de aristas?',['DFS','BFS','Los dos, si el grafo es conexo'],1,'BFS descubre primero todo lo que está a una arista, después a dos, y así.'],
['¿Qué estructura usa DFS para decidir por dónde seguir?',['Una pila','Una cola','Una tabla hash'],0,'Continúa desde el último descubierto. En la versión recursiva, la pila es la de llamadas.'],
['¿Cuánto cuesta BFS con listas de adyacencia?',['Θ(V · E)','Θ(V^{2})','Θ(V + E)'],2,'Cada vértice entra en la cola una vez y cada lista de vecinos se lee una vez.'],
['En un grafo dirigido, DFS encuentra una arista hacia un vértice que sigue abierto en el camino actual. ¿Qué indica?',['Que hay un ciclo','Que el grafo está desconectado','Que se ha llegado a la distancia mínima'],0,'Ese vértice lleva hasta el actual y el actual vuelve a él.'],
['¿Cuándo existe un orden topológico?',['Cuando el grafo dirigido no tiene ciclos','Cuando todos los vértices tienen dos vecinos','Siempre'],0,'En un ciclo, cada tarea tendría que ir antes que otra que va antes que ella.']],
fuentes:[['Sedgewick y Wayne · Undirected Graphs (inglés)','https://algs4.cs.princeton.edu/41graph'],['MIT 6.006 · Lección 9, Breadth-First Search (inglés)','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec9/'],['MIT 6.006 · Lección 10, Depth-First Search (inglés)','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec10/']]
})

ampliar('12.07',{
minutos:80,
clave:'Cuando cada tramo tiene un coste, el camino con menos tramos puede no ser el más barato. Dijkstra cierra siempre el vértice pendiente más cercano al origen. A* añade una estimación de lo que falta para no explorar en dirección contraria.',
objetivos:['Aplicar la relajación y ejecutar Dijkstra con una tabla.','Explicar por qué fallan los pesos negativos y qué usar en su lugar.','Programarlo con una cola de prioridad.','Distinguir una heurística admisible de una consistente y elegir una para un mapa.'],
requiere:['12.06','11.09','11.10'],
abre:['12.08','12.09'],
desarrollo:[
{t:'Distancias provisionales y relajación',p:[
'Llevamos una tabla con la mejor distancia conocida desde el origen a cada vértice. Al empezar, el origen vale 0 y los demás infinito. Son valores **provisionales** que solo pueden bajar.',
'La operación básica es la **relajación** de una arista. Si llegar a u cuesta 3 y de u a v hay 4, se puede llegar a v con 7. Si el valor anotado para v era 9, se cambia por 7 y se apunta que se llega desde u. Si era 5, se deja como estaba.',
'Todos los algoritmos de esta ficha relajan aristas. Se diferencian en el orden en que lo hacen.']},
{t:'Dijkstra: cerrar el más cercano',p:[
'En cada paso se toma, entre los vértices abiertos, el de menor distancia provisional. Esa distancia ya es definitiva y el vértice se cierra. Después se relajan las aristas que salen de él.',
'¿Por qué es definitiva? Cualquier otro camino hasta ese vértice tendría que salir de la zona cerrada por algún vértice abierto, que está igual de lejos o más. Desde ahí solo puede sumar, porque **ningún peso es negativo**. No hay forma de mejorar.',
'Si solo te interesa un destino, puedes parar cuando se cierra. Parar cuando se descubre es un error: en ese momento su distancia aún puede bajar.']},
{t:'La cola de prioridad',p:[
'Buscar el mínimo recorriendo todos los vértices cuesta Θ(V) cada vez y Θ(V^{2}) en total. Es razonable en grafos pequeños o con casi todas las aristas posibles.',
'En redes de carreteras, con pocas aristas por cruce, conviene un montículo. Como `heapq` no permite cambiar la prioridad de un elemento, se añade una entrada nueva cada vez que mejora una distancia. Las antiguas quedan dentro y, al salir, se ignoran porque su valor es peor que el anotado. El coste es O((V + E) log V) si no hay aristas repetidas.']},
{t:'Cuando hay pesos negativos',p:[
'Un peso negativo puede ser un descuento o una energía que se recupera. Supón que A va a B con coste 2 y a C con coste 3, y que C va a B con coste −2. Dijkstra cierra B con 2. Después descubre que pasando por C costaba 1, pero ya es tarde.',
'**Bellman-Ford** no cierra vértices. Relaja todas las aristas V − 1 veces y admite pesos negativos, con coste Θ(V · E). Si en una vuelta más algo sigue bajando, hay un ciclo de coste negativo alcanzable y no existe un mínimo: bastaría con dar vueltas.']},
{t:'A*: mirar hacia la meta',p:[
'Dijkstra se extiende en todas direcciones. Para ir de Madrid a Valencia exploraría también hacia Portugal. A* ordena los pendientes por **f = g + h**, donde g es el coste acumulado y h una estimación de lo que falta.',
'Si h nunca se pasa del coste real, es **admisible** y A* encuentra un camino óptimo, siempre que se permita volver a abrir vértices. Si además cumple h(u) ≤ peso(u, v) + h(v) en cada arista y vale cero en la meta, es **consistente** y cada vértice se cierra una sola vez.',
'En un mapa con costes en kilómetros sirve la distancia en línea recta. En una cuadrícula con movimientos en cuatro direcciones y coste 1, la distancia de Manhattan. Si el coste es el tiempo, hay que dividir la distancia entre la velocidad máxima posible.',
{nota:'Con h = 0 en todas partes, A* se convierte en Dijkstra. Con una h que exagera, explora menos y puede devolver un camino peor.'}]}
],
formal:[
{n:'Coste de un camino',f:'w(v_{0}, v_{1}, …, v_{k}) = w(v_{0}, v_{1}) + … + w(v_{k−1}, v_{k})',d:'La suma de los pesos de sus aristas.'},
{n:'Relajación',f:'si dist[u] + w(u, v) < dist[v]:  dist[v] ← dist[u] + w(u, v)  y  padre[v] ← u',d:'dist[v] nunca baja del valor óptimo, porque siempre corresponde a un camino real.'},
{n:'Invariante de Dijkstra',f:'si u está cerrado, dist[u] = distancia mínima de s a u',d:'Requiere w(u, v) ≥ 0 en todas las aristas.'},
{n:'Heurística admisible',f:'0 ≤ h(v) ≤ coste mínimo de v a la meta',d:'Estima por debajo o acierta. Nunca se pasa.'},
{n:'Heurística consistente',f:'h(meta) = 0   y   h(u) ≤ w(u, v) + h(v)',d:'Implica que es admisible y que f no disminuye a lo largo de un camino.'}],
ejemplo:{t:'De A a E con Dijkstra',p:[
{figura:faGrafo({titulo:'Grafo dirigido con pesos y el camino mínimo A, C, B, D, E resaltado',dirigido:true,nodos:{A:[60,120],B:[210,45],C:[210,195],D:[370,120],E:[500,120]},aristas:[['A','B',4],['A','C',2],['C','B',1],['B','D',5],['C','D',8],['D','E',3]],ruta:['A','C','B','D','E'],alto:240}),pie:'Ir directo de A a B cuesta 4. Dando el rodeo por C cuesta 3.'},
'En cada fila se cierra un vértice y se relajan sus aristas. Intenta adelantarte.'],
traza:{cab:['Se cierra','B','C','D','E'],filas:[['A con 0','4 (desde A)','2 (desde A)','∞','∞'],['C con 2','3 (desde C)','cerrado','10 (desde C)','∞'],['B con 3','cerrado','cerrado','8 (desde B)','∞'],['D con 8','cerrado','cerrado','cerrado','11 (desde D)'],['E con 11','cerrado','cerrado','cerrado','cerrado']]},
fin:['El camino se lee al revés siguiendo de dónde viene cada valor: E, D, B, C, A. Queda A, C, B, D, E con coste 2 + 1 + 5 + 3 = 11.','D bajó de 10 a 8 después de haberlo descubierto. Si el programa se detuviera al ver el destino por primera vez, podría devolver un valor que todavía iba a mejorar.','El simulador de rutas te deja cambiar un peso y comparar con BFS.']},
codigo:[{t:'Dijkstra con cola de prioridad',p:['Cada elemento del montículo es una pareja `(distancia, vértice)`. Python compara las parejas por el primer valor y sale siempre la menor distancia.'],
src:String.raw`import heapq

g = {
    "A": [("B", 4), ("C", 2)],
    "B": [("D", 5)],
    "C": [("B", 1), ("D", 8)],
    "D": [("E", 3)],
    "E": [],
}

def dijkstra(g, origen):
    dist = {origen: 0}
    padre = {origen: None}
    pendientes = [(0, origen)]
    while pendientes:
        d, u = heapq.heappop(pendientes)
        if d > dist[u]:
            print(f"  entrada antigua: {u} con {d}")
            continue
        print(f"cierro {u} con {d}")
        for v, peso in g[u]:
            nueva = d + peso
            if v not in dist or nueva < dist[v]:
                dist[v] = nueva
                padre[v] = u
                heapq.heappush(pendientes, (nueva, v))
    return dist, padre

dist, padre = dijkstra(g, "A")
v, ruta = "E", []
while v is not None:
    ruta.append(v)
    v = padre[v]
print(" > ".join(ruta[::-1]), "cuesta", dist["E"])`,
observa:['Aparecen dos entradas antiguas: B con 4 y D con 10. Son las que dejó el montículo cuando esos vértices mejoraron.','Pon un peso de −3 en la arista de C a B y piensa si el resultado sigue teniendo garantías.']},
{t:'Cuánto ahorra A*',p:['Se busca el camino entre dos casillas de una cuadrícula vacía de 15 × 15. La única diferencia entre las dos búsquedas es la heurística.'],
src:String.raw`import heapq

LADO = 15
origen, meta = (3, 7), (11, 7)

def buscar(h):
    dist = {origen: 0}
    pendientes = [(h(origen), h(origen), origen)]
    cerrados = set()
    while pendientes:
        f, resto, u = heapq.heappop(pendientes)
        if u in cerrados:
            continue
        cerrados.add(u)
        if u == meta:
            return dist[u], len(cerrados)
        x, y = u
        for v in [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]:
            if 0 <= v[0] < LADO and 0 <= v[1] < LADO:
                nueva = dist[u] + 1
                if v not in dist or nueva < dist[v]:
                    dist[v] = nueva
                    heapq.heappush(pendientes, (nueva + h(v), h(v), v))

def cero(v):
    return 0

def manhattan(v):
    return abs(v[0] - meta[0]) + abs(v[1] - meta[1])

for nombre, h in [("Dijkstra", cero), ("A* Manhattan", manhattan)]:
    coste, cerradas = buscar(h)
    print(f"{nombre:<13} coste {coste}, casillas cerradas {cerradas}")`,
observa:['Las dos encuentran el mismo coste. En los empates de f, esta versión prefiere la casilla con menor h, lo que ayuda a avanzar en línea recta.','Sin obstáculos la heurística acierta exactamente. Con paredes, A* tendría que explorar más casillas y la ventaja sería menor.']}],
ejercicios:[
{p:'Grafo dirigido: S a A cuesta 7, S a B cuesta 3, B a A cuesta 2, A a T cuesta 4 y B a T cuesta 9. ¿Cuál es el coste mínimo de S a T?',r:9,pista:'Calcula primero la mejor distancia hasta A.',sol:'A cuesta 3 + 2 = 5 pasando por B. De ahí a T, 5 + 4 = 9. La alternativa por B directa cuesta 12 y la que usa S a A, 11.',py:'print(min(7+4,3+2+4,3+9))'},
{p:'En una cuadrícula con movimientos horizontales y verticales de coste 1, ¿cuánto vale la heurística de Manhattan desde (2, 3) hasta la meta (7, 1)?',r:7,pista:'Suma las diferencias de cada coordenada en valor absoluto.',sol:'|2 − 7| + |3 − 1| = 5 + 2 = 7. Sin obstáculos coincide con el coste real, así que es admisible.',py:'print(abs(2-7)+abs(3-1))'},
{p:'Una heurística vale h(A) = 10 y la arista de A a B cuesta 3. ¿Cuál es el menor valor de h(B) con el que se respeta la consistencia en esa arista?',r:7,pista:'Escribe h(A) ≤ w(A, B) + h(B).',sol:'10 ≤ 3 + h(B), luego h(B) ≥ 7. Si valiera 5, la estimación bajaría más de lo que se ha avanzado.',py:'print(10-3)'}],
reto:{t:'La distancia entre dos ciudades',p:['Escribe `distancia(g, origen, destino)`. El grafo asocia cada vértice con una lista de parejas `(vecino, peso)`, con pesos no negativos. Devuelve el coste mínimo o `None` si no se puede llegar. Puedes importar `heapq`.'],
plantilla:String.raw`import heapq

def distancia(g, origen, destino):
    dist = {origen: 0}
    pendientes = [(0, origen)]
    # Saca el más cercano, comprueba si es el destino y relaja sus aristas
    return -1`,
solucion:String.raw`import heapq

def distancia(g, origen, destino):
    dist = {origen: 0}
    pendientes = [(0, origen)]
    while pendientes:
        d, u = heapq.heappop(pendientes)
        if u == destino:
            return d
        if d > dist[u]:
            continue
        for v, peso in g[u]:
            nueva = d + peso
            if v not in dist or nueva < dist[v]:
                dist[v] = nueva
                heapq.heappush(pendientes, (nueva, v))
    return None`,
casos:[['distancia({"A": [("B", 9), ("C", 3)], "C": [("B", 4)], "B": []}, "A", "B")','7'],['distancia({"A": [], "B": []}, "A", "B")','None'],['distancia({"A": [("A", 5)]}, "A", "A")','0'],['distancia({"S": [("A", 7), ("B", 3)], "B": [("A", 2), ("T", 9)], "A": [("T", 4)], "T": []}, "S", "T")','9'],['distancia({1: [(2, 0)], 2: [(3, 0)], 3: [(1, 1)]}, 1, 3)','0']],
comentario:'Se devuelve al sacar el destino, no al descubrirlo. En el primer caso, B se descubre con 9 y termina valiendo 7.'},
practica:['Los navegadores no lanzan Dijkstra sobre el mapa completo en cada consulta. Preparan antes información sobre la red, como atajos entre cruces importantes, y la búsqueda final toca una parte muy pequeña. La base teórica sigue siendo esta.','El peso puede ser lo que necesites, siempre que se sume: minutos, euros, desnivel positivo o una mezcla. Para una ruta ciclista tranquila puedes penalizar los tramos con tráfico. Decidir ese coste es la parte difícil del diseño.','Algunos protocolos de encaminamiento de redes, como OSPF, hacen que cada router calcule con Dijkstra los caminos mínimos a partir del mapa de enlaces. Lo relacionarás con [[08.05]].'],
errores:[
['Parar al descubrir el destino','La primera distancia encontrada es provisional. Solo es definitiva cuando el vértice sale de la cola como el menor.'],
['Usar Dijkstra con pesos negativos','No avisa. Termina y puede dar un resultado falso. Si puede haberlos, usa Bellman-Ford.'],
['Sumar una constante a todos los pesos para quitar los negativos','Penaliza más a los caminos con más aristas y puede cambiar cuál es el mejor.'],
['Elegir una heurística en otra unidad','Si los costes son minutos y h son kilómetros, puede superar el coste real y perderse la garantía.']],
test:[
['¿Qué ocurre si h vale cero en todos los vértices?',['A* se comporta como Dijkstra','A* se comporta como DFS','A* deja de encontrar caminos'],0,'La prioridad queda reducida al coste acumulado. En los empates puede variar el orden.'],
['¿Por qué Dijkstra necesita pesos no negativos?',['Porque el montículo no guarda negativos','Porque alargar un camino no debe poder abaratarlo','Porque los grafos dirigidos no los admiten'],1,'Al cerrar un vértice se supone que cualquier rodeo suma cero o más.'],
['¿Cuándo es definitiva la distancia de un vértice en Dijkstra?',['Al descubrirlo','Cuando se relaja por segunda vez','Al sacarlo como el menor de los pendientes'],2,'Antes de eso puede aparecer un camino mejor.'],
['El coste es tiempo y la velocidad máxima, 120 km/h. ¿Qué heurística es admisible?',['Distancia en línea recta dividida entre 120','Distancia en línea recta multiplicada por 120','Distancia dividida entre la velocidad media'],0,'Es el menor tiempo imaginable. Con la velocidad media se podría estimar por encima en tramos rápidos.'],
['¿Qué detecta una vuelta extra de Bellman-Ford en la que algo mejora?',['Una arista de peso negativo','Un ciclo de coste negativo','Un vértice sin aristas de entrada'],1,'Sin esos ciclos, V − 1 vueltas bastan para fijar todas las distancias.']],
fuentes:[['Red Blob Games · Introduction to the A* Algorithm (inglés, interactivo)','https://www.redblobgames.com/pathfinding/a-star/introduction.html'],['Sedgewick y Wayne · Shortest Paths (inglés)','https://algs4.cs.princeton.edu/44sp'],['MIT 6.006 · Lección 13, Dijkstra (inglés)','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec13/'],['Python · Módulo heapq (inglés)','https://docs.python.org/3/library/heapq.html']]
})

ampliar('12.08',{
minutos:65,
clave:'Un algoritmo voraz elige en cada paso lo que parece mejor y no vuelve atrás. Es rápido y sencillo, pero solo es correcto en algunos problemas. Lo importante es demostrar que funciona o encontrar un ejemplo que lo desmienta.',
objetivos:['Reconocer la estructura de un algoritmo voraz.','Construir un contraejemplo pequeño para descartar un criterio.','Justificar un criterio con un argumento de intercambio.','Resolver la selección de actividades y la mochila fraccionaria.'],
requiere:['12.04','03.05'],
abre:['12.09'],
desarrollo:[
{t:'Decidir y no mirar atrás',p:[
'Muchos problemas piden construir una solución por pasos: elegir reuniones para una sala, monedas para un cambio o tramos para una red. Un algoritmo voraz sigue siempre el mismo guion.',
{lista:['Ordena los candidatos según un criterio.','Toma el siguiente mejor.','Si es compatible con lo elegido, se queda. Si no, se descarta para siempre.','Termina cuando no quedan candidatos.']},
'El coste suele ser el de ordenar, Θ(n log n), más un recorrido. No se exploran alternativas, y ahí están a la vez su velocidad y su riesgo.']},
{t:'Cuando el criterio falla',p:[
'Tienes monedas de 1, 3 y 4 y quieres dar 6 con el menor número posible. El criterio de tomar siempre la mayor que quepa da 4 + 1 + 1, tres monedas. Con 3 + 3 bastan dos.',
'El primer paso parecía razonable y cerró el paso a la solución óptima. Con un solo **contraejemplo** queda demostrado que el criterio no es correcto en general. Con las monedas de euro, en cambio, sí da el mínimo. La validez depende del sistema de monedas, no solo del método.',
'Buscar contraejemplos es una habilidad práctica. Prueba con pocos elementos, valores casi iguales y un candidato muy tentador que estorbe a otros dos.']},
{t:'Selección de actividades',p:[
'Una sala recibe varias peticiones con hora de inicio y fin. Se quiere atender el mayor número posible sin solapes. Hay varios criterios que suenan bien:',
{lista:['**La que empieza antes.** Falla si la primera dura todo el día.','**La más corta.** Falla si una corta pisa el final de una y el principio de otra. Con 1 a 5, 4 a 7 y 6 a 10, elige la del medio y pierde las otras dos.','**La que termina antes.** Deja la sala libre lo antes posible y siempre da el máximo.']}]},
{t:'Demostrarlo: el argumento de intercambio',p:[
'Sea a la actividad que termina antes de todas. Toma una solución óptima cualquiera y mira cuál es su primera actividad, b. Como a termina a la vez que b o antes, puedes cambiar b por a sin crear solapes con las siguientes. La solución sigue teniendo el mismo número de actividades, luego también es óptima.',
'Por tanto existe una solución óptima que empieza eligiendo a. Después de elegirla queda el mismo problema con las actividades compatibles, y se repite el razonamiento. Así se cubren todos los pasos por inducción.',
'La estructura vale para otros problemas: toma un óptimo, cambia una pieza por la que elegiría el algoritmo y comprueba que no empeora.']},
{t:'Otros voraces que funcionan',p:[
'**Mochila fraccionaria.** Si puedes llevarte trozos de cada producto, elige primero el de mayor valor por kilo. Si los objetos no se pueden partir, ese criterio falla y hace falta [[12.09]].',
'**Códigos de Huffman.** Para comprimir un texto, se unen una y otra vez los dos símbolos menos frecuentes. Los más usados acaban con códigos más cortos.',
'**Árbol de conexión mínima.** Para unir pueblos con el menor cable posible, Kruskal toma las aristas de menor a mayor y salta las que cierran un ciclo. Dijkstra, en [[12.07]], también es voraz.']}
],
formal:[
{n:'Propiedad de elección voraz',f:'existe una solución óptima que contiene la primera elección del algoritmo',d:'Es lo que demuestra el argumento de intercambio.'},
{n:'Subestructura óptima',f:'óptimo(problema) = elección + óptimo(problema restante)',d:'También la usa la programación dinámica. La diferencia es que aquí se conoce la elección sin resolver antes los subproblemas.'},
{n:'Compatibilidad de actividades',f:'[s_{i}, f_{i}) y [s_{j}, f_{j}) son compatibles si f_{i} ≤ s_{j} o f_{j} ≤ s_{i}',d:'El final no se incluye: una puede empezar justo cuando acaba la otra.'},
{n:'Mochila fraccionaria',f:'maximizar Σ x_{i} v_{i}  con  Σ x_{i} p_{i} ≤ W  y  0 ≤ x_{i} ≤ 1',d:'Se toman los objetos en orden decreciente de v_{i} / p_{i} y se parte como mucho uno.'}],
ejemplo:{t:'Reservas de un taller',p:['Llegan seis peticiones para el mismo banco de trabajo: A de 9 a 12, B de 9 a 10, C de 10 a 11, D de 11 a 13, E de 12 a 14 y F de 13 a 15. Se ordenan por hora de fin y se recorren una vez.'],
traza:{cab:['Petición','Horario','Libre desde','Decisión'],filas:[['B','9 a 10','0','Se acepta'],['C','10 a 11','10','Se acepta'],['A','9 a 12','11','Se rechaza, empieza a las 9'],['D','11 a 13','11','Se acepta'],['E','12 a 14','13','Se rechaza, empieza a las 12'],['F','13 a 15','13','Se acepta']]},
fin:['Se atienden cuatro: B, C, D y F. Si se diera prioridad a la que empieza antes y, en el empate a las 9, se tomara A, el taller atendería solo A y E.','El resultado maximiza el número de reservas, no las horas ocupadas ni los ingresos. Si cada reserva tuviera un precio distinto, este criterio dejaría de ser válido.']},
codigo:[{t:'Tres criterios frente a la solución exacta',p:['Para listas pequeñas se pueden probar todos los subconjuntos y conocer el máximo real. El programa compara cada criterio con ese máximo en tres casos.'],
src:String.raw`from itertools import combinations

def voraz(actividades, criterio):
    elegidas = []
    for ini, fin in sorted(actividades, key=criterio):
        if all(fin <= a or ini >= b for a, b in elegidas):
            elegidas.append((ini, fin))
    return len(elegidas)

def exacto(actividades):
    for k in range(len(actividades), 0, -1):
        for grupo in combinations(sorted(actividades), k):
            if all(grupo[i][1] <= grupo[i + 1][0] for i in range(k - 1)):
                return k
    return 0

criterios = [
    ("empieza antes", lambda a: a[0]),
    ("más corta", lambda a: a[1] - a[0]),
    ("termina antes", lambda a: a[1]),
]
casos = [
    [(9, 12), (9, 10), (10, 11), (11, 13), (12, 14), (13, 15)],
    [(1, 5), (4, 7), (6, 10)],
    [(0, 20), (1, 3), (4, 6), (7, 9)],
]
for caso in casos:
    print("máximo", exacto(caso), caso)
    for nombre, criterio in criterios:
        print(f"  {nombre:<14} {voraz(caso, criterio)}")`,
observa:['Solo «termina antes» acierta en los tres. Que acierte aquí no lo demuestra; lo demuestra el argumento de intercambio. En cambio, un solo fallo basta para descartar los otros dos.','`voraz` compara cada petición con todas las elegidas para que sirva con cualquier criterio. Si se ordena por hora de fin, basta recordar cuándo termina la última. Lo harás en el reto.']}],
ejercicios:[
{p:'¿Cuántas actividades caben como máximo en una sala con estas peticiones? De 1 a 3, de 2 a 5, de 4 a 7, de 6 a 8, de 7 a 9 y de 8 a 10.',r:3,u:'actividades',pista:'Ordénalas por hora de fin. Ya lo están.',sol:'Se elige 1 a 3. La de 2 a 5 se solapa. Se elige 4 a 7. La de 6 a 8 se solapa. Se elige 7 a 9 y la última se solapa. Son 3.',py:'l=0;c=0\nfor a,b in sorted([(1,3),(2,5),(4,7),(6,8),(7,9),(8,10)],key=lambda x:x[1]):\n    if a>=l:\n        l=b;c+=1\nprint(c)'},
{p:'Una mochila admite 10 kg de productos que se pueden partir: 5 kg por 60 €, 4 kg por 40 € y 6 kg por 30 €. ¿Cuál es el mayor valor posible?',r:105,u:'€',pista:'Calcula primero los euros por kilo.',sol:'Valen 12, 10 y 5 €/kg. Entran enteros los dos primeros, 9 kg y 100 €. Queda 1 kg del tercero, que aporta 5 €. Total, 105 €.',py:'w=10;t=0\nfor p,v in sorted([(5,60),(4,40),(6,30)],key=lambda x:-x[1]/x[0]):\n    q=min(w,p);t+=v*q/p;w-=q\nprint(t)'},
{p:'Un texto tiene 5 veces la A, 2 la B, 1 la C y 1 la D. ¿Cuántos bits ocupa con un código de Huffman, sin contar la tabla?',r:15,u:'bits',pista:'Une los dos menos frecuentes. El total de bits es la suma de las frecuencias que se van creando.',sol:'C y D forman 2. Con B forman 4. Con A forman 9. La suma 2 + 4 + 9 da 15 bits. Con dos bits fijos por letra serían 18.',py:'import heapq\nh=[5,2,1,1];heapq.heapify(h);t=0\nwhile len(h)>1:\n    s=heapq.heappop(h)+heapq.heappop(h);t+=s;heapq.heappush(h,s)\nprint(t)'}],
reto:{t:'El máximo de reservas',p:['Escribe `maximo_reservas(peticiones)`. Recibe parejas `(inicio, fin)` y devuelve cuántas se pueden atender sin solapes. Una puede empezar justo cuando termina otra.'],
plantilla:String.raw`def maximo_reservas(peticiones):
    # Ordena por hora de fin y lleva la cuenta de cuándo queda libre
    return -1`,
solucion:String.raw`def maximo_reservas(peticiones):
    libre = None
    total = 0
    for inicio, fin in sorted(peticiones, key=lambda p: p[1]):
        if libre is None or inicio >= libre:
            total += 1
            libre = fin
    return total`,
casos:[['maximo_reservas([(9, 12), (9, 10), (10, 11), (11, 13), (12, 14), (13, 15)])','4'],['maximo_reservas([])','0'],['maximo_reservas([(1, 5), (4, 7), (6, 10)])','2'],['maximo_reservas([(0, 20), (1, 3), (4, 6), (7, 9)])','3'],['maximo_reservas([(2, 4), (2, 4), (2, 4)])','1']],
comentario:'Basta recordar cuándo acaba la última aceptada, porque están ordenadas por fin. El coste es Θ(n log n) por la ordenación.'},
practica:['En la práctica se usan mucho métodos voraces sin garantía cuando encontrar el óptimo costaría demasiado. Repartir tareas entre servidores asignando cada una al menos cargado no siempre es perfecto, pero es rápido y suele quedar cerca. Se documenta como aproximación.','Para comprobar un criterio nuevo, programa una versión exacta por fuerza bruta y compáralas con miles de entradas pequeñas al azar. Si hay un contraejemplo sencillo, suele aparecer pronto. Si no aparece, todavía falta la demostración.','Los formatos ZIP y PNG usan el método DEFLATE, que combina la búsqueda de repeticiones con códigos de Huffman.'],
errores:[
['Dar por bueno un criterio porque acierta en unos ejemplos','Los aciertos no demuestran nada. Hace falta un argumento general o, si buscas refutarlo, un contraejemplo.'],
['Usar valor por kilo en la mochila sin fracciones','Con capacidad 10, un objeto de 6 kg y 60 € y dos de 5 kg y 45 €, el criterio elige el de 60 € y no cabe otro. Los dos pequeños suman 90 €.'],
['Cambiar el objetivo sin revisar el algoritmo','Terminar antes maximiza el número de actividades. No maximiza el dinero ni el tiempo ocupado.'],
['Pensar que el cambio de monedas voraz siempre funciona','Depende de las monedas. Con 1, 3 y 4 falla.']],
test:[
['¿Qué demuestra que con monedas 1, 3 y 4 el método voraz use tres para dar 6?',['Que no garantiza el mínimo en general','Que no se puede dar 6 con dos monedas','Que el problema no tiene solución'],0,'3 + 3 usa dos monedas. Un contraejemplo descarta la garantía general.'],
['¿Qué criterio maximiza el número de actividades compatibles?',['La que dura menos','La que termina antes','La que empieza antes'],1,'Deja libre el resto del tiempo lo antes posible, y el intercambio demuestra que nunca perjudica.'],
['¿Qué se hace en un argumento de intercambio?',['Probar el algoritmo con dos entradas y ver que las dos salen bien','Cambiar una pieza de un óptimo por la elección voraz sin empeorarlo','Ordenar los candidatos de dos formas y elegir la mejor'],1,'Así se ve que alguna solución óptima coincide con la elección del algoritmo.'],
['¿Cuál es el coste habitual de un voraz que ordena y recorre una vez?',['Θ(n log n)','Θ(2^{n})','Θ(log n)'],0,'Domina la ordenación por comparaciones. El recorrido añade n.'],
['¿Qué cambia si los objetos de la mochila no se pueden partir?',['Nada, se sigue eligiendo por valor por kilo','Deja de haber una solución óptima','El criterio de valor por kilo puede fallar'],2,'Puede quedar un hueco sin aprovechar que otra combinación habría llenado.']],
fuentes:[['Jeff Erickson · Greedy Algorithms, capítulo de Algorithms (inglés, libre)','https://jeffe.cs.illinois.edu/teaching/algorithms/book/04-greedy.pdf'],['Algoritmo voraz · Wikipedia','https://es.wikipedia.org/wiki/Algoritmo_voraz'],['Codificación Huffman · Wikipedia','https://es.wikipedia.org/wiki/Codificaci%C3%B3n_Huffman']]
})

ampliar('12.09',{
minutos:85,
clave:'Si un problema se resuelve con respuestas de problemas más pequeños que se repiten, calcula cada una una vez y guárdala. El trabajo de pensar está en elegir bien qué significa cada casilla de la tabla.',
objetivos:['Reconocer subproblemas repetidos y contar cuánto trabajo evita guardarlos.','Definir estado, recurrencia, casos base y orden de cálculo.','Programar la misma solución con memoria y con tabla.','Reconstruir la solución además de su coste.'],
requiere:['12.02','12.08','09.08','03.07'],
abre:['12.10','13.10'],
desarrollo:[
{t:'El problema de calcular lo mismo muchas veces',p:[
'La sucesión de Fibonacci se define con F(0) = 0, F(1) = 1 y F(n) = F(n − 1) + F(n − 2). Si la programas tal cual, F(5) llama a F(4) y F(3), y F(4) vuelve a llamar a F(3). Cada nivel repite el trabajo de otros.',
'Para F(30) se hacen más de 2,6 millones de llamadas, aunque solo hay 31 valores distintos. Guardar cada resultado la primera vez reduce el trabajo a unas pocas decenas de sumas.',
'Eso es la programación dinámica: **recursión sin repetir trabajo**. El nombre es histórico y no tiene que ver con programas que cambian mientras se ejecutan.']},
{t:'Cuándo se puede aplicar',p:[
'Hacen falta dos condiciones. La primera, **subestructura óptima**: la mejor solución contiene mejores soluciones de partes más pequeñas. Si la forma más barata de dar 6 acaba con una moneda de 3, lo anterior tiene que ser la forma más barata de dar 3.',
'La segunda, **subproblemas que se repiten**. En la ordenación por mezcla las mitades son siempre distintas y guardar resultados no ahorraría nada.',
'La diferencia con un algoritmo voraz es que aquí no se sabe de antemano qué elección es buena. Se prueban todas las últimas decisiones posibles y se toma la mejor.']},
{t:'Una receta de cinco pasos',p:[
{pasos:[
['Estado','Escribe en una frase qué guarda cada casilla. «coste[x] es el mínimo número de monedas para formar x». Si la frase no sale, todavía no está claro el problema.'],
['Recurrencia','Pregúntate cuál fue la última decisión y expresa la casilla con otras más pequeñas.'],
['Casos base','Los que se conocen sin calcular. Para formar cero se usan cero monedas.'],
['Orden','Calcula cada casilla después de las que necesita.'],
['Respuesta','Indica en qué casilla está el resultado y cómo se recupera la solución completa.']]}]},
{t:'Memoria o tabla',p:[
'Con **memoria** se escribe la función recursiva y se guarda cada resultado en un diccionario. Se parece a la definición y solo calcula los estados que hacen falta. En Python se consigue con `functools.cache`.',
'Con **tabla** se rellenan las casillas en orden con bucles. No usa la pila de llamadas y permite ahorrar memoria cuando solo se necesitan las últimas filas. Las dos tienen el mismo coste: número de estados por trabajo en cada uno.']},
{t:'Dos dimensiones: la mochila',p:[
'Tienes objetos que no se pueden partir, cada uno con peso y valor, y una capacidad W. El estado necesita dos datos: qué objetos se han considerado y cuánta capacidad queda.',
'Para cada objeto hay dos opciones. Dejarlo, y entonces el valor es el mismo que sin él. O llevarlo, si cabe, y sumar su valor al mejor resultado con la capacidad restante. La tabla tiene (n + 1) × (W + 1) casillas y cada una se calcula en tiempo constante.',
{nota:'Θ(n · W) parece un coste pequeño, pero W es un valor y no una cantidad de datos. Con un dígito más en W, la tabla es diez veces mayor. Este coste se llama pseudopolinómico y explica por qué el problema sigue siendo difícil con capacidades enormes.'}]}
],
formal:[
{n:'Cambio de monedas',f:'coste[0] = 0      coste[x] = 1 + mín { coste[x − m] : m moneda, m ≤ x }',d:'Si ninguna opción es posible, el coste es infinito.'},
{n:'Mochila 0/1',f:'V[i][w] = máx( V[i − 1][w],  v_{i} + V[i − 1][w − p_{i}] )',d:'La segunda opción solo existe si p_{i} ≤ w. La primera fila vale cero.'},
{n:'Distancia de edición',f:'D[i][j] = mín( D[i − 1][j] + 1,  D[i][j − 1] + 1,  D[i − 1][j − 1] + c )',d:'c vale 0 si las letras coinciden y 1 si no. Son borrar, insertar y sustituir. En los bordes, D[i][0] = i y D[0][j] = j.'},
{n:'Coste',f:'tiempo = Σ trabajo de cada estado',d:'Si todos cuestan parecido, es el número de estados por el coste de uno. En monedas, Θ(importe × número de monedas).'}],
ejemplo:{t:'Formar 6 con monedas de 1, 3 y 4',p:['Es el caso en que el método voraz fallaba. Se rellena la tabla desde 0. En cada importe se prueba cada moneda como **última** y se mira lo que costaba el resto.'],
traza:{cab:['Importe','Última 1','Última 3','Última 4','Mínimo'],filas:[['0','','','','0'],['1','1 + coste[0] = 1','no cabe','no cabe','1'],['2','1 + coste[1] = 2','no cabe','no cabe','2'],['3','1 + coste[2] = 3','1 + coste[0] = 1','no cabe','1'],['4','1 + coste[3] = 2','1 + coste[1] = 2','1 + coste[0] = 1','1'],['5','1 + coste[4] = 2','1 + coste[2] = 3','1 + coste[1] = 2','2'],['6','1 + coste[5] = 3','1 + coste[3] = 2','1 + coste[2] = 3','2']]},
fin:['El mínimo para 6 es 2 y se consigue con una última moneda de 3. Quedan 3, que se forman con otra moneda de 3. Para reconstruirlo basta anotar en cada importe qué moneda dio el mínimo.','La tabla resuelve a la vez todos los importes hasta 6. Un método voraz habría mirado una sola posibilidad en cada paso.']},
codigo:[{t:'El cambio, con la lista de monedas',p:['Además del coste se guarda la última moneda usada. Con ella se retrocede desde el importe final hasta cero.'],
src:String.raw`def cambio(importe, monedas):
    infinito = float("inf")
    coste = [0] + [infinito] * importe
    ultima = [None] * (importe + 1)
    for x in range(1, importe + 1):
        for m in monedas:
            if m <= x and coste[x - m] + 1 < coste[x]:
                coste[x] = coste[x - m] + 1
                ultima[x] = m
    if coste[importe] == infinito:
        return None
    usadas = []
    x = importe
    while x > 0:
        usadas.append(ultima[x])
        x -= ultima[x]
    return usadas

print(6, cambio(6, [1, 3, 4]))
print(30, cambio(30, [1, 10, 25]))
print(7, cambio(7, [2, 4]))`,
observa:['Con 30 y monedas de 1, 10 y 25, el voraz usaría 25 + 1 + 1 + 1 + 1 + 1. La tabla encuentra 10 + 10 + 10.','Con monedas pares no se puede formar 7 y la función devuelve `None`. Por eso el coste empieza en infinito y no en cero.']},
{t:'Contar el trabajo que se evita',p:['La misma definición recursiva con y sin memoria. El contador muestra cuántas veces se calcula algo.'],
src:String.raw`llamadas = [0]

def fib(n):
    llamadas[0] += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

def fib_memoria(n, guardado):
    if n in guardado:
        return guardado[n]
    llamadas[0] += 1
    r = n if n < 2 else fib_memoria(n - 1, guardado) + fib_memoria(n - 2, guardado)
    guardado[n] = r
    return r

for n in [5, 10, 15]:
    llamadas[0] = 0
    valor = fib(n)
    sin_memoria = llamadas[0]
    llamadas[0] = 0
    fib_memoria(n, {})
    print(f"F({n}) = {valor}: {sin_memoria} cálculos sin memoria, {llamadas[0]} con ella")`,
observa:['Al subir n de 10 a 15, los cálculos sin memoria se multiplican por once. Con memoria solo aumentan en cinco.']}],
ejercicios:[
{p:'Calculas F(5) con la función recursiva sin memoria. ¿Cuántas llamadas se hacen en total, contando la primera?',r:15,u:'llamadas',pista:'Si L(n) son las llamadas, L(0) = L(1) = 1 y L(n) = 1 + L(n − 1) + L(n − 2).',sol:'L(2) = 3, L(3) = 5, L(4) = 9 y L(5) = 15.',py:'L=lambda n:1 if n<2 else 1+L(n-1)+L(n-2)\nprint(L(5))'},
{p:'Con monedas de 1, 5 y 6, ¿cuál es el mínimo número de monedas para formar 10?',r:2,u:'monedas',pista:'Prueba qué pasa si la última moneda es de 5.',sol:'5 + 5 usa dos. El voraz empezaría con 6 y necesitaría cuatro de 1, cinco en total.',py:'c=[0]\nfor x in range(1,11):\n    c.append(1+min(c[x-m] for m in (1,5,6) if m<=x))\nprint(c[10])'},
{p:'Una mochila admite 5 kg. Hay cuatro objetos indivisibles: 2 kg y valor 3, 3 kg y valor 4, 4 kg y valor 5, y 5 kg y valor 6. ¿Cuál es el mayor valor total?',r:7,pista:'Compara llevar uno grande con combinar dos.',sol:'Los de 2 y 3 kg llenan la mochila y valen 3 + 4 = 7. El de 5 kg vale 6.',py:'V=[0]*6\nfor p,v in [(2,3),(3,4),(4,5),(5,6)]:\n    for w in range(5,p-1,-1): V[w]=max(V[w],v+V[w-p])\nprint(V[5])'},
{p:'¿Cuál es la distancia de edición entre «casa» y «cosas»? Se puede insertar, borrar o sustituir una letra, con coste 1.',r:2,u:'cambios',pista:'Compara letra a letra y mira qué sobra al final.',sol:'Se cambia la primera a por o y se añade una s al final. Con un solo cambio no se llega, porque hay una letra distinta y además una longitud distinta.',py:'a,b="casa","cosas"\nD=[[i+j if i*j==0 else 0 for j in range(len(b)+1)] for i in range(len(a)+1)]\nfor i in range(1,len(a)+1):\n    for j in range(1,len(b)+1): D[i][j]=min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(a[i-1]!=b[j-1]))\nprint(D[-1][-1])'}],
reto:{t:'De cuántas formas se puede pagar',p:['Escribe `formas(importe, monedas)`. Devuelve cuántas combinaciones distintas suman el importe, con tantas monedas de cada tipo como quieras. El orden no cuenta: 1 + 2 y 2 + 1 son la misma.','Con importe 5 y monedas 1, 2 y 5 hay cuatro: 5, 2 + 2 + 1, 2 + 1 + 1 + 1 y cinco de 1.'],
plantilla:String.raw`def formas(importe, monedas):
    # total[x] es el número de formas de sumar x con las monedas ya consideradas
    total = [1] + [0] * importe
    return total[importe] if importe < 0 else -1`,
solucion:String.raw`def formas(importe, monedas):
    total = [1] + [0] * importe
    for m in monedas:
        for x in range(m, importe + 1):
            total[x] += total[x - m]
    return total[importe]`,
casos:[['formas(5, [1, 2, 5])','4'],['formas(3, [2])','0'],['formas(0, [1, 2])','1'],['formas(10, [2, 5, 3, 6])','5'],['formas(100, [1, 5, 10, 25, 50])','292']],
comentario:'El bucle exterior recorre las monedas. Si se intercambian los bucles, 1 + 2 y 2 + 1 se cuentan por separado y para 5 salen 9 en lugar de 4.'},
practica:['La distancia de edición y sus variantes están detrás de correctores ortográficos y de la comparación de secuencias de ADN. Las herramientas que muestran diferencias entre dos versiones de un archivo buscan una secuencia común larga entre sus líneas, un problema muy cercano.','Antes de programar una tabla, multiplica estados por trabajo. Mil objetos y una capacidad de 10.000 son diez millones de casillas, viables con una sola fila de memoria. Si la capacidad se mide en gramos en vez de en kilos, serán mil veces más.','Para probarla, escribe también la versión recursiva sin memoria, que suele ser fácil de leer, y compara los resultados con entradas pequeñas.'],
errores:[
['Empezar por la tabla','Primero hay que poder decir en una frase qué contiene cada casilla. Sin esa frase, los índices se eligen a ciegas.'],
['Poner un cero donde no hay solución','Un importe imposible debe valer infinito. Con cero, el mínimo lo elegirá siempre.'],
['Recorrer la capacidad en el sentido equivocado','En la mochila con una sola fila hay que ir de mayor a menor capacidad. De menor a mayor, el mismo objeto se puede usar varias veces.'],
['Olvidar datos en el estado','Si dos situaciones con el mismo estado pueden terminar de forma distinta, falta información. Guardar una respuesta para ambas dará resultados falsos.']],
test:[
['¿Qué hace útil guardar resultados?',['Que los subproblemas se repitan','Que la función sea recursiva','Que los datos estén ordenados'],0,'Si cada subproblema aparece una vez, guardarlo no ahorra nada.'],
['¿Cuánto vale el caso base coste[0] en el cambio de monedas?',['1','0','Infinito'],1,'Para formar cero no se usa ninguna moneda.'],
['¿Cuál es el coste de llenar la tabla de monedas para un importe X con k tipos?',['Θ(X + k)','Θ(k^{X})','Θ(X · k)'],2,'Hay X importes y en cada uno se prueban k monedas.'],
['¿En qué se diferencia de un algoritmo voraz?',['En que compara varias decisiones antes de elegir','En que elige lo mejor en cada paso sin volver a mirarlo','En que siempre usa menos memoria'],0,'El voraz se compromete con una elección. Aquí se consultan los resultados de todas las posibles.'],
['¿Por qué Θ(n · W) no es polinómico en el tamaño de la entrada de la mochila?',['Porque la tabla crece como 2^{n} cuando hay muchos objetos distintos','Porque escribir W ocupa pocos dígitos aunque su valor sea enorme','Porque n puede ser mucho mayor que W en la práctica'],1,'Un dígito más en W multiplica por diez el trabajo.']],
fuentes:[['MIT 6.006 · Lección 15, Dynamic Programming (inglés)','https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec15/'],['Jeff Erickson · Dynamic Programming, capítulo de Algorithms (inglés, libre)','https://jeffe.cs.illinois.edu/teaching/algorithms/book/03-dynprog.pdf'],['Python · functools.cache (inglés)','https://docs.python.org/3/library/functools.html#functools.cache']]
})

ampliar('12.10',{
minutos:75,
clave:'La vuelta atrás construye una solución decisión a decisión. Cuando ve que por ahí no puede llegar, deshace la última y prueba otra. Lo que la hace viable es detectar pronto los caminos sin salida.',
objetivos:['Representar un problema como un árbol de decisiones.','Escribir el esquema elegir, explorar y deshacer.','Diseñar podas que no eliminen soluciones.','Estimar cuándo la búsqueda es demasiado grande.'],
requiere:['09.08','12.06','03.06'],
abre:['13.10'],
desarrollo:[
{t:'Un árbol de decisiones',p:[
'Hay problemas sin un criterio voraz correcto ni subproblemas que se repitan de forma aprovechable: rellenar un sudoku, colocar turnos con muchas restricciones, encontrar todas las combinaciones que cumplen una condición. Queda explorar, pero de forma ordenada.',
'Piensa en un árbol. La raíz es la solución vacía. Cada rama añade una decisión: qué número va en esta casilla, si este objeto se incluye o no. Las hojas son soluciones completas. La vuelta atrás recorre ese árbol **en profundidad**, sin construirlo entero en memoria: solo guarda el camino actual.']},
{t:'Elegir, explorar, deshacer',p:[
'El esquema tiene siempre la misma forma.',
{codigo:'def buscar(parcial):\n    if completa(parcial):\n        guardar una copia\n        return\n    for opcion in opciones(parcial):\n        if es_valida(opcion, parcial):\n            parcial.append(opcion)   # elegir\n            buscar(parcial)          # explorar\n            parcial.pop()            # deshacer'},
'Deshacer es tan importante como elegir. Al terminar una rama, el estado tiene que quedar **exactamente igual** que antes de entrar en ella. Si modificas una lista, un conjunto y un contador, hay que restaurar los tres.',
'Al guardar una solución se copia. Si se guarda la propia lista `parcial`, las siguientes decisiones la modificarán y al final todas las soluciones guardadas serán la misma lista vacía.']},
{t:'Podar sin perder soluciones',p:[
'Una **poda** corta una rama en cuanto se sabe que no lleva a ninguna solución. Cuanto más arriba se corta, más trabajo se evita: una decisión rechazada al principio elimina todo lo que colgaba de ella.',
'La poda tiene que ser segura. Al buscar números que sumen 10, abandonar cuando la suma pasa de 10 es correcto **si los que quedan son positivos**. Si puede haber negativos, una suma de 12 podría volver a bajar.',
'También ayuda el orden. En un sudoku, empezar por la casilla con menos candidatos provoca los fallos antes. No cambia el peor caso, pero puede reducir mucho la búsqueda.']},
{t:'El tamaño de la búsqueda',p:[
{tabla:{cab:['Decisiones','Hojas sin podar','Con n = 10','Con n = 20'],filas:[['Incluir o no cada elemento','2^{n}','1.024','1.048.576'],['Ordenar n elementos','n!','3.628.800','2,4 × 10^{18}'],['k opciones en cada una de n casillas','k^{n}','con k = 3, 59.049','con k = 3, 3.486.784.401']]}},
'Las podas suelen reducir muchísimo el tiempo, pero el peor caso sigue siendo exponencial. Antes de lanzar una búsqueda, calcula las hojas. Si son 10^{18}, hará falta otra idea: una poda más fuerte, programación dinámica o aceptar una solución aproximada.']},
{t:'Buscar la mejor: ramificación y poda',p:[
'Si se busca un óptimo, se recuerda la mejor solución encontrada. En cada rama se calcula una **cota**, el mejor valor que podría alcanzarse completándola. Si ni siquiera esa cota supera a la mejor conocida, se abandona.',
'En la mochila 0/1, la solución fraccionaria de [[12.08]] sirve de cota: es rápida y nunca queda por debajo del óptimo real. Encontrar pronto una solución buena hace que se corten más ramas.']}
],
formal:[
{n:'Solución parcial',f:'(x_{1}, x_{2}, …, x_{k})  con k ≤ n',d:'Las decisiones tomadas hasta el momento. En la raíz, k = 0.'},
{n:'Poda segura',f:'cortar(parcial) ⟹ ninguna extensión de parcial es solución',d:'La implicación va en un solo sentido. No cortar una rama inútil hace perder tiempo. Cortar una útil hace perder soluciones.'},
{n:'Tamaño del árbol completo',f:'1 + b + b^{2} + … + b^{n} = (b^{n+1} − 1) / (b − 1)',d:'Con b opciones por decisión, b > 1 y n decisiones. Las hojas dominan la suma.'},
{n:'Cota superior al maximizar',f:'valor de cualquier solución que extiende parcial ≤ cota(parcial)',d:'Se abandona si cota(parcial) ≤ mejor valor conocido.'}],
ejemplo:{t:'Subconjuntos de [2, 3, 5] que suman 5',p:['Todos los números son positivos, así que se puede cortar al pasar de 5. En cada paso se añade un número situado más a la derecha que el anterior, para no repetir el mismo subconjunto en otro orden.'],
traza:{cab:['Acción','Elegidos','Suma','Qué ocurre'],filas:[['Elegir 2','2','2','Faltan 3. Se sigue'],['Elegir 3','2, 3','5','Solución'],['Deshacer 3 y elegir 5','2, 5','7','Se pasa. Se corta'],['Deshacer 5 y 2, elegir 3','3','3','Faltan 2. Se sigue'],['Elegir 5','3, 5','8','Se pasa. Se corta'],['Deshacer 5 y 3, elegir 5','5','5','Solución'],['Deshacer 5','ninguno','0','No quedan opciones. Fin']]},
fin:['Hay dos soluciones, {2, 3} y {5}. Se han mirado seis de los ocho subconjuntos, más el vacío del que se parte. El único que no se llega a formar es {2, 3, 5}: al encontrar la suma en {2, 3} ya no tiene sentido añadir nada.','Con tres números el ahorro es mínimo. Con treinta hay más de mil millones de subconjuntos y cortar pronto decide si el programa termina.']},
codigo:[{t:'Las reinas que no se atacan',p:['Hay que poner n reinas en un tablero de n × n sin que compartan fila, columna ni diagonal. Se coloca una por fila, de modo que cada decisión es una columna. Dos casillas comparten diagonal si coincide fila − columna o fila + columna.'],
src:String.raw`def reinas(n):
    columnas, bajan, suben = set(), set(), set()
    puestas, soluciones = [], []
    nodos = [0]

    def colocar(fila):
        nodos[0] += 1
        if fila == n:
            soluciones.append(puestas[:])
            return
        for col in range(n):
            if col in columnas or fila - col in bajan or fila + col in suben:
                continue
            columnas.add(col)
            bajan.add(fila - col)
            suben.add(fila + col)
            puestas.append(col)
            colocar(fila + 1)
            puestas.pop()
            columnas.remove(col)
            bajan.remove(fila - col)
            suben.remove(fila + col)

    colocar(0)
    return soluciones, nodos[0]

for n in range(3, 7):
    soluciones, nodos = reinas(n)
    print(f"n={n}: {len(soluciones)} soluciones, {nodos} nodos visitados")

print("Una solución con n=6")
for col in reinas(6)[0][0]:
    print(" ".join("R" if c == col else "." for c in range(6)))`,
observa:['Con n = 6 hay 6^{6} = 46.656 formas de poner una reina por fila. La búsqueda visita 153 nodos, porque descarta en cuanto dos se atacan.','Quita la copia de `puestas[:]` y guarda `puestas`. La cuenta de soluciones sigue bien, pero el dibujo final desaparece: todas las entradas apuntan a la misma lista vacía.']}],
ejercicios:[
{p:'¿Cuántos subconjuntos tiene un conjunto de 12 elementos, contando el vacío?',r:4096,u:'subconjuntos',pista:'Para cada elemento hay dos opciones.',sol:'2^{12} = 4.096. Son las hojas del árbol de decisiones de incluir o no incluir.',py:'print(2**12)'},
{p:'Hay que visitar 6 ciudades en cualquier orden, empezando por la que quieras. ¿Cuántos órdenes distintos hay?',r:720,u:'órdenes',pista:'Para la primera hay 6 opciones, para la segunda 5…',sol:'6! = 6 × 5 × 4 × 3 × 2 × 1 = 720. Con 12 ciudades serían 479.001.600.',py:'import math\nprint(math.factorial(6))'},
{p:'¿De cuántas maneras se pueden colocar 4 reinas en un tablero de 4 × 4 sin que se ataquen? Cuenta por separado las que son simétricas.',r:2,u:'maneras',pista:'Prueba con la reina de la primera fila en la columna 1 y después en la 2. Las otras dos son sus reflejos.',sol:'Con la primera reina en una esquina no hay solución. Con ella en la segunda columna hay una: columnas 2, 4, 1 y 3. Su reflejo es 3, 1, 4 y 2.',py:'from itertools import permutations\nprint(sum(len({c+i for i,c in enumerate(p)})==4==len({c-i for i,c in enumerate(p)}) for p in permutations(range(4))))'}],
reto:{t:'Contar los subconjuntos que suman un objetivo',p:['Escribe `cuantos(datos, objetivo)`. Los datos son enteros positivos y pueden repetirse. Dos elementos iguales en posiciones distintas cuentan como distintos, así que `cuantos([1, 1, 1], 2)` vale 3.'],
plantilla:String.raw`def cuantos(datos, objetivo):
    def buscar(i, falta):
        # i es la posición por decidir y falta lo que queda por sumar
        return -1
    return buscar(0, objetivo)`,
solucion:String.raw`def cuantos(datos, objetivo):
    def buscar(i, falta):
        if falta == 0:
            return 1
        if falta < 0 or i == len(datos):
            return 0
        sin_el = buscar(i + 1, falta)
        con_el = buscar(i + 1, falta - datos[i])
        return sin_el + con_el
    return buscar(0, objetivo)`,
casos:[['cuantos([2, 3, 5], 5)','2'],['cuantos([1, 1, 1], 2)','3'],['cuantos([4, 6], 3)','0'],['cuantos([], 0)','1'],['cuantos([3, 34, 4, 12, 5, 2], 9)','2']],
comentario:'Se puede parar en cuanto falta cero porque todos los datos son positivos. Aquí no hay que deshacer nada: `i` y `falta` son argumentos y cada llamada tiene los suyos. Como `(i, falta)` se repite, guardar los resultados lo convertiría en programación dinámica.'},
practica:['Los resolutores de restricciones y los de satisfacibilidad lógica parten de esta idea y le añaden una propagación potente: cada decisión reduce las opciones de las demás antes de seguir. Se usan en horarios, verificación de circuitos y configuración de productos.','Algunas implementaciones de expresiones regulares, entre ellas la de Python, también prueban y retroceden. Con ciertos patrones y textos, el tiempo crece de forma exponencial. Es una causa conocida de bloqueos en servicios web y se relaciona con [[13.04]].','Si te plantean un problema de combinaciones, empieza con una búsqueda sencilla que sea correcta. Mide cuántos nodos visita y añade las podas de una en una, comprobando que el número de soluciones no cambia.'],
errores:[
['Guardar la lista en vez de una copia','`soluciones.append(parcial)` guarda una referencia. Al deshacer, se vacía también la solución guardada.'],
['Deshacer solo una parte','Si se añade a tres conjuntos y se quita de dos, las ramas siguientes ven un ataque que no existe y faltan soluciones.'],
['Podar con una condición que depende de los datos','Cortar al pasarse de la suma exige que no haya negativos. Escribe esa condición y compruébala.'],
['Comprobar solo al final','Generar todas las combinaciones y filtrar después da el mismo resultado, pero recorre el árbol entero.']],
test:[
['¿Qué impediría cortar siempre que se supere la suma objetivo?',['Que haya números negativos pendientes','Que haya números repetidos','Que los datos no estén ordenados'],0,'Un negativo puede reducir la suma y recuperar una rama que parecía perdida.'],
['¿Qué recorrido del árbol de decisiones hace la vuelta atrás?',['Por niveles','En profundidad','Al azar'],1,'Completa una rama antes de probar la siguiente y solo guarda el camino actual.'],
['¿Qué debe cumplir una poda?',['Eliminar al menos la mitad de las ramas','No descartar ninguna solución posible','Ejecutarse solo en las hojas'],1,'Si corta de menos se pierde tiempo. Si corta de más se pierden soluciones.'],
['¿Por qué se copia la solución antes de guardarla?',['Porque Python no permite guardar listas dentro de otra','Para que quede ordenada al guardarla','Porque la lista parcial se sigue modificando'],2,'Al deshacer decisiones se cambiaría también lo guardado.'],
['Al buscar el máximo, ¿cuándo se abandona una rama?',['Cuando su cota no supera la mejor solución conocida','Cuando su primera decisión vale poco','Cuando ya se ha encontrado una solución'],0,'La cota dice lo máximo que se podría conseguir ahí. Si no mejora lo que hay, no merece la pena seguir.']],
fuentes:[['Jeff Erickson · Backtracking, capítulo de Algorithms (inglés, libre)','https://jeffe.cs.illinois.edu/teaching/algorithms/book/02-backtracking.pdf'],['Vuelta atrás · Wikipedia','https://es.wikipedia.org/wiki/Vuelta_atr%C3%A1s'],['Problema de las ocho reinas · Wikipedia','https://es.wikipedia.org/wiki/Problema_de_las_ocho_reinas']]
})
