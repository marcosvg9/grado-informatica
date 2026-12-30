dato('uber-tempe',{
area:'personas',anio:2018,fecha:'18 de marzo de 2018',
titulo:'El coche autónomo que cambió de opinión',
pregunta:'¿De qué sirve detectar un obstáculo si el sistema no decide qué es?',
resumen:'Un coche de pruebas de Uber atropelló en Tempe, Arizona, a una persona que cruzaba empujando una bicicleta. Los sensores la detectaron 5,6 segundos antes. El programa cambió varias veces de idea sobre qué era y en cada cambio olvidaba hacia dónde se movía.',
datos:[['Primera detección','5,6 s antes del impacto'],['Velocidad','45 millas por hora, unos 72 km/h'],['Pausa antes de frenar','1 s'],['Investigación','NTSB, informe HAR-19/03']],
situacion:[
'Trabajas en el programa que conduce. Los coches de prueba dan frenazos por falsas alarmas, como bolsas o sombras, y son peligrosos para quien viene detrás. El equipo propone esperar un segundo antes de una frenada de emergencia. En ese segundo, el sistema confirma el peligro o la persona al volante actúa.',
'También se ha desactivado el freno automático de fábrica del coche, para que los dos sistemas no den órdenes contradictorias. Hasta hace poco iban dos personas en cada vehículo. Ahora va una.'],
decide:'¿Aceptas la pausa de un segundo? ¿Qué condiciones pondrías?',
cronologia:{cab:['Antes del impacto','Qué cree el sistema'],filas:[
['5,6 s','Detecta algo con el radar. Lo clasifica como vehículo.'],
['5,2 s','«Otro» objeto, parado.'],
['4,2 a 2,7 s','Alterna entre vehículo y «otro».'],
['2,6 s','Bicicleta, parada.'],
['2,5 s','Bicicleta que avanza por el carril de al lado.'],
['1,5 s','«Otro», en parte dentro de su camino. Prepara un rodeo.'],
['1,2 s','Bicicleta dentro de su camino. Emergencia. Empieza la pausa de un segundo.'],
['0,2 s','Termina la pausa. Empieza a reducir y avisa.'],
['0,02 s','La persona al volante toma el control.']]},
despues:['La persona atropellada murió. Quien iba al volante había mirado repetidamente su teléfono durante el trayecto. Uber suspendió las pruebas y en 2020 vendió esa división.'],
causa:[
{t:'Una memoria que se borraba',p:[
'Para predecir hacia dónde va un objeto hacen falta varias posiciones seguidas. Cada vez que cambiaba la etiqueta, el programa descartaba las posiciones anteriores. Con una sola, lo suponía quieto o siguiendo su carril. La persona llevaba segundos cruzando y el sistema empezaba de cero una y otra vez.']},
{t:'Un caso que no existía',p:[
'El diseño no contemplaba peatones cruzando fuera de un paso. El programa nunca llegó a clasificarla como peatón. Un sistema solo elige entre las opciones que le han dado.']},
{t:'La última defensa era una persona aburrida',p:[
'Vigilar durante horas algo que casi siempre funciona es una tarea que las personas hacemos mal. Se conoce como complacencia ante la automatización. La agencia señala que la empresa no la vigilaba ni la compensaba, y que quitar a la segunda persona eliminó una protección.']}],
codigo:{t:'Seguir a un objeto que cambia de nombre',p:['La persona se acerca al camino del coche a 1,4 metros por segundo. Las etiquetas cambian como en la tabla, simplificadas. Compara los dos seguimientos.'],
src:String.raw`VELOCIDAD = 1.4
etiquetas = ["vehículo", "otro", "vehículo", "otro", "bicicleta",
             "bicicleta", "otro", "bicicleta"]
tiempos = [5.6, 5.2, 4.2, 3.4, 2.6, 2.5, 1.5, 1.2]

def seguir(olvida):
    historia = []
    anterior = None
    for t, etiqueta in zip(tiempos, etiquetas):
        if olvida and etiqueta != anterior:
            historia = []
        anterior = etiqueta
        historia.append((t, VELOCIDAD * t))    # distancia al camino del coche
        if len(historia) >= 2:
            (t0, d0), (t1, d1) = historia[0], historia[-1]
            v = (d0 - d1) / (t0 - t1)
            if v > 0 and d1 - v * t1 < 0.5:
                return t
    return None

for olvida in [True, False]:
    aviso = seguir(olvida)
    print("Olvida al cambiar de etiqueta:" if olvida else "Conserva las posiciones:      ",
          "avisa a", aviso, "s del impacto")

v = 45 * 0.44704
print(f"A {v:.1f} m/s, frenando a 7 m/s2, el coche se para en {v * v / 14:.1f} m")
print(f"A 5.2 s del impacto estaba a {v * 5.2:.1f} m")
`,
observa:['El seguimiento que conserva la historia no sabe mejor qué es el objeto. Solo sabe que algo se acerca, y con eso basta para frenar. En este modelo sencillo la diferencia es de casi tres segundos.']},
ejercicios:[
{p:'Una milla por hora son 0,447 m/s. ¿Cuántos metros por segundo son 45 millas por hora? Da un decimal.',r:20.1,tol:0.05,u:'m/s',pista:'Multiplica.',sol:['45 · 0,447 = 20,1 m/s, unos 72 km/h.'],py:'print(45*0.447)'},
{p:'¿Cuántos metros recorre a 20,1 m/s durante la pausa de un segundo?',r:20.1,tol:0.05,u:'m',pista:'Velocidad por tiempo.',sol:['20,1 m, el largo de cinco coches, sin reducir la velocidad.'],py:'print(20.1*1)'},
{p:'Con una frenada de 7 m/s², ¿qué distancia necesita para pararse desde 20,1 m/s? Usa v² / (2a) y da un decimal.',r:28.9,tol:0.06,u:'m',pista:'20,1 al cuadrado son 404,01.',sol:['404,01 / 14 = 28,9 m. A 5,6 segundos del impacto le quedaban unos 112 m. Los 7 m/s² son una suposición razonable para asfalto seco.'],py:'print(20.1**2/14)'}],
informe:[
'La NTSB estableció como causa probable que la persona al volante no vigilaba la carretera porque miraba su teléfono. Entre los factores que contribuyeron señala la evaluación de riesgos insuficiente de Uber, la falta de supervisión de quienes conducían, una cultura de seguridad inadecuada y una regulación débil en Arizona. También cita el estado de la víctima y que cruzaba fuera del paso.',
'Una causa probable no es una sentencia ni reparte culpas en porcentajes. La agencia investiga para evitar otros accidentes, y sus conclusiones no equivalen a responsabilidad civil o penal. Al citar el caso, incluye las dos partes: la distracción y el diseño que la convirtió en la única defensa.'],
cambios:[
['Conservar el movimiento','Uber cambió el programa para no perder la historia al cambiar la etiqueta.'],
['Frenar ante la duda','También eliminó la pausa y dejó activo el freno de fábrica durante las pruebas.'],
['Vigilar a quien vigila','Volvió a poner dos personas por coche y sistemas que detectan si se aparta la vista.'],
['Plan de seguridad','La NTSB pidió que las empresas documenten cómo gestionan los riesgos antes de probar en la calle.']],
respuesta:[
'Una pausa puede ser aceptable en un circuito cerrado. En la calle solo se sostiene si otra barrera actúa durante ese segundo: un aviso sonoro inmediato, un frenado suave desde el principio o el freno de fábrica. En Tempe no había ninguna.',
'La condición más importante es medir la otra parte. Los frenazos falsos se contaban, porque molestaban. Los casos en que la pausa impediría evitar un choque no se contaban.',
'Pedirías también que la persona al volante recibiera ayuda para mantener la atención. Confiarle la última defensa y quitarle a su compañero va en la dirección contraria.'],
test:[
['¿Qué ocurría cuando cambiaba la etiqueta?',['Se perdían las posiciones anteriores del objeto','El coche frenaba','Se apagaba el radar'],0,'Sin historia no se puede calcular hacia dónde se mueve.'],
['¿Por qué no fue clasificada como peatón?',['El diseño no contemplaba peatones fuera de un paso','El radar estaba averiado','Era de noche y no había cámaras'],0,'Los sensores la detectaron. Faltaba la opción correcta en el programa.'],
['¿Qué error de diseño hay en confiar la última defensa a una persona?',['La atención decae al vigilar algo que casi nunca falla','Las personas no saben frenar','Está prohibido en todas partes'],0,'Es un efecto conocido y hay que diseñar contando con él.'],
['¿Qué es una causa probable en un informe de la NTSB?',['Una conclusión técnica para evitar otros accidentes','Una condena penal','Un reparto de porcentajes de culpa'],0,'La responsabilidad legal se decide por otro camino.']],
fichas:['23.08','21.07','21.03','29.05'],
fuentes:[['NTSB, informe HAR-19/03 (en inglés)','https://ntsb.gov/investigations/accidentreports/reports/har1903.pdf'],['NTSB, página de la investigación','https://www.ntsb.gov/investigations/Pages/HWY18MH010.aspx']]
})

dato('alerta-hawai',{
area:'personas',anio:2018,fecha:'13 de enero de 2018',
titulo:'Hawái y la alerta que no era un simulacro',
pregunta:'¿Protege de algo una ventana que pregunta «¿Seguro?»?',
resumen:'Un sábado por la mañana, los móviles de Hawái recibieron un aviso de misil balístico que terminaba con «esto no es un simulacro». No había ningún misil. La corrección tardó 38 minutos, porque nadie había preparado ese mensaje.',
datos:[['Falsa alerta','8:07, hora de Hawái'],['Corrección a los móviles','8:45'],['Mensaje previo en redes','8:20'],['Personas necesarias para enviarla','1']],
situacion:[
'Diseñas el programa con el que se envían las alertas. Las pruebas y los avisos reales comparten pantalla, usuario y plantillas. Al pulsar, sale siempre la misma pregunta: «Are you sure that you want to send this Alert?», es decir, si quieres enviar la alerta.',
'El equipo de emergencias pide que enviar sea muy rápido, porque un misil deja unos veinte minutos o menos. Hacen simulacros a menudo, también sin avisar.'],
decide:'Describe cómo cambiarías la pantalla sin que una alerta de verdad tarde más de unos segundos extra.',
cronologia:{cab:['Hora de Hawái','Qué ocurre'],filas:[
['8:00','Cambio de turno. Quien supervisa de noche organiza un simulacro. Quien supervisa de día entiende mal cuándo será.'],
['8:05','Suena la grabación del simulacro. Empieza con «exercise» tres veces, pero incluye la frase «this is not a drill».'],
['8:07','Una persona del turno envía la alerta real.'],
['8:12','Se cancela la repetición. Los avisos ya recibidos siguen en los móviles.'],
['8:20','La agencia lo desmiente en Facebook y Twitter.'],
['8:24','El gobernador comparte el mensaje. Dijo que no lo hizo antes porque no recordaba su contraseña.'],
['8:45','Llega a los móviles la corrección.']]},
despues:['Cinco minutos bastaron para saber que era falsa. El resto del tiempo se fue en averiguar cómo decirlo por el mismo canal.'],
causa:[
{t:'Una pregunta que no informa',p:[
'La confirmación era idéntica en pruebas y en avisos reales. No enseñaba el texto ni a cuánta gente llegaría. Quien la ve cada día aprende a pulsar «Sí» sin leer. Además, una pregunta así no ayuda si la persona cree que el ataque es real: contestará que sí con toda convicción.']},
{t:'Un simulacro que decía no serlo',p:[
'La grabación se apartó del guion aprobado. Otras personas de la sala entendieron que era un ejercicio. Quien estaba en el puesto declaró por escrito que creyó que era de verdad.']},
{t:'Sin camino de vuelta',p:[
'Cancelar solo impedía nuevos envíos. No existía una plantilla de «falsa alarma» y hubo que redactarla y consultar con la agencia federal qué código usar. Lo trabajas en [[28.08]].']}],
codigo:{t:'Tres formas de confirmar',p:['Cada diseño recibe lo que quería hacer la persona y lo que ha seleccionado. Fíjate en qué errores detiene cada uno.'],
src:String.raw`def generica(quiere, elegido, segunda):
    return True                       # se pulsa «Sí» por costumbre

def con_texto(quiere, elegido, segunda):
    # Hay que escribir REAL o PRUEBA. La persona escribe lo que quería hacer.
    return quiere == elegido

def dos_personas(quiere, elegido, segunda):
    # Otra persona, por separado, dice qué cree que toca.
    return con_texto(quiere, elegido, segunda) and segunda == elegido

situaciones = [
    ("Se equivoca de botón", "PRUEBA", "REAL", "PRUEBA"),
    ("Cree que el ataque es real", "REAL", "REAL", "PRUEBA"),
    ("Ataque de verdad", "REAL", "REAL", "REAL"),
]
for nombre, quiere, elegido, segunda in situaciones:
    print(nombre)
    for f in [generica, con_texto, dos_personas]:
        print("  ", f.__name__.ljust(13), "envía" if f(quiere, elegido, segunda) else "se detiene")
`,
observa:['Escribir una palabra evita el error de pulsar donde no toca. No evita una creencia equivocada. Para eso hace falta otra persona con su propia información. Los tres diseños dejan salir la alerta de verdad.']},
ejercicios:[
{p:'¿Cuántos minutos pasaron entre la falsa alerta y la corrección en los móviles?',r:38,u:'minutos',pista:'De 8:07 a 8:45.',sol:['45 − 7 = 38 minutos.'],py:'print(45-7)'},
{p:'Una persona envía por error 1 de cada 1.000 veces. Si una segunda, independiente, deja pasar 1 de cada 100 de esos errores, ¿cada cuántas veces se escapa uno?',r:100000,u:'veces',pista:'Multiplica 1.000 por 100.',sol:['1 de cada 100.000. Si la segunda persona firma sin mirar, volvemos a 1 de cada 1.000.'],py:'print(1000*100)'},
{p:'Confirmar entre dos personas añade 15 segundos. ¿Qué porcentaje es de un aviso con 20 minutos de margen? Da dos decimales.',r:1.25,tol:0.005,u:'%',pista:'20 minutos son 1.200 segundos.',sol:['15 / 1.200 = 1,25 %. El margen de 20 minutos es orientativo.'],py:'print(1500/1200)'}],
informe:[
'El informe es de la FCC, la agencia que regula las comunicaciones en EE. UU. Es preliminar y advierte de que quien envió la alerta no quiso declarar ante ella, así que se apoya en un escrito suyo y en otros testimonios.',
'Al principio se dijo que alguien había «pulsado el botón equivocado». La declaración posterior cuenta otra cosa: seleccionó la alerta real porque creyó en ella. La diferencia importa para el diseño, porque una pantalla más clara resuelve lo primero y no lo segundo.'],
cambios:[
['Dos personas','Hawái pasó a exigir que dos personas autorizadas validen cada alerta y cada prueba.'],
['La corrección ya escrita','Se creó una plantilla de falsa alarma para los dos sistemas de aviso.'],
['Pruebas con otro aspecto','El informe describe prácticas habituales: otro acceso, colores distintos y marcas de agua.'],
['Avisar de los simulacros','Quienes supervisan deben saberlo antes.']],
respuesta:[
'Separa los dos mundos. El modo de pruebas usa otro acceso, otro color y no está conectado a los móviles. Así, equivocarse en una prueba no puede llegar a nadie.',
'En el modo real, la confirmación muestra el texto exacto y el número aproximado de destinatarios, y pide el visto bueno de otra persona. Son unos segundos y se pueden ensayar.',
'La mejora más barata es el botón de rectificar, con el mensaje escrito de antemano. Habría reducido 38 minutos a unos 5.'],
test:[
['¿Por qué no protegía la pregunta de confirmación?',['Era igual en pruebas y en avisos reales','Aparecía después del envío','Estaba en letra pequeña'],0,'Una pregunta que siempre es la misma se contesta por costumbre.'],
['¿Qué error detiene la segunda persona y no una pantalla más clara?',['Creer que el ataque es real','Pulsar en la línea de al lado','Escribir mal una fecha'],0,'Quien está convencido confirma cualquier pregunta. Hace falta otra fuente de información.'],
['¿Por qué tardó tanto la corrección?',['No había un mensaje ni un procedimiento preparados','Los móviles estaban apagados','Hubo que esperar a que pasara el misil'],0,'La agencia supo pronto que era falsa. No sabía cómo comunicarlo por el mismo canal.'],
['¿Qué conviene mostrar en una confirmación importante?',['Qué se va a enviar y a quién','Solo los botones Sí y No','Un código de error'],0,'La persona debe poder comparar lo que va a pasar con lo que quería hacer.']],
fichas:['28.08','28.09','28.01','17.01'],
fuentes:[['FCC, informe preliminar del 30 de enero de 2018 (en inglés)','https://docs.fcc.gov/public/attachments/DOC-348923A2.pdf'],['NPR, resumen del informe','https://www.npr.org/sections/thetwo-way/2018/01/30/581853255/hawaii-missile-drill-stated-this-is-not-a-drill-resulting-in-false-alert']]
})
