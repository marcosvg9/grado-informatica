// Bloque 20 · Ciencia e ingeniería de datos
ampliar('20.01',{
minutos:55,
clave:'Una tabla guardada en disco es una secuencia de bytes. El orden en que colocas esos bytes, por filas o por columnas, decide qué se puede leer rápido. Y lo que el formato no guarda, como los tipos, hay que volver a adivinarlo cada vez.',
objetivos:['Leer y escribir CSV sin perder datos por comas, comillas o acentos.','Explicar qué diferencia hay entre guardar por filas y por columnas.','Estimar cuántos bytes hay que leer para una consulta.','Elegir formato según quién lee los datos y para qué.'],
requiere:['01.06','09.09','15.02'],
abre:['20.03','20.08','20.09'],
desarrollo:[
{t:'CSV: simple hasta que deja de serlo',p:[
'Exportas los resultados de una carrera a CSV. Cada fila es una línea y las comas separan los campos. Se abre en cualquier programa y se lee a simple vista. Por eso está en todas partes.',
'El primer problema llega con un corredor apuntado como `García, Ana`. Esa coma no separa campos. La solución es encerrar el campo entre comillas dobles, y si dentro hay una comilla, escribirla dos veces. Un campo entre comillas puede contener incluso un salto de línea, así que partir el archivo por líneas y por comas falla.',
{nota:'En España muchos programas exportan con punto y coma, porque la coma es el separador decimal. Mira siempre las primeras líneas antes de leer un archivo y usa una biblioteca, no `split`.'}]},
{t:'Lo que un CSV no dice',p:[
'Un CSV solo contiene texto. Quien lo lee tiene que decidir qué es cada columna, y a veces se equivoca:',
{lista:['El código postal `08001` se convierte en el número 8001 y pierde el cero.','`03/04/2026` puede ser 3 de abril o 4 de marzo.','Un campo vacío puede ser «no se sabe», «no procede» o un texto vacío.','La codificación tampoco consta. Si se leyó mal, «Muñoz» aparece como «MuÃ±oz».']},
'La defensa es declarar los tipos al leer y acompañar el archivo con una nota que explique columnas, unidades y codificación. Con UTF-8, fechas como `2026-04-03` y punto decimal evitas casi todos los malentendidos.']},
{t:'Por filas o por columnas',p:[
'Una base de datos de inscripciones lee y escribe corredores completos. Le conviene guardar juntos los datos de cada uno: formato **por filas**. Un análisis pregunta por la media de tiempos de un millón de corredores. Solo le interesa una columna, y leer las demás es trabajo perdido.',
'Los formatos **por columnas**, como Parquet, guardan juntos todos los valores de cada columna. Tienen dos ventajas: se leen solo las columnas pedidas y se comprimen mejor, porque los valores vecinos se parecen.',
{figura:faNiveles({titulo:'Orden en disco por filas y por columnas',niveles:[['A1 B1 C1','A2 B2 C2','A3 B3 C3'],['A1 A2 A3','B1 B2 B3','C1 C2 C3']],notas:['Por filas','Por columnas']}),pie:'Las letras son columnas y los números, filas. Los mismos nueve valores en dos órdenes.'}]},
{t:'Dentro de un archivo Parquet',p:[
'Parquet divide la tabla en **grupos de filas** y, dentro de cada grupo, guarda un trozo por columna. Al final del archivo hay un índice con los tipos y, para cada trozo, su posición y normalmente su mínimo y su máximo.',
'Con ese índice, una consulta como «tiempos de más de cuatro horas» puede saltarse grupos enteros cuyo máximo sea menor. Leer menos es la optimización que más ayuda.',
'A cambio, no se puede abrir con un editor de texto ni añadir una línea al final sin más. Está pensado para escribir una vez y leer muchas.',
{tabla:{cab:['Uso','Formato razonable'],filas:[['Enviar una tabla pequeña a una persona','CSV en UTF-8 u hoja de cálculo'],['Intercambiar datos con una API','JSON'],['Guardar datos para análisis','Parquet'],['Una aplicación que edita registros','Base de datos, por ejemplo SQLite']]}}]}
],
formal:[
{n:'Lectura por filas',f:'bytes = n · Σ w_{j}, con j en todas las columnas',d:'n filas y w_{j} bytes por valor de la columna j. Aunque pidas una, se recorren todas.'},
{n:'Lectura por columnas',f:'bytes = n · Σ w_{j}, con j solo en las columnas pedidas',d:'La ventaja crece con el número de columnas que no necesitas.'},
{n:'Codificación por repeticiones (RLE)',f:'v, v, v, w, w → (v, 3), (w, 2)',d:'Sale a cuenta si hay rachas largas. Ordenar por esa columna las alarga.'},
{n:'Codificación por diccionario',f:'bytes ≈ d · w + n · ⌈log_{2} d⌉ / 8',d:'Los d valores distintos se guardan una vez y cada fila guarda un número corto.'}],
ejemplo:{t:'Media de una columna en un millón de filas',p:[
'La tabla tiene 1.000.000 de corredores y cuatro columnas: nombre (20 bytes), club (12), categoría (4) y tiempo (4). Quieres el tiempo medio por categoría.',
{pasos:[
['Por filas','Cada fila ocupa 40 bytes. Se leen 40 MB.'],
['Por columnas','Hacen falta categoría y tiempo: 8 bytes por fila, 8 MB.'],
['Comprime la categoría','Hay 8 categorías distintas. Con diccionario bastan 3 bits por fila en lugar de 32.'],
['Suma de nuevo','El tiempo sigue en 4 MB y la categoría baja a 0,375 MB.']]}],
traza:{cab:['Forma de guardar','Bytes por fila leídos','Total'],filas:[['Por filas','40','40 MB'],['Por columnas','8','8 MB'],['Columnas y diccionario en categoría','4,375','4,375 MB']]},
fin:['La consulta lee unas nueve veces menos. El cálculo de la media no ha cambiado.','Si la pregunta fuera «dame todos los datos del dorsal 42», el formato por filas estaría en mejor posición.']},
codigo:[{t:'Leer CSV de verdad',p:['El programa parte una línea con `split` y después con un lector que recuerda si está dentro de comillas. En tu ordenador usarías el módulo `csv`, que en esta página no está.'],
src:String.raw`def leer_csv(texto):
    filas, fila, campo, dentro = [], [], "", False
    i = 0
    while i < len(texto):
        c = texto[i]
        if dentro:
            if c == '"' and texto[i+1:i+2] == '"':
                campo += '"'
                i += 1
            elif c == '"':
                dentro = False
            else:
                campo += c
        elif c == '"':
            dentro = True
        elif c == ",":
            fila.append(campo)
            campo = ""
        elif c == "\n":
            filas.append(fila + [campo])
            fila, campo = [], ""
        else:
            campo += c
        i += 1
    if campo or fila:
        filas.append(fila + [campo])
    return filas

datos = 'dorsal,nombre,cp\n7,"García, Ana",08001\n9,"Luis ""El Rayo"" Gil",28013\n'

print("Con split:", datos.split("\n")[1].split(","))
for f in leer_csv(datos):
    print(len(f), "campos:", f)

cp = leer_csv(datos)[1][2]
print("código postal como texto:", cp, "| como número:", int(cp))`,
observa:['Con `split` la fila de Ana sale con cuatro campos. El lector devuelve tres y conserva la coma.','Añade un salto de línea dentro de un nombre entre comillas. El lector lo mantiene en el mismo campo.']}],
ejercicios:[
{p:'Una tabla tiene 2.000.000 de filas y 50 columnas de 8 bytes. Una consulta usa 3 columnas. ¿Cuántos MB se leen con un formato por columnas sin comprimir? Usa 1 MB = 1.000.000 de bytes.',r:48,u:'MB',pista:'Filas por columnas pedidas por bytes.',sol:'2.000.000 × 3 × 8 = 48.000.000 bytes = 48 MB. Por filas serían 800 MB.',py:'print(2000000*3*8/1e6)'},
{p:'Una columna de país ocupa 10 bytes por valor en 1.000.000 de filas y tiene 200 países distintos. Con diccionario, cada fila guarda un código de 8 bits y el diccionario se guarda una vez. ¿Cuántos bytes ocupa en total?',r:1002000,u:'bytes',pista:'Diccionario: 200 × 10. Códigos: 1 byte por fila.',sol:'2.000 + 1.000.000 = 1.002.000 bytes, unas diez veces menos que los 10.000.000 iniciales.',py:'print(200*10+1000000)'},
{p:'¿Cuántas parejas (valor, repeticiones) produce RLE con la secuencia S S S V V S V V V V?',r:4,u:'parejas',pista:'Cuenta rachas, no valores distintos.',sol:'Las rachas son SSS, VV, S y VVVV. Si ordenas la columna quedan dos.',py:'import itertools\nprint(len(list(itertools.groupby("SSSVVSVVVV"))))'}],
reto:{t:'Comprimir por repeticiones',p:['Completa `rle(valores)`. Debe devolver una lista de parejas `(valor, veces)` con las rachas consecutivas, en orden.'],
plantilla:String.raw`def rle(valores):
    # Compara cada valor con el de la última pareja
    pass`,
solucion:String.raw`def rle(valores):
    salida = []
    for v in valores:
        if salida and salida[-1][0] == v:
            salida[-1] = (v, salida[-1][1] + 1)
        else:
            salida.append((v, 1))
    return salida`,
casos:[['rle(["S", "S", "V"])','[("S", 2), ("V", 1)]'],['rle([])','[]'],['rle([5])','[(5, 1)]'],['rle([1, 2, 1])','[(1, 1), (2, 1), (1, 1)]'],['rle([0, 0, 0, 0])','[(0, 4)]']],
comentario:'Con datos sin rachas el resultado ocupa más que el original. Los formatos reales eligen la codificación trozo a trozo según lo que sale más corto.'},
practica:['En pandas, `pd.read_csv("carrera.csv", dtype={"cp": "string"})` evita perder ceros. Después puedes guardar con `to_parquet` y leer solo lo que uses con `pd.read_parquet("carrera.parquet", columns=["categoria", "tiempo"])`.','Guarda siempre el archivo original tal como llegó y trabaja sobre una copia convertida. Si más tarde descubres un error de lectura, podrás repetir la conversión.','Muchos archivos pequeños son tan incómodos como uno gigantesco. Abrir diez mil archivos de 20 KB cuesta más que leer unos pocos de 100 MB con los mismos datos.'],
errores:[
['Partir un CSV por comas a mano','Falla con comas, comillas y saltos dentro de un campo. Usa una biblioteca.'],
['Tratar los códigos como números','Códigos postales, teléfonos y dorsales no se suman. Léelos como texto.'],
['Abrir y guardar un CSV en una hoja de cálculo sin mirar','El programa puede cambiar fechas, quitar ceros o redondear identificadores largos.'],
['Elegir Parquet para editar registro a registro','Cambiar una fila obliga a reescribir. Para eso está una base de datos.']],
test:[
['¿Cómo se escribe en CSV un campo que contiene una coma?',['Entre comillas dobles','Con una barra invertida delante','Con un espacio antes de la coma'],0,'Las comillas indican que la coma forma parte del valor.'],
['¿Qué consulta aprovecha mejor un formato por columnas?',['Recuperar un registro con todos sus campos','Calcular la media de una columna de muchas','Modificar el teléfono de una persona'],1,'Solo lee los bytes de esa columna.'],
['¿Para qué guarda Parquet el mínimo y el máximo de cada trozo?',['Para saltarse trozos que no pueden cumplir el filtro','Para reconstruir los valores que se hayan dañado en el disco','Para rellenar los huecos de la columna'],0,'Si el máximo es menor que lo buscado, no hace falta leerlo.'],
['Un código postal aparece como 8001. ¿Qué ha pasado?',['Se leyó como número','Se redondeó al guardar','Se leyó con otra codificación'],0,'Al convertirlo en número se pierde el cero inicial.'],
['¿Qué ayuda a comprimir por repeticiones?',['Ordenar por esa columna','Mezclar las filas al azar','Dividir cada columna en dos'],0,'Agrupa los valores iguales y alarga las rachas.']],
fuentes:[['RFC 4180 · Formato CSV (inglés)','https://www.rfc-editor.org/rfc/rfc4180'],['Apache Parquet · Formato de archivo (inglés)','https://parquet.apache.org/docs/file-format/'],['Apache Parquet · Conceptos (inglés)','https://parquet.apache.org/docs/concepts/']]
})

ampliar('20.02',{
minutos:55,
clave:'Pedir datos a una API es una conversación con un servidor que puede tardar, fallar o pedirte que vayas más despacio. Un buen programa de descarga cuenta con ello: pagina, espera, reintenta con cabeza y guarda lo que recibe.',
objetivos:['Recorrer una API paginada sin saltarte ni repetir registros.','Distinguir los errores que se reintentan de los que no.','Calcular esperas crecientes con un límite.','Planificar una descarga que se pueda reanudar.'],
requiere:['08.08','16.08','18.02'],
abre:['20.03','20.07'],
desarrollo:[
{t:'Una petición no es una lectura de archivo',p:[
'Quieres los resultados de todas las carreras del año. La API responde con JSON, de cien en cien. En total son 340 carreras. Tu programa tiene que hacer cuatro peticiones y juntar las respuestas, y en cualquiera de ellas puede caerse la conexión.',
'Una petición mínima responsable indica cuánto está dispuesta a esperar, comprueba el código de estado y solo entonces interpreta el contenido.',
{codigo:'import requests\n\nr = requests.get(\n    "https://api.example.com/carreras",\n    params={"anio": 2026, "pagina": 1},\n    timeout=10,\n)\nr.raise_for_status()\ndatos = r.json()'},
'Sin `timeout`, el programa puede quedarse esperando para siempre. Este código se ejecuta en tu ordenador, porque la página no puede salir a internet con Python.']},
{t:'Paginación: por número o por cursor',p:[
'Con **número de página** pides la 1, la 2, la 3. Es cómodo y tiene una trampa. Si mientras descargas alguien añade una carrera al principio, todo se desplaza un puesto: el último registro de la página 1 reaparece en la 2. Si borran una, te saltas otra.',
'Con **cursor**, cada respuesta incluye una marca del punto donde te quedaste, por ejemplo el último identificador. Pides «lo que viene después de este». Los cambios anteriores no te afectan.',
'En los dos casos, elimina repetidos por identificador y no supongas cuántas páginas hay. Se para cuando la respuesta lo indica.']},
{t:'Errores que se reintentan y errores que no',p:[
{tabla:{cab:['Código','Significado','Qué hacer'],filas:[['200','Correcto','Procesar'],['400, 404','La petición está mal o no existe','No reintentar. Corregir'],['401, 403','Falta permiso','No reintentar. Revisar la clave'],['429','Demasiadas peticiones','Esperar lo que indique y reintentar'],['500, 502, 503','Fallo del servidor','Reintentar con espera'],['Sin respuesta','Red o tiempo agotado','Reintentar con espera']]}},
'Reintentar al instante empeora las cosas: si el servidor está saturado, le mandas más trabajo. La **espera exponencial** duplica la pausa en cada intento (1, 2, 4, 8 segundos) hasta un tope. Se añade un poco de azar para que mil clientes que fallaron a la vez no vuelvan todos en el mismo instante.',
'La respuesta 429 puede traer una cabecera `Retry-After` con los segundos de espera. Si está, manda ella.']},
{t:'Descargar para poder repetir',p:[
{lista:['**Guarda la respuesta cruda** antes de transformarla. Si te equivocas al limpiar, no tendrás que volver a pedirla.','**Apunta por dónde vas.** Si se corta en la petición 3.000, continúa desde ahí.','**Pide solo lo nuevo** cuando la API lo permita, con un filtro por fecha de modificación.','**Anota la procedencia:** dirección, parámetros y hora.']},
'Lee las condiciones de uso. Que un dato sea accesible no significa que puedas republicarlo, y si hay personas identificables se aplica lo visto en [[19.02]]. Respeta los límites de velocidad aunque no te bloqueen.']}
],
formal:[
{n:'Número de peticiones',f:'P = ⌈N / tamaño de página⌉',d:'Con 340 registros y páginas de 100 son 4. Algunas API obligan a una más, vacía, para saber que has terminado.'},
{n:'Espera exponencial con tope',f:'e_{i} = mín(tope, base · 2^{i}), con i = 0, 1, 2…',d:'La variante con azar toma un valor uniforme entre 0 y e_{i}.'},
{n:'Duración mínima con límite',f:'T ≥ P / L',d:'L es el límite de peticiones por segundo. Descargar en paralelo no lo mejora si el límite es por cuenta.'},
{n:'Descarga completa',f:'P(éxito) = (1 − q^{k})^{P}',d:'q es la probabilidad de fallo de un intento y k los intentos por petición, si los fallos son independientes.'}],
ejemplo:{t:'Una descarga con tropiezos',p:[
'Hay 250 registros en páginas de 100. La espera empieza en 1 segundo y se duplica. En la segunda página el servidor falla dos veces y en la tercera pide ir más despacio.',
{pasos:[
['Mira el estado','Decide si se procesa, se reintenta o se abandona.'],
['Aplica la espera','Se reinicia en cada página que sale bien.'],
['Comprueba el final','La tercera página trae 50 registros y no tiene cursor siguiente.']]}],
traza:{cab:['Petición','Respuesta','Espera','Registros acumulados'],filas:[['Página 1','200','0 s','100'],['Página 2','503','1 s','100'],['Página 2, intento 2','503','2 s','100'],['Página 2, intento 3','200','0 s','200'],['Página 3','429, Retry-After: 5','5 s','200'],['Página 3, intento 2','200, sin siguiente','0 s','250']]},
fin:['Seis peticiones para tres páginas y ocho segundos de espera. Sin reintentos, la descarga habría terminado con 100 registros. Lo peor sería que el programa los diera por buenos sin avisar.']},
codigo:[{t:'Descarga con una API simulada',p:['La clase `Api` imita un servidor que falla de forma prevista. El reloj también es simulado, así que no hay que esperar de verdad.'],
src:String.raw`class Api:
    def __init__(self, total, fallos):
        self.datos = [{"id": i, "nombre": f"Carrera {i}"} for i in range(1, total + 1)]
        self.fallos = fallos      # número de petición -> (estado, espera pedida)
        self.n = 0

    def pedir(self, despues_de=0, limite=100):
        self.n += 1
        if self.n in self.fallos:
            estado, espera = self.fallos[self.n]
            return estado, {"retry_after": espera}
        pagina = [d for d in self.datos if d["id"] > despues_de][:limite]
        hay_mas = pagina and pagina[-1]["id"] < len(self.datos)
        return 200, {"items": pagina, "cursor": pagina[-1]["id"] if hay_mas else None}

def descargar(api, base=1, tope=30, max_intentos=5):
    cursor, todo, reloj = 0, [], 0
    while cursor is not None:
        for intento in range(max_intentos):
            estado, cuerpo = api.pedir(cursor)
            if estado == 200:
                break
            if estado not in (429, 500, 502, 503):
                raise RuntimeError(f"error {estado}, no se reintenta")
            espera = cuerpo["retry_after"] or min(tope, base * 2 ** intento)
            print(f"  petición {api.n}: {estado}, espero {espera} s")
            reloj += espera
        else:
            raise RuntimeError("demasiados intentos")
        todo += cuerpo["items"]
        cursor = cuerpo["cursor"]
        print(f"petición {api.n}: llevo {len(todo)}, siguiente cursor {cursor}")
    return todo, reloj

api = Api(250, {2: (503, None), 3: (503, None), 5: (429, 5)})
filas, reloj = descargar(api)
print(len(filas), "registros,", len({f["id"] for f in filas}), "distintos,", reloj, "s de espera")

try:
    descargar(Api(250, {2: (403, None)}))
except RuntimeError as e:
    print("Se detiene:", e)`,
observa:['El `else` del `for` se ejecuta solo si el bucle termina sin `break`, es decir, cuando se agotan los intentos.','Cambia el 403 por un 503. La segunda descarga termina bien. Decide en cada proyecto qué códigos merecen otro intento.']}],
ejercicios:[
{p:'Una API tiene 12.340 registros y admite páginas de 200. ¿Cuántas peticiones con datos hacen falta?',r:62,u:'peticiones',pista:'Divide y redondea hacia arriba.',sol:'12.340 / 200 = 61,7. La última página trae 140 registros. Son 62.',py:'import math\nprint(math.ceil(12340/200))'},
{p:'La espera empieza en 1 segundo, se duplica y tiene un tope de 20. ¿Cuántos segundos se espera en total tras 7 fallos seguidos?',r:71,u:'segundos',pista:'Escribe la serie: 1, 2, 4, 8, 16 y después el tope.',sol:'1 + 2 + 4 + 8 + 16 + 20 + 20 = 71.',py:'print(sum(min(20,2**i) for i in range(7)))'},
{p:'Cada intento falla con probabilidad 0,1 y hay 100 peticiones sin reintentos. ¿Qué probabilidad, en porcentaje, hay de completar la descarga? Redondea a cuatro decimales.',r:0.0027,tol:0.0001,u:'%',pista:'Es 0,9^{100}.',sol:'0,9^{100} = 0,0000266, o sea, 0,0027 %. Con tres intentos por petición sería (1 − 0,001)^{100}, un 90,5 %.',py:'print(round(0.9**100*100,4))'}],
reto:{t:'Unir páginas sin repetidos',p:['Completa `unir(paginas)`. Recibe una lista de páginas y cada página es una lista de diccionarios con `"id"`. Devuelve una sola lista en el orden de primera aparición. Si un `id` se repite, conserva la versión que llegó más tarde, pero en la posición original.'],
plantilla:String.raw`def unir(paginas):
    # Un diccionario por id conserva el orden de inserción
    pass`,
solucion:String.raw`def unir(paginas):
    orden, ultimo = [], {}
    for pagina in paginas:
        for r in pagina:
            if r["id"] not in ultimo:
                orden.append(r["id"])
            ultimo[r["id"]] = r
    return [ultimo[i] for i in orden]`,
casos:[['unir([[{"id": 1}, {"id": 2}], [{"id": 2}, {"id": 3}]])','[{"id": 1}, {"id": 2}, {"id": 3}]'],['unir([])','[]'],['unir([[], []])','[]'],['unir([[{"id": 1, "v": "a"}, {"id": 2, "v": "b"}], [{"id": 1, "v": "z"}]])','[{"id": 1, "v": "z"}, {"id": 2, "v": "b"}]'],['unir([[{"id": 5}], [{"id": 5}], [{"id": 5}]])','[{"id": 5}]']],
comentario:'Con paginación por número los repetidos aparecen cuando la tabla cambia durante la descarga. Conservar la última versión supone que lo recibido después es más reciente.'},
practica:['Antes de programar, busca si hay una descarga completa. Muchos portales de datos abiertos ofrecen un archivo diario. Un solo archivo es más rápido y amable que diez mil peticiones.','Guarda la clave de la API como un secreto y no la escribas en el cuaderno que vas a compartir. Comprueba también que no aparece en la dirección que imprimes en los registros.','Al terminar, compara lo recibido con lo esperado. Muchas API incluyen un total. Si dice 12.340 y tienes 12.200, algo ha fallado aunque no haya habido ningún error.'],
errores:[
['No poner tiempo límite','Una conexión colgada deja el proceso parado sin mensaje alguno.'],
['Reintentar un 400 o un 403','La misma petición dará el mismo resultado. Gasta tu cuota y ensucia los registros.'],
['Reintentar sin espera','Agravas la saturación que causó el fallo y puedes acabar bloqueado.'],
['Dar por buena una descarga parcial','El programa debe fallar de forma visible si no llega al final. Un conjunto incompleto lleva a conclusiones falsas.']],
test:[
['Recibes un 429 con Retry-After: 30. ¿Qué haces?',['Reintentar enseguida con otra petición igual','Esperar 30 segundos y reintentar','Dividir la petición en 30 más pequeñas'],1,'El servidor te dice cuándo volver.'],
['¿Qué ventaja tiene un cursor frente al número de página?',['Las altas y bajas no desplazan los resultados','Permite saltar a cualquier página','El servidor no tiene que ordenar nada'],0,'Pide lo que sigue a un registro concreto. A cambio, no se puede saltar a la página 50.'],
['¿Por qué añadir azar a la espera?',['Para que muchos clientes no reintenten a la vez','Para que cada cliente espere menos','Para que el servidor no los cuente'],0,'Reparte las peticiones en el tiempo.'],
['¿Qué guardas primero?',['La tabla ya limpia y con tipos','La respuesta tal como llegó','Los registros sin errores'],1,'Permite repetir la limpieza sin descargar de nuevo.'],
['¿Cuál de estos errores tiene sentido reintentar?',['404','401','503'],2,'Es un fallo temporal del servidor. Los otros dependen de tu petición.']],
fuentes:[['MDN · 429 Too Many Requests (inglés)','https://developer.mozilla.org/docs/Web/HTTP/Reference/Status/429'],['AWS · Reintentos, tiempos límite y variación aleatoria (inglés)','https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter'],['Requests · Guía rápida (inglés)','https://requests.readthedocs.io/en/latest/user/quickstart/']]
})

ampliar('20.03',{
minutos:65,
clave:'Limpiar datos es tomar decisiones, no borrar lo que molesta. Cada cambio debe tener un motivo, dejar rastro y poder repetirse. El objetivo es que cada fila represente una cosa y cada columna guarde un solo tipo de dato.',
objetivos:['Diagnosticar una tabla antes de tocarla.','Tratar valores ausentes según su causa.','Eliminar duplicados con un criterio explícito.','Unir tablas comprobando que no se multiplican las filas.'],
requiere:['09.07','15.05','20.01'],
abre:['20.04','20.07','20.10','21.01'],
desarrollo:[
{t:'Mirar antes de limpiar',p:[
'Llega un archivo con 1.204 resultados. La tentación es calcular la media enseguida. Dedica cinco minutos a mirar: cuántas filas hay, qué tipo tiene cada columna, cuántos huecos, qué valores raros.',
{codigo:'import pandas as pd\n\ndf = pd.read_csv("carrera.csv", dtype={"dorsal": "string"})\ndf.shape                          # filas y columnas\ndf.dtypes                         # tipo de cada columna\ndf.isna().sum()                   # huecos por columna\ndf["categoria"].value_counts(dropna=False)\ndf.describe()                     # mínimos y máximos sospechosos'},
'Casi siempre aparece algo. Una categoría escrita de cuatro formas, tiempos de 0 segundos, una edad de 219. Si la columna `tiempo` sale como texto, hay al menos un valor que no es un número.']},
{t:'Ordenar la forma de la tabla',p:[
'Una tabla cómoda cumple tres reglas: cada variable en una columna, cada observación en una fila y un valor por celda. Una hoja con columnas `km5`, `km10` y `km15` es cómoda para leer e incómoda para calcular. Con `melt` pasa a tener las columnas `dorsal`, `km` y `tiempo`.',
'Después se unifican textos: quitar espacios, pasar a minúsculas y aplicar una tabla de equivalencias. `" Sénior"`, `"SENIOR"` y `"sen."` son la misma categoría. Escribe las equivalencias en un diccionario, para que cualquiera pueda revisarlas.']},
{t:'Valores que faltan',p:[
'Un hueco en `tiempo` puede significar que el corredor abandonó, que el chip falló o que nadie lo escribió. La causa decide el tratamiento:',
{lista:['**Dejar el hueco.** Es lo más honesto. pandas ignora los ausentes en medias y sumas.','**Eliminar la fila.** Válido si son pocas y su ausencia no depende de lo que estudias. Si faltan sobre todo los lentos, la media quedará sesgada.','**Rellenar.** Con la mediana, con el valor anterior en una serie o con un modelo. Añade una columna que indique qué valores son inventados.']},
'Rellenar con cero es un error clásico. Un cero es un dato: dice que alguien tardó cero segundos.',
{nota:'Comprueba los valores que se disfrazan: 999, -1, "N/A", "s/d" o 1900-01-01 suelen querer decir «no se sabe».'}]},
{t:'Duplicados y uniones',p:[
'Dos filas idénticas pueden ser un error de exportación. Dos filas con el mismo dorsal y tiempos distintos son un conflicto, y hay que decidir: ¿la última lectura, la mejor, la del chip oficial? Con `df.sort_values("hora").drop_duplicates("dorsal", keep="last")` la decisión queda escrita.',
'Al unir tablas, el peligro es multiplicar filas. Si un corredor aparece dos veces en la tabla de clubes, su resultado saldrá dos veces y contará doble. pandas puede vigilarlo: `df.merge(clubes, on="dorsal", how="left", validate="many_to_one")` da un error si el dorsal se repite en `clubes`.',
'En pandas 3, publicado en enero de 2026, una selección se comporta siempre como una copia. Para modificar la tabla original hay que hacerlo en un paso: `df.loc[df["edad"] > 110, "edad"] = pd.NA`.']}
],
formal:[
{n:'Proporción de huecos',f:'huecos(c) = filas sin valor en c / filas totales',d:'Se calcula por columna y también por grupo. Un 5 % global puede ser un 40 % en una categoría.'},
{n:'Clave única',f:'filas = valores distintos de la clave',d:'La comprobación más útil antes de unir o de quitar repetidos.'},
{n:'Filas tras una unión por la izquierda',f:'Σ máx(1, coincidencias de la fila i en la derecha)',d:'Es igual al número de filas de la izquierda solo si la clave es única en la derecha.'},
{n:'Trazabilidad',f:'filas de salida = filas de entrada − descartadas por cada motivo',d:'Si la cuenta no cuadra, algún paso ha perdido o creado filas.'}],
ejemplo:{t:'Seis filas con de todo',p:[
'El archivo trae estas columnas: dorsal, categoría y tiempo. Hay que dejar un resultado por corredor.',
{tabla:{cab:['Dorsal','Categoría','Tiempo'],filas:[['7','Sénior','41:20'],['7','Sénior','41:20'],['9','SENIOR','0'],['12','vet.','52:05'],['12','Veterano','51:58'],['15','sénior','']]}},
{pasos:[
['Unifica la categoría','Quedan «senior» y «veterano».'],
['Convierte el tiempo a segundos','`0` y el vacío pasan a hueco. Nadie corre en cero segundos.'],
['Quita copias exactas','Desaparece una fila del 7.'],
['Resuelve el conflicto del 12','El reglamento dice que vale el mejor tiempo del chip: 51:58.']]}],
traza:{cab:['Paso','Filas','Huecos en tiempo'],filas:[['Entrada','6','1'],['Categorías unificadas','6','1'],['Tiempos convertidos','6','2'],['Sin copias exactas','5','2'],['Un tiempo por dorsal','4','2']]},
fin:['La media de los dos tiempos conocidos es (2.480 + 3.118) / 2 = 2.799 segundos, 46:39. Con el cero sin tratar habría salido 31:06.','El informe debe decir que de cuatro corredores solo dos tienen tiempo.']},
codigo:[{t:'La misma limpieza en Python puro',p:['pandas no está disponible en esta página, así que el programa usa listas y diccionarios. Lleva la cuenta de las filas en cada paso.'],
src:String.raw`filas = [("7", " Sénior", "41:20"), ("7", "Sénior", "41:20"), ("9", "SENIOR", "0"),
         ("12", "vet.", "52:05"), ("12", "Veterano", "51:58"), ("15", "sénior", "")]

EQUIVALE = {"sénior": "senior", "senior": "senior", "vet.": "veterano", "veterano": "veterano"}

def segundos(t):
    partes = t.split(":")
    if len(partes) != 2:
        return None
    m, s = partes
    return int(m) * 60 + int(s)

limpias = []
for d, c, t in filas:
    clave = c.strip().lower()
    if clave not in EQUIVALE:
        raise ValueError("categoría desconocida: " + c)
    limpias.append((d, EQUIVALE[clave], segundos(t)))
print("convertidas:", len(limpias), "| sin tiempo:", sum(t is None for d, c, t in limpias))

unicas = []
for f in limpias:
    if f not in unicas:
        unicas.append(f)
print("sin copias exactas:", len(unicas))

mejor = {}
for d, c, t in unicas:
    if d not in mejor or (t is not None and (mejor[d][1] is None or t < mejor[d][1])):
        mejor[d] = (c, t)
for d, (c, t) in mejor.items():
    print(f"{d:>3} {c:<9} {'sin tiempo' if t is None else t}")

tiempos = [t for c, t in mejor.values() if t is not None]
print("media:", sum(tiempos) / len(tiempos), "s con", len(tiempos), "de", len(mejor))`,
observa:['Añade una fila con categoría «Máster». El programa se detiene. Es mejor que clasificarla en silencio como otra cosa.','Cambia `return None` por `return 0` y mira la media. Ningún mensaje avisa del error.']}],
ejercicios:[
{p:'Una tabla de 100 resultados se une por la izquierda con una de clubes. 95 dorsales aparecen una vez en clubes, 3 aparecen dos veces y 2 no aparecen. ¿Cuántas filas salen?',r:103,u:'filas',pista:'Los que no aparecen conservan su fila con huecos.',sol:'95 + 3 × 2 + 2 = 103. Las tres de más contarán doble en cualquier suma.',py:'print(95+3*2+2)'},
{p:'Los tiempos en minutos son 40, 50, 60 y un hueco. ¿Cuál es la media si rellenas el hueco con cero?',r:37.5,u:'minutos',pista:'Divide entre 4.',sol:'150 / 4 = 37,5. Sin rellenar es 50. El cero ha inventado al corredor más rápido de la historia.',py:'print((40+50+60+0)/4)'},
{p:'Una hoja tiene 300 corredores y una columna por cada uno de los 8 puntos de control. Al pasarla a formato largo con dorsal, punto y tiempo, ¿cuántas filas tiene?',r:2400,u:'filas',pista:'Una fila por corredor y punto.',sol:'300 × 8 = 2.400 filas y 3 columnas.',py:'print(300*8)'}],
reto:{t:'Convertir tiempos con formatos mezclados',p:['Completa `a_segundos(texto)`. Acepta `"mm:ss"` y `"h:mm:ss"`, con espacios alrededor. Devuelve los segundos como entero. Si el texto no tiene dos o tres partes numéricas, o los segundos no están entre 0 y 59, devuelve `None`. Puedes usar `isdigit()`.'],
plantilla:String.raw`def a_segundos(texto):
    partes = texto.strip().split(":")
    # Comprueba las partes y después calcula
    return 0`,
solucion:String.raw`def a_segundos(texto):
    partes = texto.strip().split(":")
    if len(partes) not in (2, 3) or not all(p.isdigit() for p in partes):
        return None
    numeros = [int(p) for p in partes]
    if numeros[-1] > 59:
        return None
    total = 0
    for n in numeros:
        total = total * 60 + n
    return total`,
casos:[['a_segundos("41:20")','2480'],['a_segundos(" 1:02:03 ")','3723'],['a_segundos("")','None'],['a_segundos("40:75")','None'],['a_segundos("abandono")','None'],['a_segundos("00:00")','0']],
comentario:'Multiplicar por 60 y sumar funciona igual con dos o tres partes. Decidir si 00:00 es un hueco corresponde al paso siguiente, porque depende del significado y no del formato.'},
practica:['Escribe la limpieza como un programa que va del archivo original al limpio, sin retoques a mano. Si el mes que viene llega otro archivo, se ejecuta de nuevo. Si alguien duda de un número, se puede seguir el camino.','Al final del programa añade comprobaciones: dorsales únicos, tiempos entre 10 minutos y 8 horas, categorías de una lista. Si una falla, se detiene.','Cuenta lo que has descartado y por qué. «Se eliminaron 14 filas: 9 copias exactas y 5 sin dorsal» es una frase que debería estar en cualquier informe.'],
errores:[
['Rellenar huecos con cero','Convierte una ausencia en un dato falso y altera medias y mínimos.'],
['Usar `drop_duplicates()` sin pensar la clave','Sin indicar columnas solo elimina filas idénticas en todo. Los conflictos pasan inadvertidos.'],
['Unir sin comprobar la clave','Una clave repetida multiplica filas y las sumas crecen sin ningún error.'],
['Corregir a mano en la hoja original','No queda rastro de qué se cambió y no se puede repetir.']],
test:[
['La columna tiempo aparece como texto. ¿Qué sospechas?',['Hay valores que no son numéricos','Tiene demasiados decimales','Hay números negativos'],0,'Basta un «abandono» para que toda la columna se lea como texto.'],
['Faltan tiempos sobre todo de quienes abandonaron. ¿Qué pasa si eliminas esas filas?',['Nada, porque la media se calcula sin huecos','La media representa solo a quienes terminaron','La media sale más alta que la real'],1,'El resultado es válido para ese grupo y hay que decirlo.'],
['¿Qué comprueba `validate="many_to_one"` en una unión?',['Que la clave no se repite en la tabla derecha','Que todas las filas de la izquierda encuentran pareja','Que las dos tablas tienen el mismo número de filas'],0,'Así ninguna fila de la izquierda se multiplica.'],
['Una edad vale 999. ¿Qué haces primero?',['Sustituirla por la edad media','Averiguar si es un código de «no se sabe»','Borrar la fila completa del corredor'],1,'Muchos sistemas usan valores imposibles como marca. La documentación lo aclara.'],
['¿Por qué conservar el archivo original?',['Para poder repetir la limpieza con otro criterio','Para que pandas compare los tipos','Para que la próxima limpieza tarde menos'],0,'Las decisiones cambian y sin el original no hay vuelta atrás.']],
fuentes:[['pandas · Datos ausentes (inglés)','https://pandas.pydata.org/docs/user_guide/missing_data.html'],['pandas · Novedades de la versión 3.0 (inglés)','https://pandas.pydata.org/docs/whatsnew/v3.0.0.html'],['pandas · Unir tablas (inglés)','https://pandas.pydata.org/docs/user_guide/merging.html'],['Wickham · Tidy Data (inglés)','https://vita.had.co.nz/papers/tidy-data.html']]
})

ampliar('20.04',{
minutos:60,
clave:'Explorar es hacer preguntas a los datos antes de confirmar nada. Un resumen como la media esconde formas muy distintas. Dibujar, agrupar y buscar lo raro te enseña qué hay de verdad y qué preguntas merecen un análisis serio.',
objetivos:['Combinar resúmenes robustos y gráficos para describir una variable.','Detectar valores atípicos con un criterio repetible.','Descubrir relaciones que se invierten al separar por grupos.','Distinguir un hallazgo exploratorio de una conclusión.'],
requiere:['04.01','04.02','20.03'],
abre:['20.05','20.06','21.01'],
desarrollo:[
{t:'Cuatro tablas con el mismo resumen',p:[
'En 1973 Francis Anscombe publicó cuatro conjuntos de once puntos. Los cuatro tienen casi la misma media, la misma varianza, la misma correlación (0,816) y la misma recta de ajuste. Al dibujarlos, uno es una nube con tendencia, otro una curva, otro una recta con un punto fuera y el último una columna vertical con un punto lejano.',
'La lección es práctica: los resúmenes numéricos describen bien solo si los datos tienen la forma que imaginas. Dibuja siempre, aunque sea un gráfico feo que nadie más verá.']},
{t:'Una variable: centro, reparto y rarezas',p:[
'Empieza por cada columna. En los tiempos de una carrera la media se deja arrastrar por quienes tardaron muchísimo. La **mediana** es el valor central al ordenar y apenas se mueve.',
'Para la dispersión, los **cuartiles** dividen los datos ordenados en cuatro partes. La distancia entre el primero y el tercero, el **rango intercuartílico**, contiene la mitad central.',
'Una regla muy usada marca como atípico lo que se aleja más de 1,5 veces ese rango por debajo del primer cuartil o por encima del tercero. Marcar no es borrar. Un tiempo de 9 horas puede ser un error o una persona que caminó con su abuela.',
'Mira también el histograma. Si tiene dos montes, probablemente has mezclado dos grupos, como la prueba de 5 km y la de 10.']},
{t:'Dos variables y el efecto del grupo',p:[
'Entre dos números, un gráfico de dispersión. Entre una categoría y un número, resúmenes por grupo. Entre dos categorías, una tabla cruzada con porcentajes.',
'Cuidado con los totales. Dos clubes comparan qué parte de sus corredores terminó. En cada distancia gana el club A, y en el total gana el B. Es posible, porque A llevó a casi todos a la maratón, donde abandona más gente. Se llama **paradoja de Simpson**.',
'Antes de comparar totales pregunta qué otra variable cambia entre los grupos. Aquí es la distancia. Con el dato agregado llegarías a la conclusión contraria.']},
{t:'Explorar no es demostrar',p:[
'Si miras veinte relaciones, es probable que alguna parezca interesante por azar. Con un umbral del 5 %, de cada veinte comparaciones sin efecto real se espera una falsa alarma. Lo viste en [[04.08]].',
{lista:['Apunta todas las preguntas que has probado, no solo la que salió bonita.','Reserva una parte de los datos sin mirar, o espera a otros nuevos, para comprobar lo que encuentres.','Escribe «los datos sugieren» en vez de «queda demostrado».']},
'La exploración termina con una lista corta: qué has aprendido de la calidad de los datos, qué formas has visto y qué dos o tres preguntas quieres contestar bien.']}
],
formal:[
{n:'Mediana',f:'valor central de los datos ordenados',d:'Con un número par, la media de los dos centrales. Hace falta mover la mitad de los datos para llevarla lejos.'},
{n:'Rango intercuartílico',f:'RIC = Q_{3} − Q_{1}',d:'Hay varias fórmulas para los cuartiles y dan valores algo distintos con pocos datos. Indica cuál usas.'},
{n:'Regla de los atípicos',f:'x < Q_{1} − 1,5 · RIC   o   x > Q_{3} + 1,5 · RIC',d:'En datos normales marca cerca del 0,7 %. En datos asimétricos marcará más, sin que sean errores.'},
{n:'Media total',f:'x̄ = Σ (n_{g} / n) · x̄_{g}',d:'La media global depende de las medias de los grupos y de su tamaño. De ahí sale la paradoja de Simpson.'}],
ejemplo:{t:'Dos clubes y dos distancias',p:[
'Cuenta cuántos terminan en cada club. Primero por distancia y después en total.',
{pasos:[
['5 km','A: 19 de 20. B: 72 de 80.'],
['Maratón','A: 56 de 80. B: 12 de 20.'],
['Total','A: 75 de 100. B: 84 de 100.'],
['Explica la contradicción','El 80 % de los corredores de A hizo la maratón. En B fue el 20 %.']]}],
traza:{cab:['Distancia','Club A','Club B','Gana'],filas:[['5 km','19/20 = 95 %','72/80 = 90 %','A'],['Maratón','56/80 = 70 %','12/20 = 60 %','A'],['Total','75/100 = 75 %','84/100 = 84 %','B']]},
fin:['Para saber qué club prepara mejor a su gente, hay que comparar dentro de cada distancia. Para saber cuántas medallas de finalista repartir, el total es lo correcto. La respuesta depende de la pregunta.']},
codigo:[{t:'El cuarteto de Anscombe en números',p:['Calcula los resúmenes de los cuatro conjuntos. Después dibuja con caracteres para ver lo que los números no cuentan.'],
src:String.raw`x1 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5]
datos = {
    "I":   (x1, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
    "II":  (x1, [9.14, 8.14, 8.74, 8.77, 9.26, 8.10, 6.13, 3.10, 9.13, 7.26, 4.74]),
    "III": (x1, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]),
    "IV":  ([8] * 7 + [19] + [8] * 3,
            [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.50, 5.56, 7.91, 6.89]),
}

def media(v):
    return sum(v) / len(v)

def correlacion(x, y):
    mx, my = media(x), media(y)
    sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    sxx = sum((a - mx) ** 2 for a in x)
    syy = sum((b - my) ** 2 for b in y)
    return sxy / (sxx * syy) ** 0.5

print("grupo  media x  media y  correlación")
for n, (x, y) in datos.items():
    print(f"{n:<5} {media(x):>8.2f} {media(y):>8.2f} {correlacion(x, y):>9.3f}")

def dibujar(x, y):
    for fila in range(13, 2, -2):
        linea = ""
        for col in range(4, 20):
            hay = any(a == col and fila - 1 <= b < fila + 1 for a, b in zip(x, y))
            linea += "o" if hay else "."
        print(f"{fila:>3} {linea}")

for n in ["II", "IV"]:
    print("Conjunto", n)
    dibujar(*datos[n])`,
observa:['Las cuatro líneas de resumen casi coinciden y los dibujos no se parecen. En el IV toda la correlación depende de un solo punto.','Quita ese punto del conjunto IV. La función falla al dividir entre cero, porque x deja de variar y la correlación no existe.']}],
ejercicios:[
{p:'Los tiempos en minutos son 40, 42, 45, 47, 50, 52 y 130. ¿Cuál es la mediana?',r:47,u:'minutos',pista:'Son siete valores ya ordenados.',sol:'El cuarto es 47. La media es 58, más alta que seis de los siete tiempos.',py:'import statistics\nprint(statistics.median([40,42,45,47,50,52,130]))'},
{p:'Q_{1} = 42 y Q_{3} = 52. ¿A partir de qué valor se marca un dato como atípico por arriba?',r:67,u:'minutos',pista:'Calcula primero el rango intercuartílico.',sol:'RIC = 10. El límite es 52 + 15 = 67. El 130 queda marcado.',py:'print(52+1.5*(52-42))'},
{p:'Exploras 40 relaciones en las que en realidad no hay nada, con un umbral del 5 %. ¿Cuántas falsas alarmas esperas?',r:2,u:'falsas alarmas',pista:'Multiplica.',sol:'40 × 0,05 = 2. Si solo cuentas esas dos en el informe, parecerán descubrimientos.',py:'print(40*0.05)'}],
reto:{t:'Marcar los atípicos',p:['Completa `atipicos(datos)`. Usa como Q1 la mediana de la mitad inferior y como Q3 la de la mitad superior. Con un número impar de datos, el central no entra en ninguna mitad. Devuelve los atípicos en orden creciente. Con menos de 4 datos devuelve una lista vacía. Tienes `mediana` ya escrita.'],
plantilla:String.raw`def mediana(v):
    v = sorted(v)
    n = len(v)
    return v[n // 2] if n % 2 else (v[n // 2 - 1] + v[n // 2]) / 2

def atipicos(datos):
    # Ordena, parte en dos mitades y aplica la regla de 1,5
    pass`,
solucion:String.raw`def mediana(v):
    v = sorted(v)
    n = len(v)
    return v[n // 2] if n % 2 else (v[n // 2 - 1] + v[n // 2]) / 2

def atipicos(datos):
    if len(datos) < 4:
        return []
    v = sorted(datos)
    mitad = len(v) // 2
    q1, q3 = mediana(v[:mitad]), mediana(v[-mitad:])
    ric = q3 - q1
    return [x for x in v if x < q1 - 1.5 * ric or x > q3 + 1.5 * ric]`,
casos:[['atipicos([40, 42, 45, 47, 50, 52, 130])','[130]'],['atipicos([1, 2, 3, 4])','[]'],['atipicos([])','[]'],['atipicos([100, 50, 51, 52, 53, 54, 1])','[1, 100]'],['atipicos([5, 5, 5, 5, 6])','[]'],['atipicos([5, 5, 5, 5, 5, 6])','[6]']],
comentario:'En el último caso el rango es cero y cualquier valor distinto queda marcado. Es un aviso de que la regla no sirve cuando casi todos los datos son iguales.'},
practica:['Un cuaderno de exploración útil alterna pregunta, gráfico y una frase con lo que ves. A la semana siguiente agradecerás las frases más que los gráficos.','Empieza por la calidad. Muchos «descubrimientos» son un sensor cambiado, un mes incompleto o una columna que cambió de unidades. Dibuja el número de filas por día antes que nada.','Si presentas resultados, muestra el tamaño de cada grupo. Un 100 % de finalistas con dos corredores no significa lo mismo que con doscientos.'],
errores:[
['Quedarse con la media','Oculta asimetrías, grupos mezclados y valores extremos. Acompáñala de la mediana y un gráfico.'],
['Borrar los atípicos por sistema','Pueden ser lo más importante. Investiga la causa y anota la decisión.'],
['Comparar totales de grupos con composición distinta','Otra variable puede invertir el resultado. Separa por ella.'],
['Presentar como prueba lo que encontraste explorando','Los mismos datos no sirven para generar la idea y confirmarla.']],
test:[
['¿Qué enseña el cuarteto de Anscombe?',['Que datos muy distintos pueden tener igual resumen','Que igual media supone igual forma','Que la correlación necesita más de once datos'],0,'Los números coinciden y las formas no. Por eso se dibuja.'],
['Un corredor de 9 horas entra en la lista. ¿Qué medida cambia menos?',['La media','La mediana','El rango'],1,'Depende del orden y no de lo lejos que esté el extremo.'],
['El histograma muestra dos montes separados. ¿Qué es lo primero que miras?',['Si hay dos grupos mezclados','Si sobra uno de los dos','Si la media cae en el centro'],0,'Suele indicar poblaciones distintas, como dos pruebas en el mismo archivo.'],
['En cada distancia gana A y en el total gana B. ¿A qué se debe?',['A un error, porque no puede ocurrir','Al reparto distinto de corredores por distancia','A que B tiene corredores más rápidos'],1,'Los totales dan más peso a la distancia donde cada club tiene más gente.'],
['Encuentras una relación llamativa tras mirar treinta. ¿Qué conviene hacer?',['Publicarla con su gráfico y su correlación','Comprobarla con datos nuevos','Buscar otras treinta para compararla'],1,'Puede ser azar. Unos datos que no usaste para encontrarla lo aclaran.']],
fuentes:[['NIST · Análisis exploratorio de datos (inglés)','https://www.itl.nist.gov/div898/handbook/eda/eda.htm'],['Wikipedia · Cuarteto de Anscombe (inglés)','https://en.wikipedia.org/wiki/Anscombe%27s_quartet'],['Wikipedia · Paradoja de Simpson','https://es.wikipedia.org/wiki/Paradoja_de_Simpson']]
})

ampliar('20.05',{
minutos:50,
clave:'Un gráfico traduce números a posiciones, longitudes y colores que el ojo compara en un instante. Funciona cuando la comparación que quieres mostrar es la más fácil de ver y cuando el tamaño dibujado es proporcional al dato.',
objetivos:['Elegir el gráfico según la pregunta.','Decidir cuándo el eje tiene que empezar en cero.','Usar el color con un propósito y de forma accesible.','Detectar gráficos que exageran una diferencia.'],
requiere:['01.10','04.01','20.04'],
abre:['20.06','20.10'],
desarrollo:[
{t:'Primero la frase, después el gráfico',p:[
'Escribe en una línea lo que quieres que se vea: «los veteranos mejoraron más que los sénior». Esa frase contiene la comparación, y la comparación decide el gráfico.',
{tabla:{cab:['Pregunta','Gráfico habitual'],filas:[['¿Quién tiene más?','Barras ordenadas'],['¿Cómo cambia con el tiempo?','Líneas'],['¿Cómo se reparten los valores?','Histograma o diagrama de caja'],['¿Se relacionan dos medidas?','Dispersión'],['¿Qué parte del total?','Barras con porcentaje, o un pastel con dos o tres partes'],['¿Dónde ocurre?','Mapa, si la posición importa']]}},
'Un título que dice la conclusión ayuda más que uno que enumera variables. «El tiempo medio bajó cuatro minutos desde 2020» frente a «Tiempo medio por año».']},
{t:'Qué compara bien el ojo',p:[
'Comparamos con bastante precisión **posiciones** sobre una misma escala y **longitudes** que parten de la misma línea. Con ángulos y áreas cometemos errores mayores, y con tonos de color apenas distinguimos el orden de magnitud.',
'Por eso unas barras se leen mejor que un pastel con ocho porciones, y por eso el volumen de un objeto en tres dimensiones es una mala idea. La regla útil es poner la comparación principal en posición o longitud y dejar el color para distinguir grupos.']},
{t:'El eje y el cero',p:[
'Una barra comunica con su longitud. Si el eje empieza en 40 en lugar de 0, una barra de 44 parece el doble que una de 42. El principio se llama **tinta proporcional**: el área coloreada debe ser proporcional al valor.',
'En un gráfico de líneas o de puntos lo que se lee es la posición y la pendiente. No hace falta incluir el cero. Una temperatura corporal que pasa de 36,5 a 39 quedaría plana en un eje desde cero, y ese cambio importa mucho.',
{nota:'Si recortas el eje en líneas o puntos, que se note en los números del eje. Los valores siempre tienen que poder leerse.'}]},
{t:'Color y accesibilidad',p:[
{lista:['**Categorías:** pocos tonos distintos. A partir de seis o siete, etiqueta directamente o agrupa en «otros».','**Cantidades:** un tono de claro a oscuro.','**Desviaciones** respecto a un punto medio: dos tonos que se separan de un color neutro.']},
'Alrededor de uno de cada doce hombres distingue mal algunos rojos y verdes. No transmitas nada solo con esos colores: añade etiquetas, formas o distinta claridad. Comprueba que el gráfico se entiende impreso en gris.',
'Un gráfico en una web necesita también un texto alternativo con la conclusión y, si se puede, la tabla de datos.']}
],
formal:[
{n:'Escala lineal',f:'pixel(v) = p_{0} + (v − v_{mín}) / (v_{máx} − v_{mín}) · ancho',d:'En pantalla el eje vertical crece hacia abajo, así que se resta en lugar de sumar.'},
{n:'Factor de exageración',f:'E = cambio dibujado / cambio en los datos',d:'Los dos cambios en proporción. Un gráfico honesto de barras tiene E = 1.'},
{n:'Escala logarítmica',f:'pixel ∝ log v',d:'Distancias iguales son factores iguales. Sirve para tasas de crecimiento y no admite ceros.'},
{n:'Área de un círculo',f:'r = √(v / π)',d:'Si haces el radio proporcional al valor, un dato doble se ve cuatro veces mayor.'}],
ejemplo:{t:'La mejora que parecía enorme',p:[
'Un club anuncia una mejora con dos barras: el 40 % de sus corredores bajó de una hora en 2025 y el 44 % en 2026. El eje va de 38 a 46.',
{pasos:[
['Mide las barras','La primera mide 40 − 38 = 2 unidades y la segunda 44 − 38 = 6.'],
['Calcula el cambio dibujado','De 2 a 6 es un aumento del 200 %.'],
['Calcula el cambio real','De 40 a 44 es un aumento del 10 %.'],
['Divide','El gráfico exagera por un factor de 20.']]}],
traza:{cab:['Inicio del eje','Barra 2025','Barra 2026','Proporción dibujada'],filas:[['0','40','44','1,1'],['20','20','24','1,2'],['38','2','6','3'],['39','1','5','5']]},
fin:['Los números del eje son correctos en los cuatro casos. El engaño está en la longitud.','Si cuatro puntos son importantes para el club, dilo en el título y añade el tamaño de los grupos. No hace falta estirar la barra.']},
codigo:[{t:'Barras de texto con y sin cero',p:['El mismo dato con dos ejes. La función también ordena, porque las barras ordenadas se comparan de un vistazo.'],
src:String.raw`datos = {"Norte": 42, "Sur": 44, "Este": 40, "Oeste": 43}
ANCHO = 40

def barras(datos, desde, hasta):
    print(f"eje de {desde} a {hasta}")
    for nombre, v in sorted(datos.items(), key=lambda p: -p[1]):
        largo = round((v - desde) / (hasta - desde) * ANCHO)
        print(f"  {nombre:<6}{'#' * largo} {v}")

def exageracion(a, b, desde):
    dibujado = (b - desde) / (a - desde) - 1
    real = b / a - 1
    return dibujado / real

barras(datos, 0, 50)
barras(datos, 39, 45)
for desde in [0, 20, 38, 39]:
    print(f"eje desde {desde:>2}: exagera x{exageracion(40, 44, desde):.1f}")`,
observa:['En el primer dibujo las cuatro barras son casi iguales, y es lo que dicen los datos. En el segundo parece que un club arrasa.','Si lo que quieres enseñar es esa diferencia pequeña, prueba con puntos sobre un eje recortado en vez de barras.']}],
ejercicios:[
{p:'Dos barras valen 50 y 55. El eje empieza en 45. ¿Cuántas veces más larga se ve la segunda que la primera?',r:2,u:'veces',pista:'Resta 45 a las dos.',sol:'(55 − 45) / (50 − 45) = 2. En los datos la proporción es 1,1.',py:'print((55-45)/(50-45))'},
{p:'Un eje horizontal mide 400 píxeles y va de 20 a 70 minutos. ¿A cuántos píxeles del inicio se dibuja el valor 45?',r:200,u:'píxeles',pista:'Calcula qué fracción del rango ha recorrido.',sol:'(45 − 20) / 50 = 0,5. La mitad de 400 son 200.',py:'print((45-20)/(70-20)*400)'},
{p:'Un círculo de radio 10 representa 100 inscritos. ¿Qué radio debe tener el que representa 400 para que el área sea proporcional?',r:20,pista:'El área crece con el cuadrado del radio.',sol:'El valor es 4 veces mayor y el radio √4 = 2 veces: 20. Con radio 40 el círculo parecería 16 veces mayor.',py:'print(10*(400/100)**0.5)'}],
reto:{t:'Marcas redondas para un eje',p:['Completa `marcas(maximo)`. Devuelve una lista de marcas desde 0, con paso constante, que cubra `maximo`. El paso tiene que ser el menor valor de la forma 1, 2 o 5 por una potencia de 10 (1, 2, 5, 10, 20, 50…) que permita llegar con 5 intervalos como mucho. `maximo` es un entero positivo.'],
plantilla:String.raw`def marcas(maximo):
    # Prueba pasos 1, 2, 5, 10, 20, 50... hasta que 5 pasos basten
    return []`,
solucion:String.raw`def marcas(maximo):
    escala = 1
    while True:
        for m in (1, 2, 5):
            paso = m * escala
            if paso * 5 >= maximo:
                n = (maximo + paso - 1) // paso
                return [paso * i for i in range(n + 1)]
        escala *= 10`,
casos:[['marcas(5)','[0, 1, 2, 3, 4, 5]'],['marcas(44)','[0, 10, 20, 30, 40, 50]'],['marcas(1)','[0, 1]'],['marcas(100)','[0, 20, 40, 60, 80, 100]'],['marcas(730)','[0, 200, 400, 600, 800]'],['marcas(6)','[0, 2, 4, 6]']],
comentario:'Los pasos 1, 2 y 5 se leen sin esfuerzo. Las bibliotecas de gráficos aplican una idea parecida, con decimales y ejes que no empiezan en cero.'},
practica:['Para explorar, usa los valores por defecto y ve deprisa. Para comunicar, dedica tiempo a quitar: rejilla marcada, bordes, decimales de más, leyendas que pueden ser etiquetas junto a la línea.','Enseña el gráfico cinco segundos a alguien que no conozca el tema y pregunta qué ha visto. Si no coincide con tu frase, cambia el gráfico.','Un panel de control no es una colección de todos los gráficos posibles. Cada uno debería responder una pregunta que alguien se hace cada semana y que lleva a hacer algo.'],
errores:[
['Recortar el eje de unas barras','La longitud deja de ser proporcional. Usa puntos si necesitas ampliar.'],
['Dos ejes verticales distintos','Cambiando las escalas se puede hacer que cualquier par de líneas parezca ir junto. Mejor dos gráficos alineados.'],
['Un arcoíris para una cantidad','El orden de los tonos no es evidente y crea fronteras que no existen. Usa claridad.'],
['Efectos en tres dimensiones','La perspectiva cambia los tamaños aparentes y no añade ningún dato.']],
test:[
['¿Qué gráfico eliges para el tiempo medio de los últimos 15 años?',['Líneas','Sectores','Dispersión'],0,'Hay un orden temporal y lo que interesa es la evolución.'],
['¿En qué gráfico es obligatorio que el eje empiece en cero?',['Líneas','Barras','Dispersión'],1,'La barra se lee por su longitud.'],
['¿Cómo representas de menor a mayor una densidad en un mapa?',['Un tono de claro a oscuro','Un color distinto para cada zona','Rojo para lo bajo y verde para lo alto'],0,'La claridad tiene un orden que se entiende sin mirar la leyenda.'],
['El radio de cada círculo es proporcional al valor. ¿Qué ocurre?',['Las diferencias se ven tal como son','Los valores grandes parecen mayores de lo que son','Los valores grandes parecen menores'],1,'Se percibe el área, que crece con el cuadrado del radio.'],
['¿Qué título ayuda más?',['Inscritos por club y año de la federación','El club Sur duplica sus inscritos en tres años','Evolución de los inscritos'],1,'Dice qué tiene que ver el lector. Los datos permiten comprobarlo.']],
fuentes:[['Wilke · Fundamentals of Data Visualization (inglés)','https://clauswilke.com/dataviz/'],['Wilke · El principio de la tinta proporcional (inglés)','https://clauswilke.com/dataviz/proportional-ink.html'],['W3C · Imágenes complejas y texto alternativo (inglés)','https://www.w3.org/WAI/tutorials/images/complex/']]
})

ampliar('20.06',{
minutos:65,
clave:'En una serie temporal el orden importa: hoy se parece a ayer y este lunes al anterior. Eso permite predecir, y también obliga a evaluar de otra forma. Nunca puedes usar el futuro para predecir el pasado, ni siquiera sin darte cuenta.',
objetivos:['Separar tendencia, estacionalidad y ruido.','Suavizar una serie con medias móviles y conocer su retraso.','Construir predicciones de referencia sencillas.','Evaluar un modelo avanzando en el tiempo.'],
requiere:['04.09','20.03','20.04'],
abre:['21.02','23.08'],
desarrollo:[
{t:'Qué hay dentro de una serie',p:[
'Tienes los inscritos diarios en la web de carreras durante un año. A simple vista la línea sube y baja sin parar. Suelen convivir tres cosas:',
{lista:['**Tendencia:** el nivel sube o baja despacio. La web es cada vez más conocida.','**Estacionalidad:** un patrón que se repite con un periodo fijo. Los lunes hay más inscripciones, y en agosto menos.','**Ruido:** lo que queda sin explicar.']},
'Hay además sucesos sueltos: una campaña, un día con el servidor caído. No forman parte de ningún patrón y conviene anotarlos con su fecha.',
'Antes de analizar, comprueba que el tiempo es regular. ¿Falta algún día? Un hueco no es un cero. ¿La zona horaria es siempre la misma? El día del cambio de hora de primavera tiene 23 horas.']},
{t:'Suavizar con una media móvil',p:[
'La **media móvil** sustituye cada valor por la media de los últimos k. El ruido se compensa y la tendencia se ve mejor. Si la serie tiene un patrón semanal, usa k = 7: cada ventana contiene un día de cada tipo y el patrón desaparece del suavizado.',
'Se paga con **retraso**. Una media de los últimos 7 días resume un periodo cuyo centro está tres días atrás. Si la tendencia cambia hoy, la media tardará varios días en reflejarlo.',
{nota:'Una media centrada usa días posteriores. Sirve para describir el pasado. Para predecir no vale, porque esos días aún no existen.'}]},
{t:'Predicciones de referencia',p:[
'Antes de un modelo complicado, calcula lo que conseguiría una regla de una línea:',
{lista:['**Ingenua:** mañana será como hoy.','**Ingenua estacional:** este lunes será como el lunes pasado.','**Media:** será como la media de lo visto.']},
'Son difíciles de batir más a menudo de lo que parece. Un modelo que no mejora a la referencia estacional no aporta nada, por sofisticado que sea. Presenta siempre el error de tu modelo junto al de la referencia.']},
{t:'Evaluar sin mirar el futuro',p:[
'En otros problemas se separan datos al azar para evaluar. Aquí sería trampa: el modelo aprendería del miércoles y del viernes para «predecir» el jueves.',
'Se evalúa **avanzando**. Entrenas con los datos hasta el día 100 y predices el 101. Después entrenas hasta el 101 y predices el 102. Al final promedias los errores. Así imitas lo que pasará cuando el modelo funcione de verdad.',
'La fuga de información se cuela por sitios menos evidentes: normalizar con la media de toda la serie, rellenar un hueco con el valor siguiente o usar una columna que en la práctica llega con dos días de retraso. La pregunta de control es: ¿tenía este dato en el momento de predecir?',
'El error se mide en las unidades de la serie. El **error absoluto medio** se entiende bien: «nos equivocamos en 12 inscripciones al día».']}
],
formal:[
{n:'Modelo aditivo',f:'y_{t} = tendencia_{t} + estacional_{t} + ruido_{t}',d:'Si las oscilaciones crecen con el nivel, encaja mejor un producto. Tomar logaritmos lo convierte en suma.'},
{n:'Media móvil',f:'m_{t} = (y_{t} + y_{t−1} + … + y_{t−k+1}) / k',d:'Su retraso es (k − 1)/2 periodos. No existe para los primeros k − 1 valores.'},
{n:'Suavizado exponencial',f:'s_{t} = α · y_{t} + (1 − α) · s_{t−1}',d:'Da más peso a lo reciente. Con α cercano a 1 sigue a los datos y con α pequeño suaviza más.'},
{n:'Referencia estacional',f:'ŷ_{t} = y_{t−P}',d:'P es el periodo: 7 en datos diarios con patrón semanal.'},
{n:'Error absoluto medio',f:'EAM = (1/n) · Σ |y_{t} − ŷ_{t}|',d:'Tiene las unidades de la serie. Pesa igual todos los errores, sin elevarlos al cuadrado.'}],
ejemplo:{t:'Predecir la segunda semana',p:[
'Inscripciones de dos semanas, de lunes a domingo. La primera: 30, 20, 20, 18, 16, 10, 12. La segunda: 33, 22, 21, 20, 17, 12, 13.',
{pasos:[
['Referencia ingenua','Cada día se predice con el anterior. El lunes se predice con el domingo: 12.'],
['Referencia estacional','Cada día se predice con el mismo día de la semana pasada. El lunes, con 30.'],
['Anota los errores absolutos','Y súmalos por separado.']]}],
traza:{cab:['Día','Real','Ingenua','Error','Estacional','Error'],filas:[['Lunes','33','12','21','30','3'],['Martes','22','33','11','20','2'],['Miércoles','21','22','1','20','1'],['Jueves','20','21','1','18','2'],['Viernes','17','20','3','16','1'],['Sábado','12','17','5','10','2'],['Domingo','13','12','1','12','1']]},
fin:['La suma de errores es 43 en la ingenua y 12 en la estacional. Entre 7 días, el error absoluto medio es 6,1 y 1,7.','Todos los errores de la estacional van en el mismo sentido: se queda corta. Es la señal de que hay tendencia. El siguiente paso natural es sumar el crecimiento semanal.']},
codigo:[{t:'Comparar métodos avanzando en el tiempo',p:['La serie se construye con tendencia, patrón semanal y pequeñas perturbaciones fijas. Cada método recibe solo el pasado.'],
src:String.raw`semana = [12, 4, 3, 1, 0, -9, -7]
ruido = [1, -2, 0, 2, -1, 1, 0, -1, 2, 0, -2]
serie = [40 + 0.5 * t + semana[t % 7] + ruido[t % 11] for t in range(56)]

def ingenua(h):
    return h[-1]

def estacional(h):
    return h[-7]

def media7(h):
    return sum(h[-7:]) / 7

def estacional_tendencia(h):
    crecimiento = (sum(h[-7:]) - sum(h[-14:-7])) / 7
    return h[-7] + crecimiento

def evaluar(metodo, serie, desde):
    errores = []
    for t in range(desde, len(serie)):
        pasado = serie[:t]            # nunca incluye el día t
        errores.append(abs(serie[t] - metodo(pasado)))
    return sum(errores) / len(errores)

for m in [ingenua, media7, estacional, estacional_tendencia]:
    print(f"{m.__name__:<22} error medio {evaluar(m, serie, 14):.2f}")

suave = [sum(serie[t-6:t+1]) / 7 for t in range(6, 56)]
print("serie, días 14 a 20: ", [round(x) for x in serie[14:21]])
print("suavizada, mismos:   ", [round(x) for x in suave[8:15]])`,
observa:['La media de siete días describe bien el nivel y predice mal, porque ignora qué día es mañana. Añadir la tendencia mejora la referencia estacional.','Cambia `serie[:t]` por `serie[:t+1]`. La ingenua baja a error cero: está usando la respuesta. Un resultado demasiado bueno suele tener esa causa.']}],
ejercicios:[
{p:'¿Cuál es la media móvil de 3 días en el último punto de la serie 10, 14, 12, 19, 17?',r:16,pista:'Toma los tres últimos valores.',sol:'(12 + 19 + 17) / 3 = 48 / 3 = 16.',py:'print((12+19+17)/3)'},
{p:'Con α = 0,5, el suavizado empieza en s = 10 y llegan los valores 14 y 20. ¿Cuánto vale s después de los dos?',r:16,pista:'Aplica la fórmula dos veces.',sol:'Tras el 14: 0,5 × 14 + 0,5 × 10 = 12. Tras el 20: 0,5 × 20 + 0,5 × 12 = 16.',py:'s=10\nfor y in (14,20): s=.5*y+.5*s\nprint(s)'},
{p:'¿Cuántos días de retraso tiene una media móvil de los últimos 28 días?',r:13.5,u:'días',pista:'Usa (k − 1)/2.',sol:'27 / 2 = 13,5. Una alerta basada en esa media se entera de los cambios con unas dos semanas de demora.',py:'print((28-1)/2)'},
{p:'Tienes 60 días de datos. Empiezas a predecir el día 41 y avanzas de uno en uno hasta el 60. ¿Cuántas predicciones evalúas?',r:20,u:'predicciones',pista:'Cuenta los dos extremos.',sol:'De 41 a 60, ambos incluidos, hay 20. La primera usa 40 días de pasado y la última 59.',py:'print(len(range(41,61)))'}],
reto:{t:'Media móvil con huecos',p:['Completa `media_movil(serie, k)`. Devuelve una lista del mismo tamaño que `serie`. Cada posición contiene la media de los últimos k valores, incluido el actual. Usa `None` si todavía no hay k valores o si alguno de la ventana es `None`.'],
plantilla:String.raw`def media_movil(serie, k):
    # Recorre los índices y mira la ventana que termina en cada uno
    pass`,
solucion:String.raw`def media_movil(serie, k):
    salida = []
    for i in range(len(serie)):
        ventana = serie[max(0, i - k + 1):i + 1]
        if len(ventana) < k or None in ventana:
            salida.append(None)
        else:
            salida.append(sum(ventana) / k)
    return salida`,
casos:[['media_movil([1, 2, 3, 4], 2)','[None, 1.5, 2.5, 3.5]'],['media_movil([5, 7], 1)','[5, 7]'],['media_movil([1, 2], 3)','[None, None]'],['media_movil([2, None, 4, 6, 8], 2)','[None, None, None, 5, 7]'],['media_movil([], 3)','[]']],
comentario:'Devolver None ante un hueco es prudente. Otra opción válida es exigir un mínimo de datos por ventana, como hace pandas con `min_periods`.'},
practica:['En pandas, con la fecha como índice, `serie.resample("D").sum()` agrupa por día y `serie.rolling(7).mean()` suaviza. Antes, `serie.asfreq("D")` hace visibles los días que faltan.','Las alertas de los servicios son series temporales. Comparar el tráfico actual con el de la misma hora de la semana pasada evita avisos cada noche, cuando baja por costumbre.','Da siempre un margen con la predicción. «Entre 80 y 110 inscripciones» permite preparar dorsales. «94,3» transmite una precisión que no existe. Una forma simple de obtenerlo es mirar los errores pasados.'],
errores:[
['Separar entrenamiento y prueba al azar','El modelo ve días posteriores al que predice. El error medido será mejor que el real.'],
['Tomar un día sin datos como cero','Un corte de registro parece una caída de la demanda.'],
['Confundir estacionalidad con tendencia','Comparar diciembre con noviembre dice poco si diciembre siempre baja. Compara con el mismo mes del año anterior.'],
['No enseñar una referencia','Un error del 8 % no es bueno ni malo hasta que sabes cuánto comete la regla más simple.']],
test:[
['Los lunes siempre hay más inscripciones. ¿Qué componente es?',['Tendencia','Estacionalidad','Ruido semanal'],1,'Se repite con un periodo fijo de siete días.'],
['¿Qué ventana elimina un patrón semanal en datos diarios?',['5 días','7 días','10 días'],1,'Cada ventana contiene un día de cada tipo.'],
['¿Cómo se evalúa un modelo de series temporales?',['Con días elegidos al azar','Avanzando y prediciendo solo lo posterior','Con validación cruzada y días barajados'],1,'Es la única forma que imita su uso real.'],
['Tu modelo tiene más error que copiar el valor de hace una semana. ¿Qué haces?',['Usas el modelo, que es más completo','Usas la referencia y revisas el modelo','Haces la media de los dos valores'],1,'Un modelo tiene que ganarse su complejidad.'],
['¿Cuál de estos datos es una fuga del futuro?',['La media de toda la serie al normalizar','La media de los siete días anteriores a cada predicción','El día de la semana que se predice'],0,'Esa media incluye días posteriores al que se predice.']],
fuentes:[['Hyndman y Athanasopoulos · Forecasting: Principles and Practice (inglés)','https://otexts.com/fpp3/'],['Hyndman y Athanasopoulos · Validación cruzada en series temporales (inglés)','https://otexts.com/fpp3/tscv.html'],['pandas · Series temporales (inglés)','https://pandas.pydata.org/docs/user_guide/timeseries.html']]
})

ampliar('20.07',{
minutos:60,
clave:'Un proceso ETL lleva datos de donde nacen a donde se analizan, cada día y sin nadie mirando. Lo que lo hace fiable es que repetirlo no estropea nada: si falla a medias, se vuelve a lanzar y el resultado es el mismo.',
objetivos:['Diferenciar ETL de ELT y elegir uno.','Hacer que una carga se pueda repetir sin duplicar.','Procesar solo lo nuevo sin perder datos atrasados.','Organizar tareas y dependencias en un grafo.'],
requiere:['15.07','18.05','20.02','20.03'],
abre:['20.08','20.09','20.10'],
desarrollo:[
{t:'Extraer, transformar, cargar',p:[
'Cada noche hay que traer las inscripciones de la web, los pagos de la pasarela y los tiempos del cronometraje, unirlos y dejarlos listos para los informes. Son tres pasos: **extraer** de los orígenes, **transformar** (limpiar, unir, calcular) y **cargar** en el destino.',
'En el orden **ELT** se carga primero lo crudo en el almacén y se transforma allí con SQL. Se ha hecho habitual porque los almacenes actuales tienen potencia de sobra y porque conservar lo crudo permite rehacer las transformaciones. ETL sigue siendo preferible si no debes guardar ciertos datos en el destino, por ejemplo los personales.',
'En los dos casos ayuda separar capas: **cruda** (tal como llegó), **limpia** (tipos y nombres corregidos) y **final** (tablas que se consultan).']},
{t:'Idempotencia: poder repetir',p:[
'El proceso de anoche se cortó cuando llevaba la mitad. ¿Qué pasa si lo lanzas otra vez? Si solo inserta filas, la primera mitad quedará duplicada y los ingresos saldrán inflados.',
'Un proceso **idempotente** deja el mismo resultado se ejecute una vez o cinco. Hay dos técnicas principales:',
{lista:['**Reemplazar por partes.** Se borra el día completo y se escribe de nuevo, dentro de una transacción.','**Insertar o actualizar** (upsert). Cada fila tiene una clave. Si existe, se actualiza, y si no, se inserta.']},
{codigo:'INSERT INTO inscripciones (id, dorsal, estado)\nVALUES (1042, 7, \'pagada\')\nON CONFLICT (id) DO UPDATE\nSET dorsal = excluded.dorsal, estado = excluded.estado;'},
'También importa de dónde sale la fecha. Si el código usa «hoy», repetir el jueves el proceso del martes trae datos equivocados. El día que se procesa debe ser un parámetro.']},
{t:'Traer solo lo nuevo',p:[
'Copiar todo cada noche es lo más sencillo y sirve mientras los datos son pequeños. Después se pasa a la **carga incremental**: se guarda la última fecha de modificación vista, llamada marca de agua, y se pide lo posterior.',
'El problema son los datos que llegan tarde. Un punto de control sin cobertura envía los tiempos dos horas después, con la hora original. Si la marca ya pasó, se pierden. La solución es releer un margen, por ejemplo los dos últimos días, y dejar que el upsert absorba los repetidos.',
'Los borrados en el origen tampoco aparecen al pedir lo modificado. Hacen falta una columna de baja, un registro de cambios o una comparación completa de vez en cuando.']},
{t:'Tareas y dependencias',p:[
'Un proceso real tiene decenas de tareas. Se describen como un grafo dirigido sin ciclos: los nodos son tareas y las flechas indican qué debe terminar antes. Un **orquestador** como Airflow las lanza en orden, reintenta los fallos y guarda el historial.',
{figura:faGrafo({alto:200,dirigido:true,radio:24,titulo:'Grafo de tareas: tres extracciones, una unión, una validación y la publicación',nodos:{W:[60,40],P:[60,100],C:[60,160],U:[220,100],V:[360,100],F:[490,100]},aristas:[['W','U'],['P','U'],['C','U'],['U','V'],['V','F']]}),pie:'W, P y C extraen de web, pagos y cronometraje. U une, V valida y F publica. Si V falla, F no se ejecuta.'},
'Las tres extracciones pueden ir a la vez. La validación actúa como una puerta: es preferible mostrar los datos de ayer que publicar unos de hoy incorrectos.']}
],
formal:[
{n:'Idempotencia',f:'f(f(x)) = f(x)',d:'Aplicar la carga otra vez sobre el resultado no lo cambia.'},
{n:'Carga incremental con margen',f:'pedir filas con modificado > marca − margen',d:'El margen se elige mirando cuánto tardan en llegar los datos más lentos.'},
{n:'Actualizar la marca',f:'marca nueva = máx(modificado) de lo recibido',d:'Se guarda después de confirmar la carga. Si se guarda antes y la carga falla, se pierde un tramo.'},
{n:'Duración con dependencias',f:'T = longitud del camino más largo del grafo',d:'Es el camino crítico. Acelerar una tarea fuera de él no adelanta el final.'}],
ejemplo:{t:'La noche que falló a medias',p:[
'Hay que cargar tres inscripciones con id 1, 2 y 3. El primer intento se corta después de la segunda. Compara dos maneras de escribir.',
{pasos:[
['Solo insertar','No mira si la fila existe.'],
['Insertar o actualizar','Usa el id como clave.'],
['Relanza el proceso completo','Es lo que hará el orquestador por su cuenta.']]}],
traza:{cab:['Momento','Destino con solo insertar','Destino con upsert'],filas:[['Antes','vacío','vacío'],['Se corta tras la fila 2','1, 2','1, 2'],['Se relanza y termina','1, 2, 1, 2, 3','1, 2, 3'],['Alguien lo lanza otra vez por error','1, 2, 1, 2, 3, 1, 2, 3','1, 2, 3']]},
fin:['Con upsert nadie tiene que averiguar por dónde se quedó. Se relanza entero y punto.','Una clave única en la tabla de destino convierte el primer caso en un error visible. Es mejor que una duplicación silenciosa.']},
codigo:[{t:'Carga incremental con datos que llegan tarde',p:['El origen tiene filas con la hora del suceso y la hora en que llegaron al sistema. Se comparan dos procesos: uno sin margen y otro que relee los últimos 3 días.'],
src:String.raw`# id, día del suceso, día en que llega al origen, minutos
origen = [
    (1, 1, 1, 41), (2, 1, 1, 44), (3, 2, 2, 39),
    (4, 2, 4, 52),            # punto sin cobertura: llega dos días tarde
    (5, 3, 3, 47), (6, 4, 4, 45),
]

def visibles(dia):
    return [f for f in origen if f[2] <= dia]

def ejecutar(margen, dias):
    destino, marca, leidas = {}, 0, 0
    for dia in dias:
        lote = [f for f in visibles(dia) if f[1] > marca - margen]
        leidas += len(lote)
        for ident, suceso, _, minutos in lote:
            destino[ident] = (suceso, minutos)      # upsert por id
        if lote:
            marca = max(marca, max(f[1] for f in lote))
        print(f"  día {dia}: lote {[f[0] for f in lote]}, marca {marca}")
    return destino, leidas

for margen in (0, 3):
    print("margen", margen)
    destino, leidas = ejecutar(margen, [1, 2, 3, 4])
    print("  destino:", sorted(destino), "| filas leídas:", leidas)

d1, _ = ejecutar(3, [1, 2, 3, 4])
d2, _ = ejecutar(3, [1, 2, 3, 4, 4, 4])
print("repetir no cambia nada:", d1 == d2)`,
observa:['Sin margen, la fila 4 no llega nunca y no hay ningún aviso. Con margen se leen más filas y no falta ninguna.','Cambia el diccionario por una lista con `append`. La carga con margen empieza a duplicar. El margen solo funciona junto con el upsert.']}],
ejercicios:[
{p:'Un proceso inserta 5.000 filas sin comprobar nada. Se corta tras 3.200 y se relanza entero una vez. ¿Cuántas filas duplicadas hay?',r:3200,u:'filas',pista:'La segunda ejecución vuelve a insertar todas.',sol:'Hay 3.200 + 5.000 = 8.200 filas en total y 5.000 distintas. Sobran 3.200.',py:'print(3200+5000-5000)'},
{p:'Tres extracciones de 10, 25 y 15 minutos van en paralelo. Después hay una unión de 12 y una validación de 5. ¿Cuántos minutos dura el proceso?',r:42,u:'minutos',pista:'Busca el camino más largo.',sol:'Manda la extracción de 25: 25 + 12 + 5 = 42. Reducir la de 15 a 5 no cambia nada.',py:'print(max(10,25,15)+12+5)'},
{p:'Cada noche llegan 20.000 filas nuevas y se releen los 2 días anteriores además del actual. ¿Cuántas filas se leen por noche?',r:60000,u:'filas',pista:'Son tres días de datos.',sol:'3 × 20.000 = 60.000. Es el triple de lo imprescindible y mucho menos que releer un año, 7,3 millones.',py:'print(3*20000)'}],
reto:{t:'Insertar o actualizar',p:['Completa `cargar(destino, lote)`. `destino` es un diccionario de id a fila y `lote` una lista de filas, que son diccionarios con `"id"` y `"modificado"`. Inserta las nuevas y actualiza las existentes solo si la que llega tiene un `modificado` mayor. Cambia `destino` y devuelve una pareja `(insertadas, actualizadas)`.'],
plantilla:String.raw`def cargar(destino, lote):
    # Una fila más antigua no debe pisar a otra más reciente
    pass`,
solucion:String.raw`def cargar(destino, lote):
    nuevas = cambios = 0
    for fila in lote:
        actual = destino.get(fila["id"])
        if actual is None:
            nuevas += 1
        elif fila["modificado"] > actual["modificado"]:
            cambios += 1
        else:
            continue
        destino[fila["id"]] = fila
    return nuevas, cambios`,
casos:[['cargar({}, [{"id": 1, "modificado": 5}])','(1, 0)'],['cargar({1: {"id": 1, "modificado": 5}}, [{"id": 1, "modificado": 5}])','(0, 0)'],['cargar({1: {"id": 1, "modificado": 5}}, [{"id": 1, "modificado": 8}, {"id": 2, "modificado": 1}])','(1, 1)'],['(lambda d: (cargar(d, [{"id": 1, "modificado": 3}]), d[1]["modificado"]))({1: {"id": 1, "modificado": 9}})','((0, 0), 9)'],['(lambda d, l: (cargar(d, l), cargar(d, l)))({}, [{"id": 1, "modificado": 1}, {"id": 2, "modificado": 1}])','((2, 0), (0, 0))'],['cargar({}, [])','(0, 0)']],
comentario:'La segunda ejecución del mismo lote devuelve ceros: es idempotente. Comparar la fecha de modificación protege además de los lotes que llegan desordenados.'},
practica:['No hace falta un orquestador para empezar. Un programa con parámetros, lanzado cada noche por el planificador del sistema y con un aviso si falla, cubre muchos proyectos. Da el salto cuando haya dependencias entre varios procesos o necesites reprocesar meses enteros.','Registra en cada ejecución las filas leídas, insertadas, actualizadas y rechazadas, con su duración. Un día con cero filas es tan sospechoso como un error.','Prueba el reproceso antes de necesitarlo. Borra una semana en un entorno de pruebas, lanza el proceso para esas fechas y compara con la copia. Es la forma más directa de saber si es idempotente.'],
errores:[
['Usar la fecha actual dentro del código','No se puede repetir un día pasado. Recibe la fecha como parámetro.'],
['Guardar la marca antes de terminar la carga','Si la carga falla, el siguiente proceso salta ese tramo para siempre.'],
['Modificar los datos crudos','Pierdes la posibilidad de rehacer la transformación. Escribe el resultado en otra capa.'],
['Seguir adelante con datos vacíos','Un origen que no responde puede dejar una tabla a cero. Comprueba un mínimo de filas antes de publicar.']],
test:[
['¿Qué significa que una carga sea idempotente?',['Que solo se ejecuta si han llegado datos nuevos','Que repetirla deja el mismo resultado','Que se puede ejecutar una sola vez'],1,'Por eso se puede relanzar sin miedo tras un fallo.'],
['¿Qué caracteriza a ELT?',['Se transforma dentro del destino, después de cargar','Se transforma fuera, antes de cargar','Se carga solo lo que ya se ha validado'],0,'Cambia el orden de los dos últimos pasos y aprovecha la potencia del almacén.'],
['¿Para qué se relee un margen de días ya procesados?',['Para captar datos que llegaron tarde','Para comprobar que nadie los ha borrado','Para no tener que guardar la marca de agua'],0,'La marca de agua sola se los salta.'],
['La validación falla. ¿Qué debe hacer el proceso?',['Publicar solo las filas que la hayan pasado','No publicar y mantener la versión anterior','Vaciar el destino hasta arreglarlo'],1,'Unos datos de ayer correctos son mejores que unos de hoy erróneos.'],
['¿Cómo se acorta la duración total del grafo?',['Acelerando una tarea del camino crítico','Acelerando la tarea con más datos','Acelerando la tarea más corta'],0,'Las demás tareas ya esperan a las del camino más largo.']],
fuentes:[['Apache Airflow · Buenas prácticas (inglés)','https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html'],['PostgreSQL · INSERT y ON CONFLICT (inglés)','https://www.postgresql.org/docs/current/sql-insert.html'],['Apache Airflow · Conceptos, grafos de tareas (inglés)','https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html']]
})

ampliar('20.08',{
minutos:65,
clave:'Un almacén de datos se organiza para preguntar, no para registrar. En el centro van los hechos que se miden y alrededor las dimensiones que los describen. Lo primero que hay que decidir es qué significa exactamente una fila.',
objetivos:['Distinguir una base transaccional de un almacén analítico.','Diseñar un esquema en estrella con su grano declarado.','Conservar la historia cuando cambia una dimensión.','Evitar que una unión cuente dos veces.'],
requiere:['15.03','15.05','20.01','20.07'],
abre:['20.09','20.10'],
desarrollo:[
{t:'Dos trabajos distintos',p:[
'La base de datos de la web atiende operaciones pequeñas: registrar una inscripción, cambiar un teléfono. Está normalizada para no repetir datos y responde en milisegundos. Es una base **transaccional** (OLTP).',
'La pregunta «¿cómo evolucionan los ingresos por categoría y provincia en los últimos cinco años?» recorre millones de filas y une ocho tablas. Lanzarla sobre la base de la web la hace ir lenta para todos. Un **almacén analítico** (OLAP) es una copia organizada de otra forma, casi siempre por columnas, como viste en [[20.01]].',
'El almacén reúne además varios orígenes con definiciones comunes. Si para marketing un «inscrito» es quien rellena el formulario y para contabilidad es quien paga, los informes nunca cuadrarán. Buena parte del trabajo es acordar esas palabras.']},
{t:'Hechos y dimensiones',p:[
'Una tabla de **hechos** guarda sucesos medibles: una inscripción, un pago, un paso por un punto de control. Contiene números (importe, segundos) y claves hacia las dimensiones. Es larga y estrecha.',
'Una tabla de **dimensión** describe quién, qué, dónde y cuándo: corredor, carrera, fecha. Es corta y ancha, con textos por los que filtrar y agrupar. Dibujadas alrededor de los hechos forman un **esquema en estrella**.',
{figura:faGrafo({alto:230,radio:26,titulo:'Esquema en estrella con la tabla de inscripciones en el centro',nodos:{H:[280,110],C:[90,50],E:[90,175],F:[470,50],M:[470,175]},aristas:[['H','C'],['H','E'],['H','F'],['H','M']],ruta:['H'],etiquetas:{H:'Inscripciones',C:'Corredor',E:'Carrera',F:'Fecha',M:'Medio de pago'}}),pie:'Las consultas siguen siempre el mismo patrón: unir los hechos con las dimensiones, filtrar y agregar.'},
'Las dimensiones repiten datos a propósito. La provincia aparece en cada corredor y no en una tabla aparte. Se gasta algo de espacio y se evitan uniones.']},
{t:'El grano',p:[
'El **grano** dice qué representa una fila de hechos. «Una fila por inscripción» es distinto de «una fila por pago», porque una inscripción puede pagarse en dos plazos. Escríbelo en una frase antes de crear la tabla.',
'Todas las medidas deben corresponder a ese grano. Si en una tabla por pago pones también el precio total de la inscripción, al sumar lo contarás una vez por plazo.',
'Elige el grano más fino que puedas guardar. Desde el detalle siempre se puede resumir, y desde un resumen mensual nunca se recupera el día.',
{nota:'Hay medidas que no se suman en todas las direcciones. Las plazas libres de ayer y de hoy no dan las plazas libres de los dos días. Otras, como los porcentajes, no se suman nunca: se guardan numerador y denominador.'}]},
{t:'Cuando la dimensión cambia',p:[
'Ana corría en el club Norte y en junio pasa al Sur. Si sobrescribes su club, todas sus carreras anteriores aparecerán como del Sur y los informes de hace un año cambiarán solos.',
{tabla:{cab:['Estrategia','Qué haces','Qué se conserva'],filas:[['Tipo 1','Sobrescribir','Solo el valor actual'],['Tipo 2','Añadir una fila nueva con fechas de vigencia','Toda la historia'],['Tipo 3','Añadir una columna «club anterior»','Un cambio']]}},
'El tipo 2 es el habitual cuando la historia importa. Necesita una **clave sustituta**, un número propio de cada versión, porque el identificador de Ana aparece ahora en dos filas. Los hechos apuntan a la versión vigente cuando ocurrieron. Para corregir una errata en el nombre basta el tipo 1.']}
],
formal:[
{n:'Grano',f:'una fila de hechos ⇔ un suceso del tipo declarado',d:'Dos filas con las mismas claves de grano son un duplicado.'},
{n:'Consulta en estrella',f:'SELECT d.atributo, SUM(h.medida) … JOIN … GROUP BY d.atributo',d:'Casi todas las preguntas de un almacén tienen esta forma.'},
{n:'Versión vigente (tipo 2)',f:'desde ≤ fecha del hecho < hasta',d:'El extremo final no se incluye. Así un mismo día no pertenece a dos versiones.'},
{n:'Multiplicación al unir',f:'suma obtenida = Σ medida_{i} · coincidencias_{i}',d:'Es correcta solo si cada hecho encuentra exactamente una fila en la dimensión.'}],
ejemplo:{t:'Ingresos por club con un cambio en medio',p:[
'Ana pagó 20 euros en marzo, cuando corría con el Norte, y 30 en septiembre, ya en el Sur. Luis, del Sur, pagó 25 en marzo.',
{pasos:[
['Tipo 1','La dimensión solo sabe que Ana es del Sur. Todo su gasto va al Sur.'],
['Tipo 2','Ana tiene dos versiones: clave 101, Norte, hasta el 1 de junio, y clave 102, Sur, desde ese día.'],
['Uniendo mal','Si se une por el identificador de Ana y no por la clave de versión, cada pago coincide con dos filas.']]}],
traza:{cab:['Cómo se une','Norte','Sur','Total'],filas:[['Tipo 1','0','75','75'],['Tipo 2 con clave de versión','20','55','75'],['Tipo 2 unido por identificador','50','75','125']]},
fin:['El total real es 75. La última fila da 125 sin mostrar ningún error. Comparar el total del informe con el de la tabla de hechos lo descubre al momento.','Entre las dos primeras no hay una correcta y otra incorrecta. Una responde «¿cuánto pagan los corredores actuales de cada club?» y la otra «¿cuánto ingresó cada club en su momento?».']},
codigo:[{t:'Una estrella pequeña con historia',p:['Las dimensiones son diccionarios y los hechos una lista. El programa asigna a cada hecho la versión vigente y comprueba el total.'],
src:String.raw`# clave, id_corredor, nombre, club, desde, hasta (día del año)
corredores = [
    (101, "ana", "Ana", "Norte", 1, 152),
    (102, "ana", "Ana", "Sur", 152, 9999),
    (103, "luis", "Luis", "Sur", 1, 9999),
]
pagos = [("ana", 70, 20), ("luis", 75, 25), ("ana", 250, 30)]   # id, día, euros

def version(ident, dia):
    for clave, i, _, _, desde, hasta in corredores:
        if i == ident and desde <= dia < hasta:
            return clave
    return None

hechos = [(version(i, dia), dia, euros) for i, dia, euros in pagos]
print("hechos:", hechos)

def por_club(parejas):
    total = {}
    for club, euros in parejas:
        total[club] = total.get(club, 0) + euros
    return dict(sorted(total.items()))

club = {c[0]: c[3] for c in corredores}
bien = por_club([(club[k], e) for k, _, e in hechos])
mal = por_club([(c[3], e) for i, _, e in pagos for c in corredores if c[1] == i])

real = sum(e for _, _, e in pagos)
for nombre, r in [("por versión", bien), ("por identificador", mal)]:
    suma = sum(r.values())
    print(f"{nombre:<18} {r}  total {suma}  {'cuadra' if suma == real else 'NO CUADRA'}")`,
observa:['La comprobación del total cabe en una línea y detecta el error más caro de un almacén.','Cambia el pago de Ana del día 250 al 152. Sigue yendo al Sur, porque el día del cambio pertenece a la versión nueva.']}],
ejercicios:[
{p:'Una tabla de hechos tiene una fila por pago. Hay 1.000 inscripciones: 800 se pagaron de una vez y 200 en 3 plazos. ¿Cuántas filas tiene?',r:1400,u:'filas',pista:'Cada plazo es una fila.',sol:'800 + 200 × 3 = 1.400.',py:'print(800+200*3)'},
{p:'En esa tabla alguien añade el precio total de la inscripción, 30 euros, en cada fila de pago y suma la columna. ¿Cuántos euros sale de más?',r:12000,u:'euros',pista:'¿Cuántas filas sobran respecto a una por inscripción?',sol:'Hay 1.400 filas y 1.000 inscripciones. Sobran 400 × 30 = 12.000 euros.',py:'print((1400-1000)*30)'},
{p:'Una dimensión de tipo 2 tiene 5.000 corredores. En un año, el 10 % cambia de club una vez y el 2 % dos veces. ¿Cuántas filas tiene al terminar el año?',r:5700,u:'filas',pista:'Cada cambio añade una fila.',sol:'5.000 + 500 × 1 + 100 × 2 = 5.700. Crece despacio y conserva toda la historia.',py:'print(5000+500+100*2)'}],
reto:{t:'Registrar un cambio de tipo 2',p:['Completa `cambiar(versiones, ident, club, dia)`. `versiones` es una lista de tuplas `(ident, club, desde, hasta)` y la vigente tiene `hasta` igual a `None`. Si el club es el mismo que el vigente, devuelve la lista sin cambios. Si es distinto, cierra la vigente con `hasta = dia` y añade la nueva al final. Si el corredor no existía, añade solo la nueva. Devuelve una lista nueva.'],
plantilla:String.raw`def cambiar(versiones, ident, club, dia):
    # Busca la versión con hasta = None de ese corredor
    pass`,
solucion:String.raw`def cambiar(versiones, ident, club, dia):
    salida = []
    for v in versiones:
        i, c, desde, hasta = v
        if i == ident and hasta is None:
            if c == club:
                return list(versiones)
            v = (i, c, desde, dia)
        salida.append(v)
    salida.append((ident, club, dia, None))
    return salida`,
casos:[['cambiar([("ana", "Norte", 1, None)], "ana", "Sur", 152)','[("ana", "Norte", 1, 152), ("ana", "Sur", 152, None)]'],['cambiar([("ana", "Norte", 1, None)], "ana", "Norte", 152)','[("ana", "Norte", 1, None)]'],['cambiar([], "luis", "Sur", 3)','[("luis", "Sur", 3, None)]'],['cambiar([("ana", "Norte", 1, 50), ("ana", "Sur", 50, None)], "ana", "Norte", 90)','[("ana", "Norte", 1, 50), ("ana", "Sur", 50, 90), ("ana", "Norte", 90, None)]'],['cambiar([("ana", "Norte", 1, None)], "luis", "Sur", 9)','[("ana", "Norte", 1, None), ("luis", "Sur", 9, None)]']],
comentario:'Comparar antes de escribir evita crear versiones idénticas cada noche. Volver a un club anterior genera otra versión y no reabre la antigua.'},
practica:['Empieza por una sola pregunta importante y construye su estrella. Un almacén que intenta modelar toda la empresa desde el primer día tarda un año en dar la primera respuesta.','Hoy muchos almacenes viven en la nube y cobran por datos leídos o por tiempo de cálculo. Un `SELECT *` sobre una tabla enorme cuesta dinero. Pide columnas concretas y filtra por la columna que organiza la tabla, normalmente la fecha.','La dimensión de fecha merece una tabla propia con día de la semana, festivo, trimestre y temporada. Escribir esas reglas en cada consulta garantiza que dos informes discrepen.'],
errores:[
['No declarar el grano','Acaban mezclándose filas de distinto tipo y las sumas no significan nada.'],
['Unir hechos con hechos directamente','Pagos e incidencias de la misma inscripción se multiplican entre sí. Resume cada uno antes de unir.'],
['Sobrescribir dimensiones sin pensarlo','Los informes antiguos cambian de un día para otro y nadie sabe por qué.'],
['Promediar porcentajes','La media de 90 % y 10 % es 50 % solo si los grupos tienen el mismo tamaño. Suma numeradores y denominadores.']],
test:[
['¿Qué va en una tabla de hechos?',['Sucesos con medidas y claves','Descripciones de cada corredor','Totales ya calculados por mes'],0,'Las descripciones van en las dimensiones.'],
['¿Qué es el grano?',['La columna que identifica la fila','Lo que representa una fila','La unidad de cada medida'],1,'Se decide antes que las columnas y todas las medidas deben respetarlo.'],
['Quieres que los informes antiguos conserven el club de entonces. ¿Qué tipo usas?',['Tipo 1','Tipo 2','Tipo 0'],1,'Guarda una versión por periodo de vigencia.'],
['El total del informe es mayor que el de la tabla de hechos. ¿Qué sospechas?',['Una unión que multiplica filas','Una dimensión a la que le faltan filas','Un filtro demasiado estricto'],0,'Alguna clave aparece más de una vez en el lado que debía ser único.'],
['¿Por qué se separa el almacén de la base de la web?',['Para que las consultas pesadas no frenen la web','Para que los informes muestren los datos al instante','Para no tener que copiar la base de la web'],0,'Son cargas de trabajo distintas y cada una pide su organización.']],
fuentes:[['Kimball Group · Técnicas de modelado dimensional (inglés)','https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/'],['dbt · Construir un modelo dimensional (inglés)','https://docs.getdbt.com/blog/kimball-dimensional-model'],['dbt · Versiones históricas de una tabla (inglés)','https://docs.getdbt.com/docs/build/snapshots']]
})

ampliar('20.09',{
minutos:65,
clave:'Cuando los datos no caben en una máquina, se reparten entre varias y se envía el cálculo a donde están. Calcular suele ser barato. Lo caro es mover datos por la red, y casi toda la optimización consiste en mover menos.',
objetivos:['Seguir un cálculo por las fases de transformar, repartir y reducir.','Reducir el tráfico combinando antes de enviar.','Detectar un reparto desequilibrado y corregirlo.','Decidir cuándo no hace falta un clúster.'],
requiere:['11.06','18.01','18.02','20.01'],
abre:['24.08'],
desarrollo:[
{t:'Antes de repartir, comprueba que hace falta',p:[
'Tienes 40 GB de lecturas de chips de cientos de carreras. ¿Necesitas veinte máquinas? Probablemente no. Con un formato por columnas, una consulta lee unos pocos GB, y un portátil con una herramienta como DuckDB o Polars la resuelve en un rato.',
'Repartir tiene costes fijos: arrancar máquinas, coordinar, mover datos y depurar fallos que solo ocurren a veces. Compensa cuando los datos no caben en un disco razonable, cuando el tiempo en una máquina es inaceptable o cuando ya están repartidos.']},
{t:'Transformar, repartir, reducir',p:[
'Quieres contar los finalistas por club en un archivo dividido en trozos. El modelo **MapReduce**, que Google describió en 2004, lo organiza así:',
{pasos:[
['Transformar (map)','Cada máquina lee su trozo y emite parejas, por ejemplo («Norte», 1). No necesita hablar con nadie.'],
['Repartir (shuffle)','Todas las parejas con la misma clave viajan a la misma máquina. Se decide con un hash de la clave.'],
['Reducir (reduce)','Cada máquina suma los valores de las claves que le han tocado.']]},
'La fase cara es la segunda. Implica escribir en disco, convertir objetos en bytes y cruzar la red. **Spark** usa las mismas ideas con más operaciones, guarda resultados intermedios en memoria y planifica toda la cadena antes de ejecutarla.']},
{t:'Mover menos',p:[
'Si una máquina tiene 10.000 filas del Norte, no hace falta enviar 10.000 parejas con un 1. Puede sumar antes y enviar una sola: («Norte», 10.000). A esa suma previa se le llama **combinador**.',
'Funciona porque la suma es asociativa y conmutativa: da igual cómo se agrupe. Una media no se puede combinar directamente, ya que la media de medias falla si los grupos tienen distinto tamaño. Se envían dos números, suma y cantidad, y se divide al final.',
'En Spark, `reduceByKey` combina antes de repartir y `groupByKey` no. Su propia documentación recomienda la primera para agregar.',
{lista:['Filtra y elige columnas lo antes posible.','Al unir una tabla enorme con otra pequeña, envía la pequeña entera a todas las máquinas. La grande no se mueve.','Guarda los datos divididos por la clave que más filtras, normalmente la fecha.']}]},
{t:'Reparto desequilibrado',p:[
'Un proceso avanza deprisa hasta el 99 % y se queda ahí una hora. Es la señal del **sesgo de claves**. La mitad de los corredores tiene el club vacío y todas esas filas van a la misma máquina, mientras el resto espera.',
'Soluciones: tratar aparte la clave problemática, combinar antes o repartirla añadiendo un número al azar («vacío-0», «vacío-1»…) y sumar en dos pasos.',
'Las máquinas también fallan. Con cien trabajando varias horas, que caiga una es normal. Los sistemas guardan cómo se calculó cada trozo y repiten solo el perdido. Por eso las funciones deben dar siempre el mismo resultado con la misma entrada.']}
],
formal:[
{n:'Reparto por hash',f:'máquina(k) = hash(k) mod M',d:'Todas las filas con la misma clave acaban juntas. Un número distinto de máquinas cambia el reparto entero.'},
{n:'Condición para combinar',f:'(a ⊕ b) ⊕ c = a ⊕ (b ⊕ c)   y   a ⊕ b = b ⊕ a',d:'La cumplen suma, máximo y mínimo. Con cantidad y suma por separado se reconstruye la media.'},
{n:'Tráfico con combinador',f:'parejas enviadas ≤ mín(filas, M · claves distintas)',d:'Con pocas claves y muchas filas el ahorro es enorme. Con claves casi únicas no hay ahorro.'},
{n:'Ley de Amdahl',f:'S = 1 / ((1 − p) + p/M)',d:'p es la parte que se puede repartir y M el número de máquinas. El límite, aun con infinitas, es 1/(1 − p).'},
{n:'Duración de una fase',f:'T = máx(T_{1}, T_{2}, …, T_{M})',d:'Manda la máquina más cargada, no la media.'}],
ejemplo:{t:'Contar finalistas por club en tres máquinas',p:[
'Hay 12 filas repartidas en tres trozos. N es Norte, S es Sur y E es Este. El Norte y el Este se reducen en la máquina 1 y el Sur en la 2.',
{pasos:[
['Mira cada trozo','Trozo 1: N N N S. Trozo 2: N N S S. Trozo 3: N E N N.'],
['Sin combinar','Se emiten 12 parejas.'],
['Combinando','Cada trozo emite una pareja por club que contiene.'],
['Reduce','Se suman los subtotales.']]}],
traza:{cab:['Trozo','Parejas sin combinar','Parejas combinadas'],filas:[['1','N1 N1 N1 S1','N3 S1'],['2','N1 N1 S1 S1','N2 S2'],['3','N1 E1 N1 N1','N3 E1'],['Total enviado','12','6']]},
fin:['El resultado es N 8, S 3 y E 1 en los dos casos. Con 12 filas se ahorra la mitad. Con 12 millones y tres clubes seguirían siendo como mucho 9 parejas.','La máquina 1 recibe 9 de las 12 filas. Si no se combina, trabaja tres veces más que la 2.']},
codigo:[{t:'Un MapReduce en miniatura',p:['Las máquinas son listas. El programa cuenta cuántas parejas cruzan la red con y sin combinador y cuánta carga recibe cada una.'],
src:String.raw`trozos = [
    ["Norte"] * 60 + ["Sur"] * 30 + [""] * 110,
    ["Norte"] * 20 + ["Este"] * 40 + [""] * 140,
    ["Sur"] * 50 + ["Oeste"] * 50 + [""] * 100,
]
M = 3

def destino(clave):
    return sum(ord(c) for c in clave) % M      # hash de juguete

def contar(trozos, combinar):
    buzones = [[] for _ in range(M)]
    for trozo in trozos:
        parejas = [(club, 1) for club in trozo]
        if combinar:
            parcial = {}
            for k, v in parejas:
                parcial[k] = parcial.get(k, 0) + v
            parejas = list(parcial.items())
        for k, v in parejas:
            buzones[destino(k)].append((k, v))
    total = {}
    for buzon in buzones:
        for k, v in buzon:
            total[k] = total.get(k, 0) + v
    return total, [len(b) for b in buzones]

for combinar in (False, True):
    total, carga = contar(trozos, combinar)
    print("con combinador" if combinar else "sin combinador")
    print("   enviadas:", sum(carga), "| por máquina:", carga)
print("resultado:", dict(sorted(total.items())))

medias = [(10, 1), (20, 9)]      # (media, corredores) de dos trozos
print("media de medias:", sum(m for m, _ in medias) / 2)
print("media correcta: ", sum(m * n for m, n in medias) / sum(n for _, n in medias))`,
observa:['Sin combinador, la clave vacía carga una sola máquina con más de la mitad del trabajo. Con combinador el problema casi desaparece.','Las dos últimas líneas muestran por qué se envían suma y cantidad en lugar de la media.']}],
ejercicios:[
{p:'Hay 50 máquinas y 200 claves distintas en 100 millones de filas. Con combinador, ¿cuántas parejas se envían como máximo?',r:10000,u:'parejas',pista:'Cada máquina envía una por clave.',sol:'50 × 200 = 10.000, frente a 100 millones sin combinar.',py:'print(min(100000000,50*200))'},
{p:'El 90 % de un trabajo se puede repartir. ¿Cuántas veces más rápido va con 9 máquinas?',r:5,u:'veces',pista:'Ley de Amdahl con p = 0,9.',sol:'1 / (0,1 + 0,9/9) = 1 / 0,2 = 5. Con infinitas máquinas el límite es 10.',py:'print(1/(0.1+0.9/9))'},
{p:'Tres máquinas procesan 1.000 filas por segundo cada una. Reciben 2.000, 3.000 y 25.000 filas. ¿Cuántos segundos dura la fase?',r:25,u:'segundos',pista:'La fase termina cuando acaba la última.',sol:'La tercera tarda 25 segundos. Con un reparto equilibrado serían 10.',py:'print(max(2000,3000,25000)/1000)'}],
reto:{t:'Media por clave, en dos fases',p:['Completa `combinar(filas)` y `reducir(parciales)`. La primera recibe parejas `(clave, valor)` de un trozo y devuelve un diccionario `{clave: (suma, cantidad)}`. La segunda recibe una lista de esos diccionarios y devuelve `{clave: media}`.'],
plantilla:String.raw`def combinar(filas):
    # {clave: (suma, cantidad)} de un solo trozo
    return {}

def reducir(parciales):
    # Junta sumas y cantidades, y divide al final
    return {}`,
solucion:String.raw`def combinar(filas):
    r = {}
    for k, v in filas:
        s, n = r.get(k, (0, 0))
        r[k] = (s + v, n + 1)
    return r

def reducir(parciales):
    total = {}
    for p in parciales:
        for k, (s, n) in p.items():
            s0, n0 = total.get(k, (0, 0))
            total[k] = (s0 + s, n0 + n)
    return {k: s / n for k, (s, n) in total.items()}`,
casos:[['combinar([("N", 10), ("N", 20), ("S", 5)])','{"N": (30, 2), "S": (5, 1)}'],['reducir([{"N": (10, 1)}, {"N": (180, 9)}])','{"N": 19.0}'],['reducir([combinar([("N", 1)]), combinar([]), combinar([("N", 3), ("E", 4)])])','{"N": 2.0, "E": 4.0}'],['reducir([])','{}'],['combinar([])','{}']],
comentario:'El segundo caso tiene un trozo con media 10 y otro con media 20. El resultado es 19 y no 15, porque pesa la cantidad.'},
practica:['En Spark, abre la interfaz web del trabajo y mira dos cosas: cuántos bytes se escriben en el reparto y la diferencia entre la tarea más lenta y la mediana. Con eso se explica la mayoría de los procesos lentos.','Evita traer todos los datos al programa principal con `collect()`. Funciona con la muestra y revienta la memoria con el conjunto completo. Guarda el resultado repartido o pide solo un resumen.','Desarrolla con una muestra pequeña en local y con el mismo código. Un clúster cuesta dinero mientras está encendido, también cuando buscas un paréntesis.'],
errores:[
['Usar un clúster para unos pocos GB','La coordinación tarda más que el cálculo. Prueba primero en una máquina.'],
['Calcular la media de las medias','Los grupos tienen tamaños distintos. Transporta suma y cantidad.'],
['Doblar máquinas para arreglar un reparto desequilibrado','La clave grande sigue cayendo en una sola. Hay que repartirla.'],
['Usar azar o la hora dentro de una tarea','Si se repite tras un fallo dará otro resultado y mezclarás dos versiones.']],
test:[
['¿Qué fase suele costar más?',['Transformar cada trozo','Repartir por la red','Escribir el resultado final'],1,'Mueve datos entre todas las máquinas y pasa por disco y red.'],
['¿Qué operación se puede combinar directamente?',['La media','El máximo','La mediana'],1,'El máximo de los máximos es el máximo global. Media y mediana necesitan más información.'],
['Un trabajo se queda parado en la última tarea. ¿Qué sospechas?',['Una clave con muchísimas filas','Falta de disco en todas las máquinas','Un filtro aplicado demasiado pronto'],0,'Su máquina recibe mucho más trabajo que las demás.'],
['Unes una tabla de 1 TB con otra de 5 MB. ¿Qué conviene?',['Repartir las dos entre las máquinas por la clave','Copiar la pequeña a todas las máquinas','Ordenar las dos antes de unirlas'],1,'La grande no tiene que moverse.'],
['El 80 % de un trabajo es repartible. ¿Cuál es la aceleración máxima?',['5 veces','80 veces','Ilimitada'],0,'1 / (1 − 0,8) = 5. La parte secuencial pone el techo.']],
fuentes:[['Dean y Ghemawat · MapReduce (inglés)','https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/'],['Apache Spark · Guía de programación con RDD (inglés)','https://spark.apache.org/docs/latest/rdd-programming-guide'],['Apache Spark · Ajuste de rendimiento (inglés)','https://spark.apache.org/docs/latest/tuning.html']]
})

ampliar('20.10',{
minutos:55,
clave:'Un resultado vale lo que valen sus datos y la posibilidad de repetirlo. La calidad se comprueba con reglas que se ejecutan solas. La reproducibilidad exige guardar juntos los datos, el código, el entorno y las decisiones.',
objetivos:['Escribir comprobaciones de calidad con un umbral justificado.','Decidir si un fallo detiene el proceso o solo avisa.','Preparar un análisis que otra persona pueda repetir.','Localizar por qué dos ejecuciones dan números distintos.'],
requiere:['17.02','17.07','20.03','20.07'],
abre:['21.02','21.10','24.10'],
desarrollo:[
{t:'Qué significa que un dato sea bueno',p:[
'El informe semanal dice que la edad media de los corredores ha bajado a 12 años. Nadie cambió el código. El formulario nuevo envía el año de nacimiento con dos cifras. Los programas siguieron funcionando porque técnicamente todo eran números.',
'Conviene descomponer la calidad en preguntas que un programa pueda contestar:',
{tabla:{cab:['Dimensión','Pregunta','Comprobación'],filas:[['Completitud','¿Faltan datos?','Huecos por debajo del 2 %'],['Unicidad','¿Hay repetidos?','El dorsal no se repite en una carrera'],['Validez','¿Tiene sentido el valor?','Edad entre 5 y 110'],['Consistencia','¿Encajan las tablas?','Todo pago apunta a una inscripción que existe'],['Actualidad','¿Está al día?','La última fila tiene menos de 26 horas'],['Volumen','¿Ha llegado lo esperado?','Entre la mitad y el doble de la mediana reciente']]}},
'Ninguna demuestra que el dato sea verdadero. Una edad de 34 puede ser válida y falsa. La exactitud se comprueba contra una fuente externa, con una muestra revisada a mano.']},
{t:'Reglas que se ejecutan solas',p:[
'Las comprobaciones van dentro del proceso, entre la transformación y la publicación. Cada una necesita un nivel de gravedad:',
{lista:['**Error:** detiene la publicación. Un dorsal duplicado inutiliza la clasificación.','**Aviso:** deja seguir y lo comunica. Un 3 % de huecos en el club se puede mirar mañana.']},
'Si todo es error, el proceso se parará cada noche y alguien acabará desactivando las reglas. Si todo es aviso, nadie lo leerá.',
'Herramientas como dbt incluyen pruebas de unicidad, ausencia de huecos, valores aceptados y relaciones entre tablas. Empieza por la clave única y la fecha de la última fila, que detectan muchísimo con dos líneas.']},
{t:'Acordar el contrato',p:[
'Muchos fallos nacen en el origen, cuando otro equipo cambia una columna sin saber que alguien la usa. Un **contrato de datos** escribe qué campos se entregan, con qué tipos, qué significan y con cuánta antelación se avisa de un cambio.',
'Se comprueba igual que el código: si el equipo de la web renombra `fecha_nac`, su propia prueba falla antes de desplegar.']},
{t:'Que otra persona obtenga lo mismo',p:[
'Alguien te pide repetir el informe de hace seis meses. Necesitas cuatro cosas, y la falta de una basta para que no salga:',
{lista:['**Los datos** exactos de entonces, o una copia con su resumen (hash) para comprobar que no han cambiado.','**El código**, con la versión concreta de Git.','**El entorno:** versión de Python y de cada biblioteca, en un archivo de bloqueo o una imagen de Docker.','**Los parámetros:** fechas, umbrales y semillas de los números al azar.']},
'Los cuadernos tienen una trampa propia: puedes ejecutar las celdas en cualquier orden y borrar una de la que depende el resultado. Antes de compartir, reinicia y ejecuta todo de arriba abajo.',
{nota:'Reproducir es obtener el mismo resultado con los mismos datos y el mismo código. Replicar es llegar a la misma conclusión con datos nuevos. Lo primero no garantiza lo segundo.'}]}
],
formal:[
{n:'Tasa de cumplimiento',f:'cumplimiento(r) = filas que pasan r / filas evaluadas por r',d:'Decide si los huecos cuentan como fallo o quedan fuera de la evaluación, y escríbelo.'},
{n:'Puerta de calidad',f:'publicar ⇔ todas las reglas de gravedad error pasan',d:'Las de aviso se registran y no bloquean.'},
{n:'Control de volumen',f:'0,5 · mediana ≤ filas de hoy ≤ 2 · mediana',d:'La mediana de los últimos días no se altera por una jornada rara. Los factores se ajustan a cada caso.'},
{n:'Resultado reproducible',f:'resultado = f(datos, código, entorno, parámetros)',d:'Si el resultado cambia, ha cambiado al menos uno de los cuatro.'}],
ejemplo:{t:'¿Se publica la clasificación?',p:[
'Llegan 200 filas. La mediana de carreras parecidas es 210. Hay 1 dorsal repetido, 5 filas sin club y 3 edades por encima de 110.',
{pasos:[
['Evalúa cada regla','Calcula el dato y compáralo con el umbral.'],
['Mira la gravedad','Solo los errores bloquean.'],
['Decide y comunica','El mensaje tiene que decir qué filas revisar.']]}],
traza:{cab:['Regla','Medida','Umbral','Gravedad','Resultado'],filas:[['Volumen','200','de 105 a 420','Error','Pasa'],['Dorsal único','1 repetido','0','Error','Falla'],['Huecos en club','2,5 %','5 %','Aviso','Pasa'],['Edad válida','98,5 %','99 %','Aviso','Avisa']]},
fin:['No se publica por el dorsal repetido. La edad genera un aviso y podrá corregirse después.','El mensaje útil sería «dorsal 118 aparece en las filas 40 y 171». «Error de calidad» obliga a empezar de cero.']},
codigo:[{t:'Reglas declaradas como datos',p:['Cada regla tiene nombre, gravedad, función y umbral. Añadir una nueva es añadir una línea.'],
src:String.raw`filas = [{"dorsal": i, "edad": 20 + i % 45, "club": "Norte" if i % 3 else "Sur"} for i in range(1, 41)]
filas[5]["club"] = None
filas[9]["edad"] = 199
filas[20]["dorsal"] = 7

def repetidos(col):
    def f(filas):
        vistos, malas = {}, []
        for n, fila in enumerate(filas):
            if fila[col] in vistos:
                malas.append(n)
            vistos[fila[col]] = n
        return malas
    return f

def huecos(col):
    return lambda filas: [n for n, f in enumerate(filas) if f[col] is None]

def fuera(col, a, b):
    return lambda filas: [n for n, f in enumerate(filas) if f[col] is not None and not a <= f[col] <= b]

REGLAS = [
    ("dorsal único",  "error", repetidos("dorsal"),    0.00),
    ("dorsal existe", "error", huecos("dorsal"),       0.00),
    ("club existe",   "aviso", huecos("club"),         0.05),
    ("edad válida",   "aviso", fuera("edad", 5, 110),  0.01),
]

publicar = True
for nombre, gravedad, regla, maximo in REGLAS:
    malas = regla(filas)
    proporcion = len(malas) / len(filas)
    pasa = proporcion <= maximo
    if not pasa and gravedad == "error":
        publicar = False
    estado = "bien" if pasa else gravedad.upper()
    print(f"{nombre:<14}{proporcion:>7.1%}  {estado:<6} filas {malas}")
print("¿Publicar?", "sí" if publicar else "no")`,
observa:['El programa indica las filas concretas. Corrige el dorsal de la fila 20 y la publicación se permite, aunque siga el aviso de la edad.','Añade una regla de volumen que exija al menos 30 filas. Prueba con una lista vacía y verás que hay que decidir qué ocurre al dividir entre cero.']}],
ejercicios:[
{p:'De 8.000 filas, 120 no tienen club. ¿Qué porcentaje de huecos hay?',r:1.5,u:'%',pista:'Divide y multiplica por 100.',sol:'120 / 8.000 = 0,015, el 1,5 %. Pasa un umbral del 2 %.',py:'print(120/8000*100)'},
{p:'Las filas de los últimos cinco días fueron 980, 1.010, 40, 1.000 y 990. Con la regla de la mitad de la mediana, ¿cuál es el mínimo aceptado para hoy?',r:495,u:'filas',pista:'Ordena los cinco valores y toma el central.',sol:'Ordenados: 40, 980, 990, 1.000 y 1.010. La mediana es 990 y su mitad 495. Con la media, 804, el mínimo bajaría a 402 por culpa de un día defectuoso.',py:'import statistics\nprint(statistics.median([980,1010,40,1000,990])/2)'},
{p:'Tienes 6 reglas independientes y cada una da una falsa alarma el 2 % de las noches. ¿Qué porcentaje de noches habrá al menos una falsa alarma? Redondea a un decimal.',r:11.4,tol:0.1,u:'%',pista:'Usa 1 − 0,98^{6}.',sol:'0,98^{6} = 0,886. Queda un 11,4 %, unas 42 noches al año. Los umbrales demasiado ajustados salen caros.',py:'print(round((1-0.98**6)*100,1))'}],
reto:{t:'Claves que no encajan',p:['Completa `huerfanos(pagos, inscripciones)`. `pagos` es una lista de parejas `(id_pago, id_inscripcion)` e `inscripciones` una lista de identificadores. Devuelve los `id_pago` cuya inscripción no existe, en el orden de llegada. Un `id_inscripcion` igual a `None` también cuenta como huérfano.'],
plantilla:String.raw`def huerfanos(pagos, inscripciones):
    # Convierte las inscripciones en un conjunto para buscar deprisa
    pass`,
solucion:String.raw`def huerfanos(pagos, inscripciones):
    existen = set(inscripciones)
    return [p for p, i in pagos if i is None or i not in existen]`,
casos:[['huerfanos([(1, 10), (2, 11)], [10])','[2]'],['huerfanos([(1, 10)], [10, 11])','[]'],['huerfanos([(5, None)], [1])','[5]'],['huerfanos([], [])','[]'],['huerfanos([(3, 9), (1, 9), (2, 1)], [1])','[3, 1]']],
comentario:'Una base de datos transaccional lo garantiza con una clave ajena. Muchos almacenes analíticos no la aplican, así que hay que comprobarlo.'},
practica:['Un proyecto de análisis ordenado tiene una carpeta de datos originales que no se tocan, otra de datos generados que se pueden borrar, el código, un archivo de dependencias y un README con una sola orden que lo ejecuta todo.','Haz la prueba del ordenador limpio: clona el proyecto en otra carpeta o en un contenedor y sigue el README. Aparecerán rutas escritas a mano, archivos que solo tenías tú y una biblioteca sin apuntar.','Si dos ejecuciones no coinciden, compara en orden: el resumen de los datos de entrada, la versión del código, las versiones de las bibliotecas y las semillas. Si todo es igual, mira el orden de las filas y los cálculos en paralelo, porque sumar decimales en otro orden cambia las últimas cifras.'],
errores:[
['Comprobar solo que el proceso no dio error','Un programa puede terminar bien y dejar una tabla vacía o absurda.'],
['Umbrales copiados sin mirar los datos','Un 5 % de huecos puede ser normal en una columna y gravísimo en otra. Observa unas semanas antes de fijarlos.'],
['Fijar la semilla y creer que basta','La semilla controla el azar. Los datos y las versiones también cambian el resultado.'],
['Guardar solo el gráfico final','Sin datos ni código no se puede corregir ni defender. Guarda cómo se hizo.']],
test:[
['El proceso termina sin errores y la tabla queda vacía. ¿Qué regla lo detecta?',['La de volumen','La de unicidad','La de validez'],0,'Una tabla vacía no tiene repetidos ni valores inválidos. Pasa todas las demás.'],
['¿Qué gravedad pones a un 3 % de huecos en el club si no afecta a la clasificación?',['Error','Aviso','Ninguna'],1,'Interesa saberlo sin retrasar la publicación.'],
['Tienes el código y los datos, pero no las versiones de las bibliotecas. ¿Qué puede pasar?',['Nada, porque el código y los datos son los mismos','Que el resultado cambie o el programa falle','Que los datos se lean en otro orden y se dañen'],1,'Una versión nueva puede cambiar un valor por defecto.'],
['Con datos nuevos otro equipo llega a tu misma conclusión. ¿Cómo se llama?',['Reproducir','Replicar','Validar el formato'],1,'Reproducir es repetir el cálculo con los mismos datos.'],
['¿Qué haces antes de compartir un cuaderno?',['Guardarlo con las salidas visibles','Reiniciar y ejecutar todo en orden','Borrar las celdas que dieron error'],1,'Descubre celdas ejecutadas en desorden y variables que ya no existen en el código.']],
fuentes:[['The Turing Way · Investigación reproducible (inglés)','https://book.the-turing-way.org/reproducible-research/reproducible-research'],['dbt · Pruebas de datos (inglés)','https://docs.getdbt.com/docs/build/data-tests'],['DVC · Control de versiones de datos (inglés)','https://doc.dvc.org/start']]
})
