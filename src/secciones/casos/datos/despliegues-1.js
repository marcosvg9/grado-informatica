dato('knight-capital',{
area:'despliegues',anio:2012,fecha:'1 de agosto de 2012',
titulo:'Knight Capital y el octavo servidor',
pregunta:'¿Cómo puede un despliegue incompleto costar 460 millones de dólares en 45 minutos?',
resumen:'Knight era una de las mayores intermediarias de la bolsa estadounidense. Instaló un programa nuevo en siete de sus ocho servidores. En el octavo quedaba código de 2003 que se despertó al abrir el mercado y empezó a enviar órdenes sin parar.',
datos:[['Duración','Unos 45 minutos'],['Pérdida','Más de 460 millones de dólares'],['Órdenes de clientes','212'],['Operaciones ejecutadas','Unos 4 millones']],
situacion:[
'Son las 9:35 del 1 de agosto. La bolsa ha abierto hace cinco minutos y el sistema de Knight compra y vende sin que nadie sepa por qué. Hay ocho servidores haciendo lo mismo. La semana pasada se instaló una versión nueva para un programa de la bolsa de Nueva York que empieza hoy.',
'Alguien propone volver a la versión anterior en todos los servidores, que es lo habitual cuando un despliegue sale mal. Otra persona quiere cortar la conexión con el mercado, pero eso deja sin servicio a los clientes y necesita que alguien lo autorice.',
'Cada minuto cuesta unos diez millones de dólares. Todavía no conoces esa cifra.'],
decide:'¿Vuelves a la versión anterior, cortas la conexión o buscas la causa? Explica en qué orden.',
cronologia:{cab:['Momento','Qué ocurre'],filas:[
['2003','Knight deja de usar una función llamada Power Peg. El código se queda en los servidores.'],
['2005','Se mueve a otro sitio el contador que hacía parar a Power Peg. No se vuelve a probar.'],
['Desde el 27 de julio de 2012','Se instala la versión nueva por etapas. Un técnico no la copia en uno de los ocho servidores y nadie lo revisa.'],
['1 de agosto, 8:01','El sistema manda 97 correos con el texto «Power Peg disabled». No están pensados como alertas y nadie actúa.'],
['9:30','Abre el mercado. El octavo servidor activa el código antiguo.'],
['Durante la crisis','Se quita la versión nueva de los siete servidores que estaban bien. El problema empeora.'],
['Unos 45 minutos después','Se detiene el envío. La empresa tiene posiciones por miles de millones que no quería.'],
['16 de octubre de 2013','La SEC, el regulador, impone una multa de 12 millones de dólares.']]},
despues:['Knight necesitó unos 400 millones de dólares de inversores en pocos días para seguir abierta, y al año siguiente se fusionó con Getco.'],
causa:[
{t:'Un interruptor con dos significados',p:[
'La versión nueva reutilizó un indicador que antes encendía Power Peg. En los siete servidores actualizados, el indicador activaba la función nueva. En el octavo, el mismo indicador encendía el código de 2003.']},
{t:'Una función sin freno',p:[
'Power Peg enviaba órdenes pequeñas hasta completar la cantidad pedida por el cliente. En 2005 se cambió de sitio el contador que llevaba la cuenta. Al despertar en 2012, la función no sabía cuánto llevaba y seguía mandando órdenes.']},
{t:'Volver atrás sin saber adónde',p:[
'Quitar la versión nueva devolvió a los siete servidores al código antiguo, el mismo que fallaba en el octavo. El indicador seguía encendido. El problema pasó de un servidor a ocho.']}],
codigo:{t:'Ocho servidores y un indicador',p:['Cada orden llega a un servidor por turno. El límite de 1.000 envíos es nuestro, para que el programa termine.'],
src:String.raw`LIMITE = 1000

def servidor_nuevo(cantidad, indicador):
    return cantidad              # envía lo pedido y para

def servidor_antiguo(cantidad, indicador):
    if not indicador:
        return cantidad
    enviado = 0
    while enviado < LIMITE:      # el contador que lo paraba ya no está
        enviado += 1
    return enviado

def jornada(servidores, ordenes, indicador):
    total = 0
    for n, cantidad in enumerate(ordenes):
        total += servidores[n % len(servidores)](cantidad, indicador)
    return total

ordenes = [10] * 16
bien = [servidor_nuevo] * 8
incompleto = [servidor_nuevo] * 7 + [servidor_antiguo]
vuelta_atras = [servidor_antiguo] * 8

print("Pedido por los clientes  ", sum(ordenes))
print("Despliegue completo      ", jornada(bien, ordenes, True))
print("Falta un servidor        ", jornada(incompleto, ordenes, True))
print("Vuelta atrás con indicador", jornada(vuelta_atras, ordenes, True))
print("Vuelta atrás sin indicador", jornada(vuelta_atras, ordenes, False))
`,
observa:['La última línea enseña la salida: volver a la versión anterior funciona si también apagas el indicador. Código y configuración forman una sola versión y se deshacen juntos.']},
ejercicios:[
{p:'Reparte 460 millones de dólares entre 45 minutos. ¿Cuántos millones por minuto son? Da un decimal.',r:10.2,tol:0.05,u:'millones',pista:'Divide.',sol:['460 / 45 = 10,2 millones por minuto. Una reunión de diez minutos costaba 100 millones.'],py:'print(460/45)'},
{p:'Unos 4 millones de operaciones salieron de 212 órdenes de clientes. ¿Cuántas por orden, redondeando a miles?',r:19000,tol:200,pista:'Divide 4.000.000 entre 212.',sol:['4.000.000 / 212 = 18.868, unas 19.000 operaciones por cada orden.'],py:'print(round(4000000/212,-3))'},
{p:'La empresa acabó con 3.500 millones comprados y 3.150 vendidos en acciones distintas. ¿Cuántos millones tenía expuestos en total?',r:6650,u:'millones',pista:'Son posiciones en acciones distintas. Las dos suponen riesgo.',sol:['3.500 + 3.150 = 6.650 millones. Restarlas daría una falsa tranquilidad, porque las 80 acciones compradas y las 74 vendidas no se compensan entre sí.'],py:'print(3500+3150)'}],
informe:[
'La orden de la SEC es el documento más completo. Es el resultado de un acuerdo: Knight aceptó la sanción sin admitir ni negar los hechos. Describe con detalle los controles que faltaban, que es lo que el regulador puede sancionar.',
'El documento critica que no hubiera un procedimiento escrito que pidiera una segunda revisión del despliegue. Centrarse en el técnico que olvidó un servidor sería quedarse a medias, porque copiar a mano en ocho máquinas acaba fallando alguna vez.'],
cambios:[
['Despliegues automáticos y comprobados','Un programa instala la versión y después pregunta a cada servidor cuál tiene. Si una respuesta no coincide, no se activa nada.'],
['Borrar el código muerto','Power Peg llevaba nueve años sin uso. Un código que no se ejecuta ni se prueba cambia de comportamiento sin que nadie lo vea.'],
['No reciclar indicadores','Un nombre nuevo cuesta muy poco. El servidor antiguo lo habría ignorado.'],
['Un límite que corta solo','Un tope de dinero o de órdenes por minuto detiene el sistema antes de que alguien entienda la causa.']],
respuesta:[
'Primero se corta el envío de órdenes. Es una decisión que se puede deshacer, limita la pérdida y no exige conocer la causa. Para que alguien la tome en segundos tiene que estar autorizada de antemano, con nombre y condiciones.',
'La vuelta atrás era razonable como costumbre y resultó dañina aquí. Antes de ejecutarla conviene preguntar qué hará la versión anterior con la configuración de hoy.',
'La causa se busca con el sistema parado. Los 97 correos de las 8:01 ya la nombraban.'],
test:[
['¿Por qué empeoró al quitar la versión nueva?',['Los servidores volvieron al código antiguo con el indicador encendido','Se borraron las órdenes de los clientes','El mercado cerró antes de tiempo'],0,'Pasaron a fallar los ocho. El código y su configuración se deben deshacer a la vez.'],
['¿Qué problema tenían los 97 correos?',['Contenían la pista, pero no eran alertas que alguien tuviera que atender','Llegaron cuando todo había terminado','Hablaban de otro sistema'],0,'Salieron antes de abrir el mercado. Un aviso sin responsable es solo un registro.'],
['¿Qué medida limita la pérdida aunque la causa sea desconocida?',['Un tope automático de órdenes o de dinero','Más servidores','Un registro más detallado'],0,'El freno actúa sobre el efecto y da tiempo para investigar.'],
['¿Qué riesgo tiene conservar código que no se usa?',['Puede activarse en condiciones que nadie ha probado','Ocupa demasiado disco','Impide compilar el programa'],0,'El entorno cambió en 2005 y la función dejó de tener freno sin que nadie lo notara.']],
fichas:['18.10','17.09','17.02','07.05'],
fuentes:[['Orden de la SEC contra Knight Capital, texto completo (en inglés)','https://contracts.justia.com/companies/kcg-holdings-inc-18985/contract/555902'],['Nota de prensa de la SEC','https://www.sec.gov/news/press-release/2013-222']]
})

dato('gitlab',{
area:'despliegues',anio:2017,fecha:'31 de enero de 2017',
titulo:'GitLab y las copias que nadie había probado',
pregunta:'¿Tienes una copia de seguridad si nunca has intentado restaurarla?',
resumen:'Cansado y a última hora, un ingeniero borró el directorio de la base de datos en el servidor equivocado. Había varios mecanismos de copia. Al buscarlos, casi ninguno servía. Salvó la situación una copia hecha seis horas antes por casualidad.',
datos:[['Datos borrados','Unos 300 GB'],['Trabajo perdido','De las 17:20 a las 23:30 UTC'],['Proyectos afectados','Al menos 5.000'],['Restauración','Unas 18 horas']],
situacion:[
'Son las 23:00 y llevas todo el día con una base de datos sobrecargada. La réplica, que debía copiar al servidor principal, se ha quedado atrás y no se recupera. El manual dice que hay que vaciar su directorio y volver a copiarlo todo.',
'Tienes dos terminales abiertas, una en cada servidor. Los nombres solo se diferencian en un número. Lanzas la copia y se queda callada, sin error ni avance. Piensas que quedan restos en el directorio y que hay que borrarlo.'],
decide:'Antes de borrar nada, ¿qué comprobarías? ¿Qué tendría que haber preparado tu equipo meses antes?',
cronologia:{cab:['Hora UTC','Qué ocurre'],filas:[
['17:20','Se hace a mano una copia de la base para un entorno de pruebas. Nadie piensa en ella como respaldo.'],
['19:00','Sube la carga. Se sospecha de correo basura.'],
['23:00','La réplica se retrasa tanto que ya no puede ponerse al día.'],
['23:30','Se borra el directorio de datos en el servidor principal en vez de en la réplica. Se detiene tras perder unos 300 GB.'],
['1 de febrero, 17:00','La base vuelve a funcionar con la copia de las 17:20.'],
['18:00','Quedan restaurados los avisos automáticos entre sistemas.']]},
despues:['La empresa abrió al público su documento de trabajo y retransmitió la recuperación en directo. Los repositorios Git no se perdieron, porque estaban en otro sitio.'],
causa:[
{t:'La orden en la máquina equivocada',p:[
'El borrado es el desencadenante. Con dos ventanas parecidas, cansancio y un procedimiento manual mal documentado, tarde o temprano le toca a alguien.']},
{t:'Cinco redes con agujeros',p:[
{lista:[
'La copia diaria con `pg_dump` llevaba tiempo fallando. Usaba la herramienta de PostgreSQL 9.2 contra una base 9.6 y terminaba con un error.',
'El aviso de ese error salía por correo, y el servidor de destino lo rechazaba por no ir firmado.',
'Las instantáneas de disco de Azure estaban activadas para otros servidores, pero no para los de la base de datos.',
'La réplica no es una copia de seguridad. Además acababan de vaciarla.',
'La copia del disco se hacía cada 24 horas. La de las 17:20 existía porque alguien la necesitó para otra cosa.']}]},
{t:'Nadie era responsable de restaurar',p:[
'El informe de la empresa pregunta por qué no se probaban las copias. La respuesta es que esa tarea no tenía dueño.']}],
codigo:{t:'Auditar copias sin fiarse del nombre',p:['Cada copia declara que existe. La función comprueba tamaño, antigüedad y si alguien la ha restaurado alguna vez.'],
src:String.raw`copias = [
    # nombre, GB, horas de antigüedad, probada al restaurar
    ("pg_dump diario en S3", 0, 24, False),
    ("instantánea de Azure", 0, 0, False),
    ("réplica", 0, 0, False),
    ("copia de disco diaria", 300, 24, True),
    ("copia manual de las 17:20", 300, 6, True),
]

def problemas(gb, horas, probada, minimo_gb=250, max_horas=12):
    p = []
    if gb < minimo_gb:
        p.append("vacía o incompleta")
    if horas > max_horas:
        p.append("demasiado antigua")
    if not probada:
        p.append("nunca restaurada")
    return p

utiles = 0
for nombre, gb, horas, probada in copias:
    p = problemas(gb, horas, probada)
    if not p:
        utiles += 1
    print(nombre.ljust(27), "vale" if not p else ", ".join(p))
print("Copias útiles:", utiles, "de", len(copias))
`,
observa:['Un programa como este, ejecutado cada mañana, habría avisado meses antes. Fíjate en que comprueba el resultado. Mirar solo si la tarea «se ha ejecutado» habría dado un verde falso.']},
ejercicios:[
{p:'¿Cuántos minutos de trabajo se perdieron, de las 17:20 a las 23:30?',r:370,u:'minutos',pista:'Son 6 horas y 10 minutos.',sol:['6 · 60 + 10 = 370 minutos. A esta ventana se la llama RPO, o punto de recuperación.'],py:'print((23*60+30)-(17*60+20))'},
{p:'Se copiaron unos 300 GB en 18 horas. ¿A cuántos MB por segundo? Usa 1 GB = 1.000 MB y da un decimal.',r:4.6,tol:0.05,u:'MB/s',pista:'18 horas son 64.800 segundos.',sol:['300.000 / 64.800 = 4,6 MB/s. El límite estaba en los discos lentos del entorno de pruebas.'],py:'print(300000/64800)'},
{p:'Si quieres volver a funcionar en 2 horas, ¿qué velocidad necesitas para esos 300 GB? Redondea al entero.',r:42,tol:0.4,u:'MB/s',pista:'2 horas son 7.200 segundos.',sol:['300.000 / 7.200 = 41,7, unos 42 MB/s. El tiempo de recuperación, o RTO, se decide al comprar el disco y no el día del accidente.'],py:'print(round(300000/7200))'}],
informe:[
'Es un informe de la propia empresa y resulta valioso por lo que reconoce. Publica la cadena de «porqués» de dos problemas distintos: por qué cayó el servicio y por qué se tardó tanto en volver. Sin esa separación, la conclusión sería «tener más cuidado al borrar».',
'Las cifras de pérdidas son estimaciones: al menos 5.000 proyectos, 5.000 comentarios y unos 700 usuarios. La empresa las deduce de lo creado en esa franja.'],
cambios:[
['Restaurar de verdad, y a menudo','Una copia está probada cuando ha servido para levantar un sistema. Se puede automatizar cada noche.'],
['Vigilar la ausencia','Además de avisar del error, conviene avisar cuando **falta** la señal de éxito. Así un correo rechazado también se nota.'],
['Diferenciar los servidores','Color, nombre completo en la terminal y permisos distintos para el principal.'],
['Contar lo ocurrido sin buscar culpables','El informe no señala a la persona. Eso ayuda a que la próxima avise antes.']],
respuesta:[
'Antes de borrar: confirma el nombre de la máquina con `hostname`, mira cuántas conexiones activas tiene y renombra el directorio en vez de eliminarlo. Renombrar libera el sitio y se deshace en un segundo.',
'También cuenta parar. A las 23:00, con la réplica caída, el servicio seguía funcionando. Pedir a otra persona que mirase la pantalla costaba cinco minutos.',
'Meses antes hacía falta una prueba de restauración con fecha y responsable. Es la única que habría encontrado a la vez el problema de versiones, el correo rechazado y los discos lentos.'],
test:[
['¿Por qué nadie sabía que la copia diaria fallaba?',['El correo de aviso era rechazado y nadie comprobaba el resultado','La tarea estaba desactivada a propósito','El fallo empezó esa misma noche'],0,'Dos fallos se taparon entre sí. El silencio parecía una buena noticia.'],
['¿Por qué una réplica no sustituye a una copia de seguridad?',['Reproduce también los borrados y errores','Ocupa el doble','No admite consultas'],0,'La réplica protege de una avería del servidor. No te devuelve al estado de ayer.'],
['¿Qué habría sido más seguro que borrar el directorio?',['Renombrarlo','Borrarlo más despacio','Apagar la terminal'],0,'Una acción que se puede deshacer reduce el coste de equivocarse de máquina.'],
['¿Qué mide el RPO?',['Cuánto trabajo reciente puedes perder','Cuánto tardas en volver a funcionar','Cuántas copias guardas'],0,'El tiempo hasta volver es el RTO. En este caso fueron unas 6 horas de pérdida y 18 de restauración.']],
fichas:['19.10','15.09','18.03','07.02'],
fuentes:[['GitLab, informe del 10 de febrero de 2017 (en inglés)','https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/'],['GitLab, primer aviso del 1 de febrero','https://about.gitlab.com/blog/gitlab-dot-com-database-incident']]
})

dato('cloudflare-regex',{
area:'despliegues',anio:2019,fecha:'2 de julio de 2019',
titulo:'Cloudflare y la expresión regular que agotó el procesador',
pregunta:'¿Puede una sola línea de texto dejar sin servicio a miles de páginas?',
resumen:'Cloudflare filtra el tráfico de una parte importante de la web. Publicó una regla nueva en su cortafuegos y, en minutos, los procesadores de todos sus servidores se pusieron al 100 %. La regla contenía una expresión regular que probaba demasiadas combinaciones.',
datos:[['Duración','27 minutos'],['Caída de tráfico','80 %'],['Alcance','Toda la red a la vez'],['Reglas revisadas después','3.868']],
situacion:[
'Mantienes las reglas del cortafuegos. Has escrito una para detectar código malicioso y ha pasado la revisión y las pruebas, que comprueban si detecta lo que debe. Se va a publicar en modo de simulación: cuenta coincidencias y no bloquea a nadie.',
'El sistema permite publicar reglas en todo el mundo en segundos. Tiene sentido, porque un ataque nuevo no espera. Los cambios de programa, en cambio, pasan por varias fases. Esta regla no responde a ninguna emergencia.'],
decide:'¿La publicas de golpe, ya que solo simula? ¿Qué prueba añadirías antes?',
cronologia:{cab:['Hora UTC','Qué ocurre'],filas:[
['13:31','Se aprueba el cambio con la regla.'],
['13:37','Las pruebas automáticas terminan bien.'],
['13:42','La regla se publica en toda la red.'],
['13:45','Suena la primera alerta. Llegan muchas más.'],
['14:00','Se identifica el cortafuegos como origen y se descarta un ataque.'],
['14:07','Se apaga el cortafuegos en todo el mundo.'],
['14:09','El tráfico y los procesadores vuelven a la normalidad.'],
['14:52','Con la causa clara y la regla retirada, se vuelve a encender.']]},
despues:['El equipo tardó en apagarlo porque sus herramientas internas pasaban por la misma red caída y algunas credenciales habían caducado por falta de uso.'],
causa:[
{t:'Volver atrás demasiadas veces',p:[
'La parte dañina de la expresión equivale a `.*.*=.*`. Cada `.*` acepta cualquier cantidad de caracteres. Si el texto no tiene un signo igual, el motor prueba todas las formas de repartirlo entre los dos primeros trozos antes de rendirse.',
'Cloudflare lo midió. Con veinte equis y ningún igual, el motor daba 4.067 pasos. El texto tiene 20 caracteres y el trabajo crece mucho más deprisa que su longitud. Se llama retroceso, y lo tienes en [[13.04]].']},
{t:'Simular también cuesta',p:[
'El modo de simulación no bloqueaba peticiones, pero evaluaba la expresión igual que el modo real. El gasto de procesador era el mismo.']},
{t:'Las protecciones que faltaban',p:[
'Existía un límite de procesador para el cortafuegos. Se había quitado por error unas semanas antes, al reorganizar el código. Las pruebas miraban si la regla acertaba y no cuánto tardaba.']}],
codigo:{t:'Contar los intentos',p:['Este buscador reproduce el reparto de `.*.*=`. La alternativa busca el primer igual y no reparte nada.'],
src:String.raw`def con_retroceso(texto):
    pasos = 0
    n = len(texto)
    for i in range(n, -1, -1):        # primer .*
        for j in range(n, i - 1, -1): # segundo .*
            pasos += 1
            if j < n and texto[j] == "=":
                return True, pasos
    return False, pasos

def lineal(texto):
    pasos = 0
    for letra in texto:
        pasos += 1
        if letra == "=":
            return True, pasos
    return False, pasos

print("equis  retroceso  lineal")
for n in [10, 20, 40, 80, 160]:
    texto = "x" * n
    print(str(n).rjust(5), str(con_retroceso(texto)[1]).rjust(10),
          str(lineal(texto)[1]).rjust(7))
`,
observa:['Al duplicar el texto, los intentos se multiplican casi por cuatro. Nuestro contador prueba solo desde el principio del texto. Un motor real repite el proceso desde cada posición y por eso Cloudflare contó más pasos.']},
ejercicios:[
{p:'¿Cuántos minutos pasaron desde la publicación de la regla hasta la vuelta a la normalidad?',r:27,u:'minutos',pista:'De 13:42 a 14:09.',sol:['18 minutos hasta las 14:00 y 9 más: 27.'],py:'print((14*60+9)-(13*60+42))'},
{p:'En el programa, los intentos con n equis son (n + 1)(n + 2) / 2. ¿Cuántos salen con 1.000 equis?',r:501501,pista:'Sustituye n por 1.000.',sol:['1.001 · 1.002 / 2 = 501.501. La versión lineal necesita 1.000.'],py:'print(1001*1002//2)'},
{p:'¿Cuántos minutos pasaron desde la primera alerta hasta identificar el origen?',r:15,u:'minutos',pista:'13:45 y 14:00.',sol:['15 minutos. Más de la mitad de la caída se fue en saber qué pasaba, y otros 7 en poder apagarlo.'],py:'print(14*60-(13*60+45))'}],
informe:[
'El autor es el director técnico de la empresa. Enumera once factores y solo uno es la expresión regular. Esa lista es lo más útil del documento, porque cada factor eliminado habría evitado o acortado la caída.',
'Los pasos medidos corresponden a un depurador de Perl y a versiones simplificadas de la expresión. Sirven para comparar formas de escribirla. No son una medida de tiempo de sus servidores.'],
cambios:[
['Un motor con garantías','La empresa anunció el paso a motores como re2 o el de Rust, que trabajan en tiempo proporcional al texto porque no retroceden.'],
['Medir el coste en las pruebas','Cada regla se evalúa también por lo que tarda con entradas largas que no coinciden.'],
['Publicar por fases','Las reglas sin urgencia pasan primero por pocos servidores. El camino rápido se reserva para ataques en curso.'],
['Ensayar el apagado','Un botón de emergencia que depende del sistema caído sirve de poco.']],
respuesta:[
'Publicar en simulación reduce un riesgo, el de bloquear a gente legítima. Deja intacto el de consumir recursos. La pregunta útil es qué hace el código nuevo en cada modo y no cómo se llama el modo.',
'La prueba que falta es sencilla: medir el tiempo con textos cada vez más largos que **no** coincidan. Si al duplicar el texto el tiempo se cuadruplica, la regla no sale.',
'Sin emergencia, lo normal es empezar por un centro de datos y esperar unos minutos. La gráfica del procesador lo habría enseñado enseguida.'],
test:[
['¿Cuándo trabaja más la expresión `.*.*=.*`?',['Cuando el texto no contiene ningún signo igual','Cuando el igual es el último carácter','Cuando el texto está vacío'],0,'Para concluir que no hay coincidencia, el motor agota todos los repartos posibles.'],
['¿Por qué el modo de simulación no evitó la caída?',['Evaluaba la expresión con el mismo coste','Bloqueaba todas las peticiones','No llegó a activarse'],0,'Solo cambiaba lo que se hacía con el resultado.'],
['¿Qué característica tienen los motores como re2?',['Su tiempo crece en proporción al texto','Aceptan cualquier expresión de Perl','Guardan las respuestas en disco'],0,'A cambio renuncian a algunas funciones, como las referencias hacia atrás.'],
['¿Qué faltaba en las pruebas automáticas?',['Medir el consumo de procesador','Comprobar que la regla detecta ataques','Una revisión de otra persona'],0,'La regla era correcta en cuanto a resultados. Falló en coste.']],
fichas:['13.04','12.02','18.10','18.06'],
fuentes:[['Cloudflare, detalles de la caída del 2 de julio de 2019 (en inglés)','https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019'],['InfoQ, resumen del incidente','https://www.infoq.com/news/2019/07/waf-causes-outage/']]
})

dato('crowdstrike',{
area:'despliegues',anio:2024,fecha:'19 de julio de 2024',
titulo:'CrowdStrike y el dato número 21',
pregunta:'¿Por qué un archivo de configuración necesita tantas pruebas como un programa?',
resumen:'Un programa de seguridad instalado en empresas de todo el mundo recibió un archivo de datos defectuoso. Como trabajaba dentro del núcleo de Windows, el error bloqueó el ordenador entero. Aeropuertos, hospitales y bancos amanecieron con pantallas azules.',
datos:[['Equipos afectados','8,5 millones, según Microsoft'],['Parte de los equipos Windows','Menos del 1 %'],['Tiempo publicado','78 minutos'],['Campos esperados y recibidos','21 y 20']],
situacion:[
'Tu empresa protege ordenadores de clientes. El programa principal pasa por pruebas largas y los clientes deciden cuándo instalarlo. Los archivos que describen amenazas nuevas van aparte: se envían varias veces al día a todos los equipos, porque retrasarlos deja un hueco a los atacantes.',
'Hoy sale un archivo con una regla nueva. Un validador automático lo da por bueno. El mismo tipo de archivo se publicó en marzo y en abril sin problemas.'],
decide:'¿Lo envías a todos a la vez? Escribe qué cambiarías en el proceso sin perder rapidez ante un ataque.',
cronologia:{cab:['Fecha y hora UTC','Qué ocurre'],filas:[
['Febrero de 2024','La versión 7.11 del programa añade un tipo de regla con 21 campos.'],
['5 de marzo','Supera la prueba de esfuerzo y se publica la primera regla.'],
['8 a 24 de abril','Se publican otras tres. Todas usan un comodín en el campo 21.'],
['19 de julio, 04:09','Se publican dos reglas más. Una exige un valor concreto en el campo 21.'],
['19 de julio, 05:27','Se retira el archivo. Los equipos ya bloqueados no pueden recibir la corrección.'],
['29 de julio','Vuelve a estar en línea cerca del 99 % de los equipos.'],
['6 de agosto','La empresa publica el análisis de causas.']]},
despues:['Muchos equipos se quedaron reiniciándose sin parar. Hubo que arrancarlos uno a uno en modo seguro y borrar el archivo a mano, a veces con la clave de cifrado del disco.'],
causa:[
{t:'Veinte valores para veintiún huecos',p:[
'La definición del tipo de regla pedía 21 campos. El código que la alimentaba entregaba 20. Mientras el campo 21 era un comodín, nadie lo leía. Cuando una regla quiso comparar ese campo, el programa leyó más allá del final de la lista.',
'En un programa corriente, el sistema operativo cierra ese programa. Dentro del núcleo no hay nadie por encima que pueda hacerlo, y Windows se detiene para no estropear nada más. Repasa [[07.01]].']},
{t:'Un validador con el mismo error',p:[
'El validador comprobaba que la regla tuviera 21 campos, como decía la definición. Y los tenía. Nadie comparaba ese número con los 20 valores que llegaban en realidad. Las pruebas también usaban un comodín en el campo 21.']},
{t:'Todos a la vez',p:[
'El programa tenía fases de publicación y los archivos de contenido no. Los clientes que habían elegido ir una versión por detrás recibieron el archivo igual.']}],
codigo:{t:'El campo que nadie leía',p:['Python avisa si te sales de una lista. La función `leer_como_c` imita lo que hace C: devuelve lo que haya después en la memoria.'],
src:String.raw`entradas = ["dato" + str(n) for n in range(1, 21)]   # llegan 20
memoria = entradas + ["DIRECCIÓN NO VÁLIDA"]

def leer_como_c(indice):
    return memoria[indice]

def evaluar(regla, comprobar=False):
    if comprobar and len(regla) > len(entradas):
        return "rechazada: pide " + str(len(regla)) + " y llegan " + str(len(entradas))
    for i, esperado in enumerate(regla):
        if esperado == "*":
            continue              # con comodín no se lee el valor
        valor = leer_como_c(i)
        if valor == "DIRECCIÓN NO VÁLIDA":
            return "BLOQUEO DEL SISTEMA en el campo " + str(i + 1)
        if valor != esperado:
            return "no coincide"
    return "coincide"

abril = ["dato1"] + ["*"] * 20
julio = ["dato1"] + ["*"] * 19 + ["dato21"]

print("Regla de abril:       ", evaluar(abril))
print("Regla de julio:       ", evaluar(julio))
print("Julio, con comprobación:", evaluar(julio, comprobar=True))
`,
observa:['El fallo estaba presente desde febrero y la regla de abril ya tenía 21 campos. Una prueba que solo recorre el camino cómodo no lo encuentra. La comprobación de longitud es de las primeras correcciones que se publicaron.']},
ejercicios:[
{p:'¿Cuántos minutos estuvo publicado el archivo defectuoso?',r:78,u:'minutos',pista:'De 04:09 a 05:27.',sol:['Una hora y 18 minutos: 78.'],py:'print((5*60+27)-(4*60+9))'},
{p:'Si el archivo hubiera ido primero al 1 % de esos 8,5 millones de equipos, ¿cuántos habrían caído?',r:85000,u:'equipos',pista:'Multiplica por 0,01.',sol:['8.500.000 · 0,01 = 85.000. Sigue siendo un incidente grave, pero cien veces menor.'],py:'print(round(8500000*0.01))'},
{p:'Supón que arreglar a mano cada equipo lleva 15 minutos. ¿Cuántas horas de trabajo son los 8,5 millones?',r:2125000,u:'horas',pista:'15 minutos son 0,25 horas.',sol:['8.500.000 · 0,25 = 2.125.000 horas. Los 15 minutos son una suposición nuestra para hacerse una idea.'],py:'print(round(8500000*0.25))'}],
informe:[
'El análisis de la empresa identifica seis hallazgos y su corrección. Afirma que la lectura fuera de límites no permitía a un atacante escribir en memoria y que lo revisaron terceros. Es la parte interesada quien lo cuenta, así que conviene contrastarlo con los análisis externos.',
'Los 8,5 millones son una estimación de Microsoft. Representan menos del 1 % de los equipos con Windows. Un porcentaje pequeño puede paralizar servicios enteros si se concentra en grandes empresas. Las cifras de pérdidas en miles de millones que circularon son estimaciones de aseguradoras y consultoras, y aquí no las usamos.'],
cambios:[
['Tratar los datos como código','Un archivo que cambia el comportamiento necesita pruebas propias, también con valores reales en cada campo.'],
['Publicar en anillos','Primero los equipos de la empresa, después una parte pequeña y luego el resto, con una pausa para mirar si siguen vivos.'],
['Dar control al cliente','Ahora se puede elegir cuándo recibir también estos archivos.'],
['Menos código en el núcleo','Cuanto menos se ejecute ahí, menos cosas pueden bloquear el ordenador. Microsoft y varios fabricantes trabajan en esa dirección.']],
respuesta:[
'Publicar por fases y ser rápido son compatibles. Una primera tanda del 1 % durante diez minutos retrasa poco la protección y basta para ver que los equipos dejan de responder. La señal de vida es más importante que cualquier validador.',
'El segundo cambio es que el programa sobreviva a un archivo malo: comprobar los límites, y si el equipo se reinicia dos veces seguidas, arrancar con el archivo anterior.',
'Los éxitos de marzo y abril dan poca información. Eran reglas con comodín y no pasaban por el código que falló.'],
test:[
['¿Por qué no falló en marzo ni en abril?',['El campo 21 era un comodín y no se leía','Se enviaba a menos equipos','El archivo tenía otro formato'],0,'El defecto ya estaba. Faltaba una regla que pasara por él.'],
['¿Por qué se bloqueó el ordenador entero?',['El programa trabajaba dentro del núcleo','El archivo ocupaba demasiado','Se borró el disco'],0,'Un error de memoria en el núcleo no se puede aislar como el de una aplicación.'],
['¿Por qué no bastó con retirar el archivo?',['Los equipos bloqueados no arrancaban para descargar la corrección','La red de CrowdStrike estaba caída','Los clientes rechazaron la corrección'],0,'Un fallo que impide arrancar corta también el camino de vuelta.'],
['¿Qué comprobaba mal el validador?',['Daba por hecho que llegaban 21 valores','La firma del archivo','La hora de publicación'],0,'Comparaba la regla con la definición. La definición y el código que daba los valores no coincidían.']],
fichas:['07.01','18.10','17.07','11.02'],
fuentes:[['CrowdStrike, análisis de causas del 6 de agosto de 2024 (en inglés)','https://crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf'],['CrowdStrike, informe preliminar con las horas','https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/'],['Microsoft, estimación de equipos afectados','https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/']]
})
