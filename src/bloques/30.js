nuevoBloque("30","Computación científica y simulación","VI. Ampliación y ejercicio profesional",["Del fenómeno al modelo","Condicionamiento y estabilidad","Ecuaciones no lineales","Interpolación y ajuste de curvas","Integración numérica","Ecuaciones diferenciales ordinarias","Matrices dispersas y métodos iterativos","Ecuaciones en derivadas parciales","Simulación de eventos discretos","Cálculo de alto rendimiento"])

ampliar('30.01',{
minutos:60,
clave:'Simular es hacer experimentos con una versión simplificada del mundo. El modelo elige qué contar y qué ignorar, y eso limita lo que puedes afirmar. Primero se comprueba que resuelves bien las ecuaciones y después que esas ecuaciones describen la realidad.',
objetivos:['Convertir una pregunta en variables y ecuaciones.','Distinguir verificar de validar.','Ajustar un parámetro con medidas.','Explicar hasta dónde vale un modelo.'],
requiere:['02.01','02.07','01.07'],
abre:['30.02','30.06','30.09'],
desarrollo:[
{t:'¿Cuándo podré beberme el café?',p:[
'El café sale a 90 grados y a ti te gusta a 60. Podrías esperar con un termómetro. Pero si diriges una fábrica que enfría 200 piezas distintas, no puedes probarlo todo. Quieres **predecir** con unas pocas medidas.',
'La computación científica hace esto a todas las escalas: el tiempo de mañana, un puente con viento, un fármaco en el cuerpo. El camino siempre se parece: pregunta, modelo, método numérico, programa, comprobación y respuesta.']},
{t:'Elegir qué dejar fuera',p:[
'Para el café, una idea sencilla: se enfría más deprisa cuanto mayor es la diferencia con la habitación. Cada minuto pierde una fracción k de esa diferencia. Es la **ley de enfriamiento de Newton**.',
'Hemos ignorado la evaporación, la forma de la taza y que el aire se calienta. No es un descuido. Un modelo útil es el más simple que responde a la pregunta con el error que puedes aceptar. Apunta cada simplificación, porque ahí mirarás si algo no cuadra.',
'Los modelos también se distinguen por su tipo. Este es **determinista**: con los mismos datos da siempre lo mismo. Otros incluyen azar, como la llegada de clientes, y hay que repetirlos muchas veces. Y es **continuo**, porque el tiempo fluye, mientras que otros saltan de suceso en suceso.']},
{t:'Las unidades son una prueba gratis',p:[
'Si T va en grados y t en minutos, k tiene que ir en «por minuto», o los dos lados de la ecuación no miden lo mismo. Comprobar las unidades detecta fórmulas mal copiadas en segundos. Escríbelas en los nombres: `tiempo_min` evita accidentes caros.']},
{t:'Verificar y validar',p:[
{lista:['**Verificar** es resolver bien las ecuaciones: que el programa haga lo que el modelo dice. Se compara con casos de solución conocida.','**Validar** es resolver las ecuaciones adecuadas: que el modelo se parezca a la realidad. Se compara con medidas.']},
'Una simulación puede estar perfectamente verificada y no describir nada real. Hazlo en ese orden: sin verificar no sabes si falla la física o el código.']},
{t:'Calibrar y no engañarse',p:[
'k no se sabe de antemano. Se **calibra** buscando el valor que mejor se ajusta a unas medidas. Después hay que probar con datos que no usaste para ajustar, igual que en [[21.02]].',
'Mira también los errores uno a uno. Si se reparten sin orden, probablemente son ruido. Si siguen una tendencia, al modelo le falta algo.']}
],
formal:[
{n:'Enfriamiento',f:'dT/dt = −k · (T − T_{a})',d:'T_{a} es la temperatura del ambiente y k va en 1/min.'},
{n:'Solución',f:'T(t) = T_{a} + (T_{0} − T_{a}) · e^{−kt}',d:'Se acerca al ambiente sin llegar nunca del todo.'},
{n:'Error cuadrático',f:'S(k) = Σ_{i} (T(t_{i}) − medida_{i})^{2}',d:'Calibrar es buscar el k que lo hace mínimo.'},
{n:'Residuo',f:'r_{i} = medida_{i} − predicción_{i}',d:'Su patrón dice más que su tamaño.'}],
ejemplo:{t:'Calibrar con una medida y comprobar con otras',p:['Ambiente a 20 grados. A los 0 minutos hay 90 y a los 5 hay 76. De (76 − 20)/(90 − 20) = 0,8 sale k = −ln 0,8 / 5 = 0,0446 por minuto.'],
traza:{cab:['Minuto','Predicción','Medida','Residuo'],filas:[['10','64,8','65,0','+0,2'],['15','55,8','56,5','+0,7'],['20','48,7','49,5','+0,8'],['30','38,4','39,5','+1,1']]},
fin:['El error es pequeño, pero siempre positivo y creciente. El café real se enfría algo más despacio cuando ya está templado, quizá porque deja de evaporar tanto. Para saber cuándo beberlo, a unos 60 grados, el modelo sobra. Para predecir tres horas, habría que mejorarlo.']},
codigo:[{t:'Calibrar con todas las medidas',p:['Prueba muchos valores de k y se queda con el de menor error. Separa el último dato para comprobar.'],
src:String.raw`import math
medidas = [(0, 90.0), (5, 76.0), (10, 65.0), (15, 56.5), (20, 49.5)]
reservada = (30, 39.5)
AMBIENTE, INICIO = 20.0, 90.0

def temperatura(t, k):
    return AMBIENTE + (INICIO - AMBIENTE) * math.exp(-k * t)

def error(k):
    return sum((temperatura(t, k) - m) ** 2 for t, m in medidas)

candidatos = [i / 10000 for i in range(300, 601)]
k = min(candidatos, key=error)
print(f"Mejor k = {k:.4f} por minuto, error {error(k):.2f}")
for t, m in medidas:
    print(f"  min {t:2d}: modelo {temperatura(t, k):.1f}  medida {m:.1f}  residuo {m - temperatura(t, k):+.1f}")
t, m = reservada
print(f"Dato reservado, min {t}: modelo {temperatura(t, k):.1f}  medida {m:.1f}")
espera = -math.log((60 - AMBIENTE) / (INICIO - AMBIENTE)) / k
print(f"Llega a 60 grados en {espera:.1f} minutos")`,
observa:['Al usar todas las medidas los residuos se reparten mejor, y en el dato reservado sigue quedándose corto. Cambia el ambiente a 22 y verás que un parámetro mal medido se disfraza de física nueva.']}],
ejercicios:[
{p:'Una sopa a 80 grados está en una cocina a 20. Cada minuto pierde el 5 % de la diferencia. ¿A qué temperatura está tras 2 minutos? Usa dos decimales.',r:74.15,tol:.01,u:'°C',pista:'La diferencia pasa de 60 a 60 · 0,95^{2}.',sol:'60 × 0,9025 = 54,15. Más 20, 74,15 grados.',py:'print(round(20+60*0.95**2,2))'},
{p:'Con k = 0,05 por minuto, ¿cuántos minutos tarda la diferencia con el ambiente en reducirse a la mitad? Usa un decimal.',r:13.9,tol:.05,u:'min',pista:'ln 2 / k.',sol:'0,6931/0,05 = 13,86 minutos, sea cual sea la temperatura inicial.',py:'import math\nprint(round(math.log(2)/0.05,1))'},
{p:'Un modelo predice 12, 15 y 20. Las medidas son 13, 15 y 18. ¿Cuál es el error cuadrático?',r:5,u:'',pista:'Suma los cuadrados de las diferencias.',sol:'1 + 0 + 4 = 5.',py:'print(sum((a-b)**2 for a,b in zip([12,15,20],[13,15,18])))'}],
reto:{t:'¿Hay un patrón en los residuos?',p:['Completa `rachas(residuos)`. Devuelve cuántas rachas de signo hay: cada vez que el signo cambia empieza una nueva. Ignora los ceros.','Con ruido puro habrá muchas rachas. Con una o dos en muchos datos, al modelo le falta algo.'],
plantilla:String.raw`def rachas(residuos):
    # Cuenta los cambios de signo
    return -1`,
solucion:String.raw`def rachas(residuos):
    signos = [r > 0 for r in residuos if r != 0]
    if not signos:
        return 0
    return 1 + sum(a != b for a, b in zip(signos, signos[1:]))`,
casos:[['rachas([0.2, 0.7, 0.8, 1.1])','1'],['rachas([1, -1, 2, -2])','4'],['rachas([1, 0, 2, -1])','2'],['rachas([])','0'],['rachas([0, 0])','0']],
comentario:'Es la versión casera del contraste de rachas. Dibujar los residuos sigue siendo la mejor primera comprobación.'},
practica:['Escribe una página antes de programar: pregunta, simplificaciones, unidades, datos y qué error aceptas. Si no sabes qué error aceptas, no sabrás cuándo parar.','Prueba los extremos. Con k = 0 el café no se enfría y con el ambiente a 90 tampoco. Si el programa no lo cumple, hay un fallo.','Guarda junto a cada resultado la versión del código, los parámetros y la semilla. Dentro de tres meses alguien te pedirá repetir la figura, y es muy probable que ese alguien seas tú.','Da los resultados con su incertidumbre: «entre 12 y 14 minutos» es más honesto que «12,8714».'],
errores:[
['Añadir detalles para que sea más real','Cada parámetro nuevo necesita datos. Complica el modelo cuando los residuos lo pidan.'],
['Validar con los datos del ajuste','Siempre saldrá bien. Reserva alguno.'],
['Usar el modelo fuera de su rango','Ajustado de 40 a 90 grados, no sabe nada de un café congelándose.'],
['Confundir muchos decimales con exactitud','El ordenador imprime quince cifras aunque el dato inicial tuviera dos.']],
test:[
['¿Qué es validar?',['Comprobar que el modelo se parece a la realidad','Comprobar que resuelve bien las ecuaciones','Ajustar los parámetros a los datos'],0,'Se hace con medidas del fenómeno.'],
['El programa coincide con una solución exacta conocida. ¿Qué has hecho?',['Verificar','Validar','Calibrar'],0,'Has comprobado que resuelve bien esas ecuaciones.'],
['Todos los residuos son positivos y crecen. ¿Qué sugiere?',['Que falta algún efecto en el modelo','Que las medidas tienen ruido normal','Que faltan decimales'],0,'El ruido no tiene tendencia.'],
['¿Qué unidades tiene k si el tiempo va en minutos?',['1/min','grados','min'],0,'Así −k(T − T_{a}) queda en grados por minuto.'],
['¿Cuál es un buen modelo?',['El más simple que responde con error aceptable','El que incluye todos los efectos conocidos','El que pasa por todas las medidas'],0,'Todos simplifican. Importa si sirve para la pregunta.']],
fuentes:[['NASA · Overview of CFD Verification and Validation (inglés)','https://www.grc.nasa.gov/WWW/wind/valid/tutorial/overview.html'],['Python Numerical Methods, Universidad de California en Berkeley (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/Index.html']]
})

ampliar('30.02',{
minutos:65,
clave:'Un resultado puede salir mal por dos motivos distintos. El problema puede ser delicado y amplificar cualquier error de los datos, o el algoritmo puede añadir errores suyos. Lo primero se mide con el número de condición. Lo segundo se arregla cambiando de método.',
objetivos:['Separar condicionamiento de estabilidad.','Estimar cuántas cifras se pierden.','Reconocer una cancelación peligrosa.','Reescribir una fórmula inestable.'],
requiere:['02.10','02.04','06.02'],
abre:['30.03','30.05','30.07'],
desarrollo:[
{t:'Una respuesta absurda',p:[
'En [[02.10]] viste que los números de la máquina llevan un pequeño error de redondeo. Casi siempre da igual. Pero con una fórmula de instituto, la de la ecuación de segundo grado, puedes obtener un resultado con un 25 % de error. ¿Quién tiene la culpa?',
'Hay dos sospechosos: el **problema** y el **método**.']},
{t:'Condicionamiento: el problema',p:[
'Un problema está **mal condicionado** si un cambio diminuto en los datos cambia mucho la solución. Piensa en cortar dos rectas casi paralelas: mueve una un milímetro y el corte se va a varios metros.',
'El **número de condición** κ mide esa amplificación. Si los datos tienen un error relativo de 10^{−6} y κ vale 1.000, la solución puede tener uno de 10^{−3}. Ningún programa lo evita, porque la información no está en los datos.']},
{t:'Estabilidad: el método',p:[
'Un algoritmo es **estable** si no añade mucho más error del que el problema ya impone. Dos fórmulas iguales sobre el papel pueden comportarse de forma muy distinta en el ordenador.',
'Un problema bien condicionado con un mal resultado señala al algoritmo. Y eso sí tiene arreglo.',
'Las cuatro combinaciones son posibles. Con problema bueno y método estable todo va bien. Con problema malo y método estable obtienes lo mejor que permiten los datos. Con método inestable no puedes fiarte de nada, y lo peor es que no avisa: el programa termina y enseña un número con aspecto normal.']},
{t:'La cancelación',p:[
'El fallo más común es restar dos números casi iguales. 1,23456789 − 1,23456780 = 0,00000009: de nueve cifras queda una, y es la que tenía el redondeo. La resta no crea el error. Destapa el que ya había. Con frecuencia basta con reescribir la cuenta para que la resta desaparezca:',
{lista:['`sqrt(x+1) - sqrt(x)` con x grande → `1 / (sqrt(x+1) + sqrt(x))`.','`1 - cos(x)` con x pequeño → 2 · sen²(x/2).','`exp(x) - 1` con x pequeño → `math.expm1(x)` en Python.']}]},
{t:'Errores que crecen',p:[
'En una recurrencia el error de cada paso alimenta el siguiente. Si se multiplica por n cada vez, tras 20 pasos el factor es 20!, más de 10^{18}. Da igual lo pequeño que empiece.',
'A veces basta con recorrerla al revés: si hacia delante multiplica, hacia atrás divide y el error desaparece. Lo verás en el programa.']}
],
formal:[
{n:'Condición de una función',f:'κ = |x · f′(x) / f(x)|',d:'Error relativo de salida entre error relativo de entrada.'},
{n:'Condición de una resta',f:'κ = (|a| + |b|) / |a − b|',d:'Enorme si a y b se parecen.'},
{n:'Condición de una matriz',f:'κ(A) = ‖A‖ · ‖A^{−1}‖',d:'Mide lo cerca que está un sistema de no tener solución única.'},
{n:'Cifras perdidas',f:'≈ log_{10} κ',d:'Con unas 16 cifras en doble precisión, κ = 10^{10} deja unas 6.'},
{n:'Raíces sin cancelación',f:'q = −(b + signo(b)√(b² − 4ac))/2; x_{1} = q/a, x_{2} = c/q',d:'Suma en lugar de restar.'}],
ejemplo:{t:'Dos rectas casi paralelas',p:['El sistema x + y = 2, x + 1,001y = 2,001 tiene solución x = 1, y = 1. Cambiamos un poco el último dato.'],
traza:{cab:['Dato derecho','y','x','Cambio del dato'],filas:[['2,001','1','1','ninguno'],['2,002','2','0','0,05 %'],['2,003','3','−1','0,1 %'],['2,000','0','2','0,05 %']]},
fin:['Un cambio del 0,05 % en un dato duplica una incógnita y anula la otra. La cuenta está hecha a mano y sin redondeos, así que el culpable es el problema. Si esos datos fueran medidas, la única solución sería medir otra cosa que cruce las rectas con más ángulo.']},
codigo:[{t:'La misma integral hacia delante y hacia atrás',p:['La integral de xⁿ·e^(x−1) entre 0 y 1 cumple I(n) = 1 − n·I(n−1). Siempre está entre 0 y 1/(n+1). Se calcula de las dos formas.'],
src:String.raw`import math
adelante = [1 - math.exp(-1)]
for n in range(1, 21):
    adelante.append(1 - n * adelante[-1])

atras = [0.0] * 41          # empezamos en n = 40 con un cero inventado
for n in range(40, 0, -1):
    atras[n - 1] = (1 - atras[n]) / n

print(" n   hacia delante      hacia atras")
for n in [1, 5, 10, 15, 17, 18, 20]:
    print(f"{n:2d} {adelante[n]:15.6f} {atras[n]:16.6f}")

a, b, c = 1.0, -100000000.0, 1.0
raiz = math.sqrt(b * b - 4 * a * c)
mala = (-b - raiz) / (2 * a)
buena = c / ((-b + raiz) / 2)
print(f"Raiz pequena: formula escolar {mala * 1e8:.3f}, reescrita {buena * 1e8:.3f} (por 10^-8)")`,
observa:['Hacia delante todo va bien hasta que de pronto sale un disparate. Hacia atrás se empieza con un valor falso y aun así se obtienen los correctos, porque el error se divide en cada paso. El problema era el mismo: solo cambió el algoritmo.']}],
ejercicios:[
{p:'Un problema tiene κ = 10.000 y los datos un error relativo del 0,001 %. ¿Qué error relativo puede tener la solución, en %?',r:10,u:'%',pista:'Multiplica.',sol:'0,001 % × 10.000 = 10 %.',py:'print(0.001*10000)'},
{p:'Restas 5,001 − 4,999. ¿Cuál es el número de condición de la resta?',r:5000,tol:.5,u:'',pista:'(5,001 + 4,999)/0,002.',sol:'10/0,002 = 5.000. Se pierden casi cuatro cifras.',py:'print((5.001+4.999)/(5.001-4.999))'},
{p:'En doble precisión, con unas 16 cifras, resuelves un sistema con κ = 10^{12}. ¿Cuántas cifras fiables quedan, aproximadamente?',r:4,u:'cifras',pista:'16 menos log_{10} κ.',sol:'16 − 12 = 4.',py:'import math\nprint(16-math.log10(10**12))'}],
reto:{t:'Una resta sin cancelación',p:['Completa `diferencia(x)`, que calcula `sqrt(x+1) - sqrt(x)` con precisión aunque x sea enorme. Multiplica y divide por la suma de las raíces.','Los casos comparan el resultado en una escala cómoda.'],
plantilla:String.raw`import math

def diferencia(x):
    return math.sqrt(x + 1) - math.sqrt(x)`,
solucion:String.raw`import math

def diferencia(x):
    return 1 / (math.sqrt(x + 1) + math.sqrt(x))`,
casos:[['diferencia(0) == 1','True'],['abs(diferencia(3) - 0.2679491924311227) < 1e-12','True'],['abs(diferencia(1e12) * 1e6 - 0.5) < 1e-9','True'],['abs(diferencia(1e16) * 1e8 - 0.5) < 1e-9','True']],
comentario:'En doble precisión, 10¹⁶ + 1 es 10¹⁶, así que la versión directa devuelve 0. La reescrita acierta sin usar más cifras.'},
practica:['Repite el cálculo cambiando un poco los datos. Si la respuesta se mueve mucho más que ellos, el problema está mal condicionado.','No inviertas matrices para resolver sistemas. Usa una función como `solve`, que es más rápida y más estable, y mira el número de condición.','Usa las funciones preparadas de tu biblioteca: `math.hypot`, `math.fsum`, `math.expm1` y `math.log1p` existen por esto.','Para sospechar de un resultado, repite con otra precisión, por ejemplo con decimales de 50 cifras. Si las primeras cifras cambian, la versión rápida no era fiable. Es lento, pero solo hay que hacerlo unas pocas veces mientras desarrollas.'],
errores:[
['Pedir más decimales a un problema mal condicionado','Si los datos son medidas, las cifras extra son inventadas.'],
['Comparar decimales con ==','Usa una tolerancia acorde con el tamaño de los números.'],
['Creer que un paso más pequeño siempre mejora','En una derivada numérica, un paso diminuto provoca cancelación.'],
['Echar la culpa al lenguaje','Casi todos usan la misma aritmética. La diferencia está en la fórmula.']],
test:[
['Dos rectas casi paralelas se cortan en un punto. ¿Qué ocurre?',['El problema está mal condicionado','El algoritmo elegido es inestable','El sistema no tiene solución'],0,'Pequeños cambios en los datos mueven mucho el corte.'],
['Una fórmula falla y otra equivalente acierta. ¿Qué pasaba?',['La primera era inestable','El problema estaba mal condicionado','El ordenador estaba averiado'],0,'El problema es el mismo en las dos.'],
['¿Dónde hay peligro de cancelación?',['Al restar números casi iguales','Al multiplicar números muy grandes','Al sumar números positivos'],0,'Desaparecen las cifras buenas y queda el redondeo.'],
['Con κ = 10⁸, ¿cuántas cifras puedes perder?',['Unas 8','Una de cada 8','Unas 16'],0,'Es el logaritmo decimal de κ.'],
['En la recurrencia del ejemplo, ¿por qué funciona ir hacia atrás?',['El error se divide en cada paso','Se empieza con el valor exacto','Los errores cambian de signo'],0,'El valor inicial falso se olvida enseguida.']],
fuentes:[['Driscoll y Braun · Fundamentals of Numerical Computation (inglés)','https://fncbook.com/'],['Python Numerical Methods, Berkeley · Linear Algebra and Systems of Linear Equations (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter14.00-Linear-Algebra-and-Systems-of-Linear-Equations.html']]
})

ampliar('30.03',{
minutos:60,
clave:'Muchas ecuaciones no se pueden despejar, pero sí aproximar tanto como quieras. La bisección encierra la solución y nunca falla. Newton usa la pendiente y dobla las cifras correctas en cada paso, si empieza cerca. Los buenos programas combinan las dos.',
objetivos:['Aplicar la bisección y calcular sus pasos.','Usar el método de Newton.','Elegir un criterio de parada.','Combinar seguridad y velocidad.'],
requiere:['02.07','12.04','30.02'],
abre:['30.06','30.04'],
desarrollo:[
{t:'Una compra a plazos',p:[
'Un ordenador de 1.000 € se paga en 12 cuotas de 90 €. ¿Qué interés mensual te cobran? La ecuación es fácil de escribir y no hay forma de despejar el interés. Ninguna, por mucho álgebra que sepas.',
'La salida es escribirla como f(x) = 0 y buscar la x que la cumple. A esa x se le llama **raíz**.']},
{t:'Bisección: encerrar',p:[
'Si f es continua, vale negativo en a y positivo en b, entre los dos cruza el cero. Mira el punto medio, comprueba el signo y quédate con la mitad donde cambia. Es la búsqueda binaria de [[12.04]] aplicada a una curva.',
'Cada paso divide la duda entre dos. Diez pasos la reducen mil veces, haga lo que haga la función. Es lenta y no falla nunca.',
'Lo difícil es encontrar el primer intervalo. Suele salir del problema: un interés mensual está entre 0 y 1, una temperatura entre dos extremos conocidos. Si no, prueba puntos cada vez más separados hasta que cambie el signo.']},
{t:'Newton: seguir la tangente',p:[
'Newton supone que cerca de tu punto la curva se parece a su recta tangente. Calcula dónde corta esa recta el eje y salta allí. Cerca de una raíz normal, las cifras correctas se **duplican** en cada paso: 2, 4, 8, 16.',
'A cambio puede salir mal. Si la pendiente es casi cero, el salto es enorme. Desde un mal inicio puede irse lejos o dar vueltas sin acercarse.',
'Newton también sirve para varias ecuaciones a la vez. La derivada pasa a ser una matriz y cada paso resuelve un sistema lineal. Así trabajan muchos simuladores: por dentro son un Newton que llama a un resolutor lineal, miles de veces.']},
{t:'Sin derivada',p:[
'El método de la **secante** sustituye la derivada por la recta que une los dos últimos puntos. Es casi igual de rápido y solo necesita evaluar f una vez por paso.',
'En la práctica se usan métodos mixtos como el de **Brent**: intentan el paso rápido y, si se sale del intervalo o no mejora, hacen una bisección. Es lo que hay detrás de `brentq` en SciPy.']},
{t:'¿Cuándo paro?',p:[
'Hay dos medidas: que el cambio entre pasos sea pequeño y que f(x) sea casi cero. En una curva muy plana, f puede ser diminuta lejos de la raíz. En una muy inclinada, ocurre al revés. Comprueba las dos y pon siempre un máximo de pasos.']}
],
formal:[
{n:'Pasos de la bisección',f:'n ≥ log_{2}((b − a) / tolerancia)',d:'Se sabe antes de empezar.'},
{n:'Newton',f:'x_{n+1} = x_{n} − f(x_{n}) / f′(x_{n})',d:'Necesita que la derivada no sea cero.'},
{n:'Convergencia de Newton',f:'e_{n+1} ≈ C · e_{n}^{2}',d:'e_{n} es el error. Vale cerca de una raíz simple.'},
{n:'Secante',f:'x_{n+1} = x_{n} − f(x_{n}) (x_{n} − x_{n−1}) / (f(x_{n}) − f(x_{n−1}))',d:'Newton con la pendiente estimada.'}],
ejemplo:{t:'La raíz de 10 con Newton',p:['Buscamos x² − 10 = 0. La fórmula queda x ← (x + 10/x)/2. Empezamos en 3.'],
traza:{cab:['Paso','x','Error'],filas:[['0','3,000000000','0,16'],['1','3,166666667','0,0044'],['2','3,162280702','0,000003'],['3','3,162277660','0,000000000002']]},
fin:['El error pasa de tener dos ceros a cinco y luego a once. Con bisección desde el intervalo de 3 a 4 harían falta 39 pasos para llegar ahí, aunque cada uno sería más barato. Esta fórmula se conocía ya en Babilonia: es el promedio entre una estimación por defecto y otra por exceso.']},
codigo:[{t:'El interés de la compra a plazos',p:['Compara los dos métodos sobre la misma ecuación. La derivada de Newton se estima con una diferencia pequeña.'],
src:String.raw`precio, cuota, meses = 1000, 90, 12

def f(i):   # deuda que quedaria al final con interes mensual i
    deuda = precio
    for _ in range(meses):
        deuda = deuda * (1 + i) - cuota
    return deuda

def biseccion(a, b, tol):
    pasos = 0
    while b - a > tol:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
        pasos += 1
    return (a + b) / 2, pasos

def newton(x, tol):
    for paso in range(1, 51):
        h = 0.000001
        salto = f(x) * 2 * h / (f(x + h) - f(x - h))
        x -= salto
        if abs(salto) < tol:
            return x, paso
    return None, 50

for nombre, (i, n) in [("biseccion", biseccion(0, 1, 1e-10)), ("newton", newton(0.05, 1e-10))]:
    print(f"{nombre:10s} {100 * i:.4f} % al mes en {n} pasos")
i = biseccion(0, 1, 1e-10)[0]
print(f"Interes total: {cuota * meses - precio} euros. Tipo anual equivalente: {100 * ((1 + i) ** 12 - 1):.1f} %")`,
observa:['Pagas 80 € por 1.000 y parece un 8 %. El tipo anual es casi el doble, porque vas devolviendo el dinero durante el año. Prueba a empezar Newton en 3 y mira si llega.']}],
ejercicios:[
{p:'¿Cuántos pasos de bisección hacen falta para pasar de un intervalo de longitud 1 a uno de 0,001 o menos?',r:10,u:'pasos',pista:'2^{10} = 1.024.',sol:'log_{2} 1.000 = 9,97, así que 10.',py:'import math\nprint(math.ceil(math.log2(1/0.001)))'},
{p:'Haz un paso de Newton para x² − 7 = 0 desde x = 3. Usa cuatro decimales.',r:2.6667,tol:.0001,u:'',pista:'(3 + 7/3)/2.',sol:'5,3333/2 = 2,6667. La raíz es 2,6458.',py:'print(round((3+7/3)/2,4))'},
{p:'Newton tiene un error de 10^{−3} y C vale 1. ¿Cuántos pasos más bastan para bajar de 10^{−10}?',r:2,u:'pasos',pista:'10^{−6} y después 10^{−12}.',sol:'Dos pasos: el error se eleva al cuadrado cada vez.',py:'e=1e-3;n=0\nwhile e>=1e-10:\n    e=e*e;n+=1\nprint(n)'}],
reto:{t:'Bisección robusta',p:['Completa `raiz(f, a, b, tol)`. Si f(a) y f(b) tienen el mismo signo, devuelve `None`. Si alguno de los extremos ya es raíz, devuélvelo.','Si no, aplica la bisección hasta que el intervalo mida `tol` o menos y devuelve su punto medio.'],
plantilla:String.raw`def raiz(f, a, b, tol):
    # Comprueba los signos antes de empezar
    return 0.5`,
solucion:String.raw`def raiz(f, a, b, tol):
    fa, fb = f(a), f(b)
    if fa == 0:
        return a
    if fb == 0:
        return b
    if fa * fb > 0:
        return None
    while b - a > tol:
        m = (a + b) / 2
        fm = f(m)
        if fa * fm <= 0:
            b = m
        else:
            a, fa = m, fm
    return (a + b) / 2`,
casos:[['abs(raiz(lambda x: x * x - 2, 0, 2, 1e-9) - 2 ** 0.5) < 1e-8','True'],['raiz(lambda x: x * x + 1, -1, 1, 0.001)','None'],['raiz(lambda x: x - 3, 3, 5, 0.001)','3'],['abs(raiz(lambda x: 5 - x, 0, 8, 1e-9) - 5) < 1e-8','True']],
comentario:'Guardar f(a) evita evaluarla dos veces por paso. Si f es una simulación de diez minutos, se nota.'},
practica:['Dibuja la función antes de buscar. Verás cuántas raíces hay y un buen punto de partida en un vistazo.','Si puedes encerrar la raíz, usa un método con intervalo. Deja Newton para cuando tengas la derivada y una buena estimación.','Sustituye la solución en la ecuación original. Cuesta una línea y detecta casi todos los errores. Comprueba también que la raíz tiene sentido: un interés negativo o un tiempo de −3 segundos cumplen la ecuación y no el problema.','Aprovecha soluciones anteriores. Si resuelves la misma ecuación mil veces con datos parecidos, empieza cada una donde acabó la anterior. Newton terminará en uno o dos pasos.'],
errores:[
['Usar Newton sin límite de pasos','Puede no terminar nunca. Pon un máximo y avisa si se alcanza.'],
['Buscar el cambio de signo en una raíz doble','x² toca el cero sin cruzarlo, y la bisección no la ve.'],
['Aplicar bisección a una función con un salto','1/x cambia de signo en 0 y ahí no hay ninguna raíz.'],
['Pedir una tolerancia imposible','Por debajo de la precisión de la máquina el intervalo ya no puede encoger.']],
test:[
['¿Qué necesita la bisección?',['Una función continua con signos distintos en los extremos','Una función derivable y un punto cercano a la raíz','Dos puntos cualesquiera de una función'],0,'El cambio de signo garantiza la raíz.'],
['¿Cuándo falla Newton con facilidad?',['Si la pendiente es casi cero','Si la pendiente es muy grande','Si la raíz es negativa'],0,'El salto se divide entre la pendiente.'],
['Tienes 4 cifras correctas con Newton cerca de la raíz. ¿Y en el siguiente paso?',['Unas 8','Unas 5','Unas 40'],0,'El error se eleva al cuadrado.'],
['¿Qué hace el método de Brent?',['Mezcla pasos rápidos con la seguridad de la bisección','Aplica Newton con la derivada exacta en cada paso','Hace dos bisecciones a la vez'],0,'Por eso suele ser la opción por defecto.'],
['f(x) = 0,000001 en tu última x. ¿Es la raíz?',['No necesariamente, la curva puede ser muy plana','Sí, porque es menor que una millonésima','No, tiene que dar cero exacto'],0,'Mira también cuánto cambia x.']],
fuentes:[['Python Numerical Methods, Berkeley · Root Finding (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter19.00-Root-Finding.html'],['SciPy · Optimization, con búsqueda de raíces (inglés)','https://docs.scipy.org/doc/scipy/tutorial/optimize.html']]
})

ampliar('30.04',{
minutos:65,
clave:'Tienes unos pocos puntos y quieres una curva. Si son exactos, interpola y pasa por todos. Si tienen ruido, ajusta y pasa cerca. Un polinomio de grado alto casi nunca es buena idea: varios trozos sencillos bien unidos funcionan mejor.',
objetivos:['Decidir entre interpolar y ajustar.','Calcular una interpolación lineal.','Explicar por qué oscila un polinomio de grado alto.','Entender qué es un spline cúbico.'],
requiere:['04.09','02.04','30.02'],
abre:['30.05','20.06'],
desarrollo:[
{t:'Lo que pasó entre medias',p:[
'Un sensor mide la temperatura cada tres horas. ¿Qué había a las 10:30? Y otro caso: pesas un muelle con cinco cargas, con una báscula mala. ¿Cuánto se estira por kilo?',
'En el primero confías en los puntos y quieres rellenar huecos: **interpolar**. En el segundo sabes que cada medida tiene error y buscas la tendencia: **ajustar**. Pasar justo por medidas con ruido es copiar el ruido.']},
{t:'La recta entre dos puntos',p:[
'La **interpolación lineal** une cada par de puntos con un segmento. Es rápida, nunca se sale de los valores vecinos y suele bastar. Su defecto son las esquinas: la pendiente cambia de golpe en cada punto.']},
{t:'Un polinomio por todos los puntos',p:[
'Por n + 1 puntos distintos pasa un único polinomio de grado n o menor. Parece perfecto, y con pocos puntos lo es. Con muchos e igualmente separados puede oscilar salvajemente cerca de los bordes. Es el **fenómeno de Runge**.',
{figura:`<svg viewBox="0 0 560 235" role="img" aria-label="La función de Runge y dos polinomios de grado 10: con puntos iguales oscila mucho en los extremos y con puntos de Chebyshev casi no se separa"><path d="M20 180H540" stroke="#8fa8a0" stroke-width="1"/><g fill="none" stroke-width="2.5"><path d="M30 177L34 177L38 177L42 177L47 176L51 176L55 176L59 176L63 176L68 176L72 176L76 175L80 175L84 175L88 175L92 175L97 174L101 174L105 174L109 174L113 173L118 173L122 173L126 172L130 172L134 172L138 171L142 171L147 170L151 170L155 169L159 168L163 168L168 167L172 166L176 165L180 164L184 163L188 162L192 160L197 159L201 157L205 155L209 153L213 151L218 149L222 146L226 143L230 140L234 137L238 133L242 129L247 125L251 120L255 116L259 112L263 108L268 105L272 102L276 101L280 100L284 101L288 102L292 105L297 108L301 112L305 116L309 120L313 125L318 129L322 133L326 137L330 140L334 143L338 146L342 149L347 151L351 153L355 155L359 157L363 159L368 160L372 162L376 163L380 164L384 165L388 166L392 167L397 168L401 168L405 169L409 170L413 170L418 171L422 171L426 172L430 172L434 172L438 173L442 173L447 173L451 174L455 174L459 174L463 174L468 175L472 175L476 175L480 175L484 175L488 176L492 176L497 176L501 176L505 176L509 176L513 176L518 177L522 177L526 177L530 177" stroke="#10312b"/><path d="M30 177L34 94L38 47L42 26L47 24L51 35L55 54L59 76L63 100L68 122L72 143L76 161L80 175L84 186L88 194L92 199L97 200L101 200L105 198L109 195L113 191L118 186L122 181L126 176L130 172L134 168L138 165L142 163L147 161L151 160L155 160L159 160L163 160L168 161L172 162L176 163L180 164L184 165L188 165L192 165L197 164L201 163L205 161L209 159L213 156L218 153L222 149L226 145L230 140L234 135L238 130L242 126L247 121L251 117L255 113L259 109L263 106L268 103L272 101L276 100L280 100L284 100L288 101L292 103L297 106L301 109L305 113L309 117L313 121L318 126L322 130L326 135L330 140L334 145L338 149L342 153L347 156L351 159L355 161L359 163L363 164L368 165L372 165L376 165L380 164L384 163L388 162L392 161L397 160L401 160L405 160L409 160L413 161L418 163L422 165L426 168L430 172L434 176L438 181L442 186L447 191L451 195L455 198L459 200L463 200L468 199L472 194L476 186L480 175L484 161L488 143L492 122L497 100L501 76L505 54L509 35L513 24L518 26L522 47L526 94L530 177" stroke="#aa491d"/><path d="M30 180L34 175L38 173L42 173L47 174L51 176L55 177L59 178L63 179L68 180L72 180L76 179L80 178L84 177L88 176L92 174L97 173L101 171L105 170L109 169L113 168L118 168L122 168L126 168L130 168L134 169L138 169L142 170L147 171L151 171L155 172L159 173L163 173L168 173L172 173L176 172L180 171L184 170L188 168L192 166L197 163L201 160L205 157L209 154L213 150L218 146L222 141L226 137L230 133L234 128L238 124L242 120L247 116L251 113L255 110L259 107L263 104L268 102L272 101L276 100L280 100L284 100L288 101L292 102L297 104L301 107L305 110L309 113L313 116L318 120L322 124L326 128L330 133L334 137L338 141L342 146L347 150L351 154L355 157L359 160L363 163L368 166L372 168L376 170L380 171L384 172L388 173L392 173L397 173L401 173L405 172L409 171L413 171L418 170L422 169L426 169L430 168L434 168L438 168L442 168L447 168L451 169L455 170L459 171L463 173L468 174L472 176L476 177L480 178L484 179L488 180L492 180L497 179L501 178L505 177L509 176L513 174L518 173L522 173L526 175L530 180" stroke="#0e6e62"/></g><g font-size="14"><text x="80" y="32" fill="#aa491d">puntos iguales</text><text x="330" y="105" fill="#10312b">función</text><text x="330" y="125" fill="#0e6e62">puntos de Chebyshev</text><text x="24" y="225" fill="#49645f">−1</text><text x="530" y="225" fill="#49645f">1</text></g></svg>`,pie:'La función es suave. Con once puntos iguales, el polinomio de grado 10 llega casi a 2 cerca de los bordes, donde debería valer 0,04.'},
'Dos remedios: juntar más puntos hacia los extremos, los llamados puntos de Chebyshev, o no usar un solo polinomio.']},
{t:'Splines: trozos bien unidos',p:[
'Un **spline cúbico** usa un polinomio de grado 3 entre cada par de puntos. Los coeficientes se eligen para que en cada unión coincidan el valor, la pendiente y la curvatura. El resultado se ve liso y cada trozo depende sobre todo de sus vecinos.',
'Es lo que usan los programas de dibujo, las tipografías y las animaciones. Hay variantes que además no crean subidas falsas cuando los datos solo suben, útiles para cantidades acumuladas.']},
{t:'Ajustar por mínimos cuadrados',p:[
'Eliges una forma con pocos parámetros y buscas los que dejan menor la suma de errores al cuadrado. En [[04.09]] lo hiciste con una recta. Con x² o con ondas es igual: mientras los parámetros aparezcan sumando, se resuelve un sistema lineal.',
'Añadir parámetros siempre baja el error en tus puntos y a menudo empeora las predicciones. Guarda algunos datos para comprobarlo.',
'Si algún parámetro va dentro de un exponente, como el k del café en [[30.01]], el problema deja de ser lineal. Entonces se busca por pasos, como en [[30.03]], y conviene empezar cerca.']}
],
formal:[
{n:'Interpolación lineal',f:'y = y_{0} + (y_{1} − y_{0}) · (x − x_{0})/(x_{1} − x_{0})',d:'x está entre x_{0} y x_{1}.'},
{n:'Error de la lineal',f:'|e| ≤ h² · máx|f″| / 8',d:'h es la separación. Con la mitad de h, el error baja a la cuarta parte.'},
{n:'Lagrange',f:'P(x) = Σ_{i} y_{i} · Π_{j ≠ i} (x − x_{j})/(x_{i} − x_{j})',d:'Cada término vale y_{i} en su punto y cero en los demás.'},
{n:'Mínimos cuadrados',f:'mín Σ_{i} (y_{i} − p(x_{i}))^{2}',d:'Con menos parámetros que puntos.'}],
ejemplo:{t:'La temperatura de las 10:30',p:['El sensor dio 14 grados a las 9, 20 a las 12 y 22 a las 15. Compara dos respuestas para varias horas.'],
traza:{cab:['Hora','Lineal','Parábola por los tres','Diferencia'],filas:[['10:30','17,0','17,5','0,5'],['13:30','21,0','21,5','0,5'],['15','22,0','22,0','0,0'],['21','sin dato','14,0','extrapola']]},
fin:['Dentro del rango las dos se parecen y cualquiera vale. A las 21 la parábola predice que bajará a 14 grados. Acierta que por la noche refresca, pero por casualidad: solo sabe continuar su curva, y a las 3 de la madrugada diría 10 bajo cero.']},
codigo:[{t:'El fenómeno de Runge en números',p:['Mide el peor error de un polinomio por n + 1 puntos de la función 1/(1 + 25x²), con dos repartos de puntos, y lo compara con unir puntos con rectas.'],
src:String.raw`import math

def f(x):
    return 1 / (1 + 25 * x * x)

def lagrange(xs, ys, x):
    total = 0
    for i in range(len(xs)):
        termino = ys[i]
        for j in range(len(xs)):
            if j != i:
                termino *= (x - xs[j]) / (xs[i] - xs[j])
        total += termino
    return total

def lineal(xs, ys, x):
    for i in range(len(xs) - 1):
        if x <= xs[i + 1]:
            t = (x - xs[i]) / (xs[i + 1] - xs[i])
            return ys[i] + t * (ys[i + 1] - ys[i])
    return ys[-1]

prueba = [-1 + i / 50 for i in range(101)]
def peor(metodo, xs):
    ys = [f(x) for x in xs]
    return max(abs(metodo(xs, ys, x) - f(x)) for x in prueba)

print("grado  iguales  Chebyshev  rectas")
for n in [4, 8, 12, 16]:
    iguales = [-1 + 2 * i / n for i in range(n + 1)]
    cheb = [-math.cos((2 * i + 1) * math.pi / (2 * n + 2)) for i in range(n + 1)]
    print(f"{n:5d} {peor(lagrange, iguales):8.3f} {peor(lagrange, cheb):10.3f} {peor(lineal, iguales):7.3f}")`,
observa:['Con puntos iguales, añadir más empeora el resultado. Con los de Chebyshev mejora siempre. Las humildes rectas ganan al polinomio de grado 16 por mucho: más complicado no es más preciso.']}],
ejercicios:[
{p:'A las 9 hay 14 grados y a las 12 hay 20. ¿Qué da la interpolación lineal a las 10?',r:16,u:'°C',pista:'Un tercio del camino.',sol:'14 + 6 × 1/3 = 16.',py:'print(14+(20-14)*(10-9)/(12-9))'},
{p:'La interpolación lineal tiene un error máximo de 0,08 con puntos cada 2 horas. ¿Cuál esperas con puntos cada media hora?',r:.005,tol:.0001,u:'',pista:'h se divide entre 4 y el error entre 16.',sol:'0,08/16 = 0,005.',py:'print(0.08/16)'},
{p:'¿Cuántas condiciones hacen falta para fijar los coeficientes de un spline cúbico con 6 puntos?',r:20,u:'condiciones',pista:'5 trozos con 4 coeficientes.',sol:'5 × 4 = 20. Los valores dan 10, las uniones 8 y las otras 2 se eligen en los extremos.',py:'print((6-1)*4)'}],
reto:{t:'Rellenar huecos de un sensor',p:['Completa `rellenar(serie)`. Recibe una lista con números y `None` donde falló la medida, a intervalos iguales. Devuelve otra con los huecos interiores interpolados linealmente.','Los huecos del principio y del final se quedan en `None`: rellenarlos sería extrapolar.'],
plantilla:String.raw`def rellenar(serie):
    # Busca pares de medidas consecutivas
    return []`,
solucion:String.raw`def rellenar(serie):
    r = list(serie)
    buenos = [i for i, v in enumerate(serie) if v is not None]
    for a, b in zip(buenos, buenos[1:]):
        for i in range(a + 1, b):
            r[i] = serie[a] + (serie[b] - serie[a]) * (i - a) / (b - a)
    return r`,
casos:[['rellenar([10, None, 20])','[10, 15.0, 20]'],['rellenar([None, 4, None, None, 10, None])','[None, 4, 6.0, 8.0, 10, None]'],['rellenar([1, 2, 3])','[1, 2, 3]'],['rellenar([None, None])','[None, None]'],['rellenar([])','[]']],
comentario:'Marca siempre qué datos son medidos y cuáles rellenados. Quien analice después tiene que poder distinguirlos, porque los rellenados no aportan información nueva.'},
practica:['Empieza por la recta entre puntos. Pasa a un spline solo si necesitas una curva lisa o su derivada. Cambiar de método en SciPy es cambiar una línea, así que compara los dos.','Dibuja la curva junto con los puntos, y mírala también entre ellos. Las oscilaciones no se ven si solo pintas los datos, y son justo lo que buscas.','No rellenes huecos largos. Un sensor caído dos días no es un hueco, es información que no tienes. Fija un máximo, por ejemplo tres medidas seguidas, y deja el resto vacío.'],
errores:[
['Extrapolar como si interpolaras','Fuera de los datos, los polinomios se disparan.'],
['Subir el grado hasta que pase por todo','Con ruido, el ajuste perfecto es una señal de alarma.'],
['Usar un spline con saltos reales','En un escalón de verdad creará ondas a los lados. Pártelo en dos.'],
['Resolver los coeficientes con potencias altas de x','Es un problema mal condicionado. Centra y escala los datos, o usa la biblioteca.']],
test:[
['Las medidas tienen bastante ruido. ¿Qué haces?',['Ajustar una curva sencilla','Interpolar con un polinomio','Usar más decimales'],0,'Pasar por todos los puntos copia el ruido.'],
['¿Cuántos polinomios de grado 3 o menor pasan por 4 puntos con x distintas?',['Uno','Cuatro','Infinitos'],0,'Cuatro condiciones fijan cuatro coeficientes.'],
['¿Dónde oscila más el polinomio en el fenómeno de Runge?',['Cerca de los extremos','En el centro del intervalo','En los puntos dados'],0,'Por eso ayuda poner más puntos allí.'],
['¿Qué coincide en las uniones de un spline cúbico?',['Valor, pendiente y curvatura','Valor y tercera derivada','Solo el valor y la pendiente'],0,'Así no se notan las uniones.'],
['Reduces a la mitad la separación entre puntos. ¿Qué ocurre con el error lineal?',['Baja a la cuarta parte, más o menos','Baja a la mitad, más o menos','Baja a la octava parte'],0,'Depende de h al cuadrado.']],
fuentes:[['SciPy · 1-D interpolation (inglés)','https://docs.scipy.org/doc/scipy/tutorial/interpolate/1D.html'],['Python Numerical Methods, Berkeley · Interpolation (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter17.00-Interpolation.html'],['Python Numerical Methods, Berkeley · Least Squares Regression (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter16.00-Least-Squares-Regression.html']]
})

ampliar('30.05',{
minutos:60,
clave:'Integrar con el ordenador es sumar áreas de piezas sencillas. La clave es el orden del método: cuánto baja el error al partir el paso por dos. Saberlo permite estimar el error sin conocer la respuesta y gastar cálculo solo donde hace falta.',
objetivos:['Aplicar las reglas del trapecio y de Simpson.','Medir el orden de un método.','Estimar el error sin saber la solución.','Saber cuándo usar un método adaptativo o Monte Carlo.'],
requiere:['02.08','30.02','30.04'],
abre:['30.06','30.08'],
desarrollo:[
{t:'¿Cuánta agua ha pasado?',p:[
'Un caudalímetro da litros por minuto cada diez minutos. Quieres los litros totales de la mañana. Es una integral, y no tienes fórmula: solo una lista de números. Lo mismo ocurre con la distancia a partir de la velocidad o la energía a partir de la potencia. Aunque la tuvieras, muchas funciones no tienen primitiva que se pueda escribir, como la campana de Gauss.',
'La idea es la de [[02.08]]: cortar en tiras y sumar. Lo interesante es elegir bien la forma de cada tira.']},
{t:'Del rectángulo a la parábola',p:[
{lista:['**Rectángulos:** cada tira tiene altura fija. Sencillo y poco preciso si mides en el borde.','**Trapecios:** une los puntos con rectas. Es integrar la interpolación lineal de [[30.04]].','**Simpson:** usa una parábola por cada tres puntos. Necesita un número par de tiras.']},
'Los extremos cuentan la mitad en la regla del trapecio porque pertenecen a una sola tira. En Simpson los pesos son 1, 4, 2, 4, 2, 4, 1.']},
{t:'El orden lo es todo',p:[
'Si partes el paso por dos, el error del trapecio se divide más o menos entre 4 y el de Simpson entre 16. Se dice que son de orden 2 y 4. Con diez veces más puntos, uno gana dos cifras y el otro cuatro.',
'Esto se cumple si la función es suave. Con un pico o un salto, Simpson pierde su ventaja.',
'También hay un límite por abajo. Con millones de tiras se acumulan los redondeos de tantas sumas y el error vuelve a subir. Con Simpson suele bastar con unos cientos, así que rara vez se llega ahí.']},
{t:'Saber el error sin saber la respuesta',p:[
'Calcula con un paso y con la mitad. Si el método es de orden p, la diferencia entre los dos te dice cuánto error queda. Y aún mejor: puedes restarlo y obtener un valor más preciso gratis. Es la **extrapolación de Richardson**. Aplicada al trapecio da exactamente Simpson.',
'El truco vale para casi cualquier método con un paso h, también para las ecuaciones diferenciales. Si alguna vez publicas un resultado numérico, esta comparación entre pasos es la prueba que te pedirán.']},
{t:'Repartir el esfuerzo',p:[
'Un método **adaptativo** hace esa comprobación por tramos y solo divide donde el error es alto. En una función tranquila con un pico, casi todos los puntos acaban en el pico. Es lo que hace `quad` en SciPy.',
'Con muchas dimensiones las rejillas no sirven: 10 puntos por eje en 8 dimensiones son cien millones. Ahí gana Monte Carlo, de [[04.10]], cuyo error baja como 1/√n sin importar la dimensión.']}
],
formal:[
{n:'Trapecio',f:'h · (f_{0}/2 + f_{1} + … + f_{n−1} + f_{n}/2)',d:'h = (b − a)/n. Orden 2.'},
{n:'Simpson',f:'h/3 · (f_{0} + 4f_{1} + 2f_{2} + 4f_{3} + … + f_{n})',d:'n tiene que ser par. Orden 4.'},
{n:'Orden observado',f:'p ≈ log_{2}(e(h) / e(h/2))',d:'Si no sale el que esperas, sospecha de la función o del código.'},
{n:'Richardson',f:'I ≈ I_{h/2} + (I_{h/2} − I_{h}) / (2^p − 1)',d:'La fracción estima el error que queda en I_{h/2}.'}],
ejemplo:{t:'El área de un arco de seno',p:['La integral de sen x entre 0 y π vale exactamente 2. Comparamos los dos métodos con 2, 4 y 8 tiras.'],
traza:{cab:['Tiras','Trapecio','Error','Simpson','Error'],filas:[['2','1,5708','0,4292','2,0944','0,0944'],['4','1,8961','0,1039','2,0046','0,0046'],['8','1,9742','0,0258','2,0003','0,0003']]},
fin:['El error del trapecio se divide entre 4 cada vez y el de Simpson entre 17 y 20. Con los trapecios de 4 y 8 tiras, Richardson da 1,9742 + 0,0781/3 = 2,0003: el valor de Simpson, sin evaluar nada nuevo.']},
codigo:[{t:'Medir el orden y ver cuándo se rompe',p:['La misma prueba con una función suave y con otra que tiene un pico en 0,3.'],
src:String.raw`import math

def trapecio(f, a, b, n):
    h = (b - a) / n
    return h * (f(a) / 2 + f(b) / 2 + sum(f(a + i * h) for i in range(1, n)))

def simpson(f, a, b, n):
    h = (b - a) / n
    impares = sum(f(a + i * h) for i in range(1, n, 2))
    pares = sum(f(a + i * h) for i in range(2, n, 2))
    return h / 3 * (f(a) + 4 * impares + 2 * pares + f(b))

def pico(x):
    return abs(x - 0.3)

pruebas = [("e^x en [0, 1]", math.exp, math.e - 1), ("|x - 0,3| en [0, 1]", pico, 0.29)]
for nombre, f, exacta in pruebas:
    print(nombre)
    for metodo, titulo in [(trapecio, "trapecio"), (simpson, "simpson")]:
        e = [abs(metodo(f, 0, 1, n) - exacta) for n in (8, 16, 32)]
        ordenes = [math.log(e[i] / e[i + 1], 2) for i in range(2)]
        print(f"  {titulo:9s} error con 32: {e[2]:.8f}   orden {ordenes[0]:.1f} y {ordenes[1]:.1f}")`,
observa:['Con la función suave salen los órdenes 2 y 4 previstos. Con el pico dejan de cumplirse y Simpson ya no destaca. La solución es sencilla si conoces el pico: integra de 0 a 0,3 y de 0,3 a 1 por separado.']}],
ejercicios:[
{p:'Un caudal vale 4, 6 y 10 litros por minuto en los minutos 0, 10 y 20. ¿Cuántos litros da la regla del trapecio?',r:130,u:'litros',pista:'10 × (4/2 + 6 + 10/2).',sol:'10 × 13 = 130 litros.',py:'print(10*(4/2+6+10/2))'},
{p:'¿Y con Simpson? Usa dos decimales.',r:126.67,tol:.01,u:'litros',pista:'10/3 × (4 + 4·6 + 10).',sol:'10/3 × 38 = 126,67.',py:'print(round(10/3*(4+4*6+10),2))'},
{p:'Un método de orden 4 tiene un error de 0,008. ¿Cuál esperas al dividir el paso entre 2?',r:.0005,tol:.00001,u:'',pista:'Divide entre 2^{4}.',sol:'0,008/16 = 0,0005.',py:'print(0.008/16)'}],
reto:{t:'Integrar datos de un sensor',p:['Completa `total(tiempos, valores)`. Los tiempos no están igualmente separados. Usa trapecios: cada tramo aporta la media de sus dos valores por su duración.','Con menos de dos medidas devuelve 0.'],
plantilla:String.raw`def total(tiempos, valores):
    # Suma tramo a tramo
    return None`,
solucion:String.raw`def total(tiempos, valores):
    suma = 0
    for i in range(len(tiempos) - 1):
        suma += (valores[i] + valores[i + 1]) / 2 * (tiempos[i + 1] - tiempos[i])
    return suma`,
casos:[['total([0, 10, 20], [4, 6, 10]) == 130','True'],['total([0, 5, 20], [2, 2, 4]) == 55','True'],['total([3], [9])','0'],['total([], [])','0'],['total([0, 2], [0, 5]) == 5','True']],
comentario:'Con separaciones distintas Simpson necesita otros pesos. Los trapecios funcionan siempre y para datos con ruido suelen ser suficientes.'},
practica:['Comprueba el método con una integral conocida antes de usarlo con la tuya. Mide el orden: si no sale, hay un error.','Corta el intervalo en los picos, saltos y puntos raros. Un minuto de papel ahorra millones de evaluaciones.','Para una función, usa `quad`, que además devuelve una estimación del error. Para datos medidos, usa `trapezoid` o `simpson` de SciPy, que aceptan tiempos desiguales.','Con intervalos infinitos, corta donde la función ya sea despreciable o cambia de variable. Y comprueba que mover el corte no altera las cifras que te importan.'],
errores:[
['Usar Simpson con un número impar de tiras','La última se queda sin pareja. Cambia n o trata ese tramo aparte.'],
['Fiarse de un único cálculo','Repite con la mitad de paso y mira cuánto cambia.'],
['Buscar precisión donde los datos no la tienen','Si el sensor falla un 5 %, da igual el método.'],
['Pasar por alto un pico estrecho','Si ningún punto cae dentro, el método no sabe que existe.']],
test:[
['¿Por qué los extremos valen la mitad en el trapecio?',['Solo pertenecen a una tira','En ellos la función es menor','Tienen el doble de error'],0,'Los puntos interiores se comparten entre dos.'],
['Partes el paso por dos y el error baja a la cuarta parte. ¿Qué orden tiene?',['2','4','1/4'],0,'2² = 4.'],
['¿Qué hace un método adaptativo?',['Divide más donde el error es mayor','Divide por igual todo el intervalo de una vez','Sube el grado del polinomio'],0,'Reparte el esfuerzo.'],
['¿Qué conviene en 10 dimensiones?',['Monte Carlo','Una rejilla de Simpson','Un solo trapecio'],0,'El tamaño de una rejilla crece de forma exponencial.'],
['¿Para qué sirve Richardson?',['Para estimar el error y mejorar el resultado','Para calcular la integral con un solo paso','Para elegir los puntos al azar'],0,'Combina dos cálculos con pasos distintos.']],
fuentes:[['Python Numerical Methods, Berkeley · Numerical Integration (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter21.00-Numerical-Integration.html'],['Driscoll y Braun · Fundamentals of Numerical Computation, capítulo 5 (inglés)','https://fncbook.com/']]
})

ampliar('30.06',{
minutos:70,
clave:'Una ecuación diferencial dice cómo cambia algo en cada instante. El ordenador la resuelve a pasos: mira la pendiente, avanza un poco y repite. Mirar varias veces dentro de cada paso da mucha más precisión, y algunos problemas exigen métodos especiales para no explotar.',
objetivos:['Aplicar el método de Euler.','Explicar por qué Runge-Kutta es más preciso.','Reconocer un paso inestable y un problema rígido.','Elegir un resolutor y su tolerancia.'],
requiere:['02.07','30.01','30.05'],
abre:['30.08','30.09'],
desarrollo:[
{t:'Solo sabes la pendiente',p:[
'Conoces la velocidad de un satélite en cada posición, pero no dónde estará mañana. Conoces a qué ritmo se contagia una población, pero no cuántos enfermos habrá en un mes. Una **ecuación diferencial ordinaria** da la velocidad de cambio. Con un valor inicial se puede reconstruir todo el camino.',
'Muy pocas tienen una fórmula como solución. El resto se calcula.']},
{t:'Euler: un paso y otro',p:[
'La idea más directa: calcula la pendiente donde estás, avanza en línea recta un tiempo h y repite. Es como andar con los ojos cerrados y abrirlos cada h segundos.',
'Al final el error es proporcional a h. Para ganar una cifra hacen falta diez veces más pasos. Sirve para entender y para un prototipo.',
'El motivo es que cada paso se sale un poco de la curva verdadera y sigue desde el sitio equivocado. Esos errores pequeños se acumulan, y la solución que calculas acaba siendo la de otro punto de partida.']},
{t:'Runge-Kutta: mirar antes de pisar',p:[
'El método clásico, **RK4**, calcula cuatro pendientes por paso: una al principio, dos en el centro y una al final. Avanza con su media ponderada. Cuesta cuatro veces más por paso y su error baja como h^{4}: la mitad de paso, dieciséis veces menos error.',
'Los programas reales usan parejas de métodos que además estiman el error y **ajustan el paso solos**: largo en las rectas y corto en las curvas. Tú pides una tolerancia y no un paso.']},
{t:'Cuando el paso explota',p:[
'En y′ = −50y la solución cae a cero enseguida. Con Euler cada paso multiplica por 1 − 50h. Si h = 0,05, el factor es −1,5: el resultado cambia de signo y crece sin parar, aunque la solución real sea casi cero.',
'Un problema es **rígido** si tiene partes muy rápidas que obligan a pasos diminutos incluso cuando ya no se nota su efecto. Pasa en reacciones químicas y en circuitos. Los métodos **implícitos** resuelven una ecuación en cada paso y toleran pasos largos.']},
{t:'Varias variables y energía',p:[
'Una ecuación con aceleración se convierte en dos de primer orden: una para la posición y otra para la velocidad. Los métodos funcionan igual con listas de valores.',
'En simulaciones largas de planetas o moléculas importa además que la energía no se escape. Hay métodos, llamados **simplécticos**, que la mantienen acotada durante millones de pasos aunque sean de orden bajo.']}
],
formal:[
{n:'Problema de valor inicial',f:'y′ = f(t, y),  y(t_{0}) = y_{0}',d:'y puede ser un número o una lista.'},
{n:'Euler',f:'y_{n+1} = y_{n} + h · f(t_{n}, y_{n})',d:'Orden 1.'},
{n:'RK4',f:'y_{n+1} = y_{n} + h(k_{1} + 2k_{2} + 2k_{3} + k_{4})/6',d:'k_{1} al inicio, k_{2} y k_{3} en el centro, k_{4} al final. Orden 4.'},
{n:'Estabilidad de Euler',f:'|1 − λh| ≤ 1, es decir, h ≤ 2/λ',d:'Para y′ = −λy con λ positivo.'},
{n:'Euler implícito',f:'y_{n+1} = y_{n} / (1 + λh)',d:'Para el mismo problema. No explota con ningún h positivo.'}],
ejemplo:{t:'Descarga de una batería ideal',p:['La carga cumple y′ = −y con y(0) = 1. La solución exacta es e^{−t}. Usamos un paso de 0,5.'],
traza:{cab:['t','Euler','RK4','Exacta'],filas:[['0,5','0,5000','0,6068','0,6065'],['1,0','0,2500','0,3682','0,3679'],['1,5','0,1250','0,2234','0,2231'],['2,0','0,0625','0,1355','0,1353']]},
fin:['Euler se queda en menos de la mitad del valor real. RK4 acierta tres cifras con el mismo paso. Ha evaluado la pendiente 16 veces y Euler solo 4. Con 16 pasos de Euler se obtendría 0,118, todavía muy lejos: gastar mejor gana a gastar más.']},
codigo:[{t:'Un muelle durante veinte vueltas',p:['Un muelle sin rozamiento debe conservar su energía, que empieza en 0,5. Tres métodos con el mismo paso.'],
src:String.raw`import math

def euler(x, v, h):
    return x + h * v, v - h * x

def simplectico(x, v, h):
    v = v - h * x          # primero la velocidad
    return x + h * v, v    # y luego la posicion, con la nueva

def rk4(x, v, h):
    def f(x, v):
        return v, -x
    a = f(x, v)
    b = f(x + h / 2 * a[0], v + h / 2 * a[1])
    c = f(x + h / 2 * b[0], v + h / 2 * b[1])
    d = f(x + h * c[0], v + h * c[1])
    return (x + h * (a[0] + 2 * b[0] + 2 * c[0] + d[0]) / 6,
            v + h * (a[1] + 2 * b[1] + 2 * c[1] + d[1]) / 6)

h = 0.1
pasos = int(20 * 2 * math.pi / h)
for nombre, metodo in [("euler", euler), ("simplectico", simplectico), ("rk4", rk4)]:
    x, v, menor, mayor = 1.0, 0.0, 0.5, 0.5
    for _ in range(pasos):
        x, v = metodo(x, v, h)
        e = (x * x + v * v) / 2
        menor, mayor = min(menor, e), max(mayor, e)
    print(f"{nombre:12s} energia final {e:12.4f}   entre {menor:.4f} y {mayor:.4f}")`,
observa:['Euler se inventa energía hasta el absurdo. El simpléctico cuesta lo mismo, solo cambia el orden de dos líneas, y oscila sin escaparse. RK4 es muy preciso. Pierde energía siempre en la misma dirección, tan poca que aquí no se ve. En una simulación de millones de vueltas acaba contando.']}],
ejercicios:[
{p:'Con y′ = 2y, y(0) = 3 y h = 0,1, ¿cuánto vale y tras un paso de Euler?',r:3.6,tol:.001,u:'',pista:'3 + 0,1 · 6.',sol:'3 + 0,6 = 3,6. El valor exacto es 3,664.',py:'print(3+0.1*2*3)'},
{p:'¿Cuál es el mayor paso con el que Euler no explota en y′ = −50y?',r:.04,tol:.0001,u:'',pista:'h ≤ 2/λ.',sol:'2/50 = 0,04. Para que además no cambie de signo hace falta h ≤ 0,02.',py:'print(2/50)'},
{p:'RK4 tiene un error de 0,0032 con h = 0,2. ¿Cuál esperas con h = 0,1?',r:.0002,tol:.00001,u:'',pista:'Divide entre 16.',sol:'0,0032/16 = 0,0002.',py:'print(0.0032/16)'}],
reto:{t:'Un paso de Euler para cualquier sistema',p:['Completa `euler(f, t, y, h, pasos)`. `y` es una lista y `f(t, y)` devuelve la lista de pendientes. Devuelve la lista final tras los pasos indicados, sin modificar la original.'],
plantilla:String.raw`def euler(f, t, y, h, pasos):
    # Actualiza todas las variables a la vez
    return None`,
solucion:String.raw`def euler(f, t, y, h, pasos):
    y = list(y)
    for _ in range(pasos):
        k = f(t, y)
        y = [a + h * b for a, b in zip(y, k)]
        t += h
    return y`,
casos:[['euler(lambda t, y: [-y[0]], 0, [1], 0.5, 2)','[0.25]'],['euler(lambda t, y: [y[1], -y[0]], 0, [1, 0], 0.5, 2)','[0.75, -1.0]'],['euler(lambda t, y: [2 * t], 0, [0], 0.5, 2)','[0.5]'],['euler(lambda t, y: [0], 0, [7], 1, 0)','[7]']],
comentario:'El error típico es actualizar la primera variable y usarla ya nueva para calcular la segunda. En el muelle eso da el método simpléctico, que es bueno, pero es otro método.'},
practica:['En SciPy usa `solve_ivp`. Empieza con el método por defecto, `RK45`, y si tarda muchísimo o falla prueba uno para problemas rígidos, como `Radau` o `BDF`.','Revisa las tolerancias. La relativa por defecto es 0,001, unas tres cifras. Para una órbita o un cálculo delicado, pide más.','Vigila una cantidad que deba conservarse: energía, masa, número de personas. Es la alarma más barata que existe.'],
errores:[
['Usar Euler en producción','Solo como referencia o para entender. RK4 son diez líneas más.'],
['Creer que un resultado suave es correcto','Un método puede dar curvas preciosas y falsas. Repite con la mitad de paso.'],
['Mezclar unidades de tiempo','Una tasa por día con pasos en horas arruina todo.'],
['Pedir predicciones largas a un sistema caótico','El error inicial crece de forma exponencial. Da rangos y no un único camino.']],
test:[
['¿Qué necesita un problema de valor inicial?',['La regla de cambio y un punto de partida','La regla de cambio y el valor final','El valor en los dos extremos'],0,'Con la pendiente y el inicio se avanza.'],
['¿Por qué RK4 es más preciso que Euler?',['Combina varias pendientes en cada paso','Usa la pendiente del final del paso','Divide el paso entre cuatro'],0,'Tiene en cuenta cómo cambia la pendiente.'],
['Euler da valores enormes que cambian de signo. ¿Qué pasa?',['El paso es demasiado grande para ser estable','El paso es pequeño y se acumula el redondeo','La solución exacta oscila de esa forma'],0,'Reduce h o usa un método implícito.'],
['¿Qué caracteriza a un problema rígido?',['Partes muy rápidas junto a otras lentas','Muchas variables que dependen entre sí','Una solución que crece sin parar'],0,'Un método explícito gasta pasos diminutos sin necesidad.'],
['Vas a simular un planeta un millón de vueltas. ¿Qué te interesa?',['Un método que no pierda energía poco a poco','Un método de orden alto, pierda o no energía','Euler con un paso muy pequeño'],0,'Los simplécticos la mantienen acotada.']],
fuentes:[['SciPy · solve_ivp (inglés)','https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html'],['Python Numerical Methods, Berkeley · ODE Initial-Value Problems (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter22.00-ODE-Initial-Value-Problems.html']]
})

ampliar('30.07',{
minutos:70,
clave:'Los grandes sistemas de ecuaciones están casi vacíos: cada incógnita solo depende de unas pocas. Guardar únicamente lo que no es cero ahorra casi toda la memoria, y los métodos iterativos se acercan a la solución sin rellenar los huecos.',
objetivos:['Guardar una matriz en formato CSR.','Aplicar Jacobi y Gauss-Seidel.','Decidir entre método directo e iterativo.','Usar el residuo para saber cuándo parar.'],
requiere:['02.03','02.04','30.02'],
abre:['30.08','30.10'],
desarrollo:[
{t:'Un billón de ceros',p:[
'Calculas la temperatura en un millón de puntos de una placa. Cada punto depende de sus cuatro vecinos. La matriz del sistema tiene un millón de filas y otro de columnas: un billón de números, 8 terabytes. De ellos, solo unos cinco millones no son cero.',
'Una matriz así se llama **dispersa**. Aparecen por todas partes: redes sociales, mapas, circuitos, recomendaciones, buscadores.',
'Guardarla entera sería absurdo aunque cupiera: casi todo el tiempo se iría en multiplicar por cero.']},
{t:'Guardar solo lo que hay',p:[
'El formato **CSR**, por filas comprimidas, usa tres listas: los valores que no son cero, la columna de cada uno y dónde empieza cada fila. La placa baja de 8 terabytes a unos 64 megabytes.',
'Multiplicar por un vector también se abarata: solo recorres lo que existe. Cinco millones de operaciones en lugar de un billón.']},
{t:'El problema de eliminar',p:[
'La eliminación de [[02.04]] combina filas, y al hacerlo aparecen números donde había ceros. Es el **relleno**. Reordenar las incógnitas ayuda mucho y los métodos directos dispersos son excelentes para tamaños medianos. Con mallas de tres dimensiones muy grandes, la memoria se acaba.']},
{t:'Acercarse poco a poco',p:[
'Un **método iterativo** empieza con cualquier valor y lo mejora. En **Jacobi**, cada incógnita se despeja de su ecuación usando los valores antiguos de las demás. En **Gauss-Seidel** se usan los nuevos en cuanto están listos, y suele hacer falta la mitad de vueltas.',
'Convergen seguro si en cada fila el número de la diagonal supera a la suma de los demás, sin signo. Son sencillos y lentos: en una malla fina, la información avanza un punto por vuelta. Hoy se usan sobre todo como ayudantes de métodos mejores.']},
{t:'Buscar mejor la dirección',p:[
'El **gradiente conjugado** sirve para matrices simétricas y definidas positivas, muy comunes en física. Ve el sistema como un valle y elige en cada paso una dirección que no estropea lo ya conseguido. Solo necesita multiplicar la matriz por vectores.',
'Con un **precondicionador**, que es una versión aproximada y fácil del problema, baja de miles de vueltas a decenas. Elegirlo bien suele importar más que el resto del programa.']}
],
formal:[
{n:'Memoria densa y CSR',f:'8n² frente a 12 · nnz + 4(n + 1) bytes',d:'nnz son los elementos no nulos. Valores de 8 bytes e índices de 4.'},
{n:'Jacobi',f:'x_{i}^{nuevo} = (b_{i} − Σ_{j ≠ i} a_{ij} x_{j}) / a_{ii}',d:'Cada incógnita se puede calcular en paralelo.'},
{n:'Diagonal dominante',f:'|a_{ii}| > Σ_{j ≠ i} |a_{ij}|',d:'Condición suficiente para converger, no necesaria.'},
{n:'Residuo relativo',f:'‖b − Ax‖ / ‖b‖',d:'Se calcula sin conocer la solución. Con mal condicionamiento puede ser pequeño y el error grande.'},
{n:'Vueltas del gradiente conjugado',f:'proporcionales a √κ',d:'Jacobi, en cambio, las necesita proporcionales a κ.'}],
ejemplo:{t:'Tres incógnitas con Jacobi',p:['El sistema es 4x − y = 2, −x + 4y − z = 4, −y + 4z = 10. La solución es (1, 2, 3). Empezamos en ceros.'],
traza:{cab:['Vuelta','x','y','z','Mayor error'],filas:[['1','0,500','1,000','2,500','1,000'],['2','0,750','1,750','2,750','0,250'],['3','0,938','1,875','2,938','0,125'],['4','0,969','1,969','2,969','0,031'],['5','0,992','1,984','2,992','0,016']]},
fin:['La diagonal domina, así que el error baja siempre. Gauss-Seidel llega a (0,997; 1,998; 3,000) en la cuarta vuelta. Con tres incógnitas es más rápido eliminar a mano. Con tres millones y casi todo ceros, ya no: la eliminación llenaría la memoria y las vueltas de Gauss-Seidel seguirían costando lo mismo por incógnita.']},
codigo:[{t:'Comparar vueltas en una barra',p:['El sistema de una barra con 24 puntos: 2 en la diagonal y −1 a los lados. Nunca se guarda la matriz, solo se sabe multiplicar por ella.'],
src:String.raw`import math
n = 24
b = [1.0] * n

def por_a(x):
    return [2 * x[i] - (x[i - 1] if i > 0 else 0) - (x[i + 1] if i < n - 1 else 0)
            for i in range(n)]

def norma(v):
    return math.sqrt(sum(c * c for c in v))

def clasico(usar_nuevos, tol):
    x, vueltas = [0.0] * n, 0
    while norma([p - q for p, q in zip(b, por_a(x))]) > tol * norma(b):
        origen = x if usar_nuevos else x[:]
        for i in range(n):
            izq = origen[i - 1] if i > 0 else 0
            der = origen[i + 1] if i < n - 1 else 0
            x[i] = (b[i] + izq + der) / 2
        vueltas += 1
    return vueltas

def conjugado(tol):
    x, r = [0.0] * n, b[:]
    d, vueltas = r[:], 0
    rr = sum(c * c for c in r)
    while math.sqrt(rr) > tol * norma(b):
        ad = por_a(d)
        a = rr / sum(p * q for p, q in zip(d, ad))
        x = [p + a * q for p, q in zip(x, d)]
        r = [p - a * q for p, q in zip(r, ad)]
        nuevo = sum(c * c for c in r)
        d = [p + nuevo / rr * q for p, q in zip(r, d)]
        rr, vueltas = nuevo, vueltas + 1
    return vueltas

print("Jacobi:             ", clasico(False, 0.001), "vueltas")
print("Gauss-Seidel:       ", clasico(True, 0.001), "vueltas")
print("Gradiente conjugado:", conjugado(0.001), "vueltas")`,
observa:['La diferencia entre Jacobi y Gauss-Seidel es usar valores nuevos o antiguos, una sola línea. El gradiente conjugado está en otra categoría. Baja n a 12: los dos primeros necesitan unas cuatro veces menos y el último, la mitad.']}],
ejercicios:[
{p:'Una matriz de 100.000 × 100.000 se guarda densa con 8 bytes por número. ¿Cuántos gigabytes ocupa? Usa 10^{9} bytes.',r:80,u:'GB',pista:'10^{10} números.',sol:'10^{10} × 8 = 8 × 10^{10} bytes = 80 GB.',py:'print(8*100000**2/1e9)'},
{p:'La misma matriz tiene 5 elementos por fila. ¿Cuántos megabytes ocupa en CSR? Un decimal, con 10^{6} bytes.',r:6.4,tol:.05,u:'MB',pista:'12 · 500.000 + 4 · 100.001.',sol:'6.000.000 + 400.004 = 6,4 MB, unas 12.500 veces menos.',py:'print(round((12*500000+4*100001)/1e6,1))'},
{p:'Para 10x + y = 12 y x + 5y = 11, haz una vuelta de Jacobi desde (0, 0). ¿Cuánto vale y?',r:2.2,tol:.001,u:'',pista:'Despeja y con x = 0.',sol:'11/5 = 2,2. La solución exacta es (1, 2).',py:'print((11-0)/5)'}],
reto:{t:'Multiplicar en formato CSR',p:['Completa `por_vector(valores, columnas, inicio, x)`. Los elementos de la fila i van de `inicio[i]` a `inicio[i + 1]`, sin incluir este último. Devuelve la lista con el producto de la matriz por `x`.'],
plantilla:String.raw`def por_vector(valores, columnas, inicio, x):
    y = [0] * (len(inicio) - 1)
    # Recorre cada fila
    return y + [None]`,
solucion:String.raw`def por_vector(valores, columnas, inicio, x):
    y = [0] * (len(inicio) - 1)
    for i in range(len(y)):
        for k in range(inicio[i], inicio[i + 1]):
            y[i] += valores[k] * x[columnas[k]]
    return y`,
casos:[['por_vector([4, -1, -1, 4], [0, 1, 0, 1], [0, 2, 4], [1, 2])','[2, 7]'],['por_vector([5], [2], [0, 0, 1, 1], [1, 1, 3])','[0, 15, 0]'],['por_vector([], [], [0, 0], [9])','[0]'],['por_vector([1, 2, 3], [0, 1, 2], [0, 1, 2, 3], [1, 1, 1])','[1, 2, 3]']],
comentario:'Una fila vacía tiene el mismo inicio que la siguiente, y el bucle no hace nada. Ese detalle evita casos especiales.'},
practica:['En SciPy construye la matriz por coordenadas, que admite añadir en cualquier orden, y conviértela a CSR para calcular. Insertar elementos en CSR es muy lento.','Prueba primero un método directo disperso. Si cabe en memoria, es robusto y no hay que ajustar nada. Pasa a uno iterativo cuando no quepa.','Dibuja el residuo en cada vuelta, en escala logarítmica. Si se estanca, falta un precondicionador o el sistema está mal condicionado.','Comprueba que tu matriz cumple lo que pide el método. El gradiente conjugado con una matriz no simétrica puede dar números sin sentido y no avisar.'],
errores:[
['Convertir a densa para mirar un dato','Una sola llamada puede agotar la memoria.'],
['Parar cuando el cambio es pequeño','Un método lento cambia poco y sigue lejos. Mira el residuo.'],
['Usar dispersa con pocos ceros','Con la mitad de los elementos ocupados, los índices cuestan más de lo que ahorran.'],
['Pedir más precisión que la del modelo','Si el modelo falla un 1 %, un residuo de 10^{−12} es tiempo tirado.']],
test:[
['¿Qué guarda CSR?',['Los no nulos, sus columnas y el inicio de cada fila','Los no nulos, con la fila y columna de cada uno','Cada fila completa, sin los ceros finales'],0,'Los ceros se deducen.'],
['¿Qué es el relleno?',['Ceros que dejan de serlo al eliminar','Ceros que se guardan para alinear las filas','Valores que se pierden al redondear'],0,'Puede agotar la memoria en problemas grandes.'],
['¿Qué cambia en Gauss-Seidel?',['Usa los valores nuevos en cuanto los tiene','Usa solo los valores de la vuelta anterior','Resuelve el sistema en una vuelta'],0,'A cambio es más difícil de paralelizar que Jacobi.'],
['¿Cuándo sirve el gradiente conjugado?',['Con matrices simétricas definidas positivas','Con cualquier matriz dispersa cuadrada','Con matrices triangulares sin ceros'],0,'Para otras hay parientes, como GMRES.'],
['No conoces la solución. ¿Cómo sabes si vas bien?',['Calculando el residuo','Contando las vueltas','Viendo si x cambia de signo'],0,'Mide cuánto falta para cumplir las ecuaciones.']],
fuentes:[['SciPy · Sparse Arrays, tutorial (inglés)','https://docs.scipy.org/doc/scipy/tutorial/sparse.html'],['SciPy · Gradiente conjugado, cg (inglés)','https://docs.scipy.org/doc/scipy/reference/generated/scipy.sparse.linalg.cg.html'],['Driscoll y Braun · Fundamentals of Numerical Computation, capítulo 8 (inglés)','https://fncbook.com/']]
})

ampliar('30.08',{
minutos:70,
clave:'El calor, las olas o el aire cambian en el espacio y en el tiempo a la vez. Se simulan poniendo una malla y haciendo que cada punto dependa de sus vecinos. Espacio y tiempo van ligados: si el paso temporal es demasiado grande, la simulación revienta.',
objetivos:['Distinguir difusión, ondas y equilibrio.','Discretizar la ecuación del calor.','Comprobar la condición de estabilidad.','Estimar lo que cuesta refinar una malla.'],
requiere:['02.09','30.06','30.07'],
abre:['30.10'],
desarrollo:[
{t:'El calor no espera a nadie',p:[
'Calientas el centro de una barra de metal. Al rato las puntas también están calientes. La temperatura depende de **dónde** y de **cuándo**, así que hacen falta derivadas respecto a las dos cosas. Eso es una **ecuación en derivadas parciales**.',
{lista:['**Difusión:** el calor, un perfume, el desenfoque de una foto. Todo se suaviza.','**Ondas:** el sonido, las olas, la luz. Las formas viajan.','**Equilibrio:** la forma final de una membrana o un campo eléctrico. No hay tiempo.']},
'Cada tipo se comporta de una manera y pide un método distinto.']},
{t:'Una malla de vecinos',p:[
'Pon puntos cada Δx y guarda la temperatura en cada uno. La física de la difusión se resume en una frase: **cada punto se acerca a la media de sus vecinos**. Si es más caliente que ellos, se enfría. Si es más frío, se calienta.',
'Traducido: nuevo = viejo + r · (izquierda − 2 · viejo + derecha). El número r reúne el material, el paso de tiempo y la malla. Es el método de **diferencias finitas** más sencillo.',
{figura:faCurvas({curvas:[['',x=>Math.sin(Math.PI*x)+.5*Math.sin(3*Math.PI*x),'#aa491d'],['',x=>Math.sin(Math.PI*x)*.906+.5*Math.sin(3*Math.PI*x)*.411,'#49645f'],['',x=>Math.sin(Math.PI*x)*.61+.5*Math.sin(3*Math.PI*x)*.012,'#0e6e62']],maxX:1,maxY:1.25,ejeX:'posición en la barra',ejeY:'temperatura',titulo:'Temperatura de una barra en tres instantes'}),pie:'En el lado izquierdo, de arriba abajo: al inicio, en naranja; poco después, en gris; más tarde, en verde. Los detalles finos desaparecen primero. Después la barra entera se enfría por los extremos.'}]},
{t:'Los bordes mandan',p:[
'La ecuación no basta. Hay que decir qué pasa en las puntas: temperatura fija, como si tocaran hielo, o aisladas, sin que pase calor. Con otros bordes, la misma ecuación da otra solución. Son las **condiciones de contorno**, y ahí nacen muchos errores.']},
{t:'El límite de estabilidad',p:[
'Este método solo es estable si **r ≤ 1/2**. Con más, un punto caliente reparte más calor del que tiene, queda más frío que sus vecinos, y en el paso siguiente rebota con más fuerza.',
'Hay una consecuencia dura. Si partes Δx por dos para ver más detalle, el paso de tiempo tiene que dividirse entre cuatro. Los métodos **implícitos** evitan el límite resolviendo un sistema disperso, como los de [[30.07]], en cada paso.']},
{t:'Otras mallas',p:[
'En una caja, la cuadrícula es perfecta. En el ala de un avión se usan triángulos o tetraedros, con el método de los **elementos finitos**. Cuando importa que nada se pierda, como en fluidos, se usan los **volúmenes finitos**, que llevan la cuenta de lo que entra y sale de cada celda.']}
],
formal:[
{n:'Ecuación del calor',f:'∂u/∂t = α · ∂²u/∂x²',d:'α es la difusividad del material, en m²/s.'},
{n:'Segunda derivada',f:'(u_{i−1} − 2u_{i} + u_{i+1}) / Δx²',d:'El error baja con Δx².'},
{n:'Paso explícito',f:'u_{i}^{nuevo} = u_{i} + r(u_{i−1} − 2u_{i} + u_{i+1}),  r = αΔt/Δx²',d:'Estable en una dimensión si r ≤ 1/2; en dos dimensiones, r ≤ 1/4.'},
{n:'Condición CFL para ondas',f:'c · Δt / Δx ≤ 1',d:'La onda no puede avanzar más de una celda por paso en el método explícito habitual.'}],
ejemplo:{t:'Cinco puntos, dos pasos de tiempo',p:['Una barra con las puntas a 0 grados y 100 en el centro. A la izquierda r = 0,25 y a la derecha r = 1.'],
traza:{cab:['Paso','Con r = 0,25','Con r = 1'],filas:[['0','0 · 0 · 100 · 0 · 0','0 · 0 · 100 · 0 · 0'],['1','0 · 25 · 50 · 25 · 0','0 · 100 · −100 · 100 · 0'],['2','0 · 25 · 37,5 · 25 · 0','0 · −200 · 300 · −200 · 0'],['3','0 · 21,9 · 31,3 · 21,9 · 0','0 · 500 · −700 · 500 · 0']]},
fin:['Con r = 0,25 el calor se reparte y se escapa por las puntas, como debe. Con r = 1 hay 700 grados bajo cero en el tercer paso. La ecuación es la misma y el código también. Solo ha cambiado el paso de tiempo.']},
codigo:[{t:'Una barra que se enfría',p:['Dibuja la temperatura con caracteres y comprueba el mayor valor con un r permitido y otro que se pasa muy poco.'],
src:String.raw`n = 41
def barra():
    return [100.0 if 15 <= i <= 25 else 0.0 for i in range(n)]

def avanzar(u, r, pasos):
    for _ in range(pasos):
        u = [0.0] + [u[i] + r * (u[i - 1] - 2 * u[i] + u[i + 1])
                     for i in range(1, n - 1)] + [0.0]
    return u

tonos = " .:-=+*#%@"
def dibujo(u):
    return "".join(tonos[max(0, min(9, int(v / 10.01)))] for v in u)

for pasos in [0, 20, 100, 400]:
    u = avanzar(barra(), 0.4, pasos)
    print(f"{pasos:4d} |{dibujo(u)}| max {max(u):5.1f}")

print("Con 100 pasos:")
for r in [0.50, 0.55]:
    u = avanzar(barra(), r, 100)
    print(f"  r = {r:.2f}: entre {min(u):.1f} y {max(u):.1f}")`,
observa:['Con r = 0,55, solo un 10 % por encima del límite, aparecen temperaturas imposibles. Ningún aviso: el programa termina igual. Con los bordes aislados, cambia los dos ceros de los extremos por sus vecinos, el calor no se escaparía.']}],
ejercicios:[
{p:'Un punto está a 40 grados y sus vecinos a 20 y 30. Con r = 0,2, ¿a cuánto pasa?',r:34,u:'°C',pista:'40 + 0,2 · (20 − 80 + 30).',sol:'20 − 80 + 30 = −30. Entonces 40 + 0,2 × (−30) = 34. Baja, porque está más caliente que la media de sus vecinos.',py:'print(40+0.2*(20-80+30))'},
{p:'Con α = 0,0001 m²/s y Δx = 0,01 m, ¿cuál es el mayor paso de tiempo estable, en segundos?',r:.5,tol:.001,u:'s',pista:'Δt = r · Δx²/α con r = 1/2.',sol:'0,5 × 0,0001/0,0001 = 0,5 s.',py:'print(0.5*0.01**2/0.0001)'},
{p:'En una malla de dos dimensiones partes Δx por dos y respetas el límite de estabilidad. ¿Por cuánto se multiplica el trabajo?',r:16,u:'veces',pista:'Cuatro veces más puntos y cuatro veces más pasos.',sol:'4 × 4 = 16.',py:'print(2**2*2**2)'}],
reto:{t:'Un paso con los bordes aislados',p:['Completa `paso(u, r)`. Los puntos interiores usan la fórmula de siempre. En cada extremo no pasa calor: se trata como si hubiera un vecino fuera con la misma temperatura que el propio extremo.','Devuelve `None` si r es mayor que 0,5.'],
plantilla:String.raw`def paso(u, r):
    # Añade un vecino fantasma en cada lado
    return u`,
solucion:String.raw`def paso(u, r):
    if r > 0.5:
        return None
    v = [u[0]] + list(u) + [u[-1]]
    return [v[i] + r * (v[i - 1] - 2 * v[i] + v[i + 1]) for i in range(1, len(v) - 1)]`,
casos:[['paso([0, 100, 0], 0.25)','[25.0, 50.0, 25.0]'],['paso([100, 0, 0], 0.25)','[75.0, 25.0, 0.0]'],['sum(paso([8, 0, 4, 20], 0.25)) == 32','True'],['paso([1, 2, 3], 0.6)','None'],['paso([5, 5, 5], 0.5)','[5.0, 5.0, 5.0]']],
comentario:'La suma no cambia, porque el calor no puede salir. Es una comprobación perfecta para dejar escrita como prueba automática.'},
practica:['Empieza por un caso con solución conocida y mira si el error baja al refinar la malla con el orden que toca. Es la verificación de [[30.01]].','Calcula r antes de lanzar nada y detén el programa si no cumple. Dos líneas ahorran una noche de ordenador.','Refina solo donde hace falta. Una malla fina junto a la grieta y gruesa lejos cuesta una fracción de la uniforme.'],
errores:[
['Refinar el espacio y olvidar el tiempo','r se multiplica por cuatro y la simulación explota.'],
['Actualizar la lista mientras la lees','Mezclas valores nuevos y viejos. Usa dos listas y cámbialas al final.'],
['Interpretar una oscilación como física','Si salta de un punto a otro, casi seguro es numérica.'],
['Elegir bordes por comodidad','Cambian el resultado tanto como la ecuación. Justifícalos.']],
test:[
['¿Qué hace la difusión con un pico?',['Lo suaviza','Lo desplaza','Lo hace crecer'],0,'Cada punto se acerca a la media de los vecinos.'],
['¿Cuál es el límite del método explícito en una dimensión?',['r ≤ 1/2','r ≤ 2','No tiene'],0,'Por encima, los errores crecen en cada paso.'],
['Partes Δx por dos. ¿Qué pasa con el Δt máximo?',['Se divide entre 4','Se divide entre 2','Se multiplica por 2'],0,'r depende de Δx al cuadrado.'],
['¿Qué son las condiciones de contorno?',['Lo que ocurre en los extremos','El estado en el instante inicial','El tamaño de cada celda'],0,'Sin ellas la solución no queda determinada.'],
['¿Qué ventaja tiene un método implícito para el calor?',['Admite pasos de tiempo grandes','Cada paso cuesta menos que uno explícito','No tiene error de tiempo'],0,'A cambio resuelve un sistema en cada paso, y un paso muy grande sigue siendo impreciso.']],
fuentes:[['Driscoll y Braun · Fundamentals of Numerical Computation, capítulos 11 a 13 (inglés)','https://fncbook.com/'],['Python Numerical Methods, Berkeley · ODE Boundary-Value Problems, con diferencias finitas (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter23.00-ODE-Boundary-Value-Problems.html']]
})

ampliar('30.09',{
minutos:65,
clave:'En una cola, una fábrica o una red no pasa nada entre un suceso y el siguiente. La simulación de eventos discretos salta de suceso en suceso con una agenda ordenada. Repetida muchas veces, enseña algo que la intuición falla: la espera se dispara antes de llegar al 100 % de ocupación.',
objetivos:['Montar una agenda de eventos.','Generar tiempos aleatorios con la distribución adecuada.','Comprobar la simulación con la teoría de colas.','Dar resultados con su margen de error.'],
requiere:['04.05','04.10','11.08'],
abre:['30.10','22.08'],
desarrollo:[
{t:'¿Abrimos otra ventanilla?',p:[
'En el mostrador de la biblioteca llega alguien cada 5 minutos de media y atenderle cuesta 3,5. Sobra tiempo: la persona está ocupada el 70 %. Entonces, ¿por qué hay cola?',
'Porque la gente no llega cada 5 minutos exactos. Llega a rachas. Los ratos libres no se guardan para después, y las rachas sí dejan cola.']},
{t:'Saltar de evento en evento',p:[
'No hace falta mirar el reloj cada segundo. Solo hay cambios cuando **pasa algo**: llega alguien o termina alguien. Se guarda una **agenda** con los eventos futuros y su hora. El bucle saca el más próximo, adelanta el reloj hasta él, cambia el estado y apunta los eventos nuevos que provoca.',
'La estructura perfecta es un **montículo**: añadir y sacar el primero cuesta O(log n).',
'Durante la simulación se acumulan los números que interesan: cuánto espera cada persona, cuánto mide la cola y qué parte del tiempo está ocupado cada puesto. Apunta también el peor caso, porque una media buena puede esconder a alguien que esperó una hora.']},
{t:'El azar adecuado',p:[
'Si las llegadas son independientes y a ritmo constante, el tiempo entre dos sigue una distribución **exponencial**. Se obtiene de un número uniforme u con −media · ln(u). Muchos intervalos cortos y algunos muy largos: justo lo que se ve en la calle.',
'Para las duraciones, mira tus datos. Casi nunca son exponenciales, y usar la media como si fuera fija esconde buena parte de la cola.']},
{t:'La curva que sorprende',p:[
'Con una ventanilla y tiempos exponenciales hay fórmula. Con el 50 % de ocupación, quien llega pasa en total el doble de lo que dura su gestión. Con el 80 %, cinco veces. Con el 95 %, **veinte**.',
{figura:faCurvas({curvas:[['tiempo total',x=>x>=100?20:Math.min(20,1/(1-x/100)),'#aa491d']],maxX:95,maxY:20,ejeX:'ocupación en %',ejeY:'veces la duración del servicio',titulo:'Tiempo medio en el sistema según la ocupación'}),pie:'Con una sola ventanilla y tiempos exponenciales. Pasa igual en un servidor web o en una carretera.'},
'Por eso un servidor al 90 % no está «bien aprovechado». Está a un paso de colapsar.']},
{t:'Una ejecución no es un resultado',p:[
'Cada simulación usa un azar distinto. Repite con varias semillas y da la media con su intervalo, como en [[04.07]]. Descarta el arranque, cuando la cola está vacía sin motivo. Para comparar dos diseños usa los **mismos números aleatorios** en ambos: así la diferencia se debe al diseño.']}
],
formal:[
{n:'Ocupación',f:'ρ = λ / (c · μ)',d:'λ llegadas por minuto, μ servicios por minuto de cada puesto y c puestos. Con ρ ≥ 1 la cola crece sin fin.'},
{n:'Tiempo total con un puesto',f:'W = 1 / (μ − λ) = servicio / (1 − ρ)',d:'Llegadas y servicios exponenciales, modelo M/M/1.'},
{n:'Ley de Little',f:'L = λ · W',d:'Personas presentes igual a ritmo de llegada por tiempo de estancia. No depende de las distribuciones.'},
{n:'Tiempo exponencial',f:'t = −media · ln(u)',d:'u uniforme entre 0 y 1, sin incluir el 0.'}],
ejemplo:{t:'La agenda, paso a paso',p:['Llegan tres personas a los minutos 0, 2 y 3. Las gestiones duran 4, 3 y 1. Hay un puesto.'],
traza:{cab:['Reloj','Evento','Qué ocurre','Cola después'],filas:[['0','Llega A','Empieza, acabará en 4','0'],['2','Llega B','Espera','1'],['3','Llega C','Espera','2'],['4','Sale A','Entra B, acabará en 7','1'],['7','Sale B','Entra C, acabará en 8','0'],['8','Sale C','Queda libre','0']]},
fin:['El reloj salta de 4 a 7 sin pasar por el medio. Esperan 0, 2 y 4 minutos: 2 de media. C tenía una gestión de un minuto y esperó cuatro. Dejar pasar antes a los más rápidos bajaría la media, a costa de quien tiene algo largo.']},
codigo:[{t:'Una o dos ventanillas',p:['Cada puesto guarda en el montículo la hora en que queda libre. Se comparan tres diseños con los mismos clientes.'],
src:String.raw`import heapq, math
semilla = 11
def azar():
    global semilla
    semilla = semilla * 48271 % 2147483647
    return semilla / 2147483647

def expo(media):
    return -media * math.log(azar())

clientes, reloj = [], 0
for _ in range(15000):
    reloj += expo(5)
    clientes.append((reloj, expo(1)))     # hora de llegada y duracion con media 1

def simular(puestos, servicio):
    libres = [0.0] * puestos
    heapq.heapify(libres)
    espera = total = 0
    for llega, base in clientes:
        inicio = max(llega, heapq.heappop(libres))
        fin = inicio + base * servicio
        heapq.heappush(libres, fin)
        espera += inicio - llega
        total += fin - llega
    return espera / len(clientes), total / len(clientes)

for nombre, c, s in [("1 puesto, 3,5 min", 1, 3.5), ("1 puesto, 4,5 min", 1, 4.5),
                     ("2 puestos, 4,5 min", 2, 4.5)]:
    espera, total = simular(c, s)
    teoria = f"teoria {s / (1 - s / 5):5.1f}" if c == 1 else ""
    print(f"{nombre:19s} ocupacion {100 * s / 5 / c:3.0f} %  espera {espera:5.1f}  total {total:5.1f}  {teoria}")`,
observa:['Un minuto más por gestión multiplica la espera varias veces. Un segundo puesto casi la elimina. Al 90 % la simulación se aparta más de la teoría: cerca de la saturación hacen falta muchísimos clientes para que la media se asiente. Cambia la semilla y lo verás.']}],
ejercicios:[
{p:'Llegan 12 personas por hora y un puesto atiende a 15 por hora. ¿Cuántos minutos pasa cada una en el sistema, con el modelo M/M/1?',r:20,u:'min',pista:'W = 1/(15 − 12) horas.',sol:'1/3 de hora = 20 minutos, aunque la gestión dure 4.',py:'print(60/(15-12))'},
{p:'Un servidor recibe 200 peticiones por segundo y cada una tarda 0,05 s en total. ¿Cuántas hay a la vez de media?',r:10,u:'peticiones',pista:'Ley de Little.',sol:'200 × 0,05 = 10.',py:'print(200*0.05)'},
{p:'La gestión media dura 6 minutos. ¿Cuál es la ocupación máxima para que el tiempo total no pase de 15 minutos? Responde en %.',r:60,u:'%',pista:'6/(1 − ρ) = 15.',sol:'1 − ρ = 0,4, así que ρ = 60 %.',py:'print(round(100*(1-6/15),6))'}],
reto:{t:'Esperas con varios puestos',p:['Completa `esperas(clientes, puestos)`. `clientes` es una lista de `(llegada, duracion)` ordenada por llegada. Hay una sola cola y atiende el puesto que antes quede libre.','Devuelve la lista con los minutos que espera cada cliente.'],
plantilla:String.raw`import heapq

def esperas(clientes, puestos):
    libres = [0] * puestos
    # Saca el puesto que antes queda libre
    return [0]`,
solucion:String.raw`import heapq

def esperas(clientes, puestos):
    libres = [0] * puestos
    resultado = []
    for llega, dura in clientes:
        inicio = max(llega, heapq.heappop(libres))
        heapq.heappush(libres, inicio + dura)
        resultado.append(inicio - llega)
    return resultado`,
casos:[['esperas([(0, 4), (2, 3), (3, 1)], 1)','[0, 2, 4]'],['esperas([(0, 4), (2, 3), (3, 1)], 2)','[0, 0, 1]'],['esperas([(0, 1), (5, 1)], 1)','[0, 0]'],['esperas([], 1)','[]'],['esperas([(0, 10), (0, 1), (0, 1), (0, 1)], 2)','[0, 0, 1, 2]']],
comentario:'Con una sola cola, un cliente lento no bloquea a los que vienen detrás. Por eso muchos bancos y aeropuertos usan una fila única para todas las ventanillas.'},
practica:['Comprueba tu simulador con un caso que tenga fórmula y con la ley de Little. Si no cuadran, el fallo está en el código.','Usa tus datos reales: horas de llegada y duraciones. Las horas punta importan más que la media del día.','Para sistemas con recursos, turnos y averías, SimPy evita escribir la agenda a mano. Es una biblioteca de Python libre y bien documentada.'],
errores:[
['Planificar con la media','Con capacidad igual a la demanda media, la cola crece sin límite.'],
['Sacar conclusiones de una ejecución','Repite con otras semillas y da un intervalo.'],
['Avanzar segundo a segundo','Es más lento y además pierdes precisión. Salta al siguiente evento.'],
['Olvidar los empates','Si una llegada y una salida coinciden, decide el orden y déjalo escrito.']],
test:[
['¿Cuándo avanza el reloj en esta simulación?',['Al siguiente evento de la agenda','Un segundo en cada vuelta','Cuando queda libre un puesto'],0,'Entre eventos no cambia nada.'],
['¿Por qué hay cola con un 70 % de ocupación?',['Las llegadas vienen a rachas','El servicio es lento','Falta un 30 % de servidores'],0,'El tiempo libre no se puede guardar.'],
['Pasas del 80 al 90 % de ocupación. ¿Qué ocurre con el tiempo total?',['Se duplica','Sube un 10 %','Se queda igual'],0,'De 1/0,2 = 5 a 1/0,1 = 10 veces el servicio.'],
['¿Qué estructura conviene para la agenda?',['Un montículo','Una pila','Una tabla hash'],0,'Siempre se necesita el evento más próximo.'],
['¿Para qué usar los mismos números aleatorios en dos diseños?',['Para que la diferencia se deba al diseño','Para que los dos diseños den lo mismo','Para necesitar una sola simulación'],0,'Los dos se enfrentan a los mismos clientes.']],
fuentes:[['SimPy · Documentación (inglés)','https://simpy.readthedocs.io/en/latest/'],['Matloff, Universidad de California en Davis · Introduction to Discrete-Event Simulation (inglés)','https://heather.cs.ucdavis.edu/matloff/public_html/SimCourse/PLN/DESimIntro.pdf']]
})

ampliar('30.10',{
minutos:70,
clave:'Un cálculo grande se acelera en este orden: mejor algoritmo, mejor uso de la memoria y, al final, más procesadores. La parte que no se puede repartir pone un techo, y hablar entre máquinas cuesta tiempo. Por eso siempre se mide antes de comprar.',
objetivos:['Calcular la aceleración y la eficiencia.','Aplicar las leyes de Amdahl y de Gustafson.','Explicar por qué importa el orden de acceso a memoria.','Estimar cuántos procesadores merecen la pena.'],
requiere:['06.08','06.10','30.07','30.08'],
abre:['22.08'],
desarrollo:[
{t:'Mil núcleos y casi igual de lento',p:[
'Tu simulación tarda 100 horas. Te dejan un ordenador con mil núcleos y sueñas con seis minutos. Tarda cinco horas. Leer los datos y escribir el resultado, un 5 % del trabajo, lo sigue haciendo un solo núcleo mientras los otros 999 miran.',
'Entender ese límite antes de empezar ahorra dinero, electricidad y decepciones.']},
{t:'Antes de repartir',p:[
{pasos:[['Mide','Un perfilador dice dónde se va el tiempo. Casi nunca es donde crees, ni siquiera con experiencia.'],['Cambia el algoritmo','Pasar de Jacobi a gradiente conjugado gana más que cien núcleos.'],['Usa bibliotecas','NumPy ejecuta bucles ya compilados y aprovecha instrucciones que operan con varios números a la vez.'],['Respeta la memoria','Recorre los datos en el orden en que están guardados.'],['Reparte','Ahora sí.']]}]},
{t:'La memoria es lo lento',p:[
'Traer un dato de la RAM cuesta tanto como cientos de operaciones. La caché de [[06.08]] trae **líneas** enteras, normalmente 64 bytes, que son ocho números. Si recorres una matriz por filas, y está guardada así, aprovechas los ocho. Si vas por columnas, tiras siete.',
'Muchos cálculos científicos no esperan al procesador, sino a la memoria. Ahí, añadir núcleos que comparten la misma memoria deja de ayudar muy pronto.']},
{t:'Dos maneras de crecer',p:[
'La **ley de Amdahl** mira un problema de tamaño fijo. Si una fracción s es secuencial, nunca irás más de 1/s veces más rápido. Con un 5 %, el techo es 20.',
{figura:faCurvas({curvas:[['s = 1 %',n=>1/(.01+.99/Math.max(1,n)),'#0e6e62'],['s = 5 %',n=>1/(.05+.95/Math.max(1,n)),'#aa491d'],['s = 10 %',n=>1/(.1+.9/Math.max(1,n)),'#49645f']],maxX:64,maxY:42,ejeX:'núcleos',ejeY:'aceleración',titulo:'Ley de Amdahl para tres fracciones secuenciales'}),pie:'La curva ideal llegaría a 64. Incluso con un 1 % secuencial se queda en 39.'},
'La **ley de Gustafson** cambia la pregunta: con más máquinas, resolvemos problemas mayores en el mismo tiempo. La parte secuencial suele crecer poco, así que pesa cada vez menos. Es lo que hace la predicción del tiempo.']},
{t:'Repartir una malla',p:[
'Para la barra o la placa de [[30.08]] se da un trozo a cada proceso. Los puntos del borde necesitan a los vecinos del trozo de al lado, y se intercambian en cada paso. El cálculo depende del volumen del trozo y la comunicación, de su superficie. Con trozos demasiado pequeños todo es hablar.',
'Entre máquinas se usa **MPI**, con mensajes. Dentro de una, hilos con memoria común, por ejemplo con OpenMP. Y una GPU sirve para aplicar la misma operación a muchísimos datos, siempre que mover los datos hasta ella compense.']}
],
formal:[
{n:'Aceleración y eficiencia',f:'S = T_{1} / T_{p},  E = S / p',d:'Una eficiencia de 0,5 significa pagar el doble por el mismo trabajo.'},
{n:'Amdahl',f:'S = 1 / (s + (1 − s)/p)',d:'Tamaño fijo. s es la fracción secuencial.'},
{n:'Gustafson',f:'S = s + p(1 − s)',d:'Tamaño por procesador fijo. s se mide en la ejecución paralela.'},
{n:'Tiempo de un mensaje',f:'latencia + bytes / ancho de banda',d:'Muchos mensajes pequeños salen peor que uno grande.'},
{n:'Superficie y volumen',f:'comunicación / cálculo ∝ 1/lado del trozo',d:'Los trozos grandes hablan proporcionalmente menos.'}],
ejemplo:{t:'¿Cuántos núcleos pido?',p:['Una simulación de 100 horas tiene un 1 % secuencial. Cada núcleo añade además 0,02 horas de coordinación.'],
traza:{cab:['Núcleos','Tiempo','Aceleración','Horas de núcleo'],filas:[['1','100 h','1','100'],['4','25,8 h','3,9','103'],['16','7,5 h','13,3','120'],['64','3,8 h','26,1','245'],['256','6,5 h','15,4','1.667']]},
fin:['Con 256 núcleos tarda más que con 64 y cuesta siete veces más. El mejor tiempo está hacia los 70. Pero si no hay prisa, 16 es una elección muy sensata: casi todo el ahorro de tiempo por un 20 % más de cálculo.']},
codigo:[{t:'Encontrar el punto dulce',p:['Un modelo de una placa repartida entre procesos: cálculo por trozo, bordes que se intercambian y una suma global cuyo coste crece con el logaritmo.'],
src:String.raw`import math
LADO = 4000                 # puntos por lado de la placa
CALCULO = 2e-9              # segundos por punto
LATENCIA = 2e-6             # segundos por mensaje
POR_PUNTO = 1e-9            # segundos por punto de borde enviado

def tiempo_paso(p):
    trozo = LADO / math.sqrt(p)
    calculo = trozo * trozo * CALCULO
    if p == 1:
        return calculo, 0
    bordes = 4 * (LATENCIA + trozo * POR_PUNTO)
    suma = 2 * math.log(p, 2) * LATENCIA
    return calculo, bordes + suma

base = tiempo_paso(1)[0]
print("procesos  ms/paso  aceleracion  eficiencia  hablando")
for p in [1, 4, 16, 64, 256, 1024, 4096, 16384]:
    c, h = tiempo_paso(p)
    t = c + h
    print(f"{p:8d} {1000 * t:8.3f} {base / t:12.0f} {100 * base / t / p:9.0f} % {100 * h / t:7.0f} %")`,
observa:['Hasta unos cientos de procesos el reparto es casi perfecto. Con miles, la mayor parte del tiempo se va en hablar. Duplica `LADO` y verás que el problema grande aprovecha muchos más: es Gustafson en acción.']}],
ejercicios:[
{p:'Un programa tiene un 10 % secuencial. ¿Cuál es la aceleración con 9 núcleos?',r:5,u:'veces',tol:.001,pista:'1/(0,1 + 0,9/9).',sol:'1/0,2 = 5.',py:'print(1/(0.1+0.9/9))'},
{p:'Un cálculo pasa de 60 a 5 minutos con 16 núcleos. ¿Cuál es la eficiencia, en %?',r:75,u:'%',pista:'S = 12.',sol:'12/16 = 75 %.',py:'print(100*60/5/16)'},
{p:'Con s = 0,05 y 100 procesadores, ¿qué aceleración da la ley de Gustafson?',r:95.05,tol:.01,u:'veces',pista:'0,05 + 100 · 0,95.',sol:'0,05 + 95 = 95,05. Con Amdahl serían 16,8: responden a preguntas distintas.',py:'print(0.05+100*0.95)'}],
reto:{t:'El mínimo de núcleos que cumple',p:['Completa `nucleos(t1, s, limite, maximo)`. Devuelve el menor número de núcleos, de 1 a `maximo`, con el que el tiempo según Amdahl no supera `limite`. Si ninguno sirve, devuelve `None`.','El tiempo es `t1 * (s + (1 - s) / p)`.'],
plantilla:String.raw`def nucleos(t1, s, limite, maximo):
    # Prueba de menor a mayor
    return 0`,
solucion:String.raw`def nucleos(t1, s, limite, maximo):
    for p in range(1, maximo + 1):
        if t1 * (s + (1 - s) / p) <= limite + 1e-9:
            return p
    return None`,
casos:[['nucleos(100, 0.05, 20, 64)','7'],['nucleos(100, 0.05, 4, 100000)','None'],['nucleos(10, 0, 5, 8)','2'],['nucleos(10, 0.5, 20, 8)','1'],['nucleos(60, 0, 1, 32)','None']],
comentario:'El segundo caso es la lección de Amdahl. La parte secuencial dura 5 horas, así que ningún número de núcleos baja a 4.'},
practica:['Haz una curva de escalado con 1, 2, 4, 8 y 16 núcleos antes de pedir más. Muchos centros la exigen. Si al doblar los núcleos el tiempo apenas baja, ya sabes dónde parar.','Fija la versión de las bibliotecas, los datos y la semilla. En paralelo, sumar en otro orden cambia las últimas cifras, así que compara con tolerancia.','Guarda el estado cada cierto tiempo. En una ejecución de días con cientos de máquinas, alguna fallará.','Mira el coste completo. Diez horas menos de cálculo no compensan tres semanas de programación si solo lo vas a ejecutar una vez.'],
errores:[
['Paralelizar un código sin medir','Puedes repartir perfectamente el 3 % del tiempo.'],
['Comparar con una versión secuencial mala','La aceleración sale enorme y falsa. Compara con la mejor.'],
['Dos hilos que escriben en el mismo sitio','El resultado depende del azar. Dale a cada uno su parte y suma al final.'],
['Llevar a la GPU un cálculo pequeño','Copiar los datos cuesta más que calcular.']],
test:[
['Un 20 % es secuencial. ¿Cuál es la aceleración máxima?',['5','20','No hay límite'],0,'1/0,2 = 5.'],
['¿Qué se hace primero para acelerar?',['Medir dónde se va el tiempo','Comprar más núcleos','Reescribirlo en otro lenguaje'],0,'Sin medir, optimizas a ciegas.'],
['¿Por qué importa recorrer por filas una matriz guardada por filas?',['Se aprovecha cada línea de caché','Se hacen menos operaciones','Se usan varios núcleos a la vez'],0,'Los vecinos ya están cargados.'],
['Partes la malla en trozos demasiado pequeños. ¿Qué pasa?',['La comunicación supera al cálculo','El cálculo se reparte mejor y acaba antes','Cada trozo pierde precisión'],0,'La superficie pesa más que el volumen.'],
['¿Qué pregunta contesta Gustafson?',['Cuánto puede crecer el problema en el mismo tiempo','Cuánto baja el tiempo si el tamaño es fijo','Cuántos núcleos quitan la parte secuencial'],0,'Amdahl mantiene fijo el tamaño.']],
fuentes:[['Lawrence Livermore National Laboratory · Introduction to Parallel Computing (inglés)','https://hpc.llnl.gov/training/tutorials/introduction-parallel-computing-tutorial'],['Python Numerical Methods, Berkeley · Parallel Your Python (inglés)','https://pythonnumericalmethods.studentorg.berkeley.edu/notebooks/chapter13.00-Parallel-Your-Python.html']]
})
