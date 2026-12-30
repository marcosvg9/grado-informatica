// Bloque 19 · Ciberseguridad y criptografía
ampliar('19.01',{
minutos:60,
clave:'Antes de proteger un sistema hay que decidir qué proteges, de quién y en qué orden. Un modelo de amenazas convierte la preocupación difusa en una lista concreta de fallos posibles, con una respuesta y un responsable para cada uno.',
objetivos:['Dibujar un diagrama de flujo de datos con sus fronteras de confianza.','Recorrer el diagrama con STRIDE para encontrar amenazas.','Ordenar las amenazas por riesgo y elegir una respuesta.','Comprobar si las medidas cubren lo que encontraste.'],
requiere:['08.08','17.01'],
abre:['19.04','19.08','19.09'],
desarrollo:[
{t:'Cuatro preguntas para empezar',p:[
'Imagina la web de una carrera popular. Guarda nombres, dorsales, teléfonos y pagos. Si preguntas «¿es segura?», nadie puede contestar. Si preguntas «¿puede un corredor ver el teléfono de otro cambiando un número en la dirección?», la respuesta es sí o no y se puede comprobar.',
'Modelar amenazas consiste en llegar a preguntas como la segunda. El método más extendido se resume en cuatro:',
{lista:['**¿En qué estamos trabajando?** Un dibujo del sistema y de los datos que se mueven.','**¿Qué puede salir mal?** Una lista de amenazas.','**¿Qué vamos a hacer?** Una respuesta para cada una.','**¿Lo hemos hecho bien?** Una revisión con pruebas.']},
'Se hace pronto, cuando cambiar el diseño cuesta una conversación, y se repite cuando el sistema cambia. Una sesión de una hora con un dibujo en la pizarra ya da resultados.']},
{t:'El dibujo: datos y fronteras de confianza',p:[
'Un **diagrama de flujo de datos** usa cuatro piezas: entidades externas (el corredor, la pasarela de pago), procesos (tu servidor), almacenes (la base de datos) y flujos entre ellos.',
'Después se marcan las **fronteras de confianza**, las líneas donde cambia quién controla los datos. Entre el navegador y tu servidor hay una: todo lo que llega del navegador lo ha podido escribir cualquiera. Entre tu servidor y la pasarela de pago hay otra.',
{figura:faGrafo({alto:210,dirigido:true,radio:26,titulo:'Diagrama de flujo: corredor, web, base de datos y pasarela de pago',nodos:{C:[70,100],W:[250,100],B:[430,45],P:[430,160]},aristas:[['C','W','inscripción'],['W','B','guardar'],['W','P','cobrar']],etiquetas:{C:'Corredor',W:'Web',B:'Datos',P:'Pagos'}}),pie:'Hay fronteras entre C y W y entre W y P. La base de datos está en tu zona.'},
'Los flujos que cruzan una frontera merecen la primera mirada. Ahí es donde alguien de fuera puede enviar algo inesperado o leer lo que no le toca.']},
{t:'STRIDE: seis tipos de problema',p:[
'Para no depender de la inspiración se recorre el dibujo con una lista fija. **STRIDE** es la más conocida y toma su nombre de las iniciales en inglés.',
{tabla:{cab:['Tipo','Qué se rompe','En la web de la carrera'],filas:[['Suplantación (S)','Autenticidad','Alguien entra con la cuenta de otra persona'],['Manipulación (T)','Integridad','Se cambia el precio en el formulario'],['Repudio (R)','Trazabilidad','Un corredor niega haber cancelado y no hay registro'],['Divulgación (I)','Confidencialidad','Se listan teléfonos ajenos'],['Denegación de servicio (D)','Disponibilidad','Miles de inscripciones falsas tumban la web'],['Elevación de privilegios (E)','Autorización','Un voluntario se convierte en administrador']]}},
'No todos los tipos encajan en todas las piezas. Un flujo de datos se puede leer, alterar o cortar. Un proceso puede sufrir los seis.']},
{t:'Ordenar por riesgo y responder',p:[
'La lista saldrá larga. Para ordenarla se estima la **probabilidad** y el **impacto**, por ejemplo de 1 a 5, y se multiplican. Los números no son medidas exactas. Sirven para comparar unas amenazas con otras y para que el equipo discuta con criterio.',
{lista:['**Mitigar:** reducir la probabilidad o el impacto con un control.','**Eliminar:** quitar la función o el dato que crea el problema.','**Transferir:** dejar los pagos en manos de una pasarela especializada, o contratar un seguro.','**Aceptar:** dejarlo como está, por escrito y con el nombre de quien lo decide.']},
{nota:'Eliminar suele ser la respuesta más barata. Si no guardas el DNI, nadie te lo puede robar.'}]}
],
formal:[
{n:'Riesgo cualitativo',f:'riesgo = probabilidad × impacto',d:'Con escalas de 1 a 5 da un valor entre 1 y 25. Solo sirve para ordenar, no para sumar riesgos.'},
{n:'Pérdida anual esperada',f:'PAE = pérdida por incidente × incidentes al año',d:'Traduce el riesgo a dinero cuando hay datos para estimarlo.'},
{n:'Valor de un control',f:'valor = PAE_{antes} − PAE_{después} − coste anual del control',d:'Si sale negativo, el control cuesta más que lo que evita, salvo que haya una obligación legal o personas en riesgo.'},
{n:'Riesgo residual',f:'el que queda después de aplicar los controles',d:'Nunca es cero. Alguien con autoridad tiene que aceptarlo.'}],
ejemplo:{t:'Tres amenazas para la web de la carrera',p:[
'El equipo ha encontrado tres amenazas y tiene tiempo para una este mes.',
{pasos:[
['Describe cada amenaza como una frase completa','Quién hace qué y con qué efecto: «Un corredor cambia el número de inscripción en la dirección y ve los datos de otro».'],
['Puntúa antes','Probabilidad e impacto de 1 a 5, comentados en voz alta. Si dos personas dan 1 y 5, falta información.'],
['Piensa un control y puntúa después','El control puede bajar la probabilidad, el impacto o los dos.'],
['Elige por lo que baja el riesgo','Mira la diferencia y no solo el valor inicial.']]}],
traza:{cab:['Amenaza','Antes','Control','Después','Baja'],filas:[['Ver datos ajenos','5 × 4 = 20','Comprobar el dueño en el servidor','1 × 4 = 4','16'],['Inscripciones falsas en masa','3 × 3 = 9','Límite por dirección y correo verificado','2 × 2 = 4','5'],['Robo de la base de datos','2 × 5 = 10','Borrar teléfonos tras la carrera','2 × 3 = 6','4']]},
fin:['La primera gana con claridad: es muy probable, porque basta con editar una dirección, y el arreglo es una condición en el servidor.','Fíjate en la tercera. El control no evita el robo. Reduce lo que se llevan.']},
codigo:[{t:'Una lista de amenazas que se ordena sola',p:['El programa calcula el riesgo antes y después de cada control y ordena por la reducción conseguida por cada día de trabajo.'],
src:String.raw`# nombre, (prob, impacto) antes, (prob, impacto) después, días de trabajo
amenazas = [
    ("Ver datos ajenos",       (5, 4), (1, 4), 1),
    ("Inscripciones en masa",  (3, 3), (2, 2), 2),
    ("Robo de la base",        (2, 5), (2, 3), 1),
    ("Cambiar el precio",      (4, 3), (1, 3), 1),
]

def riesgo(par):
    return par[0] * par[1]

filas = []
for nombre, antes, despues, dias in amenazas:
    baja = riesgo(antes) - riesgo(despues)
    filas.append((baja / dias, nombre, riesgo(antes), riesgo(despues)))

filas.sort(reverse=True)
print(f"{'Amenaza':<24}{'antes':>6}{'queda':>6}{'baja/día':>10}")
for valor, nombre, a, d in filas:
    print(f"{nombre:<24}{a:>6}{d:>6}{valor:>10.1f}")

pendientes = [n for v, n, a, d in filas if d >= 6]
print("Riesgo residual de 6 o más:", pendientes)`,
observa:['Cambia los días de la primera amenaza a 8. Baja de puesto aunque siga siendo la más grave. Decide tú si ese orden te convence: el riesgo muy alto suele ir primero aunque cueste más.']}],
ejercicios:[
{p:'Usas STRIDE por elemento: 2 tipos por cada entidad externa, 6 por proceso, 4 por almacén y 3 por flujo. ¿Cuántas casillas revisas en un diagrama con 2 entidades, 1 proceso, 2 almacenes y 5 flujos?',r:33,u:'casillas',pista:'Multiplica cada número de piezas por sus tipos y suma.',sol:'2 × 2 + 1 × 6 + 2 × 4 + 5 × 3 = 4 + 6 + 8 + 15 = 33. Los flujos aportan casi la mitad del trabajo.',py:'print(2*2+1*6+2*4+5*3)'},
{p:'Un incidente cuesta 15.000 euros y se espera uno cada 5 años. Un control de 900 euros al año lo reduce a uno cada 20 años. ¿Qué valor anual tiene el control?',r:1350,u:'euros',pista:'Calcula la pérdida anual esperada antes y después.',sol:'Antes, 15.000 / 5 = 3.000 euros al año. Después, 15.000 / 20 = 750. Se evitan 2.250 y se pagan 900, así que quedan 1.350.',py:'print(15000/5-15000/20-900)'},
{p:'Una amenaza tiene probabilidad 4 e impacto 5. Un control deja la probabilidad en 2 y no toca el impacto. ¿Qué riesgo residual queda?',r:10,pista:'El residual se calcula con los valores posteriores al control.',sol:'2 × 5 = 10. Partía de 20, así que se ha reducido a la mitad y sigue siendo medio.',py:'print(2*5)'}],
reto:{t:'Los flujos que cruzan una frontera',p:['Completa `cruzan(flujos, zona)`. `flujos` es una lista de parejas (origen, destino) y `zona` un diccionario que dice en qué zona de confianza está cada pieza. Devuelve, en el mismo orden, los flujos cuyos extremos están en zonas distintas. Una pieza que no aparece en `zona` se trata como `"externa"`.'],
plantilla:String.raw`def cruzan(flujos, zona):
    # Compara la zona del origen con la del destino
    pass`,
solucion:String.raw`def cruzan(flujos, zona):
    salida = []
    for a, b in flujos:
        if zona.get(a, "externa") != zona.get(b, "externa"):
            salida.append((a, b))
    return salida`,
casos:[['cruzan([("navegador", "web"), ("web", "bd")], {"web": "propia", "bd": "propia"})','[("navegador", "web")]'],['cruzan([], {"web": "propia"})','[]'],['cruzan([("a", "b")], {})','[]'],['cruzan([("web", "pagos"), ("pagos", "web")], {"web": "propia"})','[("web", "pagos"), ("pagos", "web")]'],['cruzan([("web", "bd")], {"web": "publica", "bd": "privada"})','[("web", "bd")]']],
comentario:'Tratar lo desconocido como externo es la opción prudente. Si te equivocas, revisas un flujo de más.'},
practica:['En un equipo, el modelo de amenazas suele ser un documento corto junto al código: el dibujo, una tabla de amenazas y el enlace a la tarea de cada control. Se revisa cuando una función nueva añade un dato, un tercero o un tipo de usuario.','También sirve para decir que no con argumentos. Si alguien propone guardar la fecha de nacimiento completa cuando basta con la categoría de edad, el modelo muestra qué amenaza nueva crea.','La cuarta pregunta es la que más se olvida. Cada control debería tener una prueba automática. Para «ver datos ajenos», una prueba que pide la inscripción de otro usuario y espera un rechazo.'],
errores:[
['Empezar por las soluciones','Poner un cortafuegos o cifrar «por si acaso» sin saber contra qué protege deja huecos. Primero el dibujo y las amenazas.'],
['Pensar solo en atacantes muy sofisticados','La mayoría de los fallos se explotan con técnicas corrientes: contraseñas reutilizadas, direcciones editadas a mano o copias olvidadas en público.'],
['Tomar la puntuación como una medida','Un riesgo de 20 no es el doble de grave que uno de 10. Las escalas ordenan y ayudan a hablar.'],
['Hacerlo una sola vez','El modelo describe el sistema del día en que se dibujó. Un cambio en los flujos puede invalidarlo.']],
test:[
['¿Qué es una frontera de confianza?',['El punto donde cambia quién controla los datos','El cortafuegos que separa la empresa de internet','El máximo de permisos que tiene un usuario'],0,'Al cruzarla, los datos vienen de alguien en quien no puedes confiar igual. Un cortafuegos puede estar ahí, pero no la define.'],
['Un usuario cambia el precio en el formulario antes de enviarlo. ¿Qué tipo de STRIDE es?',['Suplantación','Manipulación','Repudio'],1,'Altera un dato en tránsito. La respuesta es calcular el precio en el servidor y no aceptar el que llega.'],
['Dejas de guardar el DNI de los corredores. ¿Qué respuesta al riesgo es?',['Aceptar','Transferir','Eliminar'],2,'Desaparece el dato y con él todas las amenazas que dependían de tenerlo.'],
['¿Para qué sirve multiplicar probabilidad por impacto?',['Para ordenar las amenazas','Para calcular la pérdida en euros','Para demostrar que el sistema es seguro'],0,'Es una comparación con escalas estimadas. No da euros ni garantías.'],
['¿Cuándo conviene repetir el modelo?',['Solo después de sufrir un incidente','Cuando cambian los flujos, los datos o los usuarios','Cuando cambia el equipo que lo hizo'],1,'El modelo depende del diseño. Si el diseño cambia, hay que volver a mirar.']],
fuentes:[['OWASP · Threat Modeling Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html'],['OWASP · Threat Modeling (inglés)','https://owasp.org/www-community/Threat_Modeling'],['Shostack · The Four Question Framework (inglés, PDF)','https://shostack.org/files/papers/The_Four_Question_Framework.pdf']]
})

ampliar('19.02',{
minutos:60,
clave:'El dato que no recoges no se filtra, no caduca y no hay que protegerlo. Minimizar es pedir solo lo necesario para un fin concreto, reducir su detalle, limitar quién lo ve y borrarlo cuando el fin termina.',
objetivos:['Justificar cada campo de un formulario con un fin concreto.','Distinguir datos anónimos de datos seudonimizados.','Detectar combinaciones de campos que identifican a una persona.','Definir plazos de conservación que se puedan ejecutar.'],
requiere:['01.10','19.01'],
abre:['19.04','19.10','20.02','24.08'],
desarrollo:[
{t:'Empieza por el fin, no por el campo',p:[
'Un formulario de inscripción pide nombre, correo, teléfono, DNI, fecha de nacimiento, dirección y talla de camiseta. Pregunta por cada campo: ¿qué dejaría de funcionar si no lo tuvieras?',
'El correo hace falta para enviar el dorsal. La talla, para encargar camisetas. La fecha de nacimiento se usa para asignar categoría, y para eso basta con el año. La dirección postal no se usa para nada: estaba porque el formulario se copió de otro.',
'El Reglamento General de Protección de Datos recoge esta idea en su artículo 5: los datos deben ser adecuados, pertinentes y limitados a lo necesario para los fines. También exige fines determinados y un plazo de conservación limitado.',
{nota:'Un **dato personal** es cualquier información sobre una persona identificada o identificable. Un identificador interno, una matrícula o una dirección IP pueden serlo.'}]},
{t:'Cuatro maneras de reducir',p:[
{tabla:{cab:['Técnica','Antes','Después'],filas:[['No recoger','Dirección postal','Nada'],['Generalizar','14/03/1991','Categoría sénior'],['Separar','Nombre y tiempo juntos','Dos tablas con accesos distintos'],['Borrar a tiempo','Teléfonos de hace tres años','Se eliminan 30 días después de la carrera']]}},
'Se pueden combinar. Los tiempos de la carrera se pueden publicar para siempre con dorsal y categoría, mientras que el teléfono de emergencia desaparece al mes.']},
{t:'Seudonimizar no es anonimizar',p:[
'Cambias los nombres por códigos y guardas aparte la tabla que los relaciona. Eso es **seudonimizar**: reduce el riesgo, pero quien tenga la tabla puede volver atrás. Para el reglamento sigue siendo dato personal.',
'**Anonimizar** es que nadie pueda volver a la persona con medios razonables. Es mucho más difícil de lo que parece. Aplicar un hash al DNI no anonimiza: hay unos cien millones de números posibles y un ordenador los prueba todos en poco tiempo.',
'El problema mayor son las combinaciones. Un estudio de Latanya Sweeney con datos del censo de 1990 estimó que el 87 % de la población de Estados Unidos quedaba identificada por la combinación de código postal de cinco cifras, fecha de nacimiento y sexo. Ninguno de los tres campos es un nombre.']},
{t:'Medir el riesgo con k-anonimato',p:[
'Los campos que no identifican solos pero sí juntos se llaman **cuasiidentificadores**. Agrupa las filas que comparten los mismos valores en ellos. Si el grupo más pequeño tiene k filas, la tabla cumple **k-anonimato**: cada persona se confunde con al menos otras k − 1.',
'Para aumentar k se generaliza (edad por tramos, código postal con dos cifras) o se suprimen filas raras. Cada paso quita utilidad, así que se busca el punto en que el análisis todavía sirve.',
'El método tiene límites. Si las cinco personas de un grupo tienen la misma lesión, saber que alguien está en el grupo revela su lesión. Por eso k alto no basta como garantía.']}
],
formal:[
{n:'Minimización',f:'campo recogido ⇒ existe un fin declarado que lo necesita',d:'Si no puedes escribir el fin en una línea, el campo sobra.'},
{n:'Clase de equivalencia',f:'filas con los mismos valores en los cuasiidentificadores',d:'Es el grupo de personas que un observador no puede distinguir con esos campos.'},
{n:'k-anonimato',f:'k = mín { tamaño de cada clase }',d:'Una sola fila única deja k = 1, aunque las demás estén muy agrupadas.'},
{n:'Conservación',f:'fecha de borrado = fin del uso + plazo justificado',d:'Hay plazos que impone la ley, como los de facturación. Esos datos se bloquean y se guardan solo para eso.'}],
ejemplo:{t:'Publicar los participantes sin señalar a nadie',p:[
'Quieres dar a una universidad los datos de seis corredores con lesiones: edad, código postal y tipo de lesión. Los nombres ya no están.',
{pasos:[
['Busca los cuasiidentificadores','Edad y código postal. Un vecino que conozca a alguien de 41 años en 28013 puede encontrarlo.'],
['Cuenta las clases','Con los valores exactos, cada fila es distinta. Entonces k = 1.'],
['Generaliza la edad en tramos de diez años','Mejora algo, pero los códigos postales siguen separando.'],
['Deja solo las dos primeras cifras del código postal','Ahora hay dos grupos de tres personas.']]}],
traza:{cab:['Versión de la tabla','Clases','Grupo menor (k)'],filas:[['Edad y código exactos','6','1'],['Tramo de edad y código exacto','4','1'],['Tramo de edad y provincia','2','3']]},
fin:['Con k = 3, cada fila se confunde con otras dos. El estudio pierde el barrio y conserva la provincia, que era lo que necesitaba.','Falta mirar la columna de lesión: si las tres personas de un grupo tienen la misma, el dato sensible se deduce igualmente.']},
codigo:[{t:'Calcula k y mejora la tabla',p:['Los datos son inventados. El programa mide k con tres niveles de detalle y avisa si un grupo comparte la misma lesión.'],
src:String.raw`filas = [
    (41, "28013", "rodilla"), (44, "28013", "tobillo"), (47, "28020", "rodilla"),
    (31, "46001", "tobillo"), (35, "46001", "tobillo"), (38, "46022", "tobillo"),
]

def tramo(edad):
    base = edad // 10 * 10
    return f"{base}-{base + 9}"

versiones = [
    ("exacta",          lambda e, c: (e, c)),
    ("tramo de edad",   lambda e, c: (tramo(e), c)),
    ("tramo y provincia", lambda e, c: (tramo(e), c[:2])),
]

for nombre, clave in versiones:
    grupos = {}
    for edad, cp, lesion in filas:
        grupos.setdefault(clave(edad, cp), []).append(lesion)
    k = min(len(g) for g in grupos.values())
    print(f"{nombre:<18} clases={len(grupos)}  k={k}")
    for g, lesiones in sorted(grupos.items()):
        if len(lesiones) > 1 and len(set(lesiones)) == 1:
            print("   ojo:", g, "comparte la lesión", lesiones[0])`,
observa:['El último grupo tiene k = 3 y aun así revela la lesión de todos. Cambia una de sus lesiones por «rodilla» y el aviso desaparece.']}],
ejercicios:[
{p:'Una tabla tiene clases de tamaño 12, 7, 3, 9 y 3. ¿Qué k cumple?',r:3,pista:'Manda el grupo más pequeño.',sol:'El mínimo es 3. Los grupos grandes no compensan a los pequeños.',py:'print(min(12,7,3,9,3))'},
{p:'Un formulario recoge 9 campos de 40.000 personas. Quitas 4 campos que nadie usa. ¿Cuántos valores personales dejas de guardar?',r:160000,u:'valores',pista:'Multiplica los campos eliminados por las personas.',sol:'4 × 40.000 = 160.000 valores que ya no hay que proteger, copiar ni borrar.',py:'print(4*40000)'},
{p:'Un ordenador calcula 50 millones de hashes por segundo. ¿Cuántos segundos tarda en probar los 100 millones de números de un DNI de ocho cifras?',r:2,u:'segundos',pista:'Divide las posibilidades entre la velocidad.',sol:['100 millones / 50 millones por segundo = 2 segundos.','La letra no añade seguridad porque se calcula a partir del número. Por eso un hash simple del DNI no anonimiza.'],py:'print(100e6/50e6)'}],
reto:{t:'Qué filas toca borrar',p:['Completa `a_borrar(registros, hoy, plazos)`. Cada registro es `(id, tipo, dia_fin)`, con los días como números enteros. `plazos` indica cuántos días se conserva cada tipo después del fin. Devuelve los id de los registros cuyo plazo ya se ha superado, en el mismo orden. Si un tipo no tiene plazo definido, no lo borres.'],
plantilla:String.raw`def a_borrar(registros, hoy, plazos):
    # Un registro se borra si hoy > dia_fin + plazo
    pass`,
solucion:String.raw`def a_borrar(registros, hoy, plazos):
    ids = []
    for ident, tipo, fin in registros:
        if tipo in plazos and hoy > fin + plazos[tipo]:
            ids.append(ident)
    return ids`,
casos:[['a_borrar([(1, "telefono", 10), (2, "factura", 10)], 50, {"telefono": 30, "factura": 2000})','[1]'],['a_borrar([(1, "telefono", 10)], 40, {"telefono": 30})','[]'],['a_borrar([(1, "telefono", 10)], 41, {"telefono": 30})','[1]'],['a_borrar([(7, "foto", 0)], 999, {"telefono": 30})','[]'],['a_borrar([], 5, {})','[]']],
comentario:'Un tipo sin plazo es un fallo de la política, no una razón para borrar a ciegas. En un sistema real convendría avisar además de no borrar.'},
practica:['Las bases de datos reales no son el único sitio donde viven los datos. Mira también registros, copias de seguridad, hojas exportadas, correos y entornos de prueba. Un plazo de borrado que solo toca la tabla principal deja copias por todas partes.','Los entornos de desarrollo deberían usar datos inventados. Copiar la base real «para probar» multiplica las personas y equipos que pueden perderla.','Lleva un registro simple con cada tipo de dato, su fin, quién accede, a quién se envía y cuándo se borra. Además de ayudarte a cumplir, responde en minutos a la pregunta «¿qué tenemos de esta persona?».'],
errores:[
['Guardar «por si acaso»','Sin un fin concreto no hay justificación. Los datos acumulados aumentan el daño de una filtración y rara vez se usan.'],
['Creer que quitar el nombre anonimiza','Edad, código postal y fecha pueden identificar a alguien. Mide las combinaciones antes de publicar.'],
['Confiar en el hash de un dato con pocos valores','Teléfonos, DNI o matrículas se pueden probar uno a uno. El hash oculta el valor a simple vista y poco más.'],
['Pedir consentimiento para todo','El consentimiento es una de varias bases legales y no arregla una recogida excesiva. Minimizar sigue siendo obligatorio.']],
test:[
['Cambias nombres por códigos y guardas la tabla de equivalencias. ¿Qué has hecho?',['Anonimizar','Seudonimizar','Agregar los datos'],1,'Existe información adicional que permite volver a la persona. Sigue siendo dato personal.'],
['Solo necesitas saber si el corredor es mayor de edad. ¿Qué guardas?',['La fecha de nacimiento completa','Una copia del DNI con la foto tapada','Que es mayor de edad: sí o no'],2,'Es el dato con menos detalle que cumple el fin.'],
['Una tabla tiene 1.000 filas y una de ellas es única en sus cuasiidentificadores. ¿Cuánto vale k?',['1','999','1.000'],0,'k es el tamaño de la clase más pequeña.'],
['¿Qué limita el k-anonimato?',['Que no se puede aplicar a columnas de texto','Que el grupo puede compartir el dato sensible','Que obliga a cifrar antes de agrupar'],1,'Si todo el grupo tiene el mismo valor sensible, pertenecer al grupo lo revela.'],
['¿Dónde debe aplicarse un plazo de borrado?',['Solo en la base principal de producción','En la base, exportaciones, registros y copias','En los datos sin cifrar'],1,'Las copias olvidadas contienen los mismos datos y suelen estar menos vigiladas.']],
fuentes:[['EUR-Lex · Reglamento General de Protección de Datos','https://eur-lex.europa.eu/eli/reg/2016/679/spa'],['Comité Europeo de Protección de Datos · Protección desde el diseño y por defecto (PDF)','https://www.edpb.europa.eu/system/files/2021-04/edpb_guidelines_201904_dataprotection_by_design_and_by_default_v2.0_es.pdf'],['Sweeney · Simple Demographics Often Identify People Uniquely (inglés)','https://kilthub.cmu.edu/articles/journal_contribution/Simple_Demographics_Often_Identify_People_Uniquely/6625769']]
})

ampliar('19.03',{
minutos:60,
clave:'Una contraseña robada no debería bastar para entrar. La autenticación multifactor pide pruebas de naturaleza distinta, como algo que sabes y algo que tienes. No todos los segundos factores protegen igual: solo algunos resisten una página falsa.',
objetivos:['Distinguir factores de repeticiones del mismo factor.','Explicar cómo se calcula un código temporal TOTP.','Comparar SMS, códigos temporales, avisos y claves de acceso.','Diseñar la recuperación de la cuenta sin abrir una puerta trasera.'],
requiere:['08.08','19.01'],
abre:['19.04','19.07'],
desarrollo:[
{t:'Qué cuenta como factor',p:[
'Los factores se agrupan en tres tipos: algo que **sabes** (una contraseña, un PIN), algo que **tienes** (un móvil, una llave física) y algo que **eres** (una huella, la cara).',
'Pedir contraseña y además el nombre de tu primera mascota son dos cosas que sabes. Quien engaña a la persona para que escriba una puede pedirle la otra. Sigue siendo un solo factor. La ganancia aparece cuando el atacante tiene que superar dos obstáculos distintos.',
'La recomendación actual del NIST estadounidense sobre contraseñas va en contra de costumbres antiguas: longitud antes que símbolos obligatorios, sin cambios periódicos salvo sospecha de robo, y al menos 15 caracteres si la contraseña es el único factor.']},
{t:'Cómo funciona un código de seis cifras',p:[
'Al activar la aplicación escaneas un QR. Contiene un **secreto** que a partir de ese momento conocen tu móvil y el servidor. El código no viaja por la red hasta que lo escribes.',
{pasos:[
['Cuenta intervalos','Los dos lados dividen los segundos transcurridos desde el 1 de enero de 1970 entre 30 y se quedan con la parte entera.'],
['Combina con el secreto','Calculan un HMAC, un resumen que depende del secreto y del número de intervalo.'],
['Recorta','Del resumen se extrae un entero y se toma el resto al dividir entre 1.000.000. Salen seis cifras.'],
['Compara','El servidor suele aceptar también el intervalo anterior, por si el reloj va algo desfasado o tardas en escribir.']]},
'Este método se llama **TOTP** y está descrito en el RFC 6238. Protege frente a contraseñas filtradas. No protege frente a una web falsa que te pide el código y lo usa en el momento.']},
{t:'Resistir la suplantación de página',p:[
'En el ataque más común, un mensaje lleva a una copia de la web. Escribes contraseña y código, y el atacante los reenvía a la web real en segundos. Da igual que el código caduque pronto.',
'Las **claves de acceso** (passkeys) y las llaves físicas usan otro mecanismo. El dispositivo guarda una clave privada para cada web y firma un reto que incluye el dominio real. En `carrera-falsa.example` no hay clave que usar y la firma no serviría en el sitio verdadero. No depende de que la persona se fije en la dirección.',
{tabla:{cab:['Método','Contraseña filtrada','Página falsa','Debilidad principal'],filas:[['SMS','Protege','No protege','Duplicado de la tarjeta SIM'],['TOTP','Protege','No protege','El código se puede reenviar'],['Aviso en el móvil','Protege','No por sí solo','Aceptar por cansancio'],['Clave de acceso o llave','Protege','Protege','Perder el dispositivo sin otro registrado']]}},
'Un SMS sigue siendo mejor que solo contraseña. El orden de la tabla sirve para decidir qué ofrecer por defecto y qué exigir a los administradores.']},
{t:'La recuperación también es una puerta',p:[
'Si alguien puede quitar el segundo factor contestando a un correo, la seguridad real de la cuenta es la de ese correo. El atacante elegirá siempre el camino más débil.',
{lista:['Invita a registrar dos métodos desde el principio.','Entrega códigos de recuperación de un solo uso y guárdalos en el servidor como si fueran contraseñas, resumidos.','Avisa por los canales ya registrados cuando se cambie un factor.','Limita los intentos. Un código de seis cifras tiene un millón de valores, y sin límite se pueden probar.']}]}
],
formal:[
{n:'Intervalo',f:'T = ⌊(t − t_{0}) / X⌋, con X = 30 s y t_{0} = 0',d:'t es el tiempo Unix. Todos los relojes del mundo calculan el mismo T, sin zonas horarias.'},
{n:'Código',f:'TOTP = recorte(HMAC(secreto, T)) mod 10^{6}',d:'El recorte toma 31 bits de una posición que indica el propio resumen.'},
{n:'Adivinar al azar',f:'P(acertar) = 1 − (1 − v/10^{6})^{n} ≈ n·v / 10^{6}',d:'Con v códigos válidos a la vez y n intentos. La aproximación vale si el resultado es pequeño.'},
{n:'Resistencia a la suplantación',f:'respuesta = firma(clave del dominio, reto ‖ dominio)',d:'El dominio lo pone el navegador, no la persona. Una respuesta obtenida en otro dominio no se acepta.'}],
ejemplo:{t:'El instante 59',p:[
'El RFC 6238 publica valores de prueba. Con el secreto `12345678901234567890` y t = 59 segundos, el código de ocho cifras es 94287082. Con seis cifras se toman las últimas: 287082.',
{pasos:[
['Calcula el intervalo','59 / 30 = 1,96. La parte entera es 1. Con t = 60 ya sería 2, así que el código cambia un segundo después.'],
['Mira qué acepta el servidor','Si admite el intervalo actual y el anterior, el código del intervalo 1 vale desde t = 30 hasta t = 89.'],
['Calcula el azar','Hay 2 códigos válidos entre un millón en cada momento.']]}],
traza:{cab:['t (segundos)','Intervalo','¿Se acepta el código del intervalo 1?'],filas:[['29','0','No, aún no existe'],['30','1','Sí'],['59','1','Sí'],['60','2','Sí, por el margen de un intervalo'],['89','2','Sí, último segundo'],['90','3','No']]},
fin:['El margen mejora la comodidad y dobla el tiempo útil de un código robado. Además, el servidor debe rechazar un código que ya se usó, aunque siga dentro del plazo.']},
codigo:[{t:'Un TOTP completo y comprobado',p:['La biblioteca estándar de Python trae `hmac`, pero el intérprete de esta página no. Por eso el programa incluye SHA-1 escrito a mano. Está para que veas el proceso entero. En un proyecto real usa siempre la biblioteca.'],
src:String.raw`M = 2 ** 32

def rota(x, n):
    x = x % M
    return x * 2 ** n % M + x // 2 ** (32 - n)

def sha1(m):
    m = list(m)
    bits = len(m) * 8
    m.append(128)
    while len(m) % 64 != 56:
        m.append(0)
    m += [bits // 256 ** i % 256 for i in range(7, -1, -1)]
    h = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0]
    for b in range(0, len(m), 64):
        w = [m[b+i]<<24 | m[b+i+1]<<16 | m[b+i+2]<<8 | m[b+i+3] for i in range(0, 64, 4)]
        for i in range(16, 80):
            w.append(rota(w[i-3] ^ w[i-8] ^ w[i-14] ^ w[i-16], 1))
        a, b2, c, d, e = h
        for i in range(80):
            if i < 20:
                f, k = (b2 & c) | ((b2 ^ 0xffffffff) & d), 0x5a827999
            elif i < 40:
                f, k = b2 ^ c ^ d, 0x6ed9eba1
            elif i < 60:
                f, k = (b2 & c) | (b2 & d) | (c & d), 0x8f1bbcdc
            else:
                f, k = b2 ^ c ^ d, 0xca62c1d6
            nuevo = (rota(a, 5) + f + e + k + w[i]) % M
            a, b2, c, d, e = nuevo, a, rota(b2, 30), c, d
        h = [(x + y) % M for x, y in zip(h, [a, b2, c, d, e])]
    return [x // 2 ** s % 256 for x in h for s in (24, 16, 8, 0)]

def hmac_sha1(clave, datos):
    clave = clave + [0] * (64 - len(clave))
    dentro = sha1([x ^ 0x36 for x in clave] + datos)
    return sha1([x ^ 0x5c for x in clave] + dentro)

def totp(secreto, t, cifras=6):
    n = t // 30
    datos = [n // 256 ** i % 256 for i in range(7, -1, -1)]
    r = hmac_sha1([ord(c) for c in secreto], datos)
    p = r[19] & 15
    v = (r[p] & 127) << 24 | r[p+1] << 16 | r[p+2] << 8 | r[p+3]
    return str(v % 10 ** cifras).zfill(cifras)

secreto = "12345678901234567890"
print("t=59, 8 cifras:", totp(secreto, 59, 8), "(el RFC da 94287082)")
for t in [29, 30, 59, 60]:
    print(f"t={t:<3} intervalo {t // 30}  código {totp(secreto, t)}")`,
observa:['Los tiempos 30 y 59 dan el mismo código y 60 da otro. Cambia una letra del secreto y todos los códigos cambian.']}],
ejercicios:[
{p:'¿Qué número de intervalo corresponde a t = 1.000 segundos con intervalos de 30?',r:33,pista:'Quédate con la parte entera de la división.',sol:'1.000 / 30 = 33,33. El intervalo es el 33 y dura hasta t = 1.019.',py:'print(1000//30)'},
{p:'Un servidor acepta 2 códigos a la vez y permite 5 intentos antes de bloquear. ¿Qué probabilidad, en tanto por millón, hay de acertar al azar? Usa la aproximación.',r:10,u:'por millón',tol:0.01,pista:'Multiplica intentos por códigos válidos.',sol:'5 × 2 / 1.000.000 = 10 por millón. Con 100.000 intentos sin límite sería cerca del 18 %.',py:'print(round((1-(1-2e-6)**5)*1e6,3))'},
{p:'Un código se genera al empezar su intervalo de 30 segundos y el servidor acepta el actual y los 2 anteriores. ¿Cuántos segundos se puede usar?',r:90,u:'segundos',pista:'Suma su propio intervalo y los dos siguientes.',sol:'Es válido durante su intervalo y mientras sea el anterior o el de dos atrás: 3 × 30 = 90 segundos.',py:'print(sum(1 for t in range(0,300) if 0<=t//30-0<=2))'}],
reto:{t:'Verificar sin aceptar repeticiones',p:['Completa `aceptar(codigo, validos, usados)`. `validos` relaciona cada código admitido ahora con su intervalo y `usados` es un conjunto de intervalos ya gastados. Si el código es válido y su intervalo no se ha usado, añade el intervalo a `usados` y devuelve `True`. En otro caso devuelve `False` sin cambiar nada.'],
plantilla:String.raw`def aceptar(codigo, validos, usados):
    # Comprueba, marca como usado y responde
    pass`,
solucion:String.raw`def aceptar(codigo, validos, usados):
    if codigo not in validos:
        return False
    intervalo = validos[codigo]
    if intervalo in usados:
        return False
    usados.add(intervalo)
    return True`,
casos:[['aceptar("287082", {"287082": 1, "359152": 2}, set())','True'],['aceptar("000000", {"287082": 1}, set())','False'],['aceptar("287082", {"287082": 1}, {1})','False'],['(lambda u: [aceptar("5", {"5": 9}, u), aceptar("5", {"5": 9}, u), sorted(u)])(set())','[True, False, [9]]'],['(lambda u: [aceptar("x", {"5": 9}, u), len(u)])(set())','[False, 0]']],
comentario:'Sin esta memoria, quien mire por encima del hombro podría reutilizar el código durante el resto del plazo.'},
practica:['Si montas un servicio pequeño, usa un proveedor de identidad o la autenticación de tu framework. Implementar sesiones, recuperación y límites desde cero lleva semanas y los fallos se descubren tarde.','Empieza exigiendo el segundo factor a quien puede hacer más daño: administradores, cuentas de la nube, correo, repositorio y registro del dominio. Quien controla el correo o el dominio puede recuperar casi todo lo demás.','Para tus cuentas personales, un gestor de contraseñas y claves de acceso donde se admitan cubren la mayor parte del riesgo. Registra un segundo dispositivo y guarda los códigos de recuperación fuera del móvil.'],
errores:[
['Llamar dos factores a dos contraseñas','Dos cosas que sabes caen con el mismo engaño. Hay que mezclar tipos.'],
['Creer que el código temporal frena una web falsa','El atacante lo reenvía dentro del mismo intervalo. Para eso hacen falta métodos ligados al dominio.'],
['Dejar la recuperación sin proteger','Un restablecimiento por correo que elimina el segundo factor lo deja sin efecto.'],
['Guardar el secreto TOTP como si no fuera sensible','Quien lo lee puede generar todos los códigos futuros. Se guarda cifrado y no aparece en registros.']],
test:[
['¿Cuál de estas combinaciones usa dos factores?',['Contraseña y PIN','Contraseña y llave física','Huella dactilar y cara'],1,'Algo que sabes y algo que tienes. Las otras parejas repiten tipo.'],
['¿Qué necesita el móvil para generar un código TOTP?',['Una conexión a internet','El secreto y la hora','Cobertura para recibir el SMS'],1,'Lo calcula en local. Funciona en modo avión si el reloj está bien.'],
['¿Por qué una clave de acceso resiste una página falsa?',['Porque caduca a los 30 segundos','Porque la contraseña viaja cifrada','Porque la firma está ligada al dominio real'],2,'En otro dominio no hay clave que coincida y la respuesta no serviría.'],
['Según las recomendaciones actuales del NIST, ¿cuándo se obliga a cambiar una contraseña?',['Cada 90 días, aunque no haya ningún incidente','Si hay indicios de que se ha comprometido','Cada vez que se entra desde otro equipo'],1,'Los cambios periódicos llevan a variaciones previsibles.'],
['¿Por qué hay que limitar los intentos de un código de seis cifras?',['Porque el código dura varias horas','Porque solo hay un millón de valores','Porque cada intento fallido acorta el código'],1,'Es un espacio pequeño. Sin límite, un programa puede probar una parte importante.']],
fuentes:[['OWASP · Multifactor Authentication Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html'],['NIST SP 800-63B-4 · Autenticadores (inglés)','https://pages.nist.gov/800-63-4/sp800-63b/authenticators'],['RFC 6238 · TOTP (inglés)','https://www.rfc-editor.org/rfc/rfc6238'],['FIDO Alliance · Cómo funciona FIDO (inglés)','https://fidoalliance.org/how-fido-works']]
})

ampliar('19.04',{
minutos:55,
clave:'Saber quién eres no dice qué puedes hacer. El control de acceso responde en cada petición a una pregunta: ¿esta identidad puede hacer esta acción sobre este objeto? Si ninguna regla lo permite, la respuesta es no.',
objetivos:['Separar autenticación y autorización.','Diseñar permisos por roles y por propiedad del objeto.','Aplicar mínimo privilegio y denegación por defecto.','Escribir pruebas que detecten accesos indebidos.'],
requiere:['07.10','19.01','19.03'],
abre:['19.07','19.08'],
desarrollo:[
{t:'Dos preguntas distintas',p:[
'La **autenticación** comprueba quién hace la petición. La **autorización** decide si puede hacer lo que pide. Una sesión iniciada solo responde a la primera.',
'El fallo clásico es una dirección como `/inscripciones/1042`. Ana ve la suya, cambia el número a 1043 y aparece la de Luis. El servidor comprobó que Ana había entrado y olvidó preguntar si la 1043 era suya. Se conoce como **referencia directa insegura a objetos**.',
'La lista OWASP Top 10 de 2025 coloca el control de acceso roto en primer lugar, igual que la de 2021. Es un fallo frecuente porque cada función nueva necesita su propia comprobación y basta con olvidar una.']},
{t:'Roles, atributos y propiedad',p:[
'Con **roles** (RBAC) asignas permisos a papeles y personas a papeles. «Voluntario» puede leer dorsales. «Tesorería» puede ver pagos. Cuando alguien cambia de puesto, cambias su papel y no treinta permisos sueltos.',
'Los roles no bastan para reglas como «cada corredor ve solo su inscripción». Ahí se comparan **atributos** (ABAC): el dueño del objeto, el departamento, la hora o el estado del documento.',
'Casi todos los sistemas combinan los dos. El rol dice qué tipo de acción puedes hacer y el atributo sobre qué objetos.',
{tabla:{cab:['Rol','Leer inscripción','Editar inscripción','Ver pagos'],filas:[['Corredor','Solo la suya','Solo la suya','Solo los suyos'],['Voluntario','Todas, sin teléfono','No','No'],['Tesorería','Todas','No','Todos'],['Administración','Todas','Todas','Todos']]}}]},
{t:'Denegar por defecto y dar lo mínimo',p:[
'Hay dos formas de escribir las reglas. Puedes listar lo prohibido y permitir el resto, o listar lo permitido y negar el resto. Con la primera, una acción nueva queda abierta hasta que alguien se acuerda. Con la segunda, queda cerrada y el fallo se nota enseguida porque alguien no puede trabajar.',
'El **mínimo privilegio** es dar solo el acceso necesario y solo durante el tiempo necesario. Vale para personas y para programas: si la web solo consulta resultados, su usuario de base de datos no debería poder borrar tablas.',
{nota:'Los permisos se acumulan. Alguien pasa por tres equipos y conserva los accesos de los tres. Una revisión periódica con el responsable de cada área los limpia.'}]},
{t:'Dónde se comprueba',p:[
'La comprobación va en el **servidor**, en cada petición y junto al acceso al dato. Ocultar un botón mejora la interfaz, pero cualquiera puede enviar la petición sin usar tu página.',
'Conviene centralizar la decisión en una función o un componente. Si la regla está copiada en veinte rutas, tarde o temprano una se queda atrás.',
'Una forma sólida es incluir la condición en la propia consulta: `SELECT … WHERE id = ? AND corredor_id = ?`. Si no es suya, no hay fila. Responder «no encontrado» evita además confirmar que ese número existe.']}
],
formal:[
{n:'Decisión de acceso',f:'permitir(s, a, o) ⇔ existe una regla que autoriza a s la acción a sobre o',d:'s es el sujeto, a la acción y o el objeto. Sin regla, se niega.'},
{n:'Roles',f:'permisos(s) = ⋃ permisos(r) para cada rol r de s',d:'Con varios roles los permisos se unen. Por eso acumular roles es peligroso.'},
{n:'Prioridad de la denegación',f:'permitido = (alguna regla permite) ∧ ¬(alguna regla niega)',d:'Muchos sistemas en la nube usan esta norma: una negación explícita gana siempre.'},
{n:'Separación de funciones',f:'solicitante(o) ≠ aprobador(o)',d:'Quien pide un pago no puede aprobarlo, aunque tenga los dos roles.'}],
ejemplo:{t:'Cuatro peticiones en la web de la carrera',p:[
'Reglas: un corredor lee y edita su inscripción. Tesorería lee todas. Nadie edita una inscripción cerrada.',
{pasos:[
['Mira el rol','¿Tiene el rol permiso para esa acción en general?'],
['Mira el objeto','Si el permiso es «solo la suya», compara el dueño.'],
['Aplica las negaciones','El estado cerrado impide editar, incluso al dueño.']]}],
traza:{cab:['Petición','Rol','Objeto','Resultado'],filas:[['Ana lee la 1042','Corredor: solo la suya','Dueña: Ana','Permitir'],['Ana lee la 1043','Corredor: solo la suya','Dueño: Luis','Denegar'],['Marta, de tesorería, lee la 1043','Puede leer todas','Sin condición','Permitir'],['Ana edita la 1042, ya cerrada','Corredor: solo la suya','Cerrada','Denegar'],['Marta borra la 1042','No hay regla de borrado','Sin importancia','Denegar']]},
fin:['La última fila se deniega sin que nadie haya escrito «tesorería no puede borrar». Eso es denegar por defecto.']},
codigo:[{t:'Un punto único de decisión',p:['Las reglas están en datos y la función `puede` las aplica. La segunda parte recorre todas las combinaciones, que es la forma de descubrir permisos que nadie quería dar.'],
src:String.raw`REGLAS = {
    ("corredor", "leer"): "propia",
    ("corredor", "editar"): "propia",
    ("tesoreria", "leer"): "todas",
    ("admin", "leer"): "todas",
    ("admin", "editar"): "todas",
}

def puede(usuario, accion, ficha):
    if accion == "editar" and ficha["cerrada"]:
        return False
    for rol in usuario["roles"]:
        alcance = REGLAS.get((rol, accion))
        if alcance == "todas":
            return True
        if alcance == "propia" and ficha["dueno"] == usuario["id"]:
            return True
    return False

ana = {"id": "ana", "roles": ["corredor"]}
marta = {"id": "marta", "roles": ["tesoreria", "corredor"]}
jefe = {"id": "jefe", "roles": ["admin"]}
fichas = {
    1042: {"dueno": "ana", "cerrada": False},
    1043: {"dueno": "luis", "cerrada": False},
    1044: {"dueno": "ana", "cerrada": True},
}

for u in (ana, marta, jefe):
    for accion in ("leer", "editar", "borrar"):
        si = [n for n, f in fichas.items() if puede(u, accion, f)]
        print(f"{u['id']:<6} {accion:<7} {si}")`,
observa:['La fila de borrar sale vacía para todos, también para el administrador, porque no hay regla. Añade `("admin", "borrar"): "todas"` y mira qué cambia.','Prueba a quitar la comprobación del dueño. Ana pasa a leer la 1043 y el programa no da ningún error. Estos fallos no se ven si no los buscas.']}],
ejercicios:[
{p:'Un sistema tiene 5 roles, 8 acciones y 3 situaciones del objeto (propio, ajeno y cerrado). ¿Cuántas combinaciones hay que probar para cubrir la tabla completa?',r:120,u:'combinaciones',pista:'Es un producto.',sol:'5 × 8 × 3 = 120. A mano es pesado, pero en una prueba automática son tres bucles.',py:'print(5*8*3)'},
{p:'El rol A tiene los permisos 1, 2, 3 y 4. El rol B tiene 3, 4 y 5. ¿Cuántos permisos tiene una persona con los dos roles?',r:5,u:'permisos',pista:'Une los conjuntos sin contar dos veces.',sol:'La unión es 1, 2, 3, 4 y 5. Los repetidos cuentan una vez.',py:'print(len({1,2,3,4}|{3,4,5}))'},
{p:'Con 60 personas y 12 permisos por persona asignados uno a uno, hay 720 asignaciones. Con 4 roles de 12 permisos y un rol por persona, ¿cuántas asignaciones mantienes?',r:108,u:'asignaciones',pista:'Suma las de rol a permiso y las de persona a rol.',sol:'4 × 12 = 48 de roles a permisos, más 60 de personas a roles. En total 108.',py:'print(4*12+60)'}],
reto:{t:'Reglas que permiten y reglas que niegan',p:['Completa `decidir(reglas, accion, recurso)`. Cada regla es `(efecto, accion, recurso)`, con efecto `"permitir"` o `"negar"`. Un asterisco en acción o recurso vale para cualquiera. Devuelve `True` solo si alguna regla aplicable permite y ninguna aplicable niega.'],
plantilla:String.raw`def decidir(reglas, accion, recurso):
    # Una negación aplicable gana a cualquier permiso
    pass`,
solucion:String.raw`def decidir(reglas, accion, recurso):
    permitido = False
    for efecto, a, r in reglas:
        if a in ("*", accion) and r in ("*", recurso):
            if efecto == "negar":
                return False
            permitido = True
    return permitido`,
casos:[['decidir([("permitir", "leer", "*")], "leer", "pagos")','True'],['decidir([("permitir", "leer", "*"), ("negar", "*", "pagos")], "leer", "pagos")','False'],['decidir([("negar", "*", "pagos"), ("permitir", "*", "*")], "leer", "dorsales")','True'],['decidir([], "leer", "pagos")','False'],['decidir([("permitir", "leer", "*")], "borrar", "pagos")','False']],
comentario:'Una lista vacía deniega. El orden de las reglas no cambia el resultado, y eso facilita razonar sobre ellas.'},
practica:['En una API, añade para cada ruta una prueba con un usuario ajeno y otra sin sesión. Es la prueba que más fallos de este tipo encuentra y cuesta pocas líneas. Puedes practicar con el simulador de permisos de esta web.','En la nube, las políticas con asterisco en acciones y recursos aparecen en muchos incidentes. Empieza con permisos vacíos, mira qué operación falla y añade esa.','Registra las denegaciones. Una persona que recibe cientos de rechazos en un minuto con números consecutivos está recorriendo identificadores.'],
errores:[
['Ocultar el botón y dar la función por protegida','La petición se puede enviar sin la interfaz. El servidor tiene que comprobar.'],
['Usar identificadores difíciles de adivinar como único control','Un identificador largo se comparte, queda en historiales y aparece en registros. Ayuda, pero no sustituye a comprobar el permiso.'],
['Fiarse de un rol que envía el cliente','Un campo `es_admin` que llega en la petición lo puede escribir cualquiera. El rol se lee de la sesión o de la base de datos.'],
['No retirar accesos','Cuentas de personas que se fueron y claves de proyectos cerrados siguen abriendo puertas.']],
test:[
['Un usuario con sesión válida lee la factura de otro cambiando un número. ¿Qué ha fallado?',['La autenticación','La autorización','El cifrado'],1,'Se sabe quién es. Falta comprobar si puede ver ese objeto.'],
['No existe ninguna regla para una acción nueva. ¿Qué debe pasar?',['Se permite','Se pregunta al usuario','Se deniega'],2,'Denegar por defecto hace que un olvido cause una molestia y no una fuga.'],
['¿Qué regla no se expresa solo con roles?',['Tesorería ve los pagos de la carrera','Cada corredor edita solo su inscripción','Los voluntarios no ven los pagos'],1,'Depende de quién es el dueño del objeto, que es un atributo.'],
['¿Dónde debe estar la comprobación definitiva?',['En el servidor','En el JavaScript de la página','En la pantalla de entrada'],0,'El cliente está fuera de tu control.'],
['Una regla permite todo y otra niega el recurso pagos. Con prioridad de la denegación, ¿qué pasa con pagos?',['Depende del orden','Se permite','Se deniega'],2,'Una negación aplicable gana siempre, sin importar el orden.']],
fuentes:[['OWASP · Authorization Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html'],['OWASP · Referencias directas inseguras a objetos (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html'],['NIST · Control de acceso basado en roles, preguntas frecuentes (inglés)','https://csrc.nist.gov/projects/role-based-access-control/faqs'],['Saltzer y Schroeder · The Protection of Information in Computer Systems (inglés)','https://web.mit.edu/saltzer/www/publications/protection/']]
})

ampliar('19.05',{
minutos:65,
clave:'Cifrar bien en un proyecto no consiste en inventar un algoritmo, sino en elegir una función de alto nivel de una biblioteca revisada y manejar bien tres cosas: la clave, el valor único de cada mensaje y la comprobación de que nadie lo ha tocado.',
objetivos:['Elegir entre cifrar, resumir y derivar una clave según el problema.','Explicar qué aporta el cifrado autenticado.','Reconocer los riesgos de repetir un nonce.','Calcular cuánto cuesta probar contraseñas.'],
requiere:['03.10','19.01'],
abre:['19.06','19.07','19.10'],
desarrollo:[
{t:'Qué problema tienes',p:[
'La palabra cifrado se usa para cosas distintas. Antes de abrir la documentación, decide qué necesitas.',
{tabla:{cab:['Necesidad','Herramienta','¿Se puede volver atrás?'],filas:[['Leer el dato más tarde','Cifrado autenticado','Sí, con la clave'],['Comprobar una contraseña','Derivación lenta con sal','No'],['Detectar si un archivo cambió por accidente','Resumen (hash)','No'],['Detectar si alguien lo cambió a propósito','HMAC o firma','No hace falta'],['Proteger la conexión','TLS','Lo hace el servidor web']]}},
'Guardar contraseñas cifradas es un error habitual. Si puedes descifrarlas, también puede hacerlo quien robe la clave. Se guarda el resultado de una función lenta y se compara.']},
{t:'Cifrado autenticado',p:[
'Cifrar oculta el contenido. No impide que alguien cambie los bytes. Con algunos métodos antiguos, alterar un bit del texto cifrado altera el mismo bit del original, y el programa lo acepta sin enterarse.',
'El **cifrado autenticado** (AEAD) añade una etiqueta que depende de la clave y de todo el contenido. Al descifrar se comprueba primero. Si no coincide, la función da un error y no devuelve nada. AES-GCM y ChaCha20-Poly1305 son los más usados.',
'También permite **datos asociados**: información que viaja a la vista pero queda protegida contra cambios. Si cifras el teléfono de Ana y pones su identificador como dato asociado, nadie puede copiar ese valor cifrado en la fila de Luis.']},
{t:'El nonce: un número que no se repite',p:[
'Estos métodos piden un **nonce**, un valor distinto para cada mensaje cifrado con la misma clave. No es secreto y se guarda junto al resultado. Lo que rompe la seguridad es repetirlo.',
'Con AES-GCM, dos mensajes con la misma clave y el mismo nonce usan la misma secuencia para ocultarlos. Al combinarlos con XOR la secuencia desaparece y queda la relación entre los dos originales. Además se puede llegar a falsificar etiquetas.',
{codigo:'from cryptography.hazmat.primitives.ciphers.aead import AESGCM\nimport os\n\nclave = AESGCM.generate_key(bit_length=256)   # guárdala fuera del código\nnonce = os.urandom(12)                         # nuevo en cada mensaje\ncifrado = AESGCM(clave).encrypt(nonce, b"600111222", b"corredor:1042")\noriginal = AESGCM(clave).decrypt(nonce, cifrado, b"corredor:1042")'},
'Este ejemplo usa la biblioteca `cryptography` y se ejecuta en tu ordenador, no en la página. Si no quieres gestionar el nonce, su módulo `Fernet` lo hace por ti.']},
{t:'Contraseñas: lento a propósito',p:[
'Un hash rápido permite probar miles de millones de contraseñas por segundo con hardware especializado. Para contraseñas se usan funciones diseñadas para costar tiempo o memoria: **Argon2id**, scrypt, bcrypt o PBKDF2.',
'Cada una lleva una **sal**, un valor aleatorio distinto por usuario que se guarda al lado. Hace que dos personas con la misma contraseña tengan resultados distintos y obliga a atacar cada cuenta por separado.',
'La guía de OWASP recomienda Argon2id con al menos 19 MiB de memoria y 2 iteraciones. Para PBKDF2 con SHA-256 pide 600.000 iteraciones. Esos números suben con los años, así que guarda los parámetros junto al resultado para poder actualizarlos cuando el usuario entre.']}
],
formal:[
{n:'Cifrado autenticado',f:'C, etiqueta = Cifrar(clave, nonce, mensaje, asociados)',d:'Descifrar devuelve el mensaje solo si la etiqueta cuadra con la clave, el nonce, C y los datos asociados.'},
{n:'Peligro de repetir nonce',f:'C_{1} ⊕ C_{2} = M_{1} ⊕ M_{2}',d:'Si se usó la misma secuencia S en los dos, S ⊕ S = 0 y desaparece. Quien conoce un mensaje obtiene el otro.'},
{n:'Espacio de búsqueda',f:'N = a^{L}',d:'Contraseñas al azar de longitud L con un alfabeto de a símbolos. Las elegidas por personas tienen mucha menos variedad.'},
{n:'Tiempo medio de búsqueda',f:'t = N / (2 · v)',d:'v son los intentos por segundo. De media se encuentra a mitad del recorrido.'}],
ejemplo:{t:'Dos mensajes con el mismo nonce',p:[
'Con una secuencia S = 90 (01011010 en binario) se ocultan dos letras: A = 65 y B = 66. El atacante solo ve los resultados y sabe que el primer mensaje era A.',
{pasos:[
['Cifra las dos letras','65 ⊕ 90 = 27 y 66 ⊕ 90 = 24.'],
['Combina lo que ve el atacante','27 ⊕ 24 = 3. La secuencia 90 ha desaparecido.'],
['Usa el mensaje conocido','3 ⊕ 65 = 66, que es la letra B. No ha necesitado la clave.']]}],
traza:{cab:['Valor','Decimal','Binario'],filas:[['Secuencia S','90','01011010'],['A','65','01000001'],['A cifrada','27','00011011'],['B','66','01000010'],['B cifrada','24','00011000'],['Cifrada A ⊕ cifrada B','3','00000011'],['Resultado ⊕ A','66','01000010']]},
fin:['El algoritmo que genera la secuencia puede ser excelente y el fallo existe igual. Está en cómo se usó.']},
codigo:[{t:'Ver el fallo del nonce repetido',p:['La función `secuencia` es de juguete y no protege nada. Sirve para mostrar la estructura de un cifrado de flujo y por qué el nonce tiene que cambiar.'],
src:String.raw`def secuencia(clave, nonce, n):
    # Generador de juguete. No lo uses para proteger datos.
    x = clave * 7919 + nonce * 104729
    salida = []
    for _ in range(n):
        x = (x * 1103515245 + 12345) % 2 ** 31
        salida.append(x >> 16 & 255)
    return salida

def cifrar(clave, nonce, texto):
    s = secuencia(clave, nonce, len(texto))
    return [ord(c) ^ k for c, k in zip(texto, s)]

def atacar(c1, c2, conocido):
    return "".join(chr(a ^ b ^ ord(m)) for a, b, m in zip(c1, c2, conocido))

conocido = "PAGO ACEPTADO"
secreto  = "PIN DE ANA 42"

igual = atacar(cifrar(99, 1, conocido), cifrar(99, 1, secreto), conocido)
print("Mismo nonce:   ", igual)

otro = atacar(cifrar(99, 1, conocido), cifrar(99, 2, secreto), conocido)
print("Nonce distinto:", otro == secreto)`,
observa:['Con el nonce repetido, el atacante lee el segundo mensaje entero conociendo el primero. Con otro nonce, la misma operación no recupera el secreto.','Cambia la clave 99 por otro número en las dos primeras llamadas. El ataque sigue funcionando: no depende de la clave.']}],
ejercicios:[
{p:'Los valores cifrados de dos bytes son 200 y 173, con la misma secuencia. El primer byte original era 72. ¿Cuál era el segundo?',r:45,pista:'Haz 200 ⊕ 173 ⊕ 72. Puedes pasar a binario.',sol:'200 ⊕ 173 = 101 y 101 ⊕ 72 = 45. En ASCII es un guion.',py:'print(200^173^72)'},
{p:'Una contraseña al azar tiene 8 letras minúsculas de un alfabeto de 26. Con 10.000 millones de intentos por segundo, ¿cuántos segundos se tarda en probarlas todas? Redondea a un decimal.',r:20.9,tol:0.1,u:'segundos',pista:'Calcula 26^{8}.',sol:'26^{8} = 208.827.064.576. Entre 10^{10} por segundo son 20,9 segundos.',py:'print(26**8/1e10)'},
{p:'La misma contraseña se protege con una función lenta que solo permite 1.000 intentos por segundo. ¿Cuántos años se tarda en probarlas todas? Usa años de 365 días y redondea a un decimal.',r:6.6,tol:0.1,u:'años',pista:'Divide 26^{8} entre 1.000 y después entre los segundos de un año, 31.536.000.',sol:'208.827.064 segundos son 6,6 años. El mismo espacio, diez millones de veces más lento de recorrer.',py:'print(26**8/1000/31536000)'}],
reto:{t:'Detectar nonces repetidos',p:['Completa `repetidos(mensajes)`. Cada mensaje es una pareja `(clave_id, nonce)`. Devuelve la lista de parejas que aparecen más de una vez, en el orden en que se detecta su primera repetición y sin duplicados. El mismo nonce con claves distintas no es un problema.'],
plantilla:String.raw`def repetidos(mensajes):
    # Recuerda las parejas vistas y anota las que vuelven a salir
    pass`,
solucion:String.raw`def repetidos(mensajes):
    vistos = set()
    malos = []
    for par in mensajes:
        if par in vistos and par not in malos:
            malos.append(par)
        vistos.add(par)
    return malos`,
casos:[['repetidos([("k1", 1), ("k1", 2), ("k1", 1)])','[("k1", 1)]'],['repetidos([("k1", 1), ("k2", 1)])','[]'],['repetidos([])','[]'],['repetidos([("k", 5), ("k", 5), ("k", 5)])','[("k", 5)]'],['repetidos([("a", 1), ("b", 2), ("b", 2), ("a", 1)])','[("b", 2), ("a", 1)]']],
comentario:'La comprobación usa la pareja completa. En producción se evita el problema con nonces aleatorios de tamaño suficiente o con un contador que nunca retrocede.'},
practica:['La mayor parte del cifrado que necesitas ya existe a tu alrededor: TLS en la conexión y el cifrado de disco del proveedor. Cifrar además un campo concreto merece la pena cuando quieres que ni siquiera quien lee la base de datos vea ese valor.','Al revisar código, busca señales de alarma: el modo ECB, MD5 o SHA-1 para contraseñas, claves escritas en el repositorio, nonces fijos y comparaciones de etiquetas con `==` en lugar de una función de tiempo constante como `hmac.compare_digest`.','Prevé el cambio de clave. Guarda un identificador de clave junto a cada valor cifrado. Así puedes cifrar lo nuevo con la clave nueva y seguir leyendo lo antiguo mientras migras.'],
errores:[
['Inventar un cifrado propio','Que tú no sepas romperlo no significa que sea seguro. Los algoritmos públicos han resistido años de análisis.'],
['Confundir codificar con cifrar','Base64 cambia la representación. Cualquiera la deshace sin clave.'],
['Usar `random` para claves o nonces','Sus valores se pueden predecir. En Python se usa `secrets` u `os.urandom`.'],
['Cifrar sin autenticar','El contenido queda oculto, pero se puede alterar sin que lo notes. Usa un modo AEAD.']],
test:[
['¿Cómo se guardan las contraseñas de los usuarios?',['Cifradas con AES y la clave en otro servidor','Con una función lenta y una sal por usuario','Con SHA-256 y la misma sal para todos'],1,'No hace falta recuperarlas, solo comprobarlas. La lentitud y la sal encarecen el ataque.'],
['¿Qué añade el cifrado autenticado?',['Detecta cambios en el contenido','Oculta la longitud del mensaje','Permite usar una clave más corta'],0,'La etiqueta falla si se altera un solo bit.'],
['¿El nonce tiene que ser secreto?',['Sí, y se envía por un canal distinto','No, pero no puede repetirse con la misma clave','No, y puede ser siempre el mismo'],1,'Se guarda junto al mensaje. Lo que importa es que sea único.'],
['Dos usuarios tienen la misma contraseña y sales distintas. ¿Qué pasa con lo guardado?',['Es igual','Es distinto','Es igual salvo la sal'],1,'La sal entra en el cálculo. Se verifica porque está guardada al lado.'],
['¿Qué hace Base64?',['Representa bytes con caracteres imprimibles','Cifra bytes con una clave de 64 bits','Resume un archivo en 64 caracteres'],0,'Es una codificación reversible sin secreto alguno.']],
fuentes:[['OWASP · Cryptographic Storage Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html'],['OWASP · Password Storage Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html'],['cryptography · Cifrado autenticado (inglés)','https://cryptography.io/hazmat/primitives/aead.html'],['Python · Servicios criptográficos','https://docs.python.org/es/3/library/crypto.html']]
})

ampliar('19.06',{
minutos:65,
clave:'Una firma digital demuestra que un mensaje salió de quien tiene una clave privada y que nadie lo cambió después. Un certificado une una clave pública con un nombre, y vale lo que valga la confianza en quien lo firmó.',
objetivos:['Explicar qué demuestra una firma y qué no.','Verificar una firma con números pequeños.','Seguir una cadena de certificados hasta una raíz de confianza.','Diagnosticar por qué un navegador rechaza un certificado.'],
requiere:['03.10','08.08','19.05'],
abre:['19.08','24.04'],
desarrollo:[
{t:'Firmar es distinto de cifrar',p:[
'Descargas un programa. ¿Cómo sabes que es el que publicó su autor y no una copia modificada? Cifrarlo no ayuda, porque quieres que cualquiera pueda leerlo. Lo que necesitas es comprobar su origen y su integridad.',
'Con criptografía de clave pública, cada autor tiene dos claves. Con la **privada**, que solo tiene él, produce la firma. Con la **pública**, que reparte, cualquiera la verifica. La operación no funciona al revés: conocer la pública no permite firmar.',
'Un HMAC también detecta cambios, pero usa la misma clave para crear y comprobar. Las dos partes podrían haberlo generado, así que no sirve para demostrar a un tercero quién lo hizo.']},
{t:'Se firma el resumen',p:[
'Firmar un archivo de un gigabyte directamente sería lento. Se calcula un resumen de tamaño fijo y se firma ese número. Quien verifica recalcula el resumen del archivo recibido y lo compara con el que sale de la firma.',
'Si cambia un byte del archivo, cambia el resumen y la comprobación falla. Por eso la función de resumen tiene que ser resistente: si alguien encuentra dos archivos con el mismo resumen, la firma de uno vale para el otro. Es la razón por la que MD5 y SHA-1 se retiraron de las firmas.',
{nota:'Una firma válida no dice que el contenido sea cierto ni seguro. Dice quién lo firmó. Un programa malicioso puede llevar una firma perfecta de su autor.'}]},
{t:'El problema de repartir claves públicas',p:[
'La firma se comprueba con la clave pública de Ana. Pero ¿cómo sabes que esa clave es de Ana? Si un atacante te da la suya diciendo que es la de ella, todas sus firmas te parecerán correctas.',
'Un **certificado** es un documento que dice «esta clave pública pertenece a carrera.example», con fechas de validez, y que está firmado por otra entidad. Esa entidad tiene a su vez su certificado, firmado por otra. La cadena termina en una **raíz**, que tu sistema operativo o navegador trae instalada.',
{figura:faNiveles({titulo:'Cadena de certificados: raíz, intermedia y sitio web',niveles:[['Raíz'],['Intermedia'],['carrera.example']],notas:['Instalada en tu equipo','Firmada por la raíz','Firmada por la intermedia']}),pie:'La raíz se guarda desconectada y firma pocas veces. El trabajo diario lo hace la intermedia.'},
'La autoridad comprueba que quien pide el certificado controla el dominio, por ejemplo pidiéndole que publique un valor en la web. No comprueba si el negocio es honrado. El candado indica que la conexión va cifrada con ese dominio.']},
{t:'Qué revisa el navegador',p:[
{pasos:[
['Nombre','El dominio de la barra tiene que figurar en el certificado.'],
['Fechas','El momento actual tiene que estar entre el inicio y el fin.'],
['Firmas','Cada certificado tiene que verificar con la clave del siguiente, hasta una raíz conocida.'],
['Permisos','Los intermedios tienen que estar autorizados a firmar otros certificados.'],
['Posesión','El servidor firma datos de la conexión para demostrar que tiene la clave privada.']]},
'Los plazos se están acortando para limitar el daño de una clave robada. Let\'s Encrypt ha emitido durante años certificados de 90 días y ha anunciado que los emitirá de 45 a partir de febrero de 2028, con un paso intermedio de 64 en 2027. Con esos plazos, la renovación tiene que ser automática.']}
],
formal:[
{n:'Firmar',f:'s = Firmar(privada, H(m))',d:'H es una función de resumen. Solo quien tiene la clave privada puede calcular s.'},
{n:'Verificar',f:'Verificar(pública, H(m), s) ∈ {válida, no válida}',d:'La hace cualquiera, sin secretos.'},
{n:'RSA de juguete',f:'s = h^{d} mod n      h = s^{e} mod n',d:'(n, e) es la clave pública y d la privada. En la realidad n tiene 2.048 bits o más y se añade un relleno, imprescindible para la seguridad.'},
{n:'Cadena válida',f:'raíz → intermedia → sitio, con cada enlace firmado, vigente y autorizado',d:'Un solo eslabón que falle invalida el conjunto.'}],
ejemplo:{t:'Firmar un resumen que vale 5',p:[
'Usa una clave RSA diminuta: pública (n = 33, e = 3) y privada d = 7. El resumen del mensaje es h = 5.',
{pasos:[
['Firma','s = 5^{7} mod 33. Como 5^{7} = 78.125 y 33 × 2.367 = 78.111, queda s = 14.'],
['Verifica','14^{3} = 2.744 y 33 × 83 = 2.739, luego 14^{3} mod 33 = 5. Coincide con el resumen.'],
['Cambia el mensaje','El resumen nuevo es 6. La firma sigue dando 5, así que se rechaza.'],
['Intenta falsificar','Sin conocer d, el atacante tendría que encontrar s con s^{3} mod 33 = 6. Con 33 valores se prueban todos. Con 2.048 bits no es viable.']]}],
traza:{cab:['Caso','Resumen recibido','s^{3} mod 33','Resultado'],filas:[['Mensaje intacto, s = 14','5','5','Válida'],['Mensaje alterado, s = 14','6','5','No válida'],['Firma alterada, s = 15','5','9','No válida']]},
fin:['El verificador no necesita saber qué cambió. Le basta con que las dos cifras no coincidan.']},
codigo:[{t:'Validar una cadena',p:['Cada certificado es un diccionario. La función explica el primer motivo de rechazo, igual que hace un navegador. Los días son números para simplificar.'],
src:String.raw`certs = {
    "raiz":  {"firma": "raiz",  "ca": True,  "desde": 0,   "hasta": 7300},
    "inter": {"firma": "raiz",  "ca": True,  "desde": 100, "hasta": 1900},
    "carrera.example": {"firma": "inter", "ca": False, "desde": 1000, "hasta": 1090},
    "tienda.example":  {"firma": "carrera.example", "ca": False, "desde": 1000, "hasta": 1090},
    "propio.example":  {"firma": "propio.example", "ca": False, "desde": 1000, "hasta": 1090},
}
CONFIANZA = {"raiz"}

def validar(dominio, pedido, hoy):
    if dominio != pedido:
        return "rechazado: el nombre no coincide"
    actual = dominio
    while True:
        c = certs[actual]
        if not c["desde"] <= hoy <= c["hasta"]:
            return f"rechazado: {actual} fuera de fecha"
        if actual in CONFIANZA:
            return "válido"
        emisor = c["firma"]
        if emisor == actual:
            return f"rechazado: {actual} se firma a sí mismo"
        if not certs[emisor]["ca"]:
            return f"rechazado: {emisor} no puede firmar certificados"
        actual = emisor

pruebas = [
    ("carrera.example", "carrera.example", 1050),
    ("carrera.example", "carrera.example", 1200),
    ("carrera.example", "banco.example", 1050),
    ("tienda.example", "tienda.example", 1050),
    ("propio.example", "propio.example", 1050),
]
for cert, pedido, hoy in pruebas:
    print(f"{pedido:<16} día {hoy}: {validar(cert, pedido, hoy)}")`,
observa:['El caso de `tienda.example` es importante: su firma es correcta, pero quien la hizo no está autorizado a emitir. Sin esa comprobación, cualquier dueño de una web podría crear certificados para otras.','Añade `"propio.example"` a `CONFIANZA`. Pasa a ser válido. Es lo que ocurre cuando instalas una raíz en tu equipo, y por eso hay que pensarlo bien.']}],
ejercicios:[
{p:'Con la clave pública n = 33 y e = 3, recibes la firma s = 29. ¿Qué resumen comprueba?',r:2,pista:'Calcula 29^{3} mod 33. Ayuda ver que 29 equivale a −4.',sol:'(−4)^{3} = −64 y −64 + 66 = 2. La firma corresponde al resumen 2.',py:'print(pow(29,3,33))'},
{p:'Con n = 33 y la clave privada d = 7, ¿qué firma tiene el resumen 8?',r:2,pista:'8 = 2^{3}, así que 8^{7} = 2^{21}. Usa 2^{5} = 32, que equivale a −1.',sol:'2^{21} = (2^{5})^{4} × 2 ≡ (−1)^{4} × 2 = 2. Comprobación: 2^{3} = 8.',py:'print(pow(8,7,33))'},
{p:'Un certificado dura 45 días y quieres renovarlo cuando queda un tercio de su vida. ¿A los cuántos días de emitirlo se renueva?',r:30,u:'días',pista:'Un tercio de 45 es lo que queda, no lo que ha pasado.',sol:'Quedan 15 días, luego han pasado 30. Ese margen da tiempo a detectar un fallo de la renovación.',py:'print(45-45//3)'}],
reto:{t:'Verificar una firma de juguete',p:['Completa `verificar(mensaje, firma, n, e)`. El resumen de juguete es la suma de los códigos de los caracteres (`ord`) módulo n. Devuelve `True` si firma^{e} mod n coincide con ese resumen. Usa `pow` con tres argumentos.'],
plantilla:String.raw`def verificar(mensaje, firma, n, e):
    # Calcula el resumen y compáralo con lo que sale de la firma
    pass`,
solucion:String.raw`def verificar(mensaje, firma, n, e):
    resumen = sum(ord(c) for c in mensaje) % n
    return pow(firma, e, n) == resumen`,
casos:[['verificar("A", 588, 3233, 17)','True'],['verificar("B", 588, 3233, 17)','False'],['verificar("B", pow(66, 2753, 3233), 3233, 17)','True'],['verificar("", 0, 33, 3)','True'],['verificar("ab", pow(195, 2753, 3233), 3233, 17) and verificar("ba", pow(195, 2753, 3233), 3233, 17)','True']],
comentario:'El último caso muestra el defecto de este resumen: «ab» y «ba» suman lo mismo y comparten firma. Una función de resumen de verdad hace inviable encontrar esas parejas.'},
practica:['Las firmas están en más sitios que la web: actualizaciones del sistema, paquetes de Linux, aplicaciones móviles, documentos PDF, confirmaciones de Git y tokens de sesión como los JWT.','Un certificado caducado es una causa muy común de caídas. Automatiza la renovación y vigila la fecha desde fuera, con un aviso cuando queden menos días de los esperados. No basta con que el proceso de renovación diga que ha ido bien.','Si un cliente propone desactivar la verificación de certificados «porque da error», busca la causa: falta la intermedia, el reloj está mal o el nombre no coincide. Desactivarla permite que cualquiera se ponga en medio.'],
errores:[
['Pensar que el candado significa que la web es fiable','Garantiza con qué dominio hablas y que la conexión va cifrada. Una web de estafas puede tener un certificado válido.'],
['Firmar y creer que el contenido queda oculto','La firma no cifra. Si además quieres secreto, hay que cifrar.'],
['Compartir la clave privada entre servicios','Quien la copia puede firmar como todos ellos y no sabrás cuál fue.'],
['Aceptar el algoritmo que indica el propio mensaje','En un token firmado, quien lo envía podría poner «ninguno». El verificador fija de antemano qué algoritmos acepta.']],
test:[
['¿Con qué clave se verifica la firma de Ana?',['Con la privada de Ana','Con la pública de Ana','Con la pública de quien verifica'],1,'La privada solo sirve para firmar y nunca sale de sus manos.'],
['¿Qué demuestra un certificado de validación de dominio?',['Que la empresa que aparece en la web existe de verdad','Que quien lo pidió controlaba el dominio','Que la web ha pasado una revisión'],1,'La autoridad comprueba el control del dominio y nada más.'],
['¿Por qué se confía en una raíz?',['Porque la firma otra autoridad superior','Porque viene instalada en el sistema','Porque nunca caduca ni se puede retirar'],1,'Es el punto de partida. Se firma a sí misma, así que su confianza no sale de la firma.'],
['Una web normal firma un certificado para otro dominio. ¿Por qué se rechaza?',['No está autorizada a emitir certificados','La firma sería matemáticamente incorrecta','El navegador no lee dos firmas'],0,'La firma puede ser correcta, pero el certificado de la web indica que no es una autoridad.'],
['Un archivo tiene una firma válida. ¿Qué sabes?',['Que no contiene virus, porque se analizó al firmarlo','Que no ha cambiado desde que lo firmó quien tiene la clave','Que una autoridad lo ha revisado'],1,'La firma habla del origen y la integridad, no de la calidad del contenido.']],
fuentes:[['Let\'s Encrypt · Cadena de confianza','https://letsencrypt.org/es/certificates/'],['Let\'s Encrypt · De 90 a 45 días (inglés)','https://letsencrypt.org/2025/12/02/from-90-to-45.html'],['RFC 8446 · TLS 1.3 (inglés)','https://www.rfc-editor.org/rfc/rfc8446'],['MDN · Certificate Transparency (inglés)','https://developer.mozilla.org/docs/Web/Security/Defenses/Certificate_Transparency']]
})

ampliar('19.07',{
minutos:50,
clave:'Un secreto es cualquier valor que da acceso por sí mismo: una contraseña de base de datos, una clave de API, un token. Tiene que vivir fuera del código, llegar solo a quien lo usa y poder cambiarse en minutos sin parar el servicio.',
objetivos:['Reconocer qué valores son secretos y dónde se escapan.','Elegir cómo entregar un secreto a un programa.','Rotar una clave sin cortar el servicio.','Actuar en orden cuando se filtra una.'],
requiere:['17.02','19.04','19.05'],
abre:['18.10','19.08','19.09'],
desarrollo:[
{t:'Cómo se escapan',p:[
'Escribes la contraseña de la base de datos en `config.py` para probar. Funciona, haces commit y subes el repositorio. A la semana lo borras del archivo. La contraseña sigue en el **historial de Git** y en cada copia que alguien haya clonado.',
'Otras salidas habituales son los registros que imprimen la petición entera, las capturas de pantalla, los mensajes de chat, las imágenes de Docker con el archivo `.env` dentro y el código JavaScript que se envía al navegador. Todo lo que llega al cliente es público.',
{nota:'Hay programas que recorren repositorios públicos buscando claves. Cuenta con que una clave subida se ha visto, aunque la borres enseguida.'}]},
{t:'Dónde guardarlos',p:[
{tabla:{cab:['Lugar','Ventaja','Problema'],filas:[['Escrito en el código','Ninguna que compense','Queda en el historial y lo ve todo el equipo'],['Archivo local ignorado por Git','Cómodo para desarrollar','Hay que repartirlo y se copia sin control'],['Variable de entorno','La admiten todas las plataformas','La heredan los procesos hijos y puede salir en volcados de error'],['Gestor de secretos','Permisos, registro de accesos y rotación','Una pieza más que mantener'],['Identidad de la plataforma','No hay secreto fijo que guardar','Solo entre servicios que la admiten']]}},
'La última fila es la mejor cuando existe. Tu programa demuestra que se ejecuta en cierta máquina de la nube y recibe credenciales que caducan en horas. Si se filtran, dejan de servir pronto.',
'En proyectos pequeños, los secretos cifrados del servicio de integración continua y un archivo `.env` fuera del repositorio son un punto de partida razonable. Incluye en Git un `.env.example` con los nombres y sin valores.']},
{t:'Uno por uso, con el mínimo permiso',p:[
'Si la misma clave la usan la web, un script y tu portátil, cambiarla rompe tres cosas y no sabrás quién la filtró. Crea una por servicio y entorno. Desarrollo y producción nunca comparten.',
'Limita también lo que permite. Una clave que solo puede enviar correos desde una dirección hace mucho menos daño que otra con acceso a toda la cuenta. Es el mínimo privilegio de [[19.04]] aplicado a programas.']},
{t:'Rotar sin cortar',p:[
'Rotar es sustituir un secreto por otro nuevo. Si cambias el valor de golpe, los programas que aún tienen el antiguo empiezan a fallar. La solución es que durante un rato valgan los dos.',
{pasos:[
['Crea la clave nueva','La antigua sigue activa.'],
['Reparte la nueva','Actualiza los servicios uno a uno.'],
['Comprueba el uso','Mira en los registros que nadie usa ya la antigua.'],
['Revoca la antigua','Si algo falla, sabrás qué servicio se quedó atrás.']]},
'Ensaya el proceso cuando no hay prisa. El día de una filtración querrás que sea una rutina.']},
{t:'Si ya se ha filtrado',p:[
'El orden importa. Primero **revoca** la clave o cámbiala. Después revisa los registros para saber si alguien la usó y qué tocó. Al final limpia el historial del repositorio.',
'Mucha gente empieza por reescribir el historial. Mientras tanto la clave sigue funcionando, y las copias ya descargadas no cambian.']}
],
formal:[
{n:'Secreto',f:'valor cuya posesión basta para obtener acceso',d:'Una clave pública o un identificador de cliente no lo son. Una URL con un token dentro, sí.'},
{n:'Entropía de un valor al azar',f:'E = L · log_{2} a  bits',d:'L caracteres tomados al azar de un alfabeto de a símbolos. Para un secreto generado por una máquina se buscan 128 bits o más.'},
{n:'Entropía de Shannon de un texto',f:'H = − Σ p_{i} · log_{2} p_{i}',d:'Mide la variedad de caracteres. Los detectores la usan para encontrar cadenas que parecen aleatorias. No mide si son difíciles de adivinar.'},
{n:'Ventana de exposición',f:'desde la filtración hasta la revocación',d:'Las credenciales de corta duración le ponen un máximo aunque nadie se dé cuenta.'}],
ejemplo:{t:'Rotar la clave de la pasarela de pago',p:[
'La web y el proceso de devoluciones usan la clave K1. Hay que pasar a K2 sin perder ningún pago.',
{pasos:[
['Observa qué claves acepta la pasarela en cada momento','En la fase central acepta las dos.'],
['Observa qué clave usa cada servicio','Pueden cambiar en momentos distintos.'],
['Comprueba que en ninguna fila hay un servicio con una clave no aceptada','Esa es la condición para no cortar.']]}],
traza:{cab:['Fase','Acepta','Web usa','Devoluciones usa','¿Fallos?'],filas:[['0. Inicio','K1','K1','K1','No'],['1. Crear K2','K1, K2','K1','K1','No'],['2. Cambiar la web','K1, K2','K2','K1','No'],['3. Cambiar devoluciones','K1, K2','K2','K2','No'],['4. Revocar K1','K2','K2','K2','No']]},
fin:['Si saltas de la fase 2 a la 4, las devoluciones fallan. El registro de uso de K1 antes de revocar evita ese salto.']},
codigo:[{t:'Un detector de secretos',p:['Los detectores reales combinan patrones conocidos con la variedad de caracteres. Este busca asignaciones a nombres sospechosos y cadenas largas con mucha entropía. Las claves del ejemplo son inventadas.'],
src:String.raw`import math
import re

codigo = '''
url = "https://api.example.com/v1/resultados"
password = "corredor2026"
clave_api = os.environ["CLAVE_API"]
firma = "q7Zx9LmT2vKp8RsW4nBd6YhC"
saludo = "aaaaaaaaaaaaaaaaaaaaaaaa"
token = ""
'''

def entropia(s):
    n = len(s)
    return -sum(s.count(c) / n * math.log(s.count(c) / n) / math.log(2) for c in sorted(set(s)))

nombres = ["password", "token", "secret", "clave"]
for num, linea in enumerate(codigo.strip().split("\n"), 1):
    for texto in re.findall(r'"([^"]*)"', linea):
        nombre = linea.split("=")[0].strip()
        h = entropia(texto) if texto else 0
        motivos = []
        if any(p in nombre for p in nombres) and texto and "environ" not in linea:
            motivos.append("nombre sospechoso")
        if len(texto) >= 20 and h > 4 and "://" not in texto:
            motivos.append("parece aleatorio")
        print(f"línea {num}: {nombre:<10} H={abs(h):.2f}  {', '.join(motivos) or 'bien'}")`,
observa:['La cadena de letras iguales es larga, pero su entropía es 0. La contraseña corta tiene poca entropía y se detecta por el nombre. Cada criterio cubre lo que el otro no ve.','Cambia el nombre `password` por `acceso`. El detector deja de avisar. Estas herramientas ayudan y no sustituyen a guardar los secretos fuera.']}],
ejercicios:[
{p:'Un token tiene 22 caracteres al azar de un alfabeto de 64. ¿Cuántos bits de entropía tiene?',r:132,u:'bits',pista:'log_{2} 64 = 6.',sol:'22 × 6 = 132 bits. Supera los 128 que se toman como referencia.',py:'import math\nprint(22*math.log2(64))'},
{p:'Una clave se filtra a las 10:00 y caduca sola a los 60 minutos de emitirse. Se emitió a las 9:25. ¿Cuántos minutos puede usarla el atacante?',r:25,u:'minutos',pista:'Calcula a qué hora caduca.',sol:'Caduca a las 10:25, así que quedan 25 minutos. Una clave permanente habría servido hasta que alguien la revocara.',py:'print(9*60+25+60-10*60)'},
{p:'Tres servicios comparten una clave en dos entornos. Pasas a una clave por servicio y entorno. ¿Cuántas claves gestionas?',r:6,u:'claves',pista:'Cada combinación tiene la suya.',sol:'3 × 2 = 6. Son más, y por eso ayuda un gestor. A cambio, una filtración afecta a un solo servicio en un solo entorno.',py:'print(3*2)'}],
reto:{t:'Ocultar secretos antes de registrar',p:['Completa `limpiar(datos)`. Recibe un diccionario y devuelve otro nuevo en el que el valor de toda clave cuyo nombre contenga `password`, `token` o `clave`, sin distinguir mayúsculas, se sustituye por `"***"`. El resto queda igual. No modifiques el original.'],
plantilla:String.raw`def limpiar(datos):
    # Devuelve un diccionario nuevo
    pass`,
solucion:String.raw`def limpiar(datos):
    sospechosas = ("password", "token", "clave")
    salida = {}
    for k, v in datos.items():
        oculto = any(s in k.lower() for s in sospechosas)
        salida[k] = "***" if oculto else v
    return salida`,
casos:[['limpiar({"usuario": "ana", "password": "1234"})','{"usuario": "ana", "password": "***"}'],['limpiar({"API_TOKEN": "x"})','{"API_TOKEN": "***"}'],['limpiar({})','{}'],['(lambda d: [limpiar(d)["clave"], d["clave"]])({"clave": "s"})','["***", "s"]'],['limpiar({"dorsal": 42, "clave_api": ""})','{"dorsal": 42, "clave_api": "***"}']],
comentario:'Filtrar por nombre es una red de seguridad. Es mejor registrar solo los campos que necesitas que registrar todo y tachar.'},
practica:['Activa el análisis de secretos y el bloqueo al subir en tu plataforma de código. GitHub ofrece ambos. Detener el error antes de que salga de tu equipo evita tener que rotar.','Para el trabajo diario, un gestor de contraseñas compartido por el equipo es mejor que un documento o un mensaje. Permite retirar el acceso cuando alguien se va.','Pon en el calendario una prueba de rotación. Elige una clave poco crítica y cronometra cuánto tardáis en cambiarla. Si la respuesta es «dos días y nadie sabe quién la usa», ya tienes una tarea.'],
errores:[
['Borrar el secreto en un commit nuevo y darlo por resuelto','El historial lo conserva. Hay que revocarlo.'],
['Poner una clave privada en una aplicación web o móvil','El código del cliente se puede leer. Las llamadas que necesitan una clave secreta pasan por tu servidor.'],
['Usar la misma clave en desarrollo y producción','Los entornos de prueba están menos vigilados y abren la puerta al real.'],
['Rotar sin solapamiento','Cambiar el valor de golpe corta los servicios que aún no se han actualizado.']],
test:[
['Has subido una clave a un repositorio público. ¿Qué haces primero?',['Borrarla en un commit nuevo','Revocarla o cambiarla','Hacer privado el repositorio'],1,'Mientras funcione, cualquiera que la haya copiado puede usarla.'],
['¿Cuál de estos valores es un secreto?',['La clave pública de un certificado','El token de una API de pagos','El identificador de un corredor'],1,'Da acceso por sí mismo. Los otros dos se pueden conocer sin ganar permisos.'],
['¿Por qué usar una clave distinta por servicio?',['Para que cada clave sea más corta','Para limitar el daño y saber cuál se filtró','Para no tener que rotarlas ni guardarlas en un gestor'],1,'Se puede revocar una sin afectar al resto, y el registro indica su origen.'],
['¿Qué hace posible rotar sin cortes?',['Que durante un tiempo valgan la antigua y la nueva','Que todos los servicios se reinicien juntos','Que la clave nueva se parezca a la antigua'],0,'El solapamiento permite actualizar los servicios de uno en uno.'],
['¿Qué ventaja tienen las credenciales de corta duración?',['Se pueden guardar en el código','Limitan el tiempo útil si se filtran','No se pueden copiar a otro equipo'],1,'Caducan aunque nadie detecte la filtración.']],
fuentes:[['OWASP · Secrets Management Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html'],['GitHub · Eliminar datos confidenciales de un repositorio (inglés)','https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository'],['GitHub · Protección al subir código (inglés)','https://docs.github.com/en/code-security/concepts/secret-security/command-line-push-protection']]
})

ampliar('19.08',{
minutos:65,
clave:'La mayoría de los fallos de seguridad del código aparecen cuando un dato que llega de fuera acaba interpretado como una orden. La defensa es mantener separados datos e instrucciones, validar en la entrada y proteger en la salida según el destino.',
objetivos:['Reconocer una inyección SQL y corregirla con parámetros.','Aplicar el escapado correcto según el contexto de salida.','Validar con listas de lo permitido.','Reducir el riesgo de las dependencias.'],
requiere:['15.04','16.04','17.07','19.01'],
abre:['18.10','19.09'],
desarrollo:[
{t:'Cuando un dato se convierte en orden',p:[
'Un buscador de corredores arma su consulta pegando texto: `"SELECT * FROM corredores WHERE nombre = \'" + nombre + "\'"`. Con Ana funciona. Alguien escribe `x\' OR \'1\'=\'1` y la condición pasa a cumplirse siempre. Devuelve la tabla entera.',
'La base de datos no tiene la culpa. Recibió una frase y la entendió tal como estaba escrita. La comilla del usuario cerró el texto y lo siguiente se leyó como SQL. Eso es una **inyección**.',
'El mismo patrón aparece con órdenes del sistema, rutas de archivos, plantillas HTML o expresiones de búsqueda. Cambia el intérprete y el fallo es idéntico.']},
{t:'Separar en lugar de limpiar',p:[
'Borrar comillas parece una solución y falla. Hay apellidos como O\'Brien, y siempre queda un carácter que no habías pensado. Lo correcto es enviar la orden y los datos por caminos distintos.',
{codigo:'# Mal: el dato forma parte de la orden\ncur.execute("SELECT * FROM corredores WHERE nombre = \'" + nombre + "\'")\n\n# Bien: la orden es fija y el dato va aparte\ncur.execute("SELECT * FROM corredores WHERE nombre = ?", (nombre,))'},
'Con **parámetros**, la base de datos analiza primero la orden y después coloca el valor. Contenga lo que contenga, será un nombre que comparar.',
'Los parámetros sirven para valores, no para nombres de tabla o de columna. Si el usuario elige por qué columna ordenar, compara su opción con una lista fija que tú has escrito.']},
{t:'Escapar según el destino',p:[
'Si muestras en una página un comentario con `<script>`, el navegador lo ejecuta con la sesión de quien la visita. Es un ataque **XSS**. La defensa es convertir los caracteres especiales justo antes de escribirlos en el HTML: `<` pasa a `&lt;` y se ve como un simple signo.',
'El escapado depende de dónde acaba el dato. Dentro del texto HTML, de un atributo, de una dirección o de JavaScript las reglas son distintas. Por eso se hace a la **salida** y no al guardar: en la base de datos se conserva el texto original.',
'React, Django y otros frameworks escapan por defecto. El riesgo vuelve cuando usas la función que lo desactiva, que suele tener un nombre de aviso como `dangerouslySetInnerHTML`.']},
{t:'Validar lo que entra',p:[
'Validar es comprobar que el dato tiene sentido para tu programa. Se define lo que se **acepta** y se rechaza el resto: un dorsal es un entero entre 1 y 20.000, una talla está en una lista de seis.',
{lista:['Valida siempre en el servidor. La validación del navegador ayuda a la persona y se salta con facilidad.','Comprueba tipo, longitud, rango y formato.','Limita el tamaño de los archivos y del cuerpo de la petición.','Ante un fallo, responde un mensaje general y guarda el detalle en el registro.']},
'Validar no sustituye a los parámetros ni al escapado. Un comentario legítimo puede contener comillas y signos de menor.']},
{t:'El código que no has escrito',p:[
'Un proyecto web mediano arrastra cientos de paquetes. La edición de 2025 de OWASP Top 10 pone los fallos en la **cadena de suministro** en tercer lugar.',
'Fija las versiones con un archivo de bloqueo, recibe avisos de vulnerabilidades y actualiza a menudo en pasos pequeños. Antes de añadir un paquete, mira si se mantiene, comprueba que el nombre es el correcto y pregúntate si necesitas veinte líneas o una dependencia.']}
],
formal:[
{n:'Inyección',f:'orden = plantilla + dato, con dato ∈ entrada externa',d:'Hay riesgo si el dato puede contener símbolos que el intérprete lee como estructura.'},
{n:'Consulta con parámetros',f:'ejecutar(orden fija, [valores])',d:'La estructura de la orden no depende de los valores.'},
{n:'Escapado',f:'esc: texto → texto sin símbolos activos en el contexto C',d:'Hay una función distinta para cada contexto. En HTML cambia &, <, >, " y la comilla simple.'},
{n:'Alguna dependencia vulnerable',f:'P = 1 − (1 − p)^{n}',d:'Con n dependencias independientes y probabilidad p en cada una. Crece deprisa con n.'}],
ejemplo:{t:'La misma entrada en tres versiones del buscador',p:[
'El usuario escribe `x\' OR \'1\'=\'1`. Sigue qué recibe la base de datos en cada caso.',
{pasos:[
['Versión pegada','El texto se mezcla con la orden.'],
['Versión que quita comillas','La orden queda bien formada, pero el nombre buscado ha cambiado. Con O\'Brien buscaría OBrien.'],
['Versión con parámetros','La orden y el valor viajan aparte.']]}],
traza:{cab:['Versión','Lo que interpreta la base','Filas devueltas'],filas:[['Pegada','nombre = \'x\' OR \'1\'=\'1\'','Todas'],['Quitando comillas','nombre = \'x OR 1=1\'','Ninguna, pero O\'Brien deja de encontrarse'],['Con parámetros','nombre igual al texto completo recibido','Ninguna, y O\'Brien se encuentra']]},
fin:['Solo la tercera es segura y además correcta. Un control que rompe datos legítimos acaba desactivado.']},
codigo:[{t:'Un intérprete diminuto que se deja engañar',p:['El programa imita una base de datos que entiende condiciones con `=` y `OR`. Compara la consulta pegada con la que recibe el valor aparte.'],
src:String.raw`corredores = ["Ana", "Luis", "O'Brien", "Marta"]

def partir(condicion):
    # Trocea respetando las comillas simples
    trozos, actual, dentro = [], "", False
    for c in condicion:
        if c == "'":
            dentro = not dentro
        if c == " " and not dentro:
            trozos.append(actual)
            actual = ""
        else:
            actual += c
    if dentro:
        raise ValueError("comilla sin cerrar")
    return trozos + [actual]

def valor(t, fila):
    return fila if t == "nombre" else t.strip("'")

def buscar_pegado(nombre):
    condicion = "nombre='" + nombre + "'"
    partes = [p for p in partir(condicion) if p != "OR"]
    filas = []
    for fila in corredores:
        for p in partes:
            izq, der = p.split("=")
            if valor(izq, fila) == valor(der, fila):
                filas.append(fila)
                break
    return filas

def buscar_parametro(nombre):
    return [f for f in corredores if f == nombre]

for entrada in ["Ana", "x' OR '1'='1", "O'Brien"]:
    try:
        a = buscar_pegado(entrada)
    except ValueError:
        a = "error de sintaxis"
    print(f"entrada: {entrada}")
    print("   pegado:   ", a)
    print("   parámetro:", buscar_parametro(entrada))`,
observa:['La segunda entrada devuelve a todo el mundo con la versión pegada. La tercera es un apellido normal y provoca un error. Un error al escribir una comilla es una pista clásica de que hay una inyección.']}],
ejercicios:[
{p:'Un proyecto tiene 60 dependencias y cada una tiene un 1 % de probabilidad de recibir un aviso grave este mes, de forma independiente. ¿Qué probabilidad hay, en porcentaje, de recibir al menos uno? Redondea a un decimal.',r:45.3,tol:0.1,u:'%',pista:'Calcula primero la probabilidad de no recibir ninguno: 0,99^{60}.',sol:'0,99^{60} = 0,547. El resto, 45,3 %, es la probabilidad de tener que actualizar algo. Conviene que hacerlo sea rutina.',py:'print(round((1-0.99**60)*100,1))'},
{p:'Escapas el texto `<b>Ana & Luis</b>` para HTML cambiando < por &lt;, > por &gt; y & por &amp;. ¿Cuántos caracteres tiene el resultado?',r:33,u:'caracteres',pista:'El original tiene 17. Cuenta cuánto añade cada sustitución.',sol:'Hay 2 signos < y 2 >, que pasan de 1 a 4 caracteres (3 más cada uno, 12 en total). El & pasa de 1 a 5 (4 más). 17 + 12 + 4 = 33.',py:'import html\nprint(len(html.escape("<b>Ana & Luis</b>",quote=False)))'},
{p:'Un campo acepta 6 tallas, 2 modelos y 3 colores, elegidos de listas. ¿Cuántas combinaciones válidas hay?',r:36,u:'combinaciones',pista:'Multiplica.',sol:'6 × 2 × 3 = 36. Con una lista de lo permitido puedes probarlas todas. Con «cualquier texto menos lo peligroso» es imposible.',py:'print(6*2*3)'}],
reto:{t:'Escapar para HTML',p:['Completa `escapar(texto)`. Sustituye `&` por `&amp;`, `<` por `&lt;`, `>` por `&gt;` y `"` por `&quot;`. Piensa en qué orden hacerlo para no escapar dos veces lo que acabas de escribir.'],
plantilla:String.raw`def escapar(texto):
    # El orden de las sustituciones importa
    return texto`,
solucion:String.raw`def escapar(texto):
    texto = texto.replace("&", "&amp;")
    texto = texto.replace("<", "&lt;")
    texto = texto.replace(">", "&gt;")
    return texto.replace('"', "&quot;")`,
casos:[['escapar("<script>")','"&lt;script&gt;"'],['escapar("Ana & Luis")','"Ana &amp; Luis"'],['escapar("")','""'],['escapar("&lt;")','"&amp;lt;"'],["escapar('a\"b')",'"a&quot;b"'],['escapar("dorsal 42")','"dorsal 42"']],
comentario:'El signo & va primero. Si lo dejas para el final, convierte el &lt; recién escrito en &amp;lt;. En un proyecto real usa `html.escape` o el escapado de tu plantilla.'},
practica:['En la revisión de código, sigue los datos externos desde que entran hasta que se usan. Busca texto pegado en consultas, órdenes del sistema con `shell=True`, rutas construidas con nombres de archivo del usuario y plantillas con el escapado desactivado.','Añade herramientas al proceso automático: análisis estático, avisos de dependencias y búsqueda de secretos. Encuentran fallos conocidos y baratos de corregir. Los errores de lógica, como olvidar comprobar el dueño, los encuentran las pruebas y las personas.','Si alguien te avisa de una vulnerabilidad, agradécelo y contesta. Publicar un archivo `security.txt` con un contacto facilita que te llegue a ti antes que a otros.'],
errores:[
['Buscar palabras prohibidas','Bloquear `OR` o `<script>` molesta a usuarios legítimos y se esquiva con variantes. Usa parámetros y escapado.'],
['Validar solo en el navegador','La petición se puede enviar con cualquier herramienta. El servidor repite todas las comprobaciones.'],
['Mostrar el error completo al usuario','Rutas, versiones y consultas ayudan a preparar el siguiente ataque. El detalle va al registro.'],
['Escapar al guardar','Acabarás mostrando `&amp;` en un correo o escapando dos veces. Guarda el original y escapa a la salida.']],
test:[
['¿Cuál es la defensa principal contra la inyección SQL?',['Quitar las comillas','Usar consultas con parámetros','Limitar la longitud del texto'],1,'Separan la orden de los datos. Los otros dos métodos se esquivan o rompen datos correctos.'],
['¿Cuándo se escapa el texto para HTML?',['Al recibirlo del formulario','Al guardarlo en la base de datos','Al escribirlo en la página'],2,'Cada destino necesita su propio escapado, así que se decide en la salida.'],
['El usuario elige la columna de ordenación. ¿Qué haces?',['Pasarla como parámetro de la consulta','Compararla con una lista fija de columnas','Pegarla en la consulta entre comillas'],1,'Los parámetros sirven para valores. Un nombre de columna es estructura y tiene que salir de tu lista.'],
['¿Qué aporta un archivo de bloqueo de versiones?',['Que todos instalan las mismas versiones','Que no tendrán vulnerabilidades','Que las bibliotecas se actualizan solas'],0,'Da instalaciones repetibles. Sigue siendo necesario actualizar.'],
['Al escribir O\'Brien, el buscador da un error de sintaxis. ¿Qué sospechas?',['Que la base no admite nombres extranjeros','Que el nombre se pega dentro de la consulta','Que falta un índice en la columna'],1,'La comilla está cerrando el texto. Es un síntoma de inyección.']],
fuentes:[['OWASP Top 10 de 2025 (inglés)','https://top10.owasp.org/2025/0x00_2025-Introduction/'],['OWASP · Prevención de inyección SQL (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html'],['OWASP · Prevención de XSS (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html'],['OWASP · Validación de entradas (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html']]
})

ampliar('19.09',{
minutos:60,
clave:'Tarde o temprano algo fallará. Los registros permiten enterarse y reconstruir lo ocurrido. Un plan escrito de antemano permite actuar en orden: contener primero, conservar pruebas, recuperar y aprender.',
objetivos:['Decidir qué eventos registrar y con qué campos.','Diseñar una alerta que no ahogue al equipo.','Ordenar las acciones de las primeras horas de un incidente.','Calcular los tiempos de detección y recuperación.'],
requiere:['18.10','19.01','04.03'],
abre:['19.10'],
desarrollo:[
{t:'Qué registrar',p:[
'Alguien pregunta: «¿quién descargó la lista de corredores el martes?». Si no hay registros, no hay respuesta. Si los registros dicen «operación realizada», tampoco.',
'Un evento útil contesta a cinco preguntas: **cuándo** (con zona horaria, mejor en UTC), **quién** (identificador de usuario y dirección), **qué** acción, **sobre qué** objeto y con qué **resultado**. Un formato estructurado, con campos separados, se puede filtrar y contar.',
{lista:['Registra inicios de sesión y fallos, cambios de permisos, accesos denegados, exportaciones y acciones de administración.','No registres contraseñas, tokens, números de tarjeta ni más datos personales de los necesarios.','Envía los registros a otro sistema. Quien toma el control de una máquina suele borrar los suyos.']}]},
{t:'Del registro a la alerta',p:[
'Guardar no es mirar. Una alerta es una regla que avisa a una persona, y la atención de las personas se agota. Si suena cien veces al día sin motivo, nadie mirará la que importa.',
'Piensa en un detector que acierta el 99 % de las veces. Suena bien. Si hay un ataque por cada 10.000 eventos, casi todas las alertas serán falsas. Es el efecto de la **tasa base** que viste en [[04.03]], y el ejercicio 2 te pide calcularlo.',
'Una buena alerta indica algo que requiere acción, dice qué hacer y tiene responsable. El resto va a un panel o a un resumen semanal.']},
{t:'Las fases de un incidente',p:[
{pasos:[
['Preparar','Contactos, accesos de emergencia, copias probadas y un documento con los pasos.'],
['Detectar y analizar','Confirmar que es real, estimar el alcance y abrir una cronología.'],
['Contener','Parar el daño: aislar una máquina, revocar claves, cerrar una ruta.'],
['Erradicar y recuperar','Quitar la causa, restaurar desde una fuente limpia y vigilar de cerca.'],
['Aprender','Una reunión sin buscar culpables, con tareas concretas y fechas.']]},
'La guía del NIST se revisó en abril de 2025 y encaja estas actividades en su marco general de gestión del riesgo: gobernar, identificar, proteger, detectar, responder y recuperar. La idea de fondo es que responder no es un trabajo aparte, sino parte del funcionamiento normal.']},
{t:'Las primeras horas',p:[
'La reacción instintiva es apagar o reinstalar. Con eso desaparece lo que había en memoria y a veces la única pista de la entrada. Si puedes, **aísla** el equipo de la red y haz una copia del disco antes de tocarlo.',
'Una persona coordina y otra apunta. Cada decisión se anota con su hora. Comunica por un canal que no dependa del sistema afectado: si han entrado en el correo, no planees la respuesta por correo.',
{nota:'Si hay datos personales afectados, el RGPD obliga a notificar a la autoridad de control en un máximo de 72 horas desde que se tiene constancia, salvo que sea improbable que haya riesgo para las personas. En España es la AEPD. Si el riesgo es alto, hay que avisar también a los afectados.'}]}
],
formal:[
{n:'Tiempo de detección',f:'TD = hora de detección − hora de inicio',d:'La media de varios incidentes se conoce por sus siglas en inglés, MTTD.'},
{n:'Tiempo de recuperación',f:'TR = hora de servicio normal − hora de detección',d:'MTTR suele referirse a esta media, pero cada empresa la mide a su manera. Escribe siempre la definición.'},
{n:'Precisión de una alerta',f:'P(ataque | alerta) = p·s / (p·s + (1 − p)·f)',d:'p es la proporción de eventos que son ataques, s la sensibilidad y f la tasa de falsas alarmas.'},
{n:'Regla de umbral',f:'alerta si hay ≥ N eventos del mismo origen en una ventana de W segundos',d:'Bajar N detecta antes y aumenta los falsos avisos.'}],
ejemplo:{t:'Una noche con demasiados fallos de sesión',p:[
'A las 2:10 una dirección empieza a probar contraseñas. A las 2:40 acierta la de un voluntario y descarga la lista de teléfonos. El equipo se entera a las 9:00 por la queja de un corredor.',
{pasos:[
['Reconstruye la cronología','Se cruza el registro de accesos con el de descargas usando la hora y el usuario.'],
['Calcula los tiempos','De 2:10 a 9:00 son 6 horas y 50 minutos hasta detectar.'],
['Decide la contención','Cerrar las sesiones del voluntario, cambiar su contraseña y bloquear la exportación.'],
['Busca la causa','No había límite de intentos ni segundo factor.']]}],
traza:{cab:['Hora','Suceso','Fuente','Lo que habría ayudado'],filas:[['2:10','Primer fallo de sesión','Registro de accesos','Límite de intentos'],['2:40','Acceso correcto tras 412 fallos','Registro de accesos','Alerta: éxito tras muchos fallos'],['2:43','Exportación de 3.000 teléfonos','Registro de la aplicación','Permiso de exportar solo a quien lo necesita'],['9:00','Queja de un corredor','Correo','Detección propia'],['9:25','Sesiones cerradas','Cronología','Procedimiento escrito']]},
fin:['El plazo de 72 horas empieza a contar a las 9:00 o poco después, cuando hay constancia de la brecha. No a las 2:43.','Cada fila de la última columna es una tarea para la revisión posterior.']},
codigo:[{t:'Detectar fuerza bruta en un registro',p:['El programa lee eventos, usa una ventana deslizante por dirección y avisa en dos situaciones: muchos fallos seguidos y un acierto que llega después de ellos.'],
src:String.raw`from collections import deque

registro = """10 10.0.0.5 ana fallo
12 10.0.0.9 voluntario fallo
14 10.0.0.9 voluntario fallo
15 10.0.0.5 ana ok
16 10.0.0.9 voluntario fallo
19 10.0.0.9 voluntario fallo
23 10.0.0.9 voluntario ok
90 10.0.0.7 luis fallo
200 10.0.0.7 luis fallo
330 10.0.0.7 luis fallo
440 10.0.0.7 luis fallo"""

UMBRAL, VENTANA = 4, 60
fallos = {}

for linea in registro.split("\n"):
    t, ip, usuario, resultado = linea.split()
    t = int(t)
    cola = fallos.setdefault(ip, deque())
    while cola and t - cola[0] > VENTANA:
        cola.popleft()
    if resultado == "fallo":
        cola.append(t)
        if len(cola) == UMBRAL:
            print(f"t={t:<4} AVISO {ip}: {len(cola)} fallos en {t - cola[0]} s")
    elif len(cola) >= UMBRAL:
        print(f"t={t:<4} URGENTE {ip}: entra {usuario} tras {len(cola)} fallos")

print("fin del registro")`,
observa:['Luis falla cuatro veces en seis minutos y no salta nada, porque la ventana es de 60 segundos. Un atacante paciente se esconde igual. Prueba con `VENTANA = 600` y piensa cuántos avisos falsos traería.']}],
ejercicios:[
{p:'Un ataque empieza a las 2:10 y se detecta a las 9:00. ¿Cuántos minutos es el tiempo de detección?',r:410,u:'minutos',pista:'Pasa las dos horas a minutos.',sol:'540 − 130 = 410 minutos.',py:'print(9*60-(2*60+10))'},
{p:'Un evento de cada 10.000 es un ataque. El detector avisa en el 99 % de los ataques y también en el 1 % de los eventos normales. ¿Qué porcentaje de avisos son ataques reales? Redondea a dos decimales.',r:0.98,tol:0.02,u:'%',pista:'Imagina 1.000.000 de eventos: 100 ataques y 999.900 normales.',sol:'Hay 99 avisos verdaderos y 9.999 falsos. 99 / 10.098 = 0,98 %. De cada cien avisos, uno es real.',py:'print(round(99/(99+9999)*100,2))'},
{p:'Con los mismos datos, reduces las falsas alarmas del 1 % al 0,01 %. ¿Qué porcentaje de avisos es real? Redondea a un decimal.',r:49.8,tol:0.1,u:'%',pista:'Ahora los falsos son 999.900 × 0,0001.',sol:'Quedan 99,99 falsos y 99 verdaderos: 49,8 %. Bajar las falsas alarmas mejora más que subir la sensibilidad.',py:'print(round(99/(99+99.99)*100,1))'}],
reto:{t:'Direcciones que superan el umbral',p:['Completa `sospechosas(eventos, n, ventana)`. Cada evento es `(tiempo, ip)` y representa un fallo. Están ordenados por tiempo. Devuelve, ordenadas alfabéticamente, las ip con al menos `n` fallos dentro de alguna ventana, es decir, con diferencia entre el primero y el último menor o igual que `ventana`.'],
plantilla:String.raw`def sospechosas(eventos, n, ventana):
    # Agrupa los tiempos por ip y mira cada grupo de n consecutivos
    pass`,
solucion:String.raw`def sospechosas(eventos, n, ventana):
    tiempos = {}
    for t, ip in eventos:
        tiempos.setdefault(ip, []).append(t)
    malas = []
    for ip, ts in tiempos.items():
        for i in range(len(ts) - n + 1):
            if ts[i + n - 1] - ts[i] <= ventana:
                malas.append(ip)
                break
    return sorted(malas)`,
casos:[['sospechosas([(1, "a"), (2, "a"), (3, "a")], 3, 10)','["a"]'],['sospechosas([(1, "a"), (2, "b"), (3, "a")], 3, 10)','[]'],['sospechosas([(0, "a"), (50, "a"), (100, "a")], 3, 99)','[]'],['sospechosas([(0, "a"), (50, "a"), (100, "a")], 3, 100)','["a"]'],['sospechosas([(1, "z"), (1, "b"), (2, "z"), (2, "b")], 2, 5)','["b", "z"]'],['sospechosas([], 2, 5)','[]']],
comentario:'Como los tiempos están ordenados, basta con comparar cada uno con el que está n − 1 posiciones después.'},
practica:['Un plan de una página que todo el mundo conoce vale más que uno de cincuenta que nadie ha leído. Debe tener teléfonos, quién decide, cómo revocar accesos y dónde están las copias.','Haz un simulacro una vez al año. Reúne al equipo una hora y plantea un caso: «ha aparecido una clave nuestra en un foro». Descubrirás qué permisos faltan y qué nadie sabe hacer.','En España, INCIBE ofrece ayuda a ciudadanos y empresas en el teléfono gratuito 017 y publica guías de gestión de incidentes para el sector privado.'],
errores:[
['Apagar la máquina enseguida','Se pierden pruebas que están en memoria. Aísla de la red y conserva una copia si es posible.'],
['Registrar de más','Contraseñas o datos personales en los registros convierten una herramienta de defensa en otra filtración.'],
['Relojes sin sincronizar','Si dos servidores difieren en cinco minutos, la cronología sale mal. Usa sincronización horaria y UTC.'],
['Buscar culpables en la revisión','La gente deja de contar lo que sabe. Pregunta qué permitió el fallo y cambia eso.']],
test:[
['¿Qué se hace antes, contener o buscar la causa de fondo?',['Contener','Buscar la causa','Redactar el informe'],0,'Primero se para el daño. La causa se investiga con las pruebas conservadas.'],
['¿Por qué enviar los registros a otro sistema?',['Para poder borrarlos antes en el original','Para que un intruso no pueda borrarlos','Para que no contengan datos personales'],1,'Quien controla la máquina controla sus archivos locales.'],
['Un detector acierta mucho, pero los ataques son rarísimos. ¿Qué ocurre?',['La mayoría de avisos pueden ser falsos','Casi todos los avisos serán ciertos','Se escaparán casi todos los ataques'],0,'Es el efecto de la tasa base: un porcentaje pequeño de muchísimos eventos normales supera a los ataques.'],
['¿Desde cuándo cuentan las 72 horas del RGPD?',['Desde el momento en que empezó el ataque','Desde que se conoce la brecha','Desde que se termina de arreglar'],1,'Empieza cuando el responsable tiene constancia de que ha habido una brecha de datos personales.'],
['¿Qué campo no debe aparecer en un registro?',['El identificador del usuario','La contraseña que escribió','La dirección desde la que entró'],1,'Ni siquiera la incorrecta: a menudo es la correcta con una letra cambiada, o la de otra web.']],
fuentes:[['OWASP · Logging Cheat Sheet (inglés)','https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html'],['NIST SP 800-61 revisión 3 (inglés)','https://csrc.nist.gov/pubs/sp/800/61/r3/final'],['AEPD · Notificación de brechas de datos personales','https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/brechas-de-datos-personales-notificacion'],['INCIBE-CERT · Gestión de ciberincidentes en el sector privado (PDF)','https://www.incibe.es/sites/default/files/contenidos/guias/doc/incibe-cert_gestion_ciberincidentes_sector_privado.pdf']]
})

ampliar('19.10',{
minutos:55,
clave:'Una copia de seguridad solo existe si sabes restaurarla. El diseño empieza por dos preguntas de negocio: cuánto trabajo puedes perder y cuánto tiempo puedes estar parado. De ahí salen la frecuencia, el lugar y el tipo de copia.',
objetivos:['Traducir las necesidades a RPO y RTO.','Comparar copias completas, incrementales y diferenciales.','Aplicar la regla 3-2-1 y saber de qué protege cada copia.','Planificar y medir una prueba de restauración.'],
requiere:['07.09','15.07','19.09'],
abre:['18.03','20.10'],
desarrollo:[
{t:'Dos preguntas antes de copiar nada',p:[
'El servidor de la carrera se rompe el sábado a las 17:00. La última copia es de las 3:00 de la madrugada. Se han perdido 14 horas de inscripciones. ¿Es aceptable? Lo decide quien organiza la carrera, y conviene preguntarlo antes.',
'El **RPO** (objetivo de punto de recuperación) es la cantidad máxima de datos que aceptas perder, medida en tiempo. Si es una hora, hay que copiar al menos cada hora.',
'El **RTO** (objetivo de tiempo de recuperación) es el tiempo máximo que aceptas estar parado. Incluye enterarse, conseguir una máquina, copiar los datos y comprobar que todo funciona.',
'Los dos cuestan dinero cuanto más pequeños son. Una web de resultados históricos puede admitir un día. La de inscripciones, en la semana de la carrera, quizá quince minutos.']},
{t:'Completa, incremental y diferencial',p:[
{tabla:{cab:['Tipo','Qué copia','Espacio','Qué hace falta para restaurar'],filas:[['Completa','Todo','Mucho','Una copia'],['Diferencial','Lo cambiado desde la última completa','Crece cada día','La completa y la última diferencial'],['Incremental','Lo cambiado desde la copia anterior','Poco','La completa y todas las incrementales en orden']]}},
'La incremental ahorra espacio y alarga la restauración. Además, si falta una pieza de la cadena, no se puede llegar más allá de ese punto. Muchos programas actuales guardan bloques sin repetir y permiten restaurar cualquier fecha como si fuera completa. La idea de fondo no cambia: ¿qué piezas necesito y dónde están?']},
{t:'La regla 3-2-1',p:[
'Tres copias de los datos contando la original, en dos tipos de soporte y una fuera del lugar. Cada número protege de algo distinto:',
{lista:['**Tres copias:** un fallo mientras restauras no te deja sin nada.','**Dos soportes:** un defecto común de un modelo de disco no afecta a todo.','**Una fuera:** incendio, robo o inundación.']},
'El secuestro de datos (ransomware) obliga a añadir algo: una copia **desconectada o que no se pueda modificar**. Si el servidor puede borrar sus copias, quien entre en el servidor también.',
{nota:'Un disco en espejo (RAID) o una réplica de la base de datos no son copias de seguridad. Si borras una tabla por error, el borrado se replica en milisegundos.'}]},
{t:'Restaurar es la prueba',p:[
'Los fallos típicos se descubren al restaurar: el proceso lleva meses dando error, falta una carpeta, la copia está cifrada y nadie tiene la clave, o tarda dos días en descargarse.',
{pasos:[
['Restaura en un sitio aparte','Nunca encima de producción.'],
['Comprueba el contenido','Cuenta filas, compara resúmenes de archivos y abre la aplicación.'],
['Cronometra','Compara con el RTO.'],
['Apunta y corrige','Actualiza el documento con lo que no estaba escrito.']]},
'Recuerda que las copias contienen datos personales. Se cifran, se controlan los accesos y se borran cuando vence su plazo.']}
],
formal:[
{n:'Pérdida máxima de datos',f:'pérdida ≤ intervalo entre copias + duración de la copia',d:'Si el fallo llega justo antes de terminar una copia, hay que volver a la anterior.'},
{n:'Tiempo de recuperación',f:'T = detección + preparación + tamaño / velocidad + comprobación',d:'La transferencia es solo una parte. Compárala con el RTO sumando todas.'},
{n:'Piezas para restaurar el día d',f:'incremental: completa + d copias      diferencial: completa + 1',d:'Con la completa en el día 0 y una copia diaria.'},
{n:'Perder todas las copias',f:'P = p_{1} · p_{2} · p_{3}',d:'Solo vale si los fallos son independientes. En la misma habitación o con la misma contraseña no lo son.'}],
ejemplo:{t:'Una semana de copias',p:[
'La base ocupa 100 GB y cada día cambian 5 GB distintos. El domingo se hace una copia completa y de lunes a sábado una pequeña. El sábado por la noche hay que restaurar.',
{pasos:[
['Suma el espacio','Con completas diarias serían 7 × 100 = 700 GB.'],
['Incrementales','100 + 6 × 5 = 130 GB. Para restaurar se leen los 130 GB en orden.'],
['Diferenciales','La del lunes ocupa 5 GB, la del martes 10 y la del sábado 30. En total 100 + 5 + 10 + 15 + 20 + 25 + 30 = 205 GB.'],
['Restaurar con diferenciales','Se leen 100 + 30 = 130 GB en dos piezas.']]}],
traza:{cab:['Estrategia','Espacio en la semana','Piezas para el sábado','Si se estropea la del miércoles'],filas:[['Completa diaria','700 GB','1','Se pierde solo esa fecha'],['Diferencial','205 GB','2','Se pierde solo esa fecha'],['Incremental','130 GB','7','No se puede pasar del martes']]},
fin:['La última columna suele olvidarse. El ahorro de la incremental se paga con dependencia de toda la cadena, y se compensa haciendo completas más a menudo y verificando cada pieza.']},
codigo:[{t:'Qué copias hacen falta',p:['El programa guarda una lista de copias y calcula la cadena necesaria para volver a un día concreto. Después simula que una pieza se ha perdido.'],
src:String.raw`copias = [(0, "completa", 100), (1, "incremental", 5), (2, "incremental", 5),
          (3, "incremental", 5), (4, "completa", 104), (5, "incremental", 6)]

def cadena(copias, dia, rotas=()):
    """Devuelve la última cadena utilizable que no pasa de ese día."""
    actual = []
    for d, tipo, gb in copias:
        if d > dia:
            break
        if tipo == "completa" and d not in rotas:
            actual = [(d, gb)]
            entera = True
        elif d in rotas:
            entera = False
        elif actual and entera:
            actual.append((d, gb))
    return actual

VELOCIDAD = 0.1   # GB por segundo
for dia, rotas in [(3, ()), (5, ()), (3, (2,)), (5, (4,))]:
    c = cadena(copias, dia, rotas)
    gb = sum(x for _, x in c)
    hasta = c[-1][0]
    print(f"objetivo día {dia}, rotas {rotas}: usa {[d for d, _ in c]}, "
          f"llega al día {hasta}, {gb} GB, {gb / VELOCIDAD / 60:.0f} min")`,
observa:['En el último caso falta la completa del día 4. La incremental del día 5 no sirve sin ella y hay que volver al día 3.','Prueba con una velocidad de 0,01 GB por segundo, propia de una conexión lenta a internet. Compara el tiempo con el RTO que habías imaginado.']}],
ejercicios:[
{p:'Se hace una copia cada 6 horas y cada copia tarda 30 minutos. En el peor caso, ¿cuántos minutos de datos se pierden?',r:390,u:'minutos',pista:'El fallo llega justo antes de que termine la copia siguiente.',sol:'La última copia válida refleja el estado de su inicio. Desde ahí pasan 6 horas hasta la siguiente y 30 minutos más hasta que termina: 390 minutos.',py:'print(6*60+30)'},
{p:'Hay que restaurar 900 GB a 125 MB por segundo. Usa 1 GB = 1.000 MB. ¿Cuántas horas dura solo la transferencia?',r:2,u:'horas',pista:'Pasa a MB, divide y convierte los segundos.',sol:'900.000 / 125 = 7.200 segundos = 2 horas. Suma la preparación y la comprobación antes de compararlo con el RTO.',py:'print(900000/125/3600)'},
{p:'Una completa de 200 GB el día 0 y diferenciales diarias, con 8 GB nuevos cada día. ¿Cuántos GB se leen para restaurar el día 5?',r:240,u:'GB',pista:'La diferencial del día 5 contiene los cambios de cinco días.',sol:'200 + 5 × 8 = 240 GB, repartidos en dos piezas.',py:'print(200+5*8)'}],
reto:{t:'Qué copias conservar',p:['Completa `conservar(dias, hoy)`. `dias` es una lista ordenada de enteros con el día de cada copia. Se conservan las de los últimos 7 días (hoy − día < 7) y, de las más antiguas, solo las hechas en un día múltiplo de 7. Devuelve la lista de días conservados en orden.'],
plantilla:String.raw`def conservar(dias, hoy):
    # Recientes: todas. Antiguas: solo una por semana
    pass`,
solucion:String.raw`def conservar(dias, hoy):
    return [d for d in dias if hoy - d < 7 or d % 7 == 0]`,
casos:[['conservar([1, 7, 8, 14, 15, 20], 20)','[7, 14, 15, 20]'],['conservar([13], 20)','[]'],['conservar([14], 20)','[14]'],['conservar([], 20)','[]'],['conservar(list(range(0, 22)), 21)','[0, 7, 14, 15, 16, 17, 18, 19, 20, 21]']],
comentario:'Es una versión corta del esquema abuelo, padre e hijo: detalle en lo reciente y menos copias al alejarse. En la práctica se añade un límite también para las semanales.'},
practica:['Para tus proyectos: el código está en Git y en un servidor remoto, la base de datos se exporta cada noche a otro proveedor, y una vez al mes se restaura en local. Con eso cubres casi todos los accidentes.','Vigila las copias como un servicio más. La alerta útil es «no hay copia nueva desde hace más de 26 horas», que también salta si el proceso ni siquiera arranca.','No olvides lo que no está en la base: archivos subidos por usuarios, configuración, certificados, claves de cifrado y el documento con los pasos. Guarda ese documento donde puedas leerlo con todo caído.'],
errores:[
['Tratar la sincronización como copia','Una carpeta sincronizada propaga los borrados y los archivos cifrados por un ataque. Hace falta historial de versiones.'],
['Dejar las copias accesibles desde el servidor','Un atacante con esos permisos las borra primero. Separa las cuentas y usa almacenamiento que impida modificar.'],
['No probar la restauración','El aviso de «copia correcta» solo dice que el programa terminó.'],
['Copiar los archivos de una base de datos en marcha','Pueden quedar a medias. Usa la herramienta de la base de datos o una instantánea consistente.']],
test:[
['El RPO es de una hora. ¿Qué te obliga a hacer?',['Tener el servicio funcionando en menos de una hora tras el fallo','Tener copias de no más de una hora de antigüedad','Guardar cada copia durante una hora'],1,'Mide los datos que aceptas perder. El tiempo parado lo mide el RTO.'],
['Alguien borra una tabla por error en una base con réplica. ¿Qué pasa?',['La réplica conserva la tabla y se restaura','El borrado llega también a la réplica','La réplica rechaza el borrado'],1,'La réplica protege de un fallo de máquina. Copia fielmente los errores.'],
['¿Qué estrategia necesita más piezas para restaurar?',['Completa','Diferencial','Incremental'],2,'Hace falta la completa y todas las incrementales posteriores.'],
['¿Qué aporta una copia que no se puede modificar?',['No hace falta comprobar que se restaura','Resiste a quien toma el control del servidor','Se restaura más deprisa que las otras'],1,'Ni un error ni un atacante con las credenciales pueden borrarla durante el plazo fijado.'],
['¿Cómo sabes que una copia sirve?',['El programa de copia terminó sin errores','El archivo ocupa lo que esperabas','La has restaurado y has comprobado los datos'],2,'Las otras dos son buenas señales, pero no detectan que falte contenido o la clave.']],
fuentes:[['CISA · Copias de los datos de la empresa (inglés)','https://www.cisa.gov/back-business-data'],['INCIBE · Copias de seguridad, una guía para el empresario','https://www.incibe.es/empresas/blog/copias-seguridad-guia-aproximacion-el-empresario'],['INCIBE · Cómo proteger la información paso a paso','https://www.incibe.es/empresas/blog/copias-de-seguridad-como-proteger-la-informacion-de-tu-empresa-paso-paso']]
})
