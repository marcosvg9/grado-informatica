dato('23',{
test:[
['23.01','Un programa usa `delay(1000)` en el bucle y pierde pulsaciones de un botón. ¿Por qué?',['Durante la espera no lee la entrada','La espera desactiva la patilla del botón','El botón necesita más de un segundo de pulsación','La memoria se llena con las pulsaciones pendientes'],'El microcontrolador se queda parado en la espera. Se compara el tiempo con `millis()` o se usa una interrupción.'],
['23.01','`millis()` vuelve a 0 tras unos 50 días. ¿Qué comparación sigue siendo correcta con números sin signo?',['`ahora - antes >= periodo`','`ahora >= antes + periodo`','`ahora == antes + periodo`','`antes - ahora >= periodo` con el signo invertido'],'La resta sin signo da la diferencia correcta aunque el contador haya dado la vuelta. La suma puede desbordar.'],
['23.02','Una Raspberry Pi se apaga a tirones cuando arranca un motor conectado a su alimentación. ¿Qué cambias?',['Alimentar el motor aparte y unir las masas','Conectar el motor a una patilla GPIO','Usar una tarjeta de memoria más rápida','Instalar el sistema en modo de solo lectura'],'El arranque pide mucha corriente y la tensión cae. Las masas se unen para que las señales tengan la misma referencia.'],
['23.02','Un dispositivo en una azotea sin nadie cerca se cuelga una vez al mes. ¿Qué lo recupera solo?',['Un perro guardián que reinicia si no recibe señal','Un registro más detallado en la tarjeta','Un segundo monitor conectado al dispositivo','Un cable de alimentación más grueso'],'El programa avisa cada pocos segundos. Si deja de hacerlo, un temporizador independiente reinicia el equipo.'],
['23.03','Un convertidor de 10 bits mide de 0 a 5 V. ¿Cuál es el cambio más pequeño que distingue?',['Unos 5 mV','Unos 50 mV','0,5 mV','Unos 20 mV'],'5 V / 1.024 = 4,9 mV.'],
['23.03','Un sensor de temperatura pegado al procesador marca 6 grados de más. ¿Basta con restar 6?',['No, el error cambia con la carga del procesador','Sí, el error es siempre el mismo','Sí, si se promedian muchas lecturas','No, hay que multiplicar por un factor fijo'],'La causa es el calor del propio aparato. Alejar el sensor arregla el origen del error.'],
['23.04','Un motor de corriente continua se conecta directamente a una patilla del microcontrolador. ¿Qué puede pasar?',['Que se dañe por exceso de corriente','Que gire más despacio y sin consecuencias','Que el motor gire al revés','Que la patilla pase a ser una entrada'],'Una patilla da unos pocos miliamperios. Hace falta un transistor o un controlador, y un diodo para el pico al cortar.'],
['23.04','Una reductora 1:20 se añade a un motor. ¿Qué cambia en el eje de salida?',['Menos velocidad y más par','Más velocidad y menos par','Más velocidad y más par','Menos velocidad y menos par, por el rozamiento'],'La potencia se conserva salvo pérdidas: si la velocidad se divide por 20, el par se multiplica por casi 20.'],
['23.05','Dos sensores I2C iguales tienen la misma dirección fija. ¿Cómo los usas a la vez?',['Con un multiplexor I2C o dos buses','Bajando la velocidad del reloj','Leyéndolos a horas distintas','Añadiendo una resistencia a cada uno'],'Los dos contestarían a la vez. Algunos sensores tienen una patilla para cambiar la dirección.'],
['23.05','Un cable serie de 20 metros junto a motores da muchos errores. ¿Qué enlace conviene?',['Uno diferencial, como RS-485 o CAN','Uno más rápido, como SPI','I2C con resistencias más altas','El mismo con un cable sin apantallar'],'El ruido afecta igual a los dos hilos y desaparece al restarlos. SPI e I2C están pensados para distancias cortas.'],
['23.06','Tres tareas usan 1 de cada 4 ms, 2 de cada 8 y 3 de cada 12. ¿Cuál es la utilización?',['75 %','50 %','100 %','25 %'],'1/4 + 2/8 + 3/12 = 0,75. El límite de Liu y Layland para 3 tareas es 78 %, así que caben con prioridad por periodo.'],
['23.06','Una rutina de interrupción escribe en una pantalla lenta y se pierden otras interrupciones. ¿Qué haces?',['Anotar un aviso y escribir desde el bucle principal','Subir la prioridad de la escritura','Escribir en la pantalla dos veces por si falla','Desactivar las demás interrupciones durante más tiempo'],'Las rutinas de interrupción tienen que ser cortas. El trabajo largo se hace fuera.'],
['23.07','Un horno con control proporcional se queda en 195 grados cuando se pide 200. ¿Por qué?',['Con error cero no calentaría y pierde calor','El sensor tiene 5 grados de retraso','La ganancia es demasiado alta','El término derivativo frena antes de llegar'],'Necesita un error que mantenga la salida que compensa las pérdidas. El término integral lo elimina.'],
['23.07','Un PID con término D sobre una medida ruidosa hace vibrar el motor. ¿Qué pruebas?',['Filtrar la medida antes de derivar','Aumentar el término D','Quitar el límite de la salida','Medir con menos resolución'],'Derivar amplifica los cambios rápidos, y el ruido es justo eso.'],
['23.08','Un filtro complementario usa 0,98 para el giróscopo y 0,02 para el acelerómetro. ¿Qué hace si pones 0,5 y 0,5?',['La estimación tiembla con cada sacudida','La estimación deriva sin límite','La estimación deja de cambiar','El filtro responde más despacio a los giros'],'El acelerómetro mete su ruido y las aceleraciones del movimiento. Su papel es corregir la deriva poco a poco.'],
['23.08','Un filtro de Kalman confía demasiado en su modelo y tarda en seguir los cambios reales. ¿Qué parámetro subes?',['El ruido del proceso','El ruido de la medida','La frecuencia del procesador','El valor inicial de la posición'],'Con más incertidumbre en la predicción, la ganancia aumenta y las medidas pesan más.'],
['23.09','Un sensor MQTT publica cada hora y quien se suscribe a mitad de hora no ve nada. ¿Qué opción lo arregla?',['Marcar el mensaje como retenido','Usar QoS 2','Publicar en dos temas a la vez','Aumentar el tiempo de conexión'],'El broker guarda el último mensaje retenido y lo entrega al suscribirse.'],
['23.09','10.000 cámaras salen de fábrica con el usuario admin y la clave 1234. ¿Qué diseño lo evita?',['Una credencial distinta por aparato','Una clave común más larga','Un aviso en el manual','Cambiar el puerto de administración'],'Con una clave común, quien la averigua entra en todas. Así crecieron redes de ataque como Mirai.'],
['23.10','Un dron planifica una ruta con A* sobre un mapa y aparece una grúa nueva. ¿Qué capa debe reaccionar primero?',['La que evita obstáculos con los sensores','La que planifica la misión completa','La que controla la velocidad de cada motor','La que guarda el registro del vuelo'],'La capa local frena o esquiva al momento, y después se calcula una ruta nueva con el mapa actualizado.'],
['23.10','¿Por qué se prueba el programa de vuelo en simulación con viento y sensores que fallan?',['Para ver situaciones raras sin riesgo','Porque la simulación es igual que la realidad','Porque ya no hará falta volar de verdad','Para calcular el precio del dron'],'La simulación permite repetir fallos peligrosos. Las pruebas reales siguen siendo necesarias por lo que el modelo no recoge.']
],
problemas:[
{f:'23.03',p:'Un sensor da 120 a 0 grados y 620 a 100 grados, con relación recta. ¿Qué temperatura corresponde a una lectura de 270?',r:30,u:'grados',sol:'Son 5 unidades por grado: (270 − 120) / 5 = 30.',py:'print((270-120)/((620-120)/100))'},
{f:'23.05',p:'Un enlace serie a 9.600 baudios envía cada byte con 1 bit de inicio y 1 de parada. ¿Cuántos bytes por segundo transmite como máximo?',r:960,u:'bytes/s',sol:'Cada byte ocupa 10 bits.',py:'print(9600//10)'},
{f:'23.09',p:'Un sensor gasta 10 μA dormido y 80 mA durante 2 segundos cada hora. ¿Cuál es su consumo medio en μA? Redondea a la unidad.',r:54,tol:1,u:'μA',sol:'80.000 · 2 / 3.600 = 44,4, y se suman los 10 dormido: 54.',py:'print(round((80000*2+10*3598)/3600))'},
{f:'23.07',p:'Un control PI tiene Kp = 2 y Ki = 0,5. Los errores en tres pasos de 1 segundo son 4, 3 y 2. ¿Cuánto vale la salida en el tercero, con la integral incluyendo los tres?',r:8.5,tol:0.001,sol:'2 · 2 + 0,5 · (4 + 3 + 2) = 4 + 4,5 = 8,5.',py:'print(2*2+.5*9)'},
{f:'23.08',p:'La estimación es 20 con varianza 4 y la medida 26 con varianza 2. ¿Cuál es la estimación combinada de Kalman?',r:24,sol:'K = 4 / (4 + 2) = 2/3 y 20 + 2/3 · 6 = 24.',py:'print(round(20+4/6*6,6))'},
{f:'23.10',p:'Un dron vuela a 10 m/s respecto al aire. Va a un punto a 600 m con 2 m/s de viento en contra y vuelve con él a favor. ¿Cuántos segundos vuela?',r:125,u:'s',sol:'600 / 8 = 75 y 600 / 12 = 50.',py:'print(600/8+600/12)'}
],
programas:[
{ficha:'23.05',t:'Extraer tramas de un flujo',p:['Una trama es 170, longitud, datos y suma. La suma es el resto entre 256 de sumar la longitud y los datos.','Escribe `tramas(flujo)`, que recibe una lista de bytes y devuelve la lista de datos de las tramas válidas. Si una trama no cuadra o está cortada, avanza un solo byte y sigue buscando.'],plantilla:String.raw`def tramas(flujo):
    return []
`,solucion:String.raw`def tramas(flujo):
    salida = []
    i = 0
    while i < len(flujo):
        if flujo[i] == 170 and i + 1 < len(flujo):
            n = flujo[i + 1]
            fin = i + 2 + n
            if fin < len(flujo):
                datos = flujo[i + 2:fin]
                if (n + sum(datos)) % 256 == flujo[fin]:
                    salida.append(datos)
                    i = fin + 1
                    continue
        i += 1
    return salida
`,casos:[['tramas([170, 2, 5, 6, 13])','[[5, 6]]'],['tramas([9, 9, 170, 1, 7, 8, 170, 1, 7, 9])','[[7]]'],['tramas([170, 3, 1])','[]'],['tramas([170, 170, 1, 4, 5])','[[4]]'],['tramas([])','[]'],['tramas([170, 0, 0, 170, 1, 255, 0])','[[], [255]]']],comentario:'Avanzar solo un byte tras un fallo permite recuperar una trama buena que empezaba dentro de la mala, como en el cuarto caso.'},
{ficha:'23.03',t:'Quitar picos y suavizar',p:['Escribe `filtrar(v)`. Primero sustituye cada valor interior por la mediana de él y sus dos vecinos, y deja igual los extremos. Después, sobre ese resultado, aplica un suavizado exponencial con factor 0,5: s_{0} = v_{0} y s_{i} = 0,5 · v_{i} + 0,5 · s_{i−1}.','Devuelve la lista suavizada.'],plantilla:String.raw`def filtrar(v):
    return v
`,solucion:String.raw`def filtrar(v):
    m = list(v)
    for i in range(1, len(v) - 1):
        m[i] = sorted(v[i - 1:i + 2])[1]
    s = []
    for x in m:
        if s:
            s.append(0.5 * x + 0.5 * s[-1])
        else:
            s.append(x)
    return s
`,casos:[['filtrar([10, 10, 90, 10, 10])','[10, 10, 10, 10, 10]'],['filtrar([0, 8, 8, 8])','[0, 4, 6, 7]'],['filtrar([])','[]'],['filtrar([4])','[4]'],['filtrar([2, 6])','[2, 4]'],['filtrar([0, 0, 4, 8, 8])','[0, 0, 2, 5, 6.5]']],comentario:'La mediana borra el pico aislado de 90. Si se suavizara antes, el pico se repartiría entre los valores siguientes. La mediana se calcula siempre con los datos originales.'}
]})
