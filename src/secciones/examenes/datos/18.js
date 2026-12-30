dato('18',{
test:[
['18.01','El servicio de pedidos llama al de stock, este al de precios y este otra vez al de pedidos. ¿Qué riesgo hay?',['Un fallo o una espera se propaga en círculo','Los mensajes se cifran tres veces','El DNS deja de encontrar los servicios','Los datos se duplican en la base de cada servicio'],'Con dependencias circulares los tres se bloquean esperando. Además obligan a desplegarlos a la vez.'],
['18.01','Una pantalla del móvil necesita datos de seis servicios. ¿Qué evita que el móvil haga seis llamadas?',['Una puerta de enlace que los reúna','Una base de datos con todo el catálogo en el móvil','Un certificado compartido','Una cola por cada servicio'],'Las llamadas entre servicios son rápidas dentro del centro de datos. El móvil hace una sola por la red lenta.'],
['18.02','Tres capas reintentan 3 veces cada una y el último servicio falla. ¿Cuántas peticiones puede recibir por cada una del usuario?',['27','9','3','81'],'Los intentos se multiplican: 3 · 3 · 3. Conviene reintentar en una sola capa.'],
['18.02','Un servicio de recomendaciones no responde. ¿Qué debe hacer la página del producto?',['Mostrarse sin las recomendaciones','Devolver un error 500','Esperar a que el servicio vuelva a responder','Recargar cada segundo'],'Es una parte prescindible. Degradar una función es mejor que perder la venta.'],
['18.03','Se parte la red y quedan 2 nodos a un lado y 3 al otro. Un sistema que exige mayoría, ¿qué hace?',['Solo el lado de 3 sigue aceptando escrituras','Los dos lados aceptan escrituras','Ninguno acepta escrituras','Solo el lado donde estaba el líder'],'Con 5 nodos la mayoría es 3. El lado pequeño renuncia a la disponibilidad para no contradecir al otro.'],
['18.03','¿Por qué se suelen usar 3 o 5 réplicas para elegir líder y no 4?',['4 toleran los mismos fallos que 3','Un número par no permite ninguna mayoría','Con 4 siempre hay empate','Las copias pares no se sincronizan'],'La mayoría de 4 es 3, así que solo puede caer una, igual que con 3 nodos. La cuarta no aporta tolerancia.'],
['18.04','Una consulta sobre un usuario que no existe se repite miles de veces y siempre llega a la base. ¿Qué guardas en la caché?',['La respuesta «no existe», con caducidad corta','Todos los usuarios existentes','El error del último intento para siempre','Nada, no se puede evitar'],'Es una caché negativa. La caducidad corta evita esconder a un usuario que se cree después.'],
['18.04','¿Qué dato no conviene guardar en una caché compartida con la dirección como única clave?',['La página de la cuenta de un usuario','El logotipo de la web','La lista pública de carreras','La hoja de estilos'],'La misma dirección da un contenido distinto a cada persona. Alguien podría recibir la cuenta de otra.'],
['18.05','El consumidor resta stock por cada mensaje y a veces resta dos veces. ¿Cuál es el arreglo sólido?',['Guardar los identificadores ya procesados en la misma transacción','Confirmar el mensaje antes de procesarlo','Reducir el número de consumidores a uno','Pedir a la cola que entregue más despacio y ampliar el tiempo de espera'],'La entrega es al menos una vez, así que el consumidor tiene que ser idempotente. Confirmar antes haría perder mensajes.'],
['18.05','Un mensaje mal formado hace fallar al consumidor, vuelve a la cola y la atasca. ¿Dónde debe acabar?',['En una cola de mensajes fallidos, tras varios intentos','Otra vez al final de la misma cola, con más prioridad','En la base de datos principal','En ningún sitio, se borra sin avisar'],'Se aparta para revisarlo y los demás siguen. Conviene una alerta cuando esa cola crece.'],
['18.06','La comprobación de salud de una copia consulta la base de datos. La base se cae un momento. ¿Qué puede pasar?',['Que el balanceador retire todas las copias a la vez','Que solo se retire una copia','Que la base se recupere antes','Que el reparto pase a ser por turnos hasta que la base vuelva'],'Todas fallan la misma prueba. La salud de la copia no debería depender de algo común a todas.'],
['18.06','Una copia nueva entra en el reparto por turnos y sus primeras respuestas son lentas. ¿Qué ayuda?',['Aumentar su parte poco a poco','Darle más peticiones para que se caliente','Retirar las copias antiguas','Cambiar su dirección IP'],'Sus cachés están vacías y sus conexiones sin abrir. Un arranque suave evita que falle nada más entrar.'],
['18.07','Una imagen pesa 1,2 GB porque incluye el compilador. ¿Cómo la reduces?',['Construyendo en varias etapas y copiando solo el resultado','Borrando el compilador en la última línea','Comprimiendo el código fuente','Guardando el compilador en un volumen que se monta al ejecutar'],'La etapa final parte de una base pequeña. Borrar en una capa posterior no reduce las anteriores.'],
['18.07','Un contenedor escribe archivos y al recrearlo no están. ¿Por qué?',['Estaban en su capa temporal y no en un volumen','La imagen es de solo lectura y no dejó escribir','El proceso principal corría como root','El puerto no estaba publicado'],'La capa de escritura desaparece con el contenedor. Lo que debe durar va en un volumen o fuera.'],
['18.08','Publicas una versión que falla al arrancar en un Deployment con actualización gradual y `readiness`. ¿Qué ven los usuarios?',['La versión anterior, que sigue atendiendo','Errores en todas las peticiones','Las dos versiones alternadas','Una página en blanco hasta volver atrás'],'Los Pods nuevos no llegan a estar preparados, así que no se retiran los antiguos y la actualización se detiene.'],
['18.08','Un Pod pide 500m de CPU y cada nodo ofrece 2 CPU. Sin contar lo del sistema, ¿cuántos caben por nodo?',['4','2','8','1'],'500m es media CPU. El planificador suma lo que se pide y no lo que se gasta.'],
['18.09','Una carga funciona 2 horas al día. ¿Qué modelo suele salir más barato?',['Pago por uso, encendido solo esas horas','Una reserva de tres años','Una máquina grande siempre encendida y con descuento','Un servidor propio en la oficina'],'Se usa un 8 % del tiempo. Las reservas compensan con un uso continuo.'],
['18.09','Alguien cambió una regla de red a mano y el siguiente `terraform plan` la quiere deshacer. ¿Cómo se llama?',['Deriva de la configuración','Bloqueo del estado','Escalado automático','Fallo de zona'],'La realidad se ha separado del código. O se pasa el cambio al código o se deja que Terraform lo corrija.'],
['18.10','La media de latencia es de 80 ms y hay quejas de lentitud. ¿Qué miras?',['Los percentiles 95 y 99','La media de la semana anterior','El número de servidores','El uso medio de CPU'],'Una media baja puede esconder un 2 % de peticiones de 5 segundos.'],
['18.10','Un servicio promete un 99,9 % en 30 días. ¿Cuánto puede estar caído?',['Unos 43 minutos','Unos 4 minutos','Unas 7 horas','Unas 3 horas'],'30 días son 43.200 minutos, y el 0,1 % son 43.']
],
problemas:[
{f:'18.04',p:'La caché responde en 2 ms y la base en 50 (sin contar la caché). Con un 90 % de aciertos y consultando siempre antes la caché, ¿cuántos ms tarda de media?',r:7,u:'ms',sol:'Todas pagan 2 ms y el 10 % añade 50: 2 + 5 = 7.',py:'print(2+.1*50)'},
{f:'18.03',p:'Con 5 réplicas y escrituras que esperan a 3, ¿cuántas hay que leer como mínimo para ver siempre la última escritura confirmada?',r:3,u:'réplicas',sol:'R + W > N obliga a R > 2.',py:'print(5-3+1)'},
{f:'18.02',p:'Las esperas entre reintentos empiezan en 200 ms y se duplican, con un tope de 2.000 ms. ¿Cuántos ms suman las 5 primeras?',r:5000,u:'ms',sol:'200 + 400 + 800 + 1.600 + 2.000 = 5.000. La quinta sería 3.200 y se queda en el tope.',py:'print(sum(min(2000,200*2**i) for i in range(5)))'},
{f:'18.01',p:'Un servicio está disponible el 99 % del tiempo. Pones dos copias independientes y basta con una. ¿Qué disponibilidad en porcentaje tiene el conjunto?',r:99.99,tol:0.001,u:'%',sol:'Fallan las dos con probabilidad 0,01 · 0,01 = 0,0001.',py:'print(100*(1-.01**2))'},
{f:'18.05',p:'Entran 50 mensajes por segundo y cada consumidor procesa 12. ¿Cuántos consumidores hacen falta como mínimo para que la cola no crezca?',r:5,u:'consumidores',sol:'50 / 12 = 4,17, así que 5.',py:'print(-(-50//12))'},
{f:'18.08',p:'El escalador usa réplicas = techo(actuales · uso / objetivo). Hay 4 réplicas al 90 % de CPU y el objetivo es el 60 %. ¿Cuántas pone?',r:6,u:'réplicas',sol:'4 · 90 / 60 = 6.',py:'print(4*90//60)'}
],
programas:[
{ficha:'18.02',t:'Un cortacircuitos',p:['Un cortacircuitos empieza cerrado. Tras `umbral` fallos seguidos se abre y rechaza llamadas durante `pausa` segundos. Pasado ese tiempo deja pasar una de prueba: si va bien se cierra y si falla se abre otra vez desde ese instante.','Escribe `simular(llamadas, umbral, pausa)`. `llamadas` es una lista de pares (segundo, va_bien) ordenada por tiempo. Devuelve una lista con `"ok"`, `"fallo"` o `"rechazada"`. Con `t - apertura >= pausa` ya se permite la prueba.'],plantilla:String.raw`def simular(llamadas, umbral, pausa):
    return ["ok" if bien else "fallo" for t, bien in llamadas]
`,solucion:String.raw`def simular(llamadas, umbral, pausa):
    fallos = 0
    apertura = None
    salida = []
    for t, bien in llamadas:
        if apertura is not None and t - apertura < pausa:
            salida.append("rechazada")
            continue
        if bien:
            fallos = 0
            apertura = None
            salida.append("ok")
        else:
            fallos += 1
            salida.append("fallo")
            if fallos >= umbral or apertura is not None:
                apertura = t
    return salida
`,casos:[['simular([(0, False), (1, False), (2, True), (12, True), (13, True)], 2, 10)','["fallo", "fallo", "rechazada", "ok", "ok"]'],['simular([(0, True), (1, False), (2, True), (3, False)], 2, 10)','["ok", "fallo", "ok", "fallo"]'],['simular([(0, False), (5, False), (9, True), (10, False), (15, True)], 1, 5)','["fallo", "fallo", "rechazada", "fallo", "ok"]'],['simular([], 3, 10)','[]'],['simular([(0, False), (1, False), (2, False), (11, False), (12, True)], 2, 10)','["fallo", "fallo", "rechazada", "fallo", "rechazada"]']],comentario:'Un acierto pone a cero la cuenta, porque el umbral es de fallos seguidos. El rechazo inmediato libera a quien llama y da un respiro al servicio.'},
{ficha:'18.06',t:'Reparto por menos conexiones',p:['Cada petición es un par (llegada, duración), en orden de llegada. Hay `n` copias y cada petición va a la que tenga menos conexiones abiertas en ese momento. En caso de empate, a la de número más bajo.','Una conexión se cierra en llegada + duración, y en ese mismo instante ya no cuenta. Escribe `repartir(peticiones, n)`, que devuelve la lista de copias elegidas, de 0 a n − 1.'],plantilla:String.raw`def repartir(peticiones, n):
    return [i % n for i in range(len(peticiones))]
`,solucion:String.raw`def repartir(peticiones, n):
    abiertas = [[] for _ in range(n)]
    elegidas = []
    for t, dura in peticiones:
        for i in range(n):
            abiertas[i] = [fin for fin in abiertas[i] if fin > t]
        mejor = 0
        for i in range(n):
            if len(abiertas[i]) < len(abiertas[mejor]):
                mejor = i
        abiertas[mejor].append(t + dura)
        elegidas.append(mejor)
    return elegidas
`,casos:[['repartir([(0, 10), (1, 1), (2, 1), (3, 1)], 2)','[0, 1, 1, 1]'],['repartir([(0, 5), (0, 5), (0, 5)], 3)','[0, 1, 2]'],['repartir([(0, 1), (1, 1), (2, 1)], 3)','[0, 0, 0]'],['repartir([], 2)','[]'],['repartir([(0, 9), (0, 9), (0, 9), (0, 2), (3, 1)], 2)','[0, 1, 0, 1, 1]']],comentario:'En el primer caso la petición larga ocupa la copia 0 y las cortas van a la 1. El reparto por turnos habría mandado la mitad a la copia ocupada.'}
]})
