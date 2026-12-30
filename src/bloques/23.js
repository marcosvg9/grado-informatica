// Bloque 23 · Robótica e internet de las cosas
ampliar('23.01',{
minutos:60,
clave:'Un microcontrolador es un ordenador entero en un chip, con muy poca memoria y patillas que tocan el mundo real. Ejecuta un solo programa desde que recibe corriente. Programarlo bien consiste en no quedarse nunca esperando.',
objetivos:['Distinguir un microcontrolador de un ordenador de placa única.','Usar entradas y salidas digitales, analógicas y PWM.','Escribir un programa que atienda varias cosas sin pausas.','Calcular una resistencia y convertir una lectura en voltios.'],
requiere:['05.01','05.05','06.01','09.05'],
abre:['23.02','23.03','23.04','23.06'],
desarrollo:[
{t:'Un ordenador del tamaño de una uña',p:[
'El mando del garaje, el termostato y la lavadora llevan dentro un **microcontrolador**. En el mismo chip están el procesador, la memoria del programa, la memoria de trabajo y los circuitos para leer botones y encender luces.',
'Una placa **Arduino** le añade lo necesario para empezar: conexión USB, alimentación y unos conectores cómodos. Mira las cifras de dos generaciones de la misma placa:',
{tabla:{cab:['','UNO R3','UNO R4 Minima','Un portátil'],filas:[['Reloj','16 MHz','48 MHz','Más de 3.000 MHz'],['Memoria de trabajo','2 KB','32 KB','16.000.000 KB'],['Memoria de programa','32 KB','256 KB','Disco de cientos de GB'],['Arranque','Casi inmediato','Casi inmediato','Decenas de segundos']]}},
'A cambio cuesta poco, gasta poco y responde siempre en el mismo tiempo, porque no hay sistema operativo que se meta por medio.']},
{t:'Patillas que leen y escriben',p:[
{lista:['**Salida digital:** la pone a 0 V o al voltaje de la placa. Enciende un LED.','**Entrada digital:** lee si hay tensión o no. Lee un botón.','**Entrada analógica:** un convertidor (ADC) mide la tensión y da un número. Con 10 bits, entre 0 y 1.023.','**PWM:** enciende y apaga muy deprisa. Si está encendida el 30 % del tiempo, el LED se ve al 30 %.']},
'Una patilla da muy poca corriente, unos pocos miliamperios. Un LED necesita una resistencia en serie que la limite. Un motor necesita un transistor o una placa de control, como verás en [[23.04]].',
'Una entrada sin conectar no vale 0: flota y lee ruido. Por eso los botones llevan una resistencia que fija el valor en reposo. Casi todas las placas la traen dentro y se activa con `INPUT_PULLUP`. Con ella, el botón suelto lee 1 y pulsado lee 0.']},
{t:'El programa que nunca acaba',p:[
'Hay dos funciones. `setup` se ejecuta una vez y `loop` se repite siempre:',
{codigo:'const int LED = 13, BOTON = 2;\nunsigned long ultimo = 0;\nbool encendido = false;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  pinMode(BOTON, INPUT_PULLUP);\n}\n\nvoid loop() {\n  if (millis() - ultimo >= 500) {     // cada medio segundo\n    ultimo += 500;\n    encendido = !encendido;\n    digitalWrite(LED, encendido);\n  }\n  if (digitalRead(BOTON) == LOW) {\n    // responde enseguida, porque nadie está esperando\n  }\n}'},
'La versión de los primeros tutoriales usa `delay(500)`. Durante ese medio segundo la placa no mira el botón. Con `millis()` se pregunta «¿ya toca?» y se sigue adelante. Es el mismo bucle de un videojuego.']},
{t:'Botones que rebotan e interrupciones',p:[
'Al pulsar un botón, las láminas de metal rebotan unos milisegundos. El programa ve cinco pulsaciones. El remedio, el **antirrebote**, es aceptar un cambio solo si se mantiene estable durante un rato, por ejemplo 20 ms.',
'Para sucesos muy breves existen las **interrupciones**: el chip deja lo que hace, ejecuta una función corta y vuelve. Esa función debe limitarse a anotar que ha ocurrido algo. El trabajo se hace después en el bucle.',
{figura:'<svg viewBox="0 0 560 226" role="img" aria-label="La señal del botón rebota varias veces y el programa acepta el cambio tras 20 milisegundos estable"><text x="50" y="48" text-anchor="end" fill="#49645f">1</text><text x="50" y="98" text-anchor="end" fill="#49645f">0</text><path d="M60 43H150V93H158V43H166V93H178V43H184V93H194V43H200V93H540" fill="none" stroke="#aa491d" stroke-width="3"/><text x="545" y="34" text-anchor="end" fill="#aa491d">patilla</text><path d="M60 133H320V183H540" fill="none" stroke="#0e6e62" stroke-width="3"/><text x="50" y="138" text-anchor="end" fill="#49645f">1</text><text x="50" y="188" text-anchor="end" fill="#49645f">0</text><text x="545" y="124" text-anchor="end" fill="#0e6e62">programa</text><path d="M200 100L200 200" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M320 135L320 200" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M200 196L320 196" stroke="#49645f" stroke-width="2" fill="none"/><text x="260" y="215" text-anchor="middle" fill="#49645f">20 ms estable</text></svg>',pie:'Un botón con `INPUT_PULLUP` pasa de 1 a 0 al pulsarlo. El programa cuenta una pulsación, no cuatro.'}]}
],
formal:[
{n:'De lectura a voltios',f:'V = lectura · V_{ref} / (2^{n} − 1)',d:'n son los bits del convertidor. Con 10 bits y 5 V, cada paso es de unos 4,9 mV.'},
{n:'Resistencia para un LED',f:'R = (V_{placa} − V_{LED}) / I',d:'Un LED rojo cae unos 2 V. Se elige el valor comercial inmediatamente superior.'},
{n:'Tensión media con PWM',f:'V_{media} = V_{placa} · ciclo de trabajo',d:'El ciclo va de 0 a 1. En `analogWrite` se escribe de 0 a 255.'},
{n:'Tiempo transcurrido',f:'(ahora − antes) mód 2^{32} ≥ intervalo',d:'El contador vuelve a cero cada 49,7 días. Restar enteros sin signo da bien incluso entonces.'}],
ejemplo:{t:'Un LED y un sensor de luz',p:[
'La placa funciona a 5 V. Quieres un LED rojo a 13 mA y leer una fotorresistencia con el convertidor de 10 bits.',
{pasos:[
['Resistencia del LED','(5 − 2) / 0,013 = 231 Ω. El valor comercial cercano por arriba es 240, y con 220 pasan 13,6 mA, también aceptable en una UNO R3.'],
['Lectura del sensor','La placa devuelve 614.'],
['A voltios','614 × 5 / 1.023 = 3,00 V.'],
['Decisión','Si por debajo de 2 V está oscuro, el umbral es 2 × 1.023 / 5 = 409.']]}],
traza:{cab:['Lectura','Voltios','¿Oscuro?','LED'],filas:[['0','0','Sí','Encendido'],['400','1,96','Sí','Encendido'],['614','3,00','No','Apagado'],['1.023','5,00','No','Apagado']]},
fin:['Compara números enteros en el programa y deja los voltios para los mensajes. Se ahorran cuentas con decimales, que en un chip pequeño son lentas.','Comprueba el límite de tu placa. La UNO R3 admite unos 20 mA por patilla y la R4 solo 8, así que el mismo circuito necesitaría otra resistencia.']},
codigo:[{t:'Una placa simulada',p:['Cada vuelta del bucle dura un milisegundo. El programa hace parpadear un LED y cuenta pulsaciones de un botón que rebota.'],
src:String.raw`def boton(ms):
    """Pulsaciones en 300, 900 y 1500 ms, con rebotes al principio y al final."""
    for inicio in (300, 900, 1500):
        if inicio <= ms < inicio + 200:
            d = ms - inicio
            return d % 3 != 0 if d < 8 else True
        if inicio + 200 <= ms < inicio + 206:
            return ms % 2 == 0
    return False

class Antirrebote:
    def __init__(self, espera):
        self.espera, self.estable, self.ultimo, self.cambio = espera, False, False, 0
    def leer(self, valor, ms):
        """Devuelve True solo en el instante en que se confirma una pulsación."""
        if valor != self.ultimo:
            self.ultimo, self.cambio = valor, ms
        if ms - self.cambio >= self.espera and valor != self.estable:
            self.estable = valor
            return valor
        return False

filtro = Antirrebote(20)
ultimo, led, cambios_led = 0, False, 0
sin_filtro = con_filtro = 0
anterior = False

for ms in range(2000):                    # esto es loop()
    if ms - ultimo >= 250:
        ultimo += 250
        led = not led
        cambios_led += 1
    valor = boton(ms)
    if valor and not anterior:
        sin_filtro += 1
    anterior = valor
    if filtro.leer(valor, ms):
        con_filtro += 1
        print(f"{ms} ms: pulsación confirmada, LED {'encendido' if led else 'apagado'}")

print("cambios del LED:", cambios_led)
print("pulsaciones contadas sin filtro:", sin_filtro, "y con filtro:", con_filtro)

ahora, antes = 5, 2 ** 32 - 10            # el contador acaba de dar la vuelta
print("transcurrido al desbordar:", (ahora - antes) % 2 ** 32, "ms")`,
observa:['El LED mantiene su ritmo mientras se atiende el botón. Ninguna tarea bloquea a la otra.','Baja la espera del filtro a 1 y vuelven a contarse rebotes.']}],
ejercicios:[
{p:'Un convertidor de 10 bits con referencia de 5 V devuelve 341. ¿Cuántos voltios son? Da dos decimales.',r:1.67,tol:0.01,u:'V',pista:'Lectura por 5 entre 1.023.',sol:'341 × 5 / 1.023 = 1,67 V.',py:'print(round(341*5/1023,2))'},
{p:'Un LED cae 2 V. Con una placa de 3,3 V y 5 mA, ¿qué resistencia necesitas?',r:260,u:'Ω',pista:'(3,3 − 2) / 0,005.',sol:'1,3 / 0,005 = 260 Ω. El valor comercial siguiente es 270.',py:'print(round((3.3-2)/0.005))'},
{p:'Una patilla PWM de 5 V trabaja con analogWrite(51). ¿Qué tensión media da?',r:1,tol:0.01,u:'V',pista:'51 / 255.',sol:'0,2 × 5 = 1 V.',py:'print(51/255*5)'}],
reto:{t:'Contar pulsaciones de verdad',p:['Completa `pulsaciones(muestras, n)`. Cada muestra es 0 o 1, y el estado confirmado empieza en 0. El estado cambia cuando llegan `n` muestras seguidas con el valor contrario. Devuelve cuántas veces ha pasado de 0 a 1.'],
plantilla:String.raw`def pulsaciones(muestras, n):
    estado, seguidas, total = 0, 0, 0
    for m in muestras:
        # Cuenta las muestras seguidas distintas del estado
        pass
    return total`,
solucion:String.raw`def pulsaciones(muestras, n):
    estado, seguidas, total = 0, 0, 0
    for m in muestras:
        seguidas = seguidas + 1 if m != estado else 0
        if seguidas == n:
            estado, seguidas = m, 0
            total += m
    return total`,
casos:[['pulsaciones([0, 1, 0, 1, 1, 1, 1], 3)','1'],['pulsaciones([1, 0, 1, 0, 1, 0], 2)','0'],['pulsaciones([1, 1, 0, 0, 1, 1], 2)','2'],['pulsaciones([1, 1, 0, 1, 1, 0, 0], 2)','1'],['pulsaciones([], 3)','0'],['pulsaciones([1, 0, 1], 1)','2']],
comentario:'Un solo contador basta. En la placa se ejecutaría cada milisegundo sin guardar la lista de muestras.'},
practica:['Puedes empezar sin comprar nada. Hay simuladores en el navegador, como Wokwi o Tinkercad, donde se conectan componentes y se ejecuta el programa.','Usa el puerto serie para ver qué pasa dentro: `Serial.println` es tu primera herramienta de depuración. Recuerda que escribir también tarda.','Desconecta la alimentación antes de cambiar cables y trabaja con pilas o USB. Los proyectos conectados a la red eléctrica requieren formación y material homologado.'],
errores:[
['Conectar un LED sin resistencia','Pasa demasiada corriente y se estropea el LED o la patilla.'],
['Alimentar un motor desde una patilla','Pide decenas de veces más corriente de la que puede dar.'],
['Usar delay en un programa que debe responder','Durante la pausa no se lee nada.'],
['Mezclar placas de 3,3 y 5 V sin mirar','Una salida de 5 V puede dañar una entrada de 3,3.']],
test:[
['¿Qué diferencia a un microcontrolador de un procesador de portátil?',['Lleva memoria y periféricos en el mismo chip','Necesita un sistema operativo','Ejecuta varios programas a la vez'],0,'Está pensado para una sola tarea y pocos recursos.'],
['Una entrada sin conectar lee…',['siempre 0','valores imprevisibles','siempre 1'],1,'Hay que fijarla con una resistencia.'],
['¿Cómo atiendes un botón mientras parpadea un LED?',['Con `delay` de 1 ms al final del bucle','Comparando el tiempo transcurrido','Leyéndolo justo después del `delay`'],1,'Así el bucle nunca se detiene.'],
['¿Qué hace el PWM?',['Variar la fracción de tiempo encendido','Variar la tensión de la patilla','Variar la resistencia del LED'],0,'La media depende del ciclo de trabajo.'],
['Con INPUT_PULLUP, un botón pulsado hacia masa lee…',['1','0','un valor al azar'],1,'En reposo la resistencia lo mantiene a 1.']],
fuentes:[['Arduino · Primeros pasos (inglés)','https://docs.arduino.cc/learn/starting-guide/getting-started-arduino/'],['Arduino · Referencia de analogRead (inglés)','https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/'],['Arduino · Manual de la UNO R4 Minima (inglés)','https://docs.arduino.cc/tutorials/uno-r4-minima/cheat-sheet/']]
})

ampliar('23.02',{
minutos:55,
clave:'Una Raspberry Pi es un ordenador con Linux y además con patillas. Puede servir una web, guardar una base de datos o analizar imágenes. Lo que no puede prometer es responder siempre en el mismo microsegundo.',
objetivos:['Elegir entre una Raspberry Pi y un microcontrolador.','Conectar sensores respetando los 3,3 V.','Dejar un programa funcionando como servicio.','Diseñar un equipo que sobreviva a un corte de luz.'],
requiere:['07.02','07.03','23.01'],
abre:['23.05','23.09'],
desarrollo:[
{t:'¿Ordenador o microcontrolador?',p:[
'Quieres saber si alguien entra en el trastero. Con un sensor y un aviso basta un microcontrolador a pilas. Si además quieres grabar vídeo, reconocer caras y ver un historial en una página, necesitas un ordenador.',
{tabla:{cab:['','Microcontrolador','Raspberry Pi'],filas:[['Arranque','Milisegundos','Decenas de segundos'],['Consumo','Puede bajar a microamperios dormido','Varios vatios'],['Precisión de tiempos','Microsegundos, repetible','Linux puede retrasar tu programa'],['Entradas analógicas','Sí','No en los modelos habituales'],['Cámara, web, base de datos','Muy limitado','Sí'],['Apagar de golpe','No pasa nada','Puede dañar los archivos']]}},
'Muchos proyectos usan los dos. El microcontrolador lee sensores y mueve motores. La Raspberry Pi decide, guarda y muestra. Los une un cable USB.',
{nota:'La Raspberry Pi Pico lleva el mismo nombre y es otra cosa: un microcontrolador. No ejecuta Linux.'}]},
{t:'Las patillas y sus límites',p:[
'Los pines **GPIO** funcionan a 3,3 V. La documentación oficial es clara: no toleran 5 V, y aplicarlos puede dañar la placa de forma permanente. También fija la corriente: hasta 16 mA por pin y 50 mA entre todos.',
'Un sensor que responde a 5 V necesita un **divisor de tensión**, dos resistencias que rebajan la señal, o un conversor de niveles. Una lectura analógica necesita un chip convertidor externo.',
'En Python, la biblioteca `gpiozero` resuelve lo habitual:',
{codigo:'from gpiozero import LED, Button\nfrom signal import pause\n\nled = LED(17)\nboton = Button(2, bounce_time=0.05)\nboton.when_pressed = led.on\nboton.when_released = led.off\npause()'}]},
{t:'Que arranque solo y se recupere',p:[
'Un programa lanzado desde la terminal muere al cerrar la sesión. Para un equipo sin pantalla se define un **servicio** de systemd, que lo inicia al arrancar y lo relanza si falla:',
{codigo:'[Unit]\nDescription=Registro del trastero\nAfter=network-online.target\n\n[Service]\nExecStart=/home/pi/trastero/venv/bin/python /home/pi/trastero/main.py\nRestart=always\nRestartSec=5\nUser=pi\n\n[Install]\nWantedBy=multi-user.target'},
'Se activa con `systemctl enable --now` y sus mensajes se leen con `journalctl -u`. Se administra desde otro ordenador por SSH.']},
{t:'La tarjeta y la corriente',p:[
'La avería más frecuente no está en tu código. La memoria de la tarjeta admite un número limitado de escrituras, y un corte de luz en mitad de una deja el sistema dañado.',
{lista:['Agrupa las escrituras. Guarda una vez por minuto en vez de una por lectura.','Usa SQLite o archivos temporales que se renombran al terminar, para no dejar datos a medias.','Para uso continuo, arranca desde un disco SSD.','Utiliza la fuente oficial. Con una floja aparecen avisos de baja tensión y fallos sin explicación.']}]}
],
formal:[
{n:'Divisor de tensión',f:'V_{salida} = V_{entrada} · R_{2} / (R_{1} + R_{2})',d:'La salida se toma entre R_{1} y R_{2}. Con 1 kΩ y 2 kΩ, 5 V pasan a 3,33 V.'},
{n:'Corriente por un pin',f:'I = (3,3 − V_{LED}) / R ≤ 16 mA',d:'Y la suma de todos los pines no puede pasar de 50 mA.'},
{n:'Escrituras al día',f:'86.400 / segundos entre escrituras',d:'Una por segundo son 86.400. Una por minuto, 1.440.'},
{n:'Histéresis',f:'encender si T ≥ T_{alta};  apagar si T ≤ T_{baja}',d:'Entre las dos se mantiene el estado anterior. Evita encendidos y apagados continuos.'}],
ejemplo:{t:'Registrar temperatura durante un año',p:[
'Cada lectura ocupa 40 bytes en la base de datos. Lees cada 5 segundos. La tarjeta escribe como mínimo un bloque de 4.096 bytes.',
{pasos:[
['Lecturas al día','86.400 / 5 = 17.280.'],
['Datos reales al año','17.280 × 40 × 365 = 252 MB.'],
['Escrito si guardas cada lectura','17.280 × 4.096 × 365 = 25,8 GB.'],
['Escrito si agrupas 60 lecturas','288 grupos al día. Cada uno son 2.400 bytes, un bloque: 288 × 4.096 × 365 = 431 MB.']]}],
traza:{cab:['Estrategia','Escrituras al día','Escrito al año','Se pierde en un corte'],filas:[['Cada lectura','17.280','25,8 GB','Hasta 5 s'],['Cada minuto (12)','1.440','2,15 GB','Hasta 1 min'],['Cada 5 minutos (60)','288','0,43 GB','Hasta 5 min']]},
fin:['Agrupar cada cinco minutos reduce sesenta veces el desgaste. El precio es lo que puedes perder si se va la luz. Decide según el valor de los datos.','La cuenta es optimista: la base de datos escribe además su diario de cambios.']},
codigo:[{t:'Un servicio que registra y ventila',p:['El programa lee una temperatura simulada, agrupa las escrituras y maneja un ventilador con histéresis. Compara el resultado con un umbral único.'],
src:String.raw`import math

def temperatura(minuto):
    ruido = ((minuto * 7919) % 11 - 5) * 0.4
    return 52 + 12 * math.sin(minuto / 38) + ruido

class Registro:
    def __init__(self, grupo):
        self.grupo, self.pendientes, self.escrituras, self.guardadas = grupo, [], 0, 0
    def anotar(self, dato):
        self.pendientes.append(dato)
        if len(self.pendientes) >= self.grupo:
            self.volcar()
    def volcar(self):
        if self.pendientes:
            self.escrituras += 1
            self.guardadas += len(self.pendientes)
            self.pendientes = []

def dia(alta, baja, grupo):
    ventilador, cambios, encendido = False, 0, 0
    reg = Registro(grupo)
    for m in range(1440):
        t = temperatura(m)
        nuevo = True if t >= alta else False if t <= baja else ventilador
        cambios += nuevo != ventilador
        ventilador = nuevo
        encendido += ventilador
        reg.anotar((m, round(t, 1), ventilador))
    en_memoria = len(reg.pendientes)          # se perderían si se va la luz ahora
    reg.volcar()
    return cambios, encendido, reg.escrituras, en_memoria

print("control              cambios  min. encendido  escrituras  en memoria")
for nombre, alta, baja, grupo in (("umbral único 58", 58, 57.999, 1), ("histéresis 58/54", 58, 54, 1), ("histéresis, grupos", 58, 54, 25)):
    c, e, w, p = dia(alta, baja, grupo)
    print(f"{nombre:<20} {c:>7} {e:>15} {w:>11} {p:>11}")`,
observa:['El ruido hace que el umbral único encienda y apague el ventilador muchas más veces. La histéresis lo evita sin ningún filtro.','Prueba con 58 y 57,5. Al estrechar el margen por debajo del ruido vuelve el problema.']}],
ejercicios:[
{p:'Un divisor recibe 5 V con R1 = 10 kΩ y R2 = 15 kΩ. ¿Cuánto entrega?',r:3,tol:0.01,u:'V',pista:'15 entre 25.',sol:'5 × 15 / 25 = 3 V, seguro para la entrada.',py:'print(5*15/25)'},
{p:'¿Cuántos LED de 8 mA pueden estar encendidos a la vez si el total de los pines es 50 mA?',r:6,u:'LED',pista:'Divide y quédate con la parte entera.',sol:'50 / 8 = 6,25. Seis. Para más se usa un transistor o un controlador.',py:'print(50//8)'},
{p:'Una placa consume 5 W de media todo el año. ¿Cuántos kWh son? Redondea a un decimal.',r:43.8,tol:0.1,u:'kWh',pista:'8.760 horas.',sol:'5 × 8.760 / 1.000 = 43,8 kWh.',py:'print(5*8760/1000)'}],
reto:{t:'Un termostato con histéresis',p:['Completa `ventilador(temps, alta, baja)`. Empieza apagado. Se enciende si la temperatura es mayor o igual que `alta` y se apaga si es menor o igual que `baja`. Entre medias mantiene su estado. Devuelve la lista de estados tras cada lectura.'],
plantilla:String.raw`def ventilador(temps, alta, baja):
    encendido, res = False, []
    for t in temps:
        # Cambia el estado solo en los extremos
        res.append(encendido)
    return res`,
solucion:String.raw`def ventilador(temps, alta, baja):
    encendido, res = False, []
    for t in temps:
        if t >= alta:
            encendido = True
        elif t <= baja:
            encendido = False
        res.append(encendido)
    return res`,
casos:[['ventilador([50, 60, 57, 54, 57], 60, 55)','[False, True, True, False, False]'],['ventilador([], 60, 55)','[]'],['ventilador([56, 57, 58], 60, 55)','[False, False, False]'],['ventilador([70, 59, 58, 56], 60, 55)','[True, True, True, True]'],['ventilador([60, 55, 60], 60, 55)','[True, False, True]']],
comentario:'La lectura 57 aparece dos veces en el primer caso con respuestas distintas. El resultado depende de la historia: es una máquina de estados.'},
practica:['Prepara la tarjeta con Raspberry Pi Imager. Permite dejar configurados el nombre, el usuario, la wifi y el acceso SSH antes del primer arranque, así no necesitas pantalla ni teclado.','Guarda la configuración en un repositorio con un guion de instalación. El día que falle la tarjeta tendrás otra lista en veinte minutos.','No expongas la placa a Internet abriendo puertos del router. Usa una VPN, claves SSH en vez de contraseña y actualizaciones automáticas.'],
errores:[
['Conectar una señal de 5 V a un GPIO','Puede dañar el procesador. Usa un divisor o un conversor.'],
['Apagar tirando del cable','Apaga con `sudo poweroff` o prepara el sistema para soportar cortes.'],
['Generar pulsos exactos desde Python','Linux puede interrumpirte. Usa el PWM por hardware o un microcontrolador.'],
['Confundir la numeración de los pines','GPIO17 está en el pin físico 11. Consulta el esquema.']],
test:[
['Necesitas un sensor que dure un año con pilas. ¿Qué eliges?',['Una Raspberry Pi','Un microcontrolador','Una Raspberry Pi sin pantalla'],1,'Puede dormir gastando microamperios.'],
['¿Qué tensión soportan las entradas GPIO?',['3,3 V','5 V','1,8 V'],0,'No son tolerantes a 5 V.'],
['¿Qué aporta un servicio de systemd?',['Arranque automático y reinicio si falla','Prioridad de tiempo real','Acceso a los GPIO'],0,'El programa deja de depender de una terminal abierta.'],
['¿Para qué sirve la histéresis?',['Para evitar cambios continuos cerca del umbral','Para corregir el error del sensor','Para que el umbral se adapte solo'],0,'Usa un valor para encender y otro para apagar.'],
['Agrupar escrituras tiene un coste. ¿Cuál?',['Se pierden más datos en un corte','La tarjeta se desgasta más deprisa','Las lecturas pierden decimales'],0,'Lo que está en memoria no se ha guardado todavía.']],
fuentes:[['Raspberry Pi · Documentación de los GPIO (inglés)','https://www.raspberrypi.com/documentation/hardware/raspberrypi/gpio'],['gpiozero · Documentación (inglés)','https://gpiozero.readthedocs.io/en/stable/'],['Raspberry Pi · Programación física con Python (inglés)','https://projects.raspberrypi.org/en/projects/physical-computing/0']]
})

ampliar('23.03',{
minutos:60,
clave:'Un sensor no da la temperatura: da un número que depende de la temperatura, de su fabricación y del ruido. Calibrar corrige lo que se repite. Promediar reduce lo que varía. Confundir los dos problemas lleva a medir muy fino un valor equivocado.',
objetivos:['Distinguir exactitud, precisión y resolución.','Calibrar un sensor con dos puntos de referencia.','Elegir entre media y mediana para filtrar.','Expresar una medida con su incertidumbre.'],
requiere:['04.01','04.09','23.01'],
abre:['23.07','23.08'],
desarrollo:[
{t:'Tres formas de equivocarse',p:[
'Te pesas cinco veces seguidas y salen 72,1, 72,0, 72,1, 72,1 y 72,0. Parece una báscula excelente. En la consulta pesas 70. La báscula es **precisa** (repite) y poco **exacta** (se desvía dos kilos).',
{tabla:{cab:['Concepto','Pregunta','Se mejora con'],filas:[['Exactitud','¿Se acerca al valor real?','Calibración'],['Precisión','¿Repite el mismo valor?','Filtrado y promedio'],['Resolución','¿Cuál es el cambio más pequeño que muestra?','Un convertidor con más bits']]}},
'Que un termómetro muestre 21,437 °C no significa que acierte en los milésimos. Eso es resolución, y la hoja de datos puede admitir un error de medio grado.']},
{t:'Errores que se repiten',p:[
'El **error sistemático** aparece igual en cada medida. Tiene dos componentes habituales: un **desplazamiento** (marca 3 cuando hay 0) y una **ganancia** incorrecta (cuando sube 100, marca 94).',
'Si la relación es una recta, dos puntos conocidos bastan para corregirla. Con un termómetro sumergible se usan el agua con hielo picado, a 0 °C, y el agua hirviendo, que a nivel del mar está a 100 °C. En Madrid, a más de 600 metros, hierve cerca de 98. Usar la referencia equivocada mete el error en la calibración.',
'Antes de anotar una referencia, espera a que la sonda se estabilice. Un sensor encapsulado en metal puede tardar un minuto en alcanzar la temperatura del agua. Si lees a los cinco segundos, calibras contra un valor que todavía estaba cambiando.',
'Si no es una recta, como en un termistor, hacen falta más puntos y una curva. La calibración vale dentro del intervalo medido. Más allá estás adivinando.']},
{t:'Errores que cambian',p:[
'El **ruido** hace que cada lectura baile alrededor de un valor. Promediar n lecturas independientes lo divide entre √n. Con 4 lecturas, la mitad. Con 100, la décima parte. Mejorar otras diez veces costaría 10.000.',
'La media sufre con los valores disparatados. Un sensor de ultrasonidos que da 50, 51, 400, 50 y 49 tiene media 120. La **mediana**, el valor central al ordenar, da 50. Quita los picos con la mediana y suaviza después con la media.',
{nota:'Todo filtro que mira al pasado añade retraso. En un termómetro da igual. En un dron, unas centésimas pueden volverlo inestable.'}]},
{t:'El sensor también vive en un sitio',p:[
'Un termómetro pegado a la placa mide el calor de la placa. Uno al sol mide el sol. Un sensor de humedad del suelo se corroe y deriva en semanas. Ninguna fórmula lo arregla: hay que colocarlo bien y volver a calibrar cada cierto tiempo.',
'Anota junto a los datos la fecha de calibración, los coeficientes y el modelo. Guarda la lectura original. Si luego descubres un error, podrás recalcular.',
'Al presentar el resultado, da el valor con su margen: 22,0 ± 0,5 °C. Quien lo lea sabrá que 22,3 y 21,8 son, para ese sensor, la misma temperatura.']}
],
formal:[
{n:'Calibración con dos puntos',f:'valor = (lectura − L_{1}) · (R_{2} − R_{1}) / (L_{2} − L_{1}) + R_{1}',d:'L son las lecturas del sensor y R los valores reales de referencia.'},
{n:'Resolución',f:'paso = intervalo / 2^{n}',d:'Un sensor de 0 a 100 °C con 10 bits distingue unos 0,1 °C.'},
{n:'Ruido de la media',f:'σ_{media} = σ / √n',d:'Solo si las lecturas son independientes. Las tomadas casi a la vez pueden compartir error.'},
{n:'Media exponencial',f:'y ← y + α·(x − y)',d:'Filtro que guarda un solo número. Con α pequeño suaviza más y responde más despacio.'},
{n:'Combinar incertidumbres',f:'u = √(u_{calibración}^{2} + u_{ruido}^{2})',d:'Si son independientes. La mayor manda, así que ataca esa primero.'}],
ejemplo:{t:'Una sonda de temperatura',p:[
'En hielo la sonda marca 3,2. En agua hirviendo a nivel del mar marca 97,2.',
{pasos:[
['Ganancia','(100 − 0) / (97,2 − 3,2) = 100 / 94 = 1,0638.'],
['Desplazamiento','−3,2 × 1,0638 = −3,404.'],
['Una lectura de 26,7','(26,7 − 3,2) × 1,0638 = 25,0 °C.'],
['Sin calibrar','El error era de +3,2 en el frío y −2,8 en el calor. Restar 3,2 en todas partes habría empeorado la zona alta.']]}],
traza:{cab:['Lectura','Corregida','Error sin calibrar'],filas:[['3,2','0','+3,2'],['26,7','25','+1,7'],['50,2','50','+0,2'],['97,2','100','−2,8']]},
fin:['Cerca de 53 el error original es casi nulo. Si solo la hubieras comprobado a esa temperatura, parecería perfecta.']},
codigo:[{t:'Corregir, quitar picos y promediar',p:['Un sensor simulado con ganancia mala, ruido y algún pico. Se ve qué arregla cada paso.'],
src:String.raw`import math

semilla = 7
def azar():
    global semilla
    semilla = (semilla * 16807) % 2147483647
    return semilla / 2147483647

def normal():
    return sum(azar() for _ in range(12)) - 6

def sensor(real):
    lectura = 3.2 + 0.94 * real + 0.8 * normal()
    return lectura + 60 if azar() < 0.04 else lectura       # pico ocasional

def media(xs): return sum(xs) / len(xs)
def mediana(xs): return sorted(xs)[len(xs) // 2]

# Calibración: muchas lecturas en cada referencia y su mediana
L1 = mediana([sensor(0) for _ in range(101)])
L2 = mediana([sensor(100) for _ in range(101)])
def corregir(x): return (x - L1) * 100 / (L2 - L1)
print(f"referencias: hielo {L1:.2f}, hirviendo {L2:.2f}, ganancia {100 / (L2 - L1):.4f}")

def error(metodo, veces=150):
    e = [metodo() - 22 for _ in range(veces)]
    return media(e), math.sqrt(media([x * x for x in e]))

metodos = {
    "una lectura": lambda: sensor(22),
    "media de 9": lambda: media([sensor(22) for _ in range(9)]),
    "calibrada": lambda: corregir(sensor(22)),
    "calibrada + media de 9": lambda: corregir(media([sensor(22) for _ in range(9)])),
    "calibrada + mediana de 9": lambda: corregir(mediana([sensor(22) for _ in range(9)])),
}
print("método                     desvío medio   error típico")
for nombre, m in metodos.items():
    sesgo, tipico = error(m)
    print(f"{nombre:<26} {sesgo:>10.2f} {tipico:>14.2f}")`,
observa:['La media de nueve sin calibrar sigue desviada: promediar no toca el error sistemático. Además reparte los picos entre todas las medidas.','La mediana calibrada es la mejor. Quita la probabilidad de pico (0.04) y la media vuelve a ganar por poco.']}],
ejercicios:[
{p:'Un sensor lee 10 cuando hay 0 y 210 cuando hay 100. ¿Qué valor real corresponde a 60?',r:25,pista:'(60 − 10) · 100 / 200.',sol:'50 × 0,5 = 25.',py:'print((60-10)*100/(210-10))'},
{p:'El ruido de una lectura es 0,6. ¿Cuántas lecturas independientes hay que promediar para bajarlo a 0,1?',r:36,u:'lecturas',pista:'(0,6 / 0,1)^{2}.',sol:'6^{2} = 36.',py:'print(round((0.6/0.1)**2))'},
{p:'¿Cuál es la mediana de 50, 51, 400, 50 y 49?',r:50,pista:'Ordena.',sol:'49, 50, 50, 51, 400. El central es 50.',py:'print(sorted([50,51,400,50,49])[2])'}],
reto:{t:'Mediana móvil',p:['Completa `sin_picos(xs)`. Sustituye cada valor por la mediana de él y sus dos vecinos. El primero y el último se dejan como están. Usa siempre los valores originales, no los ya corregidos.'],
plantilla:String.raw`def sin_picos(xs):
    res = list(xs)
    # Recorre los que tienen dos vecinos
    return res`,
solucion:String.raw`def sin_picos(xs):
    res = list(xs)
    for i in range(1, len(xs) - 1):
        res[i] = sorted(xs[i - 1:i + 2])[1]
    return res`,
casos:[['sin_picos([50, 51, 400, 50, 49])','[50, 51, 51, 50, 49]'],['sin_picos([1, 9])','[1, 9]'],['sin_picos([])','[]'],['sin_picos([5, 90, 90, 5])','[5, 90, 90, 5]'],['sin_picos([3, 1, 2])','[3, 2, 2]'],['sin_picos([0, 0, 10, 10])','[0, 0, 10, 10]']],
comentario:'Dos picos seguidos pasan el filtro. Para quitarlos hace falta una ventana de cinco. El último caso muestra una virtud: respeta los escalones, que una media habría redondeado.'},
practica:['Lee la hoja de datos antes de comprar. Busca la exactitud (accuracy), el intervalo de trabajo y el tiempo de respuesta. La resolución suele estar en letra más grande porque impresiona más.','Muchos móviles, relojes y básculas recalibran solos cuando están quietos o vacíos. Si una báscula se enciende con algo encima, toma ese peso como cero.','Para medir algo con consecuencias, como una dosis o un gas, no vale una calibración casera. Usa equipos certificados con su calendario de revisión.'],
errores:[
['Promediar para corregir una desviación','Obtienes con mucha precisión el mismo valor equivocado.'],
['Calibrar solo en un punto','Corrige el desplazamiento y deja mal la ganancia.'],
['Extrapolar fuera del intervalo calibrado','La relación puede dejar de ser una recta.'],
['Guardar solo el valor corregido','Si la calibración estaba mal, ya no se puede deshacer.']],
test:[
['Una báscula repite siempre 2 kg de más. Es…',['Precisa y poco exacta','Exacta y poco precisa','Ninguna de las dos'],0,'Repite bien un valor desviado.'],
['¿Cuántos puntos hacen falta para calibrar una relación recta?',['Uno','Dos','Diez'],1,'Fijan ganancia y desplazamiento. Alguno más sirve para comprobar.'],
['Hay picos aislados. ¿Qué filtro va primero?',['Media','Mediana','Ninguno'],1,'No se deja arrastrar por un valor extremo.'],
['Pasas de 25 a 100 lecturas promediadas. El ruido se divide entre…',['4','2','75'],1,'La mejora va con la raíz de n.'],
['Un termómetro muestra tres decimales. Eso indica su…',['Resolución','Exactitud','Calibración'],0,'La exactitud viene en la hoja de datos.']],
fuentes:[['Adafruit · Calibración con dos puntos (inglés)','https://learn.adafruit.com/calibrating-sensors/two-point-calibration'],['NIST · Simple Guide for Evaluating Uncertainty (inglés)','https://nvlpubs.nist.gov/nistpubs/TechnicalNotes/NIST.TN.1900.pdf'],['Arduino · Suavizado de lecturas (inglés)','https://docs.arduino.cc/built-in-examples/analog/Smoothing/']]
})

ampliar('23.04',{
minutos:60,
clave:'Un actuador convierte electricidad en movimiento, calor o sonido. El programa da la orden con una señal minúscula y otra pieza pone la potencia. Elegir bien depende de si necesitas fuerza, velocidad o posición exacta.',
objetivos:['Elegir entre motor de corriente continua, servo y paso a paso.','Separar la señal de control de la potencia.','Calcular pasos y tiempos de un movimiento.','Prever arranques, bloqueos y paradas de emergencia.'],
requiere:['05.02','23.01'],
abre:['23.06','23.07'],
desarrollo:[
{t:'Tres motores para tres trabajos',p:[
{tabla:{cab:['Motor','Lo que controlas','Uso típico','Inconveniente'],filas:[['Corriente continua','Velocidad, con la tensión media','Ruedas, ventiladores','No sabe dónde está'],['Servo','Un ángulo','Timones, pinzas, tapas','Recorrido limitado'],['Paso a paso','Pasos exactos','Impresoras 3D, telescopios','Gasta parado y puede perder pasos'],['Sin escobillas','Velocidad, con un variador','Drones','Necesita electrónica propia']]}},
'Un **servo** común lleva dentro un motor, unos engranajes, un sensor de posición y un circuito que corrige. Es un pequeño sistema de control como los de [[23.07]]. La orden es un pulso que se repite unas 50 veces por segundo. Con 1,5 milisegundos va al centro. Los extremos suelen estar cerca de 1 y 2, y varían según el modelo.',
'Un **paso a paso** gira un ángulo fijo por cada pulso, a menudo 1,8 grados, 200 pasos por vuelta. No tiene sensor. Si algo lo frena, pierde pasos y el programa no se entera.']},
{t:'La potencia va por otro camino',p:[
'Una patilla da miliamperios y un motor pide amperios. Se pone en medio un **transistor**, que actúa como interruptor gobernado por la patilla. Para invertir el giro se usan cuatro, en una disposición llamada **puente H**. Se compran ya montados en un controlador.',
'Un motor es también una bobina, y al cortar la corriente genera un pico de tensión que puede quemar el transistor. Se pone un **diodo** que le da salida. Los controladores comerciales ya lo llevan.',
'Alimenta los motores aparte y une las masas. Si comparten fuente con la placa, el arranque hunde la tensión y el programa se reinicia.']},
{t:'Arrancar no es gratis',p:[
'Un motor parado o bloqueado consume mucho más que girando, fácilmente entre cinco y diez veces. Ese es el valor con el que se eligen la fuente y el controlador.',
'Un paso a paso tampoco puede saltar de 0 a 1.000 vueltas por minuto. Hay que acelerar. El perfil más usado es el **trapecio**: subir la velocidad, mantenerla y bajarla. Si el recorrido es corto no llega a la velocidad máxima y el dibujo se queda en triángulo.',
{figura:'<svg viewBox="0 0 560 232" role="img" aria-label="Velocidad frente al tiempo: un recorrido de 30 milímetros forma un trapecio y uno de 10, un triángulo"><path d="M60 24V200H530" fill="none" stroke="#8fa8a0" stroke-width="2"/><path d="M60 40L530 40" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="52" y="45" text-anchor="end" fill="#49645f">40</text><text x="60" y="16" text-anchor="middle" fill="#49645f">mm/s</text><path d="M60 200L212 40L345 40L497 200" fill="none" stroke="#0e6e62" stroke-width="3"/><path d="M60 200L180.1 73.6L300.2 200" fill="none" stroke="#aa491d" stroke-width="3"/><text x="278.5" y="31" text-anchor="middle" fill="#0e6e62">30 mm</text><text x="180.1" y="160" text-anchor="middle" fill="#aa491d">10 mm</text><text x="497" y="220" text-anchor="middle" fill="#0e6e62">1,15 s</text><text x="300.2" y="220" text-anchor="middle" fill="#aa491d">0,63 s</text><text x="60" y="220" text-anchor="middle" fill="#49645f">0</text></svg>',pie:'Con 40 mm/s de máximo y 100 mm/s² de aceleración. El área bajo cada línea es la distancia.'}]},
{t:'Que se pare cuando debe',p:[
'Un fallo en una web muestra un error. Un fallo en un brazo robótico golpea a alguien. Diseña primero la parada:',
{lista:['Un **final de carrera** en cada extremo, que corte el movimiento.','Un **vigilante** (watchdog) que apague los motores si el programa deja de responder.','Un estado seguro al arrancar y al perder la comunicación.','Una seta de emergencia que corte la alimentación de los motores por hardware, sin pasar por el programa.']},
{nota:'Prueba con las hélices quitadas, el robot en alto y la corriente limitada. Un motor pequeño también atrapa dedos.'}]}
],
formal:[
{n:'Pulso de un servo',f:'pulso = 1 ms + ángulo / 180 · 1 ms',d:'Para un servo de 180 grados con extremos en 1 y 2 ms. Comprueba los del tuyo.'},
{n:'Pasos por milímetro',f:'p = pasos por vuelta · micropasos / avance por vuelta',d:'Con 200 pasos, 16 micropasos y un husillo de 8 mm: 400 pasos por milímetro.'},
{n:'Distancia de aceleración',f:'d_{a} = v^{2} / (2a)',d:'Se recorre otra igual al frenar.'},
{n:'Tiempo del trapecio',f:'t = 2v/a + (d − v^{2}/a)/v',d:'Válido si d ≥ v^{2}/a. Si no, es un triángulo y t = 2·√(d/a).'},
{n:'Potencia mecánica',f:'P = par · velocidad angular',d:'Un reductor cambia velocidad por fuerza. Ninguno de los dos sale gratis.'}],
ejemplo:{t:'Mover un carro 30 milímetros',p:[
'El husillo avanza 8 mm por vuelta. El motor tiene 200 pasos y el controlador usa 16 micropasos. La velocidad máxima es 40 mm/s y la aceleración 100 mm/s².',
{pasos:[
['Pasos por milímetro','200 × 16 / 8 = 400.'],
['Pasos totales','30 × 400 = 12.000.'],
['Acelerar','40 / 100 = 0,4 s y 40^{2} / 200 = 8 mm.'],
['Frenar','Otros 0,4 s y 8 mm.'],
['Velocidad constante','30 − 16 = 14 mm, 0,35 s.'],
['Total','1,15 s. A velocidad constante de principio a fin serían 0,75.']]}],
traza:{cab:['Fase','Distancia','Tiempo','Pasos'],filas:[['Acelerar','8 mm','0,40 s','3.200'],['Constante','14 mm','0,35 s','5.600'],['Frenar','8 mm','0,40 s','3.200'],['Suma','30 mm','1,15 s','12.000']]},
fin:['A 40 mm/s hacen falta 16.000 pulsos por segundo. Es demasiado para generarlos desde Python en Linux y fácil para un microcontrolador.','Si el recorrido fuese de 10 mm, menos que los 16 de acelerar y frenar, no se alcanzarían los 40 mm/s.']},
codigo:[{t:'El perfil de un movimiento',p:['Se calcula el trapecio y se simula el carro. Después se prueba qué ocurre si el motor no puede con la aceleración pedida.'],
src:String.raw`import math

def perfil(d, vmax, a):
    if d < vmax * vmax / a:
        v = math.sqrt(d * a)
        return "triángulo", v, 2 * v / a
    return "trapecio", vmax, 2 * vmax / a + (d - vmax * vmax / a) / vmax

for d in (4, 10, 30, 120):
    tipo, v, t = perfil(d, 40, 100)
    print(f"{d:>4} mm: {tipo:<9} velocidad máxima {v:5.1f} mm/s, {t:.2f} s")

def velocidad(t, v, a, total):
    return max(0, min(v, a * t, a * (total - t)))

print("\nvelocidad durante el movimiento de 30 mm")
_, v, total = perfil(30, 40, 100)
x, dt = 0.0, 0.001
for i in range(int(round(total / dt))):
    ahora = velocidad((i + 0.5) * dt, v, 100, total)
    x += ahora * dt
    if i % 115 == 57:
        print(f"{i * dt:.2f} s {x:5.1f} mm " + "#" * int(ahora))
print(f"posición final {x:.2f} mm")

def mover(d, acel, limite, pasos_mm=400):
    """Si se pide más aceleración de la que da el motor, pierde pasos sin avisar."""
    pedidos = d * pasos_mm
    dados = pedidos if acel <= limite else int(pedidos * limite / acel)
    return pedidos, dados

for acel in (100, 900):
    p, r = mover(30, acel, 600)
    print(f"aceleración {acel}: el programa cree {p / 400:.1f} mm, el carro está en {r / 400:.1f} mm")`,
observa:['En el segundo caso el programa sigue convencido de estar en 30 mm. Por eso las impresoras 3D buscan el final de carrera antes de empezar.','La pérdida de pasos real es más brusca que esta proporción inventada: el motor suele quedarse vibrando en el sitio.']}],
ejercicios:[
{p:'Un servo va de 0 a 180 grados con pulsos de 1 a 2 ms. ¿Qué pulso lo lleva a 45 grados?',r:1.25,tol:0.001,u:'ms',pista:'Un cuarto del recorrido.',sol:'1 + 45/180 = 1,25 ms.',py:'print(1+45/180)'},
{p:'Un motor de 200 pasos con 8 micropasos mueve una correa que avanza 40 mm por vuelta. ¿Cuántos pasos por milímetro?',r:40,pista:'1.600 / 40.',sol:'200 × 8 / 40 = 40.',py:'print(200*8/40)'},
{p:'Un motor consume 0,4 A girando y siete veces más bloqueado. ¿Cuántos amperios debe soportar el controlador?',r:2.8,tol:0.01,u:'A',pista:'Multiplica.',sol:'0,4 × 7 = 2,8 A. Elige uno de 3 A o más y corta si el bloqueo dura.',py:'print(0.4*7)'}],
reto:{t:'¿Cuánto tarda?',p:['Completa `duracion(d, vmax, a)`. Devuelve los segundos de un movimiento con perfil trapezoidal, o triangular si el recorrido es corto, redondeados a 3 decimales.'],
plantilla:String.raw`import math

def duracion(d, vmax, a):
    # ¿Da tiempo a llegar a la velocidad máxima?
    return 0`,
solucion:String.raw`import math

def duracion(d, vmax, a):
    if d < vmax * vmax / a:
        return round(2 * math.sqrt(d / a), 3)
    return round(2 * vmax / a + (d - vmax * vmax / a) / vmax, 3)`,
casos:[['duracion(30, 40, 100)','1.15'],['duracion(16, 40, 100)','0.8'],['duracion(4, 40, 100)','0.4'],['duracion(0, 40, 100)','0'],['duracion(100, 10, 100)','10.1']],
comentario:'En 16 mm coinciden las dos fórmulas: el triángulo toca justo la velocidad máxima. Es buen caso para comprobar que no hay un salto entre ramas.'},
practica:['Compra el motor por el par que necesitas a la velocidad que necesitas, con margen. El par máximo de los anuncios suele ser con el eje parado.','Empieza siempre con una secuencia de **puesta a cero**: el carro va despacio hasta el final de carrera y ahí se declara la posición 0.','Mide la corriente. Un aumento sin cambio de velocidad avisa de un atasco antes de que algo se rompa.'],
errores:[
['Alimentar motor y placa de la misma salida','El arranque baja la tensión y reinicia el programa.'],
['No unir las masas','La señal no tiene referencia y el motor se mueve a tirones o no se mueve.'],
['Pedir la velocidad máxima desde parado','Un paso a paso vibra sin girar.'],
['Dejar la seguridad solo en el programa','Si el programa se cuelga, nadie corta. Añade una parada por hardware.']],
test:[
['¿Qué eliges para girar un timón a 30 grados?',['Un servo','Un ventilador','Un motor sin sensor'],0,'Recibe un ángulo y se mantiene en él.'],
['¿Para qué sirve un puente H?',['Para invertir el giro de un motor','Para mantener un ángulo fijo','Para medir la corriente de un motor'],0,'Cambia el sentido de la corriente.'],
['Un paso a paso choca con un tope. ¿Qué sabe el programa?',['La posición de parada','Nada, si no hay sensor','Que ha chocado'],1,'Sigue contando pasos que no se han dado.'],
['¿Con qué corriente se dimensiona el controlador?',['La de giro libre','La de bloqueo','La media del recorrido'],1,'Es la mayor y ocurre en cada arranque.'],
['El recorrido es corto y no se llega a la velocidad máxima. El perfil es…',['Un triángulo','Un rectángulo','Un trapecio'],0,'Se acelera hasta la mitad y se frena.']],
fuentes:[['SparkFun · Elegir el motor adecuado (inglés)','https://learn.sparkfun.com/tutorials/motors-and-selecting-the-right-one/all'],['Adafruit · Guía de selección de motores: servos (inglés)','https://learn.adafruit.com/adafruit-motor-selection-guide/rc-servos?view=all'],['SparkFun · Controlador TB6612FNG (inglés)','https://learn.sparkfun.com/tutorials/tb6612fng-hookup-guide/all']]
})

ampliar('23.05',{
minutos:60,
clave:'Dos chips se entienden si acuerdan qué cable lleva los datos, quién marca el ritmo y cómo se sabe que un mensaje está completo. UART, I2C y SPI son tres acuerdos distintos. Encima de ellos hace falta otro: dónde empieza cada mensaje y si ha llegado bien.',
objetivos:['Comparar UART, I2C y SPI.','Calcular cuánto tarda un envío.','Delimitar mensajes y detectar errores con una suma o un CRC.','Diagnosticar los fallos de conexión más comunes.'],
requiere:['05.03','06.09','23.01'],
abre:['23.09'],
desarrollo:[
{t:'Tres acuerdos dentro de la placa',p:[
{tabla:{cab:['','UART','I2C','SPI'],filas:[['Cables de señal','2 (TX y RX)','2 (SDA y SCL)','3 y uno más por dispositivo'],['Quién marca el ritmo','Nadie: se acuerda antes','El controlador','El controlador'],['Dispositivos','2','Muchos, por dirección','Varios, por línea de selección'],['Velocidad habitual','9.600 a 921.600 bits/s','100 o 400 kHz','Varios MHz'],['Típico en','GPS, consola','Sensores pequeños','Pantallas, tarjetas SD']]}},
'En **UART** se cruzan los cables: el TX de uno va al RX del otro. Como no hay reloj, los dos deben usar la misma velocidad. Si no coincide, verás símbolos sin sentido.',
'En **I2C** todos comparten dos cables y cada dispositivo tiene una dirección de 7 bits. El controlador la dice en voz alta y solo responde el aludido, con un bit de confirmación. Los dispositivos solo pueden tirar de la línea hacia 0, así que hace falta una resistencia que la devuelva a 1.',
'En **SPI** se envía y se recibe a la vez, un bit por golpe de reloj. Es el más rápido y el que más cables pide.']},
{t:'Fuera de la placa',p:[
'Para salir de una caja hay otros acuerdos. **RS-485** usa un par de cables trenzados y resiste cientos de metros en una nave industrial. **CAN** une las unidades de un coche, y cuando dos hablan a la vez gana el mensaje con el identificador más bajo sin que se pierda.',
'Sin cable, elige por alcance, datos y consumo. **Bluetooth de bajo consumo** sirve para un reloj, **wifi** para una cámara y **LoRa** para un sensor en el campo que envía pocos bytes a kilómetros.']},
{t:'¿Dónde empieza el mensaje?',p:[
'UART entrega bytes sueltos. Si enciendes el receptor a mitad de un envío, el primero que recibes puede ser el sexto del mensaje. Hay que poder encontrar el principio:',
{pasos:[['Marca de inicio','Un valor fijo, por ejemplo 0xAA.'],['Longitud','Cuántos bytes vienen.'],['Datos','El contenido.'],['Comprobación','Un número calculado con los datos.']]},
'La marca puede aparecer también dentro de los datos. No es un problema si el receptor comprueba el final: cuando no cuadra, descarta un byte y vuelve a buscar.']},
{t:'¿Ha llegado bien?',p:[
'Un motor cercano puede cambiar un bit. La comprobación más simple es sumar los bytes. Detecta cualquier bit suelto cambiado, y no se entera si dos bytes se intercambian. Un **CRC** trata los datos como un polinomio y se queda con el resto de una división. Detecta las ráfagas cortas y los cambios de orden.',
{nota:'Un CRC protege de accidentes, no de personas. Quien altere el mensaje puede recalcularlo. Contra eso hacen falta las firmas del bloque de seguridad.'}]}
],
formal:[
{n:'Tiempo en UART (8N1)',f:'t = 10 · bytes / baudios',d:'Cada byte lleva un bit de inicio y otro de parada. A 9.600 salen 960 bytes por segundo.'},
{n:'Tiempo en I2C',f:'t ≈ 9 · (bytes + 1) / f',d:'8 bits y la confirmación, más el byte de dirección. Faltan los instantes de inicio y fin.'},
{n:'Tiempo en SPI',f:'t = 8 · bytes / f',d:'Sin contar las pausas entre bytes.'},
{n:'Suma de comprobación',f:'S = (b_{1} + b_{2} + … + b_{n}) mód 256',d:'Una alternativa es enviar el valor que hace que el total sea 0.'},
{n:'CRC-8',f:'resto de dividir datos · x^{8} entre x^{8} + x^{2} + x + 1',d:'En hexadecimal, polinomio 0x07. La resta se hace con XOR.'}],
ejemplo:{t:'Enviar 100 bytes',p:[
'Un sensor produce bloques de 100 bytes y quieres mandar 50 bloques por segundo. El plazo es de 20 ms por bloque.',
{pasos:[
['UART a 9.600','1.000 bits / 9.600 = 104 ms. No cabe.'],
['UART a 115.200','8,7 ms.'],
['I2C a 100 kHz','101 bytes de 9 bits: 9,1 ms.'],
['SPI a 8 MHz','800 / 8.000.000 = 0,1 ms.']]}],
traza:{cab:['Enlace','Tiempo','Del plazo','¿Sirve?'],filas:[['UART 9.600','104,2 ms','521 %','No'],['UART 115.200','8,7 ms','43 %','Sí'],['I2C 100 kHz','9,1 ms','45 %','Sí, si no hay más sensores'],['I2C 400 kHz','2,3 ms','11 %','Sí'],['SPI 8 MHz','0,1 ms','0,5 %','Sí']]},
fin:['Los tres últimos sirven con holgura. Decide entonces por los cables disponibles y por lo que admita el sensor.']},
codigo:[{t:'Un receptor que se recupera',p:['Llega un flujo con basura al principio, un mensaje dañado y marcas de inicio dentro de los datos. El receptor encuentra los mensajes buenos.'],
src:String.raw`MARCA = 0xAA

def crc8(datos):
    c = 0
    for b in datos:
        c ^= b
        for _ in range(8):
            c = ((c << 1) ^ 0x07) % 256 if c >= 128 else c << 1
    return c

def empaquetar(datos):
    cuerpo = [len(datos)] + list(datos)
    return [MARCA] + cuerpo + [crc8(cuerpo)]

def recibir(flujo):
    i, buenos, saltados = 0, [], 0
    while i < len(flujo):
        if flujo[i] == MARCA and i + 1 < len(flujo):
            n = flujo[i + 1]
            fin = i + 2 + n
            if fin < len(flujo) and crc8(flujo[i + 1:fin]) == flujo[fin]:
                buenos.append(flujo[i + 2:fin])
                i = fin + 1
                continue
        i += 1                        # no cuadra: avanza un byte y vuelve a buscar
        saltados += 1
    return buenos, saltados

uno = empaquetar([21, 45])
dos = empaquetar([MARCA, 3, MARCA])   # la marca dentro de los datos
roto = empaquetar([19, 60, 7])
roto[3] ^= 8                          # un bit cambiado por el ruido
flujo = [7, MARCA, 200] + uno + roto + dos

print("recibido:", " ".join(f"{b:02X}" for b in flujo))
mensajes, saltados = recibir(flujo)
for m in mensajes:
    print("mensaje correcto:", m)
print("bytes descartados:", saltados)

a, b = [10, 20, 30], [20, 10, 30]
print("suma:", sum(a) % 256, sum(b) % 256, "| CRC:", crc8(a), crc8(b))`,
observa:['La suma no distingue dos bytes intercambiados. El CRC sí.','Cambia `i += 1` por saltar el mensaje entero cuando falla. Con una longitud corrupta te llevarías por delante varios mensajes buenos.']}],
ejercicios:[
{p:'¿Cuántos bytes por segundo caben como máximo en una UART 8N1 a 57.600 baudios?',r:5760,u:'bytes/s',pista:'10 bits por byte.',sol:'57.600 / 10 = 5.760.',py:'print(57600//10)'},
{p:'¿Cuántas direcciones distintas permite un número de 7 bits?',r:128,pista:'2^{7}.',sol:'128. Algunas están reservadas y quedan 112 para dispositivos.',py:'print(2**7)'},
{p:'¿Cuánto vale la suma de comprobación módulo 256 de los bytes 200, 100 y 50?',r:94,pista:'350 menos 256.',sol:'350 mód 256 = 94.',py:'print((200+100+50)%256)'}],
reto:{t:'Un CRC-8',p:['Completa `crc8(datos)` con el polinomio 0x07 y valor inicial 0. Para cada byte: haz XOR con el acumulado. Después, ocho veces, desplaza a la izquierda un bit y, si el bit que sale es 1, aplica XOR con 0x07. Mantén siempre 8 bits.'],
plantilla:String.raw`def crc8(datos):
    c = 0
    for b in datos:
        c ^= b
        # Ocho desplazamientos
    return c`,
solucion:String.raw`def crc8(datos):
    c = 0
    for b in datos:
        c ^= b
        for _ in range(8):
            sale = c >= 128
            c = (c << 1) % 256
            if sale:
                c ^= 0x07
    return c`,
casos:[['crc8([])','0'],['crc8([1])','7'],['crc8([49, 50, 51, 52, 53, 54, 55, 56, 57])','244'],['crc8([1, 7])','0'],['crc8([0, 0])','0'],['crc8([2])','14']],
comentario:'El tercer caso son los caracteres «123456789», la prueba habitual para comparar implementaciones. El cuarto muestra una propiedad útil: al añadir el CRC al final, el resultado de todo es 0.'},
practica:['Si un dispositivo I2C no aparece, ejecuta un escáner de direcciones. Las causas habituales son cables cambiados, falta de resistencias, 3,3 V contra 5 V o dos módulos con la misma dirección.','Un analizador lógico barato muestra los bits reales y los traduce. Ahorra tardes enteras de suposiciones.','Pon un tiempo máximo en cada lectura. Un sensor desconectado no debe congelar el resto del robot.'],
errores:[
['Conectar TX con TX','Los dos hablan y nadie escucha. Se cruzan.'],
['Olvidar unir las masas','Sin una referencia común, los niveles no significan nada.'],
['Suponer que una lectura trae un mensaje entero','Pueden llegar medio mensaje o dos y medio. Acumula y busca los límites.'],
['Usar I2C con cables de varios metros','Se diseñó para distancias cortas. Baja la velocidad o usa otro enlace.']],
test:[
['Ves caracteres extraños en la consola serie. ¿Qué miras primero?',['La velocidad en baudios','Las resistencias a positivo','La dirección del dispositivo'],0,'Los dos extremos deben usar la misma.'],
['¿Cómo se elige con quién hablar en I2C?',['Por la dirección','Con un cable propio','Por orden de llegada'],0,'Todos comparten los dos cables.'],
['Necesitas llenar una pantalla a 30 imágenes por segundo. ¿Qué enlace?',['UART a 9.600','SPI','I2C a 100 kHz'],1,'Es el único con velocidad suficiente.'],
['¿Qué detecta un CRC que no detecta una suma simple?',['Dos bytes intercambiados','Un mensaje falsificado','Un bit cambiado'],0,'El CRC depende de la posición de cada bit.'],
['El receptor arranca a mitad de un mensaje. ¿Qué lo salva?',['Una marca de inicio y una comprobación','Enviar cada mensaje más deprisa','Una longitud al final del mensaje'],0,'Puede buscar el comienzo del siguiente.']],
fuentes:[['SparkFun · Tutorial de I2C (inglés)','https://learn.sparkfun.com/tutorials/i2c/all'],['SparkFun · Tutorial de SPI (inglés)','https://learn.sparkfun.com/tutorials/serial-peripheral-interface-spi/all'],['Raspberry Pi · Documentación de los GPIO y sus buses (inglés)','https://www.raspberrypi.com/documentation/hardware/raspberrypi/gpio']]
})

ampliar('23.06',{
minutos:65,
clave:'En un sistema en tiempo real, una respuesta correcta que llega tarde es un fallo. No se trata de ir muy rápido. Se trata de poder demostrar que, incluso en el peor caso, cada tarea termina antes de su plazo.',
objetivos:['Distinguir plazos estrictos y flexibles.','Asignar prioridades según el periodo.','Calcular el peor tiempo de respuesta.','Reconocer la inversión de prioridades y cómo evitarla.'],
requiere:['07.05','07.06','23.01'],
abre:['23.07','23.10'],
desarrollo:[
{t:'Tarde también es mal',p:[
'El airbag tiene unas decenas de milisegundos para inflarse. Si lo hace perfecto medio segundo después, no ha servido. Un vídeo que pierde una imagen molesta y sigue.',
{tabla:{cab:['Plazo','Si se incumple','Ejemplo'],filas:[['Estricto','Es un fallo del sistema','Freno, airbag, control de un dron'],['Firme','El resultado se tira','Un fotograma de vídeo'],['Flexible','Vale menos','Actualizar una pantalla']]}},
'Un sistema con 1 ms de media y un caso de 200 es peor, para un plazo estricto, que otro que tarda siempre 10. Lo que cuenta es el **peor caso** y cuánto varía, el **jitter**.']},
{t:'Repartir un procesador',p:[
'Con pocas tareas basta un bucle que las llame por turnos. Si la de telemetría tarda 10 ms, la de control espera esos 10 ms. Cuando eso no es aceptable se usa un **sistema operativo en tiempo real** (RTOS), como FreeRTOS o Zephyr.',
'Cada tarea tiene una prioridad. El planificador ejecuta siempre la más prioritaria que esté lista y **expulsa** a la que estaba corriendo. No busca un reparto justo, como haría Linux en un portátil. Busca cumplir plazos.',
'¿Quién merece más prioridad? No la más importante para ti, sino la que se repite más a menudo. Esa regla se llama **rate monotonic**. Está demostrado que, si las tareas son periódicas, independientes y con plazo igual a su periodo, ningún otro orden fijo cumple donde ella falla.']},
{t:'¿Cabe todo?',p:[
'La primera cuenta es la **utilización**: suma de tiempo de ejecución entre periodo. Si pasa de 1, es imposible. Si es menor, quizá.',
'La respuesta exacta sale de pensar en el peor momento, cuando todas las tareas se activan a la vez. Una tarea tarda lo suyo más todas las veces que la interrumpen las prioritarias mientras tanto. Como al tardar más la interrumpen más, se calcula repitiendo hasta que el número deja de crecer.']},
{t:'El recurso compartido',p:[
'Una tarea lenta, de prioridad baja, tiene tomado el cerrojo del bus. La de prioridad alta lo necesita y espera. Hasta aquí es normal. Entonces se activa una tercera, de prioridad media, que no usa el bus. Expulsa a la baja, y la alta queda esperando a la media. Es la **inversión de prioridades**.',
'Le ocurrió a la sonda Mars Pathfinder en 1997. Se reiniciaba sola en Marte hasta que activaron desde la Tierra la solución: la **herencia de prioridad**. Mientras la baja tenga el cerrojo que espera la alta, corre con la prioridad de la alta, termina pronto y lo suelta.',
{lista:['Mantén los cerrojos el menor tiempo posible.','Haz interrupciones muy cortas: anotan y despiertan a una tarea.','Evita reservar memoria mientras el sistema funciona. Puede tardar un tiempo impredecible o fallar.']},
{figura:'<svg viewBox="0 0 560 274" role="img" aria-label="Dos cronogramas: sin herencia la tarea alta espera a la media; con herencia espera solo a que la baja suelte el cerrojo"><text x="110" y="20" fill="#49645f">Sin herencia</text><text x="100" y="50" text-anchor="end" fill="#10312b">Alta</text><path d="M110 58L542 58" stroke="#8fa8a0" stroke-width="1" fill="none"/><rect x="182" y="32" width="35" height="25" rx="3" fill="#103b34"/><rect x="470" y="32" width="71" height="25" rx="3" fill="#103b34"/><path d="M218 45L468 45" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="344" y="39" text-anchor="middle" fill="#aa491d">espera</text><text x="100" y="84" text-anchor="end" fill="#10312b">Media</text><path d="M110 92L542 92" stroke="#8fa8a0" stroke-width="1" fill="none"/><rect x="254" y="66" width="179" height="25" rx="3" fill="#8fa8a0"/><text x="100" y="118" text-anchor="end" fill="#10312b">Baja</text><path d="M110 126L542 126" stroke="#8fa8a0" stroke-width="1" fill="none"/><rect x="110" y="100" width="71" height="25" rx="3" fill="#b4edcf"/><rect x="218" y="100" width="35" height="25" rx="3" fill="#b4edcf"/><rect x="434" y="100" width="35" height="25" rx="3" fill="#b4edcf"/><text x="110" y="160" fill="#49645f">Con herencia</text><text x="100" y="190" text-anchor="end" fill="#10312b">Alta</text><path d="M110 198L542 198" stroke="#8fa8a0" stroke-width="1" fill="none"/><rect x="182" y="172" width="35" height="25" rx="3" fill="#103b34"/><rect x="290" y="172" width="71" height="25" rx="3" fill="#103b34"/><path d="M218 185L288 185" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="254" y="179" text-anchor="middle" fill="#aa491d">espera</text><text x="100" y="224" text-anchor="end" fill="#10312b">Media</text><path d="M110 232L542 232" stroke="#8fa8a0" stroke-width="1" fill="none"/><rect x="362" y="206" width="179" height="25" rx="3" fill="#8fa8a0"/><text x="100" y="258" text-anchor="end" fill="#10312b">Baja</text><path d="M110 266L542 266" stroke="#8fa8a0" stroke-width="1" fill="none"/><rect x="110" y="240" width="71" height="25" rx="3" fill="#b4edcf"/><rect x="218" y="240" width="71" height="25" rx="3" fill="#b4edcf"/></svg>',pie:'La tarea baja tiene el cerrojo que pide la alta. Con herencia, la media se activa igual, pero no puede colarse.'}]}
],
formal:[
{n:'Utilización',f:'U = C_{1}/T_{1} + C_{2}/T_{2} + … + C_{n}/T_{n}',d:'C es el peor tiempo de ejecución y T el periodo.'},
{n:'Prueba rápida',f:'U ≤ n·(2^{1/n} − 1)',d:'Si se cumple, hay garantía con rate monotonic. Vale 0,828 para 2 tareas, 0,780 para 3 y tiende a 0,693. Si no se cumple, hay que hacer la prueba exacta.'},
{n:'Tiempo de respuesta',f:'R_{i} = C_{i} + Σ ⌈R_{i}/T_{j}⌉ · C_{j}',d:'La suma recorre las tareas más prioritarias. Se repite desde R = C_{i} hasta que no cambia. Cumple si R_{i} ≤ T_{i}.'},
{n:'Con bloqueo',f:'R_{i} = C_{i} + B_{i} + Σ ⌈R_{i}/T_{j}⌉ · C_{j}',d:'B es lo máximo que puede retenerla una tarea menos prioritaria con un cerrojo.'}],
ejemplo:{t:'Tres tareas de un robot',p:[
'Control: 2 ms cada 10. Sensores: 4 ms cada 20. Telemetría: 10 ms cada 50.',
{pasos:[
['Utilización','0,2 + 0,2 + 0,2 = 0,6. Menor que 0,780, así que cabe con garantía.'],
['Respuesta del control','2 ms. Nadie la interrumpe.'],
['Respuesta de los sensores','4 + 2 = 6 ms.'],
['Telemetría, primer cálculo','10 + 2 + 4 = 16.'],
['Segundo','En 16 ms el control entra dos veces: 10 + 4 + 4 = 18.'],
['Tercero','En 18 ms sigue entrando dos: 18. Ya no cambia.']]}],
traza:{cab:['Tarea','C','T','Prioridad','Peor respuesta','¿Cumple?'],filas:[['Control','2','10','Alta','2','Sí'],['Sensores','4','20','Media','6','Sí'],['Telemetría','10','50','Baja','18','Sí']]},
fin:['En un bucle por turnos sin expulsión, el control podría esperar 14 ms a que acaben las otras dos y se saltaría un periodo. Con la misma carga, el orden decide.']},
codigo:[{t:'Simulador de planificación',p:['Se compara el cálculo del peor caso con una simulación milisegundo a milisegundo. Después se cambia el orden de prioridades.'],
src:String.raw`def respuesta(tareas):
    """tareas = [(nombre, C, T)] de mayor a menor prioridad"""
    res = {}
    for i, (nombre, c, t) in enumerate(tareas):
        r = c
        while True:
            nuevo = c + sum(-(-r // tj) * cj for _, cj, tj in tareas[:i])
            if nuevo == r or nuevo > t:
                break
            r = nuevo
        res[nombre] = nuevo
    return res

def simular(tareas, fin=200):
    pendiente = {n: 0 for n, _, _ in tareas}
    llegada, peor, fallos, linea = {}, {n: 0 for n, _, _ in tareas}, 0, ""
    for ms in range(fin):
        for n, c, t in tareas:
            if ms % t == 0:
                if pendiente[n] > 0:
                    fallos += 1           # aún no había acabado la vez anterior
                    peor[n] = max(peor[n], ms - llegada[n])
                pendiente[n], llegada[n] = c, ms
        activa = next((n for n, _, _ in tareas if pendiente[n] > 0), None)
        linea += activa[0] if activa else "."
        if activa:
            pendiente[activa] -= 1
            if pendiente[activa] == 0:
                peor[activa] = max(peor[activa], ms + 1 - llegada[activa])
    return peor, fallos, linea[:60]

control, sensores, telemetria = ("Control", 2, 10), ("Sensores", 4, 20), ("Telemetría", 10, 50)
for titulo, orden in (("más frecuente primero", [control, sensores, telemetria]),
                      ("telemetría primero", [telemetria, sensores, control])):
    print(titulo)
    print("  utilización", round(sum(c / t for _, c, t in orden), 2))
    print("  calculado", respuesta(orden))
    peor, fallos, linea = simular(orden)
    print("  simulado ", peor, "plazos perdidos:", fallos)
    print("  " + linea)`,
observa:['La utilización es la misma en los dos órdenes. En el segundo, el control pierde plazos aunque el procesador esté libre el 40 % del tiempo.','Cuando el cálculo pasa del periodo se detiene: basta para saber que no cumple. La simulación marca 10 porque da por perdida la vez anterior al llegar la siguiente.']}],
ejercicios:[
{p:'Dos tareas: 3 ms cada 12 y 5 ms cada 20. ¿Cuál es la utilización?',r:0.5,tol:0.001,pista:'0,25 + 0,25.',sol:'3/12 + 5/20 = 0,5.',py:'print(3/12+5/20)'},
{p:'La tarea alta es (1 ms, cada 4) y la baja tiene C = 5. ¿Cuál es el peor tiempo de respuesta de la baja?',r:7,u:'ms',pista:'Empieza con 5 y cuenta activaciones.',sol:'5 → 5 + 2 = 7 → 5 + 2 = 7. En 7 ms la alta entra dos veces.',py:'r=5\nfor _ in range(10): r=5+-(-r//4)*1\nprint(r)'},
{p:'Un control debe actuar cada 5 ms y puede variar ±0,4 ms. ¿Qué porcentaje del periodo es esa variación hacia un lado?',r:8,u:'%',pista:'0,4 / 5.',sol:'8 %. Si el control supone 5 ms exactos, ese error entra en su derivada.',py:'print(round(0.4/5*100,3))'}],
reto:{t:'¿Se cumplen los plazos?',p:['Completa `respuestas(tareas)`. Recibe una lista de `(C, T)` de mayor a menor prioridad. Devuelve la lista de peores tiempos de respuesta. Si alguno supera su periodo, devuelve `None`.'],
plantilla:String.raw`def respuestas(tareas):
    res = []
    for i, (c, t) in enumerate(tareas):
        r = c
        # Repite hasta que r no cambie o supere t
        res.append(r)
    return res`,
solucion:String.raw`def respuestas(tareas):
    res = []
    for i, (c, t) in enumerate(tareas):
        r = c
        while True:
            nuevo = c + sum(-(-r // tj) * cj for cj, tj in tareas[:i])
            if nuevo > t:
                return None
            if nuevo == r:
                break
            r = nuevo
        res.append(r)
    return res`,
casos:[['respuestas([(2, 10), (4, 20), (10, 50)])','[2, 6, 18]'],['respuestas([(3, 5), (3, 8)])','None'],['respuestas([(1, 4), (2, 6), (3, 12)])','[1, 3, 10]'],['respuestas([])','[]'],['respuestas([(5, 5)])','[5]'],['respuestas([(2, 4), (4, 8)])','[2, 8]']],
comentario:'`-(-r // t)` redondea hacia arriba con enteros. El último caso llega a una utilización del 100 % y cumple, porque un periodo es múltiplo del otro.'},
practica:['Mide el tiempo de ejecución con un osciloscopio o un analizador: pon una patilla a 1 al entrar en la tarea y a 0 al salir. El peor caso aparece con datos raros, así que provócalos.','Linux con las opciones de tiempo real reduce mucho los retrasos y sirve para plazos de milisegundos. Para microsegundos se delega en un microcontrolador.','Un temporizador vigilante reinicia el chip si nadie lo «alimenta» a tiempo. Aliméntalo solo cuando todas las tareas hayan dado señales de vida.'],
errores:[
['Confundir tiempo real con rapidez','Un control de temperatura con plazo de un segundo es tiempo real si ese segundo se garantiza.'],
['Dar prioridad a la tarea «importante» y lenta','Bloquea a las frecuentes y se pierden plazos.'],
['Fiarse de la media','El fallo ocurre en el peor caso, y quizá una vez al mes.'],
['Trabajar dentro de la interrupción','Mientras dura, el resto espera.']],
test:[
['¿Qué caracteriza a un plazo estricto?',['Que incumplirlo es un fallo','Que dura menos de un milisegundo','Que conviene cumplirlo casi siempre'],0,'Puede ser largo, pero hay que garantizarlo.'],
['En rate monotonic, ¿quién va primero?',['La tarea de menor periodo','La tarea más importante para el usuario','La tarea que dura menos'],0,'La que se repite más a menudo.'],
['La utilización sale 1,1. ¿Qué concluyes?',['No caben en ese procesador','Hay que subir una prioridad','Funcionará si hay suerte'],0,'Se pide más tiempo del que existe.'],
['¿Qué corrige la herencia de prioridad?',['Que una tarea alta espere a una media ajena','Que una tarea baja no llegue a ejecutarse','Que dos tareas se bloqueen entre sí'],0,'La tarea que tiene el cerrojo corre con prioridad alta hasta soltarlo.'],
['Una tarea tarda de media 1 ms y a veces 200. ¿Sirve para un plazo estricto de 10?',['Sí, la media cabe de sobra','No, el peor caso incumple','Sí, si tiene prioridad alta'],1,'El peor caso incumple.']],
fuentes:[['FreeRTOS · Mastering the FreeRTOS Real Time Kernel (inglés, PDF)','https://en.freertos.org/Documentation/Mastering-the-FreeRTOS-Real-Time-Kernel.v1.0.pdf'],['AWS · Conceptos del núcleo de FreeRTOS (inglés)','https://docs.aws.amazon.com/freertos/latest/userguide/dev-guide-freertos-kernel.html'],['Wikipedia · Rate-monotonic scheduling (inglés)','https://en.wikipedia.org/wiki/Rate-monotonic_scheduling']]
})

ampliar('23.07',{
minutos:70,
clave:'Un control PID mira la diferencia entre lo que quieres y lo que hay. Corrige según su tamaño de ahora, lo que se ha acumulado y lo deprisa que cambia. Con esas tres cuentas funcionan desde un horno hasta un dron.',
objetivos:['Explicar qué aporta cada uno de los tres términos.','Calcular a mano un paso de control.','Evitar la saturación de la integral y el salto de la derivada.','Ajustar las ganancias con un método ordenado.'],
requiere:['02.07','02.08','23.03','23.04'],
abre:['23.08','23.10'],
desarrollo:[
{t:'La ducha y el error',p:[
'Abres la ducha y sale fría. Giras el mando hacia el calor, esperas, te quemas y lo giras al revés. Haces **control en lazo cerrado**: mides, comparas con lo que quieres y corriges. En lazo abierto pondrías el mando en una marca y confiarías.',
'La diferencia entre la **consigna** (38 grados) y la medida es el **error**. El controlador lo convierte en una acción: potencia, ángulo o caudal.']},
{t:'Tres correcciones',p:[
{lista:['**Proporcional (P):** acción según el error actual. Lejos, mucha. Cerca, poca.','**Integral (I):** acción según el error acumulado. Si queda una diferencia pequeña y constante, sigue creciendo hasta eliminarla.','**Derivativa (D):** acción según la velocidad de cambio. Si te acercas muy deprisa, frena.']},
'Solo con P, un dron que intenta mantenerse a 10 metros se queda algo por debajo. Necesita empuje para no caer, y con P el empuje solo existe si hay error. La parte integral aprende cuánto hace falta para sostenerse.',
'Solo con P e I puede pasarse y oscilar, porque sigue empujando hasta que cruza la consigna. La derivada anticipa y amortigua.',
{figura:'<svg viewBox="0 0 560 238" role="img" aria-label="Altura de un dron con control P, PD y PID: P oscila, PD queda por debajo de la consigna y PID llega a 10 metros"><path d="M50 14V205H500" fill="none" stroke="#8fa8a0" stroke-width="2"/><path d="M50 75L494 75" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="43" y="80" text-anchor="end" fill="#49645f">10</text><text x="43" y="210" text-anchor="end" fill="#49645f">0</text><path d="M272 14L272 205" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="5 5" fill="none"/><text x="278" y="26" fill="#49645f">viento</text><path d="M50 204.9L54.4 200.3L58.9 188.6L63.3 170.3L67.8 145.8L72.2 116.3L76.6 86.7L81.1 63.5L85.5 48.9L90 42.4L94.4 43.5L98.8 51.6L103.3 66.3L107.7 86.8L112.2 110.3L116.6 131.4L121 145.7L125.5 151.7L129.9 149.8L134.4 140.8L138.8 125.4L143.2 107L147.7 89.9L152.1 77.7L156.6 72.6L161 75L165.4 84.1L169.9 97.5L174.3 112L178.8 124.4L183.2 132.1L187.6 133.7L192.1 129.3L196.5 120.4L201 109.1L205.4 98.1L209.8 89.8L214.3 85.8L218.7 86.7L223.2 91.9L227.6 100.1L232 109.1L236.5 117.1L240.9 122.2L245.4 123.6L249.8 121.3L254.2 116L258.7 109L263.1 102.1L267.6 96.6L272 93.9L276.4 95.4L280.9 101.5L285.3 110.5L289.8 120.2L294.2 128.4L298.6 133.5L303.1 134.5L307.5 131.5L312 125.5L316.4 118L320.8 110.6L325.3 105.1L329.7 102.5L334.2 103.2L338.6 106.7L343 112.2L347.5 118.2L351.9 123.5L356.4 126.9L360.8 127.8L365.2 126.2L369.7 122.6L374.1 118L378.6 113.3L383 109.7L387.4 107.9L391.9 108.1L396.3 110.1L400.8 113.4L405.2 117.2L409.6 120.6L414.1 122.9L418.5 123.6L423 122.8L427.4 120.6L431.8 117.8L436.3 114.9L440.7 112.5L445.2 111.2L449.6 111.2L454 112.4L458.5 114.4L462.9 116.7L467.4 118.9L471.8 120.4L476.2 121L480.7 120.5L485.1 119.3L489.6 117.5L494 115.8" fill="none" stroke="#8fa8a0" stroke-width="2"/><path d="M50 204.9L54.4 200.3L58.9 188.6L63.3 171.3L67.8 153.4L72.2 138.1L76.6 126.3L81.1 118.1L85.5 112.6L90 109.3L94.4 107.4L98.8 106.5L103.3 106.2L107.7 106.1L112.2 106.2L116.6 106.4L121 106.5L125.5 106.6L129.9 106.7L134.4 106.8L138.8 106.8L143.2 106.8L147.7 106.8L152.1 106.9L156.6 106.9L161 106.9L165.4 106.9L169.9 106.9L174.3 106.9L178.8 106.9L183.2 106.9L187.6 106.9L192.1 106.9L196.5 106.9L201 106.9L205.4 106.8L209.8 106.8L214.3 106.8L218.7 106.8L223.2 106.8L227.6 106.8L232 106.8L236.5 106.8L240.9 106.8L245.4 106.8L249.8 106.8L254.2 106.8L258.7 106.9L263.1 106.9L267.6 106.9L272 106.9L276.4 107.9L280.9 109.8L285.3 111.7L289.8 113.3L294.2 114.5L298.6 115.4L303.1 116L307.5 116.3L312 116.5L316.4 116.6L320.8 116.7L325.3 116.7L329.7 116.7L334.2 116.7L338.6 116.6L343 116.6L347.5 116.6L351.9 116.6L356.4 116.6L360.8 116.6L365.2 116.6L369.7 116.6L374.1 116.6L378.6 116.6L383 116.6L387.4 116.6L391.9 116.6L396.3 116.6L400.8 116.6L405.2 116.6L409.6 116.6L414.1 116.6L418.5 116.6L423 116.6L427.4 116.6L431.8 116.6L436.3 116.6L440.7 116.6L445.2 116.6L449.6 116.6L454 116.6L458.5 116.6L462.9 116.6L467.4 116.6L471.8 116.6L476.2 116.6L480.7 116.6L485.1 116.6L489.6 116.6L494 116.6" fill="none" stroke="#aa491d" stroke-width="3"/><path d="M50 204.9L54.4 200.3L58.9 188.6L63.3 171.6L67.8 153.4L72.2 136.4L76.6 121.4L81.1 108.9L85.5 98.6L90 90.4L94.4 84L98.8 79.1L103.3 75.4L107.7 72.8L112.2 71L116.6 69.8L121 69.1L125.5 68.7L129.9 68.7L134.4 68.9L138.8 69.1L143.2 69.5L147.7 70L152.1 70.4L156.6 70.9L161 71.4L165.4 71.8L169.9 72.2L174.3 72.6L178.8 72.9L183.2 73.2L187.6 73.5L192.1 73.7L196.5 73.9L201 74.1L205.4 74.3L209.8 74.4L214.3 74.5L218.7 74.6L223.2 74.7L227.6 74.8L232 74.8L236.5 74.9L240.9 74.9L245.4 74.9L249.8 74.9L254.2 75L258.7 75L263.1 75L267.6 75L272 75L276.4 76L280.9 77.8L285.3 79.4L289.8 80.8L294.2 81.8L298.6 82.4L303.1 82.6L307.5 82.6L312 82.3L316.4 82L320.8 81.5L325.3 81L329.7 80.4L334.2 79.8L338.6 79.3L343 78.8L347.5 78.3L351.9 77.9L356.4 77.5L360.8 77.1L365.2 76.8L369.7 76.5L374.1 76.2L378.6 76L383 75.8L387.4 75.7L391.9 75.6L396.3 75.4L400.8 75.4L405.2 75.3L409.6 75.2L414.1 75.2L418.5 75.1L423 75.1L427.4 75.1L431.8 75L436.3 75L440.7 75L445.2 75L449.6 75L454 75L458.5 75L462.9 75L467.4 75L471.8 75L476.2 75L480.7 75L485.1 75L489.6 75L494 75" fill="none" stroke="#0e6e62" stroke-width="3"/><text x="502" y="76" fill="#0e6e62">PID</text><text x="502" y="125.6" fill="#aa491d">PD</text><text x="92.5" y="34" text-anchor="middle" fill="#49645f">P</text><text x="275" y="228" text-anchor="middle" fill="#49645f">segundos</text><text x="50" y="228" text-anchor="middle" fill="#49645f">0</text><text x="494" y="228" text-anchor="middle" fill="#49645f">24</text></svg>',pie:'Salida del modelo de esta ficha, con la consigna en 10 m. A los 12 s llega una corriente descendente y solo el PID se recupera.'}]},
{t:'Lo que falta en la fórmula del libro',p:[
{tabla:{cab:['Problema','Qué ocurre','Solución'],filas:[['Saturación de la integral','El motor ya está al máximo y la integral sigue creciendo. Luego tarda en vaciarse y se pasa de largo','Dejar de acumular mientras la salida esté al límite'],['Salto de la derivada','Cambias la consigna y el error salta de golpe','Derivar la medida, no el error'],['Ruido','La derivada amplifica cada temblor','Filtrar antes la medida'],['Periodo irregular','Las cuentas suponen un dt que no se cumple','Ejecutarlo en una tarea periódica']]}}]},
{t:'Ajustar sin adivinar',p:[
{pasos:[['Empieza con I y D a cero','Sube P hasta que responda deprisa y empiece a oscilar un poco.'],['Baja P','A la mitad, más o menos.'],['Añade D','Hasta que desaparezca el rebote. Si tiembla, te has pasado o hay ruido.'],['Añade I','Poco a poco, lo justo para eliminar la diferencia que quede.']]},
'Mueve solo una ganancia cada vez y guarda la gráfica. Hazlo primero en simulación. En un sistema real, limita la salida y ten a mano la parada.',
{nota:'El método no sirve igual para todo. Un horno con mucho retraso necesita ganancias prudentes, porque el efecto de lo que haces se ve minutos después.'}]}
],
formal:[
{n:'Ley de control',f:'u = K_{p}·e + K_{i}·∫e dt + K_{d}·de/dt',d:'e = consigna − medida.'},
{n:'Versión por pasos',f:'I ← I + e·dt      D = −(m − m_{anterior})/dt      u = K_{p}·e + K_{i}·I + K_{d}·D',d:'La derivada se toma de la medida, con signo contrario.'},
{n:'Salida limitada',f:'u_{real} = limitar(u, mínimo, máximo)',d:'Si u ≠ u_{real} y el error empuja hacia ese lado, I no se actualiza.'},
{n:'Error residual con solo P',f:'e_{final} = carga / K_{p}',d:'La carga es la acción necesaria para mantenerse. Subir K_{p} lo reduce sin anularlo.'}],
ejemplo:{t:'Un paso de un control de altura',p:[
'Consigna 10 m. La medida anterior era 3 y ahora es 4. dt = 0,1 s. K_{p} = 2, K_{i} = 1, K_{d} = 0,5. El acumulado vale 2.',
{pasos:[
['Error','10 − 4 = 6.'],
['Proporcional','2 × 6 = 12.'],
['Integral','I = 2 + 6 × 0,1 = 2,6. Por 1, 2,6.'],
['Derivada','−(4 − 3) / 0,1 = −10. Por 0,5, −5.'],
['Salida','12 + 2,6 − 5 = 9,6.']]}],
traza:{cab:['Situación','P','I','D','Salida'],filas:[['Lejos y subiendo a 10 m/s','12','2,6','−5','9,6'],['Lejos y quieto','12','2,6','0','14,6'],['A 1 m y subiendo a 10 m/s','2','2,6','−5','−0,4'],['En la consigna y quieto','0','2,6','0','2,6']]},
fin:['En la tercera fila aún falta un metro y el control ya frena. Eso lo hace la derivada.','En la última, el error es cero y la salida no. La integral sostiene el peso.']},
codigo:[{t:'Un dron que mantiene la altura',p:['El modelo tiene gravedad, resistencia del aire y un motor limitado. A los 12 segundos aparece una corriente descendente.'],
src:String.raw`def volar(kp, ki, kd, limitar_integral=True, dt=0.02, segundos=24):
    z = v = integral = 0.0
    anterior, traza, maximo = 0.0, [], 0.0
    for paso in range(int(segundos / dt)):
        t = paso * dt
        e = 10 - z
        d = -(z - anterior) / dt
        anterior = z
        prueba = integral + e * dt
        u = kp * e + ki * prueba + kd * d
        real = max(0.0, min(20.0, u))           # empuje posible, en m/s2
        if real == u or not limitar_integral:
            integral = prueba
        viento = -3.0 if t >= 12 else 0.0
        a = real - 9.8 + viento - 0.3 * v
        v += a * dt
        z += v * dt
        if z < 0:
            z = v = 0.0                         # el suelo
        maximo = max(maximo, z)
        if paso % 100 == 0:
            traza.append(z)
    return traza, maximo, z

pruebas = {
    "P": (4, 0, 0, True),
    "PD": (4, 0, 3, True),
    "PID": (4, 1.5, 3.5, True),
    "PID sin tope": (4, 1.5, 3.5, False),
}
print("altura cada 2 s, consigna 10")
for nombre, (kp, ki, kd, tope) in pruebas.items():
    traza, maximo, final = volar(kp, ki, kd, tope)
    print(f"{nombre:<13}" + " ".join(f"{z:5.1f}" for z in traza) + f" | máximo {maximo:.1f}, final {final:.2f}")`,
observa:['P oscila y PD se estabiliza por debajo de 10. El PID llega a 10 y se recupera del viento.','Sin límite en la integral, el dron se pasa más de la consigna: acumuló error mientras el motor ya daba todo lo que podía.']}],
ejercicios:[
{p:'Consigna 50, medida 44, K_{p} = 1,5. ¿Cuánto vale la parte proporcional?',r:9,pista:'El error es 6.',sol:'1,5 × 6 = 9.',py:'print(1.5*(50-44))'},
{p:'Un dron necesita un empuje de 9,8 para sostenerse. Con solo P y K_{p} = 4, ¿a qué distancia por debajo de la consigna se queda?',r:2.45,tol:0.001,u:'m',pista:'9,8 = 4 · e.',sol:'9,8 / 4 = 2,45 m.',py:'print(9.8/4)'},
{p:'El error es 0,2 constante durante 5 segundos y K_{i} = 3. ¿Cuánto aumenta la salida por la integral?',r:3,pista:'3 · 0,2 · 5.',sol:'La integral crece 1 y la salida 3.',py:'print(round(3*0.2*5,6))'}],
reto:{t:'Un PI con tope',p:['Completa `control(medidas, consigna, kp, ki, dt, tope)`. Para cada medida calcula el error y un acumulado de prueba, integral + error · dt. La salida es kp · error + ki · prueba. Si queda entre 0 y `tope`, acepta el acumulado. Si no, recorta la salida y deja la integral como estaba. Devuelve las salidas redondeadas a 2 decimales.'],
plantilla:String.raw`def control(medidas, consigna, kp, ki, dt, tope):
    integral, res = 0, []
    for m in medidas:
        e = consigna - m
        # Acumulado de prueba, salida y recorte
        res.append(0)
    return res`,
solucion:String.raw`def control(medidas, consigna, kp, ki, dt, tope):
    integral, res = 0, []
    for m in medidas:
        e = consigna - m
        prueba = integral + e * dt
        u = kp * e + ki * prueba
        if 0 <= u <= tope:
            integral = prueba
        res.append(round(max(0, min(tope, u)), 2))
    return res`,
casos:[['control([8, 9, 10], 10, 2, 1, 1, 100)','[6, 5, 3]'],['control([0, 0, 9], 10, 2, 1, 1, 15)','[15, 15, 3]'],['control([12], 10, 2, 1, 1, 100)','[0]'],['control([], 10, 2, 1, 1, 100)','[]'],['control([10, 10], 10, 5, 5, 1, 10)','[0, 0]']],
comentario:'En el segundo caso los dos primeros pasos están saturados y no acumulan nada. Sin esa regla, la tercera salida sería 15 en vez de 3 y el sistema se pasaría.'},
practica:['Muchos problemas de ajuste son mecánicos. Un sensor suelto o una correa floja no se arreglan con ganancias.','En un dron hay varios PID encadenados: el de posición pide una inclinación, el de inclinación pide una velocidad de giro y el de giro manda a los motores. Se ajustan de dentro afuera.','Pon alarmas: si el error es grande y la salida lleva segundos al máximo, algo se ha roto. Hay que parar, no insistir.'],
errores:[
['Cambiar las tres ganancias a la vez','No sabrás qué cambio ha hecho qué.'],
['Usar mucha derivada con un sensor ruidoso','El motor tiembla y se calienta. Filtra o reduce.'],
['Olvidar reiniciar la integral','Al activar el control de nuevo, aparece un empujón con el acumulado de antes.'],
['Equivocar el signo','El sistema huye de la consigna. Pruébalo con la salida limitada.']],
test:[
['¿Qué término elimina una diferencia constante?',['P','I','D'],1,'Sigue creciendo mientras quede error.'],
['¿Qué término frena al acercarse deprisa?',['P','I','D'],2,'Se opone a la velocidad de cambio.'],
['La salida lleva 10 segundos al máximo. ¿Qué debe hacer la integral?',['Seguir creciendo','Detenerse','Cambiar de signo'],1,'Si no, después tardará en descargarse.'],
['¿Por qué derivar la medida y no el error?',['Para evitar un salto al cambiar la consigna','Para eliminar el error que queda','Para que el ruido no influya'],0,'La medida no puede saltar de golpe. La consigna sí.'],
['El sistema oscila con solo P. ¿Primer paso razonable?',['Bajar P','Añadir mucha I','Quitar el sensor'],0,'Más integral empeoraría la oscilación.']],
fuentes:[['UPM · Improving the Beginner’s PID, copia docente (inglés)','https://www.datsi.fi.upm.es/docencia/DMC/guia_pid/improving-the-beginners-pid-introduction'],['MathWorks · Understanding PID Control, vídeos (inglés)','https://www.mathworks.com/videos/series/understanding-pid-control.html'],['Wikipedia · Controlador PID','https://es.wikipedia.org/wiki/Controlador_PID']]
})

ampliar('23.08',{
minutos:60,
clave:'Un sensor es rápido y se va desviando. Otro es fiable a la larga y ruidoso. Combinarlos da una estimación mejor que cualquiera de los dos, siempre que sepas cuánto fiarte de cada uno en cada momento.',
objetivos:['Explicar por qué se complementan giróscopo y acelerómetro.','Programar un filtro complementario.','Combinar dos medidas según su varianza.','Seguir el ciclo de predecir y corregir de Kalman.'],
requiere:['04.05','23.03','23.07'],
abre:['23.10'],
desarrollo:[
{t:'Dos testigos con defectos distintos',p:[
'¿Cuánto está inclinado tu móvil? Lleva dos sensores que pueden decirlo:',
{tabla:{cab:['Sensor','Qué mide','Bueno en','Malo en'],filas:[['Giróscopo','Velocidad de giro','Movimientos rápidos','Al sumar durante minutos, el error crece'],['Acelerómetro','Aceleración, incluida la gravedad','Saber dónde está abajo si está quieto','Cualquier sacudida lo confunde'],['Magnetómetro','Campo magnético','Rumbo','Hierros y motores cercanos'],['GPS','Posición','No se desvía con el tiempo','Varios metros de error y pocas lecturas']]}},
'El giróscopo exige sumar. Si tiene un error de 0,5 grados por segundo, al cabo de un minuto te has desviado 30. A eso se le llama **deriva**. El acelerómetro no deriva y tiembla sin parar.',
'Los fallos de uno son lentos y los del otro, rápidos. La **fusión** aprovecha esa diferencia.']},
{t:'El filtro complementario',p:[
'En cada paso, avanza el ángulo con el giróscopo y corrígelo un poco hacia lo que dice el acelerómetro. Con un 98 % y un 2 % los movimientos bruscos vienen del primero, y el segundo impide que se escape.',
'Es una línea de código, cabe en cualquier chip y da un resultado sorprendente. Tiene dos límites. El peso es fijo aunque el acelerómetro esté sufriendo una sacudida larga. Y para el rumbo, girar sobre la vertical, el acelerómetro no ayuda: la gravedad no cambia. Ahí hace falta el magnetómetro.',
{figura:'<svg viewBox="0 0 560 238" role="img" aria-label="Ángulo durante un minuto: el giróscopo se separa del valor real, el acelerómetro tiembla y la fusión lo sigue de cerca"><path d="M50 14V205H495" fill="none" stroke="#8fa8a0" stroke-width="2"/><path d="M50 153.6L53.6 97.9L57.3 114L61 100.8L64.6 107.8L68.3 137.7L71.9 102.6L75.5 117L79.2 85.7L82.8 124.7L86.5 76.8L90.2 122.1L93.8 106.9L97.4 76.8L101.1 98.1L104.8 90.2L108.4 88.4L112 70.3L115.7 67.1L119.3 86.9L123 107.4L126.6 83.2L130.3 71.2L133.9 112L137.6 70.3L141.3 90.1L144.9 77.2L148.6 99.3L152.2 69.4L155.8 112.8L159.5 110.3L163.1 96.5L166.8 107.6L170.4 93.6L174.1 113.2L177.8 95.6L181.4 103.6L185 82.2L188.7 111.1L192.3 141L196 104.6L199.7 103.8L203.3 115.2L206.9 134.6L210.6 129.8L214.3 127.2L217.9 113L221.5 154L225.2 136.1L228.8 131.1L232.5 113.8L236.2 111.7L239.8 125.7L243.4 151.1L247.1 166.5L250.8 149.6L254.4 129.9L258 148.2L261.7 122.8L265.4 128.7L269 162.1L272.6 136.9L276.3 144.4L279.9 145L283.6 183.7L287.3 136.8L290.9 161L294.5 132.1L298.2 135.3L301.9 160.6L305.5 152.3L309.1 174.7L312.8 160.8L316.4 157.2L320.1 178.2L323.8 136.6L327.4 168L331.1 159.2L334.7 168.3L338.3 125.4L342 139.3L345.6 117.1L349.3 152.2L352.9 131.4L356.6 114L360.3 137.3L363.9 114.8L367.6 129.2L371.2 115.8L374.8 105.2L378.5 104L382.1 116.9L385.8 95.4L389.4 86.1L393.1 130.4L396.8 82.8L400.4 116.1L404.1 131.7L407.7 125.7L411.3 76.7L415 108.5L418.6 90.6L422.3 71.4L425.9 101.1L429.6 71L433.3 97.5L436.9 120.8L440.6 118.2L444.2 103.8L447.8 115.6L451.5 117.8L455.1 96.9L458.8 107.4L462.4 106.8L466.1 108.5L469.8 87.2L473.4 75.4L477.1 87.5L480.7 88.3L484.3 110.9L488 104.1" fill="none" stroke="#c9d6d1" stroke-width="1.5"/><path d="M50 125L53.6 122.8L57.3 120.6L61 118.4L64.6 116.2L68.3 114.1L71.9 112L75.5 110L79.2 108.1L82.8 106.3L86.5 104.6L90.2 102.9L93.8 101.4L97.4 100L101.1 98.7L104.8 97.6L108.4 96.6L112 95.8L115.7 95.1L119.3 94.5L123 94.1L126.6 93.9L130.3 93.8L133.9 93.9L137.6 94.1L141.3 94.5L144.9 95.1L148.6 95.8L152.2 96.6L155.8 97.6L159.5 98.8L163.1 100L166.8 101.4L170.4 103L174.1 104.6L177.8 106.3L181.4 108.2L185 110.1L188.7 112.1L192.3 114.1L196 116.2L199.7 118.4L203.3 120.6L206.9 122.8L210.6 125L214.3 127.3L217.9 129.5L221.5 131.7L225.2 133.8L228.8 135.9L232.5 138L236.2 140L239.8 141.9L243.4 143.7L247.1 145.5L250.8 147.1L254.4 148.6L258 150L261.7 151.3L265.4 152.4L269 153.4L272.6 154.3L276.3 155L279.9 155.5L283.6 155.9L287.3 156.1L290.9 156.2L294.5 156.1L298.2 155.9L301.9 155.5L305.5 154.9L309.1 154.2L312.8 153.4L316.4 152.4L320.1 151.2L323.8 149.9L327.4 148.5L331.1 147L334.7 145.4L338.3 143.6L342 141.8L345.6 139.9L349.3 137.9L352.9 135.8L356.6 133.7L360.3 131.6L363.9 129.4L367.6 127.1L371.2 124.9L374.8 122.7L378.5 120.5L382.1 118.3L385.8 116.1L389.4 114L393.1 112L396.8 110L400.4 108.1L404.1 106.2L407.7 104.5L411.3 102.9L415 101.4L418.6 100L422.3 98.7L425.9 97.6L429.6 96.6L433.3 95.7L436.9 95L440.6 94.5L444.2 94.1L447.8 93.9L451.5 93.8L455.1 93.9L458.8 94.1L462.4 94.5L466.1 95.1L469.8 95.8L473.4 96.7L477.1 97.7L480.7 98.8L484.3 100.1L488 101.5" fill="none" stroke="#103b34" stroke-width="2"/><path d="M50 124.3L53.6 121.5L57.3 118.6L61 115.8L64.6 113L68.3 110.2L71.9 107.5L75.5 104.8L79.2 102.3L82.8 99.8L86.5 97.4L90.2 95.1L93.8 93L97.4 90.9L101.1 89L104.8 87.2L108.4 85.6L112 84.1L115.7 82.7L119.3 81.5L123 80.5L126.6 79.6L130.3 78.9L133.9 78.3L137.6 77.9L141.3 77.6L144.9 77.5L148.6 77.6L152.2 77.8L155.8 78.1L159.5 78.6L163.1 79.2L166.8 80L170.4 80.9L174.1 81.8L177.8 82.9L181.4 84.1L185 85.4L188.7 86.7L192.3 88.1L196 89.6L199.7 91.1L203.3 92.6L206.9 94.2L210.6 95.8L214.3 97.4L217.9 98.9L221.5 100.5L225.2 102L228.8 103.4L232.5 104.9L236.2 106.2L239.8 107.5L243.4 108.6L247.1 109.7L250.8 110.7L254.4 111.6L258 112.3L261.7 112.9L265.4 113.4L269 113.8L272.6 114L276.3 114L279.9 113.9L283.6 113.6L287.3 113.2L290.9 112.6L294.5 111.9L298.2 111L301.9 110L305.5 108.8L309.1 107.4L312.8 105.9L316.4 104.3L320.1 102.5L323.8 100.5L327.4 98.5L331.1 96.3L334.7 94L338.3 91.6L342 89.2L345.6 86.6L349.3 83.9L352.9 81.2L356.6 78.5L360.3 75.7L363.9 72.8L367.6 69.9L371.2 67.1L374.8 64.2L378.5 61.3L382.1 58.5L385.8 55.7L389.4 52.9L393.1 50.2L396.8 47.6L400.4 45L404.1 42.5L407.7 40.2L411.3 37.9L415 35.7L418.6 33.7L422.3 31.8L425.9 30L429.6 28.3L433.3 26.8L436.9 25.5L440.6 24.3L444.2 23.3L447.8 22.4L451.5 21.7L455.1 21.1L458.8 20.7L462.4 20.4L466.1 20.3L469.8 20.4L473.4 20.6L477.1 21L480.7 21.5L484.3 22.1L488 22.8" fill="none" stroke="#aa491d" stroke-width="2.5"/><path d="M50 125.8L53.6 121.7L57.3 118.6L61 115L64.6 112L68.3 110.6L71.9 107.6L75.5 105.6L79.2 102.2L82.8 100.9L86.5 97.5L90.2 96.5L93.8 95L97.4 92.1L101.1 90.6L104.8 88.9L108.4 87.3L112 85L115.7 82.9L119.3 81.9L123 82.2L126.6 81.4L130.3 80.2L133.9 81.3L137.6 80.3L141.3 80.6L144.9 80.3L148.6 81.3L152.2 80.9L155.8 82.8L159.5 84.7L163.1 85.9L166.8 87.7L170.4 88.8L174.1 90.9L177.8 92.2L181.4 93.9L185 94.5L188.7 96.6L192.3 100.2L196 101.8L199.7 103.3L203.3 105.4L206.9 108.3L210.6 110.9L214.3 113.2L217.9 114.7L221.5 118.1L225.2 120.5L228.8 122.4L232.5 123.3L236.2 124L239.8 125.3L243.4 127.7L247.1 130.6L250.8 132.5L254.4 133.2L258 134.7L261.7 134.7L265.4 134.8L269 136.5L272.6 136.7L276.3 137.2L279.9 137.5L283.6 139.5L287.3 139L290.9 139.5L294.5 138.5L298.2 137.5L301.9 137.6L305.5 137.2L309.1 137.8L312.8 137.5L316.4 136.9L320.1 137.3L323.8 135.4L327.4 135.1L331.1 134.3L334.7 133.8L338.3 131.1L342 129.1L345.6 126.1L349.3 124.9L352.9 122.6L356.6 119.6L360.3 117.8L363.9 115L367.6 112.9L371.2 110.3L374.8 107.4L378.5 104.5L382.1 102.4L385.8 99.4L389.4 96.1L393.1 95.2L396.8 92.1L400.4 90.9L404.1 90.6L407.7 90L411.3 87.2L415 86.2L418.6 84.5L422.3 82L425.9 81.3L429.6 79.2L433.3 78.7L436.9 79.5L440.6 80.3L444.2 80.5L447.8 81.4L451.5 82.6L455.1 82.7L458.8 83.6L462.4 84.5L466.1 85.6L469.8 85.8L473.4 85.5L477.1 85.9L480.7 86.5L484.3 88.3L488 89.8" fill="none" stroke="#0e6e62" stroke-width="2.5"/><text x="500" y="27.8" fill="#aa491d">giro</text><text x="500" y="88.8" fill="#0e6e62">fusión</text><text x="500" y="119.5" fill="#103b34">real</text><text x="60" y="28" fill="#49645f">gris: acelerómetro</text><text x="272" y="228" text-anchor="middle" fill="#49645f">un minuto</text></svg>',pie:'Datos simulados con una deriva de 0,5 grados por segundo. Aquí la corrección es del 5 % en cada medida, dos por segundo.'}]},
{t:'¿Cuánto me fío de cada uno?',p:[
'Dos relojes de estación dicen 10:00 y 10:12. Sabes que el primero suele fallar 2 minutos y el segundo, 1. La mejor estimación no es el punto medio: queda más cerca del segundo.',
'La fiabilidad se expresa con la **varianza**, el cuadrado de la desviación típica. Cada medida pesa según el inverso de la suya. Además, la varianza del resultado es menor que la de cualquiera de las dos. Incluso un mal testigo aporta algo si es independiente y conoces su error.']},
{t:'Kalman: predecir y corregir',p:[
'El **filtro de Kalman** repite esa combinación en el tiempo. Mantiene una estimación y su varianza:',
{pasos:[['Predecir','Avanza la estimación con lo que sabes del movimiento. La incertidumbre aumenta.'],['Medir','Llega un dato con su propia incertidumbre.'],['Corregir','Mezcla los dos según su fiabilidad. La incertidumbre baja.']]},
'La fracción que se acepta de la medida es la **ganancia**. Se recalcula sola. Si dejas de recibir GPS en un túnel, la varianza crece paso a paso. Al salir, la primera lectura recibe mucho peso.',
{nota:'El filtro cree lo que le digas sobre el ruido. Si aseguras que un sensor es perfecto, le hará caso aunque falle. Rechaza las medidas imposibles antes de mezclarlas.'}]}
],
formal:[
{n:'Filtro complementario',f:'θ ← α·(θ + ω·dt) + (1 − α)·θ_{acel}',d:'ω es la lectura del giróscopo. α suele estar entre 0,95 y 0,99.'},
{n:'Constante de tiempo',f:'τ = α·dt / (1 − α)',d:'Con α = 0,98 y dt = 0,01 s, τ ≈ 0,5 s. Los cambios más lentos que τ los decide el acelerómetro.'},
{n:'Combinar dos medidas',f:'K = P / (P + R)      x\' = x + K·(z − x)      P\' = (1 − K)·P',d:'P es la varianza de la estimación x y R la de la medida z.'},
{n:'Predicción',f:'x ← x + v·dt      P ← P + Q',d:'Q representa lo que tu modelo no sabe. Si es 0, el filtro acaba ignorando las medidas.'},
{n:'Ángulo con el acelerómetro',f:'θ = atan2(a_{x}, a_{z})',d:'Válido si la única aceleración es la gravedad. El signo depende de cómo esté montado el sensor.'}],
ejemplo:{t:'Dos medidas de una altura',p:[
'La estimación actual es 10 m con varianza 4 (dos metros de desviación). Llega un láser que dice 12 m con varianza 1.',
{pasos:[
['Ganancia','K = 4 / (4 + 1) = 0,8.'],
['Nueva altura','10 + 0,8 × (12 − 10) = 11,6 m.'],
['Nueva varianza','(1 − 0,8) × 4 = 0,8. Es menor que 1.']]}],
traza:{cab:['Medida','Varianza','K','Estimación','Varianza final'],filas:[['12 (láser)','1','0,8','11,6','0,8'],['12 (igual de buena)','4','0,5','11','2'],['12 (barómetro malo)','36','0,1','10,2','3,6']]},
fin:['El mismo 12 mueve la estimación 1,6, 1 o 0,2 metros según lo fiable que sea. En los tres casos la varianza baja.','Fusionar en otro orden da el mismo resultado final, siempre que las medidas sean independientes.']},
codigo:[{t:'La inclinación de un dron',p:['Se simulan un giróscopo con deriva y un acelerómetro ruidoso. Se compara cada sensor solo con el filtro complementario y con Kalman.'],
src:String.raw`import math

semilla = 11
def normal():
    global semilla
    s = 0.0
    for _ in range(12):
        semilla = (semilla * 16807) % 2147483647
        s += semilla / 2147483647
    return s - 6

dt, n = 0.02, 2000                            # 40 segundos
giro = comp = 0.0
kal, P, Q, R = 0.0, 4.0, 0.01, 25.0
suma = {"giróscopo": 0.0, "acelerómetro": 0.0, "complementario": 0.0, "Kalman": 0.0}
print(" t   real  giróscopo  acelerómetro  complementario  Kalman")
for i in range(1, n + 1):
    t = i * dt
    real = 20 * math.sin(0.5 * t)
    vel = 10 * math.cos(0.5 * t) + 0.5 + 0.3 * normal()     # 0.5 grados/s de deriva
    acel = real + 5 * normal()

    giro += vel * dt
    comp = 0.98 * (comp + vel * dt) + 0.02 * acel

    kal += vel * dt                           # predecir
    P += Q
    K = P / (P + R)                           # corregir
    kal += K * (acel - kal)
    P *= 1 - K

    for nombre, valor in (("giróscopo", giro), ("acelerómetro", acel), ("complementario", comp), ("Kalman", kal)):
        suma[nombre] += (valor - real) ** 2
    if i % 400 == 0:
        print(f"{t:2.0f} {real:6.1f} {giro:10.1f} {acel:13.1f} {comp:15.1f} {kal:7.1f}")

print("error típico:")
for nombre, s in suma.items():
    print(f"  {nombre:<15} {math.sqrt(s / n):5.2f} grados")
print(f"ganancia final de Kalman: {K:.4f}")`,
observa:['El giróscopo se aleja medio grado por segundo. El acelerómetro acierta de media y salta varios grados.','La ganancia de Kalman acaba cerca de 0,02, el mismo peso que se eligió a mano en el otro filtro. Por eso empatan. La ventaja aparece cuando la fiabilidad cambia durante el vuelo.','Ninguno de los dos estima la deriva, así que conservan una parte. En la práctica se añade como segunda variable del filtro.']}],
ejercicios:[
{p:'Un giróscopo quieto marca 0,2 grados por segundo. ¿Cuántos grados se habrá desviado al sumar durante 3 minutos?',r:36,u:'grados',pista:'180 segundos.',sol:'0,2 × 180 = 36.',py:'print(round(0.2*180,6))'},
{p:'Ángulo anterior 10, giro 20 grados/s, dt = 0,01, acelerómetro 12 y α = 0,98. ¿Qué ángulo da el filtro complementario?',r:10.236,tol:0.001,u:'grados',pista:'Primero suma 0,2.',sol:'0,98 × 10,2 + 0,02 × 12 = 10,236.',py:'print(round(0.98*(10+20*0.01)+0.02*12,4))'},
{p:'Estimas 50 con varianza 9 y mides 56 con varianza 3. ¿Cuál es la nueva estimación?',r:54.5,tol:0.001,pista:'K = 9/12.',sol:'50 + 0,75 × 6 = 54,5.',py:'print(50+9/12*6)'}],
reto:{t:'Fusionar varios testigos',p:['Completa `fusionar(medidas)`. Recibe una lista no vacía de `(valor, varianza)` independientes. Cada una pesa 1/varianza. Devuelve `(estimación, varianza)` redondeadas a 3 decimales. La varianza final es 1 entre la suma de pesos.'],
plantilla:String.raw`def fusionar(medidas):
    pesos = [1 / var for _, var in medidas]
    # Media ponderada y varianza resultante
    return 0, 0`,
solucion:String.raw`def fusionar(medidas):
    pesos = [1 / var for _, var in medidas]
    total = sum(pesos)
    x = sum(p * v for p, (v, _) in zip(pesos, medidas)) / total
    return round(x, 3), round(1 / total, 3)`,
casos:[['fusionar([(10, 4), (12, 1)])','(11.6, 0.8)'],['fusionar([(12, 1), (10, 4)])','(11.6, 0.8)'],['fusionar([(5, 2), (7, 2)])','(6, 1)'],['fusionar([(3, 1)])','(3, 1)'],['fusionar([(1, 3), (2, 3), (3, 3)])','(2, 1)'],['fusionar([(0, 1), (100, 99)])','(1, 0.99)']],
comentario:'Es la misma cuenta que el paso de corrección de Kalman, escrita para todas las medidas a la vez. El último caso enseña que un testigo muy malo apenas mueve el resultado.'},
practica:['Muchos módulos traen la fusión hecha y entregan directamente la orientación. Úsalos si te vale su precisión. Aun así hay que calibrarlos y vigilar su estado.','Registra los datos crudos de un vuelo o un paseo y prueba los filtros después, en el ordenador. Ajustar sobre datos repetibles ahorra pruebas y golpes.','Los sensores deben referirse al mismo instante. Un GPS que llega con 200 ms de retraso, mezclado como si fuera de ahora, empeora la estimación.'],
errores:[
['Promediar sin mirar la fiabilidad','El peor sensor estropea al mejor.'],
['Contar dos veces la misma información','Dos barómetros afectados por la misma puerta abierta no son independientes. La varianza sale demasiado optimista.'],
['Fijar Q a cero','El filtro se vuelve sordo a las medidas nuevas.'],
['Mezclar unidades o ejes','Un giróscopo en radianes y un acelerómetro en grados dan un ángulo que casi parece correcto.']],
test:[
['¿Qué defecto tiene el giróscopo?',['Deriva al sumar','No detecta giros rápidos','Le afectan los imanes'],0,'Un pequeño error constante crece con el tiempo.'],
['¿Cuándo falla el acelerómetro como nivel?',['Cuando el aparato acelera','Cuando el aparato gira despacio','Cuando lleva mucho rato parado'],0,'No distingue la gravedad del resto.'],
['La medida tiene mucha más varianza que la estimación. K será…',['Cercana a 0','Cercana a 1','Negativa'],0,'Se le hace poco caso.'],
['En un túnel sin GPS, la varianza de la posición…',['Crece','Baja','No cambia'],0,'Cada predicción añade incertidumbre.'],
['Al combinar dos medidas independientes, la varianza final es…',['menor que la de cada una','la media de las dos','la suma de las dos'],0,'Toda información independiente ayuda.']],
fuentes:[['Kalman Filter · Tutorial en una dimensión (inglés)','https://kalmanfilter.net/kalman1d.html'],['Applied EE · Filtros complementarios (inglés)','https://applied-ee.github.io/embedded/docs/sensor-integration/sensor-fusion-and-filtering/complementary-filters/'],['Universidad Politécnica de Hong Kong · Fusión con Kalman (inglés)','https://www.polyu.edu.hk/aae/AAEVirtualLab/modules/kalman-fusion/more-sensors.html']]
})

ampliar('23.09',{
minutos:60,
clave:'Un dispositivo conectado tiene poca batería, mala cobertura y años de vida por delante. Diseñarlo consiste en enviar poco, aceptar que la red falla y poder actualizarlo cuando ya nadie recuerde dónde está.',
objetivos:['Diseñar temas y mensajes en MQTT.','Elegir el nivel de entrega y tratar duplicados.','Estimar la duración de una batería.','Aplicar las medidas básicas de seguridad de un aparato conectado.'],
requiere:['08.06','19.07','23.02','23.05'],
abre:['24.07','24.08'],
desarrollo:[
{t:'Publicar sin conocer a nadie',p:[
'Tienes cuarenta sensores en un invernadero. Los datos interesan a un panel, a una alarma y a un archivo. Si cada sensor llamara a los tres, añadir un cuarto obligaría a cambiar cuarenta aparatos.',
'Con **MQTT**, cada uno publica en un **tema**, como `invernadero/norte/temperatura`, y un servidor intermedio, el **broker**, lo reparte a quien se haya suscrito. Los sensores no saben quién escucha.',
{lista:['`+` sustituye un nivel: `invernadero/+/temperatura`.','`#` sustituye todo lo que sigue y va al final: `invernadero/#`.']},
'El protocolo es ligero. Mantiene una conexión TCP abierta y la cabecera fija más corta ocupa 2 bytes.']},
{t:'¿Ha llegado?',p:[
{tabla:{cab:['Calidad','Promesa','Para'],filas:[['QoS 0','Como mucho una vez','Temperatura cada minuto'],['QoS 1','Al menos una vez, puede repetirse','Alarmas y contadores con identificador'],['QoS 2','Exactamente una vez, con más mensajes de ida y vuelta','Órdenes que no admiten repetición']]}},
'La promesa vale entre el dispositivo y el broker, o entre el broker y el suscriptor. No garantiza que tu programa haya guardado el dato. Por eso conviene incluir un identificador e ignorar repetidos.',
'Dos detalles resuelven mucho. Un mensaje **retenido** se queda guardado, y quien se suscribe recibe enseguida el último valor. El **testamento** es un mensaje que el broker publica si el dispositivo desaparece sin despedirse. Con los dos se construye un indicador fiable de conectado o desconectado.']},
{t:'La radio se come la batería',p:[
'Un chip dormido gasta microamperios. Con la wifi encendida, cerca de cien miliamperios. La duración depende casi por completo de cuánto tiempo esté despierto.',
'Guarda varias lecturas y envíalas juntas. Conectar cuesta mucho más que mandar unos bytes de más. Si no hay red, almacena los datos y espera cada vez más entre intentos, con una parte aleatoria. Sin ella, cien aparatos que pierden la conexión a la vez vuelven todos en el mismo segundo.',
'Pon la hora de la medida dentro del mensaje. La hora de llegada no sirve si el dato ha esperado dos horas en la memoria.']},
{t:'Seguro durante diez años',p:[
'En 2016 la red Mirai tomó el control de cientos de miles de cámaras y routers probando contraseñas de fábrica. La norma europea EN 303 645 empieza por ahí: nada de contraseñas universales, un canal para comunicar fallos y actualizaciones de software.',
{lista:['Una credencial distinta para cada dispositivo, que se pueda anular.','Conexión cifrada con TLS y comprobación del certificado.','Permisos por tema: el sensor norte solo publica en lo suyo.','Actualizaciones firmadas, con vuelta atrás si la nueva versión no arranca.']},
'El **Reglamento de Ciberresiliencia** de la Unión Europea lo convierte en obligación para los productos con elementos digitales. Desde el 11 de septiembre de 2026 los fabricantes deben notificar vulnerabilidades explotadas e incidentes graves. El grueso de los requisitos se aplica desde el 11 de diciembre de 2027.']}
],
formal:[
{n:'Corriente media',f:'I_{media} = (I_{activo}·t_{activo} + I_{dormido}·t_{dormido}) / T',d:'T es el ciclo completo.'},
{n:'Duración de la batería',f:'horas = capacidad (mAh) / I_{media} (mA)',d:'Resta un 20 o 30 % por el frío, la edad y la autodescarga.'},
{n:'Mensajes al día',f:'dispositivos · 86.400 / intervalo',d:'Sirve para estimar almacenamiento y coste del servicio.'},
{n:'Espera entre intentos',f:'espera = azar(0, mín(tope, base · 2^{intento}))',d:'La parte aleatoria reparte las reconexiones.'}],
ejemplo:{t:'¿Cuánto dura la pila?',p:[
'Batería de 2.500 mAh. Despierto, el dispositivo gasta 80 mA durante 2 segundos. Dormido, 0,02 mA. Envía cada 10 minutos.',
{pasos:[
['Parte activa','80 × 2 / 600 = 0,267 mA.'],
['Parte dormida','Unos 0,02 mA.'],
['Media','0,287 mA.'],
['Duración','2.500 / 0,287 ≈ 8.700 horas, un año en teoría.']]}],
traza:{cab:['Envío cada','Corriente media','Duración teórica'],filas:[['1 minuto','2,69 mA','39 días'],['10 minutos','0,287 mA','363 días'],['1 hora','0,064 mA','1.619 días'],['Siempre conectado','80 mA','31 horas']]},
fin:['De 10 minutos a una hora se multiplica por cuatro y medio. De ahí en adelante manda el consumo dormido y la propia edad de la batería.','Medir cada minuto y enviar cada hora conserva el detalle con un gasto parecido al de la tercera fila, si medir es barato.']},
codigo:[{t:'Un broker en miniatura',p:['Incluye comodines, mensajes retenidos, testamento y duplicados. El suscriptor descarta los repetidos por identificador.'],
src:String.raw`def coincide(filtro, tema):
    f, t = filtro.split("/"), tema.split("/")
    for i, parte in enumerate(f):
        if parte == "#":
            return True
        if i >= len(t) or parte not in ("+", t[i]):
            return False
    return len(f) == len(t)

class Broker:
    def __init__(self):
        self.suscritos, self.retenidos, self.testamentos = [], {}, {}
    def conectar(self, cliente, testamento=None):
        if testamento:
            self.testamentos[cliente] = testamento
    def suscribir(self, filtro, funcion):
        self.suscritos.append((filtro, funcion))
        for tema, m in self.retenidos.items():
            if coincide(filtro, tema):
                funcion(tema, m)
    def publicar(self, tema, mensaje, retener=False, copias=1):
        if retener:
            self.retenidos[tema] = mensaje
        for filtro, funcion in self.suscritos:
            if coincide(filtro, tema):
                for _ in range(copias):          # QoS 1 puede entregar repetidos
                    funcion(tema, mensaje)
    def perder(self, cliente):
        if cliente in self.testamentos:
            self.publicar(*self.testamentos.pop(cliente), retener=True)

broker, vistos, total = Broker(), set(), []

def archivo(tema, m):
    if m["id"] in vistos:
        print("   repetido, se ignora:", m["id"])
        return
    vistos.add(m["id"])
    total.append(m["valor"])
    print("   archivo guarda", tema, m["valor"], "medido a las", m["hora"])

def panel(tema, m):
    print("   panel:", tema.split("/")[1], "está", m)

broker.conectar("norte", ("huerto/norte/estado", "desconectado"))
broker.publicar("huerto/norte/estado", "conectado", retener=True)
print("el panel llega tarde y recibe el valor retenido")
broker.suscribir("huerto/+/estado", panel)
broker.suscribir("huerto/+/temperatura", archivo)

print("lecturas")
broker.publicar("huerto/norte/temperatura", {"id": "n-1", "valor": 21.5, "hora": "10:00"})
broker.publicar("huerto/norte/temperatura", {"id": "n-2", "valor": 21.9, "hora": "10:10"}, copias=2)
print("el sensor se queda sin batería")
broker.perder("norte")
print("guardadas:", len(total), "media:", round(sum(total) / len(total), 2))`,
observa:['El panel recibió el estado aunque se suscribió después. Eso lo hace el mensaje retenido.','Quita la comprobación de `vistos` y la media cambia. Con un contador de dinero o de agua, el error sería una factura.']}],
ejercicios:[
{p:'200 sensores envían un mensaje cada 5 minutos. ¿Cuántos mensajes al día son?',r:57600,u:'mensajes',pista:'288 por sensor.',sol:'200 × 288 = 57.600.',py:'print(200*86400//300)'},
{p:'Un aparato gasta 0,5 mA de media con una batería de 3.000 mAh. ¿Cuántos días dura en teoría?',r:250,u:'días',pista:'Horas entre 24.',sol:'6.000 horas, 250 días.',py:'print(3000/0.5/24)'},
{p:'Con base 2 s, tope 60 s y sin contar el azar, ¿cuál es la espera máxima en el intento 4 (2 · 2^{4})?',r:32,u:'s',pista:'Comprueba el tope.',sol:'32 s. En el intento 5 serían 64 y el tope lo deja en 60.',py:'print(min(60,2*2**4))'}],
reto:{t:'Comodines de MQTT',p:['Completa `coincide(filtro, tema)`. `+` acepta exactamente un nivel cualquiera. `#`, siempre al final, acepta el resto, incluido ningún nivel: `casa/#` coincide también con `casa`. Lo demás debe ser igual.'],
plantilla:String.raw`def coincide(filtro, tema):
    f, t = filtro.split("/"), tema.split("/")
    # Compara nivel a nivel
    return f == t`,
solucion:String.raw`def coincide(filtro, tema):
    f, t = filtro.split("/"), tema.split("/")
    for i, parte in enumerate(f):
        if parte == "#":
            return True
        if i >= len(t) or parte not in ("+", t[i]):
            return False
    return len(f) == len(t)`,
casos:[['coincide("casa/+/temp", "casa/salon/temp")','True'],['coincide("casa/#", "casa/salon/temp")','True'],['coincide("casa/+", "casa/salon/temp")','False'],['coincide("casa/#", "casa")','True'],['coincide("a/b", "a/b/c")','False'],['coincide("a/b/c", "a/b")','False'],['coincide("+", "casa")','True']],
comentario:'Falta una regla del estándar: los temas que empiezan por `$` no coinciden con un filtro que comience por comodín. Los usa el broker para sus propios datos.'},
practica:['Mosquitto es un broker pequeño que funciona en una Raspberry Pi, y Home Assistant lo usa para domótica. Con `mosquitto_sub -v -t "#"` ves pasar todo mientras depuras.','Diseña los temas de lo general a lo concreto y no metas datos variables, como la hora. Después será difícil cambiarlos en aparatos ya instalados.','Piensa en la privacidad. Los horarios de consumo eléctrico dicen cuándo hay alguien en casa. Envía lo necesario y borra lo antiguo.'],
errores:[
['Dejar el broker abierto en Internet sin contraseña','Cualquiera puede leer tus datos y dar órdenes.'],
['Usar la misma clave en todos los aparatos','Quien abra uno los tiene todos.'],
['Reconectar en bucle sin esperar','Agota la batería y satura el servidor cuando vuelve.'],
['No prever la actualización a distancia','Un fallo de seguridad obliga a visitar cada aparato.']],
test:[
['¿Qué hace un broker MQTT?',['Recibe mensajes y los reparte a los suscritos','Guarda todas las medidas para consultarlas','Conecta directamente a los dispositivos'],0,'Desacopla a quien publica de quien escucha.'],
['Con QoS 1 debes estar preparado para…',['mensajes repetidos','mensajes perdidos','mensajes incompletos'],0,'Garantiza al menos una entrega.'],
['¿Para qué sirve el testamento?',['Para avisar si el dispositivo desaparece','Para guardar el último valor de un tema','Para despedirse al apagarlo'],0,'Lo publica el broker cuando la conexión se corta sin despedida.'],
['¿Qué alarga más la batería?',['Encender menos la radio','Acortar el tema','Usar QoS 2'],0,'La transmisión es casi todo el gasto.'],
['¿Por qué incluir la hora de medida?',['El mensaje puede llegar mucho después','El broker los ordena por ella','El protocolo MQTT la exige'],0,'Sin red, el dato espera en la memoria.']],
fuentes:[['OASIS · Estándar MQTT 5.0 (inglés)','https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html'],['ETSI · Seguridad de los dispositivos de consumo, TS 103 645 (inglés, PDF)','https://www.etsi.org/deliver/etsi_ts/103600_103699/103645/03.01.01_60/ts_103645v030101p.pdf'],['Comisión Europea · Productos digitales más seguros, septiembre de 2026 (inglés)','https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en']]
})

ampliar('23.10',{
minutos:70,
clave:'Navegar es responder sin parar a tres preguntas: dónde estoy, por dónde voy y qué mando a los motores. Una cuarta decide si el dron vuelve entero: qué hago cuando algo falla. Todo eso se puede ensayar en simulación antes de despegar.',
objetivos:['Dividir la navegación en estimar, planificar y controlar.','Planificar una ruta que evite zonas prohibidas.','Calcular si queda batería para volver con viento.','Diseñar reacciones a fallos y probarlas en un simulador.'],
requiere:['12.07','23.06','23.07','23.08'],
abre:['24.10'],
desarrollo:[
{t:'Cuatro capas',p:[
{tabla:{cab:['Capa','Pregunta','Repite'],filas:[['Estimación','¿Dónde estoy y a qué velocidad?','Cientos de veces por segundo'],['Control','¿Qué empuje da cada motor?','Cientos de veces por segundo'],['Guiado','¿Hacia qué punto voy ahora?','Unas decenas'],['Planificación','¿Qué ruta completa sigo?','Al empezar y cuando cambia algo']]}},
'Un cuadricóptero solo puede empujar hacia arriba respecto a su propio cuerpo. Para avanzar se inclina, y parte del empuje lo lleva hacia delante. Con la misma potencia pierde sustentación, así que al inclinarse debe empujar más.',
'La estimación viene de la fusión de [[23.08]] y el control, de los PID de [[23.07]]. Aquí toca lo que va encima.']},
{t:'Una ruta por la rejilla',p:[
'Divide el mapa en celdas. Unas están libres y otras no: un edificio, un aeródromo, una zona protegida. El algoritmo **A*** busca el camino más corto. Suma lo recorrido y una estimación de lo que falta, y explora primero lo que promete menos.',
'Engorda los obstáculos antes de buscar. Si el dron mide medio metro y el GPS falla tres, una ruta que roza la pared choca con ella. Después elimina los puntos intermedios de los tramos rectos: menos giros, menos gasto.',
'El guiado persigue cada punto y pasa al siguiente cuando está cerca, por ejemplo a dos metros. Si exiges llegar exactamente, el dron da vueltas alrededor intentando acertar.']},
{t:'El viento decide la vuelta',p:[
'La velocidad de un dron es respecto al aire. Con 8 m/s propios y 5 de viento a favor, avanza a 13. Al volver, a 3. La ida dura dos minutos y la vuelta, nueve. Mirar que quede media batería a mitad de camino es un error clásico.',
'La decisión de volver se toma comparando la energía que queda con la necesaria para regresar desde aquí con el viento medido, más una reserva. Se recalcula todo el tiempo.',
{figura:'<svg viewBox="0 0 560 236" role="img" aria-label="Tiempo de ida y vuelta según el viento: 400, 427, 656 y 1707 segundos con 0, 2, 5 y 7 metros por segundo"><path d="M65 14V205H500" fill="none" stroke="#8fa8a0" stroke-width="2"/><path d="M65 130L500 130" stroke="#aa491d" stroke-width="2" stroke-dasharray="5 5" fill="none"/><path d="M65 165L70.8 165L76.6 165L82.4 164.9L88.2 164.9L94 164.8L99.8 164.8L105.6 164.7L111.4 164.6L117.2 164.5L123 164.4L128.8 164.2L134.6 164.1L140.4 163.9L146.2 163.7L152 163.5L157.8 163.3L163.6 163.1L169.4 162.9L175.2 162.6L181 162.3L186.8 162L192.6 161.7L198.4 161.4L204.2 161L210 160.7L215.8 160.3L221.6 159.9L227.4 159.4L233.2 158.9L239 158.5L244.8 157.9L250.6 157.4L256.4 156.8L262.2 156.2L268 155.5L273.8 154.8L279.6 154.1L285.4 153.3L291.2 152.5L297 151.7L302.8 150.8L308.6 149.8L314.4 148.7L320.2 147.7L326 146.5L331.8 145.2L337.6 143.9L343.4 142.5L349.2 141L355 139.4L360.8 137.6L366.6 135.7L372.4 133.7L378.2 131.5L384 129.1L389.8 126.6L395.6 123.8L401.4 120.7L407.2 117.3L413 113.6L418.8 109.4L424.6 104.8L430.4 99.7L436.2 93.9L442 87.3L447.8 79.8L453.6 71L459.4 60.9L465.2 48.8L471 34.3" fill="none" stroke="#0e6e62" stroke-width="3"/><text x="75" y="122" fill="#aa491d">batería: 750 s</text><circle cx="65" cy="165" r="5" fill="#0e6e62"/><text x="65" y="187" fill="#0e6e62">400 s</text><text x="65" y="225" text-anchor="middle" fill="#49645f">0</text><circle cx="181" cy="162.3" r="5" fill="#0e6e62"/><text x="181" y="184.3" text-anchor="middle" fill="#0e6e62">427 s</text><text x="181" y="225" text-anchor="middle" fill="#49645f">2</text><circle cx="355" cy="139.4" r="5" fill="#0e6e62"/><text x="355" y="161.4" text-anchor="middle" fill="#0e6e62">656 s</text><text x="355" y="225" text-anchor="middle" fill="#49645f">5</text><circle cx="471" cy="34.3" r="5" fill="#aa491d"/><text x="461" y="48.3" text-anchor="end" fill="#aa491d">1.707 s</text><text x="471" y="225" text-anchor="middle" fill="#49645f">7</text><text x="268" y="225" text-anchor="middle" fill="#49645f">viento, m/s</text></svg>',pie:'Ida y vuelta de 1.600 metros por tramo a 8 m/s respecto al aire, como en el ejemplo. El total se dispara al acercarse el viento a la velocidad del dron.'}]},
{t:'¿Y si falla algo?',p:[
{lista:['**Sin enlace con el mando:** esperar unos segundos y volver a casa.','**Batería baja:** volver. Batería crítica: aterrizar donde esté.','**Sin GPS:** no puede volver solo. Mantener altura y avisar, o descender.','**Límite geográfico:** no cruzarlo, aunque la ruta lo pida.']},
'Si ocurren dos cosas a la vez, tiene que haber un orden. Batería crítica gana a volver a casa.',
'En simulación provocas esos fallos gratis. PX4 permite ejecutar el programa real de vuelo en el ordenador con un vehículo simulado (**SITL**), y también usar la placa de vuelo auténtica con sensores simulados (**HITL**).',
{nota:'Para volar de verdad en España hay reglas. En la categoría abierta, AESA indica un máximo de 120 metros sobre el terreno, el dron siempre a la vista y registro de operador si pesa 250 g o más o si lleva cámara, salvo juguetes. Según el dron se exige formación. Consulta también las zonas geográficas antes de cada vuelo.'}]}
],
formal:[
{n:'Función de A*',f:'f(n) = g(n) + h(n)',d:'g es el coste recorrido y h una estimación que nunca exagera lo que falta. En una rejilla de cuatro direcciones vale |Δx| + |Δy|.'},
{n:'Velocidad sobre el suelo',f:'v_{suelo} = v_{aire} + v_{viento}',d:'Suma de vectores. Con viento en contra igual a la velocidad propia, no avanzas.'},
{n:'Ida y vuelta',f:'t = d/(v + w) + d/(v − w)',d:'w es el viento a favor en la ida. Siempre tarda más que sin viento.'},
{n:'Tiempo disponible',f:'t = energía · (1 − reserva) / potencia',d:'50 Wh con 25 % de reserva y 180 W dan 750 segundos.'},
{n:'Empuje al inclinarse',f:'empuje = m·g / cos θ',d:'A 30 grados hace falta un 15 % más para no perder altura.'}],
ejemplo:{t:'¿Puedo ir y volver?',p:[
'El punto está a 1.600 metros. El dron vuela a 8 m/s respecto al aire y tiene 750 segundos útiles. El viento sopla a favor en la ida.',
{pasos:[
['Sin viento','200 + 200 = 400 s.'],
['Viento de 2 m/s','1.600/10 + 1.600/6 = 160 + 267 = 427 s.'],
['Viento de 5 m/s','1.600/13 + 1.600/3 = 123 + 533 = 656 s.'],
['Viento de 7 m/s','1.600/15 + 1.600/1 = 107 + 1.600 = 1.707 s. No vuelve.']]}],
traza:{cab:['Viento','Ida','Vuelta','Total','¿Vuelve?'],filas:[['0','200 s','200 s','400 s','Sí'],['2','160 s','267 s','427 s','Sí'],['5','123 s','533 s','656 s','Sí, justo'],['7','107 s','1.600 s','1.707 s','No']]},
fin:['Con 7 m/s llega al punto en menos tiempo que nunca y con casi toda la batería. Es el peor momento para sentirse tranquilo.','Si puedes elegir, sal contra el viento y vuelve con él.']},
codigo:[{t:'Misión en una rejilla',p:['Se planifica una ruta con A*, se recorre con viento y se vigila la batería. Cada celda mide 100 metros.'],
src:String.raw`import heapq, math

MAPA = ["S....#......",
        ".###.#.####.",
        ".#...#....#.",
        ".#.#####..#.",
        ".#.....#..#.",
        ".#####.##.#.",
        "...#.......M"]
CELDA, VEL = 100, 8.0

def buscar(letra):
    for y, fila in enumerate(MAPA):
        if letra in fila:
            return fila.index(letra), y

def ruta(a, b):
    cola, coste, previo = [(0, a)], {a: 0}, {}
    while cola:
        _, (x, y) = heapq.heappop(cola)
        if (x, y) == b:
            camino = [b]
            while camino[-1] != a:
                camino.append(previo[camino[-1]])
            return camino[::-1], len(coste)
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n = (x + dx, y + dy)
            if 0 <= n[0] < len(MAPA[0]) and 0 <= n[1] < len(MAPA) and MAPA[n[1]][n[0]] != "#":
                g = coste[(x, y)] + 1
                if g < coste.get(n, 10 ** 9):
                    coste[n], previo[n] = g, (x, y)
                    heapq.heappush(cola, (g + abs(n[0] - b[0]) + abs(n[1] - b[1]), n))
    return None, len(coste)

def esquinas(c):
    return [c[0]] + [c[i] for i in range(1, len(c) - 1)
                     if (c[i][0] - c[i-1][0], c[i][1] - c[i-1][1]) != (c[i+1][0] - c[i][0], c[i+1][1] - c[i][1])] + [c[-1]]

def segundos(camino, viento):
    """viento = (este, sur) en m/s; se mantiene el rumbo corrigiendo de lado"""
    total = 0
    for a, b in zip(camino, camino[1:]):
        dx, dy = b[0] - a[0], b[1] - a[1]
        d = math.hypot(dx, dy)
        favor = (viento[0] * dx + viento[1] * dy) / d
        lado = (viento[0] * dy - viento[1] * dx) / d
        if abs(lado) >= VEL:
            return None
        v = math.sqrt(VEL ** 2 - lado ** 2) + favor
        if v <= 0:
            return None
        total += d * CELDA / v
    return total

a, b = buscar("S"), buscar("M")
camino, vistas = ruta(a, b)
if camino is None:
    print("no hay ruta")
else:
    puntos = esquinas(camino)
    print(f"{(len(camino) - 1) * CELDA} m, {vistas} celdas vistas, giros en {puntos[1:-1]}")
    for y, fila in enumerate(MAPA):
        print("  " + "".join("*" if (x, y) in camino and c == "." else c for x, c in enumerate(fila)))
    for viento in ((0, 0), (4, 0), (7, 0), (9, 0)):
        ida, vuelta = segundos(puntos, viento), segundos(puntos[::-1], viento)
        if ida is None or vuelta is None:
            print(f"viento {viento}: el dron no avanza en algún tramo, no despega")
        else:
            print(f"viento {viento}: ida {ida:.1f} s, vuelta {vuelta:.1f} s, {'adelante' if ida + vuelta <= 750 else 'no hay batería para volver'}")`,
observa:['La ruta rodea los bloques aunque en línea recta el destino esté cerca.','Pon otro `#` en la última fila, justo antes de la M, y uno encima de ella para cerrar el paso. El programa debe decir que no hay ruta en vez de inventar una.']}],
ejercicios:[
{p:'Un dron vuela a 10 m/s y el viento en contra es de 4. ¿Cuántos segundos tarda en recorrer 900 metros?',r:150,u:'s',pista:'Avanza a 6 m/s.',sol:'900 / 6 = 150 s.',py:'print(900/(10-4))'},
{p:'Batería de 60 Wh, reserva del 30 % y consumo de 200 W. ¿Cuántos segundos útiles hay?',r:756,u:'s',pista:'42 Wh entre 200 W, en horas.',sol:'0,21 h × 3.600 = 756 s.',py:'print(round(60*0.7/200*3600))'},
{p:'En una rejilla de cuatro direcciones, ¿cuánto vale la estimación h entre (2, 3) y (9, 1)?',r:9,pista:'|Δx| + |Δy|.',sol:'7 + 2 = 9.',py:'print(abs(9-2)+abs(1-3))'}],
reto:{t:'Ida y vuelta con viento',p:['Completa `mision(d, v, viento, disponibles)`. El viento va a favor en la ida y en contra en la vuelta, y no es negativo. Devuelve los segundos totales redondeados con `round` si caben en los disponibles. Devuelve `None` si no caben o si el dron no puede volver porque el viento iguala o supera su velocidad.'],
plantilla:String.raw`def mision(d, v, viento, disponibles):
    # Comprueba primero si puede avanzar en la vuelta
    return None`,
solucion:String.raw`def mision(d, v, viento, disponibles):
    if viento >= v:
        return None
    total = d / (v + viento) + d / (v - viento)
    return round(total) if total <= disponibles else None`,
casos:[['mision(1600, 8, 2, 750)','427'],['mision(1600, 8, 5, 750)','656'],['mision(1600, 8, 7, 750)','None'],['mision(1600, 8, 8, 9999)','None'],['mision(0, 8, 3, 10)','0'],['mision(800, 8, 0, 200)','200']],
comentario:'Un dron real tampoco puede suponer que el viento de la ida será el de la vuelta. Por eso se recalcula en vuelo y se guarda una reserva.'},
practica:['Empieza con PX4 o ArduPilot en simulación y un programa de tierra como QGroundControl. Puedes diseñar una misión, cortar el enlace y ver qué hace.','Convierte cada fallo que se te ocurra en una prueba automática: despega, provoca el fallo y comprueba dónde acaba. Se ejecutan todas con cada cambio.','La simulación no enseña todo. Faltan vibraciones, interferencias magnéticas y baterías viejas. El paso al vuelo real se hace en un espacio permitido, sin gente y con una persona lista para tomar el control.'],
errores:[
['Decidir la vuelta por el porcentaje de batería','El 50 % puede sobrar o no llegar, según el viento.'],
['Planificar pegado a los obstáculos','El error de posición te lleva contra ellos. Añade margen.'],
['Volver a casa en línea recta y baja','Puede haber un edificio en medio. Se sube primero a una altura segura.'],
['Probar un fallo por primera vez en el aire','Si nunca lo has ensayado, no sabes si funciona.']],
test:[
['¿Qué capa decide el empuje de cada motor?',['Planificación','Control','El mapa'],1,'Trabaja cientos de veces por segundo.'],
['Viento a favor en la ida. ¿Qué ocurre con el total de ida y vuelta?',['Tarda menos que sin viento','Tarda más','Tarda igual, porque se compensa'],1,'Se pasa más tiempo en el tramo lento.'],
['Batería crítica y pérdida de enlace a la vez. ¿Qué hace el dron?',['Aterrizar','Subir','Seguir la misión'],0,'La reacción más urgente gana.'],
['¿Qué es SITL?',['El programa de vuelo real con un vehículo simulado','Un vuelo real en el que el piloto solo vigila','Un simulador con otro programa de vuelo'],0,'Permite probar fallos sin riesgo.'],
['¿Por qué no se exige llegar exactamente al punto?',['El dron daría vueltas intentando acertar','El planificador redondea las coordenadas','El control solo acepta números enteros'],0,'Se usa un radio de aceptación.']],
fuentes:[['PX4 · Simulación (inglés)','https://docs.px4.io/main/en/simulation/index.html'],['AESA · Operaciones con drones en categoría abierta','https://www.seguridadaerea.gob.es/es/ambitos/drones/operaciones-uas-drones/operaciones-con-uas-drones---categoria-abierta-subcategorias-a1-a2-y-a3'],['Red Blob Games · Introducción a A* (inglés)','https://www.redblobgames.com/pathfinding/a-star/introduction.html']]
})
