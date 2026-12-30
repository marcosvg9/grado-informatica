dato('token',{grupo:'ia',orden:1,
titulo:'¿Qué es un token?',
corto:'Es un trozo de texto con un número asignado: una palabra corta, parte de una larga o un signo. Los modelos de lenguaje no ven letras, sino una fila de esos números.',
actores:['Tu texto','Cortador','Vocabulario','Modelo'],
pasos:[
[0,1,'«Impresionantemente»','El texto llega como una cadena de bytes. Para el ordenador, una letra con tilde ya puede ocupar dos.'],
[1,1,'Empieza por lo más pequeño','El cortador, o **tokenizador**, parte de los trozos mínimos y va uniendo los que aprendió a unir, siempre en el mismo orden.'],
[1,2,'¿Existe este trozo?','El vocabulario es una lista cerrada, a menudo con decenas o cientos de miles de trozos. Las palabras frecuentes están enteras. Las raras se componen con varios.'],
[2,1,'Números de cada trozo','A cada trozo le corresponde su posición en la lista. «Impresionantemente» puede quedar en tres o cuatro números, según el modelo.'],
[1,3,'La fila de números','El modelo cambia cada número por un vector que ha aprendido, y trabaja con esos vectores.'],
[3,2,'El siguiente es el 1.204','El modelo propone un número tras otro. Se buscan en la misma lista y se convierten en texto.']],
porque:[
{t:'Ni letras ni palabras',p:['Con letras, una frase sería una fila larguísima. Con palabras, la lista no acabaría nunca: nombres, erratas, conjugaciones. Los trozos intermedios cubren cualquier texto con una lista de tamaño fijo.','El método más conocido es **BPE**: une una y otra vez la pareja de símbolos vecinos que más se repite. Se inventó para comprimir datos y en 2015 se propuso para traducir palabras raras.']},
{t:'Lo que notas al usarlo',p:['Se paga y se limita por tokens, no por palabras. Un idioma con menos presencia en los textos de entrenamiento suele necesitar más trozos para decir lo mismo.','También explica algunos tropiezos. Contar las erres de una palabra es difícil si lo que ves son dos números y no las letras.']}],
codigo:{t:'Aprende a cortar palabras',p:['Son las palabras y las frecuencias del ejemplo del artículo original. `_` marca el final de la palabra.'],
src:String.raw`frecuencia = {"low": 5, "lower": 2, "newest": 6, "widest": 3}
cortes = {p: list(p) + ["_"] for p in frecuencia}

def unir(trozos, pareja):
    salida, i = [], 0
    while i < len(trozos):
        if i + 1 < len(trozos) and (trozos[i], trozos[i + 1]) == pareja:
            salida.append(trozos[i] + trozos[i + 1])
            i += 2
        else:
            salida.append(trozos[i])
            i += 1
    return salida

uniones = []
for _ in range(8):
    cuenta = {}
    for palabra, trozos in cortes.items():
        for pareja in zip(trozos, trozos[1:]):
            cuenta[pareja] = cuenta.get(pareja, 0) + frecuencia[palabra]
    mejor = min(cuenta, key=lambda p: (-cuenta[p], p))
    uniones.append(mejor)
    print(cuenta[mejor], "veces:", " + ".join(mejor))
    cortes = {p: unir(t, mejor) for p, t in cortes.items()}

for nueva in ["lowest", "slow"]:
    trozos = list(nueva) + ["_"]
    for pareja in uniones:
        trozos = unir(trozos, pareja)
    print(nueva, "->", trozos)
`,
observa:['«lowest» no estaba en los datos y aun así queda en dos trozos con sentido: `low` y `est_`.']},
ejercicio:{p:'Un servicio cobra 3 € por millón de tokens de entrada, precio inventado. Haces 500 consultas de 2.000 tokens. ¿Cuántos euros pagas por la entrada?',r:3,u:'€',pista:'¿Cuántos tokens son en total?',sol:['500 × 2.000 = 1.000.000 de tokens, es decir, 3 €.'],py:'print(500*2000/1e6*3)'},
test:[
['Escribes una palabra que no existe. ¿Qué hace el tokenizador?',['La divide en trozos conocidos','La cambia por la más parecida','La añade a su vocabulario'],0,'En el peor caso llega hasta los trozos mínimos, así que siempre puede.'],
['¿Qué une BPE en cada paso?',['Las dos palabras más largas','Las letras que suenan igual','La pareja vecina más repetida'],2,'Solo cuenta frecuencias. No sabe de gramática ni de sonidos.']],
practica:[['Mira los bytes de un texto','texto']],
fichas:['27.01','01.04','26.03'],
fuentes:[['Sennrich y otros · Neural Machine Translation of Rare Words with Subword Units (en inglés)','https://arxiv.org/pdf/1508.07909']]
})

dato('aprende-chatgpt',{grupo:'ia',orden:2,
titulo:'¿Cómo aprende un modelo como ChatGPT?',
corto:'Primero practica una sola cosa con muchísimo texto: adivinar el trozo siguiente. Luego se ajusta con ejemplos escritos por personas y con sus preferencias, para que responda en lugar de solo continuar.',
actores:['Textos','Modelo','Personas','Tú'],
pasos:[
[0,0,'Reunir y limpiar','Se juntan páginas, libros y código, se eliminan repeticiones y se filtra lo que no sirve. Todo se convierte en tokens.'],
[0,1,'La capital de Francia es…','El modelo recibe un fragmento y reparte probabilidades entre todos los tokens posibles. Al principio lo hace al azar.'],
[1,1,'Mide el error y corrige','Se mira qué probabilidad dio al token verdadero. La **retropropagación** calcula cómo mover cada parámetro para que la próxima vez sea un poco mayor.'],
[0,1,'Repite miles de millones de veces','GPT-3 tenía 175.000 millones de parámetros y se entrenó con 300.000 millones de tokens. Para acertar tanto, le conviene captar gramática, hechos y formas de razonar.'],
[2,1,'Ejemplos de buenas respuestas','El modelo solo sabe continuar textos. Con miles de preguntas y respuestas escritas por personas se le enseña a comportarse como un asistente.'],
[1,2,'¿Cuál de estas prefieres?','El modelo escribe varias respuestas y las personas las ordenan. Con esas decisiones se entrena otro modelo que puntúa.'],
[2,1,'Refuerza lo preferido','El asistente se ajusta para obtener más puntos. Este paso se llama aprendizaje por refuerzo con opiniones humanas, **RLHF**.'],
[1,3,'Te responde','Cuando lo usas ya no aprende: sus parámetros están fijos. Lo que recuerda de la conversación es el texto que se le vuelve a enviar.']],
porque:[
{t:'Una tarea tonta que obliga a mucho',p:['Para acertar la palabra que sigue a «el asesino era», ayuda haber entendido la novela. Nadie etiqueta nada: la respuesta correcta ya está en el texto. Por eso se puede entrenar con cantidades enormes.']},
{t:'El ajuste cambia el carácter',p:['En el estudio de InstructGPT, las personas preferían las respuestas de un modelo ajustado de 1.300 millones de parámetros a las de GPT-3, con unas 100 veces más.','Predecir texto probable no es lo mismo que decir la verdad. El ajuste reduce los errores, pero no los elimina. Si el dato importa, pide la fuente y compruébala.']}],
codigo:{t:'Un modelo de lenguaje que cabe en la pantalla',p:['Solo mira la palabra anterior y cuenta. Los grandes ajustan parámetros en lugar de contar, pero la tarea y la nota son las mismas.'],
src:String.raw`import math

texto = "el perro come . el gato come . el perro duerme . el gato duerme . el perro ladra ."
palabras = texto.split()

cuenta = {}
for a, b in zip(palabras, palabras[1:]):
    cuenta.setdefault(a, {})
    cuenta[a][b] = cuenta[a].get(b, 0) + 1

def probabilidad(a, b):
    return cuenta[a].get(b, 0) / sum(cuenta[a].values())

for b in sorted(cuenta["perro"]):
    print(f"perro -> {b:7} {probabilidad('perro', b):.2f}")

def error(frase):               # bits de sorpresa por palabra
    p = frase.split()
    bits = [-math.log(probabilidad(a, b), 2) for a, b in zip(p, p[1:])]
    return sum(bits) / len(bits)

print(f"el perro come .  {error('el perro come .'):.2f} bits")
print(f"el gato duerme . {error('el gato duerme .'):.2f} bits")

frase = ["el"]
while frase[-1] != "." and len(frase) < 8:
    opciones = cuenta[frase[-1]]
    frase.append(min(opciones, key=lambda b: (-opciones[b], b)))
print("Genera:", " ".join(frase))
`,
observa:['Si le pides la probabilidad de «el gato ladra», da cero, porque nunca lo vio. Un modelo de verdad reparte algo de probabilidad a todo y generaliza entre palabras parecidas.']},
ejercicio:{p:'El modelo dio al token correcto una probabilidad de 0,25. La sorpresa es −log_{2}(p). ¿Cuántos bits son?',r:2,u:'bits',pista:'0,25 es 1/4.',sol:['−log_{2}(1/4) = 2 bits. Si hubiera dado 0,5 sería 1 bit. Entrenar es bajar la media de este número.'],py:'import math\nprint(-math.log2(0.25))'},
test:[
['¿Quién pone la respuesta correcta en la primera fase?',['Personas que etiquetan frases','El propio texto','Un modelo más grande'],1,'El token que viene después ya está escrito.'],
['Corriges al modelo en una conversación. ¿Qué cambia en sus parámetros?',['Nada','Los de ese tema','Los de la última capa'],0,'Tu corrección solo está en el texto de esa charla. Una versión futura podría entrenarse con datos nuevos.']],
practica:[['Entrena una neurona lineal','neurona']],
fichas:['27.03','27.04','21.06'],
fuentes:[['Ouyang y otros · InstructGPT (en inglés)','https://arxiv.org/abs/2203.02155v1'],['Hoffmann y otros · Training Compute-Optimal Large Language Models (en inglés)','https://arxiv.org/pdf/2203.15556']]
})

dato('generar-imagen',{grupo:'ia',orden:3,
titulo:'¿Cómo genera imágenes una inteligencia artificial?',
corto:'Aprende a quitar ruido. Se entrena con fotos cada vez más estropeadas y, para crear una nueva, parte de ruido puro y lo limpia poco a poco en la dirección que marca tu texto.',
actores:['Tu texto','Red','Borrador','Imagen'],
pasos:[
[3,2,'Entrenar: estropear fotos','Se toma una foto con su descripción y se le añade ruido, desde un poco hasta que no se distingue nada. Como el ruido lo pones tú, sabes exactamente cuál es.'],
[2,1,'Entrenar: ¿qué ruido hay?','La red ve la foto estropeada y la descripción, e intenta señalar el ruido. Se compara con el verdadero y se corrige.'],
[0,1,'Un faro al amanecer','Ya entrenada, recibe tu petición convertida en vectores. Esos vectores guiarán cada paso.'],
[1,2,'Parte de ruido puro','El borrador inicial son números al azar. Con otro azar, llamado **semilla**, sale otra imagen para el mismo texto.'],
[2,1,'¿Qué sobra aquí?','La red estima el ruido del borrador teniendo en cuenta el texto. Al principio solo puede decidir manchas grandes: cielo arriba, mar abajo.'],
[1,2,'Quita una parte y repite','Se elimina solo un poco del ruido estimado y se vuelve a preguntar. En unas decenas de pasos aparecen los detalles.'],
[2,3,'Amplía el borrador','En muchos sistemas el borrador es una versión comprimida. Otra red lo convierte al final en los píxeles que ves.']],
porque:[
{t:'Poco a poco es más fácil',p:['Pintar un faro de una vez es difícil. Decir qué manchas sobran en una imagen un poco sucia es mucho más sencillo, y repetirlo muchas veces lleva al mismo sitio. La técnica se llama **difusión**.']},
{t:'Trabajar en pequeño',p:['El artículo de difusión latente, de 2021, propuso limpiar el ruido en una versión reducida. Con un factor 8, una imagen de 512 × 512 se trabaja como una cuadrícula de 64 × 64. Así cabe en una tarjeta gráfica doméstica.','La red no busca fotos ni las pega. Aun así, puede reproducir algunas que vio muchas veces, y de ahí parte del debate sobre los derechos de autor.']}],
codigo:{t:'Quitar ruido a un solo número',p:['Las «imágenes» de este mundo solo pueden ser −1 o 1. En lugar de una red, una fórmula exacta estima el número limpio. `quedan` es la parte de ruido.'],
src:String.raw`import math

def estimar_limpio(x, senal, ruido):
    return math.tanh(senal * x / ruido ** 2)      # solo vale si hay -1 y 1

def generar(x, pasos=8):
    camino = [x]
    for k in range(pasos, 0, -1):
        quedan, luego = k / (pasos + 1), (k - 1) / (pasos + 1)
        ruido, senal = quedan, math.sqrt(1 - quedan ** 2)
        limpio = estimar_limpio(x, senal, ruido)
        solo_ruido = (x - senal * limpio) / ruido
        x = math.sqrt(1 - luego ** 2) * limpio + luego * solo_ruido
        camino.append(x)
    return camino

for semilla in [0.3, 1.4, -0.1, -0.9]:
    print(" ".join(f"{v:.2f}".rjust(5) for v in generar(semilla)))
`,
observa:['Cada fila empieza en un azar distinto y acaba en 1 o en −1. Fíjate en la semilla −0,1: tarda más en decidirse porque está casi en medio.']},
ejercicio:{p:'Una imagen de 512 × 512 tiene 3 valores por píxel. El borrador mide 64 × 64 y tiene 4 valores por casilla. ¿Cuántas veces menos números maneja la red?',r:48,pista:'Calcula los dos totales y divide.',sol:['512 × 512 × 3 = 786.432 y 64 × 64 × 4 = 16.384. El cociente es 48.'],py:'print(512*512*3/(64*64*4))'},
test:[
['¿Qué aprende a hacer la red de difusión?',['Buscar la foto más parecida','Señalar el ruido de una imagen','Recortar y pegar objetos'],1,'Generar es aplicar esa habilidad muchas veces empezando por ruido puro.'],
['Repites el mismo texto y sale otra imagen. ¿Por qué?',['Ha cambiado el ruido inicial','El modelo ha aprendido de la anterior','El texto se lee en otro orden'],0,'Si fijas la semilla y el resto de ajustes, el resultado se puede repetir.']],
practica:[['Estima π con muestras aleatorias','azar'],['Entrena una neurona lineal','neurona']],
fichas:['21.05','21.07','04.05'],
fuentes:[['Ho y otros · Denoising Diffusion Probabilistic Models (en inglés)','https://arxiv.org/abs/2006.11239'],['Rombach y otros · Latent Diffusion Models (en inglés)','https://arxiv.org/pdf/2112.10752']]
})

dato('coste-ia',{grupo:'ia',orden:4,
titulo:'¿Cuánta memoria y dinero necesita un modelo de IA?',
corto:'La memoria depende de cuántos parámetros tiene, de los bits que ocupa cada uno y de lo larga que sea la conversación. Entrenar se paga una vez y crece con los datos. Responder se paga con cada palabra.',
actores:['Pregunta','GPU','Memoria','Respuesta'],
pasos:[
[2,1,'Cargar los parámetros','Antes de nada, todos los parámetros tienen que estar en la memoria de la GPU. Con 8.000 millones de parámetros a 2 bytes, son 16 GB.'],
[0,1,'Lee la pregunta de una vez','Los tokens de entrada se procesan juntos, y eso aprovecha bien la GPU. Por eso la entrada suele cobrarse más barata que la salida.'],
[1,2,'Guarda lo ya calculado','De cada token se conservan unos vectores para no repetir el trabajo. Es la **caché KV**, y crece con la conversación.'],
[2,1,'Lee todos los parámetros','Para producir un token, los datos del modelo tienen que pasar de la memoria al procesador. Muchas veces este viaje limita más que los cálculos.'],
[1,3,'Escribe un token','Sale un solo token. El siguiente depende de él, así que hay que volver al paso anterior.'],
[1,1,'Atiende a varios a la vez','Una misma lectura de los parámetros sirve para muchas conversaciones. Agruparlas reparte el coste, aunque cada una pueda esperar algo más.']],
porque:[
{t:'Menos bits, menos memoria',p:['Guardar cada parámetro con 4 bits en lugar de 16 divide entre cuatro la memoria y las lecturas. Se llama **cuantización**. Pierde algo de calidad, y por eso se mide antes de usarla.']},
{t:'Entrenar: una multiplicación',p:['Una regla muy usada estima el cálculo del entrenamiento en 6 × parámetros × tokens. Para Llama 3 de 405.000 millones, entrenado con 15,6 billones de tokens, da 3,8 × 10^{25} operaciones, la cifra que publicó Meta.','Un estudio de 2022 concluyó que conviene aumentar a la vez el modelo y los datos. Su modelo Chinchilla, de 70.000 millones de parámetros y 1,4 billones de tokens, superó a otros mayores entrenados con menos texto.']}],
codigo:{t:'Haz tu presupuesto de memoria',p:['Las medidas son las de Llama 3 8B: 32 capas y 8 cabezas de caché de 128 números. La velocidad de memoria es un ejemplo.'],
src:String.raw`parametros = 8e9
capas, cabezas, tamano = 32, 8, 128

def gigas_modelo(bits):
    return parametros * bits / 8 / 1e9

def gigas_cache(tokens, personas=1):
    por_token = 2 * capas * cabezas * tamano * 2    # dos vectores, 2 bytes
    return por_token * tokens * personas / 1e9

lectura = 120                                       # GB por segundo
for bits in [16, 8, 4]:
    g = gigas_modelo(bits)
    print(f"{bits:2} bits: {g:4.1f} GB, como mucho {lectura / g:.1f} tokens por segundo")
for tokens in [1000, 8000, 100000]:
    print(f"{tokens:6} tokens de conversación: {gigas_cache(tokens):5.2f} GB de caché")
print(f"20 personas con 8000 tokens: {gigas_cache(8000, 20):.1f} GB")

operaciones = 6 * 405e9 * 15.6e12
print(f"Entrenar el de 405.000 millones: {operaciones:.1e} operaciones")
`,
observa:['Con 20 conversaciones a la vez, la caché ocupa más que el propio modelo.']},
ejercicio:{p:'Un modelo tiene 70.000 millones de parámetros y los guardas con 4 bits cada uno. ¿Cuántos GB ocupan?',r:35,u:'GB',pista:'4 bits son medio byte.',sol:['70.000 millones × 0,5 bytes = 35.000 millones de bytes, 35 GB. Falta sumar la caché de la conversación.'],py:'print(70e9*0.5/1e9)'},
test:[
['La conversación se alarga mucho. ¿Qué ocupa más memoria?',['Los parámetros','El vocabulario','La caché de tokens'],2,'Los parámetros son siempre los mismos. La caché crece con cada token.'],
['¿Qué gana quien atiende muchas preguntas juntas?',['Aprovecha cada lectura del modelo','Usa menos parámetros por pregunta','Evita guardar las conversaciones'],0,'Los parámetros se leen una vez para todo el grupo.']],
practica:[['Sigue las referencias entre pila y memoria','memoria']],
fichas:['27.07','06.10','24.09'],
fuentes:[['Meta · The Llama 3 Herd of Models (en inglés)','https://arxiv.org/pdf/2407.21783'],['Hoffmann y otros · Training Compute-Optimal Large Language Models (en inglés)','https://arxiv.org/pdf/2203.15556']]
})
