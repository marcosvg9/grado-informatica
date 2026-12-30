dato('30',{
test:[
['30.01','Un modelo de epidemia ajusta muy bien los datos con los que se construyó. ¿Qué falta para confiar en él?',['Probarlo con datos que no ha visto','Añadirle más parámetros','Dibujar la curva con más puntos','Ejecutarlo en un ordenador más rápido'],'Ajustar el pasado es fácil con bastantes parámetros. Validar es comprobar que sirve donde no se ha ajustado.'],
['30.01','Tu programa resuelve bien las ecuaciones, pero el puente real vibra de otra forma. ¿Qué ha fallado?',['La validación: el modelo no recoge lo importante','La verificación: el código tiene un error','La precisión de los números en coma flotante','El tamaño de paso, que debería ser mayor'],'Verificar es resolver bien las ecuaciones. Validar es que sean las ecuaciones adecuadas.'],
['30.02','Un dato cambia un 0,01 % y el resultado exacto cambia un 10 %. ¿Qué número de condición tiene el problema?',['Alrededor de 1.000','Alrededor de 10','Alrededor de 0,001','Alrededor de 100.000'],'Es el cociente entre los dos cambios relativos: 10 / 0,01.'],
['30.02','¿Por qué 1 − cos(x) da 0 en el ordenador con x = 10^{−9}?',['cos(x) se redondea a 1 y se pierden todas las cifras','El coseno de un número pequeño es exactamente 1','La función coseno no acepta números tan pequeños','La resta de dos decimales siempre da un entero'],'Es una cancelación. La forma 2 · sen²(x/2) da el valor correcto, 5 · 10^{−19}.'],
['30.03','¿Qué necesita la bisección para garantizar que encuentra una raíz?',['Función continua y signos opuestos en los extremos','Que la derivada no se anule en el intervalo','Un punto inicial muy cercano a la raíz','Que la función sea un polinomio'],'Con eso, la raíz está siempre dentro del intervalo que queda.'],
['30.03','Newton tiene 3 cifras correctas cerca de una raíz simple. ¿Cuántas espera tener tras dos pasos más?',['Unas 12','Unas 5','Unas 6','Unas 30'],'Se duplican en cada paso: 3, 6 y 12.'],
['30.04','Un polinomio de grado 9 pasa por tus 10 medidas ruidosas. ¿Qué predice entre ellas?',['Oscilaciones que siguen el ruido','La tendencia real sin error','La media exacta de las medidas vecinas','Siempre una línea recta'],'Pasar por todos los puntos copia también sus errores. Con ruido se ajusta una curva más sencilla.'],
['30.04','¿Qué hace un spline cúbico para evitar las oscilaciones?',['Une polinomios de grado bajo que encajan con suavidad','Usa un solo polinomio de grado mucho más alto','Elimina las medidas que se alejan de las demás','Redondea las medidas antes de unirlas'],'Cada tramo es de grado 3 y coinciden el valor y las dos primeras derivadas en las uniones.'],
['30.05','Simpson integra x³ entre 0 y 2 con dos subintervalos. ¿Qué error comete?',['Ninguno','Un cuarto del valor','La mitad que el trapecio','Depende de cuántas cifras se escriban'],'Es exacta hasta grado 3. Da (1/3)(0 + 4 · 1 + 8) = 4.'],
['30.05','Quieres integrar una función de 12 variables con un error moderado. ¿Qué método es razonable?',['Monte Carlo','Trapecio con 100 puntos por variable','Simpson con 10 puntos por variable','Un polinomio que pase por todos los puntos'],'Una cuadrícula de 10 puntos por variable ya exige un billón de evaluaciones. El error de Monte Carlo no depende de la dimensión.'],
['30.06','Simulas y′ = −50y con Euler explícito y paso 0,1. ¿Qué ves?',['Valores que crecen y cambian de signo','Una bajada suave que se acerca a cero','Un valor constante en 1','Un resultado exacto en pocos pasos'],'Cada paso multiplica por 1 − 5 = −4. Hace falta un paso menor de 0,04 o un método implícito.'],
['30.06','Un planeta simulado con Euler se aleja un poco en cada vuelta. ¿Qué cambias?',['Usar un método que respete la energía, como Verlet','Aumentar el paso para dar menos vueltas','Reducir la masa del planeta a la mitad','Empezar la simulación desde otro punto de la órbita'],'Euler va añadiendo energía. Los métodos simplécticos la mantienen acotada durante mucho tiempo.'],
['30.07','Una matriz de 1.000.000 × 1.000.000 tiene 5 valores por fila. ¿Por qué no se guarda completa?',['Ocuparía 8 TB, casi todo ceros','Los ceros no se pueden representar en coma flotante','Python no admite matrices de más de mil filas','Las filas con ceros cambian el resultado'],'10^{12} valores de 8 bytes. En formato disperso bastan unas decenas de MB.'],
['30.07','¿Qué condición asegura que el método de Jacobi converge?',['Que cada diagonal supere la suma del resto de su fila','Que la matriz tenga muchos ceros','Que todos los términos independientes sean positivos','Que la matriz tenga más filas que columnas'],'Es la diagonal estrictamente dominante, en valor absoluto. Es suficiente, aunque no imprescindible.'],
['30.08','En la ecuación del calor explícita divides por 2 la distancia entre puntos. ¿Qué pasa con el paso de tiempo máximo?',['Se divide por 4','Se divide por 2','Se duplica','No cambia'],'La estabilidad pide α · Δt / Δx² ≤ 1/2. Afinar la malla sale caro.'],
['30.08','Una barra tiene un extremo a 0 grados, el otro a 100 y nadie le da calor por el medio. ¿Cómo queda al cabo de mucho tiempo?',['Con una temperatura que sube en línea recta','A 50 grados en todos los puntos','A 100 grados en todos los puntos','Oscilando entre 0 y 100 sin parar'],'En el estado estable cada punto es la media de sus vecinos, y eso es una recta.'],
['30.09','En una simulación por eventos, ¿qué hace el reloj?',['Salta al instante del siguiente evento','Avanza un segundo en cada vuelta','Va a la velocidad del reloj real','Retrocede cuando llega un cliente nuevo'],'Entre dos eventos no cambia nada. Una cola de prioridad dice cuál es el siguiente.'],
['30.09','Simulas una cola un día y la espera media sale de 7,3 minutos. ¿Qué dices en el informe?',['La media de muchas repeticiones con su intervalo','7,3 minutos, con un decimal para ser precisos','7 minutos, porque los decimales no importan','El valor más bajo de los que han salido'],'Una sola ejecución es un caso al azar. Con otra semilla saldría otro número.'],
['30.10','Un programa tarda 100 s con 1 núcleo y 20 s con 10. ¿Qué eficiencia tiene?',['50 %','20 %','500 %','10 %'],'Va 5 veces más rápido con 10 núcleos: 5 / 10.'],
['30.10','Recorrer una matriz grande por columnas tarda 8 veces más que por filas en C. ¿Por qué?',['Cada salto cae en otra línea de caché','Hay más columnas que filas en memoria','El procesador suma peor en vertical','El compilador repite las operaciones por columnas'],'Las filas están seguidas en memoria. Por columnas se carga una línea entera para usar un solo valor.']
],
problemas:[
{f:'30.03',p:'La bisección empieza en un intervalo de longitud 1. ¿Cuántos pasos hacen falta para que mida menos de 0,001?',r:10,u:'pasos',sol:'2^{10} = 1.024 supera 1.000 y 2^{9} = 512 no.',py:'n=0\nl=1\nwhile l>=.001:l/=2;n+=1\nprint(n)'},
{f:'30.03',p:'Aplica un paso de Newton a x² − 2 desde x = 1. ¿Qué valor obtienes?',r:1.5,tol:0.001,sol:'1 − (1 − 2) / 2 = 1,5.',py:'print(1-(1-2)/2)'},
{f:'30.05',p:'Integra x² entre 0 y 2 con el trapecio y dos subintervalos. ¿Qué valor da?',r:3,sol:'(1/2)(0 + 2 · 1 + 4) = 3. El valor exacto es 8/3.',py:'print(.5*(0+2+4))'},
{f:'30.06',p:'Con y′ = 2y e y(0) = 1, da dos pasos de Euler con h = 0,5. ¿Cuánto vale y(1)?',r:4,sol:'Cada paso multiplica por 1 + 0,5 · 2 = 2. El valor exacto es e² = 7,39.',py:'y=1\nfor _ in range(2):y+=.5*2*y\nprint(y)'},
{f:'30.10',p:'El 90 % de un programa se puede repartir. ¿Cuál es la aceleración máxima con 9 núcleos según Amdahl?',r:5,tol:0.01,sol:'1 / (0,1 + 0,9 / 9) = 1 / 0,2 = 5.',py:'print(round(1/(.1+.9/9),4))'},
{f:'30.05',p:'Una estimación de Monte Carlo tiene un error de 0,08 con 1.000 muestras. ¿Cuántas muestras hacen falta para bajarlo a 0,01?',r:64000,u:'muestras',sol:'El error baja con la raíz. Para dividirlo por 8 se necesitan 64 veces más muestras.',py:'print(1000*8**2)'}
],
programas:[
{ficha:'30.09',t:'Una cola con varios puestos',p:['Los clientes llegan en los instantes de `llegadas`, ya ordenados, y cada uno necesita el tiempo de `servicios`. Hay `puestos` puestos y una sola fila, y se atiende por orden de llegada en cuanto uno queda libre.','Escribe `esperas(llegadas, servicios, puestos)`, que devuelve cuánto espera cada cliente antes de ser atendido.'],plantilla:String.raw`def esperas(llegadas, servicios, puestos):
    return [0] * len(llegadas)
`,solucion:String.raw`import heapq

def esperas(llegadas, servicios, puestos):
    libres = [0] * puestos
    salida = []
    for llega, dura in zip(llegadas, servicios):
        libre = heapq.heappop(libres)
        empieza = max(libre, llega)
        salida.append(empieza - llega)
        heapq.heappush(libres, empieza + dura)
    return salida
`,casos:[['esperas([0, 1, 2], [5, 5, 5], 1)','[0, 4, 8]'],['esperas([0, 1, 2], [5, 5, 5], 2)','[0, 0, 3]'],['esperas([], [], 3)','[]'],['esperas([0, 10], [2, 2], 1)','[0, 0]'],['esperas([0, 0, 0, 0], [4, 1, 1, 1], 2)','[0, 0, 1, 2]'],['esperas([3, 3], [1, 1], 5)','[0, 0]']],comentario:'Basta con saber cuándo queda libre cada puesto. El montículo da el más temprano sin recorrerlos todos.'},
{ficha:'30.07',t:'Jacobi con una matriz dispersa',p:['Cada fila de la matriz es un diccionario {columna: valor} que solo guarda los valores distintos de cero. Escribe `producto(filas, x)`, que multiplica la matriz por el vector, y `jacobi(filas, b, vueltas)`, que parte de ceros y devuelve el vector tras ese número de vueltas.','En cada vuelta, el valor nuevo de la incógnita i es (b[i] − suma del resto de la fila con los valores de la vuelta anterior) / diagonal.'],plantilla:String.raw`def producto(filas, x):
    return [0] * len(filas)

def jacobi(filas, b, vueltas):
    return [0] * len(b)

M = [{0: 4, 1: 1}, {0: 1, 1: 4, 2: 1}, {1: 1, 2: 4}]

def error(vueltas):
    b = [6, 12, 14]
    r = producto(M, jacobi(M, b, vueltas))
    return max(abs(r[i] - b[i]) for i in range(3))
`,solucion:String.raw`def producto(filas, x):
    return [sum(v * x[j] for j, v in f.items()) for f in filas]

def jacobi(filas, b, vueltas):
    x = [0] * len(b)
    for _ in range(vueltas):
        nuevo = []
        for i, f in enumerate(filas):
            resto = sum(v * x[j] for j, v in f.items() if j != i)
            nuevo.append((b[i] - resto) / f[i])
        x = nuevo
    return x

M = [{0: 4, 1: 1}, {0: 1, 1: 4, 2: 1}, {1: 1, 2: 4}]

def error(vueltas):
    b = [6, 12, 14]
    r = producto(M, jacobi(M, b, vueltas))
    return max(abs(r[i] - b[i]) for i in range(3))
`,casos:[['producto(M, [1, 2, 3])','[6, 12, 14]'],['jacobi(M, [6, 12, 14], 1)','[1.5, 3.0, 3.5]'],['error(40) < 0.000001','True'],['jacobi(M, [6, 12, 14], 0)','[0, 0, 0]'],['jacobi([{0: 2}], [8], 3)','[4.0]'],['jacobi(M, [6, 12, 14], 2)','[0.75, 1.75, 2.75]']],comentario:'El trabajo por vuelta depende de los valores guardados, no del tamaño al cuadrado. La diagonal domina, y por eso converge.'}
]})
