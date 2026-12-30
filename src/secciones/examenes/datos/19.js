dato('19',{
test:[
['19.01','Un atacante no puede leer nada, pero deja una web de venta de entradas sin responder el día del estreno. ¿Qué propiedad ataca?',['Disponibilidad','Confidencialidad','Integridad','Autenticidad'],'En STRIDE es la denegación de servicio. No hace falta robar datos para causar un daño grave.'],
['19.01','Un empleado borra registros y dice que no fue él. No hay forma de comprobarlo. ¿Qué amenaza de STRIDE falta tratar?',['Repudio','Suplantación','Elevación de privilegios','Revelación de información'],'Se responde con registros fiables ligados a cuentas personales, que quien actúa no pueda modificar.'],
['19.02','Publicas datos de salud sin nombres y con código postal, fecha de nacimiento y sexo. ¿Qué riesgo queda?',['Cruzar esos campos con otra lista y reconocer a personas','Ninguno, porque son datos anónimos','Que alguien modifique los datos originales y los vuelva a publicar','Que el archivo pierda precisión'],'Esa combinación suele ser casi única. Se agrupan edades y zonas o no se publican filas individuales.'],
['19.02','Una app de linterna pide acceso a los contactos. ¿Qué principio incumple?',['Minimización de datos','Portabilidad','Exactitud','Plazo de conservación'],'Solo se pueden pedir los datos necesarios para la finalidad.'],
['19.03','Un atacante prueba en tu web millones de parejas de correo y contraseña robadas a otra empresa. ¿Qué lo frena mejor?',['Un segundo factor y comprobar contraseñas filtradas','Obligar a usar símbolos','Cambiar la dirección del formulario de acceso cada semana','Pedir la contraseña dos veces'],'Las parejas funcionan porque la gente repite contraseñas. Los símbolos no ayudan si la contraseña ya se conoce.'],
['19.03','Un usuario recibe 30 avisos de «¿eres tú?» a las tres de la mañana y acepta uno para que pare. ¿Qué mejora lo evita?',['Pedir que escriba el número que se ve en la pantalla','Enviar los avisos por correo y con diez minutos de separación','Mandar el aviso por correo','Alargar la contraseña'],'Quien no está iniciando sesión no conoce el número. Una clave de acceso evita el problema por completo.'],
['19.04','Una API devuelve 403 para documentos ajenos que existen y 404 para los que no. ¿Qué filtra?',['Qué documentos existen','El contenido de los documentos','La contraseña del dueño','Nada'],'Probando números se averigua cuáles existen. Se suele responder 404 en ambos casos.'],
['19.04','Un becario cambia de departamento cuatro veces y conserva todos los permisos. ¿Qué proceso falta?',['Revisar permisos y retirar los que sobran','Dar permisos solo a quienes administran los servidores','Cambiar su contraseña cada mes','Crear un rol por persona'],'Los permisos se acumulan. El mínimo privilegio exige quitar además de dar.'],
['19.05','Cifras cada bloque de una imagen por separado con la misma clave (modo ECB). ¿Qué se ve?',['La silueta de la imagen','Ruido sin forma','La imagen con otros colores exactos','Una imagen en negro'],'Los bloques iguales dan cifrados iguales, así que se conservan las zonas uniformes. Se usa un modo autenticado como AES-GCM.'],
['19.05','Dos equipos sin secretos previos quieren una clave común por una red vigilada. ¿Qué usan?',['Un intercambio Diffie-Hellman con autenticación','AES con una clave enviada antes sin cifrar','Un hash de la hora actual','Base64 en los dos sentidos'],'Quien escucha ve los valores públicos y no puede obtener la clave. Sin autenticar, alguien podría colocarse en medio.'],
['19.06','¿Qué firma en realidad un programa al firmar un archivo de 2 GB?',['El hash del archivo','El archivo completo bloque a bloque','El nombre y el tamaño','La clave pública del receptor'],'El hash es corto y cambia con cualquier modificación. Por eso la función hash tiene que resistir colisiones.'],
['19.06','La clave privada de un servidor web se filtra y el certificado caduca dentro de 60 días. ¿Qué haces?',['Revocar el certificado y emitir otro con clave nueva','Esperar a que caduque','Renovar el certificado con la misma clave y avisar a los usuarios','Cambiar el nombre del dominio'],'Quien tiene la clave puede hacerse pasar por el servidor. Renovar con la misma clave no arregla nada.'],
['19.07','Un programa lee la clave de una variable de entorno y la escribe en el registro al arrancar. ¿Qué has conseguido?',['Que la clave esté en todos los sitios donde llegan los registros','Que la clave quede protegida por los permisos del sistema operativo','Que solo el administrador la vea','Que la clave se renueve en cada arranque'],'Los registros se copian, se guardan mucho tiempo y los lee mucha gente. Los secretos se ocultan antes de escribir.'],
['19.07','Un sistema de integración necesita publicar en la nube. ¿Qué opción es más segura?',['Una identidad temporal que la nube concede al trabajo','Una clave permanente guardada en el repositorio privado','La clave personal de una compañera','Una clave en un documento compartido'],'La credencial dura minutos y va ligada a ese trabajo. No hay nada permanente que robar.'],
['19.08','Una función descarga la imagen de la dirección que da el usuario, y alguien escribe `http://169.254.169.254/`. ¿Qué busca?',['Que el servidor lea un servicio interno por él','Que el servidor descargue una imagen muy grande','Que el navegador ejecute JavaScript','Que la base de datos borre una tabla'],'Es SSRF: el servidor hace la petición desde dentro. Esa dirección da los metadatos de la máquina en muchas nubes.'],
['19.08','Subes a `/fotos/` archivos con el nombre que manda el usuario, y uno se llama `../../config.py`. ¿Qué haces?',['Generar tú el nombre y comprobar la carpeta final','Rechazar los nombres que contengan más de un punto','Quitar la extensión del archivo','Escapar el nombre para HTML'],'El nombre permite salir de la carpeta. Con un nombre propio, el del usuario queda solo como dato.'],
['19.09','Un equipo tiene malware y todavía está encendido. ¿Por qué no conviene apagarlo sin pensar?',['Se pierde lo que hay en memoria, útil para investigar','El malware se borra y no se puede estudiar el disco','Al encenderlo se propaga más deprisa','El sistema operativo pierde la licencia'],'Suele bastar con aislarlo de la red. En memoria puede haber claves, conexiones y procesos.'],
['19.09','Tras un incidente, el informe concluye que «Juan se equivocó». ¿Qué falta?',['Qué permitió que un error de una persona causara el daño','El nombre de quien contrató a Juan','La sanción correspondiente','La lista de aciertos de Juan'],'Buscar culpables hace que la gente oculte fallos. Lo útil es cambiar el sistema para que no se repita.'],
['19.10','Un ataque cifra el servidor y también las copias, que estaban en una carpeta conectada. ¿Qué regla habría ayudado?',['Tener una copia fuera de línea o que no se pueda modificar','Hacer copias cada hora en la misma carpeta y conservar las últimas','Comprimir las copias','Guardar las copias con otro nombre'],'La regla 3-2-1 pide 3 copias, en 2 medios y 1 fuera. Hoy se añade que una sea inalterable.'],
['19.10','La copia completa es del domingo y hay una diferencial cada noche. El fallo es el jueves por la mañana. ¿Qué restauras?',['La del domingo y la diferencial del miércoles','La del domingo y las tres diferenciales','Solo la diferencial del miércoles','La del domingo y la del lunes'],'Cada diferencial contiene todo lo cambiado desde la completa. Con incrementales harían falta todas.']
],
problemas:[
{f:'19.03',p:'Una contraseña se forma con 5 palabras al azar de una lista de 2.048. ¿Cuántos bits de entropía tiene?',r:55,u:'bits',sol:'Cada palabra aporta log_{2} 2.048 = 11 bits, y 5 · 11 = 55.',py:'from math import log2\nprint(int(5*log2(2048)))'},
{f:'19.09',p:'De 100.000 accesos, 20 son ataques. Un detector avisa del 90 % de los ataques y del 1 % de los accesos normales. ¿Qué porcentaje de los avisos son ataques? Redondea a un decimal.',r:1.8,tol:0.05,u:'%',sol:'18 avisos buenos y 999,8 falsos: 18 / 1.017,8 = 1,8 %.',py:'print(round(100*18/(18+.01*99980),1))'},
{f:'19.10',p:'El último respaldo es de las 02:00. El fallo ocurre a las 09:30 y el servicio vuelve a las 13:00. ¿Cuántas horas de datos se han perdido?',r:7.5,tol:0.001,u:'horas',sol:'De las 02:00 a las 09:30 hay 7,5 horas. Las 3,5 horas hasta las 13:00 son tiempo de recuperación.',py:'print(9.5-2)'},
{f:'19.05',p:'En un Diffie-Hellman de juguete p = 23 y g = 5. Ana elige 6 y Beto 15. ¿Cuál es la clave común?',r:2,sol:'Beto envía 5^{15} mód 23 = 19, y Ana calcula 19^{6} mód 23 = 2.',py:'print(pow(pow(5,15,23),6,23))'},
{f:'19.02',p:'Una tabla tiene estos grupos de filas con los mismos cuasiidentificadores: 8, 5, 12, 3 y 6. ¿Qué valor de k cumple?',r:3,sol:'k es el tamaño del grupo más pequeño.',py:'print(min(8,5,12,3,6))'},
{f:'19.03',p:'Un código de 6 cifras admite 5 intentos cada 30 segundos y cambia cada 30. ¿Qué probabilidad, en porcentaje, tiene un atacante de acertar en una hora? Redondea a dos decimales.',r:0.06,tol:0.005,u:'%',sol:'Son 120 periodos con 5 intentos: 600 oportunidades de 1 en 1.000.000, un 0,06 %.',py:'print(round(100*(1-(1-5e-6)**120),2))'}
],
programas:[
{ficha:'19.03',t:'Limitar los intentos',p:['Escribe `filtrar(intentos, maximo, ventana)`. `intentos` es una lista de pares (segundo, usuario) ordenada por tiempo. Se admite un intento si ese usuario tiene menos de `maximo` admitidos en los últimos `ventana` segundos.','Un intento admitido en el segundo a cuenta mientras `t - a < ventana`. Los rechazados no cuentan. Devuelve una lista de booleanos.'],plantilla:String.raw`def filtrar(intentos, maximo, ventana):
    return [True for i in intentos]
`,solucion:String.raw`def filtrar(intentos, maximo, ventana):
    admitidos = {}
    salida = []
    for t, usuario in intentos:
        recientes = [a for a in admitidos.get(usuario, []) if t - a < ventana]
        pasa = len(recientes) < maximo
        if pasa:
            recientes.append(t)
        admitidos[usuario] = recientes
        salida.append(pasa)
    return salida
`,casos:[['filtrar([(0, "a"), (1, "a"), (2, "a"), (10, "a")], 2, 10)','[True, True, False, True]'],['filtrar([(0, "a"), (0, "b"), (1, "a")], 1, 5)','[True, True, False]'],['filtrar([], 3, 10)','[]'],['filtrar([(0, "a"), (4, "a"), (5, "a")], 1, 5)','[True, False, True]'],['filtrar([(0, "a"), (1, "b"), (2, "a"), (3, "b")], 2, 100)','[True, True, True, True]']],comentario:'La ventana se mueve con cada intento, así que no hay un instante en que se reinicie la cuenta para todos. En un sistema real también se limita por dirección de origen.'},
{ficha:'19.04',t:'Permisos por rol con herencia',p:['`roles` asocia cada rol con un par (permisos, roles de los que hereda). Escribe `puede(roles, rol, permiso)`, que dice si un rol tiene un permiso, propio o heredado a cualquier nivel.','Un rol que no existe no tiene permisos. Puede haber ciclos por error y la función no debe quedarse bloqueada.'],plantilla:String.raw`def puede(roles, rol, permiso):
    return False

R = {
    "lector": (["leer"], []),
    "editor": (["escribir"], ["lector"]),
    "jefa": (["borrar"], ["editor"]),
    "x": ([], ["y"]),
    "y": (["raro"], ["x"]),
}
`,solucion:String.raw`def puede(roles, rol, permiso):
    vistos = set()
    pendientes = [rol]
    while pendientes:
        r = pendientes.pop()
        if r in vistos or r not in roles:
            continue
        vistos.add(r)
        permisos, padres = roles[r]
        if permiso in permisos:
            return True
        pendientes.extend(padres)
    return False

R = {
    "lector": (["leer"], []),
    "editor": (["escribir"], ["lector"]),
    "jefa": (["borrar"], ["editor"]),
    "x": ([], ["y"]),
    "y": (["raro"], ["x"]),
}
`,casos:[['puede(R, "jefa", "leer")','True'],['puede(R, "lector", "escribir")','False'],['puede(R, "x", "raro")','True'],['puede(R, "x", "leer")','False'],['puede(R, "nadie", "leer")','False'],['puede(R, "editor", "borrar")','False']],comentario:'Recorrer la herencia es recorrer un grafo. El conjunto de vistos evita el ciclo, y ante cualquier duda la respuesta es negar.'}
]})
