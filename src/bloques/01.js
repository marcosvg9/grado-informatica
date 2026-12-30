// Bloque 01 · Introducción a la informática
ampliar('01.01',{
minutos:50,
clave:'La historia de la computación es la de una separación: primero el cálculo se separa de la persona, luego el programa se separa de la máquina. Cuando el programa pasa a la memoria, el mismo aparato sirve para cualquier tarea.',
objetivos:['Ordenar los hitos principales y decir qué problema resolvió cada uno.','Explicar qué es un programa almacenado y por qué fue un cambio tan grande.','Seguir a mano la ejecución de un programa en una máquina mínima.','Estimar un crecimiento por duplicación, como el del número de transistores.'],
requiere:[],
abre:['01.02','06.01','13.07'],
desarrollo:[
{t:'Antes de las máquinas: calcular era un oficio',p:[
'Durante siglos, las tablas de logaritmos, de mareas o de astronomía las calculaban personas. Tardaban meses y se equivocaban, tanto al sumar como al copiar. Un barco podía perder el rumbo por una cifra mal impresa.',
'Charles Babbage quiso quitar a las personas de esa cadena. En 1822 presentó un modelo de su **máquina diferencial**, pensada para calcular e imprimir tablas usando solo sumas. Hacía una única clase de trabajo. No llegó a terminarla.',
'Hacia 1837 describió algo distinto, la **máquina analítica**. Tenía un almacén para los números, un molino que operaba con ellos y tarjetas perforadas que indicaban qué hacer. La idea de las tarjetas venía del telar de Jacquard, que tejía dibujos diferentes cambiando las tarjetas y no el telar.']},
{t:'El primer programa publicado',p:[
'En 1843 Ada Lovelace tradujo un artículo sobre la máquina analítica y le añadió unas notas más largas que el texto original. La nota G detalla paso a paso cómo calcular números de Bernoulli. Suele citarse como el primer programa publicado, aunque los historiadores discuten cuánto hay de Babbage en él.',
'Más importante que la fecha es lo que Lovelace vio: si una máquina manipula símbolos siguiendo reglas, esos símbolos pueden representar cosas que no son cantidades. Puso el ejemplo de la música. Es justo lo que harás en [[01.04]] y [[01.05]].']},
{t:'De los relés a las válvulas',p:[
'En 1936 Alan Turing describió una máquina imaginaria capaz de ejecutar cualquier procedimiento mecánico, y otra que podía imitar a todas las demás si se le daba su descripción. La teoría de la máquina universal existía antes que los ordenadores electrónicos. La estudiarás en [[13.07]].',
'El ENIAC se presentó en 1946. Usaba unas 18.000 válvulas y hacía unas 5.000 sumas por segundo, mucho más que cualquier aparato con relés. Tenía un inconveniente serio: para cambiar de problema había que recolocar cables e interruptores, y eso podía llevar días. Calcular era rápido y programar era lento.']},
{t:'El programa entra en la memoria',p:[
'La solución fue guardar las instrucciones en la misma memoria que los datos, como números. Eso es un **ordenador de programa almacenado**. Cambiar de tarea pasa a ser cargar otros números. Un informe firmado por John von Neumann en 1945 difundió el diseño, aunque la idea se había desarrollado en el equipo del ENIAC, con Eckert y Mauchly.',
'El 21 de junio de 1948, en Mánchester, una máquina experimental conocida como Baby ejecutó el primer programa almacenado electrónicamente. Tenía 32 palabras de 32 bits de memoria. El programa buscaba el mayor divisor de 2^{18} distinto de él mismo probando números uno a uno, y tardó 52 minutos en dar la respuesta: 131.072.',
{nota:'Que las instrucciones sean datos tiene consecuencias enormes. Un programa puede leer, producir o transformar otros programas. Eso hacen los compiladores, los sistemas operativos y también los virus.'}]},
{t:'Más pequeño, más barato, más conectado',p:[
'El transistor se inventó a finales de 1947 y sustituyó a la válvula: gasta menos, ocupa menos y falla menos. El circuito integrado, desde 1958, puso varios componentes en la misma pieza. En 1971 el Intel 4004 reunió una unidad de proceso completa en un chip con unos 2.300 transistores.',
'Gordon Moore observó en 1965 que el número de componentes por chip se duplicaba cada año, y en 1975 corrigió el ritmo a cada dos años. No es una ley física, sino una tendencia que la industria usó como objetivo.',
{tabla:{cab:['Año','Hito','Qué cambió'],filas:[['1843','Nota G de Lovelace','Un procedimiento escrito para una máquina'],['1936','Máquina universal de Turing','Una sola máquina puede imitar a todas'],['1948','Baby de Mánchester','El programa vive en la memoria'],['1971','Intel 4004','Un procesador en un chip'],['1969 y 1991','ARPANET y la web pública','Los ordenadores se conectan y se consultan entre sí']]}}]}
],
formal:[
{n:'Programa almacenado',f:'memoria = instrucciones + datos',d:'Las dos cosas se guardan con la misma representación. El procesador lee como instrucción lo que señala su contador.'},
{n:'Ciclo básico',f:'leer instrucción → ejecutarla → pasar a la siguiente',d:'Un salto cambia cuál es la siguiente. Sin saltos no habría repeticiones ni decisiones.'},
{n:'Universalidad',f:'U(descripción de M, entrada) = M(entrada)',d:'Una máquina universal recibe otra máquina como dato y produce su mismo resultado.'},
{n:'Crecimiento por duplicación',f:'N(t) = N_{0} · 2^{t / d}',d:'N_{0} es el valor inicial, t el tiempo transcurrido y d lo que tarda en duplicarse.'}],
ejemplo:{t:'Multiplicar con una máquina que solo suma',p:[
'Imagina una máquina con un acumulador y cuatro casillas de memoria. No sabe multiplicar. Queremos 6 × 3 y podemos escribir un programa que sume 6 tres veces.',
{pasos:[['Datos','La casilla 0 guarda el 6, la 1 el contador 3, la 2 el total, que empieza en 0, y la 3 un 1 para restar.'],['Cuerpo','Cargar el total, sumar la casilla 0 y guardarlo. Después cargar el contador, restarle 1 y guardarlo.'],['Decisión','Si el acumulador no es cero, saltar al principio. Si es cero, parar.']]},
'La tabla muestra la memoria al acabar cada vuelta.'],
traza:{cab:['Vuelta','Total','Contador','¿Salta?'],filas:[['Inicio','0','3',''],['1','6','2','Sí'],['2','12','1','Sí'],['3','18','0','No, para']]},
fin:['Para calcular 7 × 5 basta con cambiar dos números de la memoria. Para calcular una potencia habría que cambiar las instrucciones, que también están en la memoria. En ninguno de los dos casos tocas un cable.','La máquina no sabe que está multiplicando. El significado lo ha puesto quien escribió el programa.']},
codigo:[{t:'Una máquina de programa almacenado en veinte líneas',p:['Las instrucciones son parejas de nombre y número. Lee el programa y comprueba que coincide con el ejemplo anterior.'],
src:String.raw`def ejecutar(programa, mem):
    acu = 0      # acumulador
    pc = 0       # posición de la siguiente instrucción
    pasos = 0
    while True:
        orden, n = programa[pc]
        pc += 1
        pasos += 1
        if orden == "CARGA":
            acu = mem[n]
        elif orden == "SUMA":
            acu += mem[n]
        elif orden == "RESTA":
            acu -= mem[n]
        elif orden == "GUARDA":
            mem[n] = acu
        elif orden == "SALTA_SI_NO_CERO":
            if acu != 0:
                pc = n
        elif orden == "PARA":
            return pasos

multiplicar = [
    ("CARGA", 2), ("SUMA", 0), ("GUARDA", 2),
    ("CARGA", 1), ("RESTA", 3), ("GUARDA", 1),
    ("SALTA_SI_NO_CERO", 0), ("PARA", 0),
]
for a, b in [(6, 3), (7, 5), (3, 6)]:
    memoria = [a, b, 0, 1]
    pasos = ejecutar(multiplicar, memoria)
    print(f"{a} x {b} = {memoria[2]}  en {pasos} instrucciones")`,
observa:['6 × 3 y 3 × 6 dan lo mismo, pero no cuestan lo mismo, porque el segundo número decide cuántas vueltas hay. Cambia el orden de los factores antes de empezar y tendrás tu primera optimización.']}],
ejercicios:[
{p:'La Baby tenía 32 palabras de 32 bits. ¿Cuántos bytes son en total? Un byte son 8 bits.',r:128,u:'bytes',pista:'Calcula primero los bits.',sol:'32 × 32 = 1.024 bits, y 1.024 / 8 = 128 bytes. Este párrafo no cabría en ella.',py:'print(32*32//8)'},
{p:'Parte de 2.300 transistores en 1971 y supón que se duplican cada dos años. ¿Cuántos predice el modelo para 1991?',r:2355200,u:'transistores',pista:'¿Cuántas duplicaciones caben en 20 años?',sol:['Hay 20 / 2 = 10 duplicaciones, y 2^{10} = 1.024. Salen 2.300 × 1.024 = 2.355.200.','Los procesadores de aquel momento rondaban el millón, así que el modelo acierta el orden de magnitud, no la cifra.'],py:'print(2300*2**10)'},
{p:'El ENIAC hacía unas 5.000 sumas por segundo. ¿Cuántos segundos necesita para un millón de sumas?',r:200,u:'segundos',pista:'Divide el trabajo entre la velocidad.',sol:'1.000.000 / 5.000 = 200 segundos, algo más de tres minutos. Un procesador actual lo hace en menos de una milésima de segundo.',py:'print(1000000/5000)'}],
reto:{t:'Dale un salto nuevo a la máquina',p:['Escribe `ejecutar(programa, mem)`, que devuelve la memoria al terminar. Admite `CARGA`, `SUMA`, `RESTA`, `GUARDA`, `PARA` y dos saltos: `SALTA`, que salta siempre, y `SALTA_SI_NEGATIVO`, que salta solo si el acumulador es menor que cero.','El programa de prueba deja en la casilla 2 el mayor de los dos números que hay en las casillas 0 y 1.'],
plantilla:String.raw`def ejecutar(programa, mem):
    acu, pc = 0, 0
    while True:
        orden, n = programa[pc]
        pc += 1
        if orden == "PARA":
            return mem
        # Añade aquí las demás órdenes

mayor = [
    ("CARGA", 0), ("RESTA", 1), ("SALTA_SI_NEGATIVO", 5),
    ("CARGA", 0), ("SALTA", 6), ("CARGA", 1),
    ("GUARDA", 2), ("PARA", 0),
]`,
solucion:String.raw`def ejecutar(programa, mem):
    acu, pc = 0, 0
    while True:
        orden, n = programa[pc]
        pc += 1
        if orden == "PARA":
            return mem
        elif orden == "CARGA":
            acu = mem[n]
        elif orden == "SUMA":
            acu += mem[n]
        elif orden == "RESTA":
            acu -= mem[n]
        elif orden == "GUARDA":
            mem[n] = acu
        elif orden == "SALTA":
            pc = n
        elif orden == "SALTA_SI_NEGATIVO" and acu < 0:
            pc = n

mayor = [
    ("CARGA", 0), ("RESTA", 1), ("SALTA_SI_NEGATIVO", 5),
    ("CARGA", 0), ("SALTA", 6), ("CARGA", 1),
    ("GUARDA", 2), ("PARA", 0),
]`,
casos:[['ejecutar(mayor, [8, 3, 0])[2]','8'],['ejecutar(mayor, [3, 8, 0])[2]','8'],['ejecutar(mayor, [4, 4, 0])[2]','4'],['ejecutar(mayor, [-5, -2, 0])[2]','-2'],['ejecutar([("CARGA", 0), ("SUMA", 1), ("GUARDA", 0), ("PARA", 0)], [2, 5])','[7, 5]']],
comentario:'Con carga, suma, resta, guardar y un salto condicional ya se puede construir cualquier cálculo, si hay memoria suficiente. Lo demás que ofrece un procesador real sirve para ir más rápido o escribir menos.'},
practica:['La separación entre máquina y programa explica por qué un móvil es cámara, mapa y banco. Se fabrica un aparato general y se vende especializado por software. El mismo criterio te ayudará a diseñar: separa lo que cambia a menudo de lo que casi nunca cambia.','El reparto del ENIAC sigue vivo. Un circuito cableado para una tarea es más rápido y gasta menos, pero no se adapta. Por eso los móviles llevan bloques dedicados a decodificar vídeo junto a un procesador general.','Conocer la historia también sirve para leer anuncios con calma. Casi ningún invento salió de una sola persona, y entre la primera demostración y el uso normal suelen pasar años.'],
errores:[
['Buscar un único inventor del ordenador','Depende de qué exijas: programable, electrónico, digital, de programa almacenado. Con cada condición cambia la respuesta. Es mejor decir qué aportó cada máquina.'],
['Creer que el ENIAC guardaba su programa en memoria desde el principio','Se programaba con cables e interruptores. En 1948 se adaptó para leer instrucciones de una forma más cómoda, después de su presentación.'],
['Tomar la ley de Moore como una ley de la naturaleza','Describe un ritmo observado de componentes por chip. No promete que cada procesador sea el doble de rápido, y el ritmo ha cambiado con los años.'],
['Pensar que la teoría llegó después de las máquinas','El artículo de Turing es de 1936, antes de los ordenadores electrónicos generales. Ya delimitaba qué se puede calcular y qué no.']],
test:[
['¿Qué distingue a un ordenador de programa almacenado?',['Que calcula con circuitos electrónicos en vez de ruedas','Que guarda instrucciones y datos en la memoria','Que admite pantalla y teclado'],1,'Al estar en memoria, cambiar de programa es tan rápido como cargar datos nuevos.'],
['¿Qué aportaron las tarjetas perforadas a la máquina analítica?',['Una forma de cambiar las operaciones sin rehacer la máquina','Un almacén para guardar los resultados de cada operación','Más velocidad al sumar números grandes'],0,'Igual que en el telar de Jacquard, el dibujo o el cálculo estaba en las tarjetas.'],
['Una cantidad se duplica cada 3 años. ¿Por cuánto se multiplica en 12 años?',['8','12','16'],2,'Hay 12 / 3 = 4 duplicaciones, y 2^{4} = 16.'],
['En la máquina del ejemplo, ¿qué instrucción permite repetir?',['La suma repetida','El salto condicional','Guardar en memoria'],1,'Sin saltos, cada instrucción se ejecutaría una sola vez y en orden.'],
['¿Cuál era el principal problema del ENIAC para cambiar de tarea?',['Había que recolocar cables e interruptores','No sabía multiplicar, solo sumar y restar','Tardaba horas en cada suma'],0,'Calculaba deprisa, pero prepararlo para otro problema llevaba mucho tiempo.']],
fuentes:[['Computer History Museum · Cronología de los ordenadores (inglés)','https://www.computerhistory.org/timeline/computers/'],['Computer History Museum · The Stored Program (inglés)','https://www.computerhistory.org/revolution/birth-of-the-computer/4/87'],['Wikipedia · Manchester Baby (inglés)','https://en.wikipedia.org/wiki/Manchester_Baby'],['Wikipedia · Note G (inglés)','https://en.wikipedia.org/wiki/Note_G']]
})

ampliar('01.02',{
minutos:50,
clave:'El hardware son las piezas y el software las instrucciones que las hacen trabajar. Entre tu programa y los circuitos hay varias capas. Cuando algo va lento o falla, saber en qué capa está el problema ahorra horas.',
objetivos:['Decir qué hace cada componente principal y qué pierde al apagarse.','Colocar firmware, sistema operativo, controladores y aplicaciones en su capa.','Calcular cuánto tarda una transferencia sin confundir bits y bytes.','Localizar el cuello de botella de una tarea y estimar cuánto mejora al cambiar una pieza.'],
requiere:['01.01'],
abre:['06.01','07.01','06.08'],
desarrollo:[
{t:'Las piezas y su papel',p:[
'Abres una foto en el portátil. El archivo está en el disco, pero el procesador no trabaja directamente con él. Primero se copia a la memoria, después se descomprime y al final se envía a la pantalla. En esos dos segundos participan casi todas las piezas.',
{lista:['La **CPU** ejecuta instrucciones: cuentas, comparaciones y saltos.','La **memoria RAM** guarda lo que se está usando. Es rápida y se borra al apagar.','El **almacenamiento**, SSD o disco duro, conserva los datos sin corriente. Es mucho más grande y mucho más lento.','La **GPU** hace la misma operación sobre muchos datos a la vez, algo ideal para imágenes.','Los **periféricos** y la **red** meten y sacan información.']},
'Una comparación útil es una cocina. La CPU cocina, la RAM es la encimera y el disco es la despensa. Con una encimera pequeña cocinas igual de deprisa, pero pierdes el tiempo yendo y viniendo de la despensa.']},
{t:'Las capas del software',p:[
'Tu programa de fotos no sabe qué marca de disco tienes. Le pide al sistema operativo que abra un archivo y este se encarga. A su vez, el sistema operativo habla con el disco mediante un **controlador**, un programa que conoce ese modelo.',
'Debajo está el **firmware**, el software que viene grabado en el propio aparato. Al encender, es lo primero que se ejecuta: comprueba el equipo y arranca el sistema operativo.',
{tabla:{cab:['Capa','Ejemplo','Quién la usa'],filas:[['Aplicación','Navegador, editor de fotos','La persona'],['Sistema operativo','Linux, Windows, Android','Las aplicaciones'],['Controlador','El de la tarjeta gráfica','El sistema operativo'],['Firmware','UEFI de la placa base','El arranque y los controladores'],['Hardware','CPU, RAM, disco','Todo lo anterior']]}}]},
{t:'Una frontera que se mueve',p:[
'Casi todo lo que hace un circuito puede hacerlo un programa, y al revés. Un vídeo se puede descomprimir con instrucciones normales de la CPU o con un circuito dedicado. El resultado es el mismo. El circuito gasta menos batería, pero solo entiende los formatos para los que se diseñó.',
'La regla práctica es sencilla: el software es fácil de cambiar y el hardware es difícil de cambiar. Por eso los fallos de un programa se corrigen con una actualización y los de un chip se esquivan, si se puede, con software.']},
{t:'Medir: capacidad, velocidad y espera',p:[
'La **capacidad** dice cuánto cabe. La **velocidad de transferencia** dice cuántos datos pasan por segundo. La **latencia** dice cuánto se espera hasta que llega el primero. Son tres cosas distintas y los anuncios suelen dar solo una.',
'Cuidado con las unidades. Las redes se anuncian en megabits por segundo (Mbit/s) y los archivos en megabytes (MB). Un byte son 8 bits, así que una conexión de 100 Mbit/s baja como mucho 12,5 MB cada segundo.']},
{t:'El cuello de botella',p:[
'Una tarea pasa por varias fases. Si van una detrás de otra, el tiempo total es la suma. Mejorar una fase que apenas pesa no se nota. La que más tarda es el **cuello de botella** y marca dónde merece la pena gastar.',
'Este razonamiento vale igual para comprar un ordenador que para optimizar un programa. Primero mides, después cambias.',
{nota:'Si las fases trabajan a la vez, como en una cadena de montaje, el ritmo lo marca la más lenta y no la suma.'}]}
],
formal:[
{n:'Tiempo de una transferencia',f:'t = latencia + tamaño / velocidad',d:'Con archivos grandes manda el segundo término. Con miles de archivos pequeños manda el primero, porque se espera miles de veces.'},
{n:'Bits y bytes',f:'1 byte = 8 bits; velocidad en MB/s = (Mbit/s) / 8',d:'La b minúscula es bit y la B mayúscula es byte.'},
{n:'Fases en serie',f:'T = t_{1} + t_{2} + … + t_{k}',d:'El cuello de botella es la fase con el mayor t.'},
{n:'Mejora total al acelerar una parte',f:'S = 1 / ((1 − p) + p / s)',d:'p es la fracción del tiempo que ocupa esa parte y s cuántas veces más rápida la haces. Se conoce como ley de Amdahl.'}],
ejemplo:{t:'¿Disco nuevo o procesador nuevo?',p:[
'Abrir un proyecto tarda 20 segundos: 14 leyendo del disco, 5 procesando en la CPU y 1 dibujando en pantalla. Tienes dinero para una sola mejora. Un SSD lee siete veces más rápido que tu disco actual. Un procesador nuevo calcula el doble de rápido.',
{pasos:[['Fracción del disco','14 de 20 segundos, el 70 %.'],['Con el SSD','14 / 7 = 2 segundos de lectura. Total: 2 + 5 + 1 = 8.'],['Con la CPU','5 / 2 = 2,5 segundos de cálculo. Total: 14 + 2,5 + 1 = 17,5.']]}],
traza:{cab:['Opción','Disco','CPU','Pantalla','Total','Mejora'],filas:[['Actual','14','5','1','20 s','1'],['CPU el doble de rápida','14','2,5','1','17,5 s','1,14 veces'],['SSD siete veces más rápido','2','5','1','8 s','2,5 veces'],['Las dos','2','2,5','1','5,5 s','3,64 veces']]},
fin:['El SSD gana con claridad. Fíjate en que hacer el disco siete veces más rápido no hace el conjunto siete veces más rápido: quedan 6 segundos que no dependen de él.','Después del cambio, el cuello de botella es la CPU. Las mejoras siguientes hay que decidirlas con las cifras nuevas.']},
codigo:[{t:'Calculadora de cuellos de botella',p:['El programa recibe las fases y prueba a acelerar cada una por separado. Predice cuál dará el menor total.'],
src:String.raw`fases = {"disco": 14.0, "cpu": 5.0, "pantalla": 1.0}

def total(fases):
    return sum(fases.values())

def acelerar(fases, cual, veces):
    nuevas = dict(fases)
    nuevas[cual] = nuevas[cual] / veces
    return nuevas

antes = total(fases)
print(f"Ahora: {antes:.1f} s")
for cual in ["disco", "cpu", "pantalla"]:
    peso = 100 * fases[cual] / antes
    despues = total(acelerar(fases, cual, 7))
    print(f"{cual:<9} pesa {peso:>4.0f} %  ->  {despues:>5.2f} s, mejora {antes / despues:.2f}")

print("Límite si el disco fuera instantáneo:", f"{total(acelerar(fases, 'disco', 1000000)):.1f} s")`,
observa:['Aunque el disco fuera infinitamente rápido, quedarían 6 segundos. Ese límite te dice cuándo dejar de insistir en una pieza.']}],
ejercicios:[
{p:'Descargas 1,5 GB por una conexión de 100 Mbit/s que rinde al máximo. ¿Cuántos segundos tarda? Usa 1 GB = 1.000 MB.',r:120,u:'segundos',pista:'Pasa la velocidad a MB por segundo.',sol:'100 / 8 = 12,5 MB/s. Y 1.500 / 12,5 = 120 segundos. Si hubieras dividido 1.500 entre 100, el resultado sería ocho veces menor que el real.',py:'print(1500*8/100)'},
{p:'Una copia guarda 2.000 archivos pequeños. Cada uno necesita 5 ms de espera y 1 ms de transferencia. ¿Cuántos segundos dura?',r:12,u:'segundos',pista:'Suma lo que cuesta un archivo y multiplica.',sol:'Cada archivo cuesta 6 ms, así que son 12.000 ms = 12 segundos. De ellos, 10 son espera. Empaquetarlos en uno solo ahorraría casi todo.',py:'print(2000*(5+1)/1000)'},
{p:'Una tarea dura 10 segundos y 8 son de lectura. Cambias a un disco cuatro veces más rápido. ¿Cuánto dura ahora?',r:4,u:'segundos',pista:'La parte que no es lectura no cambia.',sol:'La lectura baja a 8 / 4 = 2 segundos y los otros 2 siguen igual. Total: 4 segundos, una mejora de 2,5 veces.',py:'print(2+8/4)'}],
reto:{t:'La pieza que hay que cambiar',p:['Escribe `mejor_cambio(fases, mejoras)`. `fases` es un diccionario con los segundos de cada fase. `mejoras` indica cuántas veces más rápida sería cada una si compras esa pieza. Devuelve una pareja con el nombre de la compra que deja el menor tiempo total y ese tiempo.','Solo puedes hacer un cambio. Si no hay mejoras, devuelve `(None, total actual)`.'],
plantilla:String.raw`def mejor_cambio(fases, mejoras):
    total = sum(fases.values())
    # Prueba cada mejora por separado y quédate con la mejor
    pass`,
solucion:String.raw`def mejor_cambio(fases, mejoras):
    total = sum(fases.values())
    mejor = (None, total)
    for nombre, veces in mejoras.items():
        nuevo = total - fases[nombre] + fases[nombre] / veces
        if nuevo < mejor[1]:
            mejor = (nombre, nuevo)
    return mejor`,
casos:[['mejor_cambio({"disco": 14, "cpu": 5}, {"disco": 7, "cpu": 2})','("disco", 7)'],['mejor_cambio({"disco": 2, "cpu": 8}, {"disco": 10, "cpu": 2})','("cpu", 6)'],['mejor_cambio({"red": 4}, {"red": 4})','("red", 1)'],['mejor_cambio({"disco": 3, "cpu": 1}, {})','(None, 4)']],
comentario:'La pieza con mayor aceleración no siempre gana. En el segundo caso el disco sería diez veces más rápido, pero solo pesaba 2 de 10 segundos.'},
practica:['Al elegir un equipo, empieza por el uso. Para navegar y escribir, la memoria y un SSD se notan más que un procesador de gama alta. Para entrenar modelos o editar vídeo importan la GPU y su memoria.','Cuando un ordenador va lento, abre el monitor del sistema mientras ocurre. Si la CPU está al 100 %, el problema es de cálculo. Si la memoria está llena y el disco no para, falta RAM y el sistema está moviendo datos de un lado a otro. Lo verás en [[07.08]].','Los fallos también se diagnostican por capas. Si un micrófono no funciona en ningún programa, sospecha del aparato, del controlador o de los permisos del sistema. Si solo falla en uno, empieza por ese programa.'],
errores:[
['Llamar memoria a todo','La RAM y el almacenamiento cumplen papeles distintos. «No tengo memoria para más fotos» se refiere al almacenamiento, y añadir RAM no lo arregla.'],
['Confundir Mbit/s con MB/s','Hay un factor de 8 entre los dos. Una fibra de 600 Mbit/s baja como mucho 75 MB por segundo.'],
['Mejorar la pieza equivocada','Si una fase ocupa el 5 % del tiempo, eliminarla del todo solo ahorra ese 5 %. Mide antes de comprar.'],
['Pensar que el firmware es hardware','Está grabado en el aparato, pero son instrucciones y se puede actualizar. Por eso los routers y las impresoras reciben actualizaciones.']],
test:[
['¿Qué se pierde al apagar el ordenador de golpe?',['Lo que solo estaba en la RAM','Lo guardado en el SSD','El firmware'],0,'La RAM necesita corriente para mantener los datos. Lo guardado en disco permanece.'],
['¿Qué programa traduce las peticiones del sistema operativo a un modelo concreto de impresora?',['El firmware de la placa base','El controlador','El navegador'],1,'Gracias al controlador, las aplicaciones no tienen que conocer cada impresora.'],
['¿Cuántos MB por segundo son 400 Mbit/s?',['400','3.200','50'],2,'Se divide entre 8, porque un byte tiene ocho bits.'],
['Una fase ocupa la mitad del tiempo y la haces instantánea. ¿Cuánto mejora el total?',['El doble de rápido','Diez veces más rápido','No mejora'],0,'Queda la otra mitad, así que el tiempo se reduce a la mitad y no más.'],
['¿Por qué copiar miles de archivos pequeños es más lento que copiar uno grande del mismo tamaño total?',['Porque los archivos pequeños ocupan más bits por letra','Porque se paga la espera de cada archivo','Porque la RAM se borra entre archivos'],1,'La latencia se repite una vez por archivo y acaba dominando.']],
fuentes:[['Wikipedia · Hardware','https://es.wikipedia.org/wiki/Hardware'],['Wikipedia · Software','https://es.wikipedia.org/wiki/Software'],['Computer History Museum · Cronología de los ordenadores (inglés)','https://www.computerhistory.org/timeline/computers/']]
})

ampliar('01.03',{
minutos:55,
clave:'Un bit solo distingue dos estados. Al juntar varios, cada bit nuevo duplica las combinaciones. Los bits no traen significado: un número, una letra o un color son acuerdos sobre cómo leer el mismo patrón.',
objetivos:['Calcular cuántos valores caben en n bits y cuántos bits hacen falta para un número de valores.','Pasar números pequeños de decimal a binario y al revés.','Explicar por qué un disco de 500 GB aparece como 465 en algunos sistemas.','Guardar varias respuestas de sí o no dentro de un mismo byte.'],
requiere:['01.02'],
abre:['01.04','05.03','06.02'],
desarrollo:[
{t:'Por qué dos estados',p:[
'Un circuito podría usar diez niveles de tensión, uno por cifra decimal. El problema es el ruido: si los niveles están muy juntos, una pequeña variación convierte un 6 en un 7. Con solo dos niveles bien separados, alto y bajo, el error es mucho más raro y los circuitos son más simples.',
'A cada una de esas cifras de dos estados se le llama **bit** y sus valores se escriben 0 y 1. Podrían llamarse apagado y encendido, no y sí. Lo que importa es que se distinguen sin duda.']},
{t:'Cada bit duplica las combinaciones',p:[
'Con un bit hay dos patrones: 0 y 1. Con dos hay cuatro: 00, 01, 10 y 11. Al añadir un bit, cada patrón anterior aparece dos veces, una con 0 delante y otra con 1. Por eso con n bits hay 2^{n} patrones.',
'Un grupo de ocho bits es un **byte** y admite 2^{8} = 256 patrones. Si los usas para contar desde cero, vas de 0 a 255. El 256 ya no cabe, porque el cero ocupa uno de los sitios.',
'La pregunta inversa es muy práctica. Para numerar 300 corredores, 8 bits se quedan cortos (256) y 9 bastan (512). Sobran combinaciones, pero no se puede usar medio bit.']},
{t:'Leer un número en binario',p:[
'En decimal, 253 significa 2 × 100 + 5 × 10 + 3 × 1. En binario se hace igual con potencias de dos: 1, 2, 4, 8, 16, 32, 64, 128, de derecha a izquierda.',
'El patrón 10110100 vale 128 + 32 + 16 + 4 = 180. Basta con sumar los pesos donde hay un 1.',
'Para ir al revés, divide entre 2 una y otra vez y apunta los restos. El primer resto es el bit de la derecha. Con 13: 13 = 2 × 6 + **1**, 6 = 2 × 3 + **0**, 3 = 2 × 1 + **1**, 1 = 2 × 0 + **1**. Leídos de abajo arriba dan 1101.']},
{t:'Kilobytes de mil y de mil veinticuatro',p:[
'Como 2^{10} = 1.024 está cerca de mil, durante años se llamó kilobyte a las dos cantidades. Para acabar con la confusión hay dos familias de prefijos. Los decimales usan potencias de 1.000: kB, MB, GB. Los binarios usan potencias de 1.024: KiB, MiB, GiB.',
{tabla:{cab:['Decimal','Bytes','Binario','Bytes','Diferencia'],filas:[['1 kB','1.000','1 KiB','1.024','2,4 %'],['1 MB','1.000.000','1 MiB','1.048.576','4,9 %'],['1 GB','10^{9}','1 GiB','2^{30} ≈ 1,074 · 10^{9}','7,4 %'],['1 TB','10^{12}','1 TiB','2^{40} ≈ 1,100 · 10^{12}','10,0 %']],pie:'La diferencia crece con cada prefijo.'}},
'Los fabricantes de discos usan prefijos decimales. Algunos sistemas dividen entre 1.024 y siguen escribiendo GB. No falta espacio: es la misma cantidad contada con otra unidad.']},
{t:'El significado está fuera de los bits',p:[
'El byte 01000001 puede ser el número 65, la letra A o un tono de gris oscuro. Nada en el patrón lo indica. Lo decide el programa que lo lee, según el formato acordado.',
'También puede ser ocho respuestas de sí o no. Los permisos de un archivo en Linux funcionan así: un bit para leer, otro para escribir y otro para ejecutar. El patrón 101 permite leer y ejecutar, pero no escribir.']}
],
formal:[
{n:'Combinaciones',f:'patrones con n bits = 2^{n}',d:'Si empiezas a contar en cero, el valor máximo es 2^{n} − 1.'},
{n:'Bits necesarios',f:'n = ⌈log_{2} M⌉',d:'Es el menor n con 2^{n} ≥ M, donde M es el número de valores distintos. Los símbolos ⌈ ⌉ indican redondear hacia arriba.'},
{n:'Valor posicional',f:'valor = Σ b_{i} · 2^{i}',d:'b_{0} es el bit de la derecha. Solo suman los bits que valen 1.'},
{n:'Prefijos',f:'k = 10^{3}, M = 10^{6}, G = 10^{9}; Ki = 2^{10}, Mi = 2^{20}, Gi = 2^{30}',d:'La i intercalada indica potencias de 1.024.'},
{n:'Consultar un bit',f:'(x >> i) & 1',d:'Desplaza el bit i hasta la derecha y borra los demás. El resultado es 0 o 1.'}],
ejemplo:{t:'Cuánto ocupa la salida de un maratón',p:[
'Quieres guardar por cada corredor su dorsal, de 1 a 20.000, su categoría, que puede ser una de 6, y si ha terminado. ¿Cuántos bits por persona? ¿Y para 20.000 personas?',
{pasos:[['Dorsal','2^{14} = 16.384 no llega. 2^{15} = 32.768 sí. Hacen falta 15 bits.'],['Categoría','2^{2} = 4 no llega y 2^{3} = 8 sí. Son 3 bits.'],['Terminado','Sí o no: 1 bit.'],['Total','15 + 3 + 1 = 19 bits por persona.']]}],
traza:{cab:['Diseño','Bits por persona','Bytes en total'],filas:[['Apurando los bits','19','47.500'],['Redondeando a bytes (3 por persona)','24','60.000'],['Cada dato en un entero de 4 bytes (12 por persona)','96','240.000']]},
fin:['La versión apurada ocupa cinco veces menos que la cómoda. A cambio, para leer un dorsal hay que desplazar y enmascarar bits.','Con 240 kB nadie se preocuparía. Con mil millones de registros, la diferencia es entre 2,4 GB y 12 GB, y ahí sí compensa pensarlo.']},
codigo:[{t:'Conversión a mano y permisos en un número',p:['La primera función usa los restos de dividir entre 2. La segunda parte guarda tres permisos en un solo entero.'],
src:String.raw`def a_binario(n):
    if n == 0:
        return "0"
    bits = ""
    while n > 0:
        bits = str(n % 2) + bits
        n = n // 2
    return bits

def a_decimal(bits):
    valor = 0
    for b in bits:
        valor = valor * 2 + int(b)
    return valor

for n in [5, 13, 180, 255, 256]:
    b = a_binario(n)
    print(f"{n:>3} = {b:>9}  y de vuelta {a_decimal(b)}")

LEER, ESCRIBIR, EJECUTAR = 4, 2, 1
permisos = LEER | EJECUTAR
print("permisos:", permisos, a_binario(permisos))
print("puede escribir:", permisos & ESCRIBIR != 0)
permisos = permisos | ESCRIBIR
print("ahora:", permisos, "puede escribir:", permisos & ESCRIBIR != 0)`,
observa:['Mira el salto entre 255 y 256: hace falta un bit más. Lo mismo pasa en decimal entre 999 y 1.000.','`a_decimal` recorre los bits de izquierda a derecha y multiplica por 2 lo acumulado. Es equivalente a sumar pesos y no necesita calcular potencias.']}],
ejercicios:[
{p:'¿Qué número decimal es 11001010?',r:202,u:'',pista:'Escribe los pesos 128, 64, 32, 16, 8, 4, 2, 1 encima de cada cifra.',sol:'128 + 64 + 8 + 2 = 202.',py:'print(int("11001010",2))'},
{p:'¿Cuántos bits hacen falta como mínimo para dar un código distinto a cada uno de los 8.100 municipios de una lista?',r:13,u:'bits',pista:'2^{10} = 1.024. Sigue duplicando.',sol:'2^{12} = 4.096 no basta y 2^{13} = 8.192 sí. Son 13 bits.',py:'n=0\nwhile 2**n<8100:n+=1\nprint(n)'},
{p:'Un disco anuncia 500 GB, con prefijo decimal. ¿Cuántos GiB son? Redondea a un decimal.',r:465.7,tol:0.06,u:'GiB',pista:'Divide 500 · 10^{9} entre 2^{30}.',sol:'500.000.000.000 / 1.073.741.824 ≈ 465,7. Un sistema que cuente en GiB y escriba «GB» mostrará 465.',py:'print(500e9/2**30)'},
{p:'Escribe 77 en binario.',r:'1001101',u:'',pista:'Busca la mayor potencia de dos que cabe: 64. ¿Cuánto queda?',sol:'77 = 64 + 8 + 4 + 1, así que hay unos en esas posiciones: 1001101.',py:'print(bin(77)[2:])'}],
reto:{t:'Binario con ancho fijo',p:['Escribe `binario(n, ancho)`. Devuelve un texto con exactamente `ancho` cifras, con ceros a la izquierda si hacen falta. Si el número no cabe o es negativo, devuelve `None`. No uses `bin` ni formatos.'],
plantilla:String.raw`def binario(n, ancho):
    # Saca los restos de dividir entre 2, exactamente 'ancho' veces
    pass`,
solucion:String.raw`def binario(n, ancho):
    if n < 0:
        return None
    bits = ""
    for _ in range(ancho):
        bits = str(n % 2) + bits
        n = n // 2
    return bits if n == 0 else None`,
casos:[['binario(5, 8)','"00000101"'],['binario(255, 8)','"11111111"'],['binario(256, 8)','None'],['binario(0, 4)','"0000"'],['binario(-3, 8)','None'],['binario(9, 4)','"1001"']],
comentario:'Si después de sacar los bits pedidos todavía queda algo en n, el número no cabía. Un procesador que descarta ese resto sufre un desbordamiento.'},
practica:['Elegir el tamaño de un campo es una decisión con consecuencias. En 2014 el contador de visitas de un vídeo de YouTube se acercó al máximo de un entero de 32 bits con signo, 2.147.483.647, y la plataforma tuvo que pasar a 64 bits.','Verás bits sueltos en permisos de archivos, en máscaras de red, en registros de microcontroladores y en opciones de configuración. Las operaciones `&`, `|` y `>>` son las mismas en casi todos los lenguajes.','Cuando compares tamaños, mira siempre la unidad y el prefijo. En un contrato de alojamiento o en una factura de la nube, confundir TB y TiB es equivocarse en un 10 %.'],
errores:[
['Decir que el máximo de 8 bits es 256','Hay 256 patrones, pero uno es el cero. El máximo es 255.'],
['Leer los restos en el orden equivocado','El primer resto es el bit menos significativo, el de la derecha. Si los escribes tal como salen, obtienes el número del revés.'],
['Creer que un disco nuevo viene con espacio robado','La mayor parte de la diferencia es de unidades. El sistema de archivos y las particiones ocupan algo más, pero mucho menos.'],
['Pensar que un byte sabe lo que es','El tipo no está en los bits. Si abres una foto como texto verás símbolos sin sentido, y los datos siguen intactos.']],
test:[
['¿Cuántos patrones distintos hay con 10 bits?',['20','100','1.024'],2,'2^{10} = 1.024. Sumar o elevar 10 al cuadrado son confusiones habituales.'],
['Si añades un bit a un campo, ¿qué pasa con los valores que caben?',['Se duplican','Aumentan en uno','Se multiplican por ocho'],0,'Cada patrón antiguo aparece con un 0 y con un 1 delante.'],
['¿Qué número es 1000 en binario?',['1.000','8','16'],1,'El único 1 está en la posición de peso 8.'],
['¿Qué es mayor, 1 GB o 1 GiB?',['1 GiB','1 GB','Son iguales'],0,'1 GiB son 1.073.741.824 bytes, un 7,4 % más que 1 GB.'],
['El byte 01000001 aparece en un archivo. ¿Qué representa?',['Siempre la letra A, porque es su código','Siempre el número 65','Depende del formato con que se lea'],2,'Los bits no llevan etiqueta. El significado lo aporta el acuerdo de lectura.']],
fuentes:[['Wikipedia · Byte','https://es.wikipedia.org/wiki/Byte'],['Wikipedia · Prefijo binario','https://es.wikipedia.org/wiki/Prefijo_binario'],['CS50 · Notas de la semana 0 (inglés)','https://cs50.harvard.edu/x/2020/notes/0']]
})

ampliar('01.04',{
minutos:60,
clave:'Un ordenador guarda números, no letras. Primero Unicode da un número a cada carácter y después una codificación como UTF-8 decide con qué bytes se escribe. Si quien lee usa otra codificación, aparecen símbolos raros.',
objetivos:['Distinguir carácter, punto de código y bytes.','Codificar a mano un carácter en UTF-8.','Reconocer por los síntomas un texto leído con la codificación equivocada.','Explicar por qué la longitud de un texto depende de qué cuentes.'],
requiere:['01.03'],
abre:['01.06','09.09','14.02'],
desarrollo:[
{t:'De la letra al número',p:[
'Para guardar texto hace falta una tabla que diga qué número corresponde a cada letra. **ASCII**, de los años sesenta, usa 7 bits: 128 códigos para el alfabeto inglés, cifras, signos y órdenes como el salto de línea. La A es 65 y la a es 97.',
'No tiene ñ ni tildes. Cada región aprovechó el octavo bit para añadir 128 códigos propios. En la tabla de Europa occidental, el 241 era la ñ. En la griega, el mismo 241 era una rho. Un archivo no decía qué tabla usaba, así que al cambiar de país el texto se estropeaba.']},
{t:'Unicode: una sola lista para todos',p:[
'**Unicode** asigna un número único a cada carácter de cualquier sistema de escritura. Ese número es su **punto de código** y se escribe con U+ y cifras hexadecimales: A es U+0041, ñ es U+00F1, € es U+20AC y 😀 es U+1F600.',
'Hay sitio para 1.114.112 puntos, de U+0000 a U+10FFFF. Los primeros 128 coinciden con ASCII.',
'Unicode dice qué número es cada carácter, pero no cómo se guarda en bytes. De eso se ocupa la **codificación**. Son dos pasos distintos y casi todos los líos vienen de mezclarlos.']},
{t:'UTF-8: longitud variable',p:[
'Usar siempre 4 bytes por carácter sería sencillo, pero un texto en inglés ocuparía cuatro veces más que en ASCII. **UTF-8** usa de 1 a 4 bytes según el punto de código. Los bits x se rellenan con el número en binario.',
{tabla:{cab:['Desde','Hasta','Bytes','Forma'],filas:[['U+0000','U+007F','1','0xxxxxxx'],['U+0080','U+07FF','2','110xxxxx 10xxxxxx'],['U+0800','U+FFFF','3','1110xxxx 10xxxxxx 10xxxxxx'],['U+10000','U+10FFFF','4','11110xxx 10xxxxxx 10xxxxxx 10xxxxxx']]}},
'El diseño tiene dos virtudes. Un texto ASCII ya es UTF-8 válido, sin convertir nada. Y los bytes de continuación siempre empiezan por 10, así que si caes en mitad de un carácter lo sabes y puedes avanzar hasta el siguiente.']},
{t:'Cuando los dos lados no se ponen de acuerdo',p:[
'La ñ en UTF-8 son dos bytes, C3 B1. Si un programa los lee con la tabla antigua Latin-1, donde cada byte es un carácter, verá Ã seguido de ±. De ahí sale «EspaÃ±a».',
'El caso contrario también se reconoce. Un texto guardado en Latin-1 tiene la ñ como un único byte F1. Leído como UTF-8, ese byte promete continuaciones que no llegan y aparece el símbolo �, o un error.',
{nota:'Los bytes siguen bien en el primer caso y basta con leerlos otra vez con la codificación correcta. Si guardas encima el texto estropeado, el daño se vuelve permanente.'}]},
{t:'Contar caracteres no es tan simple',p:[
'«España» tiene 6 caracteres y 7 bytes en UTF-8. Si una columna de una base de datos admite 6 bytes, no cabe.',
'Además, algunos símbolos se forman con varios puntos de código. La é puede ser un único punto, U+00E9, o la e seguida de una tilde combinable, U+0301. Se ven iguales y no son iguales al compararlos. La solución es **normalizar** los dos textos a la misma forma antes de compararlos. Muchos emojis, como las banderas o las familias, también son secuencias.']}
],
formal:[
{n:'Punto de código',f:'0 ≤ p ≤ 0x10FFFF',d:'El número que Unicode asigna a un carácter. Los valores de D800 a DFFF están reservados para UTF-16 y no son caracteres.'},
{n:'Longitud en UTF-8',f:'1 si p < 0x80; 2 si p < 0x800; 3 si p < 0x10000; 4 en el resto',d:'Salen de los bits libres de cada forma: 7, 11, 16 y 21.'},
{n:'Dos bytes',f:'b_{1} = 0xC0 + (p >> 6); b_{2} = 0x80 + (p & 0x3F)',d:'El primero lleva los 5 bits altos y el segundo los 6 bajos.'},
{n:'Codificar y decodificar',f:'decodificar(codificar(texto, C), C) = texto',d:'Solo se garantiza si C es la misma en los dos pasos y puede representar todos los caracteres.'}],
ejemplo:{t:'La letra ñ y el símbolo del euro',p:[
'La ñ es U+00F1, que en decimal es 241 y en binario 11110001. Está entre 0x80 y 0x7FF, así que usa dos bytes con 11 huecos.',
{pasos:[['Rellenar a 11 bits','00011110001.'],['Partir en 5 y 6','00011 y 110001.'],['Colocar en la forma','110**00011** y 10**110001**.'],['Leer en hexadecimal','11000011 es C3 y 10110001 es B1.']]},
'La tabla repite el proceso con otros caracteres.'],
traza:{cab:['Carácter','Punto','Bits repartidos','Bytes'],filas:[['A','U+0041','1000001','41'],['ñ','U+00F1','00011 · 110001','C3 B1'],['€','U+20AC','0010 · 000010 · 101100','E2 82 AC'],['😀','U+1F600','000 · 011111 · 011000 · 000000','F0 9F 98 80']]},
fin:['Para decodificar se hace al revés. El primer byte dice cuántos hay: se cuentan los unos antes del primer cero. Después se quitan los prefijos y se juntan los bits que quedan.','Con la palabra «año» salen 4 bytes: 61 C3 B1 6F. En el simulador puedes escribir cualquier texto y ver sus bytes.']},
codigo:[{t:'Un codificador UTF-8 para dos y tres bytes',p:['El programa construye los bytes con desplazamientos y muestra después qué se ve al leerlos como Latin-1. Fíjate en que todo son sumas y divisiones entre potencias de dos.'],
src:String.raw`def utf8(p):
    if p < 0x80:
        return [p]
    if p < 0x800:
        return [0xC0 + (p >> 6), 0x80 + (p & 0x3F)]
    return [0xE0 + (p >> 12), 0x80 + ((p >> 6) & 0x3F), 0x80 + (p & 0x3F)]

def codificar(texto):
    salida = []
    for letra in texto:
        salida.extend(utf8(ord(letra)))
    return salida

for palabra in ["casa", "año", "5 €"]:
    datos = codificar(palabra)
    hexa = " ".join(f"{b:02X}" for b in datos)
    print(f"{palabra:<5} {len(palabra)} caracteres, {len(datos)} bytes: {hexa}")

# El error clásico: leer cada byte como si fuera un carácter
mal = "".join(chr(b) for b in codificar("año"))
print("Leído como Latin-1:", mal)`,
observa:['«casa» ocupa lo mismo en ASCII y en UTF-8. Las diferencias empiezan con la ñ.','Prueba con tu nombre y con una palabra en griego o en japonés. El programa cubre hasta U+FFFF, así que no sirve para la mayoría de los emojis. Eso lo harás en el reto.']}],
ejercicios:[
{p:'¿Cuántos bytes ocupa «camión» en UTF-8, con la ó como un solo punto de código?',r:7,u:'bytes',pista:'Solo una de las letras está fuera de ASCII.',sol:'Hay cinco letras ASCII de 1 byte y la ó, U+00F3, ocupa 2. Total: 5 + 2 = 7.',py:'print(len("cami\\u00f3n".encode()))'},
{p:'¿Qué punto de código decimal tienen los bytes C3 A9?',r:233,u:'',pista:'Quita 110 al primero y 10 al segundo y junta lo que queda.',sol:'C3 es 11000011 y deja 00011. A9 es 10101001 y deja 101001. Juntos, 00011101001 = 233, que es la é.',py:'print(ord(bytes([0xC3,0xA9]).decode()))'},
{p:'Un texto tiene 1.000 letras ASCII, 50 vocales con tilde y 10 símbolos del euro. ¿Cuántos bytes ocupa en UTF-8?',r:1130,u:'bytes',pista:'Multiplica cada grupo por su longitud.',sol:'1.000 × 1 + 50 × 2 + 10 × 3 = 1.130 bytes. Un 13 % más que su número de letras ASCII, muy lejos de los 4.240 que ocuparía con 4 bytes fijos.',py:'print(len(("a"*1000+"\\u00e1"*50+"\\u20ac"*10).encode()))'}],
reto:{t:'UTF-8 completo',p:['Escribe `utf8(p)`, que recibe un punto de código entero y devuelve la lista de sus bytes. Debe cubrir los cuatro tamaños. Si p es negativo, pasa de 0x10FFFF o está entre 0xD800 y 0xDFFF, devuelve `None`.'],
plantilla:String.raw`def utf8(p):
    if p < 0x80:
        return [p]
    # Faltan los casos de 2, 3 y 4 bytes y los valores no válidos
    return None`,
solucion:String.raw`def utf8(p):
    if p < 0 or p > 0x10FFFF or 0xD800 <= p <= 0xDFFF:
        return None
    if p < 0x80:
        return [p]
    if p < 0x800:
        return [0xC0 | p >> 6, 0x80 | p & 0x3F]
    if p < 0x10000:
        return [0xE0 | p >> 12, 0x80 | p >> 6 & 0x3F, 0x80 | p & 0x3F]
    return [0xF0 | p >> 18, 0x80 | p >> 12 & 0x3F, 0x80 | p >> 6 & 0x3F, 0x80 | p & 0x3F]`,
casos:[['utf8(65)','[65]'],['utf8(0xF1)','[0xC3, 0xB1]'],['utf8(0x20AC)','[0xE2, 0x82, 0xAC]'],['utf8(0x1F600)','[0xF0, 0x9F, 0x98, 0x80]'],['utf8(0xD800)','None'],['utf8(0x110000)','None'],['utf8(0x80)','[0xC2, 0x80]']],
comentario:'Cada continuación se lleva 6 bits. Por eso los desplazamientos son 18, 12, 6 y 0. En un programa real usarías `texto.encode("utf-8")`, que ya hace todo esto.'},
practica:['La regla que evita casi todos los problemas: decodifica al leer, trabaja con texto y codifica al escribir, siempre indicando UTF-8. En Python, `open(ruta, encoding="utf-8")`. En una página web, la etiqueta `meta charset="utf-8"`.','Si abres un archivo CSV en una hoja de cálculo y ves «MarÃ­a», no lo corrijas a mano. Cierra sin guardar e impórtalo indicando UTF-8.','Al comparar nombres o contraseñas, normaliza los textos. Dos personas pueden teclear lo mismo en aparatos distintos y producir secuencias diferentes. Python ofrece `unicodedata.normalize`.'],
errores:[
['Decir que Unicode ocupa 16 bits por carácter','Unicode es una lista de números. El tamaño depende de la codificación, y muchos caracteres no caben en 16 bits.'],
['Suponer que un carácter es un byte','Vale para ASCII y falla con la primera tilde. Cortar un texto por un número de bytes puede partir un carácter por la mitad.'],
['Arreglar con buscar y sustituir','Cambiar «Ã±» por «ñ» tapa un síntoma. El origen está en quien lee con la codificación equivocada y volverá a ocurrir.'],
['Confundir la fuente con la codificación','Si ves un cuadrado vacío, puede que el texto esté bien y a la fuente le falte el dibujo de ese carácter.']],
test:[
['¿Qué asigna Unicode?',['Un número a cada carácter','Un dibujo a cada letra','Un byte a cada carácter'],0,'El dibujo lo pone la fuente y los bytes los decide la codificación.'],
['¿Cuántos bytes usa UTF-8 para la letra a sin tilde?',['1','2','4'],0,'Los primeros 128 caracteres ocupan un byte, igual que en ASCII.'],
['Ves «aÃ±o» en pantalla. ¿Qué ha pasado con más probabilidad?',['La fuente no tiene la ñ','Se han leído bytes UTF-8 como Latin-1','Se han leído bytes Latin-1 como UTF-8'],1,'Los dos bytes de la ñ se muestran como dos caracteres sueltos.'],
['Un byte empieza por 10. ¿Qué es en UTF-8?',['Una letra ASCII','El comienzo de un carácter de dos bytes','La continuación de un carácter'],2,'Los comienzos empiezan por 0, 110, 1110 o 11110.'],
['Dos textos muestran «é» y al compararlos dan distinto. ¿Qué harías?',['Normalizar los dos a la misma forma','Cambiar a una fuente que tenga la tilde','Quitar todas las tildes de los dos'],0,'Uno puede usar un punto de código y el otro dos. La normalización los iguala sin perder información.']],
fuentes:[['Unicode · Preguntas sobre UTF-8 y otras formas (inglés)','https://www.unicode.org/faq/utf_bom.html'],['Unicode · Preguntas sobre normalización (inglés)','https://www.unicode.org/faq/normalization.html'],['Wikipedia · UTF-8','https://es.wikipedia.org/wiki/UTF-8'],['Python · Módulo unicodedata (inglés)','https://docs.python.org/3/library/unicodedata.html']]
})

ampliar('01.05',{
minutos:60,
clave:'Para guardar una imagen o un sonido hay que tomar medidas: de color en una rejilla de puntos y de presión del aire cada poco tiempo. Más medidas y más precisión dan más calidad y también más bytes.',
objetivos:['Calcular el tamaño sin comprimir de una imagen y de un audio.','Explicar qué se pierde al muestrear y qué se pierde al cuantificar.','Elegir la frecuencia de muestreo necesaria para un sonido.','Decidir entre compresión con pérdida y sin pérdida.'],
requiere:['01.03'],
abre:['01.06','21.07','22.05'],
desarrollo:[
{t:'Medir lo continuo',p:[
'La luz que llega a una cámara varía de forma continua. Un archivo solo puede guardar una cantidad limitada de números. Hay que elegir en qué puntos se mide y con cuánto detalle se anota cada medida.',
'A lo primero se le llama **muestreo** y a lo segundo **cuantificación**. Valen igual para una foto, un sonido o la temperatura de una habitación. En la foto se muestrea el espacio. En el sonido, el tiempo.']},
{t:'Imágenes: una rejilla de colores',p:[
'Una imagen de mapa de bits es una cuadrícula de **píxeles**. En el modelo **RGB** cada píxel guarda tres cantidades: rojo, verde y azul. Con un byte por canal hay 256 niveles de cada uno y 256 × 256 × 256 = 16.777.216 colores.',
'(255, 0, 0) es rojo puro, (0, 0, 0) negro y (255, 255, 255) blanco. Si los tres valores son iguales, sale un gris. A veces hay un cuarto canal, **alfa**, que indica cuánta transparencia tiene el píxel.',
'La **resolución** dice cuántos píxeles hay. Ampliar una imagen no añade detalle: el programa inventa valores intermedios a partir de los vecinos. Un logotipo descrito con líneas y curvas, una **imagen vectorial**, sí se puede ampliar sin pérdida, porque se vuelve a dibujar.']},
{t:'Sonido: una lista de alturas',p:[
'El sonido es una variación de la presión del aire. El micrófono la convierte en una tensión y un conversor la mide muchas veces por segundo. Un segundo de audio de CD son 44.100 medidas por canal, cada una con 16 bits.',
'¿Por qué tantas? Una onda que sube y baja 440 veces por segundo necesita al menos dos medidas por ciclo para que se note la subida y la bajada. El oído joven llega a unos 20.000 ciclos por segundo, así que hacen falta más de 40.000 muestras.',
'Si se toman pocas muestras, un tono agudo no desaparece sin más: se confunde con otro más grave que nunca existió. Es el **solapamiento** o aliasing. Por eso se filtran los agudos antes de medir.']},
{t:'Cuantificar: redondear cada medida',p:[
'Con 16 bits hay 65.536 alturas posibles. Con 3 bits, solo 8. Cada medida se redondea al nivel más cercano y esa diferencia se oye como ruido. En una foto se ve como bandas en un cielo que debería ser un degradado suave.',
'Cada bit añadido duplica los niveles y reduce a la mitad el error máximo.',
{figura:`<svg viewBox="0 0 560 230" role="img" aria-label="Onda suave y su versión escalonada con ocho niveles"><path d="M30 20V200H540" fill="none" stroke="#8fa8a0" stroke-width="2"/><path d="${Array.from({length:101},(_,i)=>(i?'L':'M')+(30+i*5)+' '+(110-80*Math.sin(i/100*2*Math.PI)).toFixed(1)).join('')}" fill="none" stroke="#8fa8a0" stroke-width="3"/><path d="${Array.from({length:20},(_,i)=>{const y=(110-80*(Math.round((Math.sin((i+.5)/20*2*Math.PI)+1)/2*7)/7*2-1)).toFixed(1);return (i?'V'+y:'M30 '+y)+'H'+(30+(i+1)*25)}).join('')}" fill="none" stroke="#0e6e62" stroke-width="3"/></svg>`,pie:'En gris, la onda original. En verde, lo que se guarda con 20 muestras y 3 bits: solo existen ocho alturas.'}]},
{t:'Comprimir con y sin pérdida',p:[
'La compresión **sin pérdida** aprovecha las repeticiones y permite recuperar los datos exactos. Es lo que hacen PNG y FLAC. La compresión **con pérdida** descarta detalles que cuesta percibir y consigue archivos mucho menores, como JPEG o MP3.',
'Una captura de pantalla con texto queda mejor en PNG, porque tiene bordes nítidos y zonas iguales. Una foto suele ir mejor en JPEG. Y cada vez que vuelves a guardar un JPEG pierdes un poco más, así que conserva el original.']}
],
formal:[
{n:'Tamaño de una imagen',f:'bytes = ancho × alto × canales × bits por canal / 8',d:'Sin compresión y sin contar la cabecera del archivo.'},
{n:'Tamaño de un audio',f:'bytes = frecuencia × segundos × canales × bits por muestra / 8',d:'La frecuencia se cuenta por canal. En estéreo hay dos canales.'},
{n:'Condición de muestreo',f:'f_{muestreo} > 2 · f_{máxima}',d:'Si se cumple, una señal limitada a f_{máxima} se puede reconstruir a partir de sus muestras, al menos en teoría.'},
{n:'Error de cuantificación',f:'error máximo = escalón / 2, con escalón = rango / (2^{b} − 1)',d:'b son los bits por muestra. Se supone que se redondea al nivel más cercano.'}],
ejemplo:{t:'¿Cabe el vídeo en la tarjeta?',p:[
'Quieres grabar un minuto de vídeo a 1.920 × 1.080, con 30 imágenes por segundo y color RGB de 24 bits, sin comprimir. La tarjeta tiene 32 GB.',
{pasos:[['Una imagen','1.920 × 1.080 = 2.073.600 píxeles. Por 3 bytes, 6.220.800 bytes.'],['Un segundo','30 imágenes: 186.624.000 bytes, casi 187 MB.'],['Un minuto','60 segundos: 11.197.440.000 bytes, unos 11,2 GB.']]}],
traza:{cab:['Elemento','Cuenta','Tamaño'],filas:[['1 imagen','2.073.600 × 3','6,2 MB'],['1 segundo','× 30','186,6 MB'],['1 minuto','× 60','11,2 GB'],['Tarjeta de 32 GB','32 / 11,2','menos de 3 minutos']]},
fin:['Por eso los vídeos se guardan comprimidos. Si un archivo real de un minuto ocupa 112 MB, la compresión ha dividido el tamaño entre 100.','Se consigue tanto porque dos imágenes seguidas son casi iguales. Basta con guardar una completa de vez en cuando y, para las demás, solo lo que cambia.']},
codigo:[{t:'Muestrear y cuantificar una onda',p:['El programa mide una onda en ocho puntos y redondea cada medida con distintos números de bits. Predice cómo cambia el error máximo al añadir un bit.'],
src:String.raw`import math

def cuantificar(x, bits):
    # x está entre -1 y 1
    niveles = 2 ** bits - 1
    k = math.floor((x + 1) / 2 * niveles + 0.5)
    return k, k / niveles * 2 - 1

muestras = [math.sin(2 * math.pi * (i + 0.25) / 8) for i in range(8)]

print("original   3 bits  nivel")
for x in muestras:
    k, y = cuantificar(x, 3)
    print(f"{x:>8.3f} {y:>8.3f} {k:>6}")

for bits in [2, 3, 4, 8, 16]:
    peor = max(abs(x - cuantificar(x, bits)[1]) for x in muestras)
    limite = 1 / (2 ** bits - 1)
    print(f"{bits:>2} bits: error máximo {peor:.5f}, nunca más de {limite:.5f}")`,
observa:['Lo que se guarda es la columna del nivel, un entero de 0 a 7. El valor se reconstruye al reproducir.','El límite baja aproximadamente a la mitad con cada bit. El error de estas ocho muestras puede quedar por debajo, según dónde caigan.']}],
ejercicios:[
{p:'¿Cuántos bytes ocupa sin comprimir una imagen de 800 × 600 píxeles en RGB con un byte por canal?',r:1440000,u:'bytes',pista:'Primero los píxeles y después los tres canales.',sol:'800 × 600 = 480.000 píxeles. Por 3 bytes son 1.440.000 bytes, 1,44 MB.',py:'print(800*600*3)'},
{p:'¿Cuántos MB ocupa un minuto de audio estéreo a 44.100 muestras por segundo y 16 bits? Usa 1 MB = 10^{6} bytes.',r:10.584,tol:0.01,u:'MB',pista:'Cada muestra son 2 bytes y hay 2 canales.',sol:'44.100 × 2 × 2 = 176.400 bytes por segundo. Por 60 son 10.584.000 bytes, unos 10,6 MB.',py:'print(44100*2*2*60/1e6)'},
{p:'Un sonido contiene frecuencias de hasta 8.000 Hz. ¿Qué frecuencia de muestreo hay que superar, en Hz?',r:16000,u:'Hz',pista:'Hacen falta más de dos medidas por ciclo.',sol:'2 × 8.000 = 16.000 Hz. En la práctica se deja margen, porque los filtros no cortan de golpe.',py:'print(2*8000)'}],
reto:{t:'Reducir una imagen a la mitad',p:['Escribe `reducir(img)`. La imagen es una lista de filas y cada fila una lista de grises enteros. El ancho y el alto son pares. Cada píxel del resultado es la media entera (con `//`) de un cuadrado de 2 × 2.'],
plantilla:String.raw`def reducir(img):
    salida = []
    # Recorre filas y columnas de dos en dos
    return salida`,
solucion:String.raw`def reducir(img):
    salida = []
    for i in range(0, len(img), 2):
        fila = []
        for j in range(0, len(img[0]), 2):
            suma = img[i][j] + img[i][j + 1] + img[i + 1][j] + img[i + 1][j + 1]
            fila.append(suma // 4)
        salida.append(fila)
    return salida`,
casos:[['reducir([[0, 100], [100, 200]])','[[100]]'],['reducir([[10, 10, 50, 50], [10, 10, 50, 50]])','[[10, 50]]'],['reducir([[255, 255], [255, 255]])','[[255]]'],['reducir([[0, 1], [1, 1], [8, 8], [8, 8]])','[[0], [8]]']],
comentario:'La imagen resultante ocupa la cuarta parte. Quedarse con uno de cada dos píxeles sería más rápido, pero los detalles finos aparecerían o desaparecerían a saltos. Promediar es un filtro previo, igual que en el audio.'},
practica:['En una web, sirve las imágenes con el tamaño al que se van a ver. Una foto de 4.000 píxeles mostrada en un hueco de 400 descarga cien veces más píxeles de los necesarios.','Para reconocimiento de voz suelen bastar 16.000 muestras por segundo y un canal. Usar calidad de CD multiplica el tamaño por más de cinco sin mejorar el resultado.','Los modelos de visión que verás en [[21.07]] reciben justo esto: rejillas de números. Un cambio de resolución o de compresión entre los datos de entrenamiento y los reales puede empeorar sus aciertos.'],
errores:[
['Olvidar los canales','Calcular 800 × 600 da píxeles, no bytes. En RGB hay que multiplicar por 3, y en estéreo por 2.'],
['Creer que ampliar recupera detalle','Los píxeles nuevos se calculan a partir de los que había. La información perdida al muestrear no vuelve.'],
['Pasar un JPEG a PNG para mejorar la calidad','El PNG conserva fielmente la imagen ya deteriorada. Solo cambia el tamaño del archivo.'],
['Pensar que más bits evitan el solapamiento','Los bits mejoran la precisión de cada medida. El solapamiento se evita con más muestras o con un filtro previo.']],
test:[
['¿Qué parámetro aumenta al pasar de 8 a 16 bits por muestra?',['El número de muestras por segundo','La precisión de cada medida','La duración'],1,'La cuantificación es más fina. El muestreo no cambia.'],
['Duplicas el ancho y el alto de una imagen sin comprimir. ¿Por cuánto se multiplica su tamaño?',['Por 2','Por 3','Por 4'],2,'El número de píxeles es ancho por alto, así que aparecen dos factores de 2.'],
['¿Qué formato elegirías para una captura con texto y bordes nítidos?',['PNG','JPEG','MP3'],0,'No pierde datos y aprovecha las zonas de color uniforme.'],
['Grabas un tono de 5.000 Hz con 6.000 muestras por segundo y sin filtro. ¿Qué oirás?',['El mismo tono, más bajo de volumen','Un tono más grave que el original','Silencio'],1,'No se cumple la condición de muestreo y aparece una frecuencia falsa, en este caso de 1.000 Hz.'],
['¿Qué color es (200, 200, 200)?',['Un gris claro','Un blanco puro','Un azul claro'],0,'Los tres canales son iguales, así que no domina ningún color.']],
fuentes:[['Wikipedia · Imagen de mapa de bits','https://es.wikipedia.org/wiki/Imagen_de_mapa_de_bits'],['Wikipedia · Modulación por impulsos codificados','https://es.wikipedia.org/wiki/Modulaci%C3%B3n_por_impulsos_codificados'],['W3C · Especificación de PNG (inglés)','https://www.w3.org/TR/png-3/Overview.html']]
})

ampliar('01.06',{
minutos:55,
clave:'Un archivo es una fila de bytes con un nombre. El formato es el acuerdo que explica qué significa cada uno. La extensión es solo una pista: quien manda es el contenido.',
objetivos:['Distinguir archivo, extensión y formato.','Reconocer un tipo de archivo por sus primeros bytes.','Leer un entero de varios bytes en los dos órdenes posibles.','Elegir entre un formato de texto y uno binario según el uso.'],
requiere:['01.03','01.04'],
abre:['07.09','09.09','20.01'],
desarrollo:[
{t:'Una fila de bytes con nombre',p:[
'Cambia el nombre de `foto.png` por `foto.txt` y ábrela. Verás símbolos sin sentido, pero no se ha roto nada. Vuelve a poner el nombre antiguo y la foto aparece. Los bytes han sido siempre los mismos. Lo que ha cambiado es el programa que los lee.',
'Para el sistema operativo, un **archivo** es una secuencia de bytes con un nombre y algunos datos aparte: tamaño, fechas y permisos. Esos datos sobre los datos se llaman **metadatos**. El sistema no entiende el contenido.',
'El **formato** es el acuerdo que da sentido a los bytes: aquí va el ancho, aquí el alto, a partir de aquí los colores. Un programa que conozca el acuerdo puede leer archivos hechos por otro.']},
{t:'Cabecera y número mágico',p:[
'Muchos formatos empiezan con una marca fija, el **número mágico**, que permite reconocerlos sin fiarse del nombre. Después suele venir una **cabecera** con lo necesario para interpretar el resto.',
{tabla:{cab:['Formato','Primeros bytes (hexadecimal)','Leído como texto'],filas:[['PNG','89 50 4E 47 0D 0A 1A 0A','‰PNG y cuatro caracteres de control'],['JPEG','FF D8 FF','sin lectura clara'],['PDF','25 50 44 46 2D','%PDF-'],['ZIP','50 4B 03 04','PK y dos caracteres de control']]}},
'Los documentos `.docx` y `.xlsx` empiezan por 50 4B porque son archivos ZIP con varios archivos de texto dentro. Puedes copiar uno, cambiarle el nombre a `.zip` y mirar.']},
{t:'Texto o binario',p:[
'En un formato **de texto**, todos los bytes son caracteres. CSV, JSON, HTML y el código fuente son de este tipo. Se abren con cualquier editor y se comparan bien línea a línea.',
'En un formato **binario**, los números se guardan directamente. El entero 1.000.000 ocupa 7 bytes como texto y 4 como entero de 32 bits. Además, el programa no tiene que convertirlo.',
'La elección depende del uso. Para configurar un programa o intercambiar datos entre equipos, el texto es cómodo. Para un vídeo o millones de medidas, el binario ahorra espacio y tiempo.']},
{t:'El orden de los bytes',p:[
'El número 10.000 es 2710 en hexadecimal: un byte 27 y otro 10. ¿Cuál se escribe primero? Hay dos costumbres. En **big-endian** va primero el más importante: 27 10. En **little-endian** va primero el menos importante: 10 27.',
'Si te equivocas, 27 10 leído al revés da 4.135. El archivo está bien y el número es absurdo. Por eso los formatos serios dicen qué orden usan. PNG usa big-endian y la mayoría de los procesadores actuales trabajan en little-endian.']},
{t:'Contenedores y compresión',p:[
'Algunos formatos son cajas. Un ZIP guarda varios archivos. Un MP4 guarda vídeo, audio y subtítulos, cada uno codificado a su manera. Por eso dos vídeos `.mp4` pueden comportarse de forma distinta en el mismo reproductor: la caja es la misma y el contenido no.',
'La compresión sin pérdida busca regularidades. La más simple es contar repeticiones, como en «aaaabbb», que se resume en 4a3b. Si no hay repeticiones, el resultado puede ser mayor que el original. Comprimir un ZIP o un JPEG apenas ahorra nada, porque ya se han quitado las regularidades.']}
],
formal:[
{n:'Formato',f:'leer: bytes → datos; escribir: datos → bytes; leer(escribir(d)) = d',d:'Escribir y volver a leer debe devolver lo mismo. Es la primera prueba que conviene hacer a un formato propio.'},
{n:'Little-endian',f:'valor = b_{0} + b_{1} · 256 + b_{2} · 256^{2} + …',d:'b_{0} es el primer byte del archivo. En big-endian se empieza por el último.'},
{n:'Factor de compresión',f:'factor = tamaño original / tamaño comprimido',d:'Un factor de 5 significa que ocupa la quinta parte. Por debajo de 1, el archivo ha crecido.'},
{n:'Límite de la compresión',f:'ningún método sin pérdida reduce todos los archivos',d:'Hay 2^{n} archivos de n bits y solo 2^{n} − 1 con menos de n bits. Si todos se redujeran, dos acabarían siendo iguales y no se podrían distinguir al descomprimir.'}],
ejemplo:{t:'Leer un formato desconocido',p:[
'Te dan un archivo de imagen inventado, con esta descripción: dos bytes con las letras IM, ancho y alto como enteros de 2 bytes en little-endian, y después un byte por píxel, fila a fila.',
'Los bytes, en decimal, son: 73, 77, 3, 0, 2, 0, 10, 20, 30, 40, 50, 60.'],
traza:{cab:['Posición','Bytes','Lectura'],filas:[['0 y 1','73, 77','Códigos de I y M. La marca es correcta.'],['2 y 3','3, 0','3 + 0 × 256 = 3 de ancho'],['4 y 5','2, 0','2 + 0 × 256 = 2 de alto'],['6 a 8','10, 20, 30','Primera fila'],['9 a 11','40, 50, 60','Segunda fila']]},
fin:['La comprobación final: 3 × 2 = 6 píxeles, y hay 12 − 6 = 6 bytes después de la cabecera. Cuadra.','Con big-endian habrías leído un ancho de 3 × 256 = 768 y un alto de 512. Harían falta 393.216 bytes de píxeles y solo hay 6. Un tamaño disparatado es la señal típica de que el orden está cambiado.']},
codigo:[{t:'Un lector que desconfía',p:['El programa lee el formato anterior y comprueba la marca y la longitud antes de aceptar los datos. Observa qué hace con tres archivos estropeados.'],
src:String.raw`def entero(b, i):
    return b[i] + b[i + 1] * 256

def leer(b):
    if b[0:2] != [73, 77]:
        return "no es un archivo IM"
    if len(b) < 6:
        return "cabecera incompleta"
    ancho, alto = entero(b, 2), entero(b, 4)
    pixeles = b[6:]
    if len(pixeles) != ancho * alto:
        return f"esperaba {ancho * alto} píxeles y hay {len(pixeles)}"
    return [pixeles[f * ancho:(f + 1) * ancho] for f in range(alto)]

bueno = [73, 77, 3, 0, 2, 0, 10, 20, 30, 40, 50, 60]
print("bueno:    ", leer(bueno))
print("cortado:  ", leer(bueno[:-2]))
print("otra marca:", leer([80, 75] + bueno[2:]))
print("al revés: ", leer([73, 77, 0, 3, 0, 2] + bueno[6:]))`,
observa:['Quita la comprobación de longitud y vuelve a leer el archivo cortado. Obtendrás una imagen con la última fila más corta y ningún aviso. Ese tipo de fallo silencioso aparece mucho más tarde y lejos de su causa.']}],
ejercicios:[
{p:'Un archivo guarda un entero de 4 bytes en little-endian: 232, 3, 0, 0. ¿Qué número es?',r:1000,u:'',pista:'El segundo byte vale 256 veces más que el primero.',sol:'232 + 3 × 256 = 232 + 768 = 1.000. Los otros dos bytes son cero.',py:'print(int.from_bytes(bytes([232,3,0,0]),"little"))'},
{p:'Codifica «AAAAABBBCD» guardando por cada racha un byte con la cantidad y otro con la letra. ¿Cuántos bytes ocupa?',r:8,u:'bytes',pista:'¿Cuántas rachas hay? La C y la D también cuentan.',sol:'Hay cuatro rachas: 5A, 3B, 1C y 1D. Son 4 × 2 = 8 bytes frente a los 10 originales. Las letras sueltas salen perdiendo, porque ocupan el doble.',py:'from itertools import groupby\nprint(2*len(list(groupby("AAAAABBBCD"))))'},
{p:'Una imagen sin comprimir ocupa 921.600 bytes y su PNG 184.320. ¿Cuál es el factor de compresión?',r:5,u:'',pista:'Divide el original entre el comprimido.',sol:'921.600 / 184.320 = 5. El PNG ocupa el 20 % y se recupera la imagen exacta.',py:'print(921600/184320)'}],
reto:{t:'¿Qué es este archivo?',p:['Escribe `tipo(b)`. Recibe una lista con los bytes de un archivo, como enteros, y devuelve `"png"`, `"jpeg"`, `"pdf"` o `"zip"` según las marcas de la tabla. Si no coincide con ninguna, o hay menos bytes de los necesarios, devuelve `"desconocido"`.'],
plantilla:String.raw`MARCAS = {
    "png": [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A],
    "jpeg": [0xFF, 0xD8, 0xFF],
    # Faltan pdf y zip
}

def tipo(b):
    pass`,
solucion:String.raw`MARCAS = {
    "png": [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A],
    "jpeg": [0xFF, 0xD8, 0xFF],
    "pdf": [0x25, 0x50, 0x44, 0x46, 0x2D],
    "zip": [0x50, 0x4B, 0x03, 0x04],
}

def tipo(b):
    for nombre, marca in MARCAS.items():
        if b[:len(marca)] == marca:
            return nombre
    return "desconocido"`,
casos:[['tipo([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0, 0])','"png"'],['tipo([0x50, 0x4B, 3, 4, 20])','"zip"'],['tipo([37, 80, 68, 70, 45, 49])','"pdf"'],['tipo([0xFF, 0xD8, 0xFF, 0xE0])','"jpeg"'],['tipo([0xFF, 0xD8])','"desconocido"'],['tipo([])','"desconocido"']],
comentario:'El corte `b[:len(marca)]` no falla aunque la lista sea corta: devuelve lo que haya, y la comparación da falso. Para un `.docx` responderá "zip", y es correcto a este nivel.'},
practica:['Un servidor que acepta fotos no debe fiarse de la extensión. Alguien puede subir un programa llamado `gato.jpg`. Se mira la marca, se intenta decodificar la imagen y se guarda con un nombre propio. Lo ampliarás en [[19.08]].','Para intercambiar datos, prefiere formatos abiertos y descritos: CSV, JSON, PNG, PDF. Dentro de diez años habrá programas que los lean. Con un formato cerrado dependes de que el fabricante siga ahí.','Si diseñas un formato, incluye desde el primer día una marca y un número de versión. Así un programa antiguo podrá decir que no conoce la versión, en lugar de leer mal.'],
errores:[
['Convertir cambiando la extensión','Renombrar `.png` a `.jpg` no transforma los píxeles. Algunos programas lo abren igual porque miran la marca, y eso esconde el error.'],
['Abrir un binario como texto y guardarlo','El editor puede sustituir los bytes que no entiende o cambiar los saltos de línea. El archivo queda dañado de verdad.'],
['Separar un CSV partiendo por comas sin más','Un campo entre comillas puede contener comas, como "García, Ana". Usa una biblioteca que conozca las reglas del formato.'],
['Esperar que comprimir dos veces ahorre el doble','Tras la primera compresión casi no quedan repeticiones. La segunda pasada solo añade otra cabecera.']],
test:[
['¿Qué cambia al renombrar un archivo de `.png` a `.txt`?',['Los bytes, que pasan a ser caracteres','El programa que se abre por defecto','La resolución de la imagen'],1,'El contenido es idéntico. El sistema usa la extensión para elegir programa.'],
['¿Para qué sirve el número mágico?',['Para reconocer el formato por el contenido','Para guardar la contraseña del archivo','Para saber qué programa lo creó'],0,'Es una marca fija al principio que permite comprobar el tipo sin mirar el nombre.'],
['Lees un ancho de 768 donde esperabas 3. ¿Qué sospechas?',['Que la imagen está comprimida','Que falta el alfa','Que has cambiado el orden de los bytes'],2,'3 × 256 = 768. El byte bajo se ha leído como si fuera el alto.'],
['¿Qué ventaja tiene un formato de texto?',['Ocupa siempre menos que el binario equivalente','Se puede leer y comparar con herramientas generales','No necesita codificación para guardarse'],1,'Ocupa a menudo más y sí necesita codificación, pero cualquiera puede inspeccionarlo.'],
['¿Por qué no existe un compresor sin pérdida que reduzca cualquier archivo?',['Porque no hay suficientes archivos más cortos para todos','Porque haría falta una memoria mayor que el propio archivo','Porque la cabecera ocupa más que los datos'],0,'Dos originales tendrían que compartir el mismo comprimido y no se podrían distinguir.']],
fuentes:[['W3C · Especificación de PNG (inglés)','https://www.w3.org/TR/png-3/Overview.html'],['RFC 4180 · Formato CSV (inglés)','https://www.rfc-editor.org/info/rfc4180/'],['Wikipedia · Formato de archivo','https://es.wikipedia.org/wiki/Formato_de_archivo'],['Python · Módulo struct (inglés)','https://docs.python.org/3/library/struct.html']]
})

ampliar('01.07',{
minutos:55,
clave:'Abstraer es decidir qué necesita saber quien usa algo y esconder el resto. Una buena abstracción te deja trabajar sin pensar en los detalles y permite cambiarlos por dentro sin romper a nadie.',
objetivos:['Separar la interfaz de una pieza de su implementación.','Escribir dos implementaciones distintas con la misma interfaz.','Reconocer cuándo una abstracción deja escapar sus detalles.','Decidir si merece la pena crear una abstracción nueva.'],
requiere:['01.02'],
abre:['01.08','09.06','10.03'],
desarrollo:[
{t:'Quitar lo que no importa para la pregunta',p:[
'El plano del metro de una ciudad deforma las distancias y olvida las calles. No es un mal mapa. Responde muy bien a una pregunta: en qué estación cambio de línea. Para ir andando, en cambio, no sirve.',
'**Abstraer** es eso: quedarse con lo que hace falta para un propósito y dejar fuera lo demás. No existe la abstracción correcta en general. Existe la adecuada para una pregunta.',
'Un corredor es una persona con historia, familia y gustos. Para el programa que publica la clasificación basta con dorsal, nombre y tiempo. Para el servicio médico harían falta otros datos.']},
{t:'Interfaz e implementación',p:[
'En programación, la abstracción se concreta en una frontera. La **interfaz** dice qué puedes pedir y qué obtendrás. La **implementación** es cómo se consigue.',
'Cuando escribes `sorted(tiempos)`, la interfaz promete una lista nueva ordenada de menor a mayor. No necesitas saber qué método usa. Si una versión futura de Python lo cambia por uno mejor, tu programa sigue funcionando.',
'La interfaz es un compromiso en los dos sentidos. Quien usa la pieza no debe depender de nada que no esté prometido. Quien la escribe no debe cambiar lo prometido sin avisar.']},
{t:'Capas: abstracciones sobre abstracciones',p:[
'Un ordenador es una pila de capas. Los transistores forman puertas lógicas, las puertas forman circuitos que suman, los circuitos forman un procesador, sobre él hay un sistema operativo y encima tu programa. En cada nivel se trabaja con las piezas del nivel inferior sin mirar dentro.',
'Las capas ahorran trabajo de otra manera menos evidente. Si 6 programas tuvieran que conocer 4 modelos de impresora, habría que escribir 6 × 4 = 24 conexiones. Con una interfaz común en medio, cada programa habla con ella y cada impresora aporta su controlador: 6 + 4 = 10.']},
{t:'Las abstracciones tienen fugas',p:[
'A veces el detalle escondido se nota. Los números con decimales de un lenguaje parecen números reales, hasta que 0,1 + 0,2 no da exactamente 0,3, como verás en [[02.10]]. Un archivo en la red parece un archivo normal, hasta que se corta la conexión.',
'Decimos que la abstracción **tiene una fuga**. No significa que esté mal hecha. Significa que conviene conocer un nivel por debajo del que usas cada día, para entender lo que ocurre cuando algo falla.']},
{t:'Cuándo crear una',p:[
'Abstraer cuesta: hay que ponerle nombre, documentarla y aprenderla. Si envuelves cada línea en una función, quien lee tendrá que dar veinte saltos para entender algo sencillo.',
{lista:['Compensa cuando la misma idea aparece en varios sitios y debe cambiar en todos a la vez.','Compensa cuando un detalle es probable que cambie, como la base de datos o el proveedor de pagos.','No compensa cuando dos trozos se parecen por casualidad. Si los unes, el primer cambio que afecte solo a uno te obligará a llenarlo de excepciones.']}]}
],
formal:[
{n:'Interfaz',f:'operaciones + lo que promete cada una',d:'Los nombres de las funciones no bastan. También hay que decir qué pasa en los casos límite.'},
{n:'Función de abstracción',f:'α: estado interno → valor que representa',d:'Dice qué significa cada estado interno. Si una hora se guarda como minutos, α(875) = 14:35.'},
{n:'Invariante de representación',f:'I(estado) es cierto antes y después de cada operación pública',d:'Por ejemplo, que los minutos estén siempre entre 0 y 1.439.'},
{n:'Coste de conectar sin y con interfaz',f:'n · m frente a n + m',d:'n usuarios y m proveedores. La ventaja crece a medida que aumentan los dos.'}],
ejemplo:{t:'La hora del día, por dentro y por fuera',p:[
'Necesitas trabajar con horas del reloj: mostrarlas y sumarles minutos. Una posibilidad es guardar dos números, horas y minutos. Otra es guardar un solo número, los minutos desde medianoche.',
'Desde fuera, las dos deben comportarse igual. Mira qué ocurre por dentro con el segundo diseño.'],
traza:{cab:['Operación','Estado interno','Lo que se ve'],filas:[['Crear 14:35','14 × 60 + 35 = 875','14:35'],['Sumar 50 minutos','875 + 50 = 925','15:25'],['Sumar 10 horas','925 + 600 = 1.525','todavía no es una hora válida'],['Recuperar el invariante','1.525 mod 1.440 = 85','01:25']]},
fin:['Con dos números, sumar 50 minutos obliga a tratar aparte el paso de 59 a 60. Con uno, basta una suma y un resto. La representación elegida hace fácil o difícil cada operación.','Quien usa la hora no se entera. Solo ve `14:35` y `sumar(50)`. Si mañana necesitas segundos, cambiarás el interior y las pruebas seguirán pasando.']},
codigo:[{t:'Dos interiores, un mismo comportamiento',p:['Las dos clases ofrecen `visita` y `total`. Una guarda todas las visitas y la otra solo los contadores. La función `probar` no sabe cuál recibe.'],
src:String.raw`class ConLista:
    def __init__(self):
        self.visitas = []
    def visita(self, pagina):
        self.visitas.append(pagina)
    def total(self, pagina):
        return self.visitas.count(pagina)
    def guardados(self):
        return len(self.visitas)

class ConContadores:
    def __init__(self):
        self.cuenta = {}
    def visita(self, pagina):
        self.cuenta[pagina] = self.cuenta.get(pagina, 0) + 1
    def total(self, pagina):
        return self.cuenta.get(pagina, 0)
    def guardados(self):
        return len(self.cuenta)

def probar(registro):
    for i in range(300):
        registro.visita("inicio" if i % 3 else "contacto")
    return registro.total("inicio"), registro.total("contacto"), registro.total("blog")

for clase in [ConLista, ConContadores]:
    r = clase()
    print(f"{clase.__name__:<14} {probar(r)}  valores guardados: {r.guardados()}")`,
observa:['Las respuestas coinciden y la memoria no. Si solo te interesan los totales, la segunda es mejor. Si mañana te piden el orden de las visitas, la segunda ya no tiene esa información.','`guardados` está para el experimento. En una interfaz real sería una fuga, porque enseña cómo está hecho el interior.']}],
ejercicios:[
{p:'Hay 8 aplicaciones y 5 servicios de pago. Sin interfaz común se escribe una conexión por pareja. Con ella, una por aplicación y una por servicio. ¿Cuántas conexiones te ahorras?',r:27,u:'conexiones',pista:'Calcula 8 × 5 y 8 + 5.',sol:'40 frente a 13. Se ahorran 27. Al añadir un sexto servicio, sin interfaz harían falta 8 más y con interfaz 1.',py:'print(8*5-(8+5))'},
{p:'Una hora se representa como minutos desde medianoche. ¿Qué número guarda 23:50 después de sumarle 25 minutos y recuperar el invariante?',r:15,u:'minutos',pista:'El día tiene 1.440 minutos.',sol:'23 × 60 + 50 = 1.430. Al sumar 25 da 1.455, y 1.455 − 1.440 = 15, es decir, 00:15.',py:'print((23*60+50+25)%1440)'},
{p:'Un mensaje de 1.000 bytes atraviesa tres capas que añaden 20, 20 y 18 bytes de cabecera. ¿Qué porcentaje de lo enviado es mensaje? Redondea a un decimal.',r:94.5,tol:0.06,u:'%',pista:'Divide el mensaje entre el total.',sol:'1.000 / 1.058 ≈ 94,5 %. Es lo que cuesta poder cambiar una capa de red sin tocar las demás. Con un mensaje de 10 bytes sería solo el 14,7 %.',py:'print(100*1000/1058)'}],
reto:{t:'La clase Hora',p:['Completa `Hora(h, m)`. Guarda un solo entero con los minutos desde medianoche. `sumar(minutos)` devuelve una `Hora` nueva, sin modificar la original, y da la vuelta al pasar de medianoche. También acepta valores negativos. `texto()` devuelve la hora como `"07:05"`.'],
plantilla:String.raw`class Hora:
    def __init__(self, h, m):
        self.minutos = 0  # corrige esto

    def sumar(self, minutos):
        return self

    def texto(self):
        return "00:00"`,
solucion:String.raw`class Hora:
    def __init__(self, h, m):
        self.minutos = (h * 60 + m) % 1440

    def sumar(self, minutos):
        return Hora(0, self.minutos + minutos)

    def texto(self):
        return f"{self.minutos // 60:02d}:{self.minutos % 60:02d}"`,
casos:[['Hora(7, 5).texto()','"07:05"'],['Hora(14, 35).sumar(50).texto()','"15:25"'],['Hora(23, 50).sumar(25).texto()','"00:15"'],['Hora(0, 10).sumar(-20).texto()','"23:50"'],['Hora(9, 0).sumar(1440).texto()','"09:00"'],['[(h.sumar(30), h.texto())[1] for h in [Hora(8, 0)]][0]','"08:00"']],
comentario:'El resto en el constructor mantiene el invariante en un único sitio. En Python, el resto de un negativo entre 1.440 sale positivo, y por eso restar también funciona. En otros lenguajes tendrías que corregirlo.'},
practica:['En un proyecto real, aísla lo que no controlas. Si diez archivos llaman directamente al servicio de mapas de un proveedor, cambiar de proveedor toca los diez. Si todos usan tu función `calcular_ruta`, cambias uno.','Las API de internet son interfaces publicadas. Quien las ofrece suele numerar las versiones porque sabe que hay programas ajenos que dependen de lo prometido. Lo trabajarás en [[16.08]].','Una prueba rápida de calidad: intenta explicar qué hace una pieza sin contar cómo lo hace. Si no puedes, la frontera está mal puesta.'],
errores:[
['Confundir abstracto con complicado','Una abstracción buena simplifica. Si para usarla hay que leer su código, no está escondiendo nada.'],
['Depender de detalles no prometidos','Si un programa funciona porque el resultado «siempre sale ordenado», pero nadie lo prometió, dejará de funcionar un día sin que nadie haya roto el contrato.'],
['Abstraer con un solo ejemplo','Con un único caso no sabes qué parte es general. Suele salir mejor escribir dos o tres casos concretos y extraer después lo común.'],
['Ignorar el nivel de abajo','No hace falta dominarlo, pero sí saber que existe. Una consulta a una base de datos se escribe como una llamada normal y puede tardar mil veces más.']],
test:[
['¿Qué forma parte de la interfaz de una función que ordena?',['El algoritmo que usa','Que devuelve los mismos elementos en orden','El nombre de sus variables internas'],1,'Es lo que se promete a quien la llama. Lo demás puede cambiar.'],
['Cambias la implementación sin tocar la interfaz. ¿Qué hay que modificar en los programas que la usan?',['Nada','Los nombres de las llamadas','Todas las pruebas'],0,'Esa es la ventaja principal de separar las dos cosas.'],
['¿Qué es una fuga en una abstracción?',['Memoria que se reserva y no se libera después de usarla','Una función que se llama sin haberla definido','Un detalle interno que quien la usa acaba notando'],2,'Un ejemplo es la espera de la red cuando un archivo remoto se presenta como si fuera local.'],
['¿Cuándo es mala idea unir dos trozos de código parecidos?',['Cuando cambian por motivos distintos','Cuando se usan en muchos sitios','Cuando tienen muy pocas líneas'],0,'Un parecido casual los ataría y cada cambio en uno afectaría al otro.'],
['Un plano de metro deforma las distancias. ¿Qué demuestra?',['Que está mal hecho','Que abstraer depende de la pregunta','Que los mapas no son abstracciones'],1,'Para elegir transbordos, la distancia real sobra.']],
fuentes:[['Think Python, 3.ª edición (inglés, libro abierto)','https://allendowney.github.io/ThinkPython'],['Wikipedia · Abstracción (informática)','https://es.wikipedia.org/wiki/Abstracci%C3%B3n_(inform%C3%A1tica)']]
})

ampliar('01.08',{
minutos:55,
clave:'Un problema grande se resuelve partiéndolo en piezas que se entienden y se prueban por separado. La dificultad no está en cortar, sino en acordar qué entra y qué sale de cada pieza.',
objetivos:['Partir un encargo en piezas con entrada, salida y casos límite.','Dibujar las dependencias y deducir en qué orden trabajar.','Calcular la duración mínima de un conjunto de tareas dependientes.','Reconocer un mal corte antes de escribir código.'],
requiere:['01.07'],
abre:['01.09','09.06','17.01'],
desarrollo:[
{t:'Por qué partir',p:[
'Te piden publicar la clasificación de una carrera a partir de un archivo con dorsales y tiempos. Si empiezas a escribir por el principio, pronto tendrás en la cabeza el formato del archivo, los empates, las líneas estropeadas y el diseño de la tabla. Todo a la vez.',
'La memoria de trabajo de una persona es pequeña. La **descomposición** convierte un problema que no cabe en la cabeza en varios que sí caben. Además, cada pieza se puede probar sola, repartir entre personas y reutilizar.']},
{t:'De arriba abajo y de abajo arriba',p:[
'Trabajando **de arriba abajo**, escribes primero el plan con piezas que todavía no existen: leer, calcular, ordenar, mostrar. Después abres cada una y la vuelves a partir si sigue siendo grande.',
'Trabajando **de abajo arriba**, empiezas por piezas pequeñas que seguro harán falta, como pasar «1:02:30» a segundos, y las vas combinando.',
'Se suelen mezclar. Desde arriba se mantiene el objetivo a la vista. Desde abajo se descubre pronto si algo es más difícil de lo que parecía. Puedes parar de partir cuando una pieza se explica en una frase y sabrías escribir sus pruebas.']},
{t:'El contrato de cada pieza',p:[
'Antes de programar una pieza, contesta a cuatro preguntas. ¿Qué recibe? ¿Qué devuelve? ¿Qué da por supuesto? ¿Qué hace cuando algo va mal? Las respuestas son su **contrato**.',
{tabla:{cab:['Pieza','Recibe','Devuelve','Si algo va mal'],filas:[['leer','una línea de texto','(nombre, segundos)','None si la línea no es válida'],['filtrar','lista con posibles None','lista sin None','lista vacía si no queda nada'],['clasificar','lista de corredores','la lista por segundos','los empates conservan su orden'],['mostrar','la lista ordenada','texto con posiciones','un aviso si está vacía']]}},
'Con los contratos escritos, dos personas pueden trabajar a la vez sin preguntarse nada. Casi todos los errores al juntar piezas vienen de un contrato que cada cual entendió a su manera: segundos o minutos, desde 0 o desde 1.']},
{t:'Cómo saber si el corte es bueno',p:[
'Un buen corte deja juntas las cosas que cambian por el mismo motivo y separa las que cambian por motivos distintos. Si mañana los tiempos llegan en otro formato, solo debería cambiar `leer`.',
'Una señal de mal corte es que dos piezas tengan que conocer muchos detalles la una de la otra. Otra es que la descripción de una pieza lleve varias «y además».',
'Cortar por orden de ejecución no siempre es lo mejor. «Primera mitad del archivo» y «segunda mitad del archivo» son dos trozos, pero no son dos responsabilidades.']},
{t:'Dependencias y orden de trabajo',p:[
'Unas piezas necesitan que otras estén listas. Si lo dibujas con flechas, obtienes un grafo sin ciclos, como los de [[03.08]]. Las piezas sin flechas entre ellas se pueden hacer a la vez.',
'Aunque tengas mucha gente, el proyecto no puede durar menos que la cadena más larga de tareas que se esperan unas a otras. Esa cadena es el **camino crítico**. Acortar una tarea que no está en él no adelanta el final.']}
],
formal:[
{n:'Composición',f:'resultado = mostrar(clasificar(filtrar(leer(datos))))',d:'Solo encaja si lo que devuelve cada pieza es lo que espera la siguiente.'},
{n:'Contrato',f:'si se cumple la condición de entrada, se cumple la de salida',d:'Reparte la responsabilidad. Si la entrada no cumple, el fallo es de quien llama.'},
{n:'Fin más temprano',f:'fin(t) = duración(t) + máx { fin(d) : t depende de d }',d:'Si no depende de nada, el máximo vale 0. La duración mínima del proyecto es el mayor de todos los finales.'},
{n:'Relaciones posibles entre k piezas',f:'k(k − 1) / 2',d:'Es el número de parejas. Un buen diseño usa muy pocas.'},
{n:'Pruebas por piezas',f:'c_{1} + c_{2} + … + c_{k} en lugar de c_{1} · c_{2} · … · c_{k}',d:'c_{i} son los casos de cada pieza. Probarlas por separado suma. Probar todas las combinaciones multiplica. Luego hacen falta algunas pruebas del conjunto.'}],
ejemplo:{t:'Montar la web de la carrera',p:[
'El trabajo se ha partido en cinco tareas. Hay gente suficiente para hacer varias a la vez. ¿Cuántos días hacen falta como mínimo?',
{tabla:{cab:['Tarea','Días','Depende de'],filas:[['A. Acordar el formato de los datos','2','nada'],['B. Leer y validar tiempos','4','A'],['C. Diseñar la página','3','A'],['D. Mostrar la clasificación','2','B y C'],['E. Publicar','1','D']]}},
'Se calcula el final más temprano de cada tarea en un orden que respete las dependencias.'],
traza:{cab:['Tarea','Espera a','Empieza','Termina'],filas:[['A','nadie','0','2'],['B','A','2','6'],['C','A','2','5'],['D','B (6) y C (5)','6','8'],['E','D','8','9']]},
fin:['Son 9 días, aunque la suma de todas las duraciones es 12. El camino crítico es A, B, D, E.','C termina un día antes de que se la necesite. Puede retrasarse ese día sin consecuencias. En cambio, cada día que se retrase B retrasa la publicación.']},
codigo:[{t:'La clasificación, por piezas',p:['Cada función cumple una fila de la tabla de contratos. El programa principal se lee como el plan.'],
src:String.raw`def leer(linea):
    partes = linea.split(";")
    if len(partes) != 2:
        return None
    nombre, tiempo = partes[0].strip(), partes[1].split(":")
    if nombre == "" or len(tiempo) != 2:
        return None
    if not (tiempo[0].isdigit() and tiempo[1].isdigit()):
        return None
    return nombre, int(tiempo[0]) * 60 + int(tiempo[1])

def filtrar(corredores):
    return [c for c in corredores if c is not None]

def clasificar(corredores):
    return sorted(corredores, key=lambda c: c[1])

def mostrar(corredores):
    if not corredores:
        return "Sin resultados"
    return "\n".join(f"{i}. {n} {s // 60}:{s % 60:02d}"
                     for i, (n, s) in enumerate(corredores, 1))

lineas = ["Ana;42:10", "Bea;39:55", "línea rota", "Leo;42:10", "Eva;x:30"]

# Pruebas de una pieza, antes de juntarlas
print("prueba leer:", leer("Ana;42:10") == ("Ana", 2530), leer("rota") is None)

print(mostrar(clasificar(filtrar([leer(l) for l in lineas]))))
print(mostrar([]))`,
observa:['Si los tiempos llegaran como «42m10s», ¿qué funciones tocarías? Solo `leer`. Esa es la prueba de que el corte es razonable.','El programa descarta las líneas rotas en silencio. En un encargo real, convendría devolver también cuántas se han perdido.']}],
ejercicios:[
{p:'Tareas: A dura 3; B dura 5 y depende de A; C dura 2 y depende de A; D dura 4 y depende de B y C. Con gente de sobra, ¿cuántos días dura el proyecto como mínimo?',r:12,u:'días',pista:'D no empieza hasta que acaba la última de B y C.',sol:'A termina en 3, B en 8 y C en 5. D empieza en 8 y termina en 12. El camino crítico es A, B, D.',py:'a=3;b=a+5;c=a+2;print(max(b,c)+4)'},
{p:'En el proyecto anterior, C pasa de 2 a 1 día. ¿Cuántos días dura ahora el proyecto?',r:12,u:'días',pista:'¿Está C en el camino crítico?',sol:'C terminaría en 4 en lugar de 5, pero D sigue esperando a B hasta el día 8. No cambia nada: 12.',py:'a=3;b=a+5;c=a+1;print(max(b,c)+4)'},
{p:'Un programa tiene 3 piezas y cada una tiene 4 casos interesantes. ¿Cuántas pruebas te ahorras probando las piezas por separado en lugar de todas las combinaciones?',r:52,u:'pruebas',pista:'Compara 4 × 4 × 4 con 4 + 4 + 4.',sol:'64 combinaciones frente a 12 pruebas. La diferencia es 52. Añade luego dos o tres pruebas del conjunto para comprobar que encajan.',py:'print(4**3-3*4)'}],
reto:{t:'Duración mínima de un proyecto',p:['Escribe `duracion(dias, depende)`. `dias` asocia cada tarea con su duración y `depende` asocia algunas tareas con la lista de las que necesita. Devuelve los días mínimos del proyecto entero. No hay ciclos. Si no hay tareas, devuelve 0.','Descompón: escribe primero una función que calcule cuándo termina una sola tarea.'],
plantilla:String.raw`def duracion(dias, depende):
    def fin(t):
        # Cuándo termina t: lo que dura más lo que tiene que esperar
        return dias[t]
    return 0`,
solucion:String.raw`def duracion(dias, depende):
    listo = {}
    def fin(t):
        if t not in listo:
            espera = 0
            for d in depende.get(t, []):
                espera = max(espera, fin(d))
            listo[t] = espera + dias[t]
        return listo[t]
    total = 0
    for t in dias:
        total = max(total, fin(t))
    return total`,
casos:[['duracion({"A": 2, "B": 4, "C": 3, "D": 2, "E": 1}, {"B": ["A"], "C": ["A"], "D": ["B", "C"], "E": ["D"]})','9'],['duracion({"A": 3, "B": 5}, {})','5'],['duracion({"A": 3, "B": 5}, {"B": ["A"]})','8'],['duracion({}, {})','0'],['duracion({"X": 7}, {})','7']],
comentario:'La función interior llama a la misma función con las dependencias, y se detiene en las tareas que no esperan a nadie. El diccionario `listo` evita recalcular tareas compartidas.'},
practica:['Al recibir un encargo, escribe primero la lista de piezas con su contrato en una página. Es barato cambiarla ahí. Cambiarla con el código escrito cuesta días.','Busca un primer recorrido completo, aunque sea pobre: leer un solo corredor, ordenarlo y mostrarlo. Así compruebas pronto que las piezas encajan. Si dejas la unión para el final, los malentendidos aparecen todos juntos.','La misma técnica sirve para depurar. Si el resultado está mal, mira qué sale de la pieza del medio. Según sea correcto o no, el fallo está después o antes, y has descartado la mitad del programa.'],
errores:[
['Partir en trozos demasiado pequeños','Veinte funciones de una línea obligan a saltar sin parar. Un corte vale la pena si la pieza tiene un nombre claro y un contrato propio.'],
['Repartir trabajo sin acordar los datos','Si una persona devuelve minutos y la otra espera segundos, las dos piezas funcionan solas y el conjunto da resultados falsos sin avisar.'],
['Sumar las duraciones de todas las tareas','Solo es correcto si las hace una única persona. Con trabajo en paralelo manda el camino crítico.'],
['Acelerar lo que no está en el camino crítico','El esfuerzo no adelanta el final. Antes de meter prisa, comprueba quién espera a quién.']],
test:[
['¿Cuándo puedes dejar de partir una pieza?',['Cuando cada persona del equipo tiene asignada una pieza','Cuando se explica en una frase y sabes cómo probarla','Cuando ya solo ocupa una línea de código'],1,'El tamaño no es el criterio. Lo es que se entienda y se pueda comprobar.'],
['¿Qué debe decir el contrato de una pieza?',['Qué recibe, qué devuelve y qué pasa en los casos problemáticos','Qué algoritmo usa, qué variables tiene y en qué orden las cambia','Quién la va a programar y en qué plazo'],0,'Es lo que necesita saber quien la va a usar.'],
['Dos tareas de 4 y 6 días no dependen una de otra. ¿Cuánto duran con dos personas?',['10 días','5 días','6 días'],2,'Se hacen a la vez y se espera a la más larga.'],
['Cambia el formato del archivo de entrada y tienes que tocar cinco funciones. ¿Qué indica?',['Que el detalle del formato no estaba aislado','Que faltan comentarios que expliquen el formato','Que hay pocas funciones y son muy largas'],0,'Ese conocimiento debería vivir en una sola pieza.'],
['Has probado cada pieza por separado y todas funcionan. ¿Qué falta?',['Nada más','Alguna prueba del conjunto','Volver a probar cada una dos veces'],1,'Las piezas pueden ser correctas y no encajar porque entienden de forma distinta un contrato.']],
fuentes:[['Think Python, 3.ª edición (inglés, libro abierto)','https://allendowney.github.io/ThinkPython'],['Wikipedia · Divide y vencerás','https://es.wikipedia.org/wiki/Divide_y_vencer%C3%A1s']]
})

ampliar('01.09',{
minutos:55,
clave:'El pseudocódigo describe un algoritmo con la precisión justa para que otra persona lo siga sin adivinar. Libera de la sintaxis de un lenguaje, pero no de pensar en los casos límite.',
objetivos:['Escribir un algoritmo con asignación, condición, bucle y función.','Seguir un pseudocódigo con una tabla de traza.','Usar un invariante para comprobar que un bucle hace lo que debe.','Traducir pseudocódigo a Python sin equivocarte en los límites.'],
requiere:['01.08'],
abre:['09.04','09.05','12.01'],
desarrollo:[
{t:'Entre el castellano y el código',p:[
'«Busca el corredor más rápido y luego el segundo.» Una persona lo entiende. Al escribirlo como programa aparecen las dudas. ¿Qué pasa si solo hay uno? ¿Si dos empatan, el segundo tiene el mismo tiempo o el siguiente distinto?',
'El **pseudocódigo** es un punto intermedio. Se escribe en tu idioma, sin preocuparse por paréntesis, pero cada paso tiene un único significado. Sirve para pensar, para explicar y para detectar huecos antes de programar.']},
{t:'Las cuatro piezas',p:[
'Con muy pocas construcciones se expresa cualquier algoritmo.',
{codigo:`x ← 5                      asignación: x pasa a valer 5

SI x > 3 ENTONCES          decisión
    escribir "grande"
SI NO
    escribir "pequeño"

MIENTRAS x > 0 HACER       repetición con condición
    x ← x − 1

PARA i DESDE 1 HASTA 10    repetición contada, incluye el 10
    escribir i

FUNCIÓN doble(n)           pieza con nombre
    DEVOLVER 2 × n`},
'La flecha evita confundir **asignar** con comparar. `x ← x + 1` es una orden: calcula y guarda. Como igualdad matemática, x = x + 1 sería falsa.',
'No hay una norma oficial. Lo importante es fijar las convenciones y decir las dudosas: si el PARA incluye el último valor y si las listas empiezan en 0 o en 1.']},
{t:'La traza: ejecutar con lápiz',p:[
'Una **traza** es una tabla con una columna por variable y una fila por vuelta. Vas aplicando cada línea al pie de la letra, sin corregir lo que crees que quería decir.',
'Es la herramienta más útil para empezar a programar. Si la tabla da un resultado incorrecto, has encontrado el error antes de tocar el teclado. Haz al menos tres: un caso normal, uno mínimo y uno raro.']},
{t:'El invariante: por qué funciona',p:[
'Una traza comprueba un caso. Para convencerte de todos necesitas una frase que sea cierta en cada vuelta del bucle, el **invariante**.',
'Si buscas el máximo de una lista, la frase es: «`mayor` es el máximo de los elementos vistos hasta ahora». Es cierta al empezar, si tomas el primer elemento. Cada vuelta la conserva, porque mira uno nuevo y actualiza si es mayor. Al terminar se han visto todos, así que `mayor` es el máximo de la lista.',
'También hay que asegurar que el bucle acaba. Busca una cantidad que disminuya en cada vuelta y no pueda bajar para siempre, como los elementos que faltan.']},
{t:'Traducir a Python',p:[
'El paso al código es casi mecánico, con dos trampas. La primera: `range(1, 10)` llega hasta 9, y «desde 1 hasta 10» incluye el 10, así que se escribe `range(1, 11)`. La segunda: en Python las listas empiezan en la posición 0.',
{tabla:{cab:['Pseudocódigo','Python'],filas:[['x ← 5','`x = 5`'],['SI a = b ENTONCES','`if a == b:`'],['PARA i DESDE 1 HASTA n','`for i in range(1, n + 1):`'],['MIENTRAS queden datos','`while datos:`'],['primer elemento de L','`L[0]`']]}}]}
],
formal:[
{n:'Algoritmo',f:'secuencia finita de pasos precisos que termina',d:'Preciso significa que dos personas harían exactamente lo mismo al seguirlo.'},
{n:'Vueltas de un bucle contado',f:'PARA i DESDE a HASTA b, con b incluido: b − a + 1 vueltas',d:'El + 1 es el origen de muchos errores. Si b < a, no hay ninguna vuelta.'},
{n:'Invariante',f:'cierto al empezar + cada vuelta lo conserva ⇒ cierto al terminar',d:'Junto con la condición de salida, da el resultado buscado.'},
{n:'Terminación',f:'una cantidad entera ≥ 0 que disminuye en cada vuelta',d:'Como no puede bajar indefinidamente, el bucle acaba.'}],
ejemplo:{t:'El segundo mejor tiempo',p:[
'Queremos los dos menores tiempos de una lista en una sola pasada. Decisión previa: si hay empate en cabeza, el segundo tiempo es igual al primero. Suponemos al menos dos corredores.',
{codigo:`primero ← ∞
segundo ← ∞
PARA CADA t EN tiempos
    SI t < primero ENTONCES
        segundo ← primero
        primero ← t
    SI NO, SI t < segundo ENTONCES
        segundo ← t
DEVOLVER primero, segundo`},
'Traza con la lista 42, 39, 45, 40. El símbolo ∞ representa un valor mayor que cualquier tiempo.'],
traza:{cab:['t','¿t < primero?','¿t < segundo?','primero','segundo'],filas:[['al empezar','','','∞','∞'],['42','sí','no se mira','42','∞'],['39','sí','no se mira','39','42'],['45','no','no','39','42'],['40','no','sí','39','40']]},
fin:['El invariante es: «`primero` y `segundo` son los dos menores tiempos vistos». Fíjate en el orden de las dos asignaciones. Si pones antes `primero ← t`, el valor antiguo se pierde y `segundo` recibe el nuevo.','La segunda condición es la que a menudo se olvida. Sin ella, el 40 no se guardaría y el resultado sería 39 y 42.']},
codigo:[{t:'Del pseudocódigo al programa, con la traza incluida',p:['La función imprime las variables en cada vuelta. Compara la salida con la tabla anterior.'],
src:String.raw`def dos_menores(tiempos, ver=False):
    primero = segundo = float("inf")
    for t in tiempos:
        if t < primero:
            segundo = primero
            primero = t
        elif t < segundo:
            segundo = t
        if ver:
            print(f"  t={t}  primero={primero}  segundo={segundo}")
    return primero, segundo

print("Traza")
dos_menores([42, 39, 45, 40], ver=True)

pruebas = [[42, 39, 45, 40], [30, 30, 50], [50, 30], [10, 20, 30]]
for p in pruebas:
    a, b = dos_menores(p)
    esperado = tuple(sorted(p)[:2])
    print(p, "->", (a, b), "bien" if (a, b) == esperado else "MAL")`,
observa:['Las pruebas comparan con otra forma de resolverlo: ordenar y tomar los dos primeros. Es más lenta, pero muy difícil de escribir mal, y sirve de referencia.','Intercambia las dos líneas del primer `if` y mira qué pruebas fallan.']}],
ejercicios:[
{p:'x ← 1. MIENTRAS x < 100 HACER x ← x × 3. ¿Cuánto vale x al terminar?',r:243,u:'',pista:'El bucle se para cuando x ya no es menor que 100.',sol:'x pasa por 3, 9, 27, 81 y 243. Con 81 todavía entra una vez más. Termina en 243, no en 81.',py:'x=1\nwhile x<100:x*=3\nprint(x)'},
{p:'¿Cuántas vueltas da PARA i DESDE 3 HASTA 17, con el 17 incluido?',r:15,u:'vueltas',pista:'Prueba primero con un caso pequeño, de 3 a 5.',sol:'17 − 3 + 1 = 15. De 3 a 5 hay tres valores, no dos.',py:'print(len(range(3,18)))'},
{p:'s ← 0. PARA i DESDE 1 HASTA 10: SI i es múltiplo de 3 ENTONCES s ← s + i, SI NO s ← s − 1. ¿Cuánto vale s?',r:11,u:'',pista:'Separa los múltiplos de 3 y cuenta los demás.',sol:'Los múltiplos son 3, 6 y 9, que suman 18. Los otros siete valores restan 1 cada uno. 18 − 7 = 11.',py:'s=0\nfor i in range(1,11):s=s+i if i%3==0 else s-1\nprint(s)'}],
reto:{t:'Traduce el pseudocódigo',p:['Escribe `pasos(n)` siguiendo este algoritmo. Suponemos n ≥ 1.',{codigo:`FUNCIÓN pasos(n)
    cuenta ← 0
    MIENTRAS n ≠ 1 HACER
        SI n es par ENTONCES n ← n / 2
        SI NO n ← 3 × n + 1
        cuenta ← cuenta + 1
    DEVOLVER cuenta`},'Usa división entera para que n siga siendo un entero.'],
plantilla:String.raw`def pasos(n):
    cuenta = 0
    # Traduce el bucle
    return cuenta`,
solucion:String.raw`def pasos(n):
    cuenta = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        cuenta += 1
    return cuenta`,
casos:[['pasos(1)','0'],['pasos(2)','1'],['pasos(6)','8'],['pasos(7)','16'],['pasos(27)','111']],
comentario:'Con todos los números probados hasta hoy el bucle termina, pero nadie ha demostrado que sea así para cualquier n. Es la conjetura de Collatz. No conocemos ninguna cantidad que baje en cada vuelta, y por eso el argumento de terminación no se puede aplicar.'},
practica:['En una entrevista técnica o en una pizarra se valora el razonamiento. Empezar por pseudocódigo y decir en voz alta los casos límite suele valer más que recordar un detalle de sintaxis.','Los artículos y los libros de algoritmos usan pseudocódigo para no depender de un lenguaje. Antes de traducir uno, averigua si sus listas empiezan en 1 y si sus rangos incluyen el final.','También ayuda al trabajar con un asistente de programación. Un pseudocódigo claro, con sus casos límite, es una petición mucho mejor que una frase vaga y te da algo con lo que revisar la respuesta.'],
errores:[
['Escribir pasos que esconden el problema','«Ordenar la lista de la mejor manera» no es un paso si el ejercicio consiste en ordenar. Cada línea debe poder seguirse sin inventar nada.'],
['Olvidar el valor inicial','Si buscas el menor empezando en 0, ningún tiempo positivo lo mejorará. Empieza con el primer elemento o con infinito.'],
['Fallar por uno en los límites','Prueba siempre con el tamaño 1 y el tamaño 2. La mayoría de estos errores salen ahí.'],
['Actualizar variables en mal orden','Si una asignación destruye un valor que necesitas después, guárdalo antes. La traza lo enseña enseguida.']],
test:[
['¿Qué hace x ← x + 1?',['Comprueba si x es igual a x + 1','Calcula x + 1 y lo guarda en x','Es una igualdad imposible y da error'],1,'La flecha es una orden. Primero se evalúa la derecha y luego se guarda.'],
['¿Cuál es la traducción de PARA i DESDE 1 HASTA n, con n incluido?',['`range(1, n)`','`range(n)`','`range(1, n + 1)`'],2,'`range` no incluye el límite superior, así que hay que sumar 1.'],
['¿Qué aporta un invariante que no da una traza?',['Un argumento que vale para todas las entradas','Una medida del tiempo que tarda el algoritmo','La lista de valores de cada variable'],0,'La traza solo comprueba los datos que has elegido.'],
['MIENTRAS n > 0 HACER n ← n − 2, empezando con n = 5. ¿Cuánto vale n al salir?',['0','−1','1'],1,'Pasa por 3, 1 y −1. Con 1 todavía entra.'],
['¿Qué lista conviene probar primero para encontrar errores en un algoritmo de dos menores?',['Una de un millón de elementos','Una que ya está ordenada','Una con empate en cabeza'],2,'El empate obliga a decidir y distingue entre `<` y `<=`. Las listas largas repiten el caso normal.']],
fuentes:[['Wikipedia · Pseudocódigo','https://es.wikipedia.org/wiki/Pseudoc%C3%B3digo'],['CS50 · Notas de la semana 0 (inglés)','https://cs50.harvard.edu/x/2020/notes/0'],['Think Python, 3.ª edición (inglés, libro abierto)','https://allendowney.github.io/ThinkPython']]
})

ampliar('01.10',{
minutos:60,
clave:'Un programa toma decisiones que afectan a personas que no están en la reunión. La ética informática consiste en preguntar quién gana, quién pierde y quién queda fuera, y en comprobarlo con datos antes de publicar.',
objetivos:['Identificar a las personas afectadas por un sistema, también a las que no lo usan.','Comparar los errores de un sistema entre grupos.','Calcular si un contraste de color cumple el nivel AA.','Diferenciar lo que exige la ley de lo que conviene hacer.'],
requiere:['01.05'],
abre:['16.03','19.02','21.03'],
desarrollo:[
{t:'Las decisiones están en los detalles',p:[
'Un formulario obliga a elegir entre dos opciones que no incluyen a todo el mundo. Una app de citas guarda la ubicación exacta durante años porque nadie pensó en borrarla. Un filtro de currículos aprende de las contrataciones del pasado y repite sus preferencias.',
'En ninguno de los tres casos hubo mala intención. Hubo una decisión tomada sin notar que lo era. La ética empieza por hacer visibles esas decisiones.']},
{t:'Cuatro preguntas antes de construir',p:[
{lista:['**¿A quién afecta?** Además de quien usa el sistema, piensa en quien aparece en los datos y en quien sufre un error.','**¿Qué daño es posible?** Económico, físico, de reputación, de exclusión. Pregúntate también qué haría alguien con mala idea.','**¿Qué datos hacen falta de verdad?** Lo que no se guarda no se puede filtrar. Verás cómo decidirlo en [[19.02]].','**¿Quién responde y cómo se reclama?** Tiene que haber una persona que pueda corregir el resultado.']},
'El código de ética de la ACM, la asociación internacional de profesionales de la informática, parte de una idea parecida: contribuir al bienestar de las personas y evitar el daño. No da respuestas automáticas, pero ayuda a plantear la conversación.']},
{t:'Un porcentaje de acierto esconde cosas',p:[
'Un sistema detecta fraudes con un 95 % de acierto. Suena bien. Falta saber qué errores comete y con quién. Bloquear por error la tarjeta de una persona honrada es un **falso positivo**. Dejar pasar un fraude es un **falso negativo**. No cuestan lo mismo ni los paga la misma gente.',
'Si los falsos positivos se concentran en un barrio, el sistema trata peor a ese barrio aunque el acierto global sea excelente. Por eso se miden las tasas **por grupo**.',
'Quitar la columna del barrio no arregla el problema. Otras variables, como el código postal o la tienda habitual, pueden contener la misma información. Además, sin esa columna ya no puedes comprobar la diferencia.']},
{t:'Accesibilidad: que se pueda usar',p:[
'Una web es **accesible** si personas con distintas capacidades pueden percibirla, manejarla y entenderla. Hay quien no ve la pantalla y la escucha, quien no usa ratón y quien no distingue el rojo del verde.',
'También hay limitaciones temporales, como un brazo escayolado, y de situación, como leer el móvil al sol. Los subtítulos nacieron para personas sordas y los usa muchísima gente en el metro.',
'Las pautas WCAG del W3C lo concretan en criterios comprobables con tres niveles: A, AA y AAA. Uno de los más sencillos de medir es el contraste. Para el nivel AA, el texto normal necesita una relación de al menos 4,5 a 1 y el texto grande de 3 a 1.']},
{t:'La ley marca el mínimo',p:[
'En Europa, el Reglamento General de Protección de Datos regula el uso de datos personales. En España, el Real Decreto 1112/2018 exige accesibilidad a las webs del sector público, y desde junio de 2025 la normativa europea la extiende a muchos servicios privados, como la banca o el comercio electrónico.',
'Cumplir la ley no agota la pregunta. Algo puede ser legal y perjudicar a alguien. Y ante una duda legal concreta, consulta a una persona especialista: esta ficha no la sustituye.']}
],
formal:[
{n:'Tasa de falsos positivos',f:'FPR = FP / (FP + VN)',d:'De todas las personas que no cumplían la condición, qué parte fue señalada por error. FP son falsos positivos y VN verdaderos negativos.'},
{n:'Tasa de falsos negativos',f:'FNR = FN / (FN + VP)',d:'De todas las que sí la cumplían, qué parte se escapó.'},
{n:'Relación de contraste',f:'C = (L_{1} + 0,05) / (L_{2} + 0,05)',d:'L_{1} es la luminancia relativa del color más claro y L_{2} la del más oscuro, entre 0 y 1. C va de 1 a 21.'},
{n:'Luminancia relativa',f:'L = 0,2126 · R + 0,7152 · G + 0,0722 · B',d:'R, G y B son los canales ya linealizados. El verde pesa más porque el ojo es más sensible a él.'}],
ejemplo:{t:'El mismo acierto, un trato distinto',p:[
'Un sistema marca pagos sospechosos. Se revisan 1.000 pagos de clientes honrados de cada zona y 100 fraudes reales de cada zona.',
{tabla:{cab:['','Zona norte','Zona sur'],filas:[['Pagos honrados bloqueados (FP)','20','80'],['Pagos honrados aceptados (VN)','980','920'],['Fraudes detectados (VP)','60','90'],['Fraudes no detectados (FN)','40','10']]}},
'Calcula las tasas de cada zona.'],
traza:{cab:['Medida','Zona norte','Zona sur'],filas:[['Falsos positivos','20 / 1.000 = 2 %','80 / 1.000 = 8 %'],['Falsos negativos','40 / 100 = 40 %','10 / 100 = 10 %'],['Acierto global','1.040 / 1.100 = 94,5 %','1.010 / 1.100 = 91,8 %']]},
fin:['El acierto parece similar. Sin embargo, una persona honrada del sur tiene cuatro veces más probabilidad de quedarse con la tarjeta bloqueada.','¿Qué se hace? No hay una fórmula. Se puede ajustar el umbral, exigir una revisión humana antes de bloquear o buscar mejores datos del sur. Lo que no vale es publicar solo el acierto global.']},
codigo:[{t:'Mide el contraste de dos colores',p:['El cálculo sigue la definición de las WCAG. Primero convierte cada canal a luz real y después pesa los tres. Predice qué gris será el primero en no pasar.'],
src:String.raw`def lineal(canal):
    c = canal / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def luminancia(color):
    r, g, b = [lineal(c) for c in color]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def contraste(a, b):
    la, lb = luminancia(a), luminancia(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)

blanco = (255, 255, 255)
pruebas = [
    ("negro", (0, 0, 0)), ("gris 110", (110, 110, 110)),
    ("gris 118", (118, 118, 118)), ("gris 119", (119, 119, 119)),
    ("gris 170", (170, 170, 170)), ("rojo puro", (255, 0, 0)),
    ("amarillo", (255, 255, 0)),
]
for nombre, color in pruebas:
    c = contraste(color, blanco)
    normal = "sí" if c >= 4.5 else "no"
    grande = "sí" if c >= 3 else "no"
    print(f"{nombre:<10} {c:>6.2f}  texto normal: {normal}  texto grande: {grande}")`,
observa:['El gris 118 pasa y el 119 no, aunque a simple vista sean iguales. Un umbral siempre deja casos muy parecidos a los dos lados. Es mejor ir con margen.','El amarillo sobre blanco casi no se distingue. Sobre negro funciona muy bien: cambia el fondo y compruébalo.']}],
ejercicios:[
{p:'De 400 solicitudes que merecían la ayuda, un sistema rechazó por error 60. ¿Cuál es la tasa de falsos negativos, en porcentaje?',r:15,u:'%',pista:'Divide los errores entre todas las que la merecían.',sol:'60 / 400 = 0,15, un 15 %. Aquí un falso negativo es una persona que se queda sin una ayuda que le correspondía.',py:'print(100*60/400)'},
{p:'El color claro tiene luminancia 0,85 y el oscuro 0,10. ¿Cuál es la relación de contraste?',r:6,tol:0.01,u:'a 1',pista:'Suma 0,05 a cada uno antes de dividir.',sol:'0,90 / 0,15 = 6. Pasa el nivel AA para texto normal, que pide 4,5, y se queda corto para AAA, que pide 7.',py:'print(0.9/0.15)'},
{p:'Un formulario tiene 50.000 usos al mes y el 4 % de las personas navega solo con teclado. Un botón no se puede pulsar con teclado. ¿A cuántos usos al mes afecta?',r:2000,u:'usos',pista:'Calcula el 4 % de 50.000.',sol:'50.000 × 0,04 = 2.000 usos cada mes. Un porcentaje que parece pequeño es mucha gente. El 4 % es un dato inventado para el ejercicio.',py:'print(50000*4//100)'}],
reto:{t:'Compara los errores entre grupos',p:['Escribe `falsos_positivos(registros)`. Cada registro es `(grupo, real, predicho)`, con `real` y `predicho` verdaderos o falsos. Devuelve un diccionario con la tasa de falsos positivos de cada grupo, en porcentaje. Si un grupo no tiene casos con `real` falso, su valor debe ser `None`.'],
plantilla:String.raw`def falsos_positivos(registros):
    tasas = {}
    # Para cada grupo: señalados por error entre todos los que no lo eran
    return tasas`,
solucion:String.raw`def falsos_positivos(registros):
    negativos, errores = {}, {}
    for grupo, real, predicho in registros:
        negativos.setdefault(grupo, 0)
        errores.setdefault(grupo, 0)
        if not real:
            negativos[grupo] += 1
            if predicho:
                errores[grupo] += 1
    tasas = {}
    for g in negativos:
        tasas[g] = 100 * errores[g] / negativos[g] if negativos[g] else None
    return tasas`,
casos:[['falsos_positivos([("A", False, True), ("A", False, False), ("B", False, False)])','{"A": 50, "B": 0}'],['falsos_positivos([("A", True, True), ("A", True, False)])','{"A": None}'],['falsos_positivos([])','{}'],['falsos_positivos([("N", False, True), ("N", False, False), ("N", False, False), ("N", False, False), ("S", False, True)])','{"N": 25, "S": 100}']],
comentario:'Devolver `None` en lugar de 0 es una decisión ética pequeña. Un cero diría «aquí no hay errores» cuando la verdad es «aquí no tenemos datos».'},
practica:['Incluye la revisión en el proceso, no al final. Una lista corta al diseñar cada función nueva funciona mejor que una auditoría cuando ya está todo hecho.','Prueba tu web sin ratón. Pulsa tabulador y comprueba que llegas a todo, que se ve dónde estás y que puedes salir de cada ventana. Diez minutos bastan para encontrar fallos serios. Las herramientas automáticas detectan solo una parte.','Si te piden algo que consideras dañino, explica el riesgo con hechos, propón otra solución y deja constancia por escrito. Es más fácil convencer con «el 8 % de clientes honrados quedaría bloqueado» que con «no me parece ético».'],
errores:[
['Creer que la tecnología es neutral','Elegir los datos, el umbral y a quién se consulta ya favorece a unos usos frente a otros. Se puede hacer mejor o peor, pero no se puede evitar decidir.'],
['Fiarse del acierto global','Con grupos de tamaño distinto, el grupo grande domina la media y tapa lo que ocurre en el pequeño.'],
['Dejar la accesibilidad para el final','Corregir colores y botones con todo construido cuesta mucho más que elegirlos bien al principio.'],
['Pensar que el consentimiento lo arregla todo','Una casilla al final de veinte páginas de condiciones no significa que la persona haya entendido lo que acepta.']],
test:[
['Un detector médico no avisa a una persona enferma. ¿Qué tipo de error es?',['Falso positivo','Falso negativo','Verdadero negativo'],1,'La condición existía y el sistema dijo que no.'],
['¿Qué contraste mínimo pide el nivel AA para texto normal?',['3 a 1','7 a 1','4,5 a 1'],2,'3 a 1 es para texto grande y 7 a 1 es el nivel AAA.'],
['¿Basta con quitar la columna de género para que un modelo no discrimine por género?',['No, otras variables pueden contener esa información','Sí, porque el modelo ya no puede saber el género de nadie','Sí, siempre que el porcentaje de aciertos sea alto'],0,'Además, sin ese dato no se puede medir si hay diferencias.'],
['¿Quién forma parte de las personas afectadas por un sistema de reconocimiento facial en una estación?',['Solo quien lo compra','Solo quien lo maneja','También quien pasa por allí'],2,'Quien no usa el sistema puede ser quien más sufra sus errores.'],
['¿Qué relación hay entre legal y ético?',['Son lo mismo, porque la ley recoge todo lo que está mal','La ley marca un mínimo y puede quedar algo por valorar','La ética solo se aplica donde aún no hay ley'],1,'Una práctica puede cumplir la norma y aun así causar un daño evitable.']],
fuentes:[['ACM · Código de ética, en español','https://www.acm.org/about-acm/code-of-ethics-in-spanish'],['W3C · Contraste mínimo, explicación del criterio (inglés)','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum'],['W3C · Consejos de diseño accesible (inglés)','https://www.w3.org/WAI/tips/designing/'],['Wikipedia · Accesibilidad web','https://es.wikipedia.org/wiki/Accesibilidad_web']]
})
