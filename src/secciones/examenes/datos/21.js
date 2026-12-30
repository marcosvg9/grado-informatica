dato('21',{
test:[
['21.01','Con 5.000 correos etiquetados entrenas un filtro. Seis meses después falla mucho más. ¿Qué explicación es más probable?',['Los correos basura han cambiado','El modelo ha olvidado lo que aprendió','El ordenador calcula con menos precisión','Las etiquetas antiguas se han borrado de la base'],'Es la deriva de los datos. El modelo no cambia solo: hay que vigilar su error y entrenarlo con ejemplos recientes.'],
['21.01','En vecinos más cercanos, una variable va de 0 a 1 y otra de 0 a 100.000. ¿Qué ocurre si no haces nada?',['La segunda decide casi sola quién está cerca','La primera pesa más porque es más precisa','Las dos pesan igual en la distancia','El método falla con un error de división'],'La distancia suma diferencias, y las de la segunda son enormes. Se escalan las variables antes.'],
['21.02','Escalas las variables con la media de todos los datos y después separas la prueba. ¿Qué hay mal?',['La prueba ha influido en la preparación','La media debería calcularse con la mediana','Hay que escalar solo la etiqueta','Nada, porque la media no usa las etiquetas'],'Es una fuga de información. La media y la desviación se calculan solo con el entrenamiento.'],
['21.02','Predices ventas del mes siguiente y repartes los días al azar entre entrenamiento y prueba. ¿Qué nota esperas?',['Mejor que la que tendrás en la realidad','Peor que la que tendrás en la realidad','Igual, porque el reparto es al azar','Cero, porque faltan días seguidos'],'El modelo ve días posteriores a los que predice. Hay que probar siempre con un periodo posterior.'],
['21.03','Una enfermedad afecta al 1 %. Un modelo dice siempre «sano». ¿Qué exactitud y qué exhaustividad tiene?',['99 % y 0 %','1 % y 100 %','99 % y 99 %','50 % y 0 %'],'Acierta con todos los sanos y no detecta a nadie. Por eso la exactitud engaña con clases desequilibradas.'],
['21.03','Añades datos de entrenamiento y el error de validación no baja; los dos errores son altos. ¿Qué indica?',['Que el modelo se queda corto','Que el modelo memoriza los ejemplos','Que falta un conjunto de prueba más grande','Que la tasa de aprendizaje es demasiado baja para siempre'],'Es sesgo alto. Más datos no ayudan a un modelo que no puede representar la relación.'],
['21.04','Al aumentar k en k-medias, la suma de distancias a los centros siempre baja. ¿Por qué no eliges el k con menor suma?',['Porque llega a cero con un grupo por punto','Porque k tiene que ser un número impar','Porque el algoritmo no termina con k grande','Porque la suma no se puede calcular con k mayor que 10'],'Ese k no resume nada. Se busca el punto en que la mejora se frena o se usa la silueta.'],
['21.04','Agrupas clientes y obtienes 4 grupos. ¿Cómo sabes si son útiles?',['Viendo si se distinguen y sirven para decidir algo','Comparando con las etiquetas verdaderas de cada cliente','Comprobando que los cuatro tienen el mismo tamaño','Repitiendo con los mismos datos y la misma semilla'],'No hay respuesta correcta. Se mira si son estables, si se pueden describir y si cambian una decisión.'],
['21.05','Una red de 10 entradas, una capa oculta de 5 y una salida, con sesgos. ¿Cuántos parámetros tiene?',['61','55','50','66'],'10 · 5 + 5 = 55 en la oculta y 5 + 1 = 6 en la salida.'],
['21.05','Quitas las activaciones de una red de 20 capas. ¿Qué puede representar?',['Lo mismo que una sola capa','Funciones con 20 curvas','Cualquier función continua','Nada, porque la salida es siempre 0'],'Una composición de funciones lineales es lineal. La profundidad deja de aportar.'],
['21.06','y = (w · x − 3)^{2} con w = 2 y x = 4. ¿Cuánto vale la derivada de y respecto a w?',['40','10','20','25'],'Dentro vale 5. La derivada es 2 · 5 · x = 10 · 4 = 40.'],
['21.06','En una red profunda los gradientes de las primeras capas son casi cero. ¿Qué cambio ayuda?',['Conexiones que saltan capas','Más capas con la misma activación','Una tasa mil veces menor','Pesos iniciales iguales a cero en toda la red'],'El gradiente llega por el atajo sin multiplicarse tantas veces. También ayudan ReLU y la normalización.'],
['21.07','Un clasificador distingue lobos y huskies y resulta que mira la nieve del fondo. ¿Cómo se detecta?',['Probando con fotos sin esa pista','Midiendo la exactitud en las mismas fotos','Aumentando la resolución de las imágenes','Entrenando durante más tiempo con los mismos datos'],'El conjunto de prueba tenía el mismo sesgo y no lo revelaba. Hacen falta casos en que la pista falte.'],
['21.07','¿Qué transformación no conviene para aumentar los datos de un lector de cifras escritas a mano?',['Girar 180 grados','Mover unos píxeles','Cambiar un poco el grosor','Añadir algo de ruido al fondo'],'Un 6 girado es un 9. Las transformaciones deben conservar la etiqueta.'],
['21.08','Las puntuaciones de atención se dividen por la raíz de la dimensión. ¿Para qué?',['Para que softmax no se concentre en un solo valor','Para que los pesos sumen exactamente 1 en cada fila','Para reducir el número de parámetros de la capa','Para que el orden de las palabras no influya'],'Los productos crecen con la dimensión. Con valores enormes, softmax se satura y el gradiente casi desaparece.'],
['21.08','Quitas la información de posición a un transformer sin máscara. ¿Qué frases no distingue?',['«perro muerde hombre» y «hombre muerde perro»','«perro muerde» y «gato muerde»','«hola» y «hola hola hola» con distinta longitud','«perro» y «perros» si son tokens distintos'],'La atención trata la entrada como un conjunto. El orden hay que añadirlo.'],
['21.09','Un modelo de lenguaje cita un artículo con autor y año que no existe. ¿Por qué puede pasar?',['Produce texto probable, sin comprobar que sea cierto','Tiene el artículo guardado con un error','Su base de datos de artículos está desactualizada','Ha leído mal la pregunta del usuario'],'El modelo no consulta una lista de referencias. Hay que pedir fuentes recuperadas y comprobarlas.'],
['21.09','Partes los documentos en trozos de 5.000 palabras para la recuperación. ¿Qué problema tiene?',['Cada trozo mezcla temas y la búsqueda pierde precisión','Los trozos no se pueden convertir en vectores','El modelo deja de poder responder en español','La base necesita una tabla por cada trozo'],'El vector resume demasiadas cosas. Los trozos muy cortos tienen el defecto contrario: pierden contexto.'],
['21.10','Un agente acierta cada paso el 95 % de las veces y una tarea necesita 20 pasos seguidos. ¿Cada cuánto la completa sin fallos?',['Alrededor de un 36 %','Alrededor de un 95 %','Alrededor de un 75 %','Alrededor de un 5 %'],'0,95^{20} = 0,36. Ayudan menos pasos, comprobaciones intermedias y poder corregir.'],
['21.10','Para evaluar respuestas abiertas usas otro modelo como juez. ¿Qué haces antes de fiarte?',['Comparar sus notas con las de personas en una muestra','Pedirle que explique cada nota con más palabras','Usar el mismo modelo que generó las respuestas','Darle siempre primero la respuesta que prefieres'],'Los jueces automáticos tienen sesgos, como preferir lo largo o lo que ven primero. Hay que medir su acuerdo con personas.']
],
problemas:[
{f:'21.03',p:'Un detector tiene 40 verdaderos positivos, 10 falsos positivos y 20 falsos negativos. ¿Cuál es su F1? Redondea a dos decimales.',r:0.73,tol:0.004,sol:'Precisión 0,8 y exhaustividad 0,667. F1 = 80 / (80 + 10 + 20) = 0,727.',py:'print(round(80/110,2))'},
{f:'21.05',p:'Una neurona con pesos 0,5 y −1, sesgo 2 y activación ReLU recibe las entradas 4 y 1. ¿Qué devuelve?',r:3,sol:'0,5 · 4 − 1 + 2 = 3, y ReLU no cambia los positivos.',py:'print(max(0,.5*4-1+2))'},
{f:'21.07',p:'Una imagen de 32 × 32 pasa por un filtro de 5 × 5 sin relleno y con salto 1, y después por un agrupamiento máximo de 2 × 2 con salto 2. ¿Cuántos píxeles tiene de lado el resultado?',r:14,sol:'32 − 5 + 1 = 28, y la mitad son 14.',py:'print((32-5+1)//2)'},
{f:'21.04',p:'Un grupo tiene los puntos (1, 2), (3, 4) y (5, 0). ¿Cuánto vale la primera coordenada de su centro más la segunda?',r:5,sol:'El centro es (3, 2).',py:'print((1+3+5)/3+(2+4+0)/3)'},
{f:'21.02',p:'Haces validación cruzada de 5 bloques con 3 valores de un parámetro y 4 de otro, y al final entrenas el mejor con todo. ¿Cuántos entrenamientos son?',r:61,u:'entrenamientos',sol:'3 · 4 · 5 = 60, y uno final.',py:'print(3*4*5+1)'},
{f:'21.08',p:'Las puntuaciones de una consulta son 0 y ln 3. ¿Qué peso da softmax a la segunda?',r:0.75,tol:0.001,sol:'e^{0} = 1 y e^{ln 3} = 3. 3 / 4 = 0,75.',py:'print(3/4)'}
],
programas:[
{ficha:'21.03',t:'Elegir el umbral',p:['Un modelo da una puntuación a cada caso y conoces la etiqueta real (1 o 0). Se predice 1 si la puntuación es mayor o igual que el umbral.','Escribe `mejor_umbral(puntos, etiquetas, coste_fp, coste_fn)`, que prueba como umbral cada puntuación y devuelve la que da menor coste total. En caso de empate, la más alta.'],plantilla:String.raw`def mejor_umbral(puntos, etiquetas, coste_fp, coste_fn):
    return 0.5
`,solucion:String.raw`def mejor_umbral(puntos, etiquetas, coste_fp, coste_fn):
    mejor, menor = None, None
    for u in sorted(set(puntos), reverse=True):
        coste = 0
        for p, e in zip(puntos, etiquetas):
            if p >= u and e == 0:
                coste += coste_fp
            elif p < u and e == 1:
                coste += coste_fn
        if menor is None or coste < menor:
            mejor, menor = u, coste
    return mejor
`,casos:[['mejor_umbral([0.9, 0.8, 0.4, 0.2], [1, 0, 1, 0], 1, 1)','0.9'],['mejor_umbral([0.9, 0.8, 0.4, 0.2], [1, 0, 1, 0], 1, 10)','0.4'],['mejor_umbral([0.9, 0.8, 0.4, 0.2], [1, 0, 1, 0], 10, 1)','0.9'],['mejor_umbral([0.7], [1], 1, 1)','0.7'],['mejor_umbral([0.1, 0.6, 0.6, 0.3], [0, 1, 1, 0], 1, 1)','0.6']],comentario:'Cuando dejar escapar un caso cuesta diez veces más, el umbral baja. El 0,5 no tiene nada de especial.'},
{ficha:'21.04',t:'Asignar y medir',p:['Escribe `agrupar(puntos, centros)`, que asigna cada punto (x, y) al centro más cercano y devuelve la tupla (lista de índices, suma de distancias al cuadrado).','En caso de empate, elige el centro de índice menor.'],plantilla:String.raw`def agrupar(puntos, centros):
    return ([], 0)
`,solucion:String.raw`def agrupar(puntos, centros):
    grupos = []
    total = 0
    for x, y in puntos:
        d = [(x - a) ** 2 + (y - b) ** 2 for a, b in centros]
        menor = min(d)
        grupos.append(d.index(menor))
        total += menor
    return (grupos, total)
`,casos:[['agrupar([(0, 0), (1, 0), (9, 9)], [(0, 0), (10, 10)])','([0, 0, 1], 3)'],['agrupar([(5, 0)], [(0, 0), (10, 0)])','([0], 25)'],['agrupar([], [(0, 0)])','([], 0)'],['agrupar([(2, 2), (2, 2)], [(2, 2)])','([0, 0], 0)'],['agrupar([(1, 1), (4, 4), (8, 1)], [(8, 0), (0, 0), (4, 5)])','([1, 2, 0], 4)']],comentario:'Es el paso de asignación de k-medias. La suma que devuelve es la que el algoritmo reduce en cada vuelta.'}
]})
