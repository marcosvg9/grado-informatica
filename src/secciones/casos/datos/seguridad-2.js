dato('gusano-morris',{
area:'seguridad',anio:1988,fecha:'2 de noviembre de 1988',
titulo:'El gusano Morris y una de cada siete copias',
pregunta:'¿Puede un programa sin intención de destruir nada paralizar una red?',
resumen:'Un estudiante soltó en internet un programa que se copiaba solo de un ordenador a otro. No borraba nada. Una decisión sobre cuántas copias debían sobrevivir hizo que las máquinas se llenaran de ellas hasta quedar inservibles.',
datos:[['Primeros avisos','Hacia las 21:00 en la costa este de EE. UU.'],['Copias que no comprobaban','1 de cada 7'],['Contraseñas que probaba','432 palabras'],['Alcance','Miles de ordenadores']],
situacion:[
'Administras los ordenadores de una universidad la noche del 2 de noviembre de 1988. Varias máquinas van lentísimas y tienen decenas de procesos con nombres corrientes. Si los cierras, vuelven a aparecer. Otra universidad cuenta lo mismo por teléfono.',
'Puedes desconectar la red. Eso corta el contagio, y también el correo, que es la forma en que el resto de administradores comparten lo que van descubriendo.'],
decide:'¿Desconectas? Explica qué pierdes, qué ganas y cómo seguirías recibiendo información.',
cronologia:{cab:['Momento','Qué ocurre'],filas:[
['2 de noviembre, hacia las 18:00','Se lanza el programa.'],
['21:00','Se detecta en los primeros centros.'],
['Madrugada del 3','Miles de sistemas están infectados.'],
['3 y 4 de noviembre','Grupos de varias universidades estudian el programa y reparten correcciones.'],
['4 de noviembre, tarde','Eliminado en la mayoría de los sitios.'],
['Finales de 1988','Se crea el primer CERT, un equipo de respuesta a emergencias informáticas.']]},
despues:['Su autor, Robert Tappan Morris, fue condenado a tres años de libertad vigilada, 400 horas de servicio a la comunidad y una multa de 10.050 dólares. Después fue profesor en el MIT.'],
causa:[
{t:'Tres puertas conocidas',p:[
{lista:[
'**`fingerd`** daba datos de los usuarios. Leía la petición con `gets`, una función de C que no mira si el texto cabe. Un mensaje de 536 bytes desbordaba el hueco y metía instrucciones propias.',
'**`sendmail`** repartía el correo. Muchas instalaciones conservaban un modo de depuración que aceptaba órdenes en lugar de una dirección.',
'**Contraseñas débiles.** Probaba el nombre de la cuenta y una lista de 432 palabras. Con una acertada, saltaba a otros ordenadores donde esa persona tuviera acceso.']}]},
{t:'La cuenta mal hecha',p:[
'Al llegar a una máquina, el gusano preguntaba si ya había otro. Una respuesta falsa habría servido de vacuna. Para evitarlo, una de cada siete copias se quedaba sin preguntar.',
'La proporción parecía pequeña. Pero cada ordenador recibía intentos continuos desde todos los demás, y una de cada siete llegadas se quedaba para siempre. Además había errores que impedían a otras copias terminar a tiempo.']}],
codigo:{t:'Copias que se acumulan',p:['Este modelo no copia nada: solo cuenta. Una máquina recibe varios intentos por hora y uno de cada `CADA` se queda.'],
src:String.raw`def copias_vivas(intentos_por_hora, horas, cada):
    vivas = 1
    llegadas = 0
    historia = []
    for h in range(1, horas + 1):
        for _ in range(intentos_por_hora):
            llegadas += 1
            if cada and llegadas % cada == 0:
                vivas += 1
        historia.append(vivas)
    return historia

print("hora  1 de 7  1 de 100  ninguna")
siete = copias_vivas(40, 6, 7)
cien = copias_vivas(40, 6, 100)
cero = copias_vivas(40, 6, 0)
for h in range(6):
    print(str(h + 1).rjust(4), str(siete[h]).rjust(6), str(cien[h]).rjust(8), str(cero[h]).rjust(8))
`,
observa:['Con 1 de cada 100, la máquina aguanta más, pero también acaba llena. La proporción cambia el tiempo y no el resultado. Cualquier valor mayor que cero acumula copias mientras sigan llegando.']},
ejercicios:[
{p:'¿Qué porcentaje de las copias se quedaba sin preguntar? Da un decimal.',r:14.3,tol:0.05,u:'%',pista:'Una de cada siete.',sol:['100 / 7 = 14,3 %.'],py:'print(100/7)'},
{p:'Una máquina recibe 140 intentos en una noche. ¿Cuántas copias permanentes se esperan?',r:20,u:'copias',pista:'Divide entre 7.',sol:['140 / 7 = 20 copias, cada una probando contraseñas y buscando nuevos objetivos.'],py:'print(140//7)'},
{p:'La cifra de 6.000 ordenadores salió de aplicar un 10 % a toda la red. ¿Qué tamaño total suponía?',r:60000,u:'ordenadores',pista:'6.000 es la décima parte.',sol:['6.000 / 0,10 = 60.000. El 10 % era la proporción infectada en el MIT.'],py:'print(round(6000/0.10))'}],
informe:[
'Eugene Spafford analizó el programa a las pocas semanas y explica su funcionamiento con detalle. Dice que alcanzó «miles» de máquinas, sin una cifra.',
'Los famosos 6.000 ordenadores vienen de extender a toda la red lo que pasó en el MIT. La GAO avisa de que otros sitios no tenían la misma proporción y recoge otra estimación de entre 1.000 y 3.000. Es un buen ejemplo de una muestra poco representativa, como en [[04.06]]. Los daños se estimaron entre 100.000 dólares y 10 millones, un margen que indica lo poco que se sabía.'],
cambios:[
['Equipos de respuesta','El CERT nació para que los administradores tuvieran a quién llamar.'],
['Adiós a `gets`','La función se retiró del lenguaje C en 2011. Sus sustitutas piden el tamaño del hueco.'],
['Menos servicios encendidos','El modo de depuración de `sendmail` no hacía falta en ninguna de esas máquinas.'],
['Variedad','El ataque a `fingerd` funcionaba en los VAX. En las Sun solo cerraba el servicio. Que no todo sea igual frena los contagios.']],
respuesta:[
'Aislar las máquinas infectadas es lo primero. Cortar la red entera se justifica si no puedes distinguirlas. Muchos centros lo hicieron y se quedaron sin recibir las correcciones que otros mandaban por correo.',
'La solución es tener preparado un segundo canal: una lista de teléfonos impresa o una máquina limpia fuera de la red. Se organiza antes.',
'Conviene guardar una copia del programa y la lista de procesos antes de limpiar. Sin eso no sabrás por dónde entró y volverá.'],
test:[
['¿Por qué se paralizaban los ordenadores?',['Se acumulaban copias del programa en cada uno','Se borraban los archivos del sistema','Se llenaba el buzón de correo'],0,'El gusano no destruía datos. Consumía procesador, memoria y la tabla de procesos.'],
['¿Qué defecto de `gets` se aprovechó?',['No comprueba si el texto cabe en el hueco reservado','No admite tildes','Guarda las contraseñas'],0,'El texto sobrante sobrescribía datos vecinos, entre ellos la dirección de retorno.'],
['¿Qué problema tiene la cifra de 6.000 máquinas?',['Extiende a toda la red la proporción de un solo centro','Cuenta cada ordenador dos veces','Es posterior a la creación del CERT'],0,'El MIT no era una muestra al azar de internet.'],
['¿Habría bastado con 1 de cada 100 en vez de 1 de cada 7?',['No, solo retrasaba la acumulación','Sí, ninguna máquina se llenaría','Sí, porque el gusano dejaría de copiarse'],0,'Mientras lleguen intentos y ninguna copia permanente termine, el número crece.']],
fichas:['19.08','07.03','08.09','04.06'],
fuentes:[['Spafford, análisis del programa, 1988 (en inglés)','https://www.cerias.purdue.edu/techreports-ssl/public/823.pdf'],['GAO, informe IMTEC-89-57','https://www.gao.gov/products/imtec-89-57'],['Wikipedia, sentencia y contexto','https://en.wikipedia.org/wiki/Morris_worm']]
})

dato('debian-openssl',{
area:'seguridad',anio:2008,fecha:'13 de mayo de 2008',
titulo:'Debian y las 32.767 claves posibles',
pregunta:'¿Qué puede salir mal al quitar una línea que solo molestaba a una herramienta?',
resumen:'Un cambio pequeño en Debian eliminó casi toda la aleatoriedad de OpenSSL. Durante veinte meses, las claves creadas en Debian y Ubuntu salieron de una lista de 32.767. Cualquiera podía calcularlas todas en unas horas.',
datos:[['Identificador','CVE-2008-0166'],['Versión con el fallo desde','17 de septiembre de 2006'],['Claves por tipo y tamaño','32.767'],['Quién lo encontró','Luciano Bello']],
situacion:[
'Mantienes el paquete de OpenSSL en una distribución de Linux. Una herramienta que busca errores de memoria, Valgrind, se queja de dos líneas porque usan datos sin inicializar. Los avisos llenan la pantalla de quien depura cualquier programa que use la biblioteca.',
'Preguntas en la lista de correo del proyecto si puedes quitar esas líneas. Te responden que, si ayuda a depurar, les parece bien. No explicas que irá a millones de equipos. Tampoco nadie te lo pregunta.'],
decide:'¿Quitas las dos líneas? ¿Qué comprobación harías antes de publicar el cambio?',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['1 y 2 de mayo de 2006','La consulta en la lista de correo de OpenSSL.'],
['17 de septiembre de 2006','La versión modificada entra en Debian. Después pasa a Ubuntu y otras derivadas.'],
['13 de mayo de 2008','Debian publica el aviso y la corrección.'],
['Días siguientes','Circulan listas con todas las claves posibles. Hay que sustituir claves de servidores, usuarios y certificados.']]},
despues:['El fallo no estaba en OpenSSL original. Aun así, un servidor con otro sistema podía verse afectado si aceptaba la clave de alguien que la hubiera creado en Debian.'],
causa:[
{t:'Dos líneas iguales con trabajos distintos',p:[
'Las dos líneas que señalaba Valgrind hacían la misma operación: mezclar un bloque de memoria con el depósito de azar. Una mezclaba memoria sin inicializar, y quitarla no tenía importancia. La otra era la entrada principal, por donde llegaba el azar bueno del sistema. Al quitar las dos, el depósito se quedó vacío.']},
{t:'Lo único que cambiaba',p:[
'Solo seguía entrando el número de proceso, un valor de 1 a 32.767 en aquellos sistemas. Con el mismo número salía la misma clave. Una clave de 2.048 bits parece inmensa, pero su seguridad depende de cuántas podrían haber salido. Es la entropía de [[26.01]].']},
{t:'Por qué no se notó',p:[
'Las claves funcionaban. Cifraban, firmaban y pasaban las pruebas. Mirando una sola clave es imposible saber si se eligió entre muchas o entre pocas.']}],
codigo:{t:'Encontrar la clave secreta',p:['El generador es un juguete que no debe usarse para cifrar. Muestra que, si la semilla es pequeña, basta con probarlas todas.'],
src:String.raw`def generar(semilla, cifras=12):
    x = semilla
    clave = ""
    for _ in range(cifras):
        x = (x * 48271) % 2147483647
        clave += str(x % 10)
    return clave

victima = generar(23417)      # 23417 era el número de proceso
print("Clave publicada:", victima)

intentos = 0
for pid in range(1, 32768):
    intentos += 1
    if generar(pid, 6) == victima[:6] and generar(pid) == victima:
        print("Proceso encontrado:", pid, "tras", intentos, "intentos")
        break

print("Claves que parecen posibles:", 10 ** 12)
print("Claves realmente posibles:  ", 32767)
`,
observa:['La clave tiene doce cifras y parece imposible de adivinar. El ataque no la adivina: repite el proceso que la creó. Una prueba que genere 100.000 claves y busque repetidas habría encontrado el fallo.']},
ejercicios:[
{p:'¿A cuántos bits de seguridad equivalen 32.767 claves posibles? Redondea al entero.',r:15,u:'bits',pista:'Logaritmo en base 2.',sol:['2^{15} = 32.768, así que son 15 bits. Lo habitual es pedir al menos 128.'],py:'import math\nprint(round(math.log2(32767)))'},
{p:'Si crear una clave lleva un segundo, ¿cuántas horas cuesta crear las 32.767? Da un decimal.',r:9.1,tol:0.05,u:'horas',pista:'Divide entre 3.600.',sol:['32.767 / 3.600 = 9,1 horas en un solo ordenador, y se hace una vez para siempre.'],py:'print(32767/3600)'},
{p:'¿Cuántos días pasaron entre la entrada del cambio en Debian y el aviso?',r:604,tol:1,u:'días',pista:'Del 17 de septiembre de 2006 al 13 de mayo de 2008.',sol:['Un año son 365 días y del 17 de septiembre de 2007 al 13 de mayo de 2008 hay otros 239: 604.'],py:'from datetime import date\nprint((date(2008,5,13)-date(2006,9,17)).days)'}],
informe:[
'El cambio, los mensajes de la lista y el aviso son públicos, así que se puede seguir cada paso. No hay indicios de mala intención: el mantenedor preguntó antes y contó lo que quería hacer.',
'Los textos posteriores suelen elegir un culpable. Russ Cox reparte la responsabilidad: el código de OpenSSL usaba dos veces la misma operación sin explicar para qué, y una respuesta en una lista de correo no es una revisión.'],
cambios:[
['Regenerar todo','Actualizar no arregla las claves ya creadas. También se dieron por perdidas las claves DSA usadas una sola vez en un equipo afectado, porque ese tipo de firma necesita azar cada vez.'],
['Listas negras de claves','Los servidores SSH pudieron rechazar las claves débiles conocidas.'],
['Llevar el cambio al origen','Una modificación que solo vive en una distribución la revisan muy pocas personas.'],
['Pedir el azar al sistema','Las aplicaciones actuales usan funciones como `getrandom` y no mantienen su propio depósito.']],
respuesta:[
'Con dos avisos, hay que entender cada línea por separado. La prueba mínima es generar muchas claves en procesos distintos y contar cuántas son diferentes. Al superar las 32.767 aparecerían repeticiones, y antes también.',
'Otra salida era silenciar el aviso. Valgrind permite listas de excepciones, y así no se toca el código que cifra.',
'Al preguntar en la lista, conviene decir quién eres, qué parche concreto propones y adónde irá. La respuesta que recibes depende de eso.'],
test:[
['¿Por qué las pruebas normales no detectaron nada?',['Cada clave funcionaba correctamente por separado','No se generaron claves','Valgrind lo ocultaba'],0,'El defecto está en el conjunto de claves posibles y no en una clave concreta.'],
['¿Basta con actualizar el sistema?',['No, hay que crear de nuevo las claves','Sí, la clave se corrige sola','Sí, si la contraseña es larga'],0,'Una clave débil sigue siendo débil aunque el programa ya esté bien.'],
['¿Qué determina la seguridad de una clave?',['Cuántas claves podrían haber salido','Su longitud escrita','La fecha en que se creó'],0,'Una clave de 2.048 bits elegida entre 32.767 tiene 15 bits de entropía.'],
['¿Qué alternativa evitaba tocar el código que cifra?',['Añadir una excepción en la herramienta','Usar una clave más larga','Cambiar el número de proceso'],0,'El aviso era una molestia al depurar. Se puede filtrar en la propia herramienta.']],
fichas:['26.07','26.01','17.02','19.05'],
fuentes:[['Aviso DSA-1571-1, copiado en Launchpad (en inglés)','https://bugs.launchpad.net/ubuntu/+source/openssl/+bug/229964'],['Aviso original en la lista de Debian','https://lists.debian.org/debian-security-announce/2008/msg00152.html'],['Russ Cox, lecciones del caso','https://research.swtch.com/openssl']]
})
