dato('ariane-5',{
area:'numeros',anio:1996,fecha:'4 de junio de 1996',
titulo:'Ariane 5 y el número que no cabía',
pregunta:'¿Puede fallar en un cohete nuevo un programa que nunca había fallado en el anterior?',
resumen:'El primer Ariane 5 se desvió y se rompió menos de 40 segundos después de despegar. Sus motores y su estructura funcionaban. El fallo estaba en una conversión de números heredada del Ariane 4, dentro de una función que en ese momento ya no servía para nada.',
datos:[['Vuelo','501, el primero de Ariane 5'],['Fallo del sistema de guiado','36,7 s tras H0'],['Conversión','64 bits a 16 bits con signo'],['Víctimas','Ninguna, no iba tripulado']],
situacion:[
'Trabajas en el sistema de referencia inercial, el aparato que le dice al cohete dónde está y hacia dónde apunta. Vais a reutilizar el del Ariane 4, que ha volado muchas veces sin problemas. Su procesador tiene un objetivo de carga máxima del 80 %, así que cada comprobación cuenta.',
'El código convierte siete variables de una forma que podría desbordarse. Cuatro llevan protección. Las otras tres no, porque el equipo razonó que tenían un límite físico o un margen amplio. Una de esas tres es BH, relacionada con la velocidad horizontal. La trayectoria del Ariane 5 es distinta, pero no figura en la especificación del aparato.',
'Alguien propone una prueba completa con la trayectoria nueva. Otro compañero responde que el equipo ya está cualificado y que repetirlo cuesta tiempo.'],
decide:'¿Aceptarías el componente sin esa prueba? Escribe qué dato pedirías antes de firmar.',
cronologia:{cab:['Momento','Qué ocurre'],filas:[
['H0','Encendido del motor principal. El vuelo es normal durante unos 36 segundos.'],
['H0 + 36,7 s','El sistema inercial de reserva se detiene por una excepción. El activo se detiene unos 0,05 s después por el mismo motivo.'],
['Justo después','El aparato activo envía datos de diagnóstico. El ordenador de a bordo los lee como si fueran datos de vuelo.'],
['En ese instante','El ordenador ordena girar las toberas casi al máximo para corregir una desviación que no existe.'],
['H0 + 39 s, aprox.','El ángulo de ataque supera los 20 grados, el cohete se rompe por las cargas del aire y se activa la autodestrucción.'],
['19 de julio de 1996','La comisión que preside Jacques-Louis Lions publica su informe.']]},
despues:['Fíjate en el orden. El aparato de reserva falló primero y el principal cayó con la misma causa. Tener dos equipos no ayudó, porque los dos ejecutaban el mismo programa con los mismos datos.'],
causa:[
{t:'Una conversión sin red',p:[
'Un entero de 16 bits con signo va de −32.768 a 32.767. El programa guardaba BH como número de coma flotante de 64 bits y lo pasaba a uno de esos enteros. En el Ariane 4 el valor siempre cabía. En el Ariane 5 la velocidad horizontal crecía unas cinco veces más deprisa y el valor se salió del rango. Repasa [[06.02]] si no tienes claro por qué hay un tope.',
'La conversión fallida lanzó una excepción. La especificación decía que, ante cualquier excepción, el procesador debía apagarse. Esa regla tiene sentido si esperas averías del aparato, que afectan a una sola unidad. Con un error de programa, apaga las dos a la vez.']},
{t:'Un código que ya no hacía falta',p:[
'La función que falló sirve para alinear el aparato antes de despegar. En el Ariane 4 seguía activa unos 40 segundos de vuelo para poder reanudar pronto una cuenta atrás interrumpida. El Ariane 5 no necesitaba eso. Se dejó por mantener el mismo programa en los dos cohetes.']},
{t:'Las pruebas que se quitaron',p:[
'En las simulaciones del sistema completo, los aparatos reales se cambiaron por modelos que imitaban su salida. Ninguna prueba del aparato usó la trayectoria del Ariane 5. La comisión explica que una prueba así habría podido mostrar el fallo.']}],
codigo:{t:'Dos cohetes, el mismo programa',p:['Los valores de BH son inventados y siguen una recta. Lo que se mantiene del caso real es que uno crece cinco veces más deprisa. Cambia `POR_SEGUNDO` y mira cuándo aparece el error.'],
src:String.raw`MAXIMO = 2 ** 15 - 1

def a_entero_16(x):
    n = int(x)
    if n > MAXIMO or n < -MAXIMO - 1:
        raise OverflowError("no cabe")
    return n

def saturado(x):
    return max(-MAXIMO - 1, min(MAXIMO, int(x)))

POR_SEGUNDO = {"Ariane 4": 180, "Ariane 5": 900}

for cohete, ritmo in POR_SEGUNDO.items():
    fallo = None
    for decima in range(0, 401):
        t = decima / 10
        try:
            a_entero_16(ritmo * t)
        except OverflowError:
            fallo = t
            break
    if fallo is None:
        print(cohete, "llega a 40 s con BH =", ritmo * 40)
    else:
        print(cohete, "se detiene en t =", fallo, "s")
        print("  Con un valor saturado seguiría dando", saturado(ritmo * fallo))
`,
observa:['El programa del Ariane 4 no tiene nada raro mientras lo pruebes con datos del Ariane 4. Un valor saturado es inexacto, pero permite seguir enviando información. La comisión recomendó que los sensores no dejen de mandar su mejor estimación.']},
ejercicios:[
{p:'¿Cuál es el mayor entero que cabe en 16 bits con signo?',r:32767,pista:'Un bit se dedica al signo. Quedan 15 y uno de los valores es el cero.',sol:['2^{15} − 1 = 32.768 − 1 = 32.767.'],py:'print(2**15-1)'},
{p:'Con los datos inventados del programa, BH crece 900 unidades por segundo. ¿En qué segundo supera 32.767? Da un decimal.',r:36.4,tol:0.05,u:'s',pista:'Divide el máximo entre el ritmo.',sol:['32.767 / 900 = 36,41 s. El parecido con el fallo real está buscado al elegir los números.'],py:'print(round(32767/900,2))'},
{p:'Si cada aparato fallara por una avería física independiente con probabilidad 0,001 por vuelo, ¿con qué probabilidad fallarían los dos? Exprésala en vuelos por fallo doble.',r:1000000,u:'vuelos',pista:'Con sucesos independientes se multiplican las probabilidades.',sol:['0,001 · 0,001 = 0,000001, un vuelo de cada millón. Con un error de programa común esa cuenta no vale, porque los fallos dejan de ser independientes. Lo tienes en [[04.02]].'],py:'print(round(1/(0.001*0.001)))'}],
informe:[
'La comisión tuvo los datos de telemetría y recuperó los dos aparatos. Además reprodujo la secuencia en simulación, así que la cadena de causas está bien demostrada. Las 14 recomendaciones empiezan por apagar la función de alineación en cuanto el cohete despega.',
'También conviene leer lo que no dice. Es habitual resumir el caso como «un error de un programador». El informe describe que la decisión de no proteger esas variables se tomó de forma conjunta entre empresas y que varias revisiones no la detectaron. Del coste no da ninguna cifra.'],
cambios:[
['Probar con los datos del uso nuevo','Reutilizar un componente obliga a revisar sus supuestos. La comisión pidió incluir la trayectoria en la especificación y en las pruebas.'],
['Escribir los límites junto al código','La razón para no proteger BH no aparecía en el código fuente. Quien lo revisara no podía ver que dependía del Ariane 4.'],
['Quitar en vuelo lo que no hace falta','Cada función activa puede fallar, también la que ya ha terminado su trabajo.'],
['Pensar qué significa apagar','Ante un error, conviene decidir si es mejor parar, degradar el servicio o seguir con el último valor bueno.']],
respuesta:[
'Una buena respuesta pide el rango máximo de cada variable sin proteger **en la trayectoria del Ariane 5**. Es una tabla de siete filas y se puede obtener sin volar.',
'También separa dos preguntas: si el componente funciona y si funciona aquí. El historial del Ariane 4 responde a la primera. Si el tiempo solo da para una prueba, elige la que usa el aparato real con la trayectoria nueva.',
'Defender que se protegieran las siete variables es razonable, aunque el límite de carga era real. En ese caso la salida honrada es documentar el supuesto y comprobarlo.'],
test:[
['¿Por qué no sirvió de nada el aparato de reserva?',['Ejecutaba el mismo programa y recibió los mismos datos','Estaba apagado durante el despegue','Se averió por las vibraciones del motor'],0,'Los dos fallaron por la misma causa con unos 0,05 s de diferencia. La redundancia protege de averías independientes.'],
['¿Qué recibió el ordenador de a bordo cuando se detuvo el guiado?',['Datos de diagnóstico que interpretó como datos de vuelo','Un cero en todas las variables','La última posición correcta'],0,'Por eso ordenó corregir una desviación que no existía.'],
['¿Qué prueba habría tenido más opciones de descubrir el fallo?',['Una prueba del aparato con la trayectoria del Ariane 5','Repetir las pruebas de temperatura y vibración','Más vuelos del Ariane 4'],0,'El error solo aparece con valores que el Ariane 4 nunca alcanzaba.'],
['¿Qué regla general sacas sobre reutilizar código?',['Hay que comprobar sus supuestos en el sistema nuevo','Es mejor escribirlo todo desde cero','Si ha funcionado mucho tiempo no hace falta probarlo'],0,'El historial da confianza dentro de las condiciones en que se obtuvo.']],
fichas:['06.02','09.10','17.07','17.08'],
fuentes:[['Informe de la comisión de investigación, 19 de julio de 1996 (en inglés)','https://www-users.cse.umn.edu/%7Earnold/disasters/ariane5rep.html'],['Nota de prensa de la ESA sobre el informe','https://www.esa.int/Newsroom/Press_Releases/Ariane_501_-_Presentation_of_Inquiry_Board_report']]
})

dato('mars-climate-orbiter',{
area:'numeros',anio:1999,fecha:'23 de septiembre de 1999',
titulo:'Mars Climate Orbiter y las unidades que nadie comprobó',
pregunta:'¿Cómo llega un error de unidades hasta Marte sin que nadie lo detenga en nueve meses?',
resumen:'La sonda de la NASA viajó nueve meses y se perdió al llegar a Marte. Un programa de tierra entregaba el impulso de los propulsores en libras fuerza por segundo y otro lo leía como newtons por segundo.',
datos:[['Lanzamiento','11 de diciembre de 1998'],['Factor de error','4,45'],['Altura prevista','226 km'],['Altura estimada tras el fallo','57 km']],
situacion:[
'Formas parte del equipo de navegación. La sonda enciende a menudo unos propulsores pequeños para descargar sus ruedas de reacción. Cada encendido la empuja un poco y hay que tenerlo en cuenta. Un programa llamado `SM_FORCES`, hecho por otra empresa, calcula ese empuje en tierra y te deja un archivo.',
'Ocurre entre 10 y 14 veces más a menudo de lo previsto. Tus cálculos de la trayectoria no terminan de cuadrar y has comentado la discrepancia por correo. Faltan días para llegar. El plan apunta a 226 km de altura, las nuevas estimaciones bajan a entre 150 y 170 km y la sonda no resiste por debajo de unos 80 km.',
'Queda una maniobra de corrección opcional. Prepararla deprisa también tiene riesgos.'],
decide:'¿Qué harías con esa discrepancia en los días que quedan? ¿A quién se la contarías y de qué forma?',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['11 de diciembre de 1998','Lanzamiento desde Cabo Cañaveral.'],
['Primeros cuatro meses','Problemas con los archivos impiden usar los datos de `SM_FORCES`. El equipo se entera de los encendidos por correo.'],
['Viaje','Las diferencias entre modelos se comentan de manera informal, sin abrir una incidencia.'],
['Última semana','Las estimaciones de altura bajan a 150-170 km. No se hace la maniobra opcional.'],
['Una hora antes','La estimación baja a 110 km.'],
['23 de septiembre, 09:04:52 UTC','Se pierde la señal 49 segundos antes de lo previsto. No vuelve.'],
['10 de noviembre de 1999','La junta de investigación publica su primer informe.']]},
despues:['Con los datos corregidos, la altura real de paso se calculó en 57 km. La junta concluye que la nave se destruyó en la atmósfera o siguió de largo hacia el espacio.'],
causa:[
{t:'El mismo número con dos significados',p:[
'La especificación del archivo pedía el impulso en newtons por segundo (N·s). El programa lo escribía en libras fuerza por segundo (lbf·s). Una libra fuerza equivale a unos 4,45 newtons, así que la navegación creía que cada encendido empujaba 4,45 veces menos de lo que empujaba.',
'El archivo no llevaba la unidad escrita junto al número. Un 10 es un valor correcto en las dos unidades, por eso ningún programa protestó.']},
{t:'El error pequeño que se acumula',p:[
'Cada encendido cambiaba muy poco la velocidad. Se repitieron durante meses porque el panel solar estaba a un solo lado y la presión de la luz del Sol giraba la sonda. Un sesgo que siempre apunta en la misma dirección no se compensa solo.']},
{t:'La señal que se perdió',p:[
'La junta enumera ocho causas que contribuyeron: poca comunicación entre equipos, personal escaso y sin formación suficiente en esa nave, y falta de verificación del programa de tierra, entre otras. Las dudas viajaron por correo en vez de entrar en el sistema formal de incidencias, y por eso nadie tuvo la obligación de cerrarlas.']}],
codigo:{t:'Un tipo que sabe su unidad',p:['Los impulsos y la masa son un ejemplo reducido. La primera parte repite el error y la segunda lo hace imposible.'],
src:String.raw`NEWTON_POR_LIBRA = 4.448
MASA = 600            # kg, valor de ejemplo
encendidos = [2.0] * 300   # cada uno, en libras fuerza por segundo

real = sum(x * NEWTON_POR_LIBRA for x in encendidos) / MASA
creido = sum(encendidos) / MASA    # se leen como si fueran N·s
print("Cambio de velocidad real   ", round(real, 3), "m/s")
print("Cambio de velocidad creído ", round(creido, 3), "m/s")
print("Diferencia sin explicar    ", round(real - creido, 3), "m/s")

class Impulso:
    FACTORES = {"N·s": 1.0, "lbf·s": NEWTON_POR_LIBRA}
    def __init__(self, valor, unidad):
        if unidad not in self.FACTORES:
            raise ValueError("unidad desconocida: " + str(unidad))
        self.newtons = valor * self.FACTORES[unidad]
    def __add__(self, otro):
        return Impulso(self.newtons + otro.newtons, "N·s")

total = Impulso(0, "N·s")
for x in encendidos:
    total = total + Impulso(x, "lbf·s")
print("Con unidades               ", round(total.newtons / MASA, 3), "m/s")

try:
    Impulso(10, None)
except ValueError:
    print("Un impulso sin unidad no se acepta")
`,
observa:['La clase obliga a decir la unidad al crear el dato y suma siempre en la misma. En un archivo, el equivalente es una columna o una cabecera con la unidad que el lector comprueba. Los sistemas de tipos de [[14.06]] pueden detectar esta clase de error antes de ejecutar.']},
ejercicios:[
{p:'Un archivo dice 20 y está en lbf·s. ¿Cuántos N·s son, con el factor 4,45?',r:89,u:'N·s',pista:'Multiplica.',sol:['20 · 4,45 = 89 N·s. Si lo lees como 20 N·s, te falta el 77,5 % del impulso.'],py:'print(20*4.45)'},
{p:'¿Cuántos kilómetros de diferencia hay entre la altura planeada y la calculada tras el fallo?',r:169,u:'km',pista:'226 km y 57 km.',sol:['226 − 57 = 169 km.'],py:'print(226-57)'},
{p:'La sonda necesitaba al menos 80 km. ¿Cuánto se quedó por debajo según el cálculo final?',r:23,u:'km',pista:'Compara 80 con 57.',sol:['80 − 57 = 23 km. La última estimación, 110 km, todavía parecía segura.'],py:'print(80-57)'}],
informe:[
'La junta fija como causa raíz no haber usado unidades métricas en un archivo del programa de tierra. Lo separa de las causas que contribuyeron, y esa separación es útil: si solo corriges la unidad, la siguiente discrepancia volverá a perderse en el correo.',
'La altura de 57 km es una reconstrucción posterior, porque no hay telemetría del final. El destino exacto de la nave tampoco se observó.'],
cambios:[
['Comprobar la interfaz de extremo a extremo','La recomendación para la siguiente nave, Mars Polar Lander, fue revisar las unidades en todo el diseño y auditar los archivos que se intercambiaban los equipos.'],
['Poner la unidad en el dato','En el nombre (`impulso_ns`), en el tipo o en la cabecera del archivo.'],
['Dar dueño a cada discrepancia','Una duda en el sistema de incidencias tiene fecha, responsable y cierre.'],
['Comparar con una estimación independiente','Una comprobación de orden de magnitud habría enseñado un factor de 4 o 5.']],
respuesta:[
'Lo primero es abrir una incidencia formal con los números: qué predice cada modelo, cuánto difieren y qué altura mínima se tolera. Un correo que dice «hay algo raro» no obliga a nadie a parar.',
'Después buscarías la causa por el camino más corto. Pide a la otra empresa un caso con entrada y salida conocidas y rehaz un encendido a mano. Un cociente cercano a 4,45 apunta directamente a las unidades.',
'Sobre la maniobra hay margen para discrepar. Con la altura bajando en cada estimación y sin explicación, subir la trayectoria era la opción prudente, siempre que estuviera ensayada.'],
test:[
['¿Por qué ningún programa detectó el error?',['El número era válido en las dos unidades y no llevaba etiqueta','El archivo estaba vacío','El valor superaba el máximo permitido'],0,'Un valor plausible sin unidad pasa cualquier comprobación de formato.'],
['¿Por qué un error pequeño terminó siendo grave?',['Se repitió muchas veces en la misma dirección','La sonda perdió combustible','El factor aumentaba con la distancia'],0,'Un sesgo sistemático se acumula. Un error aleatorio tendería a compensarse en parte.'],
['¿Qué falló en la comunicación?',['Las dudas no entraron en el sistema formal de incidencias','Los equipos no tenían correo electrónico','Nadie notó ninguna diferencia'],0,'Había personas que veían la discrepancia. Faltó un cauce que obligara a resolverla.'],
['¿Cuál de estas medidas impide que el error se repita en el código?',['Un tipo de dato que exige y convierte la unidad','Guardar más decimales','Ejecutar el programa dos veces'],0,'La precisión no arregla un significado equivocado.']],
fichas:['14.06','17.08','30.01','23.09'],
fuentes:[['Informe de la junta de investigación, fase I (NASA, en inglés)','https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf'],['Resumen de seguridad de la NASA sobre el accidente','https://sma.nasa.gov/docs/default-source/safety-messages/safetymessage-2009-08-01-themarsclimateorbitermishap.pdf']]
})

dato('efecto-2000',{
area:'numeros',anio:2000,fecha:'1 de enero de 2000',
titulo:'El efecto 2000 y el éxito que pareció una exageración',
pregunta:'Si gastas una fortuna en prevenir un fallo y no pasa casi nada, ¿acertaste o tiraste el dinero?',
resumen:'Millones de programas guardaban el año con dos cifras. Al pasar de 99 a 00, los cálculos de edades, intereses o caducidades podían dar resultados absurdos. Se revisaron sistemas en todo el mundo y el 1 de enero hubo cientos de fallos, casi todos menores.',
datos:[['Origen','Años guardados con dos cifras'],['Gasto en Estados Unidos','Unos 100.000 millones de dólares, según el Senado'],['Fallos registrados','Cientos, en EE. UU. y otros 74 países'],['Próxima cita parecida','19 de enero de 2038']],
situacion:[
'Es 1997 y eres responsable de los sistemas de una aseguradora. Hay 4.000 programas, muchos escritos hace veinte años. Usan dos cifras para el año porque la memoria era carísima. Tu equipo puede revisar 1.500 antes del cambio de milenio.',
'Tienes dos formas de arreglar cada programa. Puedes ampliar el año a cuatro cifras, que obliga a cambiar también todos los archivos. O puedes usar una ventana: si las dos cifras son menores de 30, el año es 20xx, y si no, 19xx. Es más rápido, pero deja un problema para el futuro.',
'La dirección pregunta por qué debe pagar por algo que todavía funciona.'],
decide:'¿Qué programas revisarías primero y qué técnica usarías? ¿Cómo justificarías el gasto?',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['Años 50 y 60','Se abrevia el año para ahorrar memoria, que era muy cara.'],
['Años 90','Empresas y gobiernos inventarían sus sistemas y corrigen los más importantes.'],
['1 de enero de 2000','Poco después de medianoche falla un sistema de inteligencia por satélite del Departamento de Defensa de EE. UU.'],
['Días siguientes','Siete centrales nucleares estadounidenses anotan incidencias sin relación con la seguridad pública. Se rechazan miles de solicitudes de Medicaid con fechas de 1900 o 2099.'],
['29 de febrero de 2000','El comité del Senado publica su informe final y da el problema por terminado.']]},
despues:['Entre las consecuencias menos conocidas está la de un laboratorio hospitalario de Sheffield, en Inglaterra. Según recoge Wikipedia a partir de The Guardian, un fallo que calculaba mal la edad de las embarazadas dio resultados equivocados a 154 mujeres en una prueba de cribado, y no se corrigió hasta mayo.'],
causa:[
{t:'Restar con dos cifras',p:[
'Una póliza de 1998 que vence en 2005 dura 7 años. Con dos cifras, 05 − 98 da −93. Según el lenguaje, el programa se detiene, imprime un negativo o lo guarda sin signo y parece que han pasado 93 años.',
'El caso peligroso es el último. Un programa que se para se nota. Uno que calcula mal sigue adelante, y el error aparece meses después en otra parte.']},
{t:'Escribir el siglo a mano',p:[
'Otros programas guardaban los años transcurridos desde 1900, algo correcto, y ponían un «19» delante al mostrarlo. En 2000 el contador valía 100 y en la pantalla salía 19100.']},
{t:'Una abreviatura razonable que duró demasiado',p:[
'Quienes ahorraron esas dos cifras tenían motivos. Lo que faltó fue anotar hasta cuándo servía la decisión. Los programas vivieron mucho más de lo que esperaban sus autores.']}],
codigo:{t:'Tres maneras de guardar un año',p:['Compara la resta con dos cifras, la ventana y el año completo. Prueba a cambiar `CORTE` o añade un nacimiento de 1925.'],
src:String.raw`CORTE = 30

def ventana(aa):
    return 2000 + aa if aa < CORTE else 1900 + aa

polizas = [(1998, 2005), (1985, 1999), (1999, 2000), (1928, 2000)]

print("inicio  fin   dos cifras  ventana  real")
for inicio, fin in polizas:
    a, b = inicio % 100, fin % 100
    print(inicio, fin, str(b - a).rjust(8),
          str(ventana(b) - ventana(a)).rjust(10), str(fin - inicio).rjust(6))

desde_1900 = 2000 - 1900
print("Fecha en pantalla: 1/1/" + "19" + str(desde_1900))
print("Fecha correcta:    1/1/" + str(1900 + desde_1900))
`,
observa:['La ventana acierta en las tres primeras filas y se equivoca con 1928, porque toma el 28 por 2028. Es un parche con fecha de caducidad. Si lo usas, escribe esa fecha en algún sitio que alguien vaya a leer.']},
ejercicios:[
{p:'Calcula 2005 − 1998 usando solo las dos últimas cifras de cada año.',r:-93,pista:'05 − 98.',sol:['5 − 98 = −93. El resultado correcto es 7.'],py:'print(5-98)'},
{p:'El Senado estimó 100.000 millones de dólares de gasto en EE. UU. y atribuyó el 8,4 % al gobierno. ¿Cuántos millones son?',r:8400,u:'millones',pista:'Multiplica por 0,084.',sol:['100.000 · 0,084 = 8.400 millones. El resto lo pusieron las empresas.'],py:'print(round(100000*0.084))'},
{p:'Muchos sistemas cuentan segundos desde el 1 de enero de 1970 en un entero de 32 bits con signo. ¿Cuántos años caben? Usa 365,25 días por año y da un decimal.',r:68,tol:0.1,u:'años',pista:'El máximo es 2^{31} − 1 segundos.',sol:['2.147.483.647 / (365,25 · 86.400) = 68,05 años. 1970 + 68 lleva a enero de 2038, cuando se repetirá el problema en los sistemas que no hayan pasado a 64 bits.'],py:'print(round((2**31-1)/(365.25*86400),2))'}],
informe:[
'El comité del Senado concluyó que el gasto valió la pena y destacó un beneficio añadido: se modernizaron sistemas e inventarios que nadie tenía al día.',
'Ese juicio es difícil de demostrar. No existe un mundo de comparación donde nadie hubiera arreglado nada. Las cifras de gasto también varían: Gartner estimaba entre 150.000 y 225.000 millones para Estados Unidos, porque parte del dinero fue a renovar equipos que se habrían cambiado igualmente. Trata esos números como órdenes de magnitud.'],
cambios:[
['Inventarios','Muchas organizaciones supieron por primera vez qué programas tenían y quién dependía de ellos.'],
['Fechas con cuatro cifras','El formato ISO 8601, 2000-01-01, evita además confundir el día con el mes.'],
['Pruebas con el reloj adelantado','Simular una fecha futura se convirtió en una prueba normal. Sirve también para certificados, licencias y años bisiestos.'],
['La siguiente fecha','El límite de 2038 se conoce desde hace décadas. Los dispositivos integrados que nadie actualiza son los más expuestos.']],
respuesta:[
'Ordena por daño y no por antigüedad. Primero lo que calcula dinero, afecta a personas o alimenta a otros sistemas. Después lo que se puede hacer a mano unos días. Lo que ya no usa nadie se apaga, y cada programa retirado es uno menos que revisar.',
'La ventana es aceptable en programas que vas a sustituir pronto y con fechas en un intervalo corto. En pólizas de vida, con nacimientos de hace 90 años, conviene el año completo.',
'Para justificar el gasto, compara el coste con la pérdida esperada: probabilidad de fallo por lo que cuesta un día parado. Y avisa de antemano de que, si sale bien, no se verá nada.'],
test:[
['¿Qué fallo suele ser más dañino?',['Un cálculo erróneo que el programa acepta','Una parada con un mensaje de error','Una pantalla que muestra 19100'],0,'Lo que se detiene se detecta. Un dato erróneo se propaga a otros sistemas.'],
['¿Qué inconveniente tiene la técnica de la ventana?',['Solo funciona dentro de un intervalo de 100 años','Obliga a cambiar todos los archivos','Impide ordenar fechas del mismo siglo'],0,'Dos cifras distinguen cien años. Fuera de ese intervalo vuelve la ambigüedad.'],
['¿Por qué cuesta saber si el gasto fue excesivo?',['No se puede observar qué habría pasado sin las correcciones','No quedó registro de ningún fallo','Todas las estimaciones de coste coinciden'],0,'Falta el contrafactual. Que haya pocos fallos es compatible con una buena prevención y también con un riesgo exagerado.'],
['¿Qué ocurre en enero de 2038?',['Se agota el contador de segundos de 32 bits con signo','Los años vuelven a acabar en 00','Dejan de funcionar los sistemas de 64 bits'],0,'Con 64 bits el límite queda a miles de millones de años.']],
fichas:['09.02','06.02','17.09','01.01'],
fuentes:[['Computerworld, sobre el informe final del Senado de EE. UU. (en inglés)','https://www.computerworld.com/article/2593290/senate--y2k-fixes-worth-the-billions-spent.html'],['Comité especial del Senado, documento sobre el problema del año 2000','https://www.govinfo.gov/content/pkg/GPO-CPRT-106sprt10/pdf/GPO-CPRT-106sprt10-6.pdf'],['Wikipedia, lista de fallos documentados con sus referencias','https://en.wikipedia.org/wiki/Year_2000_problem']]
})
