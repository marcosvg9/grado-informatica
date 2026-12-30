// Bloque 04 · Probabilidad y estadística
ampliar('04.01',{
minutos:55,
clave:'Un resumen estadístico cambia muchos datos por unos pocos números. Siempre pierde información, así que hay que elegir qué se conserva: el centro, la dispersión o la forma. Y conviene mirar el dibujo antes de fiarse.',
objetivos:['Calcular media, mediana, cuartiles y desviación típica.','Elegir entre media y mediana según la forma de los datos.','Detectar valores atípicos con una regla explícita y decidir qué hacer con ellos.','Explicar por qué dos conjuntos con el mismo resumen pueden ser muy distintos.'],
requiere:['02.01'],
abre:['04.04','04.09','20.04'],
desarrollo:[
{t:'El centro: tres respuestas distintas',p:[
'Siete personas tardan en llegar a la oficina 12, 15, 15, 18, 20, 22 y 90 minutos. ¿Cuánto se tarda «normalmente»?',
{lista:['La **media** suma y divide: 192/7 ≈ 27,4 minutos.','La **mediana** es el valor central una vez ordenados: 18 minutos.','La **moda** es el más repetido: 15 minutos.']},
'Seis de las siete personas tardan menos que la media. La ha arrastrado quien vive lejos. La mediana no se entera: aunque los 90 fueran 300, seguiría siendo 18.',
'La media usa todos los valores y sirve para totales: 27,4 · 7 recupera los 192 minutos. La mediana describe mejor un caso típico cuando hay valores extremos, como en sueldos, precios de vivienda o tiempos de respuesta.']},
{t:'La dispersión: cuánto se alejan',p:[
'Dos servidores responden en 100 ms de media. Uno oscila entre 95 y 105. El otro, entre 10 y 900. La media los describe igual y la experiencia es muy distinta.',
'La **varianza** es la media de los cuadrados de las distancias a la media. Se eleva al cuadrado para que las distancias negativas no anulen a las positivas. Su raíz, la **desviación típica**, está en las unidades originales y se interpreta mejor.',
'Al calcularla con una muestra se divide entre n − 1 y no entre n. La razón es que la media se ha calculado con los mismos datos y queda un poco más cerca de ellos que la verdadera. Dividir entre n − 1 compensa ese optimismo.']},
{t:'Cuartiles y percentiles',p:[
'Los **cuartiles** parten los datos ordenados en cuatro grupos. Por debajo del primero, Q1, queda la cuarta parte. El segundo es la mediana. La distancia entre Q3 y Q1 es el **rango intercuartílico**, RIC, y contiene la mitad central.',
'Los **percentiles** generalizan la idea. Que el percentil 95 de un tiempo de respuesta sea 800 ms significa que el 95 % de las peticiones tarda eso o menos. En sistemas se vigila más que la media, porque enseña cómo lo pasan los usuarios peor atendidos.',
{nota:'Hay varios convenios para calcular cuartiles con pocos datos, y los programas no siempre usan el mismo. Las diferencias son pequeñas. En esta ficha, Q1 y Q3 son las medianas de las dos mitades, sin incluir el dato central si n es impar.'}]},
{t:'Valores atípicos',p:[
'Una regla habitual marca como **atípico** lo que cae a más de 1,5 veces el RIC por debajo de Q1 o por encima de Q3. Es un aviso para mirar, no una orden para borrar.',
'Un atípico puede ser un error de tecleo, un sensor roto o el dato más interesante de todos. Averigua la causa. Si lo quitas, dilo y muestra el resultado con él y sin él.']},
{t:'Mira el dibujo',p:[
'En 1973 Francis Anscombe publicó cuatro conjuntos de datos con la misma media, la misma varianza y la misma recta de ajuste. Dibujados, uno es una nube, otro una curva, otro una recta con un punto fuera de sitio y otro una columna.',
'Un histograma enseña en un vistazo lo que ningún número resume: si hay dos grupos mezclados, si una cola es larga, si falta un tramo. Una media de 40 años en un club puede venir de niños y abuelos, sin nadie de 40.']}
],
formal:[
{n:'Media',f:'x̄ = (x_{1} + x_{2} + … + x_{n}) / n',d:'Es el punto de equilibrio: las distancias positivas y negativas a la media se cancelan.'},
{n:'Mediana',f:'el valor central ordenado; si n es par, la media de los dos centrales',d:'La mitad de los datos queda a cada lado.'},
{n:'Varianza muestral',f:'s^{2} = Σ (x_{i} − x̄)^{2} / (n − 1)',d:'Para una población completa se divide entre n y se escribe σ^{2}.'},
{n:'Desviación típica',f:'s = √(s^{2})',d:'Si sumas una constante a todos los datos no cambia. Si los multiplicas por k, se multiplica por |k|.'},
{n:'Regla de atípicos',f:'x < Q1 − 1,5 · RIC o x > Q3 + 1,5 · RIC',d:'RIC = Q3 − Q1. Es la que usan los diagramas de caja.'}],
ejemplo:{t:'Los tiempos de llegada, resumidos',p:[
'Datos ordenados: 12, 15, 15, 18, 20, 22, 90. La mediana es 18.',
{pasos:[['Cuartiles','La mitad inferior es 12, 15, 15, con mediana 15. La superior es 20, 22, 90, con mediana 22. Q1 = 15, Q3 = 22 y RIC = 7.'],['Límites','15 − 10,5 = 4,5 y 22 + 10,5 = 32,5.'],['Atípicos','90 supera 32,5.']]},
'La tabla compara los resúmenes con y sin ese dato.'],
traza:{cab:['Medida','Con el 90','Sin el 90','Cambio'],filas:[['Media','27,4','17','−10,4'],['Mediana','18','16,5','−1,5'],['Desviación típica','27,8','3,7','−24,1'],['Rango intercuartílico','7','5','−2']]},
fin:['La media y la desviación típica cambian mucho. La mediana y el RIC apenas. Por eso a las segundas se las llama medidas **robustas**.','¿Hay que borrar el 90? Si es un error por 9,0, se corrige. Si es una persona que vive a hora y media, es un dato real y tal vez el más importante para decidir sobre el teletrabajo.']},
codigo:[{t:'Resumir y dibujar con texto',p:['El programa calcula los resúmenes desde cero para dos grupos con la misma media y dibuja un histograma sencillo. Adivina cuál de los dos describe mal su media.'],
src:String.raw`import math

def media(x):
    return sum(x) / len(x)

def mediana(x):
    o = sorted(x)
    m = len(o) // 2
    return o[m] if len(o) % 2 else (o[m - 1] + o[m]) / 2

def desviacion(x):
    c = media(x)
    return math.sqrt(sum((v - c) ** 2 for v in x) / (len(x) - 1))

def cuartiles(x):
    o = sorted(x)
    m = len(o) // 2
    return mediana(o[:m]), mediana(o[-m:])

grupos = {
    "club de lectura": [34, 36, 38, 39, 40, 41, 42, 44, 46],
    "abuelos y nietos": [6, 8, 9, 11, 40, 69, 71, 72, 74],
}
for nombre, x in grupos.items():
    q1, q3 = cuartiles(x)
    print(f"{nombre}: media {media(x):.1f}  mediana {mediana(x)}  "
          f"desv. {desviacion(x):.1f}  Q1 {q1}  Q3 {q3}")
    for desde in range(0, 80, 10):
        n = sum(desde <= v < desde + 10 for v in x)
        print(f"  {desde:>2}-{desde + 9:<2} {'#' * n}")`,
observa:['Las dos medias y las dos medianas son 40. En el segundo grupo, solo una persona tiene una edad cercana. La desviación avisa y el dibujo lo explica.']}],
ejercicios:[
{p:'¿Cuál es la mediana de 8, 3, 11, 5, 9 y 4?',r:6.5,u:'',pista:'Ordena primero. Hay un número par de datos.',sol:'Ordenados: 3, 4, 5, 8, 9, 11. Los centrales son 5 y 8, y su media es 6,5.',py:'from statistics import median\nprint(median([8,3,11,5,9,4]))'},
{p:'Calcula la varianza muestral de 2, 4, 6 y 8. Redondea a dos decimales.',r:6.67,tol:0.01,u:'',pista:'La media es 5. Divide entre n − 1.',sol:'Los cuadrados de las distancias son 9, 1, 1 y 9, que suman 20. 20/3 ≈ 6,67.',py:'from statistics import variance\nprint(variance([2,4,6,8]))'},
{p:'La media de 9 personas es 30 años. Llega una décima y la media sube a 32. ¿Qué edad tiene?',r:50,u:'años',pista:'Trabaja con las sumas.',sol:'La suma pasa de 270 a 320. La diferencia es 50.',py:'print(32*10-30*9)'}],
reto:{t:'Detector de atípicos',p:['Escribe `atipicos(datos)`. Devuelve, en el orden de entrada, los valores que se alejan más de 1,5 · RIC de los cuartiles. Calcula Q1 y Q3 como medianas de las dos mitades, sin el dato central si n es impar. Con menos de 4 datos, devuelve una lista vacía.'],
plantilla:String.raw`def mediana(o):
    m = len(o) // 2
    return o[m] if len(o) % 2 else (o[m - 1] + o[m]) / 2

def atipicos(datos):
    # Ordena una copia, calcula Q1, Q3 y los límites
    return None`,
solucion:String.raw`def mediana(o):
    m = len(o) // 2
    return o[m] if len(o) % 2 else (o[m - 1] + o[m]) / 2

def atipicos(datos):
    if len(datos) < 4:
        return []
    o = sorted(datos)
    m = len(o) // 2
    q1, q3 = mediana(o[:m]), mediana(o[-m:])
    ric = q3 - q1
    bajo, alto = q1 - 1.5 * ric, q3 + 1.5 * ric
    return [x for x in datos if x < bajo or x > alto]`,
casos:[['atipicos([12, 90, 15, 18, 15, 22, 20])','[90]'],['atipicos([1, 2, 3, 4, 5, 6])','[]'],['atipicos([100, 10, 11, 12, 11, -80])','[100, -80]'],['atipicos([5, 500])','[]'],['atipicos([7, 7, 7, 7, 7, 8])','[8]']],
comentario:'El último caso merece atención. Si casi todos los datos son iguales, el RIC puede ser casi nulo y la regla marca diferencias minúsculas. Ninguna regla automática sustituye a mirar.'},
practica:['En un panel de control, muestra la mediana y el percentil 95 o 99 de los tiempos de respuesta. La media esconde a quien espera diez segundos.','Los percentiles no se pueden promediar. La media de los percentiles 95 de diez servidores no es el percentil 95 del conjunto. Hay que combinar los datos o sus histogramas.','Cuando publiques un resumen, di siempre cuántos datos hay, qué medida has usado y qué has hecho con los valores raros. «La media es 40» sin esos tres datos dice muy poco.'],
errores:[
['Usar la media con sueldos o precios','Unos pocos valores muy altos la suben. La mitad de la gente puede quedar muy por debajo.'],
['Buscar la mediana sin ordenar','El valor del centro de la lista original no significa nada.'],
['Borrar los atípicos por costumbre','Quitar los datos que molestan reduce la dispersión y produce una seguridad falsa.'],
['Dar una desviación típica sin su unidad','Si los datos son minutos, la desviación también lo es. La varianza está en minutos al cuadrado.']],
test:[
['En una lista de sueldos, el mayor se multiplica por diez. ¿Qué ocurre?',['Cambian la media y la mediana','Cambia la media y no la mediana','Cambia la mediana y no la media'],1,'El orden no varía, así que el valor central sigue siendo el mismo.'],
['Sumas 5 a todos los datos. ¿Qué pasa con la desviación típica?',['Aumenta en 5','No cambia','Se multiplica por 5'],1,'Las distancias entre datos son las mismas.'],
['El percentil 90 de una prueba es 72 puntos. ¿Qué significa?',['Que el 90 % sacó 72 puntos o menos','Que el 72 % sacó 90 puntos o menos','Que se acertó el 90 % de las preguntas'],0,'Un percentil es un valor que deja por debajo ese porcentaje de los datos.'],
['¿Qué mide el rango intercuartílico?',['La distancia entre el máximo y el mínimo','La anchura de la mitad central de los datos','La media de los cuartiles'],1,'Es Q3 − Q1, y no le afectan los extremos.'],
['¿Qué enseñan los datos de Anscombe?',['Que la media y la varianza están mal definidas','Que hay que dibujar los datos además de resumirlos','Que siempre hay errores al medir los datos'],1,'Cuatro conjuntos muy distintos comparten casi todos sus resúmenes.']],
fuentes:[['OpenStax · Medidas de la dispersión de los datos','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/2-7-medidas-de-la-dispersion-de-los-datos'],['Wikipedia · Cuarteto de Anscombe','https://es.wikipedia.org/wiki/Cuarteto_de_Anscombe'],['Python · Módulo statistics (inglés)','https://docs.python.org/3/library/statistics.html']]
})

ampliar('04.02',{
minutos:60,
clave:'Condicionar es cambiar el total. Cuando sabes que ha ocurrido algo, descartas los casos incompatibles y calculas la proporción entre los que quedan. Invertir la condición cambia la pregunta y la respuesta.',
objetivos:['Calcular probabilidades condicionadas con una tabla o un árbol.','Usar la regla del producto y la de la probabilidad total.','Comprobar si dos sucesos son independientes.','Resolver problemas de «al menos uno» con el complementario.'],
requiere:['03.06'],
abre:['04.03','04.04','08.06'],
desarrollo:[
{t:'Qué es una probabilidad',p:[
'Una **probabilidad** es un número entre 0 y 1 que mide cuánto esperas que ocurra algo. Si todos los resultados son igual de posibles, es el número de casos favorables dividido entre el total. Sacar un múltiplo de 3 con un dado: 2 de 6, un tercio.',
'También se puede leer como la proporción a largo plazo. Si lanzas el dado diez mil veces, cerca de un tercio serán múltiplos de 3.',
'Dos reglas bastan para empezar. La probabilidad de que algo no ocurra es 1 menos la de que ocurra. Y la de que ocurra A o B es la suma de las dos menos la de que ocurran a la vez, igual que al contar conjuntos en [[03.03]].']},
{t:'Una pista cambia el total',p:[
'Alguien lanza un dado y te dice que ha salido par. ¿Qué probabilidad hay ahora de que sea un 6? Ya no hay seis casos, sino tres: 2, 4 y 6. La respuesta es 1/3.',
'Se escribe P(6 | par) y la barra se lee «sabiendo que». La información no ha cambiado el dado. Ha cambiado el conjunto de casos posibles.',
'Con una tabla se ve muy bien. De 200 visitas a una tienda:',
{tabla:{cab:['','Compra','No compra','Total'],filas:[['Móvil','12','108','120'],['Ordenador','16','64','80'],['Total','28','172','200']]}},
'P(compra) = 28/200 = 14 %. P(compra | móvil) = 12/120 = 10 %. P(compra | ordenador) = 16/80 = 20 %. Cada condición elige una fila y usa su total.']},
{t:'No es lo mismo al revés',p:[
'P(compra | móvil) es 10 %. P(móvil | compra) es 12/28 ≈ 43 %. La casilla es la misma, 12, y el total es distinto.',
'Confundirlas es muy frecuente. Casi todas las personas que ganan la lotería compraron un boleto. Casi nadie que compra un boleto gana. En [[04.03]] verás cómo pasar de una a otra.']},
{t:'Encadenar y sumar caminos',p:[
'Para que ocurran dos cosas seguidas se multiplica, usando en cada paso lo que ya sabes. Sacar dos ases de una baraja española de 40 cartas, que tiene 4: 4/40 · 3/39 = 1/130. La segunda fracción cambia porque ya falta una carta.',
'Si a un resultado se llega por varios caminos, se suman. En la tienda, el 60 % entra con móvil y el 40 % con ordenador: 0,6 · 0,10 + 0,4 · 0,20 = 0,14. Es la **probabilidad total**, y coincide con la tabla.']},
{t:'Independencia y «al menos uno»',p:[
'Dos sucesos son **independientes** si saber uno no cambia la probabilidad del otro. Entonces P(A y B) = P(A) · P(B). Dos lanzamientos de moneda lo son. Comprar y usar móvil, en la tabla, no: 14 % frente a 10 %.',
'No lo des por hecho. Dos servidores en el mismo edificio pueden caer a la vez por un corte de luz, y multiplicar sus probabilidades daría un riesgo ridículamente bajo.',
'Para «al menos uno», calcula «ninguno» y resta. Si una petición falla el 1 % de las veces y una página hace 100 independientes, la probabilidad de que falle alguna no es el 100 %: es 1 − 0,99^{100} ≈ 63 %.']}
],
formal:[
{n:'Probabilidad condicionada',f:'P(A | B) = P(A ∩ B) / P(B), con P(B) > 0',d:'De los casos en los que ocurre B, la parte en la que también ocurre A.'},
{n:'Regla del producto',f:'P(A ∩ B) = P(B) · P(A | B)',d:'Vale siempre. Se puede encadenar con más sucesos.'},
{n:'Probabilidad total',f:'P(A) = Σ_{i} P(B_{i}) · P(A | B_{i})',d:'Los B_{i} deben cubrir todos los casos sin solaparse.'},
{n:'Independencia',f:'P(A ∩ B) = P(A) · P(B)',d:'Equivale a P(A | B) = P(A) cuando P(B) > 0. No confundir con sucesos incompatibles, que no pueden ocurrir a la vez.'},
{n:'Al menos uno',f:'P(al menos uno en n intentos) = 1 − (1 − p)^{n}',d:'Con intentos independientes y la misma probabilidad p en cada uno.'}],
ejemplo:{t:'¿Coinciden dos cumpleaños?',p:[
'En un grupo de 23 personas, ¿es más probable que haya dos con el mismo cumpleaños o que no? Suponemos 365 días igual de probables y personas sin relación.',
'Se calcula lo contrario: que todos sean distintos. La segunda persona debe evitar 1 día, la tercera 2, y así. Cada fracción es una probabilidad condicionada a que las anteriores no coincidan.'],
traza:{cab:['Personas','Último factor','P(todos distintos)','P(alguna coincidencia)'],filas:[['2','364/365','0,997','0,3 %'],['5','361/365','0,973','2,7 %'],['10','356/365','0,883','11,7 %'],['23','343/365','0,493','50,7 %'],['40','326/365','0,109','89,1 %'],['57','309/365','0,010','99,0 %']]},
fin:['Con 23 personas ya es más probable que haya coincidencia. Sorprende porque uno piensa en su propio cumpleaños. Pero la pregunta es sobre cualquier pareja, y con 23 personas hay 23 · 22/2 = 253 parejas.','En informática se aplica a los identificadores. Con códigos al azar de N valores posibles, las colisiones empiezan a ser probables al llegar a la raíz cuadrada de N, mucho antes de agotarlos.']},
codigo:[{t:'De la tabla a las preguntas',p:['Una única función responde a cualquier pregunta condicionada: filtra los casos que cumplen la condición y cuenta. La segunda parte calcula los cumpleaños.'],
src:String.raw`visitas = ([("móvil", True)] * 12 + [("móvil", False)] * 108 +
           [("ordenador", True)] * 16 + [("ordenador", False)] * 64)

def P(suceso, dado=lambda v: True):
    casos = [v for v in visitas if dado(v)]
    return sum(1 for v in casos if suceso(v)) / len(casos)

compra = lambda v: v[1]
movil = lambda v: v[0] == "móvil"
ordenador = lambda v: v[0] == "ordenador"

print(f"P(compra)             {P(compra):.3f}")
print(f"P(compra | móvil)     {P(compra, movil):.3f}")
print(f"P(compra | ordenador) {P(compra, ordenador):.3f}")
print(f"P(móvil | compra)     {P(movil, compra):.3f}")
total = P(movil) * P(compra, movil) + P(ordenador) * P(compra, ordenador)
print(f"probabilidad total    {total:.3f}")

def coincidencia(personas, dias=365):
    distintos = 1.0
    for i in range(personas):
        distintos *= (dias - i) / dias
    return 1 - distintos

print("cumpleaños:", " ".join(f"{n}:{coincidencia(n):.3f}" for n in [10, 22, 23, 40]))
n, distintos = 1, 1.0
while distintos > 0.5:
    distintos *= (1000000 - n) / 1000000
    n += 1
print("con un millón de códigos, 50 % de colisión al llegar a", n)`,
observa:['Con un millón de códigos posibles bastan poco más de mil elementos para que una colisión sea lo más probable. Por eso los identificadores aleatorios usan 128 bits.']}],
ejercicios:[
{p:'En una clase, el 60 % programa en Python, el 30 % en Java y el 20 % en los dos. Si alguien programa en Java, ¿qué probabilidad hay de que también use Python? Responde en porcentaje, sin decimales.',r:67,tol:0.5,u:'%',pista:'El nuevo total es el 30 %.',sol:'0,20/0,30 ≈ 0,667, un 67 %.',py:'print(100*20/30)'},
{p:'Un servicio necesita que funcionen a la vez tres piezas independientes, con disponibilidades 0,99, 0,99 y 0,95. ¿Qué disponibilidad tiene el conjunto? Usa tres decimales.',r:0.931,tol:0.0006,u:'',pista:'Tienen que cumplirse las tres.',sol:'0,99 · 0,99 · 0,95 ≈ 0,931. El conjunto es peor que la peor de sus piezas.',py:'print(.99*.99*.95)'},
{p:'Una descarga falla con probabilidad 0,2 y los intentos son independientes. ¿Cuántos intentos hacen falta como mínimo para que la probabilidad de conseguirla supere 0,99?',r:3,u:'intentos',pista:'Todos deben fallar para no conseguirla.',sol:'0,2^{2} = 0,04 no basta. 0,2^{3} = 0,008, y 1 − 0,008 = 0,992.',py:'n=1\nwhile 1-.2**n<=.99:n+=1\nprint(n)'}],
reto:{t:'Sucesos que se influyen',p:['Escribe `analizar(ambos, solo_a, solo_b, ninguno)`, que recibe los cuatro recuentos de una tabla. Devuelve una tupla con P(A | B), P(B | A) y si A y B son independientes. Si una condición no se da nunca, su probabilidad es `None`. Para la independencia, compara con enteros y sin dividir: |A y B| · total = |A| · |B|.'],
plantilla:String.raw`def analizar(ambos, solo_a, solo_b, ninguno):
    a = ambos + solo_a
    b = ambos + solo_b
    # Calcula las dos condicionadas y comprueba la independencia
    return None`,
solucion:String.raw`def analizar(ambos, solo_a, solo_b, ninguno):
    a = ambos + solo_a
    b = ambos + solo_b
    total = ambos + solo_a + solo_b + ninguno
    a_si_b = ambos / b if b else None
    b_si_a = ambos / a if a else None
    return a_si_b, b_si_a, ambos * total == a * b`,
casos:[['analizar(10, 10, 30, 30)','(0.25, 0.5, True)'],['analizar(20, 20, 20, 40)','(0.5, 0.5, False)'],['analizar(0, 5, 5, 0)','(0, 0, False)'],['analizar(0, 0, 4, 6)','(0, None, True)'],['analizar(5, 0, 15, 20)','(0.25, 1, False)']],
comentario:'El tercer caso son sucesos incompatibles. Están muy lejos de ser independientes: si ocurre uno, sabes seguro que el otro no. Con datos reales, la igualdad exacta casi nunca se cumple y hay que usar un contraste, como en [[04.08]].'},
practica:['Al leer un porcentaje, pregunta siempre «¿de qué total?». «El 70 % de los accidentes ocurre cerca de casa» no indica que sea más peligroso: también se conduce mucho más cerca de casa.','En sistemas con muchas piezas, las probabilidades pequeñas se acumulan. Una operación que llama a 50 servicios con un 99,9 % de éxito cada uno termina bien el 95 % de las veces.','Los reintentos suponen fallos independientes. Si el servidor está saturado, el segundo intento fallará por el mismo motivo y además añade carga. Por eso se espera un tiempo creciente entre uno y otro.'],
errores:[
['Invertir la condición','P(A | B) y P(B | A) comparten numerador y no denominador. Pueden ser muy distintas.'],
['Multiplicar sin comprobar la independencia','Con sucesos relacionados hay que usar P(B | A) en el segundo factor.'],
['Sumar probabilidades en intentos repetidos','Con un 20 % por intento, en 5 intentos no hay un 100 %, sino 1 − 0,8^{5} ≈ 67 %.'],
['Creer que a la moneda le toca','Tras cinco caras seguidas, la sexta sigue siendo del 50 %. La moneda no recuerda.']],
test:[
['¿Cuál es P(rey | figura) en una baraja española, con 12 figuras y 4 reyes?',['1/10','1/3','1/12'],1,'Entre las 12 figuras hay 4 reyes.'],
['P(A) = 0,5, P(B) = 0,4 y P(A y B) = 0,2. ¿Son independientes?',['Sí','No','Falta información'],0,'0,5 · 0,4 = 0,2, justo la probabilidad conjunta.'],
['Dos sucesos con probabilidad positiva no pueden ocurrir a la vez. ¿Son independientes?',['Sí','No','Depende de sus probabilidades'],1,'Si ocurre uno, la probabilidad del otro pasa a ser 0. Se influyen al máximo.'],
['¿Qué probabilidad hay de sacar al menos una cara en 3 lanzamientos?',['1/2','3/2','7/8'],2,'Lo contrario es sacar tres cruces: 1/8.'],
['¿Por qué bastan 23 personas para que sea probable una coincidencia de cumpleaños?',['Porque hay 253 parejas posibles','Porque nacen más personas en ciertos meses','Porque 23 es la mitad de 46'],0,'Cada pareja es una oportunidad. El cálculo ya supone todos los días igual de probables.']],
fuentes:[['OpenStax · Dos reglas básicas de la probabilidad','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/3-3-dos-reglas-basicas-de-la-probabilidad'],['Wikipedia · Probabilidad condicionada','https://es.wikipedia.org/wiki/Probabilidad_condicionada'],['Wikipedia · Birthday problem (inglés)','https://en.wikipedia.org/wiki/Birthday_problem']]
})

ampliar('04.03',{
minutos:60,
clave:'El teorema de Bayes dice cómo cambiar una opinión al recibir una prueba. Combina lo que sabías antes con lo bien que la prueba distingue. Si algo es muy raro, una señal bastante buena todavía puede ser casi siempre una falsa alarma.',
objetivos:['Calcular una probabilidad a posteriori con frecuencias naturales y con la fórmula.','Explicar la falacia de la tasa base.','Actualizar una probabilidad con varias pruebas.','Reconocer qué supuesto simplifica un clasificador bayesiano ingenuo.'],
requiere:['04.02'],
abre:['04.08','21.03','23.08'],
desarrollo:[
{t:'Una alarma que casi siempre se equivoca',p:[
'Un sistema detecta el 99 % de los pagos fraudulentos y solo se equivoca con el 1 % de los honrados. Salta una alarma. ¿Qué probabilidad hay de que sea fraude? Mucha gente responde 99 %.',
'Falta un dato: cuántos pagos son fraudulentos. Supón que son 1 de cada 1.000. De 100.000 pagos, 100 son fraudes y saltan 99 alarmas buenas. Los otros 99.900 son honrados, y el 1 % de ellos son 999 alarmas falsas.',
'En total hay 1.098 alarmas y solo 99 son fraudes: el 9 %. El sistema es bueno, pero lo que busca es tan raro que las falsas alarmas ganan por número.',
'Ignorar esa proporción inicial se llama **falacia de la tasa base**.']},
{t:'Cuenta personas, no porcentajes',p:[
'El método anterior tiene nombre: **frecuencias naturales**. Imagina una población grande, repártela en grupos y cuenta. Es equivalente a la fórmula y es mucho más difícil equivocarse.',
{figura:faGrafo({titulo:'Reparto de cien mil pagos entre fraudes y honrados, con y sin alarma',alto:250,radio:24,nodos:{'100k':[280,34],'100':[140,120],'99.900':[420,120],'99':[80,205],'1':[200,205],'999':[360,205],'98.901':[480,205]},aristas:[['100k','100'],['100k','99.900'],['100','99'],['100','1'],['99.900','999'],['99.900','98.901']],ruta:[]}),pie:'Segundo nivel: fraudes a la izquierda y honrados a la derecha. Tercer nivel: con alarma y sin alarma en cada grupo. Las alarmas son 99 + 999.'}]},
{t:'La fórmula y sus nombres',p:[
'Lo que creías antes de la prueba es la **probabilidad a priori**: 0,001. Lo bien que la hipótesis explica la prueba es la **verosimilitud**: 0,99. Lo que crees después es la **probabilidad a posteriori**.',
'Se multiplica la previa por la verosimilitud y se divide entre la probabilidad total de ver esa prueba, venga de donde venga.',
'El teorema sale en dos líneas de la regla del producto: P(A y B) se puede escribir empezando por A o empezando por B. Se igualan y se despeja.']},
{t:'Actualizar varias veces',p:[
'Si llega otra prueba, la posterior de hoy es la previa de mañana. Supón que el pago también viene de un país nuevo para ese cliente, algo que ocurre en el 60 % de los fraudes y en el 2 % de los honrados.',
'Resulta más cómodo con **cuotas**: a favor contra en contra. Antes eran 1 contra 999. La alarma multiplica por 99 (0,99/0,01) y el país por 30 (0,60/0,02). Quedan 2.970 contra 999, unas 3 a 1. La probabilidad ha subido al 75 %.',
'Ese número por el que se multiplica es la **razón de verosimilitudes**. Mide la fuerza de una prueba. Si vale 1, la prueba no informa de nada.']},
{t:'El supuesto escondido',p:[
'Multiplicar las dos razones exige que las pruebas sean **condicionalmente independientes**: entre los fraudes, que salte la alarma no hace más probable el país nuevo, y lo mismo entre los honrados. Si la alarma ya tenía en cuenta el país, estarías contando dos veces lo mismo.',
'El clasificador **bayesiano ingenuo** supone esa independencia aunque sepa que no es del todo cierta. Fue la base de los primeros filtros de correo basura que aprendían. Sus probabilidades suelen salir exageradas, pero a menudo acierta cuál es la clase más probable.']}
],
formal:[
{n:'Teorema de Bayes',f:'P(H | E) = P(E | H) · P(H) / P(E)',d:'H es la hipótesis y E la evidencia observada.'},
{n:'Denominador',f:'P(E) = P(E | H) · P(H) + P(E | ¬H) · P(¬H)',d:'Es la probabilidad total de observar la evidencia, por las dos vías.'},
{n:'Forma con cuotas',f:'cuota posterior = cuota previa · P(E | H) / P(E | ¬H)',d:'cuota = p/(1 − p). Para volver: p = cuota/(1 + cuota).'},
{n:'Precisión de una señal',f:'VP / (VP + FP)',d:'VP son verdaderos positivos y FP falsos positivos. Es lo mismo que P(H | E) y depende de lo frecuente que sea H.'},
{n:'Bayes ingenuo',f:'P(H | E_{1}, …, E_{n}) ∝ P(H) · Π P(E_{i} | H)',d:'Π indica producto y ∝ «proporcional a». Supone independencia de las pruebas dentro de cada clase.'}],
ejemplo:{t:'La misma prueba en dos lugares',p:[
'Un test detecta el 90 % de los casos de una infección y da positivo por error en el 5 % de las personas sanas. ¿Qué significa un positivo?',
'Se comparan dos situaciones con 10.000 personas: un control rutinario, donde está infectado el 1 %, y una consulta con gente con síntomas, donde lo está el 40 %.'],
traza:{cab:['','Control rutinario (1 %)','Consulta con síntomas (40 %)'],filas:[['Infectadas','100','4.000'],['Positivos correctos (90 %)','90','3.600'],['Sanas','9.900','6.000'],['Positivos falsos (5 %)','495','300'],['Total de positivos','585','3.900'],['P(infectada | positivo)','90/585 ≈ 15,4 %','3.600/3.900 ≈ 92,3 %']]},
fin:['El test es el mismo y su positivo vale cosas muy distintas. Por eso en un control masivo se repite la prueba, si es posible con otra técnica.','¿Y un negativo? En la consulta hay 400 infectadas con resultado negativo y 5.700 sanas. La probabilidad de estar infectada pese al negativo es 400/6.100 ≈ 6,6 %, bastante más que ese 1 % de partida del control.','Los números son inventados. Para una decisión médica real, consulta a un profesional.']},
codigo:[{t:'Bayes con una y con varias pruebas',p:['La primera función aplica la fórmula. La segunda encadena pruebas con cuotas. Fíjate en cómo cambia el resultado según lo raro que sea el suceso.'],
src:String.raw`def bayes(previa, si_cierta, si_falsa):
    a_favor = previa * si_cierta
    en_contra = (1 - previa) * si_falsa
    return a_favor / (a_favor + en_contra)

print("Detector: 99 % de aciertos, 1 % de falsas alarmas")
for previa in [0.0001, 0.001, 0.01, 0.1, 0.5]:
    print(f"  previa {previa:<7.4f} -> tras la alarma {bayes(previa, 0.99, 0.01):.3f}")

def actualizar(previa, pruebas):
    cuota = previa / (1 - previa)
    for nombre, si_cierta, si_falsa in pruebas:
        razon = si_cierta / si_falsa
        cuota *= razon
        print(f"  {nombre:<14} razón {razon:>5.1f}  probabilidad {cuota / (1 + cuota):.3f}")
    return cuota / (1 + cuota)

print("Un pago con tres pruebas")
actualizar(0.001, [("alarma", 0.99, 0.01), ("país nuevo", 0.60, 0.02), ("hora habitual", 0.30, 0.90)])`,
observa:['La tercera prueba tiene una razón menor que 1 y hace bajar la probabilidad. Las pruebas en contra también cuentan.','Con una previa del 50 %, la probabilidad final es el 99 %, justo lo que respondía la intuición. La intuición supone, sin decirlo, que las dos opciones son igual de frecuentes.']}],
ejercicios:[
{p:'El 2 % de las piezas son defectuosas. Un sensor avisa en el 95 % de las defectuosas y en el 10 % de las buenas. Si avisa, ¿qué probabilidad hay de que la pieza sea defectuosa, en porcentaje con un decimal?',r:16.2,tol:0.06,u:'%',pista:'Imagina 10.000 piezas.',sol:'200 defectuosas dan 190 avisos. 9.800 buenas dan 980. 190/1.170 ≈ 16,2 %.',py:'print(100*.02*.95/(.02*.95+.98*.1))'},
{p:'Una palabra aparece en el 40 % de los correos basura y en el 2 % de los normales. Si la mitad de los correos son basura, ¿qué probabilidad tiene de serlo uno con esa palabra, en porcentaje con un decimal?',r:95.2,tol:0.06,u:'%',pista:'Con previas iguales, basta comparar 40 con 2.',sol:'40/(40 + 2) ≈ 95,2 %.',py:'print(100*40/42)'},
{p:'Tu cuota previa es 1 contra 9 y observas una prueba con razón de verosimilitudes 6. ¿Cuál es la probabilidad final, en porcentaje?',r:40,u:'%',pista:'Multiplica la cuota y vuelve a probabilidad.',sol:'6 contra 9: 6/15 = 0,4. La probabilidad pasa del 10 % al 40 %.',py:'c=6/9\nprint(round(100*c/(1+c),6))'}],
reto:{t:'Varias hipótesis a la vez',p:['Escribe `posterior(previas, verosimilitudes)`. Recibe dos diccionarios con las mismas claves: la probabilidad previa de cada hipótesis y la probabilidad de lo observado si esa hipótesis es cierta. Devuelve un diccionario con las posteriores redondeadas a 4 decimales. Si lo observado es imposible con todas, devuelve `None`.'],
plantilla:String.raw`def posterior(previas, verosimilitudes):
    # Multiplica cada pareja y reparte para que todo sume 1
    pass`,
solucion:String.raw`def posterior(previas, verosimilitudes):
    pesos = {h: previas[h] * verosimilitudes[h] for h in previas}
    total = sum(pesos.values())
    if total == 0:
        return None
    return {h: round(p / total, 4) for h, p in pesos.items()}`,
casos:[['posterior({"fraude": 0.001, "honrado": 0.999}, {"fraude": 0.99, "honrado": 0.01})','{"fraude": 0.0902, "honrado": 0.9098}'],['posterior({"A": 0.5, "B": 0.3, "C": 0.2}, {"A": 0.01, "B": 0.02, "C": 0.05})','{"A": 0.2381, "B": 0.2857, "C": 0.4762}'],['posterior({"A": 0.5, "B": 0.5}, {"A": 0, "B": 0})','None'],['posterior({"A": 0.7, "B": 0.3}, {"A": 0.4, "B": 0.4})','{"A": 0.7, "B": 0.3}'],['posterior({"A": 1, "B": 0}, {"A": 0.1, "B": 0.9})','{"A": 1, "B": 0}']],
comentario:'En el último caso, una previa de 0 no se recupera con ninguna prueba. Por eso no conviene asignar 0 a algo que solo es muy improbable. Los filtros de texto suman una pequeña cantidad a todos los recuentos para evitarlo.'},
practica:['Antes de poner en marcha un detector, haz la cuenta con la tasa base real. Con un 9 % de alarmas correctas, alguien tendrá que revisar once avisos por cada fraude. Puede compensar o puede agotar al equipo, que acabará ignorándolos.','Si entrenas un modelo con la mitad de ejemplos de cada clase y luego lo usas donde una es rara, sus probabilidades saldrán infladas. Hay que corregirlas con la proporción real.','Bayes también ordena una avería. Empieza con las causas frecuentes, busca la prueba que mejor las distingue y actualiza. Una comprobación que daría el mismo resultado con todas las hipótesis no merece el esfuerzo.'],
errores:[
['Olvidar la tasa base','Un 99 % de detección no significa que un aviso sea correcto el 99 % de las veces.'],
['Dividir solo entre la verosimilitud','El denominador incluye también los casos en que la hipótesis es falsa y aun así aparece la prueba.'],
['Contar dos veces la misma prueba','Dos avisos que miran el mismo dato no son independientes. Multiplicar sus razones exagera la certeza.'],
['Pensar que la previa es un capricho','Es información: frecuencias pasadas, estudios. Conviene explicar de dónde sale y ver cuánto cambia el resultado al variarla.']],
test:[
['¿Qué es la probabilidad a priori?',['La que asignas antes de ver la prueba','La de que la prueba dé positivo','La que queda después de ver la prueba'],0,'Resume lo que se sabía hasta ese momento.'],
['Un detector no cambia, pero el suceso se vuelve diez veces más raro. ¿Qué pasa con la probabilidad de que un aviso sea correcto?',['Sube','Se mantiene','Baja'],2,'Hay menos aciertos y casi las mismas falsas alarmas.'],
['Una prueba es igual de probable si la hipótesis es cierta que si es falsa. ¿Cómo cambia tu opinión?',['Se duplica','No cambia','Pasa al 50 %'],1,'La razón de verosimilitudes es 1 y no aporta información.'],
['De 1.000 correos, 100 son basura. El filtro marca 80 de ellos y 45 normales. ¿Qué parte de los marcados es basura?',['80 %','64 %','95 %'],1,'80/125 = 64 %. El 80 % es la parte de la basura que se detecta.'],
['¿Qué supone el clasificador bayesiano ingenuo?',['Que todas las clases aparecen con la misma frecuencia en los datos','Que las características son independientes dentro de cada clase','Que ninguna característica tiene errores'],1,'Por eso multiplica sus probabilidades sin más.']],
fuentes:[['Wikipedia · Teorema de Bayes','https://es.wikipedia.org/wiki/Teorema_de_Bayes'],['OpenStax · Probabilidad: repaso de fórmulas','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/3-repaso-de-formulas']]
})

ampliar('04.04',{
minutos:60,
clave:'Una variable aleatoria pone un número a cada resultado del azar. Su esperanza dice qué obtendrías de media si repitieras muchas veces, y su varianza cuánto puede desviarse cada vez.',
objetivos:['Escribir la tabla de probabilidades de una variable discreta.','Calcular su esperanza y su varianza.','Usar la linealidad de la esperanza para evitar enumeraciones.','Tomar una decisión valorando la media y el riesgo.'],
requiere:['04.02'],
abre:['04.05','04.10','21.01'],
desarrollo:[
{t:'Poner número al azar',p:[
'Lanzas dos dados. El resultado es una pareja como (3, 5), pero lo que te interesa es la suma, 8. Una **variable aleatoria** es una regla que convierte cada resultado en un número. Se escribe con mayúscula: S = suma.',
'Otras posibles sobre el mismo lanzamiento: el mayor de los dos, la diferencia, o 1 si salen iguales y 0 si no. El azar está en los dados. La variable solo es la pregunta que les haces.',
'Es **discreta** si sus valores se pueden enumerar, como un número de fallos. Es **continua** si puede tomar cualquier valor de un intervalo, como un tiempo.']},
{t:'La distribución',p:[
'La **distribución** dice con qué probabilidad aparece cada valor. Con dos dados hay 36 parejas. La suma 2 sale de una sola forma, (1, 1). La suma 7 sale de seis. Por eso el 7 es el resultado más frecuente, con 6/36.',
{figura:`<svg viewBox="0 0 560 210" role="img" aria-label="Probabilidad de cada suma de dos dados, de 2 a 12, con el máximo en 7"><path d="M30 175H535" stroke="#8fa8a0" stroke-width="2"/>${Array.from({length:11},(_,i)=>{const n=6-Math.abs(i-5);return `<rect x="${38+i*45}" y="${175-n*24}" width="36" height="${n*24}" rx="4" fill="${i===5?'#0e6e62':'#b4edcf'}"/><text x="${56+i*45}" y="194" text-anchor="middle" fill="#10312b" font-size="13">${i+2}</text><text x="${56+i*45}" y="${168-n*24}" text-anchor="middle" fill="#49645f" font-size="13">${n}</text>`}).join('')}</svg>`,pie:'Formas de obtener cada suma, de un total de 36. La esperanza, 7, es el punto de equilibrio del dibujo.'},
'Las probabilidades no pueden ser negativas y deben sumar 1. Es la primera comprobación al construir una tabla.']},
{t:'La esperanza',p:[
'Una rifa cuesta 2 euros. Hay 100 números, un premio de 50 euros y dos de 20. ¿Cuánto ganas de media? Multiplica cada premio por su probabilidad y suma: 50 · 0,01 + 20 · 0,02 = 0,90. Menos los 2 que pagas, −1,10 euros.',
'Nunca vas a perder 1,10 euros en una partida. La **esperanza** no es lo que esperas que pase la próxima vez, sino el promedio a la larga. Con un dado es 3,5, que ni siquiera tiene cara.']},
{t:'Sumar esperanzas',p:[
'La esperanza de una suma es la suma de las esperanzas. Siempre, aunque las variables se influyan entre ellas. Es la propiedad más útil del tema.',
'Ejemplo: se reparten al azar los abrigos de 10 personas. ¿Cuántas reciben el suyo de media? Contar los casos es largo. Mejor pon una variable por persona que valga 1 si acierta y 0 si no. Cada una tiene esperanza 1/10, y las diez suman 1. Con 1.000 personas también saldría 1.',
'A esas variables de 0 y 1 se las llama **indicadoras**. Convierten problemas de contar en sumas de probabilidades.']},
{t:'La varianza: dos apuestas con la misma media',p:[
'Te ofrecen 10 euros seguros o un sorteo con un 1 % de ganar 1.000. La esperanza es la misma, 10. El riesgo no.',
'La **varianza** mide el promedio del cuadrado de la distancia a la esperanza. En el primer caso es 0 y en el segundo 9.900, con desviación típica de 99,5 euros.',
'Las varianzas también se suman, pero solo si las variables son **independientes** (o, al menos, no están correlacionadas). Por eso un conjunto de muchos riesgos pequeños e independientes es más previsible que uno grande, que es la idea del seguro.']}
],
formal:[
{n:'Distribución discreta',f:'p(x) = P(X = x), con p(x) ≥ 0 y Σ p(x) = 1',d:'En las continuas se usa una densidad y las probabilidades son áreas.'},
{n:'Esperanza',f:'E[X] = Σ x · p(x)',d:'También se escribe μ. Para una función de X, E[g(X)] = Σ g(x) · p(x).'},
{n:'Linealidad',f:'E[aX + bY + c] = a · E[X] + b · E[Y] + c',d:'No exige independencia.'},
{n:'Varianza',f:'Var(X) = E[(X − μ)^{2}] = E[X^{2}] − μ^{2}',d:'La segunda forma suele ser más cómoda. La desviación típica es su raíz.'},
{n:'Propiedades de la varianza',f:'Var(aX + c) = a^{2} · Var(X); Var(X + Y) = Var(X) + Var(Y) si X e Y son independientes',d:'Sumar una constante no cambia la dispersión.'}],
ejemplo:{t:'¿Compensa la garantía?',p:[
'Compras un portátil. La probabilidad de una avería pequeña, que cuesta 100 euros, es 0,10. La de una grande, de 400 euros, es 0,05. La garantía ampliada cuesta 45 euros y cubre todo.',
'Sea X el gasto en reparaciones sin garantía. Suponemos que como mucho hay una avería.'],
traza:{cab:['Valor x','p(x)','x · p(x)','x^{2} · p(x)'],filas:[['0','0,85','0','0'],['100','0,10','10','1.000'],['400','0,05','20','8.000'],['Suma','1','E[X] = 30','E[X^{2}] = 9.000']]},
fin:['De media gastarías 30 euros, así que la garantía cuesta 15 más de lo que ahorra. La varianza es 9.000 − 30^{2} = 8.100 y la desviación típica, 90 euros.','Con la media sola, no compensa. Si un gasto imprevisto de 400 euros te pondría en un apuro, pagar 15 euros de más por evitar ese riesgo puede ser razonable. La esperanza informa la decisión y no la toma por ti.','Para una empresa con 1.000 portátiles es distinto: su gasto total rondará los 30.000 euros con poca variación relativa. No necesita la garantía.']},
codigo:[{t:'Trabajar con distribuciones',p:['Una distribución es un diccionario de valor a probabilidad. Para que las cuentas sean exactas se usan recuentos enteros y se divide al final.'],
src:String.raw`import math
from itertools import permutations

def esperanza(d, g=lambda x: x):
    total = sum(d.values())
    return sum(g(x) * n for x, n in d.items()) / total

def varianza(d):
    return esperanza(d, lambda x: x * x) - esperanza(d) ** 2

def suma(a, b):
    # Distribución de la suma de dos variables independientes
    r = {}
    for x, n in a.items():
        for y, m in b.items():
            r[x + y] = r.get(x + y, 0) + n * m
    return r

dado = {x: 1 for x in range(1, 7)}
dos = suma(dado, dado)
print("dos dados:", dos)
for nombre, d in [("un dado", dado), ("dos dados", dos), ("portátil", {0: 85, 100: 10, 400: 5})]:
    print(f"{nombre:<10} E = {esperanza(d):<6.2f} Var = {varianza(d):<8.2f} desv. = {math.sqrt(varianza(d)):.2f}")

# Abrigos: cuántas personas reciben el suyo, contando todos los repartos
for n in [3, 5, 7]:
    repartos = list(permutations(range(n)))
    aciertos = sum(sum(p[i] == i for i in range(n)) for p in repartos)
    print(f"{n} abrigos: media de aciertos {aciertos / len(repartos):.2f}")`,
observa:['La esperanza y la varianza de dos dados son el doble que las de uno. La desviación típica, no: se multiplica por √2.']}],
ejercicios:[
{p:'Un juego paga 12 euros si sale un 6 en un dado y 0 en otro caso. Cuesta 3 euros jugar. ¿Cuál es la ganancia esperada por partida?',r:-1,u:'euros',pista:'Calcula el premio medio y resta el precio.',sol:'12/6 = 2, y 2 − 3 = −1. Pierdes un euro de media por partida.',py:'print(12/6-3)'},
{p:'X vale 2 con probabilidad 0,3 y 10 con probabilidad 0,7. ¿Cuánto vale su varianza?',r:13.44,tol:0.01,u:'',pista:'Calcula E[X] y E[X^{2}].',sol:'E[X] = 7,6. E[X^{2}] = 1,2 + 70 = 71,2. Var = 71,2 − 57,76 = 13,44.',py:'print(4*.3+100*.7-(2*.3+10*.7)**2)'},
{p:'Una web tiene 500 enlaces y cada uno está roto con probabilidad 0,03. ¿Cuántos enlaces rotos hay de media?',r:15,u:'enlaces',pista:'Una variable indicadora por enlace.',sol:'500 · 0,03 = 15. Vale aunque los fallos estén relacionados, porque la linealidad no pide independencia.',py:'print(500*.03)'}],
reto:{t:'La mejor opción según su media',p:['Escribe `mejor(opciones)`. `opciones` es un diccionario de nombre a lista de parejas `(ganancia, probabilidad)`. Devuelve el nombre de la opción con mayor esperanza. En caso de empate, la de menor varianza. Ignora las opciones cuyas probabilidades no sumen 1 (con un margen de 0,000001). Si no queda ninguna, `None`.','Al comparar decimales, considera empate una diferencia menor que 0,000001.'],
plantilla:String.raw`def mejor(opciones):
    elegida = None
    # Calcula media y varianza de cada opción válida
    return elegida`,
solucion:String.raw`def mejor(opciones):
    eps = 0.000001
    elegida, m0, v0 = None, 0, 0
    for nombre, casos in opciones.items():
        if abs(sum(p for _, p in casos) - 1) > eps:
            continue
        m = sum(x * p for x, p in casos)
        v = sum(x * x * p for x, p in casos) - m * m
        if elegida is None or m > m0 + eps or (abs(m - m0) <= eps and v < v0):
            elegida, m0, v0 = nombre, m, v
    return elegida`,
casos:[['mejor({"seguro": [(10, 1)], "sorteo": [(1000, 0.01), (0, 0.99)]})','"seguro"'],['mejor({"a": [(5, 0.5), (0, 0.5)], "b": [(4, 1)]})','"b"'],['mejor({"mal": [(100, 0.5)], "bien": [(1, 1)]})','"bien"'],['mejor({})','None'],['mejor({"x": [(-5, 1)], "y": [(-3, 0.5), (-4, 0.5)]})','"y"']],
comentario:'El tercer caso evita una trampa habitual: una opción a la que le falta un resultado parece mejor de lo que es. Validar que las probabilidades sumen 1 detecta ese olvido.'},
practica:['En el análisis de algoritmos, el coste medio es una esperanza. Con una indicadora por cada pareja de elementos se demuestra que la ordenación rápida con pivote al azar hace unas 2n · ln n comparaciones de media.','Para comparar proyectos con incertidumbre, escribe los escenarios, sus probabilidades y sus resultados. Aunque las cifras sean aproximadas, obliga a decir en voz alta qué se está suponiendo.','El modelo que entrenas en aprendizaje automático minimiza una esperanza: el error medio sobre datos que todavía no ha visto. Como no se puede calcular, se estima con una muestra.'],
errores:[
['Tomar la esperanza por el valor más probable','La esperanza de un dado es 3,5 y nunca sale. El valor más probable es la moda.'],
['Sumar varianzas de variables que dependen','Si Y = X, Var(X + Y) = Var(2X) = 4 · Var(X), y no 2 · Var(X).'],
['Sumar desviaciones típicas','Las que se suman, con independencia, son las varianzas. Después se saca la raíz.'],
['Creer que E[X^{2}] es E[X]^{2}','La diferencia entre las dos es justo la varianza, y solo es cero si X no varía.']],
test:[
['¿Cuál es la esperanza de la suma de tres dados?',['9','10,5','18'],1,'3 · 3,5 = 10,5, por linealidad.'],
['X tiene varianza 4. ¿Qué varianza tiene 3X + 5?',['36','17','12'],0,'El 5 no influye y el 3 sale al cuadrado: 9 · 4.'],
['Dos inversiones tienen la misma esperanza y distinta varianza. ¿Qué sabes?',['Que son equivalentes','Que una es más arriesgada','Que una da más a la larga'],1,'La media a largo plazo es igual y la variación de cada resultado no.'],
['¿Cuándo es cierto E[X + Y] = E[X] + E[Y]?',['Siempre que existan las esperanzas','Solo si son independientes','Solo si son discretas'],0,'La linealidad no necesita independencia.'],
['Una tabla de probabilidades suma 1,2. ¿Qué indica?',['Que la variable es continua','Que está mal construida','Que la esperanza es mayor que 1'],1,'La suma tiene que ser exactamente 1.']],
fuentes:[['OpenStax · Variables aleatorias discretas: repaso del capítulo','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/4-repaso-del-capitulo'],['Wikipedia · Variable aleatoria','https://es.wikipedia.org/wiki/Variable_aleatoria']]
})

ampliar('04.05',{
minutos:65,
clave:'Una distribución es un modelo de cómo se reparte el azar. Reconocer la situación, contar éxitos, esperar al primero o sumar muchos efectos pequeños, te da la fórmula hecha. Lo difícil es comprobar que las condiciones se cumplen.',
objetivos:['Elegir entre binomial, geométrica, Poisson, uniforme y normal según el problema.','Calcular probabilidades binomiales y de Poisson.','Tipificar un valor y usar la regla del 68, 95 y 99,7.','Explicar qué dice el teorema central del límite y qué no.'],
requiere:['04.04','03.06'],
abre:['04.07','04.08','04.10'],
desarrollo:[
{t:'Problemas que se repiten',p:[
'¿Cuántos de 20 correos rebotan? ¿Cuántos de 10 paquetes se pierden? ¿Cuántos de 12 clientes compran? Son la misma pregunta: contar éxitos en intentos iguales e independientes. Se resuelve una vez y se reutiliza.',
'Eso es una **distribución** con nombre: un molde con uno o dos parámetros. Usarla exige comprobar que tu caso encaja.']},
{t:'Contar éxitos: binomial',p:[
'Hay n intentos, cada uno sale bien con probabilidad p, y no se influyen. La probabilidad de exactamente k éxitos tiene dos partes: la de un orden concreto, p^{k}(1 − p)^{n−k}, y cuántos órdenes hay, C(n, k), que es lo que contaste en [[03.06]].',
'Con 3 intentos y p = 0,5, dos éxitos: C(3, 2) · 0,125 = 0,375. Los tres órdenes son EEF, EFE y FEE.',
'De media hay n · p éxitos, por linealidad. La varianza es n · p · (1 − p).']},
{t:'Esperar y llegar: geométrica y Poisson',p:[
'La **geométrica** responde a «¿en qué intento llega el primer éxito?». De media, en el 1/p. Si algo ocurre el 1 % de las veces, hay que esperar unos 100 intentos.',
'La **Poisson** cuenta sucesos en un intervalo cuando llegan de forma independiente y a un ritmo medio constante λ: llamadas por hora, errores por día. También aproxima bien una binomial con muchos intentos y probabilidad pequeña.',
'Que la media sea 4 llamadas por hora no impide que en alguna lleguen 9. Con Poisson puedes calcular cada cuánto pasa y decidir cuánta gente hace falta.']},
{t:'La curva de campana: normal',p:[
'Cuando un valor es la suma de muchos efectos pequeños e independientes, su distribución se parece a una campana simétrica, la **normal**. La definen la media μ y la desviación típica σ.',
{figura:`<svg viewBox="0 0 560 230" role="img" aria-label="Curva normal con las bandas de una y dos desviaciones típicas"><path d="${(()=>{const y=z=>(185-150*Math.exp(-z*z/2)).toFixed(1),banda=(a,b)=>'M'+(280+a*75)+' 185'+Array.from({length:41},(_,i)=>{const z=a+(b-a)*i/40;return 'L'+(280+z*75).toFixed(1)+' '+y(z)}).join('')+'L'+(280+b*75)+' 185Z';return banda(-2,2)})()}" fill="#d7f3e4"/><path d="${(()=>'M205 185'+Array.from({length:41},(_,i)=>{const z=-1+i/20;return 'L'+(280+z*75).toFixed(1)+' '+(185-150*Math.exp(-z*z/2)).toFixed(1)}).join('')+'L355 185Z')()}" fill="#7ccfa8"/><path d="${Array.from({length:101},(_,i)=>{const z=-3.4+i*.068;return (i?'L':'M')+(280+z*75).toFixed(1)+' '+(185-150*Math.exp(-z*z/2)).toFixed(1)}).join('')}" fill="none" stroke="#0e6e62" stroke-width="3"/><path d="M20 185H540" stroke="#8fa8a0" stroke-width="2"/>${[['μ − 2σ',130],['μ − σ',205],['μ',280],['μ + σ',355],['μ + 2σ',430]].map(([t,x])=>`<text x="${x}" y="208" text-anchor="middle" fill="#10312b" font-size="13">${t}</text>`).join('')}<text x="280" y="140" text-anchor="middle" fill="#10312b">68 %</text></svg>`,pie:'La zona oscura contiene alrededor del 68 % de los casos. Con la clara llega al 95 %. Entre μ − 3σ y μ + 3σ está el 99,7 %.'},
'Como es continua, la probabilidad de un valor exacto es cero. Se pregunta por intervalos, que son áreas bajo la curva.',
'Para comparar valores de escalas distintas se **tipifica**: z = (x − μ)/σ dice a cuántas desviaciones de la media está. Un 7 en un examen con media 5 y desviación 1 (z = 2) es mejor resultado relativo que un 8 con media 7 y desviación 2 (z = 0,5).']},
{t:'El teorema central del límite',p:[
'La suma o la media de muchas variables independientes con la misma distribución y varianza finita se aproxima a una normal, aunque las originales no se parezcan nada a una campana. Un dado es plano. La suma de dos es un triángulo. La de diez ya es casi una campana.',
'No dice que todos los datos sean normales. Los sueldos, los tamaños de archivo o las visitas a páginas tienen colas muy largas. Usar una normal ahí lleva a creer imposibles cosas que pasan cada mes.']}
],
formal:[
{n:'Binomial B(n, p)',f:'P(X = k) = C(n, k) · p^{k} · (1 − p)^{n−k}',d:'Media n·p y varianza n·p·(1 − p). Exige n fijo, p constante e independencia.'},
{n:'Geométrica',f:'P(X = k) = (1 − p)^{k−1} · p, con k = 1, 2, 3…',d:'Media 1/p. No tiene memoria: haber esperado no acerca el éxito.'},
{n:'Poisson(λ)',f:'P(X = k) = e^{−λ} · λ^{k} / k!',d:'Media y varianza iguales a λ. Aproxima B(n, p) con λ = n·p si n es grande y p pequeña.'},
{n:'Uniforme en [a, b]',f:'P(c ≤ X ≤ d) = (d − c)/(b − a), con a ≤ c ≤ d ≤ b',d:'Todos los tramos de igual longitud tienen la misma probabilidad. Media (a + b)/2.'},
{n:'Normal N(μ, σ)',f:'f(x) = e^{−(x−μ)²/(2σ²)} / (σ√(2π)); z = (x − μ)/σ',d:'f es una densidad, no una probabilidad. Las áreas se calculan con un programa.'}],
ejemplo:{t:'Diez servidores, ¿cuántos caen?',p:[
'Hay 10 servidores independientes y cada uno falla en un mes con probabilidad 0,1. ¿Qué probabilidad hay de que fallen más de 2?',
'Es una binomial con n = 10 y p = 0,1. Es más corto calcular 0, 1 y 2 y restar.'],
traza:{cab:['k','C(10, k)','p^{k} · (1 − p)^{10−k}','P(X = k)','Acumulada'],filas:[['0','1','0,34868','0,3487','0,3487'],['1','10','0,03874','0,3874','0,7361'],['2','45','0,00430','0,1937','0,9298']]},
fin:['P(X > 2) = 1 − 0,9298 ≈ 0,070, un 7 %. Más o menos un mes de cada catorce.','Con la aproximación de Poisson, λ = 1: e^{−1}(1 + 1 + 0,5) ≈ 0,920 y queda un 8 %. No está mal para tan pocos intentos.','La hipótesis más débil es la independencia. Si comparten alimentación eléctrica o la misma actualización defectuosa, los fallos llegan juntos y este 7 % es demasiado optimista.']},
codigo:[{t:'Tres modelos y una suma de dados',p:['El programa calcula probabilidades exactas y enseña cómo aparece la campana al sumar dados.'],
src:String.raw`import math

def comb(n, k):
    r = 1
    for i in range(k):
        r = r * (n - i) // (i + 1)
    return r

def binomial(k, n, p):
    return comb(n, k) * p ** k * (1 - p) ** (n - k)

def poisson(k, l):
    return math.exp(-l) * l ** k / math.factorial(k)

print(" k  B(10,0.1)  B(1000,0.001)  Poisson(1)")
for k in range(4):
    print(f"{k:>2} {binomial(k, 10, 0.1):>10.4f} {binomial(k, 1000, 0.001):>14.4f} {poisson(k, 1):>11.4f}")

print("Más de 8 llamadas con media 4:", f"{1 - sum(poisson(k, 4) for k in range(9)):.4f}")

def normal_acumulada(z):
    # Área a la izquierda de z, sumando rectángulos finos desde -8
    n = 2000
    h = (z + 8) / n
    return sum(math.exp(-(-8 + (i + 0.5) * h) ** 2 / 2) for i in range(n)) * h / math.sqrt(2 * math.pi)

for z in [1, 2, 3]:
    print(f"entre -{z} y {z}: {normal_acumulada(z) - normal_acumulada(-z):.4f}")

sumas = {0: 1}
for _ in range(4):
    nuevas = {}
    for s, c in sumas.items():
        for d in range(1, 7):
            nuevas[s + d] = nuevas.get(s + d, 0) + c
    sumas = nuevas
print("Suma de 4 dados")
for s in range(4, 25, 2):
    print(f"{s:>3} {'#' * (sumas[s] // 5)}")`,
observa:['Con 1.000 intentos y p = 0,001, la binomial y la Poisson son casi iguales. Con 10 y 0,1 se parecen algo menos.','Cuatro dados bastan para que la forma de campana sea evidente.']}],
ejercicios:[
{p:'Un test tiene 5 preguntas con 4 opciones cada una y respondes al azar. ¿Qué probabilidad hay de acertar exactamente 2? Usa tres decimales.',r:0.264,tol:0.0006,u:'',pista:'n = 5, p = 0,25.',sol:'C(5, 2) · 0,25^{2} · 0,75^{3} = 10 · 0,0625 · 0,421875 ≈ 0,264.',py:'print(10*.25**2*.75**3)'},
{p:'Llegan de media 3 errores al día, según una Poisson. ¿Qué probabilidad hay de un día sin errores? Usa tres decimales.',r:0.05,tol:0.0006,u:'',pista:'k = 0, y tanto λ^{0} como 0! valen 1.',sol:'e^{−3} ≈ 0,050. Más o menos un día de cada veinte.',py:'import math\nprint(math.exp(-3))'},
{p:'La duración de una batería es normal con media 10 horas y desviación 0,5. ¿Qué porcentaje dura más de 11 horas, según la regla del 95 %?',r:2.5,tol:0.25,u:'%',pista:'¿A cuántas desviaciones está 11?',sol:'z = 2. Fuera de ±2 queda alrededor del 5 %, la mitad a cada lado: 2,5 %. El valor más exacto es 2,3 %.',py:'from statistics import NormalDist\nprint(100*(1-NormalDist(10,.5).cdf(11)))'}],
reto:{t:'¿Cuántas personas hacen falta en el turno?',p:['Las llamadas de una hora siguen una Poisson de media `media` y cada persona atiende una. Escribe `plantilla(media, objetivo)`: el menor número de personas k tal que la probabilidad de recibir k llamadas o menos sea al menos `objetivo`.'],
plantilla:String.raw`import math

def plantilla(media, objetivo):
    k = 0
    # Acumula P(X = 0), P(X = 1)... hasta llegar al objetivo
    return None`,
solucion:String.raw`import math

def plantilla(media, objetivo):
    k = 0
    p = math.exp(-media)
    acumulada = p
    while acumulada < objetivo:
        k += 1
        p = p * media / k
        acumulada += p
    return k`,
casos:[['plantilla(4, 0.95)','8'],['plantilla(4, 0.5)','4'],['plantilla(1, 0.99)','4'],['plantilla(0, 0.99)','0'],['plantilla(20, 0.9)','26'],['plantilla(0.1, 0.9)','0']],
comentario:'Cada probabilidad se obtiene de la anterior multiplicando por media/k, sin calcular factoriales. Con media 4 hacen falta 8 personas para cubrir el 95 % de las horas: el doble de la media.'},
practica:['Antes de usar un modelo, busca la hipótesis más débil. Suele ser la independencia. Las visitas a una web llegan a rachas cuando alguien la enlaza, y la Poisson se queda corta.','Compara la varianza con la media en datos de recuentos. En una Poisson son iguales. Si la varianza es mucho mayor, hay rachas o mezcla de grupos y necesitas otro modelo.','No uses la regla de las tres desviaciones para detectar anomalías sin mirar la forma. Con colas largas, algo «imposible» según la normal puede ocurrir cada semana.'],
errores:[
['Olvidar el número combinatorio','p^{k}(1 − p)^{n−k} es la probabilidad de un orden concreto. Hay que multiplicar por cuántos hay.'],
['Suponer normal todo lo que se mide','El teorema central habla de sumas y medias, no de los datos sueltos.'],
['Pedir P(X = 11) en una continua','Es 0. Hay que preguntar por un intervalo, como «entre 10,95 y 11,05».'],
['Aplicar la binomial sin reposición','Al sacar 5 cartas de 40, la probabilidad cambia con cada una. La binomial solo sirve como aproximación si la población es mucho mayor que la muestra.']],
test:[
['Cuentas cuántos de 50 usuarios pulsan un botón, con la misma probabilidad y sin influirse. ¿Qué modelo usas?',['Binomial','Geométrica','Normal exacta'],0,'Número fijo de intentos independientes y dos resultados posibles.'],
['Un suceso tiene probabilidad 0,05 por intento. ¿Cuántos intentos esperas de media hasta el primero?',['5','20','95'],1,'1/0,05 = 20.'],
['¿Qué porcentaje aproximado queda a menos de una desviación típica de la media en una normal?',['50 %','68 %','95 %'],1,'El 95 % corresponde a dos desviaciones.'],
['¿Qué afirma el teorema central del límite?',['Que cualquier variable se vuelve normal cuando se reúnen muchos datos','Que la media de muchas variables independientes es aproximadamente normal','Que la media y la mediana coinciden en muestras grandes'],1,'Con más datos ves mejor la forma original, que puede no ser una campana.'],
['Una Poisson tiene media 9. ¿Cuál es su desviación típica?',['9','4,5','3'],2,'La varianza es igual a la media, y la raíz de 9 es 3.']],
fuentes:[['OpenStax · Variables aleatorias discretas: repaso de fórmulas','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/4-repaso-de-formulas'],['Wikipedia · Distribución binomial','https://es.wikipedia.org/wiki/Distribuci%C3%B3n_binomial'],['Wikipedia · Distribución normal','https://es.wikipedia.org/wiki/Distribuci%C3%B3n_normal']]
})

ampliar('04.06',{
minutos:55,
clave:'Una muestra pequeña y bien elegida dice más que una enorme y torcida. Añadir datos reduce el azar, pero no corrige el sesgo: si preguntas a quien no debes, preguntar a más gente solo te da más seguridad en la respuesta equivocada.',
objetivos:['Distinguir población, marco de muestreo y muestra.','Comparar muestreo aleatorio simple, estratificado y por conglomerados.','Identificar sesgos de selección, de no respuesta y de supervivencia.','Corregir una muestra desequilibrada con pesos y reconocer sus límites.'],
requiere:['04.01','04.02'],
abre:['04.07','20.10','21.02'],
desarrollo:[
{t:'Diez millones de papeletas y un fracaso',p:[
'En 1936, la revista Literary Digest envió unos diez millones de papeletas para predecir las elecciones de Estados Unidos. Recibió cerca de 2,4 millones y anunció que Landon ganaría con el 57 % de los votos. Roosevelt arrasó.',
'Había preguntado a sus lectores y a personas sacadas de listas que tendían a incluir a gente con más dinero. Además, solo respondió quien quiso. Con 2,4 millones de respuestas, el error por azar era insignificante. El problema era a quién se había preguntado y quién contestó.']},
{t:'Población, marco y muestra',p:[
'La **población** es el grupo del que quieres saber algo. El **marco** es la lista de la que puedes elegir. La **muestra** es a quien finalmente mides. En cada paso se puede perder gente de forma no casual.',
'Quieres conocer la opinión de los clientes (población), tienes los correos de quienes se registraron (marco) y contestan 200 (muestra). Quien compró sin registrarse no puede aparecer, por muchos correos que mandes.']},
{t:'Cómo elegir bien',p:[
{lista:['**Aleatorio simple**: todas las muestras del mismo tamaño tienen la misma probabilidad. Es la referencia.','**Estratificado**: divides en grupos conocidos, como regiones, y sorteas dentro de cada uno. Garantiza que estén todos y suele ser más preciso.','**Por conglomerados**: sorteas grupos enteros, como 20 colegios, y mides a todos sus miembros. Es más barato y suele ser menos preciso, porque la gente de un mismo colegio se parece.','**De conveniencia**: preguntas a quien tienes a mano. Es rápido y no hay forma de calcular su error.']},
'Si la población es mucho mayor que la muestra, su tamaño casi no importa. Mil personas bien sorteadas informan parecido de una ciudad de un millón que de un país de cincuenta. Para probar una sopa basta una cucharada, siempre que esté bien removida.']},
{t:'Catálogo de sesgos',p:[
{tabla:{cab:['Sesgo','Qué pasa','Ejemplo'],filas:[['De selección','Unos tienen más probabilidad de entrar que otros','Encuestar sobre transporte en una estación de tren'],['De no respuesta','Quien contesta es distinto de quien no','Solo opinan los muy contentos y los muy enfadados'],['De supervivencia','Solo ves los casos que llegaron al final','Estudiar empresas de éxito para saber cómo triunfar'],['De tamaño','Los grupos grandes aparecen de más','Preguntar a alumnos por el tamaño de su clase'],['De medida','La pregunta empuja la respuesta','«¿Está a favor de la necesaria reforma?»']]}},
'En la Segunda Guerra Mundial, el estadístico Abraham Wald estudió los impactos en los aviones que volvían de sus misiones. La lección que se suele extraer es contraintuitiva: hay que reforzar las zonas donde **no** se ven impactos, porque los aviones alcanzados ahí no volvieron.']},
{t:'Una variable escondida puede darle la vuelta a todo',p:[
'Al mezclar grupos de tamaño distinto, una tendencia puede invertirse. Es la **paradoja de Simpson**, que verás con datos reales en el ejemplo.',
'Conviene separar dos usos del azar. **Sortear a quién mides** permite generalizar a la población. **Sortear qué recibe cada uno**, como en un experimento, permite hablar de causas, porque reparte por igual las diferencias escondidas. Una cosa no sustituye a la otra.']}
],
formal:[
{n:'Error total',f:'error cuadrático medio = sesgo^{2} + varianza',d:'Aumentar n reduce la varianza. El sesgo se queda igual.'},
{n:'Error típico de una media',f:'EE = σ / √n',d:'Con muestreo aleatorio simple y población mucho mayor que la muestra. Para reducirlo a la mitad hacen falta cuatro veces más datos.'},
{n:'Media estratificada',f:'x̄_{est} = Σ_{h} W_{h} · x̄_{h}, con W_{h} = N_{h}/N',d:'W_{h} es el peso del grupo h en la población y x̄_{h} la media de la muestra en ese grupo.'},
{n:'Peso de una respuesta',f:'w_{h} = (proporción en la población) / (proporción en la muestra)',d:'Un grupo con la mitad de presencia de la que le toca cuenta el doble.'}],
ejemplo:{t:'El tratamiento que gana dos veces y pierde en total',p:[
'Un estudio publicado en 1986 comparó dos tratamientos para las piedras en el riñón. Estos son los éxitos según el tamaño de la piedra.'],
traza:{cab:['Grupo','Tratamiento A','Tratamiento B','Gana'],filas:[['Piedras pequeñas','81 de 87 (93 %)','234 de 270 (87 %)','A'],['Piedras grandes','192 de 263 (73 %)','55 de 80 (69 %)','A'],['Todas juntas','273 de 350 (78 %)','289 de 350 (83 %)','B']]},
fin:['A es mejor con piedras pequeñas y también con las grandes, pero B parece mejor en conjunto. No hay ningún error de cálculo.','La explicación está en el reparto. A se aplicó sobre todo a piedras grandes, que son más difíciles: 263 de 350. B, a las pequeñas: 270 de 350. La media global de A carga con los casos difíciles.','¿Qué cifra vale? Para decidir el tratamiento de una persona, la de su grupo. El tamaño de la piedra influyó en qué tratamiento se eligió y también en el resultado, y hay que separarlo. En otros problemas puede ser al revés: hay que pensar en las causas, no solo en la tabla.']},
codigo:[{t:'Mucha gente mal elegida contra poca bien elegida',p:['En una ciudad imaginaria, el 30 % es joven y apoya una medida en un 80 %. El resto la apoya en un 40 %. El programa usa su propio generador de azar para que siempre salga lo mismo.'],
src:String.raw`class Azar:
    def __init__(self, semilla):
        self.x = semilla
    def u(self):
        self.x = self.x * 16807 % 2147483647
        return self.x / 2147483647

azar = Azar(2024)

def persona(prob_joven):
    joven = azar.u() < prob_joven
    apoya = azar.u() < (0.8 if joven else 0.4)
    return joven, apoya

def encuesta(n, prob_joven):
    gente = [persona(prob_joven) for _ in range(n)]
    return gente, sum(a for _, a in gente) / n

real = 0.3 * 0.8 + 0.7 * 0.4
print(f"apoyo real: {real:.3f}")
for n in [100, 1000, 10000]:
    print(f"al azar, n = {n:<6} {encuesta(n, 0.3)[1]:.3f}")
for n in [100, 1000, 10000]:
    print(f"en la universidad, n = {n:<6} {encuesta(n, 0.9)[1]:.3f}")

# Corregir con pesos la muestra de la universidad
gente, bruto = encuesta(10000, 0.9)
j = [a for es_joven, a in gente if es_joven]
m = [a for es_joven, a in gente if not es_joven]
print(f"corregida con pesos: {0.3 * sum(j) / len(j) + 0.7 * sum(m) / len(m):.3f}")`,
observa:['La encuesta sesgada se estabiliza al crecer, pero alrededor de 0,76. Cien personas al azar se acercan más que diez mil mal elegidas.','Los pesos arreglan el resultado porque aquí la edad es la única diferencia. Si los mayores que van a la universidad pensaran distinto que los demás mayores, los pesos no lo arreglarían.']}],
ejercicios:[
{p:'Una población es 40 % rural y 60 % urbana. En tu muestra, el 25 % es rural. ¿Qué peso debe llevar cada respuesta rural?',r:1.6,tol:0.001,u:'',pista:'Divide lo que debería haber entre lo que hay.',sol:'0,40/0,25 = 1,6. Cada respuesta urbana pesa 0,60/0,75 = 0,8.',py:'print(.40/.25)'},
{p:'Un centro tiene una clase de 10 alumnos y otra de 90. Si preguntas a todos los alumnos el tamaño de su clase, ¿qué media obtienes?',r:82,u:'alumnos',pista:'Noventa personas responden 90.',sol:'(10 · 10 + 90 · 90)/100 = 82. La media por clase es 50. Las dos son correctas y responden a preguntas distintas.',py:'print((10*10+90*90)/100)'},
{p:'Con 400 respuestas el error típico es de 2 puntos. ¿Cuántas necesitas para que sea de 0,5 puntos?',r:6400,u:'respuestas',pista:'Tiene que ser cuatro veces menor.',sol:'El error baja con la raíz de n. Para dividirlo entre 4 hay que multiplicar n por 16: 6.400.',py:'print(400*(2/.5)**2)'}],
reto:{t:'Media corregida por grupos',p:['Escribe `ponderada(respuestas, poblacion)`. `respuestas` es una lista de parejas `(grupo, valor)` y `poblacion` un diccionario con la proporción real de cada grupo. Devuelve la media estratificada, redondeada a 4 decimales. Si algún grupo de la población con proporción mayor que 0 no tiene respuestas, devuelve `None`: no se puede corregir lo que no se ha medido.'],
plantilla:String.raw`def ponderada(respuestas, poblacion):
    # Media de cada grupo y después suma con los pesos de la población
    pass`,
solucion:String.raw`def ponderada(respuestas, poblacion):
    suma, n = {}, {}
    for grupo, valor in respuestas:
        suma[grupo] = suma.get(grupo, 0) + valor
        n[grupo] = n.get(grupo, 0) + 1
    total = 0
    for grupo, peso in poblacion.items():
        if peso == 0:
            continue
        if grupo not in n:
            return None
        total += peso * suma[grupo] / n[grupo]
    return round(total, 4)`,
casos:[['ponderada([("j", 1), ("j", 1), ("j", 0), ("j", 1), ("m", 0)], {"j": 0.4, "m": 0.6})','0.3'],['ponderada([("a", 10), ("b", 20)], {"a": 0.5, "b": 0.5})','15'],['ponderada([("a", 10)], {"a": 0.5, "b": 0.5})','None'],['ponderada([("a", 10)], {"a": 1, "b": 0})','10'],['ponderada([], {"a": 1})','None']],
comentario:'En el primer caso, todo el grupo m está representado por una sola persona que cuenta como el 60 %. El cálculo es correcto y su precisión es malísima. Los pesos reducen sesgo a cambio de más variabilidad.'},
practica:['Al recibir un conjunto de datos, pregunta cómo llegó cada fila hasta ahí y quién no pudo llegar. Los registros de una app solo contienen a quien la instaló. Las valoraciones, a quien se molestó en escribir.','En aprendizaje automático, un modelo entrenado con datos de un hospital puede fallar en otro. Es un sesgo de selección con otro nombre.','Al publicar una encuesta, indica a quién se preguntó, cómo se eligió, cuántas personas contestaron y cuántas no. Un tamaño de muestra sin esa información no permite valorar nada.'],
errores:[
['Pensar que más datos lo arreglan todo','Reducen el azar. Un sesgo de 20 puntos sigue siendo de 20 puntos con un millón de respuestas.'],
['Creer que aleatorio es «sin pensar»','Preguntar a quien pasa por la calle no es un muestreo aleatorio. Hace falta una lista y un sorteo con probabilidades conocidas.'],
['Exigir un porcentaje fijo de la población','No hay que encuestar «al menos al 10 %». Con poblaciones grandes cuenta el número absoluto.'],
['Comparar totales de grupos mezclados','Antes de comparar porcentajes globales, mira si los grupos se reparten igual en los dos lados.']],
test:[
['¿Qué reduce aumentar el tamaño de una muestra aleatoria?',['El sesgo','La variación debida al azar','Las preguntas mal formuladas'],1,'El sesgo depende de cómo se elige y de cómo se mide.'],
['Estudias la vida útil de una marca mirando solo coches que aún circulan. ¿Qué sesgo hay?',['De supervivencia','De no respuesta','Ninguno'],0,'Los que se averiaron pronto ya no están para contarlo.'],
['Quieres asegurar que cada comunidad autónoma esté representada. ¿Qué muestreo usas?',['De conveniencia','Estratificado','Por conglomerados con 3 comunidades'],1,'Se sortea dentro de cada comunidad, así que todas aparecen.'],
['En una tabla, A gana en cada grupo y B gana en total. ¿Qué ha pasado?',['Que la muestra es demasiado pequeña para que cuadren los totales','Que los grupos se reparten de forma distinta entre A y B','Que alguien ha sumado mal una de las filas'],1,'Es la paradoja de Simpson.'],
['¿Qué permite hablar de causa y efecto?',['Reunir una muestra muy grande de participantes','Repartir al azar qué recibe cada participante','Ponderar los resultados por edad'],1,'El sorteo equilibra, de media, todas las demás diferencias entre los grupos.']],
fuentes:[['Wikipedia · Sesgo muestral','https://es.wikipedia.org/wiki/Sesgo_muestral'],['Wikipedia · Paradoja de Simpson','https://es.wikipedia.org/wiki/Paradoja_de_Simpson'],['Wikipedia · The Literary Digest (inglés)','https://en.wikipedia.org/wiki/The_Literary_Digest'],['OpenStax · Muestreo y datos: repaso del capítulo','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/1-repaso-del-capitulo']]
})

ampliar('04.07',{
minutos:60,
clave:'Una estimación sin margen de error dice menos de lo que parece. El intervalo de confianza añade un rango de valores compatibles con los datos. El 95 % describe lo a menudo que acierta el método, no la probabilidad de tu intervalo concreto.',
objetivos:['Construir un intervalo para una media y para una proporción.','Interpretar el nivel de confianza sin caer en la lectura habitual equivocada.','Calcular el tamaño de muestra para un margen dado.','Reconocer cuándo la fórmula sencilla no funciona.'],
requiere:['04.05','04.06'],
abre:['04.08','04.10','21.03'],
desarrollo:[
{t:'El 54 % ¿de cuántos?',p:[
'Una encuesta dice que el 54 % prefiere el diseño nuevo. Si preguntaron a 50 personas, otra encuesta igual podría haber dado un 45 % o un 62 %. Si preguntaron a 5.000, casi seguro habría salido entre un 52 % y un 56 %.',
'El 54 % es una **estimación puntual**. Lo que falta es cuánto variaría si repitieras el estudio con otras personas.']},
{t:'El error típico',p:[
'Imagina que repites la encuesta miles de veces. Cada una da un porcentaje. Esos porcentajes se reparten alrededor del valor real y, por el teorema central del límite, forman aproximadamente una campana.',
'La desviación típica de esa campana se llama **error típico**. No mide cómo varían las personas entre sí, sino cómo varía la estimación de una muestra a otra. Para una media es s/√n, y se puede calcular con una sola muestra.',
'La raíz cuadrada tiene un precio: para reducir el error a la mitad necesitas cuatro veces más datos.']},
{t:'Construir el intervalo',p:[
'En una normal, el 95 % de los valores queda a menos de 1,96 desviaciones del centro. Por tanto, en el 95 % de las muestras el valor real está a menos de 1,96 errores típicos de la estimación. El intervalo es: estimación ± 1,96 · error típico.',
'Con medias y pocos datos hay una incertidumbre más, porque la desviación típica también se ha estimado. Se corrige usando la distribución **t de Student**, algo más ancha. Con 10 datos el factor es 2,26, con 30 es 2,05 y con cientos ya es casi 1,96.']},
{t:'Qué significa el 95 %',p:[
{figura:`<svg viewBox="0 0 560 240" role="img" aria-label="Veinte intervalos de confianza, uno de los cuales no contiene el valor real"><path d="M280 12V222" stroke="#b4552d" stroke-width="2" stroke-dasharray="6 5"/>${[-20,35,8,-42,15,-5,52,-28,22,-12,95,3,-36,41,-18,28,-50,11,-8,30].map((c,i)=>{const f=Math.abs(c)>70;return `<path d="M${280+c-70} ${20+i*10}H${280+c+70}" stroke="${f?'#b4552d':'#0e6e62'}" stroke-width="3"/><circle cx="${280+c}" cy="${20+i*10}" r="3.5" fill="${f?'#b4552d':'#103b34'}"/>`}).join('')}<text x="290" y="234" fill="#b4552d" font-size="13">valor real</text></svg>`,pie:'Veinte muestras de la misma población. Diecinueve intervalos contienen el valor real y uno no. Quien lo ha obtenido no tiene forma de saberlo.'},
'El valor real es fijo, aunque no lo conozcas. Lo que cambia de una muestra a otra es el intervalo. El 95 % es la proporción de veces que el **procedimiento** acierta a largo plazo.',
'Decir «hay un 95 % de probabilidad de que el valor esté entre 51 y 57» no es lo que garantiza este método. Para afirmar algo así hace falta un enfoque bayesiano, con una probabilidad previa.',
'Más confianza exige un intervalo más ancho. Al 99 % el factor es 2,58. Un intervalo del 100 % iría de menos infinito a más infinito y no serviría de nada.']},
{t:'Lo que el margen no cuenta',p:[
'El margen solo incluye el azar del muestreo. No sabe nada de preguntas tendenciosas, de personas que no contestaron o de sensores mal calibrados. Un intervalo estrecho alrededor de un valor sesgado es una precisión engañosa.',
'La fórmula sencilla para proporciones falla cerca de 0 y de 1 o con muestras pequeñas. Si en 20 pruebas no hay ningún fallo, da un intervalo de 0 a 0, como si un fallo fuera imposible. El intervalo de Wilson, que programarás en el reto, se comporta mucho mejor.']}
],
formal:[
{n:'Error típico de la media',f:'EE = s / √n',d:'s es la desviación típica de la muestra. Exige observaciones independientes.'},
{n:'Intervalo para una media',f:'x̄ ± t_{n−1} · s/√n',d:'t_{n−1} es el valor de la t de Student con n − 1 grados de libertad. Pide datos aproximadamente normales o una muestra grande.'},
{n:'Intervalo sencillo para una proporción',f:'p̂ ± 1,96 · √(p̂(1 − p̂)/n)',d:'Aceptable cuando hay suficientes éxitos y fracasos, al menos unos 10 de cada.'},
{n:'Tamaño de muestra',f:'n ≥ 1,96^{2} · p(1 − p) / m^{2}',d:'m es el margen deseado. Con p = 0,5 se obtiene el caso más exigente.'},
{n:'Regla del tres',f:'0 fallos en n pruebas ⇒ la probabilidad de fallo es menor que 3/n, aproximadamente',d:'Es un límite con el 95 % de confianza, válido para n mayor que unas 30.'}],
ejemplo:{t:'¿Cuánto tarda la API?',p:[
'Mides 25 respuestas independientes. La media es 120 ms y la desviación típica 15 ms. ¿Qué puedes decir de la media real?',
'Con 24 grados de libertad, el factor t al 95 % es 2,064.'],
traza:{cab:['Paso','Cuenta','Resultado'],filas:[['Error típico','15/√25','3 ms'],['Margen al 95 %','2,064 · 3','6,2 ms'],['Intervalo','120 ± 6,2','de 113,8 a 126,2 ms'],['Con 100 medidas','1,984 · 15/√100','120 ± 3,0 ms'],['Al 99 % con 25','2,797 · 3','120 ± 8,4 ms']]},
fin:['El intervalo habla de la **media**, no de cada respuesta. Una petición concreta puede tardar 150 ms sin problema: la desviación típica es 15.','Si el objetivo es una media menor que 130 ms, todo el intervalo lo cumple. Si es menor que 125, los datos no permiten asegurarlo.','Los tiempos suelen tener una cola larga hacia la derecha. Con solo 25 medidas convendría mirar el histograma antes de fiarse de la t.']},
codigo:[{t:'Comprobar el 95 % simulando',p:['Como el valor real lo ponemos nosotros, se puede contar cuántos intervalos aciertan. Fíjate en lo que ocurre con una proporción pequeña y pocos datos.'],
src:String.raw`import math

class Azar:
    def __init__(self, semilla):
        self.x = semilla
    def u(self):
        self.x = self.x * 16807 % 2147483647
        return self.x / 2147483647

azar = Azar(7)

def sencillo(k, n, z=1.96):
    p = k / n
    m = z * math.sqrt(p * (1 - p) / n)
    return p - m, p + m

def cobertura(real, n, repeticiones=400):
    aciertos = 0
    for _ in range(repeticiones):
        k = sum(azar.u() < real for _ in range(n))
        a, b = sencillo(k, n)
        aciertos += a <= real <= b
    return aciertos / repeticiones

a, b = sencillo(540, 1000)
print(f"540 de 1000: de {a:.3f} a {b:.3f}")
a, b = sencillo(27, 50)
print(f"27 de 50:    de {a:.3f} a {b:.3f}")
print("Proporción de intervalos que contienen el valor real")
for real, n in [(0.5, 100), (0.3, 50), (0.05, 20)]:
    print(f"  p = {real:<5} n = {n:<4} {cobertura(real, n):.3f}")`,
observa:['Las dos primeras simulaciones quedan cerca de 0,95. La última se hunde: el intervalo sencillo promete un 95 % y cumple mucho menos. Las condiciones de una fórmula importan.']}],
ejercicios:[
{p:'En una muestra de 64 personas, la desviación típica es 12. ¿Cuál es el error típico de la media?',r:1.5,u:'',pista:'Divide entre la raíz de n.',sol:'12/8 = 1,5.',py:'print(12/64**.5)'},
{p:'¿A cuántas personas hay que encuestar como mínimo para un margen de ±3 puntos al 95 %, sin saber nada de p?',r:1068,tol:1,u:'personas',pista:'Usa p = 0,5 y m = 0,03. Redondea hacia arriba.',sol:'3,8416 · 0,25/0,0009 ≈ 1.067,1, así que 1.068. Por eso tantas encuestas tienen algo más de mil personas.',py:'import math\nprint(math.ceil(1.96**2*.25/.03**2))'},
{p:'Has hecho 300 pruebas sin ningún fallo. Según la regla del tres, ¿por debajo de qué porcentaje está la probabilidad de fallo?',r:1,u:'%',pista:'3/n.',sol:'3/300 = 1 %. Que no hayas visto fallos no demuestra que sean imposibles.',py:'print(100*3/300)'}],
reto:{t:'El intervalo de Wilson',p:['Escribe `wilson(k, n)` para k éxitos en n intentos, con z = 1,96. Con p = k/n:',{codigo:`centro = (p + z²/(2n)) / (1 + z²/n)
margen = z · √( p(1 − p)/n + z²/(4n²) ) / (1 + z²/n)`},'Devuelve la pareja de límites redondeada a 3 decimales. Si n es 0, devuelve `None`.'],
plantilla:String.raw`import math

def wilson(k, n):
    z = 1.96
    # Sigue la fórmula del enunciado
    return None if n == 0 else (0, 0)`,
solucion:String.raw`import math

def wilson(k, n):
    if n == 0:
        return None
    z = 1.96
    p = k / n
    d = 1 + z * z / n
    centro = (p + z * z / (2 * n)) / d
    margen = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return round(max(0, centro - margen), 3), round(min(1, centro + margen), 3)`,
casos:[['wilson(5, 10)','(0.237, 0.763)'],['wilson(540, 1000)','(0.509, 0.571)'],['wilson(0, 20)','(0, 0.161)'],['wilson(20, 20)','(0.839, 1)'],['wilson(0, 0)','None']],
comentario:'Con 0 fallos en 20 pruebas, el intervalo llega hasta el 16 %. Eso sí refleja lo poco que se sabe con 20 pruebas. Con 1.000 datos, el resultado casi coincide con la fórmula sencilla.'},
practica:['Al comparar dos versiones de una web, calcula el intervalo de la **diferencia**. Que los dos intervalos por separado se solapen un poco no demuestra que no haya diferencia.','Muestra el margen junto al dato. «4,6 estrellas» con 8 opiniones y con 8.000 no significan lo mismo, y ordenar productos por el límite inferior del intervalo evita que gane uno con una sola valoración de 5.','Si las medidas no son independientes, el margen sale demasiado pequeño. Diez mil peticiones de los mismos tres usuarios contienen mucha menos información de lo que parece.'],
errores:[
['Leer el 95 % como la proporción de datos','El intervalo no contiene al 95 % de las personas. Acota la media de la población.'],
['Usar la desviación típica en lugar del error típico','Falta dividir entre √n. Sale un intervalo enorme que describe a los individuos y no a la media.'],
['Pensar que el margen incluye los sesgos','Solo mide el azar del muestreo. Una mala muestra no mejora por tener un margen pequeño.'],
['Creer que doblar la muestra reduce el margen a la mitad','Lo divide entre √2, es decir, lo reduce un 29 %.']],
test:[
['¿Qué garantiza un procedimiento con el 95 % de confianza?',['Que al repetirlo muchas veces, cerca del 95 % de los intervalos contienen el valor real','Que el valor real está dentro de este intervalo concreto con una probabilidad de 0,95','Que el 95 % de los datos de la muestra queda dentro del intervalo'],0,'La garantía es sobre el método a largo plazo.'],
['Pasas del 95 % al 99 % de confianza con los mismos datos. ¿Qué hace el intervalo?',['Se estrecha','Se ensancha','No cambia'],1,'Para acertar más veces hay que abarcar más.'],
['Quieres un margen tres veces menor. ¿Cuántos datos necesitas?',['El triple','Seis veces más','Nueve veces más'],2,'El margen es proporcional a 1/√n.'],
['Con 12 datos, ¿por qué se usa t en vez de 1,96?',['Porque la desviación típica también es una estimación','Porque con pocos datos la media muestral ya no es una variable aleatoria','Porque da intervalos más estrechos con pocos datos'],0,'Con pocos datos, s puede alejarse bastante de σ, y el factor lo compensa siendo mayor.'],
['Una encuesta en la web de un club da un 90 % ± 1 %. ¿Qué te preocupa más?',['Que el margen es demasiado grande','Que solo votó quien quiso','Que falta un decimal'],1,'El margen es pequeño y no protege del sesgo de selección.']],
fuentes:[['OpenStax · La media de una población con la distribución t de Student','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/8-2-la-media-de-una-poblacion-utilizando-la-distribucion-t-de-student'],['OpenStax · Intervalos de confianza: repaso de fórmulas','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/8-repaso-de-formulas'],['Wikipedia · Intervalo de confianza','https://es.wikipedia.org/wiki/Intervalo_de_confianza']]
})

ampliar('04.08',{
minutos:65,
clave:'Un contraste pregunta si los datos serían raros en un mundo en el que no pasa nada especial. El valor p mide esa rareza. No dice si el efecto es grande, ni si es importante, ni qué probabilidad hay de que exista.',
objetivos:['Plantear hipótesis nula y alternativa antes de mirar los datos.','Calcular e interpretar un valor p.','Distinguir error de tipo I, de tipo II y potencia.','Detectar el problema de hacer muchos contrastes.'],
requiere:['04.05','04.07'],
abre:['04.09','21.03','20.10'],
desarrollo:[
{t:'¿Casualidad o algo más?',p:[
'Un amigo dice que su moneda está equilibrada. La lanzas 100 veces y salen 61 caras. No es 50, pero nadie espera 50 exactas. ¿Es una rareza normal o hay motivos para sospechar?',
'El razonamiento de un contraste es este: supongamos que la moneda es normal. ¿Con qué frecuencia veríamos un resultado tan alejado de 50 como este o más? Si casi nunca, empezamos a dudar de la suposición.']},
{t:'Las piezas del contraste',p:[
{lista:['**Hipótesis nula**, H_{0}: no hay efecto. La moneda tiene p = 0,5.','**Hipótesis alternativa**, H_{1}: sí lo hay. La moneda tiene p distinto de 0,5.','**Estadístico**: un número que resume lo lejos que están los datos de H_{0}. Aquí, el número de caras.','**Valor p**: la probabilidad, si H_{0} fuera cierta, de un resultado al menos tan extremo como el observado.','**Nivel de significación**, α: el umbral que fijas **antes**. Suele ser 0,05, por costumbre y no por una razón matemática.']},
'Para las 61 caras, el valor p es 0,035. Es menor que 0,05, así que se rechaza H_{0} a ese nivel. Con α = 0,01 no se habría rechazado. Los datos son los mismos: el umbral es una decisión tuya.']},
{t:'Lo que el valor p no dice',p:[
'No es la probabilidad de que H_{0} sea cierta. Se calcula **suponiendo** que lo es. Pasar de una cosa a la otra es invertir una condicionada, el mismo error que viste en [[04.03]].',
'Un valor p grande no demuestra que no haya efecto. Puede que tengas pocos datos. Se dice «no se rechaza», no «se acepta».',
'Tampoco mide el tamaño. Con un millón de visitas, una mejora del 10,0 % al 10,1 % puede ser significativa y no compensar el trabajo. Acompáñalo siempre de la diferencia y su intervalo.']},
{t:'Dos maneras de equivocarse',p:[
{tabla:{cab:['','H_{0} es cierta','H_{0} es falsa'],filas:[['Rechazas H_{0}','Error de tipo I (falsa alarma)','Acierto'],['No rechazas H_{0}','Acierto','Error de tipo II (se te escapa)']]}},
'La probabilidad del primero es α, y la controlas tú. La del segundo se llama β. La **potencia**, 1 − β, es la probabilidad de detectar un efecto cuando existe.',
'La potencia aumenta con más datos, con efectos mayores y con menos ruido. Calcúlala antes de empezar. Un experimento con un 20 % de potencia casi siempre dirá «no se ve nada», haya algo o no.']},
{t:'Buscar hasta encontrar',p:[
'Si pruebas 20 colores de botón que no cambian nada, con α = 0,05 esperas un falso positivo de media, y la probabilidad de tener al menos uno es del 64 %. Quien publique solo ese color contará una historia falsa.',
'Pasa lo mismo si miras el resultado cada día y paras cuando p baja de 0,05. Con paciencia, acaba ocurriendo aunque no haya efecto.',
'Los remedios: decidir antes qué medida cuenta y cuántos datos se van a recoger, informar de todas las pruebas y corregir el umbral. La corrección de **Bonferroni** divide α entre el número de contrastes.']}
],
formal:[
{n:'Valor p',f:'p = P(resultado al menos tan extremo como el observado | H_{0})',d:'Bilateral si cuentan los dos lados. El lado se elige antes de ver los datos.'},
{n:'Regla de decisión',f:'rechazar H_{0} si p ≤ α',d:'Si H_{0} es cierta, esto ocurre como mucho una proporción α de las veces.'},
{n:'Dos proporciones',f:'z = (p̂_{B} − p̂_{A}) / √( p̂(1 − p̂)(1/n_{A} + 1/n_{B}) )',d:'p̂ es la proporción con los dos grupos juntos. Con muestras grandes, z sigue aproximadamente una N(0, 1) si no hay diferencia.'},
{n:'Potencia',f:'1 − β = P(rechazar H_{0} | el efecto es de cierto tamaño)',d:'Es habitual diseñar para el 80 %.'},
{n:'Bonferroni',f:'α por contraste = α / m',d:'Con m contrastes, mantiene la probabilidad de algún falso positivo por debajo de α. Es prudente y pierde potencia.'}],
ejemplo:{t:'¿Vende más el botón nuevo?',p:[
'Durante dos semanas, cada visita ve al azar la versión A o la B. De 1.000 visitas con A compran 100. De 1.000 con B, 130. Se había decidido antes usar un contraste bilateral con α = 0,05.'],
traza:{cab:['Paso','Cuenta','Resultado'],filas:[['Diferencia observada','0,130 − 0,100','0,030'],['Proporción conjunta','230/2.000','0,115'],['Error típico con H_{0}','√(0,115 · 0,885 · 0,002)','0,01427'],['Estadístico z','0,030/0,01427','2,10'],['Valor p bilateral','área fuera de ±2,10','0,035'],['Intervalo al 95 % de la diferencia','0,030 ± 1,96 · 0,01425','de 0,2 a 5,8 puntos']]},
fin:['p es menor que 0,05 y se rechaza H_{0}. El intervalo cuenta más: la mejora puede ser de casi nada o de casi 6 puntos. Con esa duda, quizá compense seguir recogiendo datos en un experimento nuevo.','Como las visitas se repartieron al azar, la diferencia se puede atribuir a la versión. Si A se hubiera mostrado en enero y B en febrero, no: habría cambiado algo más que el botón.']},
codigo:[{t:'Un valor p contado, sin fórmulas de memoria',p:['Con una moneda, la probabilidad de cada resultado se calcula exactamente. El programa suma las de los resultados igual de raros o más. Después cuenta falsos positivos.'],
src:String.raw`def formas(n):
    # formas(n)[k]: maneras de obtener k caras en n lanzamientos
    fila = [1]
    for k in range(n):
        fila.append(fila[k] * (n - k) // (k + 1))
    return fila

def valor_p(caras, n):
    # Bilateral, para H0: p = 0.5
    lejos = abs(2 * caras - n)
    fila = formas(n)
    casos = sum(fila[k] for k in range(n + 1) if abs(2 * k - n) >= lejos)
    return casos / 2 ** n

for caras, n in [(6, 10), (9, 10), (61, 100), (610, 1000)]:
    print(f"{caras} caras de {n}: p = {valor_p(caras, n):.4f}")

print("Probabilidad de algún falso positivo con alfa = 0.05")
for m in [1, 5, 20, 100]:
    print(f"  {m:>3} contrastes: {1 - 0.95 ** m:.2f}   con Bonferroni: {1 - (1 - 0.05 / m) ** m:.3f}")

def potencia(p_real, n, alfa=0.05):
    fila = formas(n)
    total = k = 0
    # Desde los extremos hacia el centro, mientras se rechace H0
    while valor_p(k, n) <= alfa:
        for caras in (k, n - k):
            total += fila[caras] * p_real ** caras * (1 - p_real) ** (n - caras)
        k += 1
    return total

print("Probabilidad de detectar una moneda con p = 0.6")
for n in [20, 50, 100]:
    print(f"  {n:>3} lanzamientos: {potencia(0.6, n):.2f}")`,
observa:['El 61 % de caras es poca cosa con 100 lanzamientos y una prueba abrumadora con 1.000. El valor p mezcla el tamaño del efecto con la cantidad de datos.','Con 20 lanzamientos, una moneda claramente trucada pasa casi siempre inadvertida. No rechazar H_{0} no demuestra que la moneda sea buena.']}],
ejercicios:[
{p:'Lanzas una moneda 10 veces y salen 9 caras. ¿Cuál es el valor p bilateral para H_{0}: p = 0,5? Usa tres decimales.',r:0.021,tol:0.0006,u:'',pista:'Resultados al menos tan extremos: 0, 1, 9 y 10 caras.',sol:'(1 + 10 + 10 + 1)/1.024 = 22/1.024 ≈ 0,021.',py:'print(22/1024)'},
{p:'Haces 14 contrastes independientes con α = 0,05 y no hay ningún efecto real. ¿Qué probabilidad hay de al menos un falso positivo, en porcentaje sin decimales?',r:51,tol:0.5,u:'%',pista:'Calcula la de no tener ninguno.',sol:'1 − 0,95^{14} ≈ 1 − 0,488 = 0,512.',py:'print(100*(1-.95**14))'},
{p:'Vas a comparar 8 métricas y quieres que la probabilidad total de falsa alarma no pase de 0,04. ¿Qué umbral usa Bonferroni en cada una?',r:0.005,u:'',pista:'Divide.',sol:'0,04/8 = 0,005.',py:'print(.04/8)'}],
reto:{t:'Contraste por permutaciones',p:['Si no hay diferencia entre dos grupos, las etiquetas son intercambiables. Escribe `permutacion(a, b)`, con dos listas de enteros. Recorre todas las formas de repartir los datos juntos en grupos de los mismos tamaños y devuelve la proporción en la que la diferencia de medias, en valor absoluto, es mayor o igual que la observada. Redondea a 4 decimales.','Para no comparar decimales, usa |suma_a · n_b − suma_b · n_a| en lugar de la diferencia de medias.'],
plantilla:String.raw`from itertools import combinations

def permutacion(a, b):
    todo = a + b
    # Elige qué posiciones forman el grupo a y compara con lo observado
    return None`,
solucion:String.raw`from itertools import combinations

def permutacion(a, b):
    todo = a + b
    na, nb, total = len(a), len(b), sum(todo)
    def distancia(suma_a):
        return abs(suma_a * nb - (total - suma_a) * na)
    observada = distancia(sum(a))
    casos = iguales = 0
    for elegidos in combinations(range(len(todo)), na):
        casos += 1
        if distancia(sum(todo[i] for i in elegidos)) >= observada:
            iguales += 1
    return round(iguales / casos, 4)`,
casos:[['permutacion([1, 2, 3], [10, 11, 12])','0.1'],['permutacion([1, 2, 3, 4], [10, 11, 12, 13])','0.0286'],['permutacion([5, 5], [5, 5])','1'],['permutacion([1, 9], [2, 8])','1'],['permutacion([12, 15, 14, 16, 18], [10, 11, 9, 13, 12])','0.0238']],
comentario:'En el primer caso los grupos no se mezclan nada y aun así p = 0,1, porque con 3 y 3 datos solo hay 20 repartos. Con tan pocos datos es imposible bajar de 0,05, sea cual sea el efecto. El método no supone normalidad.'},
practica:['En una prueba A/B, escribe antes de empezar la métrica principal, el tamaño mínimo de efecto que te interesa y cuántas visitas necesitas. Después, no pares antes por impaciencia.','Al leer un estudio, busca el tamaño del efecto y su intervalo. «Significativo» solo dice que el resultado sería raro si no hubiera nada.','Que dos cosas estén relacionadas de forma significativa no indica cuál causa cuál, ni descarta una tercera que explique las dos. El contraste no arregla el diseño del estudio.'],
errores:[
['Decir que p = 0,03 es un 3 % de probabilidad de que H_{0} sea cierta','Es la probabilidad de datos así de extremos si H_{0} es cierta. Para lo otro hace falta una previa.'],
['Elegir la hipótesis después de ver los datos','Siempre se encuentra algún patrón. Hay que confirmarlo con datos nuevos.'],
['Tomar «no significativo» por «no hay efecto»','Con poca potencia es el resultado más probable incluso cuando el efecto existe.'],
['Tratar 0,049 y 0,051 como mundos distintos','La evidencia es prácticamente la misma. El umbral es un convenio.']],
test:[
['¿Qué es un error de tipo I?',['No detectar un efecto real','Rechazar H_{0} siendo cierta','Equivocarse al sumar'],1,'Es una falsa alarma.'],
['Un estudio da p = 0,40. ¿Qué puedes concluir?',['Que no hay efecto','Que H_{0} tiene un 40 % de probabilidad','Que los datos son compatibles con H_{0}'],2,'Compatible no significa demostrada. También pueden serlo con un efecto moderado.'],
['¿Qué aumenta la potencia?',['Tener más datos','Bajar α','Tener más ruido'],0,'Bajar α exige más evidencia y reduce la potencia si no cambia nada más.'],
['Con diez millones de usuarios, una diferencia de 0,01 puntos tiene p < 0,001. ¿Qué falta por valorar?',['Nada, es definitivo','Si ese tamaño importa en la práctica','Si la muestra es suficiente'],1,'Significativo y relevante son cosas distintas.'],
['Pruebas 40 variables y publicas la única con p < 0,05. ¿Qué ocurre?',['Es un hallazgo sólido, porque ha superado el umbral de 0,05','Es lo que cabría esperar por azar aunque no hubiera nada','El valor p está mal calculado en las otras 39'],1,'Con 40 contrastes sin efecto se esperan dos falsos positivos de media.']],
fuentes:[['OpenStax · Ejemplos completos de pruebas de hipótesis','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/9-5-informacion-adicional-y-ejemplos-de-pruebas-de-hipotesis-completas'],['OpenStax · Pruebas de hipótesis: introducción','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/9-introduccion'],['Wikipedia · Contraste de hipótesis','https://es.wikipedia.org/wiki/Contraste_de_hip%C3%B3tesis']]
})

ampliar('04.09',{
minutos:60,
clave:'La regresión lineal busca la recta que menos se equivoca al predecir un valor a partir de otro. Es fácil de calcular y de explicar. También es fácil de usar mal: hay que mirar lo que sobra, no salirse del rango y no confundir relación con causa.',
objetivos:['Calcular a mano la recta de mínimos cuadrados.','Interpretar pendiente, ordenada y R².','Usar los residuos para saber si una recta es adecuada.','Reconocer extrapolaciones y conclusiones causales sin base.'],
requiere:['04.01','02.07'],
abre:['21.01','21.02','20.04'],
desarrollo:[
{t:'Una recta entre puntos que no están en línea',p:[
'Anotas las horas de estudio de cinco personas y su nota. Quien estudia más saca en general más, pero los puntos no forman una recta. ¿Qué nota esperarías con 3,5 horas?',
'Buscamos una recta ŷ = a + b · x. El sombrero en ŷ recuerda que es una predicción y no un dato. Hay infinitas rectas posibles y hace falta un criterio para elegir.']},
{t:'El criterio: mínimos cuadrados',p:[
'Para cada punto, el **residuo** es lo que la recta falla: valor real menos predicción. Sumar los residuos sin más no sirve, porque los positivos compensan a los negativos. Se suman sus **cuadrados** y se elige la recta que haga esa suma lo más pequeña posible.',
{figura:`<svg viewBox="0 0 560 270" role="img" aria-label="Cinco puntos, la recta ajustada y los residuos como segmentos verticales"><path d="M50 15V235H530" fill="none" stroke="#8fa8a0" stroke-width="2"/>${(()=>{const X=x=>50+x*85,Y=y=>235-y*24;return `<path d="M${X(.3)} ${Y(1.8+.36)}L${X(5.4)} ${Y(1.8+6.48)}" stroke="#0e6e62" stroke-width="3"/>`+[[1,3],[2,5],[3,4],[4,7],[5,8]].map(([x,y])=>`<path d="M${X(x)} ${Y(y)}V${Y(1.8+1.2*x)}" stroke="#b4552d" stroke-width="3"/><circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="#103b34"/><text x="${X(x)}" y="253" text-anchor="middle" fill="#49645f" font-size="13">${x} h</text>`).join('')})()}<text x="30" y="125" text-anchor="middle" fill="#49645f" font-size="13" transform="rotate(-90 30 125)">nota</text></svg>`,pie:'Los segmentos verticales son los residuos. La recta elegida es la que minimiza la suma de sus cuadrados.'},
'Al derivar esa suma e igualar a cero, como en [[02.07]], sale una fórmula directa. La pendiente compara cómo varían juntas x e y con cuánto varía x. La recta pasa siempre por el punto de las medias.',
'Elevar al cuadrado tiene una consecuencia: un punto muy alejado pesa muchísimo y puede arrastrar toda la recta.']},
{t:'Leer los números',p:[
'La **pendiente** b dice cuánto cambia la predicción por cada unidad de x. Tiene unidades: puntos por hora.',
'La **ordenada** a es la predicción para x = 0. A menudo no significa nada. En una recta de peso según altura, sería el peso de alguien de 0 centímetros.',
'**R²** es la parte de la variación de y que recoge la recta, entre 0 y 1 cuando se calcula con los mismos datos del ajuste. Un 0,84 significa que quedan sin explicar 16 de cada 100 partes. No dice que el modelo sea adecuado ni que acierte con datos nuevos.']},
{t:'Los residuos delatan',p:[
'Dibuja los residuos frente a x. Si la recta es razonable, verás una nube sin forma alrededor de cero.',
{lista:['Si dibujan una curva, la relación no es recta.','Si se abren como un embudo, el error crece con x.','Si uno está solísimo, comprueba ese dato y mira cuánto cambia la recta sin él.']},
'El cuarteto de Anscombe, de [[04.01]], son cuatro nubes con la misma recta y el mismo R². Los residuos las distinguen al instante.']},
{t:'Tres límites',p:[
'**Extrapolar** es predecir fuera del rango observado. La recta de horas y notas predice un 13,8 para 10 horas, en un examen que llega hasta 10.',
'**Correlación no es causa**. El consumo de helados y los ahogamientos suben a la vez, porque en verano hace calor. Prohibir los helados no salvaría a nadie.',
'**Los datos se repiten poco**. La recta que mejor se ajusta a tus cinco puntos no será la mejor con los cinco siguientes. En [[21.02]] aprenderás a medir el error con datos que el modelo no ha visto.']}
],
formal:[
{n:'Modelo',f:'y = a + b · x + ε',d:'ε es la parte que la recta no explica. Se supone de media cero.'},
{n:'Pendiente',f:'b = Σ (x_{i} − x̄)(y_{i} − ȳ) / Σ (x_{i} − x̄)^{2}',d:'No existe si todas las x son iguales, porque el denominador es cero.'},
{n:'Ordenada',f:'a = ȳ − b · x̄',d:'Garantiza que la recta pase por (x̄, ȳ).'},
{n:'Coeficiente de determinación',f:'R^{2} = 1 − Σ (y_{i} − ŷ_{i})^{2} / Σ (y_{i} − ȳ)^{2}',d:'Compara el error de la recta con el de predecir siempre la media.'},
{n:'Correlación',f:'r = b · s_{x} / s_{y}, entre −1 y 1',d:'Tiene el signo de la pendiente. En una regresión con una sola variable, R² = r².'}],
ejemplo:{t:'Horas y notas',p:[
'Datos: (1, 3), (2, 5), (3, 4), (4, 7) y (5, 8). Las medias son x̄ = 3 e ȳ = 5,4.'],
traza:{cab:['x','y','(x − x̄)(y − ȳ)','(x − x̄)^{2}','ŷ','Residuo'],filas:[['1','3','(−2)(−2,4) = 4,8','4','3,0','0'],['2','5','(−1)(−0,4) = 0,4','1','4,2','0,8'],['3','4','0 · (−1,4) = 0','0','5,4','−1,4'],['4','7','1 · 1,6 = 1,6','1','6,6','0,4'],['5','8','2 · 2,6 = 5,2','4','7,8','0,2'],['Suma','','12','10','','0']]},
fin:['b = 12/10 = 1,2 y a = 5,4 − 1,2 · 3 = 1,8. La recta es ŷ = 1,8 + 1,2x: cada hora más se asocia con 1,2 puntos más. Con 3,5 horas predice un 6.','La suma de los cuadrados de los residuos es 0,64 + 1,96 + 0,16 + 0,04 = 2,8. La variación total es 17,2. R² = 1 − 2,8/17,2 ≈ 0,84.','Los residuos suman 0. Siempre ocurre cuando el modelo incluye la ordenada, y sirve para detectar errores de cálculo.','Con cinco personas, la recta es muy incierta. Además, quizá quien estudia más también va a más clases: los datos no separan una cosa de la otra.']},
codigo:[{t:'Ajustar, medir y mirar los residuos',p:['El programa ajusta los datos del ejemplo y dos de los conjuntos de Anscombe. Las rectas son casi idénticas. Fíjate en los signos de los residuos ordenados por x.'],
src:String.raw`def ajustar(x, y):
    mx, my = sum(x) / len(x), sum(y) / len(y)
    sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    sxx = sum((a - mx) ** 2 for a in x)
    b = sxy / sxx
    return my - b * mx, b

def r2(x, y, a, b):
    m = sum(y) / len(y)
    error = sum((v - (a + b * u)) ** 2 for u, v in zip(x, y))
    return 1 - error / sum((v - m) ** 2 for v in y)

x = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
conjuntos = {
    "horas": ([1, 2, 3, 4, 5], [3, 5, 4, 7, 8]),
    "Anscombe 1": (x, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
    "Anscombe 2": (x, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]),
}
for nombre, (xs, ys) in conjuntos.items():
    a, b = ajustar(xs, ys)
    signos = "".join("+" if v > a + b * u + 1e-9 else "-" if v < a + b * u - 1e-9 else "0"
                     for u, v in sorted(zip(xs, ys)))
    print(f"{nombre:<11} y = {a:.2f} + {b:.2f}x   R2 = {r2(xs, ys, a, b):.2f}   residuos {signos}")`,
observa:['En el segundo conjunto de Anscombe, los residuos son negativos en los extremos y positivos en el centro. Hay una curva que la recta no ve, aunque R² sea igual que en el primero.']}],
ejercicios:[
{p:'La recta ŷ = 50 + 8x predice el precio en miles de euros de un piso según x, su superficie en decenas de metros cuadrados. ¿Cuánto predice para 90 m², en miles de euros?',r:122,u:'miles de euros',pista:'90 m² son 9 decenas.',sol:'50 + 8 · 9 = 122.',py:'print(50+8*9)'},
{p:'Ajusta una recta a (0, 1), (1, 3) y (2, 8). ¿Cuánto vale la pendiente?',r:3.5,u:'',pista:'x̄ = 1, ȳ = 4.',sol:'Numerador: (−1)(−3) + 0 + 1 · 4 = 7. Denominador: 2. b = 3,5, y a = 4 − 3,5 = 0,5.',py:'x=[0,1,2];y=[1,3,8]\nprint(sum((a-1)*(b-4) for a,b in zip(x,y))/2)'},
{p:'La suma de cuadrados total es 200 y la de los residuos es 30. ¿Cuánto vale R²?',r:0.85,u:'',pista:'1 menos la parte sin explicar.',sol:'1 − 30/200 = 0,85.',py:'print(1-30/200)'}],
reto:{t:'Ajustar y predecir sin salirse',p:['Escribe `predecir(x, y, nuevo)`. Ajusta la recta de mínimos cuadrados y devuelve la predicción para `nuevo`, redondeada a 3 decimales. Si `nuevo` está fuera del rango de las x observadas, devuelve `"extrapolación"`. Si hay menos de dos valores distintos de x, devuelve `None`.'],
plantilla:String.raw`def predecir(x, y, nuevo):
    # Comprueba primero los casos en los que no debes responder
    return 0`,
solucion:String.raw`def predecir(x, y, nuevo):
    if len(set(x)) < 2:
        return None
    if nuevo < min(x) or nuevo > max(x):
        return "extrapolación"
    mx, my = sum(x) / len(x), sum(y) / len(y)
    b = (sum((u - mx) * (v - my) for u, v in zip(x, y))
         / sum((u - mx) ** 2 for u in x))
    return round(my + b * (nuevo - mx), 3)`,
casos:[['predecir([1, 2, 3, 4, 5], [3, 5, 4, 7, 8], 3.5)','6'],['predecir([1, 2, 3, 4, 5], [3, 5, 4, 7, 8], 10)','"extrapolación"'],['predecir([2, 2, 2], [1, 5, 9], 2)','None'],['predecir([0, 10], [0, 20], 10)','20'],['predecir([], [], 1)','None'],['predecir([0, 1, 2], [1, 3, 8], 1)','4']],
comentario:'La forma ȳ + b · (nuevo − x̄) evita calcular la ordenada y suele redondear mejor. Negarse a responder fuera del rango es una política prudente. En un caso real puede bastar con un aviso.'},
practica:['Empieza siempre por una recta, aunque pienses usar un modelo complejo. Si una red neuronal apenas mejora a la regresión, no compensa.','En producción se usa `numpy.polyfit`, scikit-learn o statsmodels. El último da errores típicos e intervalos para los coeficientes, muy útiles para saber si una pendiente de 1,2 podría ser en realidad 0.','Con varias variables, cada coeficiente se lee «manteniendo las demás fijas». Si dos variables casi se repiten, como metros y pies cuadrados, sus coeficientes se vuelven inestables y no se pueden interpretar por separado.'],
errores:[
['Tomar un R² alto por prueba de que la recta es correcta','Una curva suave puede dar 0,95 con residuos claramente ordenados. Dibuja.'],
['Leer la pendiente como un efecto causal','«Cada hora sube 1,2 puntos» solo vale si alguien reparte las horas al azar. Con datos observados, se dice «se asocia con».'],
['Predecir lejos de los datos','La recta sigue hasta el infinito. La realidad se agota mucho antes.'],
['Invertir la recta para predecir x','La recta de y según x no es la misma que la de x según y, salvo si los puntos están perfectamente alineados. Para predecir x hay que ajustar de nuevo.']],
test:[
['¿Qué minimiza la regresión por mínimos cuadrados?',['La suma de los residuos con su signo','La suma de los cuadrados de los residuos','La distancia de la recta al origen'],1,'La suma simple sería cero con muchas rectas malas.'],
['La recta es ŷ = 20 − 3x. ¿Qué significa el −3?',['Que la predicción baja 3 por cada unidad de x','Que la correlación entre x e y vale −3','Que y vale −3 cuando x es 0'],0,'La correlación siempre está entre −1 y 1.'],
['Los residuos forman una U. ¿Qué indica?',['Que el ajuste es perfecto','Que la relación no es lineal','Que faltan decimales'],1,'La recta falla de forma sistemática en el centro y en los extremos.'],
['¿Por qué punto pasa siempre la recta de mínimos cuadrados con ordenada?',['Por el origen de coordenadas','Por el primer dato de la tabla','Por el punto de las medias'],2,'Se deduce de a = ȳ − b · x̄.'],
['Los barrios con más bomberos en un incendio tienen más daños. ¿Qué explica mejor la relación?',['Los bomberos causan daños','El tamaño del incendio influye en las dos cosas','Es imposible que estén relacionados'],1,'Una tercera variable explica a la vez el número de bomberos y los daños.']],
fuentes:[['OpenStax · La ecuación de regresión','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/12-3-la-ecuacion-de-regresion'],['Wikipedia · Regresión lineal','https://es.wikipedia.org/wiki/Regresi%C3%B3n_lineal'],['Wikipedia · Cuarteto de Anscombe','https://es.wikipedia.org/wiki/Cuarteto_de_Anscombe']]
})

ampliar('04.10',{
minutos:60,
clave:'Cuando un cálculo es demasiado complicado, puedes simularlo muchas veces con números al azar y contar. Sirve para casi todo, da un margen de error y solo tiene un inconveniente: ganar una cifra más cuesta cien veces más intentos.',
objetivos:['Convertir una probabilidad o una media en una simulación.','Calcular el error típico de una simulación.','Usar semillas para poder repetir un resultado.','Decidir cuántas repeticiones hacen falta.'],
requiere:['04.05','04.07'],
abre:['21.02','23.10','22.06'],
desarrollo:[
{t:'Tirar dardos para medir',p:[
'Dibuja un cuadrado de lado 1 y dentro un cuarto de círculo de radio 1. Lanza dardos al azar sobre el cuadrado. La proporción que cae dentro del círculo se acerca a su área, que es π/4. Multiplica por 4 y tienes una estimación de π sin geometría.',
{figura:`<svg viewBox="0 0 560 240" role="img" aria-label="Puntos al azar en un cuadrado, distinguidos según caigan dentro o fuera de un cuarto de círculo"><path d="M170 220V20A200 200 0 0 1 370 220Z" fill="#d7f3e4"/><rect x="170" y="20" width="200" height="200" fill="none" stroke="#49645f" stroke-width="2"/>${(()=>{let x=11;const u=()=>(x=x*16807%2147483647)/2147483647;for(let i=0;i<9;i++)u();return Array.from({length:150},()=>{const a=u(),b=u();return `<circle cx="${(170+a*200).toFixed(1)}" cy="${(220-b*200).toFixed(1)}" r="3" fill="${a*a+b*b<=1?'#0e6e62':'#b4552d'}"/>`}).join('')})()}</svg>`,pie:'150 puntos al azar. Los verdes cumplen x² + y² ≤ 1. Su proporción estima π/4 ≈ 0,785.'},
'Eso es el **método de Montecarlo**. Lo desarrollaron Stanisław Ulam y John von Neumann en los años cuarenta, en Los Álamos, para problemas de física nuclear. El nombre viene del casino.']},
{t:'La receta',p:[
{pasos:[['Describe el azar','Qué cantidades son inciertas y con qué distribución.'],['Simula un caso completo','Un turno, una partida, un proyecto. El programa hace una sola vez lo que ocurriría en la realidad.'],['Apunta el resultado','Un 1 o un 0 si buscas una probabilidad, o un valor si buscas una media.'],['Repite y promedia','La media de muchos casos se acerca a la esperanza. Es la **ley de los grandes números**.']]},
'La gran ventaja es que el paso 2 puede ser tan enrevesado como quieras: colas con prioridades, averías que se encadenan, reglas con excepciones. Si sabes programar un caso, puedes estimar la respuesta.']},
{t:'Cuánto te puedes fiar',p:[
'La estimación es una media de n valores independientes, así que tiene un error típico s/√n, igual que en [[04.07]]. Se calcula con los mismos datos de la simulación. Un resultado de Montecarlo sin margen está incompleto.',
'La raíz cuadrada manda. Para una cifra decimal más, el error debe bajar 10 veces y las repeticiones subir 100. Montecarlo llega pronto a una respuesta aproximada y tarda muchísimo en dar una muy precisa.',
'A cambio, esa velocidad casi no depende de cuántas variables haya. Con 2 variables hay métodos mejores. Con 50, una rejilla de solo 10 valores por variable tendría 10^{50} puntos, y Montecarlo sigue funcionando.']},
{t:'Azar que se puede repetir',p:[
'Un ordenador genera números **pseudoaleatorios**: una fórmula que produce una secuencia con aspecto de azar a partir de un valor inicial, la **semilla**. Con la misma semilla sale la misma secuencia.',
'Es una ventaja. Permite repetir un error, comparar dos diseños con las mismas condiciones y que otra persona compruebe tu resultado. Guarda la semilla junto a los datos.',
{nota:'Los generadores normales son predecibles y no valen para contraseñas ni claves. Para eso existe el módulo `secrets` de Python.'}]},
{t:'Exprimir cada repetición',p:[
'Hay trucos para reducir el error sin aumentar n. Usar cada número u y también 1 − u compensa unos casos con otros: son las **variables antitéticas**. Comparar dos opciones con los **mismos** números al azar elimina el ruido que comparten.',
'Los sucesos muy raros son el punto débil. Si algo ocurre una vez entre un millón, con diez mil repeticiones lo más probable es no verlo nunca. Hay técnicas que fuerzan esos casos y corrigen después con pesos.']}
],
formal:[
{n:'Estimador',f:'θ̂ = (1/n) · Σ g(X_{i}) ≈ E[g(X)]',d:'Los X_{i} son simulaciones independientes. Para una probabilidad, g vale 1 si ocurre el suceso y 0 si no.'},
{n:'Ley de los grandes números',f:'θ̂ → E[g(X)] cuando n → ∞',d:'Con independencia y esperanza finita. No dice a qué velocidad.'},
{n:'Error típico',f:'EE = s / √n; para una probabilidad, √(p̂(1 − p̂)/n)',d:'El intervalo aproximado al 95 % es θ̂ ± 1,96 · EE.'},
{n:'Repeticiones necesarias',f:'n ≥ (1,96 · s / m)^{2}',d:'m es el margen deseado. Haz una prueba pequeña para estimar s.'},
{n:'Generador congruencial',f:'x_{k+1} = (a · x_{k} + c) mód m; u_{k} = x_{k}/m',d:'Es de los más sencillos. Los que usan las bibliotecas son mucho mejores.'}],
ejemplo:{t:'¿Llegará a tiempo el proyecto?',p:[
'Tres tareas seguidas duran entre 2 y 4, entre 3 y 7 y entre 1 y 5 días, con todos los valores igual de probables dentro de cada rango. ¿Qué probabilidad hay de pasarse de 13 días?',
'La duración media es 3 + 5 + 3 = 11. Quien planifique con la media prometerá 11 y no sabrá nada del riesgo. Cada simulación sortea tres números u entre 0 y 1 y los convierte en días: inicio + u · anchura.'],
traza:{cab:['Caso','u_{1}, u_{2}, u_{3}','Duraciones','Total','¿Más de 13?'],filas:[['1','0,30; 0,55; 0,80','2,6; 5,2; 4,2','12,0','0'],['2','0,90; 0,70; 0,95','3,8; 5,8; 4,8','14,4','1'],['3','0,15; 0,20; 0,40','2,3; 3,8; 2,6','8,7','0'],['4','0,60; 0,85; 0,50','3,2; 6,4; 3,0','12,6','0'],['5','0,75; 0,95; 0,65','3,5; 6,8; 3,6','13,9','1']]},
fin:['Con cinco casos, la estimación es 2/5 = 0,40, con un error típico de √(0,4 · 0,6/5) ≈ 0,22. No sirve de nada. Con 10.000 casos el error baja a menos de medio punto, y el programa siguiente da alrededor de un 13 %.','Aquí se podría calcular de forma exacta. Añade que la tarea 3 se alarga si la 2 se retrasa, o que hay un 10 % de posibilidades de una baja, y la fórmula desaparece. La simulación solo gana dos líneas.']},
codigo:[{t:'Proyecto y π, con su margen',p:['El generador está escrito en el programa para que obtengas siempre los mismos números. Compara cómo baja el error al multiplicar las repeticiones por 16.'],
src:String.raw`import math

class Azar:
    def __init__(self, semilla):
        self.x = semilla
    def u(self):
        self.x = self.x * 16807 % 2147483647
        return self.x / 2147483647

def montecarlo(caso, n, semilla):
    azar = Azar(semilla)
    valores = [caso(azar) for _ in range(n)]
    media = sum(valores) / n
    s = math.sqrt(sum((v - media) ** 2 for v in valores) / (n - 1))
    return media, 1.96 * s / math.sqrt(n)

def proyecto(azar):
    dias = 2 + 2 * azar.u() + 3 + 4 * azar.u() + 1 + 4 * azar.u()
    return 1 if dias > 13 else 0

def dardo(azar):
    x, y = azar.u(), azar.u()
    return 4 if x * x + y * y <= 1 else 0

print("Probabilidad de pasar de 13 días")
for n in [40, 640, 10240]:
    m, margen = montecarlo(proyecto, n, 2024)
    print(f"  n = {n:<6} {m:.3f} ± {margen:.3f}")

print("Pi")
for semilla in [1, 2, 3]:
    m, margen = montecarlo(dardo, 5000, semilla)
    print(f"  semilla {semilla}: {m:.3f} ± {margen:.3f}  error real {abs(m - math.pi):.3f}")`,
observa:['Cada vez que n se multiplica por 16, el margen se divide más o menos entre 4.','Cambiar la semilla cambia la estimación. Si tus conclusiones dependen de la semilla, te faltan repeticiones.']}],
ejercicios:[
{p:'De 2.000 dardos, 1.580 caen en el cuarto de círculo. ¿Qué estimación de π obtienes?',r:3.16,tol:0.001,u:'',pista:'Multiplica la proporción por 4.',sol:'4 · 1.580/2.000 = 3,16.',py:'print(4*1580/2000)'},
{p:'Con 10.000 repeticiones estimas una probabilidad de 0,2. ¿Cuál es el error típico?',r:0.004,tol:0.0001,u:'',pista:'√(p(1 − p)/n).',sol:'√(0,16/10.000) = 0,4/100 = 0,004. El margen al 95 % es de unos 0,8 puntos.',py:'print((.2*.8/10000)**.5)'},
{p:'Con 500 repeticiones el margen es 0,06. ¿Cuántas necesitas para que sea 0,02?',r:4500,u:'repeticiones',pista:'El margen tiene que ser tres veces menor.',sol:'500 · 3^{2} = 4.500.',py:'print(round(500*(.06/.02)**2))'}],
reto:{t:'Simula una cola',p:['Los clientes llegan en los instantes `llegadas` (ordenados) y cada uno necesita `servicio[i]` minutos. Hay una sola persona atendiendo, por orden de llegada. Escribe `espera_media(llegadas, servicio)`: la media de minutos que cada cliente espera antes de empezar a ser atendido. Con listas vacías, devuelve 0.','Es el «caso completo» de una simulación. Después bastaría con llamarla muchas veces con llegadas y servicios al azar.'],
plantilla:String.raw`def espera_media(llegadas, servicio):
    libre = 0        # instante en que queda libre quien atiende
    espera = 0
    # Para cada cliente: ¿cuándo empieza?, ¿cuánto ha esperado?
    return None`,
solucion:String.raw`def espera_media(llegadas, servicio):
    if not llegadas:
        return 0
    libre = 0
    espera = 0
    for t, s in zip(llegadas, servicio):
        empieza = max(t, libre)
        espera += empieza - t
        libre = empieza + s
    return espera / len(llegadas)`,
casos:[['espera_media([0, 1, 2], [3, 3, 3])','2'],['espera_media([0, 10, 20], [5, 5, 5])','0'],['espera_media([], [])','0'],['espera_media([5], [100])','0'],['espera_media([0, 0, 0, 0], [2, 2, 2, 2])','3'],['espera_media([0, 1, 20, 21], [10, 1, 4, 1])','3']],
comentario:'Una única variable, el instante en que se queda libre, resume toda la historia anterior. Con esta función puedes responder qué pasa si llegan un 10 % más de clientes, algo que con fórmulas exige suponer distribuciones concretas.'},
practica:['Antes de confiar en una simulación, pruébala en un caso con respuesta conocida. Si no acierta la probabilidad de sacar un 6, no te fíes de lo que diga sobre tu proyecto.','El resultado es tan bueno como sus supuestos. Más repeticiones reducen el ruido y no corrigen unas distribuciones mal elegidas. Repite con supuestos distintos y mira cuánto cambia la conclusión.','Se usa para calcular la iluminación en películas de animación, valorar riesgos financieros, predecir el tiempo con muchas simulaciones algo distintas o decidir jugadas en juegos de tablero.'],
errores:[
['Dar el resultado sin margen','«La probabilidad es 0,3817» con 200 repeticiones es falsa precisión. El margen es de casi 7 puntos.'],
['Volver a poner la semilla en cada repetición','Todas las simulaciones serían idénticas. Se fija una vez, al principio.'],
['Repetir hasta que salga un número bonito','Decide n antes, o para según el tamaño del margen, no según el resultado.'],
['Concluir que algo es imposible porque no ha salido','Cero casos en n repeticiones solo permite decir que la probabilidad es menor que unos 3/n.']],
test:[
['Multiplicas por 100 las repeticiones. ¿Qué pasa con el error?',['Se divide entre 100','Se divide entre 10','Se divide entre 50'],1,'El error baja con la raíz cuadrada de n.'],
['¿Para qué sirve fijar la semilla?',['Para que el resultado sea exacto','Para poder repetir la misma simulación','Para que los números sean más aleatorios'],1,'La misma semilla produce la misma secuencia.'],
['¿Cuándo destaca Montecarlo frente a una rejilla de puntos?',['Con muchas variables','Con una sola variable','Cuando se necesitan diez decimales'],0,'La rejilla crece de forma exponencial con el número de variables.'],
['Dos personas simulan lo mismo con n = 1.000 y obtienen 0,31 y 0,29. ¿Qué significa?',['Que una de las dos ha programado mal la simulación','Que es la variación normal del azar','Que el método no converge'],1,'El error típico ronda 0,015, así que la diferencia es esperable.'],
['¿Qué no arregla aumentar n?',['El ruido de la estimación','Un modelo con supuestos falsos','Un margen demasiado ancho'],1,'La simulación converge a la respuesta del modelo, sea bueno o malo.']],
fuentes:[['Wikipedia · Método de Montecarlo','https://es.wikipedia.org/wiki/M%C3%A9todo_de_Montecarlo'],['Python · Módulo random (inglés)','https://docs.python.org/3/library/random.html'],['OpenStax · Intervalos de confianza: repaso de fórmulas','https://openstax.org/books/introducci%C3%B3n-estad%C3%ADstica/pages/8-repaso-de-formulas']]
})
