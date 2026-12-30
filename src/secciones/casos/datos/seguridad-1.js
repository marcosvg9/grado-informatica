dato('heartbleed',{
area:'seguridad',anio:2014,fecha:'7 de abril de 2014',
titulo:'Heartbleed y la longitud que nadie comprobó',
pregunta:'¿Qué puede pasar si un servidor se cree el tamaño que le dice un desconocido?',
resumen:'OpenSSL cifra buena parte de las conexiones de internet. Durante dos años, una función secundaria permitió leer trozos de la memoria del servidor sin contraseña y sin dejar rastro en los registros habituales. Bastaba con mentir sobre la longitud de un mensaje.',
datos:[['Identificador','CVE-2014-0160'],['Versiones afectadas','OpenSSL 1.0.1 a 1.0.1f'],['Fuga por petición','Hasta 64 KB'],['Sitios expuestos','17,5 % de los sitios con SSL, según Netcraft']],
situacion:[
'Administras la tienda en línea de una empresa mediana. El 8 de abril lees el aviso: tu versión de OpenSSL está afectada y ya circulan programas que lo demuestran. El atacante puede pedir trozos de 64 KB tantas veces como quiera. En esos trozos puede haber contraseñas, sesiones abiertas o la clave privada del certificado.',
'Instalar la versión 1.0.1g lleva diez minutos. Tus registros no muestran nada raro, pero el ataque no deja huella en ellos. No sabes si alguien lo ha usado antes.'],
decide:'Después de instalar la versión corregida, ¿has terminado? Escribe la lista de pasos en orden.',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['31 de diciembre de 2011','El código del latido entra en el repositorio de OpenSSL tras pasar una revisión.'],
['14 de marzo de 2012','Se publica OpenSSL 1.0.1 con la función activada por defecto.'],
['7 de abril de 2014','Se anuncia el fallo y se publica la versión 1.0.1g.'],
['8 de abril de 2014','Durante unas seis horas alguien extrae datos de la agencia tributaria de Canadá.'],
['14 de abril de 2014','La agencia comunica el robo de unos 900 números de la seguridad social.']]},
despues:['Lo encontraron por separado una persona del equipo de seguridad de Google y la empresa finlandesa Codenomicon, que le puso nombre y logotipo.'],
causa:[
{t:'Un latido',p:[
'La extensión de latido sirve para comprobar que la conexión sigue viva. Un lado manda un mensaje corto con su longitud y el otro lo devuelve igual. Por ejemplo: «hola, 4 letras».',
'El servidor reservaba un hueco del tamaño **anunciado** y copiaba ahí ese número de bytes desde la dirección donde estaba el mensaje. Si decías «hola, 64.000 letras», copiaba las cuatro letras y los 63.996 bytes que hubiera a continuación en la memoria.']},
{t:'Una lectura fuera de límites',p:[
'En C, `memcpy` copia lo que le pides. No sabe dónde acaba tu mensaje. La memoria contigua pertenecía al mismo programa, así que el sistema operativo tampoco protestaba. Es el reverso del desbordamiento clásico: aquí no se escribe de más, se lee de más.']},
{t:'La corrección',p:[
'El arreglo compara la longitud anunciada con la recibida. Un mensaje de latido ocupa 1 byte de tipo, 2 de longitud, los datos y al menos 16 de relleno. Si la suma supera el tamaño real del registro, se descarta sin responder.']}],
codigo:{t:'Un servidor que habla de más',p:['La memoria es una cadena de texto con datos inventados. Cambia la longitud anunciada y después usa la versión corregida.'],
src:String.raw`MENSAJE = "hola"
VECINOS = "|usuario=ana;clave=tejado42|sesion=9f3c|...."
memoria = MENSAJE + VECINOS

def responder(longitud_anunciada):
    return memoria[:longitud_anunciada]

def responder_corregido(tamano_registro, longitud_anunciada):
    # 1 byte de tipo, 2 de longitud y 16 de relleno
    if 1 + 2 + longitud_anunciada + 16 > tamano_registro:
        return None
    return memoria[:longitud_anunciada]

registro = 1 + 2 + len(MENSAJE) + 16
for anunciada in [4, 20, 44]:
    print(anunciada, "sin comprobar:", responder(anunciada))
    print(anunciada, "corregido:    ", responder_corregido(registro, anunciada))
`,
observa:['La comprobación es una línea. Python evita este fallo concreto porque cada cadena conoce su longitud, y aquí lo simulamos juntando todo en una sola. En C esa responsabilidad es tuya, como viste en [[11.02]].']},
ejercicios:[
{p:'Mandas 1 byte de datos y anuncias 65.535. ¿Cuántos bytes ajenos copia el servidor vulnerable?',r:65534,u:'bytes',pista:'Resta los que sí son tuyos.',sol:['65.535 − 1 = 65.534 bytes. El campo de longitud tiene 2 bytes y por eso su máximo es 65.535.'],py:'print(65535-1)'},
{p:'¿Cuántos días pasaron entre la publicación de la versión 1.0.1 y el anuncio del fallo?',r:754,tol:1,u:'días',pista:'Del 14 de marzo de 2012 al 7 de abril de 2014.',sol:['Dos años son 730 días y del 14 de marzo al 7 de abril hay 24 más: 754 días.'],py:'from datetime import date\nprint((date(2014,4,7)-date(2012,3,14)).days)'},
{p:'Un atacante hace 10 peticiones por segundo y recibe 64 KB en cada una. ¿Cuántos MB obtiene en una hora? Usa 1 MB = 1.000 KB.',r:2304,u:'MB',pista:'Una hora tiene 3.600 segundos.',sol:['10 · 64 · 3.600 = 2.304.000 KB, 2.304 MB. No elige qué trozo le toca, pero puede insistir.'],py:'print(10*64*3600/1000)'}],
informe:[
'El fallo y su corrección se pueden comprobar en el código, así que la causa no admite discusión. El alcance sí. El 17,5 % de Netcraft cuenta los sitios con SSL que tenían la función activada, cerca de medio millón de certificados. No cuenta ataques.',
'Tampoco se sabe cuántas veces se aprovechó antes de abril de 2014. Hubo acusaciones contra la NSA, que las negó. Los registros normales no guardaban estos mensajes, así que «no vemos nada» no equivale a «no pasó nada».'],
cambios:[
['Renovar claves','La alerta del gobierno de EE. UU. pedía generar claves nuevas **después** de instalar la corrección. Hacerlo antes expone también las nuevas.'],
['Secreto hacia delante','Con claves de sesión temporales, robar la clave privada no permite descifrar conversaciones antiguas.'],
['Financiación','Una pieza que usaba medio internet dependía de muy pocas personas. Varias empresas crearon un fondo para sostener proyectos así.'],
['Pruebas con entradas hostiles','Las pruebas aleatorias, o fuzzing, junto a detectores de memoria encuentran esta clase de error con rapidez.']],
respuesta:[
'Instalar la corrección cierra la puerta. Falta suponer que alguien ya entró. Un orden sensato es: actualizar y reiniciar todos los servicios que cargan la biblioteca, generar una clave privada nueva, pedir otro certificado, revocar el anterior, cerrar las sesiones abiertas y, al final, pedir a la gente que cambie su contraseña.',
'El orden importa. Si pides las contraseñas nuevas antes de actualizar, las pones al alcance del mismo fallo.',
'También se valora que expliques lo que no sabes. Un aviso honrado diría que no hay indicios de uso y que, con este fallo, la falta de indicios prueba poco.'],
test:[
['¿Cuál fue el error?',['Usar la longitud anunciada sin compararla con la recibida','Un algoritmo de cifrado débil','Una contraseña por defecto'],0,'El cifrado funcionaba. Falló la gestión de memoria del programa que lo aplicaba.'],
['¿Por qué se generan las claves nuevas después de actualizar?',['Un servidor sin corregir puede filtrar también las nuevas','La versión antigua no permite crear claves','Los certificados tardan en caducar'],0,'Mientras el fallo siga activo, todo lo que pase por la memoria está expuesto.'],
['¿Qué permite afirmar un registro sin rastros del ataque?',['Muy poco, porque el ataque no se registraba','Que nadie lo aprovechó','Que solo se filtraron datos sin importancia'],0,'La ausencia de pruebas solo informa si el sistema habría dejado pruebas.'],
['¿Qué diferencia hay entre una lectura y una escritura fuera de límites?',['La lectura revela datos y la escritura puede alterar el programa','La lectura detiene siempre el programa','Son dos nombres del mismo fallo'],0,'En Heartbleed el programa seguía funcionando con normalidad, y por eso pasó inadvertido.']],
fichas:['11.02','19.08','19.07','26.09'],
fuentes:[['Alerta TA14-098A de la agencia de ciberseguridad de EE. UU.','https://www.cisa.gov/ncas/alerts/TA14-098A'],['Aviso de seguridad de OpenSSL del 7 de abril de 2014','https://wiki.openssl.org/index.php/SECADV_20140407'],['Netcraft, medio millón de sitios vulnerables','https://netcraft.com/blog/half-a-million-widely-trusted-websites-vulnerable-to-heartbleed-bug'],['CTV News, los 900 números robados en Canadá','https://www.ctvnews.ca/canada/cra-says-900-social-insurance-numbers-taken-in-heartbleed-exploit-1.1774708']]
})

dato('log4shell',{
area:'seguridad',anio:2021,fecha:'10 de diciembre de 2021',
titulo:'Log4Shell y el mensaje que se ejecutaba',
pregunta:'¿Cómo puede ser peligroso escribir en un registro lo que ha tecleado un usuario?',
resumen:'Log4j es una biblioteca de Java que apunta mensajes en un registro. Una función poco usada buscaba instrucciones dentro del propio texto y podía descargar y ejecutar código de otro servidor. Estaba en miles de productos y muchas empresas no sabían que la tenían.',
datos:[['Identificador','CVE-2021-44228'],['Gravedad','10,0 sobre 10'],['Función añadida','18 de julio de 2013'],['Aviso privado a Apache','24 de noviembre de 2021']],
situacion:[
'Es viernes 10 de diciembre de 2021. Diriges la parte técnica de una empresa con 60 aplicaciones, la mitad compradas a terceros. Se acaba de publicar un fallo de gravedad 10 en Log4j y ya hay gente explorando internet para aprovecharlo.',
'Tus programadores dicen que solo dos aplicaciones declaran Log4j como dependencia. Los proveedores aún no responden. Apagar la web de ventas en diciembre cuesta mucho dinero.'],
decide:'¿Qué haces en las primeras cuatro horas? Piensa también en cómo averiguarías qué aplicaciones llevan la biblioteca dentro.',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['Julio de 2013','Una persona de la comunidad propone añadir búsquedas JNDI y el equipo las incorpora a la versión 2.0-beta9.'],
['24 de noviembre de 2021','Un ingeniero de Alibaba Cloud avisa a la fundación Apache.'],
['1 de diciembre','Primer uso conocido, compatible con pruebas del propio fallo.'],
['9 de diciembre','El fallo se comenta en público. Apache adelanta la publicación.'],
['10 de diciembre','Sale la versión 2.15.0 y se publica CVE-2021-44228.'],
['14 a 28 de diciembre','Salen 2.16.0, 2.17.0 y 2.17.1 para corregir otros problemas encontrados después.'],
['11 de julio de 2022','La junta de revisión de EE. UU., la CSRB, publica su informe.']]},
despues:['Quien instaló la 2.15.0 el primer día tuvo que volver a actualizar varias veces ese mismo mes.'],
causa:[
{t:'Datos que se tratan como instrucciones',p:[
'Log4j sustituía expresiones entre `${` y `}` dentro del mensaje. Es cómodo para escribir la versión de Java en cada línea. El problema es que también lo hacía con el texto que venía de fuera. Si registras el nombre que ha escrito un visitante, ese visitante escribe en tu plantilla.',
'Una de esas expresiones, `jndi`, consultaba un directorio en la red. Con una dirección controlada por el atacante, la respuesta podía terminar en código ejecutado dentro del servidor. Es la misma familia que la inyección SQL y que la inyección de instrucciones en modelos de lenguaje de [[27.10]].']},
{t:'Dependencias de dependencias',p:[
'Muchas aplicaciones no pedían Log4j. Pedían otra biblioteca que lo llevaba dentro, a veces empaquetado en un archivo dentro de otro. Por eso la respuesta «solo lo usan dos» casi nunca era cierta.']},
{t:'Ocho años a la vista',p:[
'El código era público desde 2013. La junta concluyó que una revisión hecha por alguien con experiencia en seguridad habría podido encontrar la función, y que el equipo, voluntario, no tenía recursos para hacerla.']}],
codigo:{t:'Una plantilla demasiado servicial',p:['Este registro de juguete sustituye expresiones y no se conecta a ningún sitio. La búsqueda peligrosa solo escribe un aviso.'],
src:[
'def buscar(expresion):',
'    tipo, _, resto = expresion.partition(":")',
'    if tipo == "java":',
'        return "Java 17"',
'    if tipo == "jndi":',
'        return "[SE DESCARGARÍA CÓDIGO DE " + resto + "]"',
'    return "?"',
'',
'def expandir(texto):',
'    inicio = texto.find("${")',
'    while inicio >= 0:',
'        fin = texto.find("}", inicio)',
'        if fin < 0:',
'            break',
'        texto = texto[:inicio] + buscar(texto[inicio + 2:fin]) + texto[fin + 1:]',
'        inicio = texto.find("${")',
'    return texto',
'',
'def registrar_mal(plantilla, dato):',
'    return expandir(plantilla.replace("{}", dato))',
'',
'def registrar_bien(plantilla, dato):',
'    return expandir(plantilla).replace("{}", dato)',
'',
'PLANTILLA = "[${java:version}] Entra {}"',
'for nombre in ["Ana", "${jndi:servidor-ajeno/x}"]:',
'    print("mal: ", registrar_mal(PLANTILLA, nombre))',
'    print("bien:", registrar_bien(PLANTILLA, nombre))'].join('\n'),
observa:['Las dos funciones hacen lo mismo con nombres normales. Cambia el orden: la buena expande la plantilla que has escrito tú y después coloca el dato sin interpretarlo. Una prueba con «Ana» no distingue una de otra.']},
ejercicios:[
{p:'¿Cuántos días pasaron entre el aviso privado a Apache y la publicación de la versión 2.15.0?',r:16,u:'días',pista:'Del 24 de noviembre al 10 de diciembre.',sol:['Seis días hasta el 30 de noviembre y diez de diciembre: 16.'],py:'from datetime import date\nprint((date(2021,12,10)-date(2021,11,24)).days)'},
{p:'Un departamento federal dedicó 33.000 horas a responder. Con 1.760 horas de trabajo al año, ¿a cuántas personas ocuparía un año entero? Da un decimal.',r:18.8,tol:0.06,u:'personas',pista:'Divide las horas.',sol:['33.000 / 1.760 = 18,75 personas durante un año, para un solo departamento.'],py:'print(33000/1760)'},
{p:'Tu aplicación declara 12 bibliotecas y cada una trae otras 8 distintas. ¿Cuántas bibliotecas llevas en total?',r:108,pista:'Suma las que declaras y las que traen ellas.',sol:['12 + 12 · 8 = 108. El 89 % no aparece en tu lista de dependencias directas.'],py:'print(12+12*8)'}],
informe:[
'La CSRB entrevistó a empresas, gobiernos y a la propia Apache. Dice que no conoce ataques importantes a infraestructuras críticas basados en este fallo y que el aprovechamiento fue menor de lo que muchos esperaban. Añade que ninguna fuente lo mide bien.',
'Llama a Log4j «vulnerabilidad endémica» y calcula que seguirá en sistemas en uso una década o más. Es una previsión de expertos, no una medición. Sobre los rumores de sanciones de China a Alibaba, la junta reconoce que no pudo comprobarlos.'],
cambios:[
['Inventario de componentes','La lista de materiales de software, o SBOM, dice qué lleva dentro cada producto. Sirve para responder en minutos a la pregunta de aquel viernes.'],
['Funciones peligrosas apagadas','Log4j 2.16.0 desactivó JNDI por defecto. Una función que casi nadie usa no debería venir encendida.'],
['Salida a internet limitada','Un servidor que no puede abrir conexiones libres hacia fuera corta esta cadena aunque la biblioteca siga siendo vulnerable.'],
['Apoyo a quien mantiene','La junta pide invertir en los proyectos abiertos de los que todos dependen.']],
respuesta:[
'En las primeras horas se trabaja en paralelo. Un grupo busca la biblioteca en los archivos desplegados, incluidos los empaquetados, y no se fía de las listas declaradas. Otro limita las conexiones de salida de los servidores y pone reglas en el cortafuegos de aplicaciones, que ayudan aunque se puedan esquivar.',
'Actualiza primero lo que recibe texto de internet. Para los productos comprados, pregunta por escrito y, si no contestan, aíslalos. Apagar la tienda se reserva para el caso en que no puedas ni corregir ni aislar.',
'Falta un paso que se olvida: buscar señales de entrada desde el 1 de diciembre. Corregir hoy no expulsa a quien entró ayer.'],
test:[
['¿Qué tienen en común Log4Shell y una inyección SQL?',['Un dato ajeno se interpreta como instrucción','Las dos necesitan una contraseña robada','Las dos solo afectan a bases de datos'],0,'La defensa también se parece: mantener separados el texto de la orden y los datos.'],
['¿Por qué era difícil saber si estabas afectado?',['La biblioteca venía dentro de otras dependencias','Log4j cambiaba de nombre en cada versión','Solo afectaba a programas sin registro'],0,'Las dependencias indirectas no se ven en la lista que escribe tu equipo.'],
['¿Qué medida reduce el daño incluso sin actualizar?',['Limitar las conexiones de salida del servidor','Guardar los registros en otro disco','Cambiar el idioma de los mensajes'],0,'El ataque necesitaba que el servidor consultara una dirección externa.'],
['Según la CSRB, ¿qué se sabe de los ataques a infraestructuras críticas?',['No le constaba ninguno importante cuando escribió el informe','Hubo cientos confirmados','Es imposible que ocurran'],0,'Es una afirmación sobre lo que la junta conocía en julio de 2022, con los límites que ella misma señala.']],
fichas:['19.08','19.09','29.02','27.10'],
fuentes:[['CSRB, revisión del suceso de Log4j, 11 de julio de 2022 (en inglés)','https://www.cisa.gov/sites/default/files/publications/CSRB-Report-on-Log4-July-11-2022_508.pdf'],['Resumen de conclusiones de la CSRB','https://www.cisa.gov/sites/default/files/publications/CSRB-Log4J-Key-Findings-and-Recommendations-Summary-508c.pdf']]
})
