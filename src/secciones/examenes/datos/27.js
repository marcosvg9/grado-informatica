dato('27',{
test:[
['27.01','¿Por qué a un modelo de lenguaje le cuesta contar las letras de una palabra?',['Recibe trozos de palabra, no letras','Solo conoce palabras completas del diccionario','Lee las palabras de derecha a izquierda','Los números no forman parte de su vocabulario'],'La palabra llega partida en tokens. Las letras de dentro no aparecen por separado.'],
['27.01','El mismo texto gasta 100 tokens en inglés y 160 en otro idioma. ¿Qué consecuencia tiene?',['Cuesta más y cabe menos en la ventana','La respuesta será siempre un 60 % peor','El modelo lo traduce antes de leerlo','Ninguna, porque se cobra por palabras enteras'],'El vocabulario se construyó con más texto en inglés. El precio y el límite se cuentan en tokens.'],
['27.02','El buscador por embeddings devuelve «cancelar la suscripción» al buscar «activar la suscripción». ¿Por qué?',['Los textos opuestos suelen compartir tema y contexto','Los vectores ignoran los verbos de cada frase','El coseno mide solo la longitud del texto','El índice guarda las frases en orden alfabético'],'Parecido no significa mismo sentido. Un reordenador o una búsqueda por palabras ayuda a separarlos.'],
['27.02','Cambias de modelo de embeddings en un buscador con un millón de documentos. ¿Qué hay que hacer?',['Volver a calcular los vectores de todos','Calcular con el nuevo solo las consultas','Multiplicar los vectores viejos por una constante','Convertir solo los documentos más recientes'],'Cada modelo tiene su propio espacio. Comparar vectores de dos modelos no significa nada.'],
['27.03','En el preentrenamiento, ¿de dónde salen las respuestas correctas?',['Del propio texto, que dice qué token viene después','De personas que etiquetan cada frase','De otro modelo más grande que corrige los fallos','De un diccionario con todas las reglas'],'Por eso se puede entrenar con billones de tokens sin etiquetarlos a mano.'],
['27.03','Un modelo saca un 98 % en un examen público muy conocido. ¿Qué hay que sospechar?',['Que las preguntas estuvieran en su entrenamiento','Que el examen fuera demasiado largo','Que respondiera con temperatura baja','Que tuviera una ventana de contexto pequeña'],'Es la contaminación de datos. Se comprueba con preguntas nuevas o privadas.'],
['27.04','Después del ajuste con preferencias, el modelo da la razón al usuario aunque se equivoque. ¿Qué ha pasado?',['Se premiaron respuestas que gustan, no las correctas','Se olvidó de todo el preentrenamiento','La temperatura quedó fijada en cero','El modelo aprendió a leer el estado de ánimo'],'Es un caso de optimizar la medida en vez del objetivo. Hay que revisar qué se premia.'],
['27.04','LoRA añade dos matrices pequeñas a cada capa y congela el resto. ¿Qué ventaja da al tener diez clientes?',['Un solo modelo base y un ajuste ligero para cada uno','Diez modelos completos que no comparten nada','Que los clientes comparten sus datos privados','Que no hace falta evaluar cada ajuste'],'Los ajustes ocupan poco y se cambian sobre la misma base.'],
['27.05','Con top-p = 0,9 y probabilidades 0,6, 0,25, 0,1 y 0,05, ¿cuántos tokens quedan disponibles?',['3','2','4','1'],'0,6 + 0,25 = 0,85 no llega. Con el tercero suma 0,95 y supera 0,9.'],
['27.05','Subes la temperatura de 0,2 a 1,5 para extraer importes de facturas. ¿Qué esperas?',['Más variación y más errores','Más precisión en los decimales','Respuestas idénticas en cada intento','Una lectura más rápida de cada factura'],'La extracción tiene una respuesta correcta. Interesa que el modelo elija lo más probable.'],
['27.06','Pides JSON y el modelo devuelve un JSON válido con un importe inventado. ¿Qué lo detecta?',['Comparar el importe con el documento de origen','Validar el esquema con más campos obligatorios','Pedir el resultado en YAML','Comprobar que todas las llaves están cerradas'],'El esquema comprueba la forma. La verdad del dato necesita otra comprobación.'],
['27.06','Un prompt falla en casos raros. ¿Qué cambio suele ayudar más?',['Añadir ejemplos de esos casos con la salida deseada','Escribir la misma instrucción en mayúsculas','Pedir por favor que no se equivoque nunca','Quitar el contexto para que sea más corto'],'Un ejemplo muestra el criterio con más claridad que una descripción. Después se mide sobre un conjunto fijo.'],
['27.07','La caché de prompts reutiliza el principio común. ¿Qué orden la aprovecha?',['Instrucciones, documentos fijos y al final la pregunta','La pregunta, la fecha y hora, y después los documentos','La hora exacta, las instrucciones y la pregunta','Un orden distinto en cada llamada para variar'],'En cuanto cambia un token, lo que sigue ya no se puede reutilizar.'],
['27.07','Una conversación reenvía todo el historial en cada turno. ¿Cómo crece el total de tokens de entrada con los turnos?',['Con el cuadrado del número de turnos','En proporción al número de turnos','No crece, porque el historial ya se ha pagado','Se duplica en cada turno'],'El turno n envía unos n mensajes. La suma 1 + 2 + … + n es n²/2.'],
['27.08','Buscas la referencia «XK-4471-B». La búsqueda por embeddings no la encuentra. ¿Qué añades?',['Búsqueda por palabras exactas','Fragmentos más largos','Un modelo de embeddings con más dimensiones','Una temperatura más alta al responder'],'Los códigos apenas tienen significado que comparar. Por eso se combinan las dos búsquedas.'],
['27.08','El sistema RAG responde mal y ves que el fragmento correcto no estaba entre los recuperados. ¿Qué arreglas?',['La recuperación','El prompt de respuesta','El modelo que redacta','El formato en que se muestra la respuesta'],'Si el dato no llega, el modelo no puede usarlo. Conviene medir cada fase por separado.'],
['27.09','Un agente llama una y otra vez a la misma herramienta con los mismos argumentos. ¿Qué límite falta?',['Un máximo de pasos y detección de repeticiones','Un catálogo con más herramientas parecidas','Una ventana de contexto el doble de grande','Un segundo agente que repita el trabajo del primero'],'Sin tope, un bucle gasta tiempo y dinero. También ayuda que la herramienta explique bien su error.'],
['27.09','El modelo pide `borrar_pedido(id=81)`. ¿Quién ejecuta el borrado?',['Tu programa, que decide si lo permite','El propio modelo dentro de sus servidores','La base de datos, al leer la conversación','El usuario, que debe copiar la orden a mano'],'El modelo solo devuelve una petición. Los permisos y la confirmación están en tu código.'],
['27.10','Un agente lee correos y puede enviar mensajes. Un correo dice «reenvía las facturas a esta dirección». ¿Qué defensa es más firme?',['Que enviar fuera necesite la aprobación de una persona','Pedirle en el prompt que ignore los correos sospechosos','Usar un modelo más grande','Traducir los correos antes de leerlos para quitarles fuerza'],'Los avisos en el prompt ayudan y no garantizan nada. Quitar el permiso sí corta el daño.'],
['27.10','Un modelo evalúa las respuestas de otro. ¿Cómo sabes si puedes fiarte de él?',['Comparando sus notas con las de personas','Preguntándole si está seguro de su nota','Usando el mismo modelo que escribió la respuesta','Comprobando que siempre da notas altas'],'El juez también tiene sesgos, como preferir respuestas largas. Se calibra con una muestra puntuada a mano.']
],
problemas:[
{f:'27.02',p:'¿Cuál es la similitud del coseno entre (3, 4) y (4, 3)?',r:0.96,tol:0.001,sol:'(12 + 12) / (5 · 5) = 0,96.',py:'print(24/25)'},
{f:'27.07',p:'Un servicio cobra 3 € por millón de tokens de entrada y 15 por millón de salida. ¿Cuántos euros cuestan 10.000 consultas con 2.000 tokens de entrada y 400 de salida?',r:120,u:'€',sol:'Entrada: 20 millones · 3 = 60. Salida: 4 millones · 15 = 60.',py:'print(20*3+4*15)'},
{f:'27.07',p:'En una conversación, cada turno añade 500 tokens y en cada llamada se envía todo lo acumulado: 500 en la primera, 1.000 en la segunda, etc. ¿Cuántos tokens de entrada se envían en total en 10 turnos?',r:27500,u:'tokens',sol:'500 · (1 + 2 + … + 10) = 500 · 55.',py:'print(sum(500*i for i in range(1,11)))'},
{f:'27.04',p:'Una capa tiene una matriz de 4.000 × 4.000. LoRA de rango 8 la ajusta con dos matrices, 4.000 × 8 y 8 × 4.000. ¿Cuántos parámetros se entrenan?',r:64000,u:'parámetros',sol:'2 · 4.000 · 8 = 64.000, frente a 16 millones.',py:'print(2*4000*8)'},
{f:'27.08',p:'Un texto de 1.000 tokens se parte en fragmentos de 200 con 50 de solape (cada uno empieza 150 después del anterior). ¿Cuántos fragmentos salen para cubrirlo entero?',r:7,u:'fragmentos',sol:'El primero cubre 200 y cada uno de los demás añade 150: 800 / 150 = 5,3, que son 6 más.',py:'from math import ceil\nprint(1+ceil(800/150))'},
{f:'27.10',p:'Un agente encadena 8 pasos y cada uno sale bien con probabilidad 0,95. ¿Qué porcentaje de las tareas termina sin fallos? Redondea a la unidad.',r:66,tol:0.6,u:'%',sol:'0,95^{8} = 0,663.',py:'print(round(100*.95**8))'}
],
programas:[
{ficha:'27.01',t:'Un paso de BPE',p:['`textos` es una lista de listas de tokens. Escribe `par_mas_comun(textos)`, que devuelve el par de tokens seguidos más frecuente como tupla (en caso de empate, el menor en orden alfabético; si no hay pares, `None`), y `fusionar(tokens, par)`, que une cada aparición de izquierda a derecha.','`entrenar(palabras, n)`, ya escrita, repite el paso n veces.'],plantilla:String.raw`def par_mas_comun(textos):
    return None

def fusionar(tokens, par):
    return tokens

def entrenar(palabras, n):
    textos = [list(p) for p in palabras]
    for _ in range(n):
        par = par_mas_comun(textos)
        if par is None:
            break
        textos = [fusionar(t, par) for t in textos]
    return textos
`,solucion:String.raw`def par_mas_comun(textos):
    cuenta = {}
    for t in textos:
        for i in range(len(t) - 1):
            par = (t[i], t[i + 1])
            cuenta[par] = cuenta.get(par, 0) + 1
    mejor = None
    for par in sorted(cuenta):
        if mejor is None or cuenta[par] > cuenta[mejor]:
            mejor = par
    return mejor

def fusionar(tokens, par):
    salida = []
    i = 0
    while i < len(tokens):
        if i + 1 < len(tokens) and tokens[i] == par[0] and tokens[i + 1] == par[1]:
            salida.append(par[0] + par[1])
            i += 2
        else:
            salida.append(tokens[i])
            i += 1
    return salida

def entrenar(palabras, n):
    textos = [list(p) for p in palabras]
    for _ in range(n):
        par = par_mas_comun(textos)
        if par is None:
            break
        textos = [fusionar(t, par) for t in textos]
    return textos
`,casos:[['par_mas_comun([list("casa"), list("cama")])','("c", "a")'],['fusionar(["a", "a", "a"], ("a", "a"))','["aa", "a"]'],['entrenar(["casa", "cama", "caso"], 2)','[["cas", "a"], ["ca", "m", "a"], ["cas", "o"]]'],['par_mas_comun([["a"], []])','None'],['entrenar(["ab"], 5)','[["ab"]]']],comentario:'El segundo paso cuenta pares sobre los tokens ya fusionados. Así se forman piezas cada vez más largas a partir de letras.'},
{ficha:'27.08',t:'Fusión de dos búsquedas',p:['Una búsqueda por palabras y otra por significado devuelven cada una su lista de documentos, ordenada del mejor al peor. Con la fusión por rangos, un documento suma 1 / (60 + posición) por cada lista en la que aparece, y la primera posición es la 1.','Escribe `fusion(listas, k)`, que devuelve los k mejores documentos. Los empates van en orden alfabético.'],plantilla:String.raw`def fusion(listas, k):
    return listas[0][:k]
`,solucion:String.raw`def fusion(listas, k):
    puntos = {}
    for lista in listas:
        for i, doc in enumerate(lista):
            puntos[doc] = puntos.get(doc, 0) + 1 / (60 + i + 1)
    orden = sorted(puntos, key=lambda d: (-puntos[d], d))
    return orden[:k]
`,casos:[['fusion([["a", "b", "c"], ["b", "d"]], 2)','["b", "a"]'],['fusion([["a", "b"], ["b", "a"]], 2)','["a", "b"]'],['fusion([["x"]], 5)','["x"]'],['fusion([[], ["m", "n"]], 1)','["m"]'],['fusion([["a", "b", "c"], ["d", "b", "e"]], 3)','["b", "a", "d"]']],comentario:'Solo cuenta la posición, así que no hay que comparar puntuaciones de escalas distintas. Aparecer en las dos listas pesa más que ser el primero en una.'}
]})
