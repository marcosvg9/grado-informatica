dato('arranque',{grupo:'dispositivos',orden:1,
titulo:'¿Cómo arranca un ordenador?',
corto:'Al encenderlo, la memoria está vacía y el procesador solo sabe ejecutar un programa grabado en la placa. Ese programa carga otro mayor, que carga el sistema operativo. Cada uno comprueba y despierta al siguiente.',
actores:['Placa','Cargador','Núcleo','Servicios'],
pasos:[
[0,0,'Despierta el procesador','Cuando la corriente es estable, el procesador empieza a leer instrucciones en una dirección fija. Allí está el **firmware**, guardado en un chip que no se borra al apagar.'],
[0,0,'Se revisa a sí mismo','El firmware UEFI prepara la memoria y comprueba lo básico: procesador, memoria, teclado. Si falla algo grave, avisa con pitidos o luces, porque aún no hay pantalla.'],
[0,1,'Busca un disco que arranque','Sigue el orden configurado y encuentra una pequeña partición especial. En ella hay un archivo con el cargador. Con el **arranque seguro** activado, antes comprueba su firma.'],
[1,2,'Carga el núcleo','El cargador, GRUB en muchos Linux, deja elegir sistema si hay varios. Copia en memoria el núcleo y un paquete con los controladores imprescindibles, y le cede el control.'],
[2,2,'Toma el mando','El núcleo se descomprime, pone en marcha los demás núcleos del procesador y organiza la memoria. Desde aquí nadie accede al hardware sin pasar por él.'],
[2,2,'Abre el disco de verdad','El paquete temporal resuelve un círculo vicioso: el programa para leer un disco cifrado no puede estar dentro de ese disco. Una vez abierto, el paquete se descarta.'],
[2,3,'Lanza el primer proceso','El núcleo inicia un único programa, `systemd` en muchos Linux. Todos los demás procesos descienden de él.'],
[3,3,'Arranca lo demás','Red, sonido, Bluetooth y pantalla de inicio se ponen en marcha a la vez siempre que uno no dependa de otro.']],
porque:[
{t:'Una escalera de programas',p:['El firmware tiene que caber en un chip pequeño y no puede conocer todos los sistemas. Le basta con saber encontrar el siguiente peldaño. Así puedes cambiar de sistema operativo sin cambiar de placa.']},
{t:'La cadena de confianza',p:['Un virus que se cargase antes que el sistema podría engañar a cualquier antivirus. Con el arranque seguro, cada etapa comprueba la firma de la siguiente antes de cederle el control. Si alguien ha cambiado un archivo, la firma no cuadra y el arranque se detiene.']}],
codigo:{t:'¿Cuánto tardan los servicios?',p:['Cada servicio dice cuánto tarda y a quién espera. Añade uno o cambia una dependencia.'],
src:String.raw`servicios = {
    "disco": (1, []),
    "red": (2, []),
    "sonido": (1, ["disco"]),
    "pantalla": (4, ["disco"]),
    "web": (3, ["disco", "red"]),
}

fin = {}
def termina(nombre):
    if nombre not in fin:
        dura, espera = servicios[nombre]
        fin[nombre] = dura + max([termina(otro) for otro in espera] + [0])
    return fin[nombre]

for nombre in servicios:
    termina(nombre)
for nombre in sorted(fin, key=lambda n: (fin[n], n)):
    dura = servicios[nombre][0]
    print(f"{nombre:>9} " + " " * (fin[nombre] - dura) + "#" * dura)
print("De uno en uno:", sum(d for d, _ in servicios.values()), "s")
print("En paralelo:", max(fin.values()), "s")
`,
observa:['El tiempo total lo marca la cadena más larga de dependencias, no la suma. Acelerar el sonido no serviría de nada.']},
ejercicio:{p:'La red tarda 3 s, el disco 2 s, la base de datos 5 s y espera a los dos. La web tarda 1 s y espera a la base de datos. ¿En cuántos segundos está todo listo?',r:9,u:'s',pista:'La base de datos empieza cuando termina el más lento de los dos.',sol:['3 + 5 + 1 = 9 segundos. El disco acaba antes y no cuenta.'],py:'print(max(3,2)+5+1)'},
test:[
['¿Qué se ejecuta primero al encender?',['El núcleo del sistema operativo','El firmware de la placa','El cargador del disco'],1,'La memoria principal está vacía y el disco aún no se sabe leer.'],
['¿Para qué sirve el paquete de arranque temporal?',['Para abrir el disco definitivo','Para guardar la última sesión','Para reparar archivos dañados'],0,'Lleva los controladores que hacen falta para llegar a la partición principal.']],
practica:[['Ejecuta instrucciones en una CPU simulada','cpu'],['Caso real: CrowdStrike y el dato número 21','casos/crowdstrike']],
fichas:['07.01','07.03','01.02'],
fuentes:[['Ubuntu · Boot process overview (en inglés)','https://ubuntu.com/os/docs/latest/explanation/system-management/boot-process/boot-process-overview/'],['Ubuntu · Secure Boot (en inglés)','https://documentation.ubuntu.com/security/docs/security-features/platform-protections/secure-boot/']]
})

dato('fabricar-chip',{grupo:'dispositivos',orden:2,
titulo:'¿Cómo se fabrica un procesador?',
corto:'Se dibuja con luz sobre un disco de silicio, capa a capa. En cada una se cubre el disco, se proyecta el dibujo, se elimina lo que sobra y se vuelve a empezar, decenas de veces. Al final se corta en chips.',
actores:['Diseño','Oblea','Escáner','Pruebas'],
pasos:[
[0,2,'Plano de cada capa','El diseño se escribe en un lenguaje de descripción de hardware y unos programas lo convierten en dibujos. Cada capa tiene el suyo, grabado en una placa llamada **máscara**.'],
[1,1,'Un disco de silicio','Se parte de silicio muy puro, cortado en discos pulidos. Lo más habitual son **obleas** de 300 mm de diámetro.'],
[1,1,'Se cubre con material y resina','Primero se deposita una capa finísima de conductor, aislante o semiconductor. Encima va una resina que cambia al recibir luz.'],
[2,1,'La luz copia el dibujo','La luz pasa por la máscara o se refleja en ella, y unas lentes o espejos reducen la imagen. Es la **litografía**, y decide cómo de pequeños pueden ser los detalles.'],
[1,1,'Se graba lo dibujado','Se retira la resina alterada y un ataque químico elimina el material que ha quedado al descubierto. El resto está protegido.'],
[1,1,'Se ajusta el silicio','Se disparan iones para cambiar cómo conduce cada zona. Así aparecen los transistores, los interruptores de [[05.02]].'],
[1,2,'Otra capa, y otra','El ciclo se repite decenas de veces. Las primeras capas forman los transistores y las siguientes, los cables que los unen.'],
[1,3,'Probar, cortar y encapsular','Unas agujas prueban cada chip en la propia oblea. Los buenos se cortan, se montan en su encapsulado y se prueban otra vez.']],
porque:[
{t:'La luz marca el límite',p:['Cuanto más corta es la longitud de onda, más finos salen los trazos. Los equipos anteriores usan luz de 193 nm. Los de ultravioleta extremo usan 13,5 nm.','Conseguir esa luz es casi increíble: un láser golpea gotas de estaño de unas 25 micras y las convierte en plasma, 50.000 veces por segundo. El aire la absorbería, así que todo ocurre en vacío y con espejos.']},
{t:'Por qué un chip grande sale tan caro',p:['Una mota de polvo puede estropear un chip. Si es pequeño, pierdes uno de setecientos. Si es enorme, esa misma mota te cuesta uno de noventa. Por eso muchos procesadores se montan uniendo varios chips más pequeños.']}],
codigo:{t:'Chips buenos por oblea',p:['El cálculo usa un modelo sencillo, el de Poisson, y no descuenta el borde redondo. La densidad de defectos es inventada.'],
src:String.raw`import math

oblea = math.pi * 150 ** 2      # mm2, para 300 mm de diámetro
defectos = 0.1 / 100            # 0,1 por cm2, pasado a mm2
coste = 10000                   # euros por oblea, inventado

for lado in [5, 10, 20, 28]:
    area = lado * lado
    caben = int(oblea / area)
    buenos = math.exp(-defectos * area)     # probabilidad de cero defectos
    cada_uno = coste / (caben * buenos)
    print(f"{lado:2} mm de lado: caben {caben:4}, sirven {buenos * 100:4.1f} %, {cada_uno:6.2f} euros cada uno")
`,
observa:['De 10 a 20 mm de lado el área se multiplica por cuatro, pero el precio de cada chip bueno sube más que eso. La diferencia son los que se tiran.']},
ejercicio:{p:'Una oblea tiene 0,2 defectos por cm² y cada chip mide 1 cm². La probabilidad de que salga sin defectos es e^{-0,2}. ¿Qué porcentaje de chips sirve? Da un decimal.',r:81.9,tol:0.05,u:'%',pista:'Usa la tecla e^{x} de la calculadora con −0,2.',sol:['e^{-0,2} = 0,8187, es decir, el 81,9 %.'],py:'import math\nprint(100*math.exp(-0.2))'},
test:[
['¿Qué hace la litografía?',['Copia el dibujo en la resina','Corta la oblea en chips','Limpia el silicio de impurezas'],0,'Después, el grabado elimina el material que no quedó protegido.'],
['¿Por qué un chip el doble de grande cuesta más del doble?',['Porque necesita otro tipo de luz y de resina','Porque es más fácil que tenga un fallo','Porque lleva el doble de capas'],1,'Caben menos por oblea y, además, se estropea una parte mayor.']],
practica:[['Construye y prueba un circuito sumador','circuitos']],
fichas:['05.02','05.05','06.10'],
fuentes:[['ASML · 6 crucial steps in semiconductor manufacturing (en inglés)','https://www.asml.com/en/company/stories/2021/semiconductor-manufacturing-process-steps'],['ASML · Light and lasers (en inglés)','https://www.asml.com/en/technology/lithography-principles/light-and-lasers']]
})

dato('ssd',{grupo:'dispositivos',orden:3,
titulo:'¿Cómo guarda los datos un SSD?',
corto:'Atrapa electrones en celdas que los conservan sin corriente. No puede sobrescribir: escribe en un sitio limpio, apunta dónde está lo nuevo y más tarde borra lo viejo por bloques enteros.',
actores:['Sistema','Controlador','Mapa','Celdas'],
pasos:[
[0,1,'Escribe el bloque 7','El sistema operativo cree que el disco es una fila de bloques numerados. El **controlador**, un pequeño ordenador dentro del SSD, mantiene esa ilusión.'],
[1,3,'Busca una página limpia','Las celdas se agrupan en páginas de unos pocos KB. Una página solo se puede escribir si antes se ha borrado, así que se usa la siguiente que esté libre.'],
[3,3,'Atrapa los electrones','Una tensión alta empuja electrones a una zona aislada de cada celda. Cuántos hay dentro indica el valor. Según el tipo, cada celda guarda uno, dos, tres o más bits.'],
[1,2,'El 7 ahora vive en otro sitio','El mapa cambia de dirección. La copia anterior sigue en las celdas, pero ya no la señala nadie: es basura.'],
[0,1,'Lee el bloque 7','El controlador mira en el mapa dónde está y lee esa página. Son unas decenas de microsegundos. No hay ninguna pieza que mover.'],
[1,3,'Recoge la basura','Solo se puede borrar un bloque entero, con decenas o cientos de páginas. Antes de borrarlo se copian a otro lugar las que aún sirven.'],
[0,1,'TRIM: esto ya no lo uso','Al eliminar un archivo, el sistema avisa de qué páginas sobran. Así el controlador no pierde tiempo en salvarlas.']],
porque:[
{t:'Leer es rápido, borrar no',p:['En celdas de tres bits, un libro de sistemas operativos muy usado da unos 75 µs para leer una página, alrededor de 1.000 para escribirla y unos 4.500 para borrar un bloque. Si cada cambio obligase a borrar, el disco sería lentísimo. Con el mapa, el borrado se deja para cuando nadie espera.']},
{t:'Las celdas se gastan',p:['Cada borrado daña un poco el aislante. Ese libro da como referencia 10.000 ciclos para celdas de dos bits y 100.000 para las de uno. El controlador reparte las escrituras por todo el disco para que ninguna zona muera antes. Un archivo que cambias mil veces acaba en mil sitios distintos.']}],
codigo:{t:'Un SSD de juguete',p:['Tiene 4 bloques de 4 páginas. Se escriben siempre los mismos datos y se cuenta el trabajo real.'],
src:String.raw`PAGINAS = 4
bloques = [[], [], [], []]     # cada página guarda (dato, versión)
mapa, version = {}, {}
trabajo = {"pedidas": 0, "copiadas": 0, "borrados": 0}
actual = 0

def vivas(b):
    return [p for p in bloques[b] if mapa.get(p[0]) == (b, p[1])]

def guardar(dato, v):
    global actual
    if len(bloques[actual]) == PAGINAS:
        actual = [b for b in range(4) if not bloques[b]][0]
    bloques[actual].append((dato, v))
    mapa[dato] = (actual, v)

def limpiar():
    llenos = [b for b in range(4) if b != actual and bloques[b]]
    peor = min(llenos, key=lambda b: (len(vivas(b)), b))
    salvar = vivas(peor)
    for dato, v in salvar:
        guardar(dato, v)
        trabajo["copiadas"] += 1
    bloques[peor] = []
    trabajo["borrados"] += 1

def escribir(dato):
    version[dato] = version.get(dato, 0) + 1
    guardar(dato, version[dato])
    trabajo["pedidas"] += 1
    while len([b for b in bloques if not b]) < 1:
        limpiar()

for dato in "ABCDEFGH" + "ABACADAEAFAG":
    escribir(dato)
print(trabajo)
reales = trabajo["pedidas"] + trabajo["copiadas"]
print(f"Por cada página pedida se escriben {reales / trabajo['pedidas']:.2f}")
print("A está en el bloque", mapa["A"][0], "y se ha escrito", mapa["A"][1], "veces")
`,
observa:['La última proporción se llama **amplificación de escritura**. Cuanto más lleno está el disco, más hay que copiar y más crece.']},
ejercicio:{p:'Un SSD de 500 GB aguanta 1.000 borrados por celda y escribe 2 GB reales por cada GB que le pides. Si guardas 50 GB al día, ¿cuántos días dura?',r:5000,u:'días',pista:'Calcula primero cuántos GB puede escribir en total.',sol:['500 × 1.000 = 500.000 GB reales, que son 250.000 GB tuyos. Entre 50 al día salen 5.000 días, más de 13 años.'],py:'print(500*1000/2/50)'},
test:[
['Modificas un archivo. ¿Dónde se escribe lo nuevo?',['Encima de lo anterior','En páginas ya borradas','En la memoria del mapa'],1,'Sobrescribir no es posible. Se escribe en otro lugar y se cambia el mapa.'],
['¿Qué consigue TRIM?',['Que el sistema comprima los archivos','Que se lean antes los datos usados','Que no se copien datos eliminados'],2,'Sin ese aviso, el SSD cree que todo lo escrito sigue siendo útil.']],
practica:[['Sigue las referencias entre pila y memoria','memoria'],['Proyecto: mini base de datos','proyectos/minidb']],
fichas:['07.09','06.09','06.08'],
fuentes:[['Arpaci-Dusseau · Operating Systems: Three Easy Pieces, capítulo de SSD (en inglés)','https://www.ece.villanova.edu/~rperry/os/ostep/Chapters/44-file-ssd.pdf']]
})

dato('gpu',{grupo:'dispositivos',orden:4,
titulo:'¿Por qué una GPU es tan rápida?',
corto:'Porque hace la misma operación sobre miles de datos a la vez. Un procesador normal termina cuanto antes una tarea complicada. La GPU termina cuanto antes un millón de tareas sencillas e iguales.',
actores:['CPU','Memoria GPU','Grupo','Hilos'],
pasos:[
[0,1,'Copia los datos','La CPU y la GPU suelen tener memorias separadas. Antes de empezar hay que llevar los vértices de una escena o los números de una matriz.'],
[0,2,'Lanza el programa','La CPU manda un programa corto, el **kernel**, y dice cuántas veces hay que ejecutarlo: una por píxel, por ejemplo. Después puede seguir con otra cosa.'],
[2,3,'Reparte en grupos de 32','El trabajo se divide entre decenas de procesadores internos. En las GPU de NVIDIA, cada uno maneja los hilos en grupos de 32, llamados *warps*.'],
[3,3,'Todos dan el mismo paso','Los 32 hilos ejecutan la misma instrucción sobre datos distintos. Así, una sola unidad de control sirve para 32 cálculos.'],
[3,1,'Esperan sin perder tiempo','Leer de memoria tarda mucho. Mientras un grupo espera, el procesador interno sigue con otro que ya tiene sus datos.'],
[3,3,'Si se separan, van por turnos','Si la mitad entra en el `if` y la otra mitad en el `else`, el grupo ejecuta los dos caminos, uno detrás de otro, y cada mitad descansa en el que no le toca.'],
[1,0,'Resultado listo','La imagen se manda a la pantalla o los números vuelven a la CPU.']],
porque:[
{t:'Otro reparto del mismo silicio',p:['Una CPU dedica mucho espacio a adivinar qué instrucción viene después y a tener datos cerca. Le conviene, porque ejecuta programas llenos de decisiones. Una GPU gasta ese espacio en más unidades de cálculo.']},
{t:'Por qué la usa la inteligencia artificial',p:['Una red neuronal es, sobre todo, multiplicar matrices. Cada casilla del resultado se calcula igual y sin esperar a las demás. Es el mismo tipo de trabajo que colorear píxeles.','No todo se acelera. Si el 10 % del programa va obligatoriamente en orden, ni con infinitas unidades pasas de 10 veces más rápido. Es la ley de Amdahl.']}],
codigo:{t:'El precio de un «if»',p:['Se procesan 128 píxeles en grupos de 32. Los claros cuestan 2 pasos y los oscuros, 10.'],
src:String.raw`GRUPO = 32

def pasos(pixeles):
    total = 0
    for i in range(0, len(pixeles), GRUPO):
        grupo = pixeles[i:i + GRUPO]
        if "claro" in grupo:
            total += 2
        if "oscuro" in grupo:
            total += 10
    return total

ordenados = ["claro"] * 64 + ["oscuro"] * 64
mezclados = ["claro", "oscuro"] * 64
uno_a_uno = 64 * 2 + 64 * 10
print("De uno en uno:", uno_a_uno, "pasos")
print("En grupos, ordenados:", pasos(ordenados), "pasos")
print("En grupos, mezclados:", pasos(mezclados), "pasos")

for paralelo in [0.5, 0.9, 0.99]:
    print(f"Con el {paralelo * 100:.0f} % en paralelo y 1000 unidades: {1 / (1 - paralelo + paralelo / 1000):.1f} veces")
`,
observa:['Son los mismos píxeles y el mismo cálculo. Solo cambia el orden, y el trabajo se duplica.']},
ejercicio:{p:'Una pantalla tiene 1.920 × 1.080 píxeles. ¿Cuántos grupos de 32 hilos hacen falta para calcular uno por hilo?',r:64800,pista:'Multiplica y divide entre 32.',sol:['1.920 × 1.080 = 2.073.600 píxeles. Entre 32, son 64.800 grupos.'],py:'print(1920*1080//32)'},
test:[
['¿Qué tarea aprovecha mejor una GPU?',['Aclarar todos los píxeles de una foto','Seguir una lista enlazada hasta el final','Interpretar las órdenes de un formulario'],0,'Cada píxel se calcula igual y por separado.'],
['Un grupo de 32 hilos llega a un «if» y se divide. ¿Qué ocurre?',['Se crean dos grupos nuevos de 32 hilos','Se ejecutan los dos caminos por turnos','Se repite el camino más corto'],1,'Los hilos que no van por un camino esperan mientras se ejecuta.']],
practica:[['Compara dos proyecciones de un cubo','cubo'],['Proyecto: motor gráfico 3D','proyectos/motor3d']],
fichas:['06.10','22.07','02.03'],
fuentes:[['NVIDIA · CUDA Programming Guide, modelo de programación (en inglés)','https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html']]
})

dato('gps',{grupo:'dispositivos',orden:5,
titulo:'¿Cómo sabe el GPS dónde estás?',
corto:'Los satélites solo dicen qué hora es y dónde están. Tu receptor mide cuánto ha tardado en llegar cada señal, lo convierte en distancia y busca el único punto que encaja con todas.',
actores:['Satélites','Receptor','Cálculo','Mapa'],
pasos:[
[0,1,'Aquí estoy y son las…','Cada satélite repite su posición y la hora de su reloj atómico. Está a unos 20.200 km, así que la señal tarda unas 67 milésimas en bajar.'],
[1,1,'Reconoce cada señal','Todos emiten en las mismas frecuencias. Cada uno lleva un código propio, y el receptor desliza una copia de ese código hasta que coincide. El desplazamiento da el retraso.'],
[1,2,'Tiempo por velocidad','El retraso multiplicado por la velocidad de la luz es una distancia. Todavía es provisional, porque el reloj de tu móvil es barato y va mal.'],
[2,2,'Cruza las distancias','Con una distancia estás en algún punto de una esfera. Con dos esferas, en un círculo. Con tres, en dos puntos, y uno suele estar en el espacio.'],
[2,2,'El cuarto corrige el reloj','Hay cuatro incógnitas: tres de posición y el error de tu reloj. Por eso hacen falta cuatro satélites. A cambio, tu móvil obtiene una hora casi atómica.'],
[2,3,'Latitud, longitud y altura','El resultado es un punto con un margen de error. La aplicación lo pega a la calle más probable.']],
porque:[
{t:'Una millonésima son 300 metros',p:['La luz recorre 300 metros en una millonésima de segundo. Por eso los satélites llevan relojes atómicos y por eso hay que calcular el error del tuyo en lugar de ignorarlo.','La relatividad también cuenta. Los relojes de los satélites adelantan 38 millonésimas al día respecto a los del suelo, y el sistema está diseñado para corregirlo.']},
{t:'Tu móvil no envía nada',p:['El receptor solo escucha. Por eso puede haber millones a la vez y por eso funciona en modo avión, si la aplicación tiene el mapa guardado. Es la aplicación la que después puede mandar tu posición a alguien.','Entre edificios altos la señal rebota y parece venir de más lejos. Es la causa de que a veces aparezcas en la calle de al lado.']}],
codigo:{t:'Encuentra la posición y el error del reloj',p:['Es un mundo plano, con tres incógnitas: x, y y el error del reloj expresado en km. El programa parte del centro y corrige su respuesta varias veces.'],
src:String.raw`import math

satelites = [(0, 20), (15, 18), (-14, 17)]       # miles de km
real, reloj = (3.0, 1.0), 0.5                    # lo que hay que descubrir
medidas = [math.hypot(x - real[0], y - real[1]) + reloj for x, y in satelites]

def resolver(m):                                 # tres ecuaciones, por Gauss
    for i in range(3):
        k = max(range(i, 3), key=lambda f: abs(m[f][i]))
        m[i], m[k] = m[k], m[i]
        m[i] = [v / m[i][i] for v in m[i]]
        for j in range(3):
            if j != i:
                m[j] = [a - m[j][i] * b for a, b in zip(m[j], m[i])]
    return [fila[3] for fila in m]

x = y = error = 0.0
for vuelta in range(1, 6):
    filas = []
    for (sx, sy), medida in zip(satelites, medidas):
        d = math.hypot(x - sx, y - sy)
        filas.append([(x - sx) / d, (y - sy) / d, 1.0, medida - d - error])
    dx, dy, de = resolver(filas)
    x, y, error = x + dx, y + dy, error + de
    print(f"{vuelta}: x = {x:.4f}  y = {y:.4f}  reloj = {error:.4f}")
`,
observa:['En pocas vueltas recupera los tres valores, incluido el error del reloj. Prueba a cambiar `reloj`: la posición final no varía.']},
ejercicio:{p:'¿Qué distancia recorre la luz en 38 millonésimas de segundo? Usa 299.792 km/s y da un decimal.',r:11.4,tol:0.05,u:'km',pista:'38 millonésimas son 0,000038 s.',sol:['299.792 × 0,000038 = 11,4 km. Da idea de lo que pesa ese desajuste diario si nadie lo corrige.'],py:'print(299792*38e-6)'},
test:[
['¿Por qué hacen falta cuatro satélites y no tres?',['Porque uno puede quedar tapado por un edificio','Porque el reloj del receptor es otra incógnita','Porque cada uno cubre una parte del mundo'],1,'Son tres coordenadas y un error de reloj: cuatro incógnitas.'],
['¿Qué manda tu móvil a los satélites?',['Su posición','Su hora','Nada'],2,'Solo recibe. El cálculo se hace dentro del aparato.']],
practica:[['Caso real: el misil Patriot y la décima parte de un segundo','casos/patriot'],['Proyecto: simulador de vuelo','proyectos/vuelo']],
fichas:['02.04','23.08','30.03'],
fuentes:[['GPS.gov · How GPS works (en inglés)','https://www.gps.gov/multimedia/poster/poster.txt'],['Wikipedia · Global Positioning System (en inglés)','https://en.wikipedia.org/wiki/Global_Positioning_System']]
})

dato('pulso',{grupo:'dispositivos',orden:6,
titulo:'¿Cómo mide el pulso un reloj?',
corto:'Ilumina la piel con luz verde y mide cuánta vuelve. La sangre absorbe el verde, así que en cada latido vuelve un poco menos. Contando esas bajadas sale el pulso.',
actores:['Luz','Muñeca','Sensor','Programa'],
pasos:[
[0,1,'Destellos verdes','Unos LED se encienden y se apagan cientos de veces por segundo. La sangre es roja porque refleja el rojo y absorbe el verde.'],
[1,2,'Vuelve menos luz al latir','Con cada latido pasa más sangre por la muñeca y se absorbe más. La técnica se llama **fotopletismografía**.'],
[2,2,'De luz a números','Un fotodiodo convierte la luz en corriente y un conversor la mide a intervalos fijos. El resultado es una lista de números.'],
[2,3,'Resta la luz de fuera','Midiendo también con los LED apagados se sabe cuánta luz viene del sol o de una lámpara, y se descuenta.'],
[3,3,'Quita lo que no es latido','La respiración produce ondas lentas y el movimiento, ondas bruscas. Un filtro deja pasar solo los ritmos posibles y el acelerómetro ayuda a reconocer los pasos.'],
[3,3,'Busca el ritmo','El programa localiza los picos o calcula qué frecuencia domina. Después comprueba que el resultado sea creíble respecto al anterior.'],
[3,0,'Más luz, por favor','Si la señal es débil, sube el brillo y mide más a menudo. Si es buena, ahorra batería.']],
porque:[
{t:'Lo difícil es el ruido',p:['El latido cambia muy poco la luz recibida, y un golpe de muñeca la cambia mucho más. Correr es el peor caso: los pasos pueden tener un ritmo parecido al del corazón y el programa puede confundirlos.','Por eso el ajuste de la correa importa. Apple indica que su sensor abarca de 30 a 210 latidos por minuto y que no siempre logra una lectura fiable en todo el mundo.']},
{t:'Medir no es diagnosticar',p:['El reloj estima un ritmo a partir de la luz. Una banda en el pecho mide la señal eléctrica del corazón, que se ve afectada por otros errores. Ninguno de los dos sustituye a una revisión médica.']}],
codigo:{t:'Encuentra el pulso en una señal',p:['La señal es inventada: un latido de 1,2 veces por segundo sobre una respiración lenta. Sube la respiración o cambia el latido.'],
src:String.raw`import math

POR_SEGUNDO = 25
def luz(t):
    latido = math.sin(2 * math.pi * 1.2 * t)
    respiracion = 3 * math.sin(2 * math.pi * 0.2 * t)
    return 100 + latido + respiracion

senal = [luz(i / POR_SEGUNDO) for i in range(20 * POR_SEGUNDO)]

def picos(datos):
    return [i for i in range(1, len(datos) - 1) if datos[i - 1] < datos[i] >= datos[i + 1]]

ancho = 10                       # resta la media de alrededor
limpia = []
for i in range(ancho, len(senal) - ancho):
    trozo = senal[i - ancho:i + ancho + 1]
    limpia.append(senal[i] - sum(trozo) / len(trozo))

encontrados = picos(limpia)
separacion = (encontrados[-1] - encontrados[0]) / (len(encontrados) - 1)
print("Picos encontrados:", len(encontrados))
print(f"Pulso: {60 * POR_SEGUNDO / separacion:.0f} latidos por minuto")
for v in limpia[:22]:
    print(" " * int(12 + 9 * v) + "*")
`,
observa:['El programa no cuenta picos por minuto, sino que mide la distancia media entre ellos. Con pocos segundos de datos es más preciso.']},
ejercicio:{p:'Entre el primer pico y el último hay 15 intervalos y 12,5 segundos. ¿Cuántos latidos por minuto son?',r:72,pista:'Calcula cuánto dura un intervalo.',sol:['60 × 15 / 12,5 = 72 latidos por minuto.'],py:'print(60*15/12.5)'},
test:[
['¿Por qué se usa luz verde?',['Porque la sangre la absorbe bien','Porque atraviesa el hueso','Porque gasta menos batería'],0,'Así, más sangre significa bastante menos luz de vuelta.'],
['Corres y el reloj marca justo tu número de pasos por minuto. ¿Qué sospechas?',['Que el corazón se ha acompasado a los pasos','Que ha tomado los pasos por latidos','Que la batería está baja'],1,'El movimiento de la muñeca también cambia la luz, y con más fuerza.']],
practica:[['Explora una serie temporal de recorridos','series']],
fichas:['23.03','20.06','23.08'],
fuentes:[['Apple · Monitor your heart rate with Apple Watch (en inglés)','https://support.apple.com/en-ie/HT204666']]
})

dato('reconocer-rostro',{grupo:'dispositivos',orden:7,
titulo:'¿Cómo reconoce tu cara el móvil?',
corto:'Convierte la cara en una lista de números, de forma que dos fotos de la misma persona dan listas parecidas. Desbloquear es medir la distancia entre la lista de ahora y la que guardaste.',
actores:['Cámara','Red neuronal','Zona segura','Pantalla'],
pasos:[
[0,0,'Mide el relieve','Algunos móviles proyectan miles de puntos infrarrojos y calculan la profundidad por cómo se deforman. Una foto en papel es plana, y se nota.'],
[0,1,'Recorta y endereza','Se localiza la cara, se gira y se escala para que los ojos queden siempre en el mismo sitio. Así la red compara cosas comparables.'],
[1,1,'De cara a números','Una red neuronal resume la imagen en un **vector**. FaceNet, un sistema publicado en 2015, usaba 128 números que cabían en 128 bytes.'],
[1,2,'¿Se parece a la guardada?','La lista registrada está cifrada en una zona aislada del procesador. Allí se calcula la distancia entre las dos.'],
[2,2,'¿Por debajo del umbral?','Si la distancia es pequeña, es la misma persona. El **umbral** decide cuánto parecido se exige.'],
[2,3,'Abre o pide el código','La zona segura solo contesta sí o no. En los iPhone, tras cinco intentos fallidos se exige el código.']],
porque:[
{t:'La red no aprende tu cara',p:['Se entrenó con muchísimas caras de otras personas para una sola tarea: acercar las fotos de la misma persona y alejar las de personas distintas. Al registrarte no se vuelve a entrenar. Solo se guarda tu vector.']},
{t:'Verificar no es identificar',p:['Desbloquear compara tu cara con una sola. Buscar a alguien en una lista de miles repite la comparación miles de veces, y con cada una puede haber un parecido casual. El mismo sistema que casi nunca falla en tu bolsillo puede dar muchas falsas alarmas en una estación.','Apple calcula menos de una posibilidad entre un millón de que una persona cualquiera desbloquee tu móvil con una sola cara registrada. Avisa de que es mayor con gemelos y hermanos parecidos.']}],
codigo:{t:'Distancia y umbral',p:['Los vectores tienen cuatro números en lugar de cientos y son inventados. Mueve el umbral y mira qué fallo aparece.'],
src:String.raw`import math

registrada = [0.9, 0.1, 0.4, 0.2]
intentos = {
    "tú, con gafas": [0.8, 0.2, 0.4, 0.3],
    "tú, de noche": [0.7, 0.3, 0.5, 0.1],
    "tu hermano": [0.7, 0.0, 0.6, 0.4],
    "otra persona": [0.1, 0.8, 0.3, 0.7],
}

def distancia(a, b):
    return math.sqrt(sum((x - y) ** 2 for x, y in zip(a, b)))

for umbral in [0.20, 0.33, 0.50]:
    print(f"Umbral {umbral:.2f}")
    for quien, vector in intentos.items():
        d = distancia(registrada, vector)
        print(f"  {quien:14} {d:.2f}", "abre" if d < umbral else "no abre")
`,
observa:['Con 0,20 te rechaza de noche. Con 0,50 entra tu hermano. Ningún umbral elimina los dos fallos en general: hay que decidir cuál molesta más.']},
ejercicio:{p:'Un sistema confunde a dos personas distintas 1 vez de cada 1.000. Lo usas para buscar una cara en una lista de 10.000 personas en la que no está. ¿Cuántas falsas coincidencias esperas?',r:10,pista:'Haces 10.000 comparaciones.',sol:['10.000 / 1.000 = 10 falsas coincidencias, y todas señalan a alguien que no es.'],py:'print(10000/1000)'},
test:[
['¿Qué se guarda al registrar tu cara?',['Un vídeo corto con tus gestos','Una red entrenada solo contigo','Una lista de números cifrada'],2,'Con la lista se calculan distancias. La red es la misma para todo el mundo.'],
['Bajas el umbral de distancia. ¿Qué pasa?',['Entran más desconocidos','Te rechaza más veces','La cámara ve más lejos'],1,'Exiges más parecido, así que también fallan más fotos tuyas.']],
practica:[['Entrena una neurona lineal','neurona']],
fichas:['21.07','27.02','19.03'],
fuentes:[['Schroff y otros · FaceNet (en inglés)','https://arxiv.org/abs/1503.03832'],['Apple · About Face ID advanced technology (en inglés)','https://support.apple.com/102381']]
})
