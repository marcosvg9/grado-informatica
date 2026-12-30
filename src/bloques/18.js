// Bloque 18 · Sistemas distribuidos y nube
ampliar('18.01',{
minutos:60,
clave:'Llamar a otro servicio se parece a llamar a una función, pero la red puede tardar, perder el mensaje o entregarlo dos veces. Diseñar la comunicación es decidir quién espera a quién, cuánto tiempo y qué ocurre cuando no hay respuesta.',
objetivos:['Explicar qué cambia al pasar de una llamada local a una remota.','Elegir entre una petición directa y un mensaje asíncrono.','Calcular la latencia y la disponibilidad de una cadena de servicios.','Hacer evolucionar un formato de mensajes sin romper a los demás.'],
requiere:['08.09','16.08','17.06'],
abre:['18.02','18.05','18.10'],
desarrollo:[
{t:'La llamada que parece normal',p:[
'`plazas = carreras.libres(12)` parece una función cualquiera. Si detrás hay otro ordenador, pueden pasar cuatro cosas: llega la respuesta, la petición se pierde por el camino, el otro servicio falla a mitad o hace el trabajo y se pierde la respuesta. Las tres últimas se ven igual desde aquí: silencio.',
'Una función local devuelve un resultado o lanza un error. Una llamada remota añade un tercer final, **no lo sé**. Casi todo lo que verás en este bloque sale de ahí.',
'Hay una lista conocida de suposiciones falsas sobre los sistemas distribuidos, reunida en Sun Microsystems: que la red es fiable, que no hay latencia, que el ancho de banda es infinito, que la red es segura. Cada una se paga cuando el sistema crece.']},
{t:'Cuánto tarda',p:[
{tabla:{cab:['Operación','Orden de magnitud'],filas:[['Llamar a una función','Nanosegundos'],['Leer de memoria','Unos 100 nanosegundos'],['Ida y vuelta dentro de un centro de datos','Medio milisegundo'],['Ida y vuelta entre Europa y la costa oeste de Estados Unidos','Unos 150 milisegundos']]}},
'De la función al centro de datos hay un factor de cien mil o más. Un bucle de 1.000 llamadas que en local no se nota tarda medio segundo dentro del mismo edificio y dos minutos y medio entre continentes.',
'La solución es pedir en bloque y en paralelo. `precios([1, 2, 3])` hace un viaje. Y si dos datos no dependen uno del otro, se piden a la vez: se espera el más lento, no la suma.']},
{t:'Petición o mensaje',p:[
{lista:['**Síncrona.** Preguntas y esperas. Adecuada si necesitas la respuesta para continuar, como saber si quedan plazas. Si el otro servicio está caído, tú también lo estás para esa operación.','**Asíncrona.** Dejas un mensaje en una cola y sigues. Adecuada para lo que puede ocurrir después, como enviar un correo. El otro puede estar parado diez minutos y nadie se entera.']},
'La asíncrona separa los fallos, pero complica saber qué ha pasado: la persona ve «inscripción recibida» y el resultado llega más tarde. Se estudia en [[18.05]].',
'Una pregunta para decidir: si esto tarda un minuto, ¿la persona puede seguir? Si puede, usa un mensaje.']},
{t:'REST, gRPC y formatos',p:[
'Con **HTTP y JSON** cualquiera puede leer el tráfico y probarlo desde una terminal. Es lo habitual hacia fuera. **gRPC** define las operaciones en un archivo `.proto`, genera el código de los dos lados y envía datos binarios sobre HTTP/2. Es más compacto y estricto, y encaja entre servicios internos.',
{codigo:String.raw`service Carreras {
  rpc PlazasLibres (Peticion) returns (Plazas);
}
message Peticion { int64 carrera_id = 1; }
message Plazas   { int32 libres = 1; }`},
'Los números identifican cada campo en el mensaje binario, así que puedes cambiarle el nombre, pero nunca reutilizar el número de un campo borrado: un programa antiguo lo leería como si fuera el de antes.']},
{t:'Que cada uno se actualice cuando pueda',p:[
'No puedes actualizar todos los servicios en el mismo instante. Durante un rato conviven versiones y tienen que entenderse en los dos sentidos: el nuevo debe leer mensajes antiguos y el antiguo, mensajes nuevos.',
{lista:['Añade campos opcionales con un valor por defecto.','Ignora los campos que no conozcas en lugar de fallar.','No cambies el tipo ni el significado de un campo. Crea otro.','Retira un campo solo cuando nadie lo lea, y compruébalo en los registros.']},
'También hace falta encontrarse. Las direcciones cambian al escalar, así que los servicios se buscan por nombre. En Kubernetes lo resuelve un DNS interno, como verás en [[18.08]].']}
],
formal:[
{n:'Latencia en serie y en paralelo',f:'serie: Σ t_{i}   paralelo: máx t_{i}',d:'El paralelo solo es posible si ninguna petición necesita el resultado de otra.'},
{n:'Disponibilidad en serie',f:'D = Π D_{i}',d:'Supone fallos independientes y que todos son necesarios.'},
{n:'Disponibilidad con réplicas',f:'D = 1 − (1 − d)^{k}',d:'Basta con que funcione una de las k copias. También supone que no fallan por la misma causa.'},
{n:'Tiempo de una petición',f:'t = latencia + tamaño / ancho de banda + proceso',d:'En mensajes pequeños manda la latencia. En archivos grandes, el ancho de banda.'},
{n:'Compatibilidad',f:'hacia atrás: nuevo lee antiguo   hacia delante: antiguo lee nuevo',d:'Un despliegue gradual necesita las dos.'}],
ejemplo:{t:'La página de una carrera',p:[
'La página necesita la carrera (20 ms), las plazas libres (30 ms), el tiempo previsto (180 ms) y las opiniones (60 ms). Las plazas y el tiempo previsto necesitan antes un dato de la carrera. La primera versión lo pide todo en serie.'],
traza:{cab:['Versión','Cómo se pide','Total'],filas:[['1','Todo en serie: 20 + 30 + 180 + 60','290 ms'],['2','Carrera, y después el resto a la vez: 20 + máx(30, 180, 60)','200 ms'],['3','Las opiniones salen a la vez que la carrera','200 ms'],['4','El tiempo previsto se corta a los 80 ms y se omite si no llega: 20 + 80','100 ms'],['5','El tiempo previsto se guarda 10 minutos en caché: máx(20 + 30, 60)','60 ms']]},
fin:['El paso 3 no mejora nada, porque las opiniones no estaban en el camino más largo. Antes de optimizar, busca cuál es ese camino.','El paso 4 es una decisión de producto: la página sin el tiempo previsto sigue sirviendo. Sin las plazas, no. Distinguir lo imprescindible de lo accesorio permite degradar el servicio en lugar de caerse.']},
codigo:[{t:'El camino más largo',p:['Cada petición tiene una duración y una lista de peticiones previas. El programa calcula cuándo termina cada una si se lanza en cuanto puede.'],
src:String.raw`peticiones = {
    "carrera":   (20, []),
    "plazas":    (30, ["carrera"]),
    "tiempo":    (180, ["carrera"]),
    "opiniones": (60, []),
    "pagina":    (5, ["plazas", "tiempo", "opiniones"]),
}

def termina(nombre):
    duracion, previas = peticiones[nombre]
    return duracion + max([0] + [termina(p) for p in previas])

def camino(nombre):
    previas = peticiones[nombre][1]
    if not previas:
        return [nombre]
    return camino(max(previas, key=termina)) + [nombre]

print("en serie:   ", sum(d for d, _ in peticiones.values()), "ms")
print("en paralelo:", termina("pagina"), "ms")
print("camino que manda:", " -> ".join(camino("pagina")))

d = 0.999
print(f"4 servicios necesarios: {d ** 4:.2%}")
print(f"si el tiempo es prescindible: {d ** 3:.2%}")`,
observa:['Reducir las opiniones de 60 a 10 ms no cambia el total. Reducir el tiempo previsto, sí. El resultado incluye los 5 ms de montar la página.']}],
ejercicios:[
{p:'Tres llamadas tardan 40, 90 y 70 ms. La tercera necesita el resultado de la primera. ¿Cuál es el tiempo mínimo total?',r:110,u:'ms',pista:'Hay dos caminos: 40 + 70 y 90.',sol:'máx(40 + 70, 90) = 110 ms. En serie serían 200.',py:'print(max(40+70,90))'},
{p:'Un servicio tiene dos copias independientes, cada una disponible el 99 % del tiempo. ¿Qué disponibilidad ofrecen juntas, en porcentaje?',r:99.99,tol:.001,u:'%',pista:'Falla solo si fallan las dos.',sol:'1 − 0,01 × 0,01 = 0,9999, el 99,99 %. Si comparten enchufe o el mismo error de configuración, el cálculo es demasiado optimista.',py:'print((1-0.01**2)*100)'},
{p:'Un bucle pide 400 precios, uno a uno, a un servicio con una ida y vuelta de 2 ms. ¿Cuántos milisegundos se ahorran con peticiones de 100 precios que tardan 3 ms cada una?',r:788,u:'ms',pista:'Calcula cuántas peticiones de bloque hacen falta.',sol:'Uno a uno: 800 ms. En bloques: 4 × 3 = 12 ms. La diferencia es 788.',py:'print(400*2-400//100*3)'}],
reto:{t:'Leer mensajes de otra versión',p:['Completa `leer(mensaje, esquema)`. `esquema` asocia cada campo con su valor por defecto, o con la constante `OBLIGATORIO`. Devuelve un diccionario con los campos del esquema: el valor recibido o el de defecto. Ignora los campos desconocidos.','Si falta un campo obligatorio, lanza `ValueError`.'],
plantilla:String.raw`OBLIGATORIO = "<<obligatorio>>"

def leer(mensaje, esquema):
    return mensaje

def falla(mensaje, esquema):
    try:
        leer(mensaje, esquema)
        return False
    except ValueError:
        return True`,
solucion:String.raw`OBLIGATORIO = "<<obligatorio>>"

def leer(mensaje, esquema):
    salida = {}
    for campo, defecto in esquema.items():
        if campo in mensaje:
            salida[campo] = mensaje[campo]
        elif defecto == OBLIGATORIO:
            raise ValueError("falta " + campo)
        else:
            salida[campo] = defecto
    return salida

def falla(mensaje, esquema):
    try:
        leer(mensaje, esquema)
        return False
    except ValueError:
        return True`,
casos:[['leer({"id": 1}, {"id": OBLIGATORIO, "km": 10})','{"id": 1, "km": 10}'],['leer({"id": 1, "nuevo": 9}, {"id": OBLIGATORIO})','{"id": 1}'],['falla({"km": 5}, {"id": OBLIGATORIO})','True'],['leer({"id": 0, "km": 0}, {"id": OBLIGATORIO, "km": 10})','{"id": 0, "km": 0}'],['falla({"id": None}, {"id": OBLIGATORIO})','False'],['leer({}, {})','{}']],
comentario:'Ignorar lo desconocido permite que el emisor se actualice antes. Dar un valor por defecto permite que lo haga el receptor. Con las dos reglas el orden de despliegue deja de importar.'},
practica:['Pon a cada petición un identificador al entrar y pásalo a todos los servicios. Cuando algo vaya mal, podrás reunir sus registros. Es la base de las trazas de [[18.10]].','Empieza sin servicios separados si puedes. Dentro de un monolito modular, todas estas preguntas siguen siendo una llamada a una función.','Mide la latencia con percentiles. Si una página hace 20 peticiones internas y cada una es lenta el 1 % de las veces, cerca del 18 % de las páginas encontrará al menos una lenta.'],
errores:[
['Hacer llamadas remotas dentro de un bucle','La latencia se multiplica por el número de vueltas. Pide en bloque.'],
['Suponer que silencio significa fracaso','La operación puede haberse hecho. Antes de repetirla, comprueba o usa una clave de idempotencia.'],
['Encadenar cinco servicios en una petición','Suma latencias y multiplica fallos. Acorta la cadena o pasa parte a mensajes.'],
['Rechazar mensajes con campos nuevos','Obliga a actualizar todos los servicios a la vez.']],
test:[
['Envías una petición y no hay respuesta. ¿Qué sabes?',['Que no se ha ejecutado','Que el servidor está caído','Que no se puede saber si se ejecutó'],2,'Se ha podido perder la petición o la respuesta.'],
['Dos peticiones independientes tardan 50 y 80 ms. A la vez, ¿cuánto se espera?',['130 ms','80 ms','65 ms'],1,'Se espera a la más lenta.'],
['¿Qué conviene hacer con un correo de confirmación?',['Enviarlo de forma asíncrona','Bloquear la respuesta hasta que se envíe','Enviarlo antes de guardar la operación'],0,'La persona no necesita esperar y un fallo del correo no debe anular la operación.'],
['En un `.proto`, ¿qué no se puede hacer?',['Reutilizar el número de un campo borrado','Añadir un campo con otro número','Cambiar el nombre de un campo'],0,'Los programas antiguos interpretarían el dato nuevo como el campo viejo.'],
['Una petición necesita 3 servicios al 99 %. ¿Qué disponibilidad queda?',['99 %','97 %','96 %'],1,'0,99 al cubo es 0,970.']],
fuentes:[['gRPC · Core concepts (inglés)','https://grpc.io/docs/what-is-grpc/core-concepts/'],['Microsoft · gRPC en aplicaciones de nube (inglés)','https://learn.microsoft.com/en-us/dotnet/architecture/cloud-native/grpc'],['gRPC · Introduction (inglés)','https://grpc.io/docs/what-is-grpc/introduction/']]
})
ampliar('18.02',{
minutos:65,
clave:'En un sistema con muchas piezas siempre hay alguna fallando. Un límite de tiempo evita esperar sin fin, un reintento salva los fallos pasajeros y un cortacircuitos deja respirar a quien no puede más. Mal puestos, los reintentos convierten un tropiezo en una caída.',
objetivos:['Fijar límites de tiempo a partir de medidas y de un presupuesto total.','Reintentar con espera creciente y aleatoria solo cuando es seguro.','Calcular la carga que añaden los reintentos en cadena.','Seguir los estados de un cortacircuitos.'],
requiere:['18.01','16.08'],
abre:['18.05','18.06','18.10'],
desarrollo:[
{t:'El servicio lento que tumbó a todos',p:[
'El servicio de opiniones pasa de tardar 20 milisegundos a tardar 30 segundos. No está caído: responde muy despacio. La página de carreras lo llama y espera. Cada petición ocupa un hilo durante 30 segundos, los 200 hilos se agotan en un momento y la página deja de responder incluso a quien no quería ver opiniones.',
'Lo accesorio ha tumbado lo imprescindible. Un servicio lento hace más daño que uno caído, porque retiene recursos de quien espera.']},
{t:'Límites de tiempo',p:[
'Toda llamada remota necesita un **tiempo máximo**. Muchas bibliotecas no lo ponen por defecto, así que hay que buscarlo y fijarlo.',
'¿Cuánto? Mira el percentil 99,9 de sus tiempos normales y añade un margen. Si casi siempre responde en 80 ms, un límite de 200 es razonable y uno de 30 segundos no protege de nada.',
'En una cadena se reparte un **presupuesto**. Si la persona espera como mucho 1 segundo y ya han pasado 600 ms, no tiene sentido llamar al siguiente con un límite de 800. Se le pasa la hora tope y cada servicio puede renunciar a un trabajo que ya nadie espera.']},
{t:'Reintentar bien',p:[
{pasos:[['¿Es pasajero?','Un 503 o un corte de red, quizá. Un 404 o un 422 darán lo mismo.'],['¿Es seguro repetir?','Solo si la operación es idempotente o lleva una clave que lo haga posible.'],['Espera cada vez más','0,1 s, 0,2 s, 0,4 s… con un máximo. Se llama espera exponencial.'],['Añade azar','Si mil clientes fallan a la vez y esperan lo mismo, vuelven a la vez. Un tiempo aleatorio entre 0 y el límite los reparte.'],['Ríndete','Dos o tres intentos bastan. Después, un error claro.']]},
'El azar en la espera se conoce como **jitter**. Sin él, los reintentos llegan en oleadas y el servicio no consigue levantarse.']},
{t:'El efecto multiplicador',p:[
'La web llama a pedidos, pedidos a stock y stock a la base de datos. Cada nivel hace 3 intentos. Si la base falla, stock lo intenta 3 veces por cada petición de pedidos, que lo intenta 3 por cada una de la web: 27 consultas por cada clic. Justo cuando la base no puede con lo normal, recibe 27 veces más.',
'Reintenta en **un solo nivel**, por ejemplo el más cercano al fallo. Y limita la proporción: si los reintentos pasan del 10 % de las peticiones, no se hacen más. Es un **presupuesto de reintentos**.']},
{t:'Cortacircuitos, compartimentos y plan B',p:[
'Un **cortacircuitos** deja de llamar a quien falla repetidamente. Tiene tres estados: **cerrado**, todo pasa; **abierto**, se rechaza al momento sin llamar; y **semiabierto**, se deja pasar una petición de prueba tras un descanso. Si va bien, se cierra. Si no, otro descanso.',
'Los **compartimentos** reservan recursos por destino: 20 hilos como mucho para opiniones. Si se agotan, el resto de la página sigue. El nombre viene de los barcos, que se dividen para que una vía de agua no los hunda.',
'Y hace falta decidir qué se enseña cuando algo no está: un dato de hace una hora, una sección vacía con un aviso, una función desactivada. Esa decisión no es técnica y conviene tomarla antes de la avería.']}
],
formal:[
{n:'Espera exponencial con azar',f:'espera_{k} = aleatorio(0, mín(tope, base · 2^{k}))',d:'k es el número de intento, desde 0. Es la variante de azar completo.'},
{n:'Éxito tras n intentos',f:'P = 1 − p^{n}',d:'p es la probabilidad de fallo. Solo vale si los fallos son independientes, y en una avería no lo son.'},
{n:'Amplificación',f:'llamadas al último = r^{c}',d:'r intentos por nivel y c niveles que reintentan.'},
{n:'Hilos ocupados',f:'L = λ · W',d:'Si la espera W pasa de 0,02 s a 30 s, hacen falta 1.500 veces más hilos para el mismo tráfico.'},
{n:'Presupuesto de tiempo',f:'límite del siguiente = hora tope − ahora − margen',d:'Si es negativo, se responde el error sin llamar.'}],
ejemplo:{t:'Un cortacircuitos en marcha',p:[
'Se abre tras 3 fallos seguidos y descansa 10 segundos. El servicio está averiado entre los segundos 2 y 15.'],
traza:{cab:['Segundo','Estado antes','¿Se llama?','Resultado','Estado después'],filas:[['1','Cerrado','Sí','Bien','Cerrado (0 fallos)'],['3','Cerrado','Sí','Falla','Cerrado (1)'],['4','Cerrado','Sí','Falla','Cerrado (2)'],['5','Cerrado','Sí','Falla','Abierto hasta 15'],['8','Abierto','No','Rechazo inmediato','Abierto'],['15','Semiabierto','Sí, de prueba','Falla','Abierto hasta 25'],['20','Abierto','No','Rechazo, aunque ya funciona','Abierto'],['25','Semiabierto','Sí, de prueba','Bien','Cerrado (0)']]},
fin:['En el segundo 20 el servicio ya estaba bien y se ha rechazado una petición que habría funcionado. Es el precio: a cambio, durante la avería nadie ha esperado y el servicio ha recibido una sola llamada de prueba en lugar de todo el tráfico.','El tiempo de descanso equilibra las dos cosas.']},
codigo:[{t:'Oleadas o goteo',p:['Doscientos clientes fallan en el mismo instante y reintentan. Se cuenta cuántos reintentos llegan en cada intervalo de 50 ms, con y sin azar.'],
src:String.raw`semilla = 11

def azar():
    global semilla
    semilla = (semilla * 1103515245 + 12345) % 2147483648
    return semilla / 2147483648

def llegadas(con_azar, clientes=200, base=100, intentos=3):
    cuenta = [0] * 15
    for _ in range(clientes):
        t = 0
        for k in range(intentos):
            tope = base * 2 ** k
            t += azar() * tope if con_azar else tope
            cuenta[min(14, int(t // 50))] += 1
    return cuenta

for nombre, con_azar in [("sin azar", False), ("con azar", True)]:
    c = llegadas(con_azar)
    print(nombre, "máximo por intervalo:", max(c))
    for i, n in enumerate(c):
        print(f"  {i * 50:>3} ms {'#' * (n // 5)}")`,
observa:['Sin azar llegan tres oleadas de 200. Con azar, los reintentos se reparten y el máximo baja. Para bajar más el primer grupo hay que aumentar la espera base.','En los dos casos hay 600 reintentos. El azar reparte la carga y no la reduce: para eso hacen falta un límite de intentos y un cortacircuitos.']}],
ejercicios:[
{p:'Cuatro niveles de servicios hacen 3 intentos cada uno y el último destino está caído. ¿Cuántas llamadas recibe por cada petición inicial?',r:81,u:'llamadas',pista:'Se multiplica en cada nivel.',sol:'3^{4} = 81. Si solo reintenta un nivel, son 3.',py:'print(3**4)'},
{p:'La base de espera es 200 ms, se duplica en cada intento y el tope son 2 segundos. ¿Cuál es el límite de espera del intento k = 5?',r:2000,u:'ms',pista:'Calcula 200 × 2^{5} y compáralo con el tope.',sol:'200 × 32 = 6.400 ms, que supera el tope. Queda en 2.000.',py:'print(min(2000,200*2**5))'},
{p:'Llegan 50 peticiones por segundo a un servicio que las retiene 0,1 s. Se vuelve lento y las retiene 4 s. ¿Cuántos hilos más hacen falta?',r:195,u:'hilos',pista:'Aplica la ley de Little antes y después.',sol:'Antes 50 × 0,1 = 5 y después 50 × 4 = 200. La diferencia es 195.',py:'print(round(50*4-50*0.1))'}],
reto:{t:'Decidir si se reintenta',p:['Completa `reintentar(metodo, estado, intento, maximo, clave)`. `estado` es el código HTTP, o `None` si no hubo respuesta. `intento` es el número del intento que acaba de fallar, desde 1. `clave` indica si la petición lleva clave de idempotencia.','Devuelve `True` solo si quedan intentos, el fallo puede ser pasajero (`None`, 429, 502, 503 o 504) y repetir es seguro: métodos `GET`, `PUT` y `DELETE`, o cualquiera con clave.'],
plantilla:String.raw`def reintentar(metodo, estado, intento, maximo, clave):
    return estado is None or estado >= 500`,
solucion:String.raw`def reintentar(metodo, estado, intento, maximo, clave):
    pasajero = estado in (None, 429, 502, 503, 504)
    seguro = metodo in ("GET", "PUT", "DELETE") or clave
    return bool(intento < maximo and pasajero and seguro)`,
casos:[['reintentar("GET", 503, 1, 3, False)','True'],['reintentar("GET", 503, 3, 3, False)','False'],['reintentar("POST", None, 1, 3, False)','False'],['reintentar("POST", None, 1, 3, True)','True'],['reintentar("GET", 404, 1, 3, False)','False'],['reintentar("PUT", 500, 1, 3, False)','False'],['reintentar("DELETE", 429, 2, 3, False)','True']],
comentario:'Aquí el 500 no se reintenta porque suele señalar un error del programa que se repetirá. Es una decisión discutible y otros equipos lo incluyen. Con un 429 hay que respetar además la cabecera `Retry-After`, si viene.'},
practica:['Provoca los fallos antes de que ocurran solos. En un entorno de pruebas, añade 5 segundos de retraso a un servicio y mira qué más deja de funcionar. Suele ser una lista más larga de lo previsto.','Muchas bibliotecas de cliente ya reintentan por su cuenta. Si añades los tuyos por encima, los multiplicas sin saberlo. Lee su configuración.','Cuenta los reintentos como una medida propia. Si suben sin que suban los errores visibles, tienes una avería que todavía se está tapando.'],
errores:[
['No poner límite de tiempo','La espera por defecto puede ser infinita. Un servicio lento agotará tus hilos.'],
['Reintentar al momento y sin parar','Es atacar a tu propio servicio cuando está débil. Espera, añade azar y ríndete.'],
['Reintentar un cobro sin clave','La primera petición pudo completarse. Podrías cobrar dos veces.'],
['Poner reintentos en todas las capas','Se multiplican entre sí. Elige una.']],
test:[
['¿Por qué puede ser peor un servicio lento que uno caído?',['Porque retiene los recursos de quien espera','Porque sus respuestas llegan equivocadas','Porque los reintentos dejan de funcionar'],0,'Un fallo inmediato libera el hilo. Una espera larga lo ocupa.'],
['¿Para qué sirve el azar en la espera?',['Para que los clientes no reintenten todos a la vez','Para que cada cliente espere menos en total','Para que el servidor no cuente los intentos'],0,'Reparte los reintentos en el tiempo.'],
['Un cortacircuitos abierto recibe una petición. ¿Qué hace?',['La envía con menos plazo','La rechaza al momento','La guarda hasta cerrarse'],1,'Evita la espera y descarga al servicio averiado.'],
['¿Qué error tiene sentido reintentar?',['422, datos no válidos','503, no disponible','401, sin identificar'],1,'Los otros dos se repetirán igual si no cambia la petición.'],
['Han pasado 900 ms de un presupuesto de 1 segundo. ¿Qué haces con la siguiente llamada, que suele tardar 300?',['Hacerla con su límite de siempre','Responder ya con lo que hay o con un error','Hacerla y pedir al cliente que espere más'],1,'Nadie esperará ese resultado. Hacerla solo gasta recursos.']],
fuentes:[['Amazon Builders\' Library · Timeouts, retries, and backoff with jitter (inglés)','https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/'],['AWS Well-Architected · Control and limit retry calls (inglés)','https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_limit_retries.html'],['gRPC · Deadlines (inglés)','https://grpc.io/docs/guides/deadlines/']]
})
ampliar('18.03',{
minutos:70,
clave:'Guardar copias de los datos en varias máquinas protege de averías y acerca las lecturas. A cambio, las copias pueden no coincidir durante un rato. Hay que decidir cuánto desacuerdo se tolera, y esa decisión depende de cada dato.',
objetivos:['Comparar la replicación síncrona y la asíncrona ante una avería.','Aplicar la condición de quórum y saber qué garantiza.','Explicar qué obliga a elegir una partición de red.','Escoger un nivel de consistencia según el uso del dato.'],
requiere:['15.07','18.01'],
abre:['18.04','18.05','24.04'],
desarrollo:[
{t:'Dos copias, dos verdades',p:[
'Cambias tu foto de perfil, recargas y ves la antigua. Recargas otra vez y aparece la nueva. No es un fallo del navegador. La escritura fue a una máquina y la primera lectura, a otra que aún no la había recibido.',
'Se replica por tres motivos: seguir funcionando si una máquina se estropea, repartir las lecturas y tener los datos cerca de quien los pide. Todas las dificultades vienen de lo mismo: mantener iguales varias copias mientras cambian.']},
{t:'Un líder y sus seguidores',p:[
'En el esquema más común, las escrituras van a un **líder** y él las envía a los **seguidores**. Las lecturas pueden ir a cualquiera.',
{tabla:{cab:['','Síncrona','Asíncrona'],filas:[['El líder confirma','Cuando el seguidor también lo tiene','Cuando lo tiene él'],['Escritura','Más lenta','Rápida'],['Si se pierde el líder','No se pierde lo confirmado','Se pueden perder las últimas escrituras'],['Si se para un seguidor','Las escrituras esperan','No pasa nada']]}},
'Es frecuente una mezcla: un seguidor síncrono y el resto, no.',
'Cuando cae el líder se nombra otro. El peligro es que el antiguo no estuviera muerto, sino aislado, y siga aceptando escrituras. Con dos líderes los datos se separan, y se conoce como **cerebro dividido**. Por eso el nombramiento exige una **mayoría**: en un grupo de 5 hacen falta 3, y no puede haber dos mayorías a la vez.']},
{t:'Quórum: contar votos',p:[
'Otros sistemas no tienen líder. Cada dato está en N máquinas. Una escritura se da por buena cuando la confirman W, y una lectura pregunta a R y se queda con la versión más reciente.',
'Si **R + W > N**, el grupo de lectura y el de escritura comparten al menos una máquina, y esa tiene el dato nuevo. Con N = 3, lo habitual es W = 2 y R = 2: aguanta la pérdida de una máquina para leer y para escribir.',
'Con W = 1 y R = 1 es más rápido y puedes leer un valor antiguo. Hay además casos límite, como dos escrituras simultáneas, que el quórum por sí solo no ordena.']},
{t:'Cuando la red se parte',p:[
'Madrid y París no se ven, pero las dos siguen encendidas. Llega una escritura a París. Solo hay dos opciones: aceptarla, y Madrid tendrá otra versión, o rechazarla, y París deja de dar servicio para esa operación.',
'Eso dice el teorema **CAP**: durante una partición no se puede tener a la vez consistencia fuerte y disponibilidad en todos los nodos. No es «elige dos de tres», porque las particiones ocurren aunque no las elijas.',
'Cuando la red va bien sigue habiendo una elección diaria: esperar a las otras copias da consistencia y añade latencia.']},
{t:'Niveles entre todo y nada',p:[
{lista:['**Linealizable.** Todos ven los cambios como si hubiera una sola copia. Necesario para reservar la última plaza o para un cerrojo.','**Leer lo propio.** Tú ves tus cambios al momento, los demás quizá más tarde. Arregla el caso de la foto: tras escribir, lee del líder durante unos segundos.','**Lecturas monótonas.** Nunca retrocedes en el tiempo. Se consigue leyendo siempre de la misma copia.','**Eventual.** Si dejan de llegar cambios, todas acaban iguales. No dice cuándo.']},
'No hay que elegir uno para todo el sistema. El número de «me gusta» puede ir con retraso. El saldo antes de un cobro, no.']}
],
formal:[
{n:'Condición de quórum',f:'R + W > N ⟹ lectores ∩ escritores ≠ ∅',d:'Por el principio del palomar: R + W máquinas no caben en N sin repetir alguna.'},
{n:'Fallos tolerados',f:'escritura: N − W   lectura: N − R',d:'Máquinas que pueden estar paradas sin detener la operación.'},
{n:'Mayoría',f:'⌊N/2⌋ + 1',d:'Con N = 5 son 3 y se toleran 2 fallos. Con N = 6 son 4 y se siguen tolerando 2: por eso se usan números impares.'},
{n:'Ventana de pérdida',f:'escrituras en riesgo = retraso de réplica · escrituras por segundo',d:'En replicación asíncrona, si el líder se pierde en ese momento.'},
{n:'Teorema CAP',f:'partición ⟹ ¬(linealizable ∧ disponible)',d:'Disponible significa que todo nodo en marcha responde a las peticiones sin error.'}],
ejemplo:{t:'Tres copias y una avería',p:[
'Un dato está en A, B y C con N = 3, W = 2 y R = 2. Cada copia guarda valor y versión.'],
traza:{cab:['Paso','A','B','C','Resultado'],filas:[['Inicio','20 (v1)','20 (v1)','20 (v1)',''],['C se queda sin red','20 (v1)','20 (v1)','20 (v1)','C no responde'],['Escribir 19','19 (v2)','19 (v2)','20 (v1)','2 confirmaciones: aceptada'],['C vuelve','19 (v2)','19 (v2)','20 (v1)','C está atrasada'],['Leer de B y C','19 (v2)','19 (v2)','20 (v1)','Gana v2: 19'],['Reparación','19 (v2)','19 (v2)','19 (v2)','La lectura actualiza C']]},
fin:['Cualquier pareja de lectura incluye a A o a B, y las dos tienen la versión 2. Con R = 1, preguntar solo a C habría devuelto 20.','Si en el tercer paso hubieran fallado B y C, la escritura se habría rechazado. El sistema prefiere no atender antes que aceptar algo que podría perderse.']},
codigo:[{t:'Comprobar el quórum con todas las combinaciones',p:['Para cada configuración se prueban todos los grupos posibles de escritura y de lectura.'],
src:String.raw`from itertools import combinations

def lecturas_antiguas(n, w, r):
    malas = total = 0
    for escritas in combinations(range(n), w):
        for leidas in combinations(range(n), r):
            total += 1
            if not set(escritas) & set(leidas):
                malas += 1
    return malas, total

print("N W R  R+W>N  lecturas antiguas  tolera al escribir / leer")
for n, w, r in [(3, 1, 1), (3, 2, 1), (3, 2, 2), (3, 3, 1), (5, 3, 3), (5, 2, 2)]:
    malas, total = lecturas_antiguas(n, w, r)
    ok = "sí" if r + w > n else "no"
    print(f"{n} {w} {r}  {ok:<6} {malas:>3} de {total:<12} {n - w} / {n - r}")`,
observa:['Cuando R + W > N no hay ninguna combinación mala. Con W = 3 y R = 1 las lecturas son rápidas y seguras, pero basta una máquina parada para no poder escribir.']}],
ejercicios:[
{p:'Tienes N = 5 y quieres seguir escribiendo con 2 máquinas paradas. Usas el W más grande que lo permite. ¿Cuál es el R mínimo para no leer valores antiguos?',r:3,pista:'W = N − 2. Después, R + W > N.',sol:'W = 3 y R tiene que ser mayor que 2, es decir, 3. También tolera 2 paradas al leer.',py:'print(5-3+1)'},
{p:'Un líder recibe 800 escrituras por segundo y el seguidor asíncrono va 250 ms por detrás. Si el líder se pierde, ¿cuántas escrituras confirmadas pueden desaparecer?',r:200,u:'escrituras',pista:'Retraso por ritmo.',sol:'800 × 0,25 = 200.',py:'print(int(800*0.25))'},
{p:'¿Cuántas máquinas necesita como mínimo un grupo que decide por mayoría para tolerar 3 fallos?',r:7,u:'máquinas',pista:'Las que quedan deben seguir siendo mayoría.',sol:'Con 7, la mayoría es 4 y quedan 4 al fallar 3. En general, 2f + 1.',py:'print(2*3+1)'}],
reto:{t:'Leer con quórum y reparar',p:['Completa `leer(copias, consultadas, r)`. `copias` asocia cada máquina con `(versión, valor)`. `consultadas` es la lista de máquinas que han respondido.','Si han respondido menos de `r`, devuelve `None` sin cambiar nada. Si no, devuelve el valor de la versión más alta entre todas las que respondieron y actualiza con él las consultadas que estén atrasadas.'],
plantilla:String.raw`def leer(copias, consultadas, r):
    return copias[consultadas[0]][1]`,
solucion:String.raw`def leer(copias, consultadas, r):
    if len(consultadas) < r:
        return None
    reciente = max((copias[m] for m in consultadas), key=lambda c: c[0])
    for m in consultadas:
        if copias[m][0] < reciente[0]:
            copias[m] = reciente
    return reciente[1]`,
casos:[['leer({"A": (2, 19), "B": (1, 20)}, ["B", "A"], 2)','19'],['leer({"A": (2, 19), "B": (1, 20)}, ["B"], 2)','None'],['(lambda c: (leer(c, ["A", "C"], 2), c["C"], c["B"]))({"A": (2, 19), "B": (1, 20), "C": (1, 20)})','(19, (2, 19), (1, 20))'],['(lambda c: (leer(c, ["C"], 2), c["C"]))({"C": (1, 20)})','(None, (1, 20))'],['leer({"A": (3, "x"), "B": (3, "x")}, ["A", "B"], 2)','"x"']],
comentario:'La copia B del tercer caso sigue atrasada porque nadie le ha preguntado. Por eso los sistemas reales añaden una reparación de fondo que compara copias de vez en cuando.'},
practica:['Para casi todas las aplicaciones basta un gestor relacional con un líder y una o dos réplicas. El fallo más común es leer de una réplica justo después de escribir. Identifica esas pantallas y mándalas al líder.','Los algoritmos de consenso, como Raft o Paxos, consiguen que un grupo acuerde una misma secuencia de cambios. No los programes: usa un sistema que ya los lleve, como etcd, el almacén de Kubernetes.','Ordenar sucesos por la hora de cada máquina es peligroso, porque los relojes se desvían. Se usan versiones, contadores lógicos o un único punto que numera.'],
errores:[
['Tratar la réplica como si estuviera al día','Con replicación asíncrona siempre puede ir por detrás. Mide ese retraso y avisa si crece.'],
['Usar un número par de votantes','Con 4 toleras un solo fallo, igual que con 3, y pagas una máquina más.'],
['Entender CAP como «elige dos de tres»','La partición no se elige. Se decide qué hacer cuando ocurre.'],
['Llamar eventual a «pronto»','No hay plazo garantizado. Si importa, mídelo y fija un límite.']],
test:[
['N = 3, W = 1, R = 2. ¿Se puede leer un valor antiguo?',['No, porque R = 2 ya es mayoría','Sí, porque R + W no es mayor que N','Solo si falla el líder'],1,'1 + 2 = 3. La lectura puede preguntar justo a las dos que no se actualizaron.'],
['¿Qué se arriesga con replicación asíncrona?',['Perder escrituras confirmadas si cae el líder','Que cada escritura espere a la copia lenta','Que las copias no puedan atender lecturas'],0,'El líder confirma antes de que las tengan los demás.'],
['Dos nodos creen ser el líder. ¿Cómo se evita?',['Exigiendo una mayoría para serlo','Eligiendo el reloj más preciso','Con un número par de nodos'],0,'No pueden existir dos mayorías distintas al mismo tiempo.'],
['Cambias tu perfil y al recargar ves el anterior. ¿Qué garantía falta?',['Leer lo propio','Durabilidad','Lecturas monótonas del líder'],0,'Tus lecturas deben incluir tus escrituras anteriores.'],
['¿Qué dato tolera mejor la consistencia eventual?',['Las plazas libres al confirmar','El contador de visitas de una página','El saldo disponible antes de un cargo'],1,'Un retraso de segundos no cambia ninguna decisión importante.']],
fuentes:[['Ongaro y Ousterhout · In Search of an Understandable Consensus Algorithm, Raft (PDF, inglés)','https://www.cs.princeton.edu/courses/archive/spring22/cos418/papers/raft.pdf'],['PostgreSQL · High Availability, Load Balancing, and Replication (inglés)','https://www.postgresql.org/docs/current/high-availability.html'],['Teorema CAP · Wikipedia','https://es.wikipedia.org/wiki/Teorema_CAP']]
})
ampliar('18.04',{
minutos:60,
clave:'Una caché guarda cerca el resultado de algo costoso para no repetirlo. Funciona porque unas pocas cosas se piden muchísimo. Guardar es sencillo. Lo difícil es decidir cuándo deja de valer lo guardado y qué ocurre si la caché desaparece.',
objetivos:['Calcular la mejora real a partir de la proporción de aciertos.','Aplicar el patrón de caché al lado y elegir una caducidad.','Seguir una expulsión por uso menos reciente.','Prevenir una avalancha de peticiones cuando caduca una clave popular.'],
requiere:['06.08','11.06','18.03'],
abre:['18.06','18.10'],
desarrollo:[
{t:'La misma pregunta mil veces',p:[
'La clasificación de una carrera tarda 300 milisegundos en calcularse. El día de la prueba la piden 2.000 personas por minuto y cambia cada treinta segundos. Se está haciendo mil veces el mismo cálculo entre un cambio y el siguiente.',
'Una **caché** guarda el resultado la primera vez y lo entrega a las demás. La idea aparece en todos los niveles: en el procesador, en el sistema operativo, en el navegador, en las redes de distribución de contenido y en servicios como Redis.',
'Sirve si los datos se repiten, si obtenerlos cuesta y si se acepta que estén un poco atrasados. Si falta una de las tres condiciones, añade trabajo y problemas.']},
{t:'Caché al lado',p:[
{pasos:[['Preguntar a la caché','Si está, se devuelve. Es un **acierto**.'],['Ir al origen','Si no está, se consulta la base de datos. Es un **fallo**.'],['Guardar','Se escribe en la caché con una caducidad y se devuelve.']]},
'Al modificar el dato se actualiza la base y se **borra** la clave. Borrar es más seguro que escribir el valor nuevo: si dos cambios se cruzan, podría quedar guardado el más antiguo sin que nada lo corrija.',
'Aun borrando existe un hueco pequeño. Una lectura que empezó antes del cambio puede guardar después el valor viejo. La caducidad es la red de seguridad: por mal que vaya, el error dura ese tiempo.']},
{t:'Cuánto dura lo guardado',p:[
'La **caducidad** o TTL es una decisión sobre el dato, no sobre la técnica. Pregunta cuánto daño hace verlo atrasado. Una clasificación en directo, 10 segundos. La descripción de una carrera, una hora. El saldo de una cuenta antes de pagar, no se guarda.',
'En la web se controla con cabeceras. `Cache-Control: max-age=600` permite reutilizar la respuesta 10 minutos. `private` impide que la guarden intermediarios, algo imprescindible en páginas con datos personales. Con `ETag` el navegador pregunta si ha cambiado y recibe un 304 sin contenido.',
'Para archivos que no cambian, pon una huella en el nombre, `app.3f9a.js`, y una caducidad de un año. Cuando el contenido cambie, cambiará el nombre.']},
{t:'Cuando no cabe todo',p:[
'La memoria es limitada y hay que expulsar algo. Las reglas más usadas:',
{lista:['**LRU:** sale lo que lleva más tiempo sin usarse.','**LFU:** sale lo que menos veces se ha usado. Resiste mejor un recorrido puntual por muchos datos.','**Por caducidad:** sale lo que antes iba a caducar.']},
'Redis usa versiones aproximadas: mira unas pocas claves al azar y expulsa la peor. Sale casi igual de bien y evita mantener ordenadas millones de claves. Si no eliges ninguna política y se llena, las escrituras empiezan a dar error.']},
{t:'Avalanchas y caídas',p:[
'La clave más pedida caduca a las 12:00:00. En ese segundo llegan 500 peticiones, todas fallan y las 500 lanzan la consulta de 300 ms. La base se satura, tarda más y se acumulan otras. Es una **avalancha**.',
{lista:['Que solo una petición recalcule y las demás esperen o reciban el valor anterior.','Añadir una parte aleatoria a la caducidad, para que mil claves creadas a la vez no caduquen a la vez.','Renovar las claves más pedidas antes de que caduquen.']},
'La otra pregunta es qué pasa si la caché entera se vacía. Si la base solo aguanta gracias a ella, reiniciarla provoca una caída. Compruébalo antes de necesitarla.']}
],
formal:[
{n:'Tiempo medio',f:'T = h · t_{caché} + (1 − h) · (t_{caché} + t_{origen})',d:'h es la proporción de aciertos. En un fallo se paga la consulta a la caché y la del origen.'},
{n:'Carga en el origen',f:'peticiones al origen = (1 − h) · total',d:'Subir de 90 % a 95 % de aciertos la reduce a la mitad.'},
{n:'Invalidación',f:'escribir(origen), después borrar(clave)',d:'En el orden contrario, una lectura intermedia vuelve a guardar el valor antiguo.'},
{n:'LRU',f:'expulsar = argmín_{k} último_uso(k)',d:'Con un diccionario y una lista doblemente enlazada cuesta tiempo constante.'},
{n:'Caducidad con azar',f:'TTL = base · (1 + aleatorio(0, 0,1))',d:'Reparte las renovaciones a lo largo de un intervalo.'}],
ejemplo:{t:'Una caché LRU de tres huecos',p:[
'Se piden, por orden, las carreras A, B, C, A, D, B. La caché tiene tres huecos. A la izquierda se escribe la usada hace más tiempo.'],
traza:{cab:['Petición','Resultado','Caché después','Expulsada'],filas:[['A','Fallo','A',''],['B','Fallo','A B',''],['C','Fallo','A B C',''],['A','Acierto','B C A',''],['D','Fallo','C A D','B'],['B','Fallo','A D B','C']]},
fin:['Un acierto en seis peticiones, un 17 %. El acierto de A la ha salvado: al usarla pasó al final y salió B en su lugar.','Con cuatro huecos no se habría expulsado nada y habría dos aciertos. En las cargas reales, unas pocas claves concentran casi todas las peticiones, y una caché pequeña alcanza proporciones altas.']},
codigo:[{t:'LRU con distintos tamaños',p:['Las peticiones siguen un reparto desigual: unas pocas carreras populares y muchas que casi nadie mira. El diccionario de Python recuerda el orden de inserción, y eso basta para la LRU.'],
src:String.raw`semilla = 5

def azar():
    global semilla
    semilla = (semilla * 1103515245 + 12345) % 2147483648
    return semilla / 2147483648

class LRU:
    def __init__(self, huecos):
        self.huecos, self.datos = huecos, {}
        self.aciertos = self.fallos = 0
    def pedir(self, clave):
        if clave in self.datos:
            self.aciertos += 1
            del self.datos[clave]
        else:
            self.fallos += 1
            if len(self.datos) >= self.huecos:
                del self.datos[next(iter(self.datos))]
        self.datos[clave] = True

# Elevar al cubo concentra las peticiones en las primeras carreras
pedidas = [int(1000 * azar() ** 3) for _ in range(4000)]
print("huecos  aciertos  tiempo medio (2 ms y 300 ms)")
for huecos in [10, 50, 200, 500]:
    c = LRU(huecos)
    for p in pedidas:
        c.pedir(p)
    h = c.aciertos / len(pedidas)
    print(f"{huecos:>6} {h:>9.0%} {2 + (1 - h) * 300:>9.0f} ms")`,
observa:['Las 1.000 carreras no necesitan 1.000 huecos. La mejora por cada hueco añadido se va reduciendo.','El 2 aparece siempre: también en los fallos se consulta la caché. Con muy pocos aciertos, una caché puede hacer el sistema más lento.']}],
ejercicios:[
{p:'La caché responde en 2 ms y el origen, en 100. Con un 90 % de aciertos, ¿cuál es el tiempo medio?',r:12,u:'ms',pista:'En el 10 % de fallos se pagan los dos tiempos.',sol:'0,9 × 2 + 0,1 × 102 = 1,8 + 10,2 = 12 ms.',py:'print(0.9*2+0.1*102)'},
{p:'Hay 5.000 peticiones por segundo. La proporción de aciertos baja del 98 % al 92 %. ¿Por cuánto se multiplica la carga del origen?',r:4,u:'veces',pista:'Compara los porcentajes de fallos.',sol:'Pasa de 100 a 400 peticiones por segundo. Seis puntos menos de aciertos son cuatro veces más carga.',py:'print(round((1-0.92)/(1-0.98)))'},
{p:'Una caché LRU de 2 huecos recibe A, B, A, C, B, A. ¿Cuántos aciertos hay?',r:1,u:'aciertos',pista:'Anota el contenido en cada paso.',sol:'Solo el segundo A. C expulsa a B, B expulsa a A y la última A vuelve a fallar.',py:'d=[];a=0\nfor x in "ABACBA":\n    if x in d: a+=1;d.remove(x)\n    elif len(d)==2: d.pop(0)\n    d.append(x)\nprint(a)'}],
reto:{t:'Una caché con caducidad',p:['Completa la clase `Cache`. `poner(clave, valor, ahora)` guarda el valor, que caduca `ttl` segundos después. `obtener(clave, ahora)` devuelve el valor o `None` si no está o ha caducado. En el instante exacto `ahora + ttl` ya no vale.','`obtener` debe borrar lo caducado que encuentre, para que `len` baje.'],
plantilla:String.raw`class Cache:
    def __init__(self, ttl):
        self.ttl, self.datos = ttl, {}
    def poner(self, clave, valor, ahora):
        self.datos[clave] = valor
    def obtener(self, clave, ahora):
        return self.datos.get(clave)
    def __len__(self):
        return len(self.datos)

def usar(ttl, puesto, leido):
    c = Cache(ttl)
    c.poner("k", 7, puesto)
    return c.obtener("k", leido), len(c)`,
solucion:String.raw`class Cache:
    def __init__(self, ttl):
        self.ttl, self.datos = ttl, {}
    def poner(self, clave, valor, ahora):
        self.datos[clave] = (valor, ahora + self.ttl)
    def obtener(self, clave, ahora):
        if clave not in self.datos:
            return None
        valor, caduca = self.datos[clave]
        if ahora >= caduca:
            del self.datos[clave]
            return None
        return valor
    def __len__(self):
        return len(self.datos)

def usar(ttl, puesto, leido):
    c = Cache(ttl)
    c.poner("k", 7, puesto)
    return c.obtener("k", leido), len(c)`,
casos:[['usar(10, 0, 5)','(7, 1)'],['usar(10, 0, 10)','(None, 0)'],['usar(10, 0, 9)','(7, 1)'],['usar(10, 100, 105)','(7, 1)'],['Cache(5).obtener("x", 0)','None']],
comentario:'Recibir `ahora` como argumento permite probar la caducidad sin esperar. Una clave que nadie vuelve a pedir nunca se borraría con este método, y por eso los sistemas reales añaden una limpieza periódica.'},
practica:['Antes de añadir una caché, mira si falta un índice. Una consulta de 300 ms que pasa a 3 no necesita nada más, y no hay que decidir cuándo caduca.','Incluye en la clave todo lo que cambia el resultado: idioma, permisos, versión del formato. Olvidar el usuario en una clave ha hecho que unas personas vieran los datos de otras.','Vigila la proporción de aciertos, las expulsiones y la memoria. Si los aciertos caen de golpe, probablemente un cambio ha modificado las claves.'],
errores:[
['Guardar sin caducidad','Un error de invalidación dura para siempre. Pon siempre un máximo.'],
['Guardar datos personales en una caché compartida','Marca la respuesta como `private` o `no-store`.'],
['Depender de la caché para aguantar','Si al vaciarse cae el sistema, ya no es una mejora, es una pieza crítica y hay que tratarla como tal.'],
['Medir solo la velocidad del acierto','La media depende de los fallos. Mira el percentil 99, que casi siempre es un fallo.']],
test:[
['¿Qué orden es correcto al modificar un dato?',['Borrar la clave y después escribir en la base','Escribir en la base y después borrar la clave','Escribir solo en la caché y no tocar la base'],1,'Al revés, una lectura intermedia volvería a guardar el valor viejo.'],
['Subes los aciertos del 80 % al 90 %. ¿Qué pasa con la carga del origen?',['Baja un 10 %','Baja a la mitad','Baja al 90 % de la que había'],1,'Los fallos pasan del 20 % al 10 %.'],
['¿Qué expulsa LRU?',['Lo que se ha pedido menos veces en total','Lo que lleva más tiempo sin usarse','Lo que entró primero, aunque se siga usando'],1,'Supone que lo usado hace poco volverá a usarse.'],
['Caduca una clave muy pedida y la base se satura. ¿Qué ayuda?',['Que solo una petición la recalcule','Que las claves caduquen a la vez','Acortar la caducidad de esa clave'],0,'Las demás esperan ese resultado o reciben el anterior.'],
['¿Cómo se guarda un año un archivo de estilos sin mostrar versiones viejas?',['Con una huella del contenido en su nombre','Con `no-store` en la respuesta del archivo','Con un año de caducidad y el mismo nombre'],0,'Cada versión tiene otra dirección, así que nunca se confunden.']],
fuentes:[['Redis · Key eviction (inglés)','https://redis.io/docs/latest/develop/reference/eviction/'],['Redis · Cache-aside (inglés)','https://redis.io/docs/latest/develop/use-cases/cache-aside/'],['Microsoft · Caching guidance (inglés)','https://learn.microsoft.com/en-us/azure/architecture/best-practices/caching']]
})
ampliar('18.05',{
minutos:65,
clave:'Una cola guarda trabajo pendiente para que quien lo pide no espere a quien lo hace. Absorbe picos y averías. A cambio, un mensaje puede llegar dos veces o desordenado, así que quien lo procesa tiene que estar preparado para repetir sin causar daño.',
objetivos:['Decidir qué trabajo pasar a una cola y qué hacer si crece.','Explicar las garantías de entrega y escribir un consumidor idempotente.','Garantizar que un cambio y su mensaje se guardan juntos.','Elegir entre cola de trabajo y registro de sucesos.'],
requiere:['11.05','18.02','15.07'],
abre:['18.10','20.07','20.09'],
desarrollo:[
{t:'Separar pedir de hacer',p:[
'Al confirmar una inscripción hay que generar un PDF, enviar un correo y avisar a la empresa de cronometraje. Todo junto son 4 segundos. Si el servidor de correo está caído, la inscripción falla, aunque el correo sea lo de menos.',
'Con una **cola**, el servicio guarda la inscripción, deja un mensaje y responde en 50 milisegundos. Otro programa, el **consumidor**, lo recoge y hace el trabajo. Si está parado una hora, los mensajes esperan.',
'También allana los picos. El día que se abren las inscripciones llegan 6.000 en diez minutos. Los consumidores procesan 200 por minuto y terminan en media hora. Sin cola, habría que tener máquinas para el pico todo el año.']},
{t:'Confirmar y repetir',p:[
'El consumidor recibe el mensaje, trabaja y envía una **confirmación**. Solo entonces la cola lo elimina. Si se estropea a mitad, la cola lo entrega a otro.',
{lista:['Confirmar **antes** de trabajar: si se cae, el mensaje se pierde. Entrega **como mucho una vez**.','Confirmar **después**: si se cae entre terminar y confirmar, el trabajo se repite. Entrega **al menos una vez**.']},
'La segunda es la habitual. Entregar exactamente una vez de extremo a extremo, con efectos fuera de la cola, no lo puede garantizar la cola por sí sola: no sabe si el correo llegó a enviarse. Se consigue con «al menos una vez» y un consumidor que tolere repeticiones.']},
{t:'Consumidores que toleran repeticiones',p:[
'Cada mensaje lleva un identificador. El consumidor guarda los que ya ha procesado, en la **misma transacción** que el efecto:',
{codigo:String.raw`BEGIN;
INSERT INTO procesados (mensaje_id) VALUES ('m-81');
UPDATE cuenta SET saldo = saldo - 25 WHERE id = 7;
COMMIT;   -- si 'm-81' ya existe, falla y no resta otra vez`},
'Otra opción es que la operación sea repetible por naturaleza: «pon el estado en pagada» en lugar de «suma 25».',
'Si un mensaje falla siempre, por ejemplo porque lleva un dato imposible, se reintentaría sin fin y taponaría a los demás. Tras varios intentos se aparta a una **cola de mensajes fallidos**, con una alarma para que alguien lo mire.']},
{t:'Guardar y avisar a la vez',p:[
'El servicio guarda la inscripción y después publica el mensaje. Si se cae entre los dos pasos, hay inscripción sin correo. Al revés, correo sin inscripción. Son dos sistemas y no comparten transacción.',
'La **bandeja de salida** lo resuelve. En la misma transacción se guarda la inscripción y una fila en la tabla `salida` con el mensaje. Otro proceso lee esa tabla, publica y marca lo enviado. Puede publicar dos veces, y para eso están los consumidores idempotentes.']},
{t:'Orden, crecimiento y dos familias',p:[
'Con varios consumidores, el mensaje 2 puede acabar antes que el 1. Si el orden importa, se reparte por una clave: todo lo de la inscripción 870 va al mismo sitio y en orden, y lo de otras avanza en paralelo.',
'Una cola que crece sin parar no es un colchón, es una avería a cámara lenta. Vigila la **edad del mensaje más antiguo**. Si no baja, faltan consumidores o hay que rechazar trabajo.',
{tabla:{cab:['','Cola de trabajo (RabbitMQ, SQS)','Registro de sucesos (Kafka)'],filas:[['Al procesar','El mensaje se elimina','Se conserva un tiempo'],['Quién lo lee','Un consumidor del grupo','Varios grupos, cada uno a su ritmo'],['Releer el pasado','No, en general','Sí'],['Orden','Limitado','Dentro de cada partición']]}}]}
],
formal:[
{n:'Crecimiento de la cola',f:'ΔL = (λ − μ) · t',d:'λ es el ritmo de llegada y μ, el de proceso. Si λ > μ de forma permanente, crece sin límite.'},
{n:'Tiempo de vaciado',f:'t = L / (μ − λ)',d:'Lo que se tarda en despejar un atasco de L mensajes mientras siguen llegando otros.'},
{n:'Consumidores necesarios',f:'c ≥ λ · s',d:'s son los segundos por mensaje. Deja margen: con una ocupación cercana al 100 % las esperas se disparan.'},
{n:'Idempotencia del consumidor',f:'procesar(m); procesar(m) ≡ procesar(m)',d:'Se logra con un registro de procesados o con operaciones repetibles.'},
{n:'Orden por clave',f:'partición(m) = h(clave(m)) mod P',d:'Los mensajes con la misma clave conservan su orden. El paralelismo máximo es P.'}],
ejemplo:{t:'El correo que casi se envía dos veces',p:[
'El consumidor envía el correo de la inscripción 870 y registra `m-81`. Mira lo que ocurre si se cae en distintos momentos.'],
traza:{cab:['Se cae…','¿Correo enviado?','¿Registrado?','Al repetir'],filas:[['Antes de empezar','No','No','Se envía. Bien'],['Tras enviar y antes de registrar','Sí','No','Se envía otra vez: duplicado'],['Tras registrar y antes de confirmar','Sí','Sí','Se detecta y solo se confirma. Bien'],['Tras confirmar','Sí','Sí','No se repite. Bien']]},
fin:['Queda un hueco en la segunda fila, porque el correo es un sistema externo y no entra en la transacción. Si el proveedor acepta una clave de idempotencia, se le pasa `m-81` y él descarta la repetición.','Si no la acepta, hay que elegir. Un correo duplicado es preferible a ninguno, así que se registra después de enviar. Con un cobro sería inaceptable y habría que preguntar al proveedor antes de repetir.']},
codigo:[{t:'Entregas repetidas',p:['La cola entrega algunos mensajes dos veces. Un consumidor suma sin mirar y otro recuerda lo procesado.'],
src:String.raw`entregas = [("m1", 25), ("m2", 30), ("m1", 25), ("m3", 20), ("m3", 20)]

total = 0
for id, importe in entregas:
    total += importe
print("sin memoria:", total)

total, procesados = 0, set()
for id, importe in entregas:
    if id in procesados:
        print("  se descarta", id)
        continue
    procesados.add(id)
    total += importe
print("con memoria:", total)`,
observa:['El importe correcto es 75. En un sistema real, `procesados` y `total` deben guardarse en la misma transacción. Si se registran por separado, vuelve a aparecer el hueco del ejemplo.']},
{t:'Un pico de inscripciones',p:['Cada minuto llegan mensajes y se procesan como mucho 200.'],
src:String.raw`llegan = [50, 600, 900, 700, 300, 100, 50, 50, 50, 50, 50, 50, 50, 50]
capacidad = 200
cola = peor = 0
for minuto, n in enumerate(llegan):
    cola = max(0, cola + n - capacidad)
    peor = max(peor, cola)
    print(f"min {minuto:>2}  llegan {n:>3}  esperan {cola:>4}  {'#' * (cola // 100)}")
print("máximo en espera:", peor, "| retraso:", round(peor / capacidad, 1), "minutos")`,
observa:['El pico dura cuatro minutos y el atasco, bastante más. Cambia la capacidad a 400 y compara el máximo.']}],
ejercicios:[
{p:'Llegan 120 mensajes por segundo y cada uno tarda 50 ms en procesarse. ¿Cuántos consumidores hacen falta como mínimo para no acumular?',r:6,u:'consumidores',pista:'Multiplica el ritmo por el tiempo.',sol:'120 × 0,05 = 6. Con 6 justos trabajarían al 100 % y cualquier variación crearía cola. Pon 8 o 9.',py:'import math\nprint(math.ceil(round(120*0.05,6)))'},
{p:'Hay 9.000 mensajes atascados. Llegan 100 por segundo y se procesan 250. ¿Cuántos segundos tarda en vaciarse la cola?',r:60,u:'s',pista:'La cola baja a razón de la diferencia.',sol:'9.000 / (250 − 100) = 60 s.',py:'print(9000/(250-100))'},
{p:'Un registro tiene 6 particiones y un grupo de 9 consumidores. ¿Cuántos se quedan sin trabajo, si cada partición la lee uno solo del grupo?',r:3,u:'consumidores',pista:'No puede haber más consumidores activos que particiones.',sol:'9 − 6 = 3. Para aprovecharlos habría que aumentar las particiones.',py:'print(9-6)'}],
reto:{t:'Reintentos y mensajes fallidos',p:['Completa `consumir(mensajes, tratar, maximo)`. Procesa los mensajes con una cola. Si `tratar(m)` lanza una excepción, el mensaje vuelve al final, hasta un total de `maximo` intentos. Después pasa a la lista de fallidos.','Devuelve una tupla: los procesados en el orden en que terminaron y los fallidos.'],
plantilla:String.raw`from collections import deque

def con_fallos(veces):
    # Crea una función que falla las primeras veces indicadas por mensaje
    restan = dict(veces)
    def tratar(m):
        if restan.get(m, 0) > 0:
            restan[m] -= 1
            raise RuntimeError(m)
    return tratar

def consumir(mensajes, tratar, maximo):
    return list(mensajes), []`,
solucion:String.raw`from collections import deque

def con_fallos(veces):
    # Crea una función que falla las primeras veces indicadas por mensaje
    restan = dict(veces)
    def tratar(m):
        if restan.get(m, 0) > 0:
            restan[m] -= 1
            raise RuntimeError(m)
    return tratar

def consumir(mensajes, tratar, maximo):
    cola = deque((m, 1) for m in mensajes)
    hechos, fallidos = [], []
    while cola:
        m, intento = cola.popleft()
        try:
            tratar(m)
            hechos.append(m)
        except Exception:
            if intento >= maximo:
                fallidos.append(m)
            else:
                cola.append((m, intento + 1))
    return hechos, fallidos`,
casos:[['consumir(["a", "b"], con_fallos({}), 3)','(["a", "b"], [])'],['consumir(["a", "b"], con_fallos({"a": 1}), 3)','(["b", "a"], [])'],['consumir(["a", "b"], con_fallos({"a": 9}), 3)','(["b"], ["a"])'],['consumir(["a"], con_fallos({"a": 2}), 3)','(["a"], [])'],['consumir([], con_fallos({}), 3)','([], [])'],['consumir(["a"], con_fallos({"a": 1}), 1)','([], ["a"])']],
comentario:'Fíjate en el segundo caso: reintentar cambia el orden. Si «a» y «b» fueran dos cambios de la misma inscripción, el resultado sería incorrecto. Entonces habría que detener esa clave en lugar de enviarla al final.'},
practica:['Si ya tienes PostgreSQL y poco volumen, una tabla de tareas con `SELECT … FOR UPDATE SKIP LOCKED` funciona como cola. Te ahorra otro sistema y permite guardar el cambio y la tarea en la misma transacción.','Pon en el mensaje un identificador, la versión del formato y la hora. Evita incluir datos personales que no hagan falta: los mensajes acaban en registros y en colas de fallidos.','La cola de fallidos solo sirve si alguien la mira. Prepara la forma de volver a lanzar un mensaje tras corregir el error.'],
errores:[
['Confirmar antes de trabajar','Un fallo posterior pierde el mensaje sin dejar rastro.'],
['Suponer que cada mensaje llega una vez','Tarde o temprano se repetirá. Diseña el consumidor para eso.'],
['Usar una cola para algo que necesita respuesta inmediata','Acabas inventando una forma de esperar a que vuelva el resultado. Haz una petición normal.'],
['Vigilar solo el tamaño de la cola','Mil mensajes pueden ser un segundo o un día. La edad del más antiguo dice cuánto espera la gente.']],
test:[
['El consumidor se cae después de trabajar y antes de confirmar. ¿Qué hace la cola?',['Elimina el mensaje','Lo entrega de nuevo','Lo da por hecho'],1,'No sabe que el trabajo se hizo. Por eso debe poder repetirse.'],
['¿Qué problema resuelve la bandeja de salida?',['Que se guarde un cambio y se pierda su aviso','Que un mensaje se entregue dos veces','Que los mensajes lleguen desordenados'],0,'Las dos cosas se escriben en la misma transacción.'],
['Llegan 100 mensajes por minuto y se procesan 80, siempre. ¿Qué ocurre?',['La cola se estabiliza en 20 mensajes','La cola crece sin límite','Se pierden 20 mensajes por minuto'],1,'Una cola absorbe picos, no una falta permanente de capacidad.'],
['Varios equipos quieren leer los mismos sucesos y volver a leer los de ayer. ¿Qué encaja?',['Un registro de sucesos','Una cola de trabajos','Una caché compartida'],0,'El registro conserva los sucesos y cada grupo lleva su posición.'],
['¿Cómo mantienes el orden de los cambios de cada pedido?',['Añadiendo más consumidores','Repartiendo por el identificador del pedido','Ordenándolos por la hora de llegada'],1,'Los del mismo pedido van a la misma partición y se procesan en orden.']],
fuentes:[['RabbitMQ · Consumer Acknowledgements and Publisher Confirms (inglés)','https://www.rabbitmq.com/docs/confirms'],['Microservices.io · Transactional outbox (inglés)','https://microservices.io/patterns/data/transactional-outbox.html'],['Microservices.io · Idempotent consumer (inglés)','https://microservices.io/patterns/communication-style/idempotent-consumer.html']]
})
ampliar('18.06',{
minutos:60,
clave:'Un balanceador reparte las peticiones entre varias copias de un servicio y deja de enviarlas a las que no responden. Para que funcione, cualquier copia debe poder atender cualquier petición, y tienen que sobrar las suficientes para cubrir una avería.',
objetivos:['Comparar el reparto por turnos, por conexiones y por huella.','Diseñar una comprobación de salud que no empeore una avería.','Dimensionar un grupo de servidores con margen para fallos.','Sacar el estado fuera de las copias.'],
requiere:['16.09','18.02','13.03'],
abre:['18.08','18.09'],
desarrollo:[
{t:'De una máquina a varias',p:[
'Un servidor atiende 400 peticiones por segundo y el día de la apertura llegan 1.000. Puedes comprar uno mayor, que se llama **escalado vertical**, o poner tres iguales, **escalado horizontal**. El primero es sencillo y tiene un techo. El segundo aguanta además que uno se estropee.',
'Con tres hace falta alguien que reparta. El **balanceador** ofrece una sola dirección hacia fuera, conoce la lista de copias y elige una para cada petición.']},
{t:'Cómo se elige',p:[
{tabla:{cab:['Regla','Va bien cuando…','Falla cuando…'],filas:[['Por turnos','Las peticiones cuestan parecido y las máquinas son iguales','Una petición tarda cien veces más que otra'],['Por turnos con pesos','Hay máquinas de distinto tamaño','Los pesos no se actualizan'],['Menos conexiones','Las duraciones varían mucho','Una copia que falla muy rápido parece libre y atrae más tráfico'],['Dos al azar, la menos cargada','Hay varios balanceadores con información atrasada','Hay muy pocas copias'],['Por huella de una clave','Interesa que lo mismo vaya al mismo sitio, como una caché','Una clave recibe casi todo el tráfico']]}},
'La regla de las dos al azar sorprende: mirar solo dos copias y elegir la menos cargada reparte muchísimo mejor que elegir una sola al azar, y casi tan bien como mirarlas todas.']},
{t:'Transporte o aplicación',p:[
'Un balanceador de **capa 4** ve direcciones y puertos. Reparte conexiones sin leer su contenido y es muy rápido. Uno de **capa 7** entiende HTTP: puede enviar `/api` a un grupo y `/imagenes` a otro, cerrar el TLS, añadir cabeceras o reintentar.',
'Hay una trampa con HTTP/2 y gRPC, que mandan muchas peticiones por una conexión larga. En capa 4, toda esa conexión va a la misma copia y las demás se quedan mirando. Ahí hace falta capa 7 o que reparta el propio cliente.']},
{t:'¿Estás bien?',p:[
'El balanceador pregunta cada pocos segundos a una dirección como `/salud`. Tras varios fallos seguidos retira la copia y tras varios aciertos la devuelve. Exigir varios evita que entre y salga por un tropiezo.',
'¿Qué debe comprobar? Si solo responde «sí», no detecta que la copia ha perdido la conexión con la base. Si comprueba la base compartida y esta tiene un problema, **todas** las copias se declaran enfermas a la vez y el balanceador se queda sin ninguna. Lo prudente es comprobar lo propio de la copia y tratar la avería compartida de otra forma. Muchos balanceadores, además, siguen enviando tráfico si todas parecen caídas.',
'Para retirar una copia al actualizar se hace un **drenaje**: deja de recibir peticiones nuevas, termina las que tiene y después se apaga. Sin eso, cada despliegue corta unas cuantas a la mitad.']},
{t:'Sin memoria propia',p:[
'Ana entra y su sesión queda en la memoria de la copia 1. La siguiente petición va a la 2, que no la conoce, y tiene que volver a entrar.',
'Se puede pedir que Ana vaya siempre a la 1, con **sesiones pegajosas**. Pero si la 1 se apaga, pierde la sesión, y el reparto queda desigual. Es mejor sacar el estado: sesiones en una base o en Redis, archivos en un almacén de objetos y tareas en una cola. Entonces las copias son intercambiables y se crean o eliminan sin aviso.']}
],
formal:[
{n:'Capacidad con margen',f:'n = ⌈λ / (c · u)⌉ + f',d:'λ es el pico, c la capacidad de una copia, u la ocupación deseada y f, los fallos que quieres aguantar.'},
{n:'Carga tras un fallo',f:'por copia: λ/n → λ/(n − 1)',d:'Con 2 copias, la que queda recibe el doble. Con 10, un 11 % más.'},
{n:'Detección de una avería',f:'t ≈ intervalo · fallos exigidos + límite de tiempo',d:'Durante ese rato, parte de las peticiones sigue yendo a la copia mala.'},
{n:'Huella simple',f:'copia = h(clave) mod n',d:'Al pasar de n a n + 1 cambia de copia una proporción n/(n + 1) de las claves.'},
{n:'Huella consistente',f:'claves movidas ≈ 1/(n + 1)',d:'Copias y claves se sitúan en un círculo. Cada clave va a la siguiente copia, así que una nueva solo quita claves a sus vecinas.'}],
ejemplo:{t:'Turnos frente a menos conexiones',p:[
'Hay dos copias, A y B. Llega una petición por segundo, con estas duraciones: 6, 1, 6, 1, 6 y 1 segundos. Entre paréntesis, las peticiones en curso justo después de asignar.'],
traza:{cab:['Segundo','Dura','Por turnos','Menos conexiones'],filas:[['0','6','A (A1 B0)','A (A1 B0)'],['1','1','B (A1 B1)','B (A1 B1)'],['2','6','A (A2 B0)','B (A1 B1)'],['3','1','B (A2 B1)','A (A2 B1)'],['4','6','A (A3 B0)','A (A2 B1)'],['5','1','B (A3 B1)','B (A2 B2)']]},
fin:['Por turnos, A se queda con todas las largas: 18 segundos de trabajo frente a 3 de B. Con menos conexiones salen 13 y 8. Los empates se resuelven a favor de A.','Los turnos reparten bien el número de peticiones, no el trabajo. Si todas duraran lo mismo no habría diferencia.']},
codigo:[{t:'El efecto de mirar dos',p:['Se reparten 10.000 peticiones entre 100 copias con tres reglas y se mira la más cargada. La media es 100.'],
src:String.raw`semilla = 3

def azar(n):
    global semilla
    semilla = (semilla * 1103515245 + 12345) % 2147483648
    return semilla * n // 2147483648

def repartir(regla, copias=100, peticiones=10000):
    carga = [0] * copias
    for i in range(peticiones):
        if regla == "turnos":
            c = i % copias
        elif regla == "una al azar":
            c = azar(copias)
        else:
            a, b = azar(copias), azar(copias)
            c = a if carga[a] <= carga[b] else b
        carga[c] += 1
    return min(carga), max(carga)

for regla in ["turnos", "una al azar", "la mejor de dos"]:
    menor, mayor = repartir(regla)
    print(f"{regla:<16} menor {menor:>3}   mayor {mayor:>3}")`,
observa:['Los turnos son perfectos en este caso porque hay un solo balanceador y todas las peticiones cuestan lo mismo.','La mejor de dos se acerca mucho sin conocer el estado de las cien.']},
{t:'Cuántas claves se mueven',p:['Se añade una copia a un grupo de 4 y se compara la huella simple con la consistente.'],
src:String.raw`def h(texto):
    n = 2166136261
    for letra in texto:
        n = ((n ^ ord(letra)) * 16777619) % 4294967296
    n = ((n ^ (n >> 15)) * 2246822507) % 4294967296
    return n ^ (n >> 13)

def simple(clave, n):
    return h(clave) % n

def anillo(n, puntos=100):
    return sorted((h(f"copia{c}-{p}"), c) for c in range(n) for p in range(puntos))

def buscar(aro, clave):
    x = h(clave)
    bajo, alto = 0, len(aro)
    while bajo < alto:
        medio = (bajo + alto) // 2
        if aro[medio][0] < x: bajo = medio + 1
        else: alto = medio
    return aro[bajo % len(aro)][1]

claves = [f"corredor{i}" for i in range(2000)]
a4, a5 = anillo(4), anillo(5)
print("simple:     ", f"{sum(simple(c, 4) != simple(c, 5) for c in claves) / 2000:.0%} cambian")
print("consistente:", f"{sum(buscar(a4, c) != buscar(a5, c) for c in claves) / 2000:.0%} cambian")`,
observa:['Si las copias guardan una caché, cada clave que cambia es un fallo. Con la huella simple, añadir una máquina vacía casi toda la caché.']}],
ejercicios:[
{p:'El pico es de 1.800 peticiones por segundo. Cada copia aguanta 300 y no quieres pasar del 75 % de ocupación. Además debe poder fallar una. ¿Cuántas copias pones?',r:9,u:'copias',pista:'Calcula la capacidad útil y añade una.',sol:'300 × 0,75 = 225. 1.800 / 225 = 8, más 1 de reserva: 9.',py:'import math\nprint(math.ceil(1800/(300*0.75))+1)'},
{p:'Cuatro copias trabajan al 60 % y una se apaga. ¿A qué porcentaje quedan las otras?',r:80,u:'%',pista:'El trabajo total son 240 puntos.',sol:'240 / 3 = 80 %. Si trabajaran al 80 %, pasarían del 100 % y la avería se extendería.',py:'print(4*60/3)'},
{p:'La salud se comprueba cada 5 s con un límite de 2 s y hacen falta 3 fallos. Según la aproximación de la ficha, ¿cuántos segundos se tarda en retirar una copia?',r:17,u:'s',pista:'Intervalo por fallos, más el límite.',sol:'5 × 3 + 2 = 17 s. Es una estimación, porque depende de en qué momento del intervalo se produzca la avería.',py:'print(5*3+2)'}],
reto:{t:'Entrar y salir del reparto',p:['Completa `estado(resultados, bajar, subir)`. `resultados` es la lista de comprobaciones de una copia, `True` si fue bien. Empieza dentro del reparto.','Sale tras `bajar` fallos seguidos y vuelve tras `subir` aciertos seguidos. Devuelve la lista con su situación después de cada comprobación: `True` dentro y `False` fuera.'],
plantilla:String.raw`def estado(resultados, bajar, subir):
    return list(resultados)`,
solucion:String.raw`def estado(resultados, bajar, subir):
    dentro, seguidos, salida = True, 0, []
    for bien in resultados:
        # Cuenta solo los resultados contrarios al estado actual
        seguidos = seguidos + 1 if bien != dentro else 0
        if seguidos >= (bajar if dentro else subir):
            dentro, seguidos = not dentro, 0
        salida.append(dentro)
    return salida`,
casos:[['estado([True, False, True, False], 2, 2)','[True, True, True, True]'],['estado([False, False, True, True], 2, 2)','[True, False, False, True]'],['estado([False, False, False], 3, 1)','[True, True, False]'],['estado([False, True, False, True], 1, 2)','[False, False, False, False]'],['estado([], 2, 2)','[]']],
comentario:'La asimetría es útil: se puede exigir más para volver que para salir. El cuarto caso muestra una copia inestable que ya no consigue entrar.'},
practica:['El balanceador también puede fallar. Los servicios gestionados lo reparten entre varias zonas. Si lo montas tú, necesitas al menos dos y una dirección que pase de uno a otro.','La copia ve como origen la dirección del balanceador. La original llega en `X-Forwarded-For`, y solo debes confiar en ella si la ha puesto tu balanceador, porque un cliente puede inventarla.','Escalar copias no ayuda si lo saturado es la base de datos. Cada copia abre conexiones nuevas y puede agotarla antes.'],
errores:[
['Guardar sesiones o archivos en la copia','Se pierden al reiniciarla y no se ven desde las demás.'],
['Comprobar la base compartida en la salud','Un problema de la base retira todas las copias a la vez.'],
['Dejar la ocupación en el límite','Al caer una copia, el resto se satura y cae detrás. Reserva margen.'],
['Apagar sin drenar','Cada despliegue corta peticiones a medias.']],
test:[
['Las peticiones duran entre 10 ms y 10 s. ¿Qué regla reparte mejor?',['Por turnos','Menos conexiones','Al azar entre todas'],1,'Tiene en cuenta el trabajo que sigue en curso.'],
['¿Qué permite la capa 7 y la 4 no?',['Repartir según la ruta HTTP','Repartir conexiones TCP entre copias','Retirar una copia que no responde'],0,'Hay que leer la petición para conocer su ruta.'],
['¿Por qué se exigen varios fallos antes de retirar una copia?',['Para no reaccionar a un tropiezo aislado','Para dejar que la copia termine de arrancar','Para que reciba más peticiones'],0,'Evita entradas y salidas continuas.'],
['Pasas de 4 a 5 copias con `h(clave) mod n`. ¿Qué ocurre?',['Se mueve el 20 %','Se mueven casi todas','Se mueve la mitad'],1,'Cambia el 80 %. La huella consistente mueve cerca del 20 %.'],
['¿Qué hace el drenaje?',['Pasa a otra copia las peticiones a medias','Deja terminar lo que está en curso antes de apagar','Cierra las conexiones abiertas y apaga'],1,'No entran peticiones nuevas y las actuales acaban.']],
fuentes:[['nginx · Using nginx as HTTP load balancer (inglés)','https://nginx.org/en/docs/http/load_balancing.html'],['NGINX · HTTP Load Balancing (inglés)','https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/'],['Balanceador de carga · Wikipedia','https://es.wikipedia.org/wiki/Balanceador_de_carga']]
})
ampliar('18.07',{
minutos:65,
clave:'Un contenedor empaqueta un programa con todo lo que necesita para arrancar igual en cualquier máquina. No es una máquina virtual pequeña: es un proceso normal al que el sistema le muestra una vista limitada. Entender eso explica sus ventajas y sus riesgos.',
objetivos:['Distinguir imagen, contenedor, capa y volumen.','Escribir un Dockerfile que aproveche la caché y pese poco.','Limitar permisos y recursos de un contenedor.','Conectar una aplicación y su base con Compose.'],
requiere:['16.01','07.01','13.08'],
abre:['18.08','18.10'],
desarrollo:[
{t:'«En mi máquina funciona»',p:[
'Tu portátil tiene Python 3.12 y una biblioteca de sistema instalada hace meses. El servidor tiene 3.9 y no la tiene. El programa falla allí y nadie sabe qué falta, porque nadie lo apuntó.',
'Una **imagen** contiene el programa, sus bibliotecas y los archivos del sistema que usa. Un **contenedor** es esa imagen en marcha. De una imagen salen cien contenedores iguales, como de una clase salen objetos.']},
{t:'Un proceso con anteojeras',p:[
'En Linux, un contenedor es un proceso corriente con tres añadidos del núcleo:',
{lista:['**Espacios de nombres.** Limitan lo que ve: sus propios procesos, su red, su árbol de archivos.','**Grupos de control.** Limitan lo que gasta: memoria, procesador.','**Un sistema de archivos por capas.** La imagen se monta en solo lectura y encima hay una capa fina donde escribe.']},
{tabla:{cab:['','Máquina virtual','Contenedor'],filas:[['Núcleo','Uno propio','El de la máquina anfitriona'],['Arranque','Segundos o minutos','Lo que tarde el proceso'],['Aislamiento','Fuerte, por hardware virtual','Menor: comparten núcleo'],['Tamaño habitual','Gigabytes','De unos megas a cientos']]}},
'Por compartir núcleo, un contenedor de Linux necesita un núcleo Linux. En Mac y Windows, Docker arranca una máquina virtual pequeña por debajo.']},
{t:'La receta y sus capas',p:[
'Un `Dockerfile` es la receta. Las instrucciones que cambian archivos crean una **capa**, y Docker reutiliza las que no han cambiado. En cuanto una cambia, se rehacen esa y **todas las siguientes**.',
{codigo:String.raw`FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER 1000
CMD ["python", "-m", "club.web"]`},
'Por eso se copia antes `requirements.txt` que el resto. Cambias el código veinte veces al día y las dependencias, una vez al mes. Con este orden, los minutos de instalación solo se pagan cuando cambian de verdad.',
'La última línea usa la forma de lista. Así tu programa es el proceso principal y recibe la señal de parada. Con la forma de texto se interpone una consola que puede no pasársela, y Docker acaba matándolo a los 10 segundos.']},
{t:'Pequeña y sin secretos',p:[
'Para compilar hacen falta herramientas que después sobran. Con **varias etapas**, una construye y otra se queda solo con el resultado:',
{codigo:String.raw`FROM node:22 AS construir
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=construir /app/dist /usr/share/nginx/html`},
'La imagen final no contiene Node ni las dependencias de desarrollo. Pesa menos, se descarga antes y tiene menos programas que puedan ser vulnerables.',
'La imagen base también se elige. Las completas traen compiladores y utilidades. Las `slim` quitan casi todo y suelen ser un buen punto de partida. Las `alpine` son aún menores, pero usan otra biblioteca de C, y algunos paquetes de Python no traen una versión preparada para ella y hay que compilarlos.',
'Borrar un archivo en una capa posterior **no** lo quita de la anterior: sigue dentro y cualquiera con la imagen puede extraerlo. Nunca copies una contraseña a una imagen, ni para borrarla después. Un archivo `.dockerignore` evita que entren `.git`, `.env` y lo que sobra.']},
{t:'Datos, red y varios a la vez',p:[
'Lo que escribe un contenedor en su capa desaparece al eliminarlo. Lo que deba durar va en un **volumen**, que vive aparte. Para una base de datos es obligatorio.',
'**Compose** describe varios contenedores en un archivo y los arranca juntos. Se encuentran por su nombre: la aplicación se conecta a `bd:5432`. Dentro de un contenedor, `localhost` es el propio contenedor, no tu máquina ni el vecino.',
{codigo:String.raw`services:
  web:
    build: .
    ports: ["8080:8000"]        # máquina:contenedor
    environment:
      DATABASE_URL: postgresql://club:prueba@bd/club
    depends_on:
      bd: { condition: service_healthy }
  bd:
    image: postgres:17
    environment: { POSTGRES_USER: club, POSTGRES_PASSWORD: prueba }
    volumes: ["datos:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "club"]
volumes:
  datos:`},
'Esa contraseña solo vale para desarrollo en tu máquina. Fíjate también en `depends_on`: por sí solo espera a que el otro contenedor arranque, no a que esté listo. La condición `service_healthy` hace que espere a que la base acepte conexiones.']}
],
formal:[
{n:'Tiempo de construcción',f:'T = Σ_{i ≥ k} t_{i}',d:'k es la primera capa que cambia. Las anteriores salen de la caché.'},
{n:'Tamaño de la imagen',f:'S = Σ tamaño(capa_{i})',d:'Borrar en una capa posterior no resta nada. Hay que borrar en el mismo RUN que creó el archivo.'},
{n:'Espacio compartido',f:'disco = capas distintas + capas de escritura',d:'Cien contenedores de una imagen guardan sus capas una sola vez.'},
{n:'Identidad',f:'nombre:etiqueta (móvil)   nombre@sha256:… (fija)',d:'Una etiqueta puede apuntar mañana a otra imagen. El resumen del contenido, no.'},
{n:'Publicar un puerto',f:'-p máquina:contenedor',d:'`-p 8080:8000` lleva el 8080 de tu máquina al 8000 del contenedor.'}],
ejemplo:{t:'El orden que ahorra minutos',p:[
'Una construcción completa tiene estos tiempos. Cambias una línea del código y vuelves a construir con dos recetas distintas.'],
traza:{cab:['Capa','Tiempo','Todo copiado al principio','Dependencias primero'],filas:[['Imagen base','20 s','Caché','Caché'],['Copiar requirements','1 s','No existe este paso','Caché'],['Copiar el código','1 s','Se rehace (antes de instalar)','Se rehace (después de instalar)'],['Instalar dependencias','90 s','Se rehace','Caché'],['Compilar recursos','15 s','Se rehace','Se rehace'],['Total','','106 s','16 s']]},
fin:['Son 90 segundos menos en cada cambio. Con treinta construcciones al día, 45 minutos.','La regla general es ordenar de lo que menos cambia a lo que más. Si cambias la primera línea, todo lo demás se rehace en cualquier caso.']},
codigo:[{t:'Simular la caché de capas',p:['Cada paso tiene un coste y los archivos de los que depende. Se rehace desde el primero que cambia.'],
src:String.raw`def construir(pasos, cambiados):
    total, rehacer = 0, False
    for nombre, segundos, entradas in pasos:
        if set(entradas) & set(cambiados):
            rehacer = True
        print(f"  {'hacer' if rehacer else 'caché'}  {nombre}")
        if rehacer:
            total += segundos
    return total

codigo, deps = "app.py", "requirements.txt"
mala = [("base", 20, []), ("copiar todo", 1, [codigo, deps]),
        ("instalar", 90, []), ("compilar", 15, [])]
buena = [("base", 20, []), ("copiar deps", 1, [deps]), ("instalar", 90, []),
         ("copiar código", 1, [codigo]), ("compilar", 15, [])]

for nombre, pasos in [("mala", mala), ("buena", buena)]:
    print(nombre)
    print("  total:", construir(pasos, [codigo]), "s")
print("buena, si cambian las dependencias")
print("  total:", construir(buena, [deps]), "s")`,
observa:['«Instalar» no depende directamente del código, pero en la receta mala va detrás de un paso que sí. La caché solo entiende de orden.']}],
ejercicios:[
{p:'Una imagen tiene capas de 75, 40 y 120 MB. Una cuarta capa borra un archivo de 60 MB creado en la tercera. ¿Cuánto ocupan en total las capas, en MB?',r:235,u:'MB',pista:'¿Se puede modificar una capa anterior?',sol:'75 + 40 + 120 = 235. El archivo deja de verse, pero sigue en la tercera capa.',py:'print(75+40+120)'},
{p:'Los pasos duran 30, 5, 80, 2 y 13 segundos. Cambia una entrada del cuarto. ¿Cuánto tarda la reconstrucción?',r:15,u:'s',pista:'Se rehace desde ese paso.',sol:'2 + 13 = 15 s. Los tres primeros salen de la caché.',py:'print(sum([30,5,80,2,13][3:]))'},
{p:'Arrancas 20 contenedores de una imagen de 300 MB y cada uno escribe 5 MB. ¿Cuánto disco se usa, en MB?',r:400,u:'MB',pista:'Las capas de la imagen se comparten.',sol:'300 + 20 × 5 = 400 MB. Con 20 máquinas virtuales habría que copiar el sistema 20 veces.',py:'print(300+20*5)'}],
reto:{t:'Un revisor de Dockerfile',p:['Completa `revisar(texto)`. Devuelve la lista ordenada de los problemas que encuentre:','`"base"` si alguna línea `FROM` usa la etiqueta `latest` o no lleva etiqueta. `"root"` si no hay ninguna línea `USER`, o la última es `USER root`. `"secreto"` si alguna línea contiene `.env`.','Supón que las instrucciones van en mayúsculas y que las líneas `FROM` son como `FROM nombre:etiqueta`, con un posible `AS` detrás.'],
plantilla:String.raw`def revisar(texto):
    problemas = set()
    for linea in texto.split("\n"):
        pass
    return sorted(problemas)`,
solucion:String.raw`def revisar(texto):
    problemas = set()
    usuario = "root"
    for linea in texto.split("\n"):
        partes = linea.split()
        if not partes:
            continue
        if partes[0] == "FROM":
            imagen = partes[1]
            if ":" not in imagen or imagen.endswith(":latest"):
                problemas.add("base")
        if partes[0] == "USER":
            usuario = partes[1]
        if ".env" in linea:
            problemas.add("secreto")
    if usuario == "root":
        problemas.add("root")
    return sorted(problemas)`,
casos:[['revisar("FROM python:3.12-slim\\nUSER 1000")','[]'],['revisar("FROM python\\nUSER 1000")','["base"]'],['revisar("FROM node:latest AS a\\nFROM nginx:1.27\\nUSER web")','["base"]'],['revisar("FROM a:1\\nUSER web\\nUSER root")','["root"]'],['revisar("FROM a:1\\nCOPY .env /app\\nUSER 1")','["secreto"]'],['revisar("FROM a")','["base", "root"]']],
comentario:'Es una versión mínima de lo que hacen herramientas como Hadolint. En un caso real habría que contemplar resúmenes `@sha256`, registros con puerto y etapas que parten de otra anterior.'},
practica:['Fija la versión de la imagen base y actualízala a propósito. Si buscas construcciones repetibles, fija el resumen `@sha256`. Y reconstruye a menudo para recibir correcciones de seguridad.','Limita la memoria con `--memory`. Sin límite, un contenedor con una fuga puede dejar sin memoria a toda la máquina.','Escribe los registros en la salida estándar y no en archivos. Quien ejecute el contenedor decidirá a dónde van.'],
errores:[
['Guardar datos importantes dentro del contenedor','Desaparecen al recrearlo. Usa un volumen y haz copias de seguridad.'],
['Conectar con `localhost` desde otro contenedor','Usa el nombre del servicio en la red de Compose.'],
['Poner una clave en la imagen','Queda en las capas aunque la borres. Pásala al arrancar.'],
['Ejecutar como administrador','Si alguien toma el control del programa, tendrá más a su alcance. Añade `USER`.']],
test:[
['¿Qué comparten los contenedores de una máquina?',['El núcleo del sistema','La memoria de los procesos','La memoria del proceso'],0,'Por eso arrancan rápido y aíslan menos que una máquina virtual.'],
['¿Por qué se copia antes el archivo de dependencias que el código?',['Para no reinstalarlas cuando solo cambia el código','Para que la imagen no lleve herramientas de más','Para instalar versiones más recientes'],0,'La capa de instalación queda antes del cambio y sale de la caché.'],
['Copias una clave y la borras en la instrucción siguiente. ¿Está segura?',['Sí, porque la imagen final ya no la muestra','No, sigue en la capa anterior','Sí, si la imagen se guarda en un registro privado'],1,'Las capas no se modifican. Se puede extraer.'],
['`-p 8080:8000`. ¿A qué puerto te conectas desde tu máquina?',['8000','8080','80'],1,'Primero va el de la máquina y después el del contenedor.'],
['Eliminas el contenedor de la base de datos y creas otro con el mismo volumen. ¿Y los datos?',['Se conservan en el volumen','Se pierden con el contenedor','Se copian a la imagen nueva'],0,'El volumen tiene vida propia.']],
fuentes:[['Docker · Building best practices (inglés)','https://docs.docker.com/build/building/best-practices/'],['Docker · Optimize cache usage in builds (inglés)','https://docs.docker.com/build/cache/optimize/'],['Docker · Multi-stage builds (inglés)','https://docs.docker.com/get-started/docker-concepts/building-images/multi-stage-builds/']]
})
ampliar('18.08',{
minutos:70,
clave:'Kubernetes mantiene en marcha los contenedores que has pedido en un grupo de máquinas. Tú describes el resultado que quieres y unos programas comparan sin parar lo que hay con lo que debería haber. Casi todo su comportamiento se deduce de esa idea.',
objetivos:['Explicar el bucle de reconciliación y seguirlo ante una avería.','Relacionar Pod, Deployment y Service.','Fijar peticiones, límites y comprobaciones con sentido.','Calcular un escalado automático y una actualización gradual.'],
requiere:['18.06','18.07','07.02'],
abre:['18.09','18.10'],
desarrollo:[
{t:'Pedir un resultado, no dar órdenes',p:[
'Tienes doce contenedores en cuatro máquinas. Una se apaga de madrugada. ¿Quién decide a dónde van sus tres contenedores, los arranca y avisa al balanceador? Con órdenes manuales, tú.',
'En Kubernetes escribes «quiero 3 copias de la web». Eso es el **estado deseado**. Un controlador lo compara con el **estado real** y actúa: si hay 2, crea una. Si hay 4, elimina una. Y vuelve a mirar, siempre.',
'Se parece a un termostato. No le dices «enciende la caldera diez minutos», le dices 21 grados. Por eso, si borras una copia a mano, aparece otra: has cambiado lo real y no lo deseado.']},
{t:'Las piezas que usarás',p:[
{tabla:{cab:['Objeto','Qué es','Para qué'],filas:[['**Pod**','Uno o varios contenedores que comparten red y viven juntos','La unidad mínima. Es desechable y cambia de dirección'],['**Deployment**','Una plantilla de Pod y un número de copias','Mantenerlas y actualizarlas poco a poco'],['**Service**','Un nombre y una dirección estables','Repartir entre los Pods que lleven una etiqueta'],['**Ingress o Gateway**','Reglas HTTP de entrada','Llevar `club.example/api` al Service correcto'],['**ConfigMap y Secret**','Configuración aparte de la imagen','La misma imagen en pruebas y en producción'],['**StatefulSet**','Pods con nombre y disco propios','Bases de datos y sistemas con identidad']]}},
'La unión se hace con **etiquetas**. El Service no conoce al Deployment: busca Pods con `app: web`. Una etiqueta mal escrita deja un Service sin destinos y ningún mensaje de error.',
'Un Secret se guarda codificado en Base64, que no es cifrado. Limita quién puede leerlo y activa el cifrado en reposo.']},
{t:'Un Deployment que se puede leer',p:[
{codigo:String.raw`apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  replicas: 3
  selector: { matchLabels: { app: web } }
  template:
    metadata: { labels: { app: web } }
    spec:
      containers:
        - name: web
          image: registro.example/club-web:1.8.2
          ports: [{ containerPort: 8000 }]
          resources:
            requests: { cpu: 250m, memory: 256Mi }
            limits: { memory: 512Mi }
          readinessProbe:
            httpGet: { path: /listo, port: 8000 }
          livenessProbe:
            httpGet: { path: /vivo, port: 8000 }`},
'`250m` son 250 milésimas de procesador, un cuarto. `256Mi` son 256 mebibytes.']},
{t:'Reservar, limitar y comprobar',p:[
'La **petición** (`requests`) es lo que se reserva. El planificador busca una máquina con ese hueco, aunque el programa use menos. El **límite** es el máximo. Al pasarse de procesador, el contenedor va más despacio. Al pasarse de memoria, se termina el proceso.',
{lista:['**Preparado** (`readiness`). Si falla, el Pod deja de recibir tráfico, pero sigue vivo.','**Vivo** (`liveness`). Si falla, se reinicia el contenedor.','**Arranque** (`startup`). Da tiempo a los programas lentos antes de empezar con las otras.']},
'Confundir las dos primeras es una avería clásica. Si «vivo» comprueba la base de datos y esta se para un minuto, Kubernetes reinicia todas las copias en bucle y añade un problema al que ya había.']},
{t:'Actualizar y crecer',p:[
'Al cambiar la versión de la imagen, el Deployment crea Pods nuevos y retira antiguos por partes. Espera a que cada nuevo esté **preparado**. Si no llega a estarlo, la actualización se detiene y los antiguos siguen atendiendo. Con `kubectl rollout undo` vuelves a la anterior.',
'El **escalado automático** ajusta las copias a una medida. Con un objetivo del 60 % de procesador, si 4 copias están al 90 %, hacen falta 4 × 90 / 60 = 6. Ese porcentaje se calcula sobre lo reservado, así que sin `requests` no funciona.',
'¿Lo necesitas? Para dos servicios y poco tráfico, un servicio gestionado de contenedores o una máquina con Compose da mucho menos trabajo. Kubernetes compensa cuando hay muchos servicios y alguien que lo cuide.']}
],
formal:[
{n:'Reconciliación',f:'acción = diferencia(deseado, real)',d:'Se repite siempre. Funciona aunque se pierda un aviso, porque compara estados y no sucesos.'},
{n:'Cabe en la máquina',f:'Σ requests + nuevo ≤ capacidad asignable',d:'Para cada recurso. Cuenta lo reservado, no lo usado.'},
{n:'Escalado horizontal',f:'réplicas = ⌈actuales · medida / objetivo⌉',d:'Por defecto no actúa si el cociente está a menos de 0,1 de 1. Se revisa cada 15 segundos.'},
{n:'Actualización gradual',f:'preparados ≥ n − maxUnavailable;  total ≤ n + maxSurge',d:'Los dos valen 25 % por defecto. El primero se redondea hacia abajo y el segundo, hacia arriba.'},
{n:'Entrada en el Service',f:'recibe tráfico ⟺ etiquetas coinciden ∧ preparado',d:'Las dos condiciones son necesarias.'}],
ejemplo:{t:'Una actualización con 4 copias',p:[
'El Deployment tiene 4 copias de la versión 1. Con los valores por defecto, puede faltar 1 y sobrar 1: siempre hay al menos 3 preparadas y nunca más de 5 en total. Esta es una secuencia posible.'],
traza:{cab:['Momento','v1 preparadas','v2 arrancando','v2 preparadas','Atienden'],filas:[['Inicio','4','0','0','4'],['Se crea 1 y se retira 1','3','1','0','3'],['Se crea otra','3','2','0','3'],['Las 2 nuevas están listas','3','0','2','5'],['Se retiran 2 y se crean 2','1','2','2','3'],['Quedan listas','1','0','4','5'],['Se retira la última','0','0','4','4']]},
fin:['En ningún momento atienden menos de 3. Si la versión 2 no llegara a estar preparada, se quedaría en la tercera fila: 3 copias antiguas atendiendo y una alarma, sin caída.','Durante un rato conviven las dos versiones. Tienen que entender la misma base de datos y los mismos mensajes, como viste en [[18.01]].']},
codigo:[{t:'Un controlador en miniatura',p:['El bucle compara el número de Pods con el deseado. Entre vueltas ocurren averías y cambios.'],
src:String.raw`deseado = 3
pods = []
siguiente = 1

def reconciliar():
    global siguiente
    hechos = []
    while len(pods) < deseado:
        pods.append(f"web-{siguiente}")
        hechos.append("crear " + pods[-1])
        siguiente += 1
    while len(pods) > deseado:
        hechos.append("eliminar " + pods.pop())
    return hechos or ["nada que hacer"]

def mostrar(suceso):
    print(f"{suceso:<24}", ", ".join(reconciliar()))
    print(" " * 24, pods)

mostrar("se pide 3")
mostrar("sin cambios")
pods.remove("web-2")
mostrar("web-2 se estropea")
deseado = 5
mostrar("ahora se piden 5")
deseado = 2
mostrar("ahora se piden 2")`,
observa:['El controlador no sabe qué ha pasado. Solo ve la diferencia. Por eso una avería y un cambio de opinión se tratan igual.']},
{t:'¿Dónde cabe cada Pod?',p:['Un planificador sencillo: descarta las máquinas sin hueco y elige la que quede más libre.'],
src:String.raw`libre = {"nodo-a": [2000, 4096], "nodo-b": [1000, 8192], "nodo-c": [500, 1024]}
pods = [("web-1", 500, 1024), ("web-2", 500, 1024), ("informes", 900, 6000), ("ia", 1500, 2048)]

for nombre, cpu, mem in pods:
    caben = [n for n, (c, m) in libre.items() if c >= cpu and m >= mem]
    if not caben:
        print(f"{nombre:<9} pendiente: no cabe en ninguna máquina")
        continue
    mejor = max(caben, key=lambda n: libre[n][0] - cpu)
    libre[mejor][0] -= cpu
    libre[mejor][1] -= mem
    print(f"{nombre:<9} a {mejor}, quedan {libre[mejor][0]}m y {libre[mejor][1]} Mi")
print("procesador libre en total:", sum(c for c, _ in libre.values()), "m")`,
observa:['El último Pod queda pendiente aunque entre todas las máquinas sobre procesador. Tiene que caber entero en una.']}],
ejercicios:[
{p:'Hay 5 copias con una ocupación media del 84 % y el objetivo es el 60 %. ¿Cuántas pide el escalado automático?',r:7,u:'copias',pista:'Multiplica, divide y redondea hacia arriba.',sol:'5 × 84 / 60 = 7.',py:'import math\nprint(math.ceil(5*84/60))'},
{p:'Una máquina tiene 3.800 milésimas de procesador y 15.000 MiB asignables. Cada Pod reserva 500m y 2.048 MiB. ¿Cuántos caben?',r:7,u:'Pods',pista:'Calcula por cada recurso y quédate con el menor.',sol:'Por procesador, 7 (3.500). Por memoria, 7 (14.336). Caben 7.',py:'print(min(3800//500,15000//2048))'},
{p:'Un Deployment de 10 copias se actualiza con los valores por defecto del 25 %. ¿Cuál es el mínimo de Pods preparados durante el proceso?',r:8,u:'Pods',pista:'El 25 % de 10 son 2,5 y `maxUnavailable` se redondea hacia abajo.',sol:'Pueden faltar 2, así que hay al menos 8. Y como máximo existen 13.',py:'print(10-int(10*0.25))'}],
reto:{t:'Escalado con tolerancia y límites',p:['Completa `escalar(actuales, medida, objetivo, minimo, maximo)`. Calcula las copias con la fórmula de la ficha. Si la diferencia entre `medida / objetivo` y 1 es menor o igual que 0,1, no cambies nada.','El resultado final nunca debe salir de entre `minimo` y `maximo`, tampoco cuando no hay cambio.'],
plantilla:String.raw`import math

def escalar(actuales, medida, objetivo, minimo, maximo):
    return actuales`,
solucion:String.raw`import math

def escalar(actuales, medida, objetivo, minimo, maximo):
    razon = medida / objetivo
    if abs(razon - 1) <= 0.1:
        n = actuales
    else:
        n = math.ceil(actuales * medida / objetivo)
    return max(minimo, min(maximo, n))`,
casos:[['escalar(4, 90, 60, 2, 10)','6'],['escalar(4, 63, 60, 2, 10)','4'],['escalar(4, 10, 60, 2, 10)','2'],['escalar(8, 100, 50, 2, 10)','10'],['escalar(1, 60, 60, 2, 10)','2'],['escalar(3, 70, 60, 1, 10)','4']],
comentario:'La tolerancia evita que el número de copias suba y baje por variaciones pequeñas. El real espera además un tiempo antes de reducir, para no eliminar copias en mitad de un valle breve.'},
practica:['Para saber por qué algo no arranca, sigue este orden: `kubectl get pods`, `kubectl describe pod X`, donde los sucesos del final suelen dar la respuesta, y `kubectl logs X --previous` si se reinicia.','Guarda los archivos en Git y aplica los cambios desde ahí. Si alguien edita a mano en producción, el siguiente despliegue borrará su arreglo sin avisar.','Reparte las copias entre máquinas y zonas. Tres copias en el mismo nodo caen juntas.'],
errores:[
['Usar Pods sueltos','Nadie los vuelve a crear si cae su máquina. Usa un Deployment.'],
['Comprobar dependencias externas en `liveness`','Provoca reinicios en cadena que no arreglan nada. Esa comprobación solo debe detectar que el proceso está bloqueado.'],
['No poner `requests`','El planificador amontona Pods sin saber cuánto necesitan y el escalado por procesador no funciona.'],
['Desplegar con la etiqueta `latest`','No sabes qué versión corre ni puedes volver a la anterior.']],
test:[
['Borras a mano un Pod de un Deployment de 3. ¿Qué pasa?',['Quedan 2 en marcha','Se crea otro en su lugar','El Deployment pasa a pedir 2'],1,'El estado deseado sigue siendo 3.'],
['Falla la comprobación `readiness`. ¿Qué hace Kubernetes?',['Reinicia el contenedor','Deja de enviarle tráfico','Mueve el Pod a otra máquina'],1,'El reinicio corresponde a `liveness`.'],
['Un contenedor supera su límite de memoria. ¿Qué ocurre?',['Se frena el proceso','Se termina el proceso','Se amplía el límite'],1,'La memoria no se puede dar a plazos. Con el procesador sí se frena.'],
['Un Service no llega a ningún Pod y todos funcionan. ¿Qué miras primero?',['Las etiquetas del selector y si están preparados','El límite de memoria de cada contenedor','El número de copias del Deployment'],0,'Son las dos condiciones para entrar en el reparto.'],
['Tienes una web pequeña y una base de datos. ¿Qué es razonable?',['Un clúster propio con tres nodos de control','Un servicio gestionado o una máquina con Compose','Un clúster para la web y otro para la base'],1,'La complejidad de Kubernetes necesita un problema que la justifique.']],
fuentes:[['Kubernetes · Pods (inglés)','https://kubernetes.io/docs/concepts/workloads/pods/'],['Kubernetes · Horizontal Pod Autoscaling (inglés)','https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/'],['Kubernetes · Resource Management for Pods and Containers (inglés)','https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/']]
})
ampliar('18.09',{
minutos:65,
clave:'La nube alquila ordenadores, discos y servicios por minutos. Quita el trabajo de comprar máquinas y deja el de diseñar: en qué zonas estar, quién puede tocar qué y cuánto costará. Describirlo todo en archivos permite revisarlo y repetirlo.',
objetivos:['Relacionar los servicios básicos de AWS y Azure.','Diseñar una red con partes públicas y privadas repartida en zonas.','Escribir permisos mínimos y entender cómo se evalúan.','Estimar una factura y leer un plan de Terraform.'],
requiere:['13.04','18.06','18.08'],
abre:['18.10','21.04'],
desarrollo:[
{t:'Alquilar en lugar de comprar',p:[
'Un club necesita un servidor grande dos semanas al año. Comprarlo es pagarlo 52 semanas. Alquilarlo es pagar dos. Si lo necesitara a plena carga todo el año, la cuenta podría salir al revés.',
{tabla:{cab:['Modelo','Tú te ocupas de','Ejemplo'],filas:[['**Infraestructura** (IaaS)','Sistema operativo, parches y programa','EC2, Azure Virtual Machines'],['**Plataforma** (PaaS)','Programa y datos','App Service, RDS'],['**Funciones**','El código de cada suceso','Lambda, Azure Functions'],['**Programa** (SaaS)','Tus datos y quién entra','Correo o CRM en la web']]}},
'La seguridad se reparte. El proveedor responde de los edificios, las máquinas y los servicios que gestiona. Tú respondes de los datos, los permisos y la configuración, siempre. Un almacén de archivos abierto a todo el mundo es responsabilidad tuya.']},
{t:'Los mismos ladrillos con dos nombres',p:[
{tabla:{cab:['Necesidad','AWS','Azure'],filas:[['Máquinas virtuales','EC2','Virtual Machines'],['Almacén de objetos','S3','Blob Storage'],['Base relacional gestionada','RDS','Azure SQL, Database for PostgreSQL'],['Red privada','VPC','Virtual Network'],['Identidad y permisos','IAM','Microsoft Entra ID y RBAC'],['Kubernetes gestionado','EKS','AKS'],['Colas','SQS','Queue Storage, Service Bus'],['Registros y medidas','CloudWatch','Azure Monitor']]}},
'Aprende las ideas con uno y el otro te resultará conocido. Los detalles cambian, sobre todo en permisos y redes.']},
{t:'Regiones, zonas y red',p:[
'Una **región** es una zona geográfica, como Irlanda o España. Contiene varias **zonas de disponibilidad**: centros separados, con electricidad y red independientes, y lo bastante cerca para replicar datos con poca espera.',
'Repartir entre dos o tres zonas protege de la avería de un edificio y es lo habitual. Repartir entre regiones protege de algo mucho mayor, pero cuesta más y obliga a resolver la consistencia de [[18.03]]. La región se elige por cercanía, por precio y por las leyes sobre los datos.',
{figura:faNiveles({niveles:[['Internet'],['Balanceador'],['Web, zona A','Web, zona B']],notas:['','subred pública','subred privada'],titulo:'Red con un balanceador público y dos copias privadas de la web, una en cada zona'}),pie:'Solo el balanceador tiene dirección pública. La base de datos va en otra subred privada que solo acepta conexiones de la web.'},
'Los **grupos de seguridad** son cortafuegos por recurso. La base acepta el puerto 5432 solo desde el grupo de la web. Así, aunque alguien averigüe su dirección, no puede llegar.']},
{t:'Quién puede hacer qué',p:[
'Un permiso dice **quién** puede hacer **qué** sobre **qué recurso**. En AWS, todo está denegado hasta que algo lo permite, y una denegación explícita gana a cualquier permiso.',
{codigo:String.raw`{
  "Effect": "Allow",
  "Action": ["s3:GetObject"],
  "Resource": "arn:aws:s3:::club-dorsales/*"
}`},
'Este permiso deja leer archivos de un almacén, y nada más. Compáralo con `"Action": "*"` sobre `"Resource": "*"`: si se filtra esa clave, se filtra toda la cuenta.',
'Los programas no deben llevar claves permanentes. Se les asigna un **rol** (en Azure, una identidad administrada) y la plataforma les da credenciales que caducan solas. Las personas entran con segundo factor. La cuenta raíz se guarda y no se usa a diario.']},
{t:'La infraestructura también es código',p:[
'Montar todo con clics no deja rastro y no se puede repetir. **Terraform** y herramientas parecidas parten de un archivo que describe el resultado:',
{codigo:String.raw`resource "aws_s3_bucket" "dorsales" {
  bucket = "club-dorsales-2027"
  tags   = { proyecto = "club", entorno = "produccion" }
}`},
'`terraform plan` compara el archivo con lo que hay y enseña qué crearía, cambiaría o destruiría. `apply` lo hace. Lee siempre el plan: cambiar ciertos atributos obliga a **destruir y volver a crear**, y en una base de datos eso significa perderla.',
'La herramienta guarda un **estado** con lo que ha creado. Ponlo en un lugar compartido, con bloqueo y acceso restringido, porque puede contener secretos.']}
],
formal:[
{n:'Coste mensual',f:'C = horas · precio + GB·mes · precio + GB de salida · precio',d:'La salida de datos hacia internet se cobra y se suele olvidar. Un mes son unas 730 horas.'},
{n:'Reserva o por horas',f:'compensa reservar si uso > precio reservado / precio por hora',d:'Si reservar cuesta el 60 % del precio normal, compensa a partir del 60 % del tiempo.'},
{n:'Evaluar un permiso',f:'permitido ⟺ ∃ permiso ∧ ∄ denegación',d:'Versión simplificada. Los límites de organización añaden más condiciones.'},
{n:'Direcciones de una subred',f:'/p → 2^{32 − p}',d:'Una /24 tiene 256. AWS reserva 5 en cada subred, así que quedan 251.'},
{n:'Plan',f:'plan = diferencia(código, estado, realidad)',d:'La misma idea que la reconciliación de Kubernetes, pero solo cuando la ejecutas.'}],
ejemplo:{t:'La factura del club',p:[
'Se comparan dos diseños para un mes de 730 horas. Los precios son **inventados** para el ejercicio. Consulta la calculadora de cada proveedor antes de decidir.'],
traza:{cab:['Concepto','Cálculo','Diseño A','Diseño B'],filas:[['Máquinas','A: 4 fijas. B: 2 fijas y 4 más durante 60 h. A 0,10 € la hora','292 €','170 €'],['Base gestionada','730 h × 0,20 €','146 €','146 €'],['Archivos','500 GB × 0,02 €','10 €','10 €'],['Salida de datos','A: 2.000 GB. B: 400 GB con una red de distribución. A 0,09 €','180 €','36 €'],['Red de distribución','1.600 GB × 0,03 €','0 €','48 €'],['Total','','628 €','410 €']]},
fin:['Las máquinas del diseño B: 2 × 730 × 0,10 = 146, más 4 × 60 × 0,10 = 24. Aguanta un pico mayor, con 6 máquinas en lugar de 4, y cuesta menos.','La salida de datos era el segundo gasto del diseño A y no aparece en ningún esquema de la arquitectura. Conviene empezar cualquier revisión de costes por lo que se mueve, y no solo por lo que está encendido.']},
codigo:[{t:'Evaluar permisos',p:['Una versión reducida de la regla de AWS: todo denegado por defecto y la denegación explícita gana.'],
src:String.raw`def coincide(patron, valor):
    if patron.endswith("*"):
        return valor.startswith(patron[:-1])
    return patron == valor

def permitido(politicas, accion, recurso):
    decision = False
    for efecto, acciones, recursos in politicas:
        if (any(coincide(a, accion) for a in acciones)
                and any(coincide(r, recurso) for r in recursos)):
            if efecto == "Deny":
                return False
            decision = True
    return decision

web = [
    ("Allow", ["s3:GetObject", "s3:PutObject"], ["club-dorsales/*"]),
    ("Deny", ["s3:*"], ["club-dorsales/privado/*"]),
]
for accion, recurso in [
    ("s3:GetObject", "club-dorsales/870.pdf"),
    ("s3:DeleteObject", "club-dorsales/870.pdf"),
    ("s3:GetObject", "club-dorsales/privado/pagos.csv"),
    ("s3:GetObject", "otro-almacen/x"),
]:
    print("sí" if permitido(web, accion, recurso) else "no", accion, recurso)`,
observa:['Hay dos motivos distintos para un «no». El segundo caso no tiene permiso. El tercero lo tiene, pero una denegación lo anula.']}],
ejercicios:[
{p:'Una máquina cuesta 0,12 € por hora. ¿Cuánto ahorras al mes si solo funciona 12 horas al día durante 22 días, en lugar de 730 horas?',r:55.92,tol:.01,u:'€',pista:'Calcula primero las horas que se apagan.',sol:'12 × 22 = 264 horas. 730 − 264 = 466 horas × 0,12 = 55,92 €. Los entornos de pruebas son el ahorro más fácil.',py:'print(round((730-12*22)*0.12,2))'},
{p:'¿Cuántas direcciones puedes usar en una subred /26 de AWS, que reserva 5?',r:59,u:'direcciones',pista:'Calcula 2^{32 − 26}.',sol:'64 − 5 = 59.',py:'print(2**(32-26)-5)'},
{p:'Reservar una máquina un año cuesta 600 €. Por horas, son 0,10 €. ¿A partir de cuántas horas al año compensa reservar?',r:6000,u:'horas',pista:'Iguala los dos costes.',sol:'600 / 0,10 = 6.000 horas, el 68 % de las 8.760 del año.',py:'print(round(600/0.10))'}],
reto:{t:'Calcular un plan',p:['Completa `plan(codigo, real, forzados)`. Los dos primeros son diccionarios de recurso a atributos. Devuelve un diccionario con la acción de cada recurso que cambia: `"crear"`, `"destruir"`, `"cambiar"` o `"recrear"`.','Es `"recrear"` si alguno de los atributos distintos está en `forzados`. Un atributo que falta en un lado cuenta como distinto. Los recursos iguales no aparecen.'],
plantilla:String.raw`def plan(codigo, real, forzados):
    acciones = {}
    return acciones`,
solucion:String.raw`def plan(codigo, real, forzados):
    acciones = {}
    for r in codigo:
        if r not in real:
            acciones[r] = "crear"
            continue
        a, b = codigo[r], real[r]
        distintos = [k for k in set(a) | set(b) if k not in a or k not in b or a[k] != b[k]]
        if any(k in forzados for k in distintos):
            acciones[r] = "recrear"
        elif distintos:
            acciones[r] = "cambiar"
    for r in real:
        if r not in codigo:
            acciones[r] = "destruir"
    return acciones`,
casos:[['plan({"bd": {"gb": 20}}, {}, [])','{"bd": "crear"}'],['plan({}, {"bd": {"gb": 20}}, [])','{"bd": "destruir"}'],['plan({"bd": {"gb": 50}}, {"bd": {"gb": 20}}, ["zona"])','{"bd": "cambiar"}'],['plan({"bd": {"gb": 50, "zona": "b"}}, {"bd": {"gb": 20, "zona": "a"}}, ["zona"])','{"bd": "recrear"}'],['plan({"bd": {"gb": 20}}, {"bd": {"gb": 20}}, ["gb"])','{}'],['plan({"bd": {"gb": 20, "tag": 1}}, {"bd": {"gb": 20}}, [])','{"bd": "cambiar"}']],
comentario:'Las dos acciones peligrosas son «destruir» y «recrear». En un equipo conviene que el sistema de integración se detenga y pida revisión cuando aparezcan sobre recursos con datos.'},
practica:['Antes de crear nada, pon un presupuesto con avisos. Un aviso no detiene el gasto: te llega un mensaje y sigues pagando. Apaga y borra lo que no uses.','Etiqueta cada recurso con proyecto, entorno y responsable. Sin etiquetas, a los seis meses nadie se atreve a borrar nada.','Las copias de seguridad automáticas de la base no sirven si nunca has probado a restaurarlas. Hazlo una vez y anota cuánto tarda.'],
errores:[
['Guardar claves de acceso en el repositorio','Hay programas que las buscan en cuanto se publican. Usa roles. Si ocurre, revócala enseguida: borrar el archivo no basta.'],
['Dar permisos de administrador «para probar»','Suele quedarse así. Empieza con lo mínimo y añade lo que falle.'],
['Dejar la base con dirección pública','Ponla en una subred privada y limita su grupo de seguridad.'],
['Aplicar sin leer el plan','Un cambio que parece menor puede recrear un recurso y borrar sus datos.']],
test:[
['Un almacén de archivos queda abierto por error y se filtran datos. ¿De quién era esa configuración?',['Del proveedor de la nube','Tuya, como cliente','De los dos a partes iguales'],1,'Los permisos y los datos son siempre responsabilidad del cliente.'],
['¿De qué protege repartir en dos zonas de una región?',['De la avería de un centro de datos','De un borrado accidental de una tabla de la base','De un error en la última versión del programa'],0,'Un borrado o un error se replican igual en las dos.'],
['Hay un permiso que concede y otro que deniega la misma acción. ¿Quién gana en AWS?',['El permiso que concede','La denegación','El que se añadió el último'],1,'La denegación explícita siempre tiene prioridad.'],
['El plan dice que la base de datos se va a recrear. ¿Qué haces?',['Aplicar, porque conserva los datos','Parar, porque se destruirá la actual','Borrar el estado y volver a planificar'],1,'Recrear es destruir y crear vacía. Busca otra forma o migra los datos.'],
['¿Cómo debe acceder a S3 un programa que corre en EC2?',['Con un rol asignado a la máquina','Con una clave guardada en la imagen','Con la clave de la cuenta raíz'],0,'Recibe credenciales temporales que se renuevan solas.']],
fuentes:[['AWS · Regions and Availability Zones (inglés)','https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html'],['Microsoft · Regiones y zonas de AWS y Azure (inglés)','https://learn.microsoft.com/en-us/azure/architecture/aws-professional/regions-zones'],['HashiCorp · What is Infrastructure as Code with Terraform? (inglés)','https://developer.hashicorp.com/terraform/tutorials/aws-get-started/infrastructure-as-code'],['Computación en la nube · Wikipedia','https://es.wikipedia.org/wiki/Computaci%C3%B3n_en_la_nube']]
})
ampliar('18.10',{
minutos:70,
clave:'La integración continua comprueba cada cambio y lo lleva a producción por un camino siempre igual. La observabilidad dice qué pasa cuando ya está allí. Juntas permiten publicar a menudo sin miedo, porque un error se detecta pronto y se deshace rápido.',
objetivos:['Diseñar un proceso de publicación que construya una sola vez.','Elegir entre actualización gradual, azul y verde o canario.','Usar registros, medidas y trazas para preguntas distintas.','Fijar un objetivo de servicio y calcular su presupuesto de errores.'],
requiere:['17.03','17.07','18.07'],
abre:['20.09','24.05'],
desarrollo:[
{t:'Dos preguntas',p:[
'Son las cinco de la tarde y has terminado un cambio. ¿Puedo publicarlo? Y diez minutos después: ¿va bien? La primera pregunta la responde la **integración continua**. La segunda, la **observabilidad**. Quien no puede responder a la segunda acaba teniendo miedo a la primera, publica una vez al mes y cada vez es un drama.']},
{t:'Un camino siempre igual',p:[
{pasos:[['Integrar','Todo el mundo une su trabajo a la rama principal con frecuencia, a diario si puede.'],['Comprobar','Análisis, tipos y pruebas rápidas en cada cambio. Si falla, arreglarlo es lo primero.'],['Construir una vez','Se crea la imagen y se guarda con el identificador del cambio.'],['Probar esa imagen','En un entorno parecido al real.'],['Publicar la misma','No se vuelve a construir. Solo cambia la configuración.']]},
{codigo:String.raw`on: [push]
permissions: { contents: read }
jobs:
  comprobar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -r requirements.txt
      - run: ruff check . && pytest -q
  imagen:
    needs: comprobar
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t club-web:$GITHUB_SHA .`},
'**Entrega continua** significa que cualquier versión aprobada se puede publicar con un botón. **Despliegue continuo**, que se publica sola.',
'Ese proceso tiene permiso para cambiar producción, así que protégelo como a la propia producción: permisos mínimos, credenciales temporales y acciones de terceros con versión fija.']},
{t:'Publicar sin que se note',p:[
{tabla:{cab:['Forma','Cómo','Volver atrás','Coste'],filas:[['**Gradual**','Se cambian las copias por partes','Minutos','Casi ninguno'],['**Azul y verde**','Dos entornos completos y se cambia el tráfico de golpe','Segundos','El doble durante el cambio'],['**Canario**','Un 1 % del tráfico, después 10 %, 50 % y 100 %','Segundos, y afecta a pocos','Necesita buenas medidas']]}},
'Un **interruptor de función** separa publicar de activar. El código llega apagado y se enciende para unas pocas personas. Retíralo cuando ya no haga falta, porque cada uno duplica los caminos posibles.',
'Los cambios de base de datos son lo más difícil de deshacer. Por eso van en pasos compatibles: primero añades la columna nueva, después cambias el programa y retiras la antigua cuando nadie la use.']},
{t:'Tres señales para tres preguntas',p:[
{lista:['**Medidas.** Números en el tiempo. ¿Va mal algo? Son baratas y sirven para alertas.','**Trazas.** El recorrido de una petición por los servicios, con el tiempo de cada tramo. ¿Dónde va mal?','**Registros.** Sucesos con detalle. ¿Por qué? Escríbelos con campos, no como frases sueltas.']},
'El identificador de la traza une las tres. De la gráfica saltas a una petición lenta y de ella, a sus registros.',
'Para cualquier servicio, empieza con cuatro medidas: **latencia**, **tráfico**, **errores** y **saturación**. Cuidado con las etiquetas de las medidas: una por persona usuaria crea miles de series y dispara el coste. Ese dato va en los registros, sin información personal que no haga falta.']},
{t:'Cuánto fallo es aceptable',p:[
'Un **indicador** (SLI) mide lo que nota la persona: la proporción de peticiones correctas y rápidas. Un **objetivo** (SLO) es la meta: 99,9 % en 30 días. Un acuerdo (SLA) es un contrato con consecuencias y suele ser menos exigente que el objetivo interno.',
'Lo que falta hasta el 100 % es el **presupuesto de errores**. Con un 99,9 % puedes fallar en 1 de cada 1.000 peticiones. Si queda presupuesto, publica y arriesga. Si se ha gastado, toca dedicar el tiempo a la estabilidad. Convierte una discusión de opiniones en un número.',
'Las alertas deben avisar de algo que la gente nota y que exige actuar ahora. «Procesador al 85 %» a las tres de la mañana no es una alerta. «Estamos gastando el presupuesto de un mes en dos días», sí.',
'Después de una avería se escribe un análisis **sin culpables**: qué pasó, por qué parecía razonable, qué se cambia. Si se busca a quién castigar, la próxima vez nadie contará lo que vio.']}
],
formal:[
{n:'Indicador',f:'SLI = peticiones buenas / peticiones válidas',d:'Define «buena» con precisión, por ejemplo sin error 5xx y en menos de 300 ms.'},
{n:'Presupuesto de errores',f:'E = (1 − SLO) · total',d:'En 30 días, un 99,9 % de disponibilidad deja 43,2 minutos. Un 99,99 %, 4,32.'},
{n:'Ritmo de gasto',f:'ritmo = proporción de errores / (1 − SLO)',d:'Con ritmo 1 se agota justo al final del periodo. Con ritmo 10, en la décima parte.'},
{n:'Lo que ve un canario',f:'P(detectar) = 1 − (1 − p)^{n}',d:'p es la proporción de fallos nuevos y n, las peticiones recibidas. Con poco tráfico hay que esperar más.'},
{n:'Fallos de una publicación',f:'daño = tráfico afectado · tiempo hasta detectar y deshacer',d:'El canario reduce el primer factor. La observabilidad, el segundo.'}],
ejemplo:{t:'Un canario que se detiene',p:[
'Se publica la versión 1.8. La actual tiene un 0,1 % de errores. La regla es parar si el canario supera el 1 % con al menos 500 peticiones. Llegan 10.000 peticiones por minuto.'],
traza:{cab:['Minuto','Canario','Peticiones al canario','Errores','Decisión'],filas:[['1','1 %','100','2','Faltan datos: seguir esperando'],['5','1 %','500','4 (0,8 %)','Por debajo del 1 %: subir al 10 %'],['6','10 %','1.000','31 (3,1 %)','Parar'],['7','0 %','0','','Todo el tráfico a la 1.7']]},
fin:['Han fallado 35 peticiones en el canario. Publicada de golpe, con un 3 % de errores, en el mismo minuto 6 habrían sido unas 300 y habría seguido hasta que alguien mirara.','En el minuto 5 la decisión parecía correcta. Un 0,8 % ya era ocho veces peor que la versión actual, así que una regla mejor compara con ella y no solo con un número fijo.','La traza de una petición fallida mostró un tramo nuevo hacia el servicio de tallas, sin límite de tiempo. El arreglo salió ese mismo día, con una prueba que lo reproduce.']},
codigo:[{t:'Gasto del presupuesto',p:['Se compara la proporción de errores de cada hora con la que permite el objetivo.'],
src:String.raw`slo = 0.999
dias = 30
horas = [("10:00", 50000, 20), ("11:00", 60000, 48), ("12:00", 58000, 870), ("13:00", 55000, 60)]
total_mes = 40000000
presupuesto = (1 - slo) * total_mes
print(f"errores permitidos al mes: {presupuesto:.0f}")

gastado = 0
for hora, peticiones, errores in horas:
    gastado += errores
    ritmo = (errores / peticiones) / (1 - slo)
    aviso = "  <-- avisar ahora" if ritmo > 10 else ""
    print(f"{hora}  errores {errores / peticiones:.2%}  ritmo {ritmo:>4.1f}{aviso}")
print(f"gastado hoy: {gastado / presupuesto:.1%} del mes")`,
observa:['A las 12:00 el ritmo es 15. De seguir así, el presupuesto de 30 días duraría 2.','La cifra de las 13:00 también está por encima de 1, pero no justifica despertar a nadie. Basta con una tarea para el día siguiente.']},
{t:'Leer una traza',p:['Cada tramo tiene inicio, duración y padre. El tiempo propio es el que no explican sus hijos, que aquí no se solapan.'],
src:String.raw`tramos = [("web", None, 0, 480), ("carreras", "web", 10, 60), ("tallas", "web", 75, 380),
          ("consulta SQL", "tallas", 80, 25)]

propio = {}
for nombre, padre, inicio, dura in tramos:
    hijos = sum(d for _, p, _, d in tramos if p == nombre)
    propio[nombre] = dura - hijos
    print(f"{nombre:<13}{' ' * (inicio // 12)}{'=' * max(1, dura // 12)} {dura} ms")

print()
for nombre, ms in sorted(propio.items(), key=lambda x: -x[1]):
    print(f"{nombre:<13} {ms:>4} ms propios")`,
observa:['La base de datos tarda 25 ms. El problema está dentro de «tallas», en 355 ms que nadie explica. El siguiente paso es añadir un tramo ahí.']}],
ejercicios:[
{p:'¿Cuántos minutos de caída permite un objetivo del 99,5 % en un periodo de 30 días?',r:216,u:'min',pista:'30 días son 43.200 minutos.',sol:'43.200 × 0,005 = 216 minutos, algo más de tres horas y media.',py:'print(round(30*24*60*0.005))'},
{p:'El objetivo es el 99,9 % y ahora falla el 0,5 % de las peticiones. ¿Cuántas veces más rápido de lo previsto se gasta el presupuesto?',r:5,u:'veces',pista:'Divide entre la proporción permitida.',sol:'0,5 / 0,1 = 5. Un presupuesto de 30 días duraría 6.',py:'print(round(0.005/0.001))'},
{p:'Una versión nueva falla en el 2 % de las peticiones. El canario recibe 100. ¿Qué probabilidad hay de ver al menos un fallo, en porcentaje?',r:86.7,tol:.1,u:'%',pista:'Calcula la probabilidad de no ver ninguno.',sol:'1 − 0,98^{100} = 0,867. Queda un 13 % de posibilidades de no notar nada con tan pocas peticiones.',py:'print(round((1-0.98**100)*100,1))'}],
reto:{t:'Decidir sobre el canario',p:['Completa `decidir(base, canario, minimo, factor)`. `base` y `canario` son tuplas `(peticiones, errores)`.','Devuelve `"esperar"` si el canario tiene menos de `minimo` peticiones. Devuelve `"parar"` si su proporción de errores supera a la de la base multiplicada por `factor` y también supera el 0,5 %. En otro caso, `"avanzar"`.'],
plantilla:String.raw`def decidir(base, canario, minimo, factor):
    return "avanzar"`,
solucion:String.raw`def decidir(base, canario, minimo, factor):
    if canario[0] < minimo:
        return "esperar"
    antes = base[1] / base[0] if base[0] else 0
    ahora = canario[1] / canario[0]
    if ahora > antes * factor and ahora > 0.005:
        return "parar"
    return "avanzar"`,
casos:[['decidir((100000, 100), (100, 50), 500, 2)','"esperar"'],['decidir((100000, 100), (500, 4), 500, 2)','"parar"'],['decidir((100000, 100), (1000, 4), 500, 2)','"avanzar"'],['decidir((100000, 5000), (1000, 60), 500, 2)','"avanzar"'],['decidir((100000, 0), (1000, 1), 500, 2)','"avanzar"'],['decidir((1000, 10), (1000, 21), 500, 2)','"parar"']],
comentario:'El mínimo del 0,5 % evita parar por un único error cuando la base no tiene ninguno. El primer caso es discutible: con 50 fallos en 100 peticiones no hace falta esperar más. Una regla real añadiría una parada inmediata para fallos tan claros.'},
practica:['Que las comprobaciones de cada cambio tarden menos de diez minutos. Si tardan una hora, la gente junta cambios y los errores son más difíciles de localizar.','Ensaya la vuelta atrás un día tranquilo. Si solo se usa en las averías, fallará en una avería.','Cada alerta debe llevar un enlace con los primeros pasos. Si una salta y nadie hace nada, bórrala o cámbiala: las alertas ignoradas esconden a las importantes.'],
errores:[
['Construir otra vez para producción','Lo publicado no es lo que se probó. Construye una vez y mueve esa imagen.'],
['Alertar de causas en vez de síntomas','Un procesador ocupado puede ser normal. Alerta de lo que nota la gente.'],
['Usar medias de latencia','Esconden a quien peor lo pasa. Usa percentiles 95 y 99.'],
['Perseguir el 100 %','Cada nueve cuesta mucho más que el anterior y a partir de cierto punto nadie lo nota, porque falla antes su conexión.']],
test:[
['¿Por qué se construye la imagen una sola vez?',['Para publicar exactamente lo que se probó','Para que incluya la configuración de cada sitio','Para que arranque más rápido'],0,'Una segunda construcción podría traer otra versión de una dependencia.'],
['Sabes que la página va lenta y quieres saber qué servicio la frena. ¿Qué miras?',['Una traza distribuida','El total de peticiones','El registro de errores'],0,'Muestra el tiempo de cada tramo de la petición.'],
['Se ha gastado todo el presupuesto de errores. ¿Qué se hace?',['Subir el objetivo y seguir publicando igual','Frenar los cambios arriesgados y mejorar la estabilidad','Bajar el objetivo hasta que se cumpla'],1,'El presupuesto existe para tomar esa decisión sin discutir.'],
['¿Qué forma de publicar expone el error a menos personas?',['Canario, por porcentajes','Sustituirlo todo a la vez','Azul y verde'],0,'Empieza con una parte pequeña del tráfico. Azul y verde lo cambia todo de golpe, aunque se deshace rápido.'],
['¿Qué alerta merece despertar a alguien?',['Una copia tiene el procesador al 80 %','El 5 % de los pagos está fallando','Ha terminado un despliegue sin errores'],1,'La gente lo nota y hay que actuar ya.']],
fuentes:[['Martin Fowler · Continuous Integration (inglés)','https://martinfowler.com/articles/continuousIntegration.html'],['Google SRE · Service Level Objectives (inglés)','https://sre.google/sre-book/service-level-objectives/'],['Google SRE · Alerting on SLOs (inglés)','https://sre.google/workbook/alerting-on-slos/'],['OpenTelemetry · Observability primer (inglés)','https://opentelemetry.io/docs/concepts/observability-primer/']]
})
