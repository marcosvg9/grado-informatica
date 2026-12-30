// Bloque 05 · Electrónica digital
ampliar('05.01',{
minutos:55,
clave:'La tensión empuja, la corriente circula y la resistencia limita. Con esas tres magnitudes puedes calcular qué pasa en un circuito sencillo, elegir una resistencia para un LED y entender por qué un procesador se calienta.',
objetivos:['Distinguir tensión, corriente, resistencia y potencia con sus unidades.','Calcular la resistencia adecuada para un LED.','Resolver circuitos con resistencias en serie y en paralelo.','Explicar cómo una tensión se convierte en un 0 o un 1.'],
requiere:['01.02','01.03'],
abre:['05.02','05.05','23.01'],
desarrollo:[
{t:'Qué empuja y qué circula',p:[
'Conectas un LED a una pila de botón y se enciende. Lo conectas directamente a una fuente de 5 V y puede quemarse en un instante. El LED es el mismo. Para saber qué ha cambiado hacen falta tres magnitudes.',
'La **tensión** mide la diferencia de energía por unidad de carga entre dos puntos. Se mide en voltios (V). Siempre compara dos puntos: decir «aquí hay 5 V» significa que hay 5 V respecto a una referencia común, llamada **masa** o GND.',
'La **corriente** es la carga que atraviesa un punto cada segundo. Se mide en amperios (A), y en electrónica digital abundan los miliamperios: 1 mA = 0,001 A. La **resistencia**, en ohmios (Ω), indica cuánta tensión hace falta para que pase una corriente dada.',
'Para que haya corriente estable se necesita un camino cerrado. Si abres un interruptor, la tensión de la pila sigue ahí, pero no circula nada.']},
{t:'La ley de Ohm',p:[
'En una resistencia, la corriente es proporcional a la tensión. Si duplicas la tensión, se duplica la corriente. Si duplicas la resistencia, la corriente baja a la mitad. Con 5 V y 1.000 Ω circulan 5 mA.',
'No todos los componentes cumplen esa proporción. En un LED la corriente crece muy deprisa a partir de cierta tensión, que para uno rojo ronda los 2 V. Por eso se le pone una resistencia en serie, que se queda con el resto de la tensión y fija la corriente.',
{nota:'Los cálculos de esta ficha son para pilas y fuentes de baja tensión. No los apliques a la red eléctrica de casa, donde un error puede matar.'}]},
{t:'Serie, paralelo y divisor de tensión',p:[
'En **serie** los componentes van uno detrás de otro. Pasa la misma corriente por todos y la tensión se reparte. Las resistencias se suman: 1.000 Ω y 2.000 Ω equivalen a 3.000 Ω.',
'En **paralelo** comparten los dos extremos. Todos tienen la misma tensión y la corriente se reparte. Al haber más caminos, la resistencia total es menor que la más pequeña. Dos de 1.000 Ω en paralelo equivalen a 500 Ω.',
'Dos resistencias en serie forman un **divisor de tensión**. El punto medio queda a una fracción de la tensión total, según el reparto de resistencias. Es una forma habitual de leer sensores que cambian de resistencia con la luz o la temperatura.',
{figura:'<svg viewBox="0 0 560 210" role="img" aria-label="Divisor de tensión con dos resistencias entre 5 voltios y masa"><path d="M200 26V48M200 88V122M200 162V184M200 105H330M176 184H224" fill="none" stroke="#8fa8a0" stroke-width="3"/><rect x="182" y="48" width="36" height="40" rx="5" fill="#b4edcf"/><rect x="182" y="122" width="36" height="40" rx="5" fill="#b4edcf"/><circle cx="200" cy="105" r="5" fill="#0e6e62"/><g fill="#10312b"><text x="200" y="18" text-anchor="middle">5 V</text><text x="168" y="73" text-anchor="end">R1 = 1.000 Ω</text><text x="168" y="147" text-anchor="end">R2 = 2.000 Ω</text><text x="340" y="110">salida = 3,33 V</text><text x="200" y="203" text-anchor="middle">GND</text></g></svg>',pie:'La salida se toma sobre R2, que tiene dos tercios de la resistencia total y recibe dos tercios de los 5 V.'}]},
{t:'Potencia y calor',p:[
'La **potencia** es la energía que se transforma cada segundo y se mide en vatios (W). Se calcula multiplicando tensión por corriente. En una resistencia toda acaba en calor, así que cada componente tiene un límite. Muchas resistencias pequeñas admiten 0,25 W.',
'Si sustituyes la ley de Ohm, la potencia en una resistencia es V^{2}/R. Con el doble de tensión se disipa cuatro veces más. Esa es una razón de peso para que los chips funcionen con tensiones bajas.']},
{t:'De una tensión a un bit',p:[
'Un circuito digital no mide el valor exacto. Define una zona para el 0, otra para el 1 y una zona prohibida en medio. En una entrada típica de 5 V con niveles TTL, hasta 0,8 V se lee 0 y desde 2 V se lee 1. Entre ambos, el resultado no está garantizado.',
'Ese margen absorbe el ruido. Si una salida entrega 0,2 V y se le suman 0,3 V de interferencia, la entrada ve 0,5 V y sigue leyendo un 0. La siguiente puerta vuelve a sacar una tensión limpia. Así se copian bits a través de millones de circuitos sin que el error se acumule.']}
],
formal:[
{n:'Corriente',f:'I = Q / t',d:'Carga Q en culombios que pasa en t segundos. Un amperio es un culombio por segundo.'},
{n:'Ley de Ohm',f:'V = I · R',d:'Usa voltios, amperios y ohmios. Pasa antes los miliamperios a amperios.'},
{n:'Potencia',f:'P = V · I = I^{2} · R = V^{2} / R',d:'Las dos últimas formas valen solo para resistencias.'},
{n:'Asociación de resistencias',f:'serie: R = R_{1} + R_{2}    paralelo: 1/R = 1/R_{1} + 1/R_{2}',d:'En serie el total supera a cada una. En paralelo queda por debajo de la menor.'},
{n:'Divisor de tensión',f:'V_{sal} = V · R_{2} / (R_{1} + R_{2})',d:'R_{2} es la que está entre la salida y masa. Se supone que lo conectado a la salida apenas consume corriente.'}],
ejemplo:{t:'Un LED rojo con una fuente de 5 V',p:[
'Quieres que por el LED pasen unos 15 mA y el fabricante indica que a esa corriente caen 2 V en él.',
{pasos:[
['Calcula la tensión sobrante','La fuente da 5 V y el LED se queda 2 V. En la resistencia caen 5 − 2 = 3 V.'],
['Aplica la ley de Ohm a la resistencia','R = 3 / 0,015 = 200 Ω. Se usan los 3 V de la resistencia, no los 5 V de la fuente.'],
['Elige un valor que se venda','En la serie E12 no hay 200 Ω. El siguiente valor por encima es 220 Ω, que deja algo menos de corriente.'],
['Comprueba el resultado','I = 3 / 220 = 13,6 mA. La potencia de la resistencia es 3 × 0,0136 = 0,041 W, muy lejos de 0,25 W.']]},
'La tabla muestra qué ocurre con otros valores.'],
traza:{cab:['Resistencia','Corriente','Potencia en la resistencia','Resultado'],filas:[['100 Ω','30,0 mA','0,090 W','Excesiva para muchos LED de 20 mA'],['220 Ω','13,6 mA','0,041 W','Adecuada'],['330 Ω','9,1 mA','0,027 W','Luce algo menos'],['1.000 Ω','3,0 mA','0,009 W','Tenue, útil como indicador']]},
fin:['Al redondear, sube la resistencia en lugar de bajarla. Te equivocas hacia menos corriente, que es el lado seguro.']},
codigo:[{t:'Calculadora de resistencias para LED',p:['El programa calcula la resistencia ideal y escoge el primer valor de la serie E12 que no la baja. Prueba con un LED azul, en el que suelen caer unos 3 V.'],
src:String.raw`E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82]

def comercial(ideal):
    factor = 1
    while True:
        for base in E12:
            if base * factor >= ideal:
                return base * factor
        factor *= 10

def elegir(fuente, led, miliamperios):
    sobra = fuente - led
    ideal = sobra / (miliamperios / 1000)
    r = comercial(ideal)
    corriente = sobra / r
    return ideal, r, corriente * 1000, sobra * corriente

for fuente in [3.3, 5, 9, 12]:
    ideal, r, ma, vatios = elegir(fuente, 2, 15)
    print(f"{fuente} V: ideal {ideal:.1f} ohm, usa {r} ohm, {ma:.1f} mA, {vatios:.3f} W")`,
observa:['Con 12 V la resistencia disipa bastante más que con 5 V aunque la corriente sea parecida. Esa energía no da luz: calienta.']}],
ejercicios:[
{p:'Una resistencia de 470 Ω tiene 4,7 V entre sus extremos. ¿Cuántos miliamperios circulan?',r:10,u:'mA',tol:.01,pista:'Divide para obtener amperios y multiplica por 1.000.',sol:'I = 4,7 / 470 = 0,01 A, que son 10 mA.',py:'print(4.7/470*1000)'},
{p:'¿Qué resistencia equivale a 300 Ω y 600 Ω en paralelo?',r:200,u:'Ω',tol:.01,pista:'También puedes usar el producto dividido entre la suma.',sol:'300 × 600 / 900 = 200 Ω. Es menor que 300, como debe ocurrir en paralelo.',py:'print(300*600/900)'},
{p:'Un divisor se alimenta con 9 V. R1 mide 2.000 Ω y R2, entre la salida y masa, 1.000 Ω. ¿Qué tensión hay en la salida?',r:3,u:'V',tol:.01,pista:'¿Qué fracción de la resistencia total es R2?',sol:'R2 es un tercio de los 3.000 Ω, así que recibe un tercio de los 9 V: 3 V.',py:'print(9*1000/3000)'},
{p:'¿Cuántos vatios disipa una resistencia de 100 Ω conectada a 5 V?',r:.25,u:'W',tol:.001,pista:'Usa V^{2} / R.',sol:'25 / 100 = 0,25 W. Una resistencia de 0,25 W estaría justo en su límite, así que conviene una de mayor potencia.',py:'print(25/100)'}],
reto:{t:'Leer una tensión como bit',p:['Completa `leer_bit(v)` con los niveles TTL del texto. Devuelve 0 si v está entre 0 y 0,8 V, 1 si está entre 2 y 5 V, y `None` en cualquier otro caso. Los límites están incluidos.'],
plantilla:String.raw`def leer_bit(v):
    # Decide entre 0, 1 y None
    pass`,
solucion:String.raw`def leer_bit(v):
    if 0 <= v <= 0.8:
        return 0
    if 2 <= v <= 5:
        return 1
    return None`,
casos:[['leer_bit(0.2)','0'],['leer_bit(0.8)','0'],['leer_bit(1.4)','None'],['leer_bit(2)','1'],['leer_bit(5)','1'],['leer_bit(7)','None']],
comentario:'Una entrada real no devuelve `None`: puede leer 0, 1 o cambiar de uno a otro. La función señala que no debes confiar en el resultado.'},
practica:['Al conectar un sensor a una placa, lo primero es comparar tensiones. Muchos microcontroladores trabajan a 3,3 V y algunas de sus entradas se dañan con 5 V. Un divisor puede bajar una señal lenta, y para señales rápidas se usa un adaptador de nivel.','La corriente también tiene límite. Un pin de microcontrolador puede encender un LED, pero no mover un motor. Para eso se usa un transistor como interruptor, que verás en [[05.02]].','Los cargadores muestran las mismas magnitudes. Uno que indique 5 V y 3 A puede entregar hasta 15 W. El dispositivo toma la corriente que necesita, sin que el cargador le obligue a consumir los 3 A.'],
errores:[
['Decir que la tensión pasa por un cable','Lo que circula es la corriente. La tensión existe entre dos puntos, aunque el circuito esté abierto.'],
['Usar la tensión de la fuente en la resistencia del LED','El LED se queda con una parte. Hay que restarla antes de aplicar la ley de Ohm.'],
['Mezclar miliamperios y amperios','Poner 15 en lugar de 0,015 da una resistencia mil veces menor. Si sale menos de un ohmio, revisa las unidades.'],
['Creer que un cargador de más amperios quema el móvil','Los amperios indicados son el máximo disponible. Lo que debe ser compatible es la tensión.']],
test:[
['La resistencia se mantiene y la tensión se duplica. ¿Qué hace la corriente?',['Se duplica','Baja a la mitad','No cambia'],0,'I = V / R. Con R fija, corriente y tensión crecen en la misma proporción.'],
['¿Qué comparten dos resistencias en serie?',['La tensión','La corriente','La potencia'],1,'Solo hay un camino, así que por las dos pasa la misma corriente. La tensión se reparte.'],
['¿Para qué se pone una resistencia junto a un LED?',['Para subir la tensión','Para limitar la corriente','Para guardar energía'],1,'La corriente de un LED crece muy deprisa con la tensión. La resistencia evita que se dispare.'],
['Una entrada TTL recibe 1,4 V. ¿Qué bit lee?',['Un 0, por estar por debajo de 2 V','Un 1, por pasar de 0,8 V','No está garantizado'],2,'El valor cae entre 0,8 V y 2 V, en la zona sin definir.'],
['La tensión de una resistencia se multiplica por dos. ¿Y su potencia?',['Por dos','Por cuatro','Por ocho'],1,'P = V^{2} / R, así que el factor dos queda al cuadrado.']],
fuentes:[['Ley de Ohm · Wikipedia','https://es.wikipedia.org/wiki/Ley_de_Ohm'],['Divisor de tensión · Wikipedia','https://es.wikipedia.org/wiki/Divisor_de_tensi%C3%B3n'],['Logic level · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Logic_level']]
})

ampliar('05.02',{
minutos:55,
clave:'Un transistor MOSFET deja pasar corriente o la corta según la tensión de su puerta. Al combinar parejas complementarias se obtienen salidas que siempre conectan con el 0 o con el 1. De ahí nacen todas las puertas de un procesador.',
objetivos:['Explicar cuándo conduce un MOSFET de canal N y uno de canal P.','Seguir a mano un inversor y una puerta NAND CMOS.','Reconocer un cortocircuito y una salida flotante.','Estimar cómo influyen la tensión y la frecuencia en el consumo.'],
requiere:['05.01'],
abre:['05.05','05.08','06.03'],
desarrollo:[
{t:'Un interruptor que mueve otra señal',p:[
'Un interruptor de pared necesita un dedo. Para calcular hace falta que la salida de un interruptor accione el siguiente sin que intervenga nadie. Eso hace el transistor en un circuito digital.',
'Los chips actuales usan sobre todo **MOSFET**. Tienen tres terminales que nos interesan: la **puerta**, la **fuente** y el **drenador**. La tensión de la puerta decide si entre fuente y drenador hay camino. La puerta está aislada, así que mantenerla en un valor apenas consume corriente.',
'No confundas esta puerta, que es un terminal, con una puerta lógica, que es un circuito formado por varios transistores.']},
{t:'Dos tipos complementarios',p:[
'Un transistor de canal N, o **NMOS**, conduce cuando su puerta está a 1. Uno de canal P, o **PMOS**, conduce cuando su puerta está a 0. Es el modelo de interruptor: cerrado o abierto, sin estados intermedios.',
'Cada tipo transmite bien un solo valor. El NMOS conecta con masa sin pérdidas y el PMOS conecta bien con la alimentación. Por eso los NMOS se colocan abajo, para llevar la salida a 0, y los PMOS arriba, para llevarla a 1.',
{tabla:{cab:['Entrada en la puerta','NMOS','PMOS'],filas:[['0','Abierto','Cerrado'],['1','Cerrado','Abierto']],pie:'«Cerrado» significa que conduce, igual que en un interruptor eléctrico.'}}]},
{t:'El inversor CMOS',p:[
'Une un PMOS arriba y un NMOS abajo, con la misma entrada en las dos puertas. La salida se toma del punto central. Si entra un 0, conduce el PMOS y la salida sube a 1. Si entra un 1, conduce el NMOS y la salida baja a 0.',
'En reposo siempre hay uno de los dos abierto. No existe un camino directo de la alimentación a masa, de modo que el consumo en reposo es muy bajo. Esta técnica se llama **CMOS**, por las siglas inglesas de semiconductor complementario de óxido metálico.']},
{t:'Una NAND con cuatro transistores',p:[
'Pon dos NMOS en serie hacia masa. Solo hay camino si A y B valen 1 a la vez. Ahora pon dos PMOS en paralelo hacia la alimentación. Hay camino si alguna de las dos entradas vale 0. Las dos redes son opuestas: cuando una conduce, la otra no.',
'La salida es 0 solo con las dos entradas a 1. Es la función NAND. Si cambias serie por paralelo en ambas redes, obtienes una NOR. Una AND necesita seis transistores: la NAND y un inversor detrás.',
{lista:['Si las dos redes conducen a la vez, hay un **cortocircuito**.','Si no conduce ninguna, la salida queda **flotante**. Conserva un rato la carga anterior y no tiene un valor fiable.','Si conduce solo una, la salida está bien definida.']}]},
{t:'Dónde se va la energía',p:[
'Cada cable y cada puerta se comportan como un pequeño depósito de carga, un condensador. Pasar de 0 a 1 lo llena y volver a 0 lo vacía. El **consumo dinámico** crece con el número de cambios por segundo y con el cuadrado de la tensión.',
'También hay **fugas**: un transistor abierto no corta del todo. Con miles de millones de transistores, esa corriente mínima cuenta. Por eso los procesadores apagan zonas enteras cuando no se usan, además de bajar la frecuencia.']}
],
formal:[
{n:'NMOS como interruptor',f:'conduce ⟺ puerta = 1',d:'En la realidad, la tensión entre puerta y fuente debe superar un umbral.'},
{n:'PMOS como interruptor',f:'conduce ⟺ puerta = 0',d:'Se comporta al revés que el NMOS.'},
{n:'Salida CMOS válida',f:'exactamente una de las dos redes conduce',d:'La red superior conecta con el 1 y la inferior con el 0.'},
{n:'NAND',f:'Y = ¬(A ∧ B)',d:'NMOS en serie abajo y PMOS en paralelo arriba.'},
{n:'Potencia dinámica',f:'P = α · C · V^{2} · f',d:'α es la proporción de ciclos en que la carga C pasa de 0 a 1, V la tensión y f la frecuencia.'}],
ejemplo:{t:'Las cuatro entradas de una NAND',p:[
'Los transistores P1 y N1 reciben A. Los transistores P2 y N2 reciben B. P1 y P2 están en paralelo entre la alimentación y la salida. N1 y N2 están en serie entre la salida y masa.',
'En cada fila, decide primero qué transistores conducen. Después busca un camino hasta la alimentación o hasta masa.'],
traza:{cab:['A','B','Red superior','Red inferior','Salida'],filas:[['0','0','Conducen P1 y P2','N1 y N2 abiertos','1'],['0','1','Conduce P1','N1 corta el camino','1'],['1','0','Conduce P2','N2 corta el camino','1'],['1','1','P1 y P2 abiertos','Conducen N1 y N2','0']]},
fin:['En las cuatro filas conduce una sola red. No hay cortocircuitos ni salidas flotantes, así que el diseño es válido.','Fíjate en la segunda fila. N2 está cerrado, pero no basta: en serie hacen falta los dos. En la red superior, en cambio, un solo transistor ya completa el camino.']},
codigo:[{t:'Simula las dos redes',p:['Cada red devuelve si ofrece un camino. La función `salida` compara ambas y detecta los dos fallos posibles. La última puerta tiene un error de diseño a propósito.'],
src:String.raw`def nmos(g):
    return g == 1

def pmos(g):
    return g == 0

def salida(arriba, abajo):
    if arriba and abajo:
        return "corto"
    if arriba:
        return 1
    if abajo:
        return 0
    return "flotante"

def nand(a, b):
    return salida(pmos(a) or pmos(b), nmos(a) and nmos(b))

def nor(a, b):
    return salida(pmos(a) and pmos(b), nmos(a) or nmos(b))

def mal_hecha(a, b):
    return salida(pmos(a) or pmos(b), nmos(a) or nmos(b))

print("A B NAND NOR mal hecha")
for a in [0, 1]:
    for b in [0, 1]:
        print(a, b, nand(a, b), "  ", nor(a, b), " ", mal_hecha(a, b))`,
observa:['En la puerta mal hecha las dos redes son paralelas. Funciona si A y B coinciden y crea un cortocircuito si son distintas. Probar solo dos filas no habría descubierto el fallo.']}],
ejercicios:[
{p:'¿Cuántos transistores lleva una AND de dos entradas hecha con una NAND CMOS y un inversor?',r:6,u:'transistores',pista:'La NAND usa dos NMOS y dos PMOS.',sol:'La NAND tiene 4 y el inversor 2. En total, 6.',py:'print(4+2)'},
{p:'La tensión de un chip baja de 1,0 V a 0,8 V y todo lo demás se mantiene. ¿Qué porcentaje de la potencia dinámica inicial consume ahora?',r:64,u:'%',tol:.1,pista:'La tensión aparece al cuadrado.',sol:'0,8^{2} = 0,64. Consume el 64 % y ahorra el 36 %.',py:'print(0.8**2*100)'},
{p:'Una NAND CMOS de tres entradas sigue el mismo esquema. ¿Con cuántas de las 8 combinaciones de entrada vale 1 su salida?',r:7,u:'combinaciones',pista:'¿Cuándo conducen los tres NMOS en serie?',sol:'La salida solo es 0 con las tres entradas a 1. En las otras 7 combinaciones algún PMOS conecta con la alimentación.',py:'print(sum(not(a and b and c) for a in (0,1) for b in (0,1) for c in (0,1)))'}],
reto:{t:'Revisar un diseño CMOS',p:['Completa `revisar(filas)`. Recibe una lista de parejas `(arriba, abajo)`, una por cada combinación de entradas, que indican si conduce cada red. Devuelve `"corto"` si alguna fila tiene las dos a `True`. Si no hay cortos pero alguna tiene las dos a `False`, devuelve `"flotante"`. En otro caso, `"correcto"`.'],
plantilla:String.raw`def revisar(filas):
    # Un corto tiene prioridad sobre una salida flotante
    return ""`,
solucion:String.raw`def revisar(filas):
    if any(arriba and abajo for arriba, abajo in filas):
        return "corto"
    if any(not arriba and not abajo for arriba, abajo in filas):
        return "flotante"
    return "correcto"`,
casos:[['revisar([(True, False), (False, True)])','"correcto"'],['revisar([(True, True), (False, True)])','"corto"'],['revisar([(False, False), (True, False)])','"flotante"'],['revisar([(False, False), (True, True)])','"corto"'],['revisar([(True, False)])','"correcto"']],
comentario:'Hay que recorrer todas las filas en busca de cortos antes de responder «flotante». Si decides con la primera fila problemática, el cuarto caso falla.'},
practica:['Cuando un portátil funciona con batería, reduce a la vez frecuencia y tensión. Bajar la frecuencia alarga el trabajo, pero bajar la tensión reduce la energía de cada cambio. La combinación ahorra más que cualquiera de las dos por separado.','En proyectos con Arduino se usa un MOSFET suelto para encender una tira de LED o un motor. El pin controla la puerta y la corriente grande pasa por el transistor. Con motores hay que añadir un diodo que absorba el pico de tensión al apagarlos.','Las entradas que no se usan en un chip CMOS no se dejan al aire. Podrían quedarse en una tensión intermedia, cambiar con el ruido y hacer que conduzcan los dos transistores a la vez. Se conectan a 0 o a 1.'],
errores:[
['Pensar que una salida sin conectar vale 0','Sin camino a masa ni a la alimentación, la salida flota. Puede leerse como cualquiera de los dos valores.'],
['Creer que el PMOS conduce con un 1','Es al revés. El PMOS conduce con la puerta a 0 y por eso complementa al NMOS.'],
['Suponer que la AND es más simple que la NAND','En CMOS, la forma natural es la que invierte. La AND se obtiene añadiendo un inversor.'],
['Ignorar las fugas','El consumo en reposo de CMOS es bajo, no nulo. En un chip con miles de millones de transistores se nota.']],
test:[
['¿Cuándo conduce un NMOS en el modelo de interruptor?',['Con la puerta a 1','Con la puerta a 0','Siempre'],0,'El 1 en la puerta crea el canal entre fuente y drenador. El PMOS hace lo contrario.'],
['¿Por qué gasta poco un inversor CMOS en reposo?',['Porque no tiene alimentación','Porque uno de los dos transistores está abierto','Porque sus transistores son de plástico'],1,'Al estar uno abierto, no hay camino directo de la alimentación a masa. Solo quedan las fugas.'],
['En una NAND CMOS, ¿cómo están los dos NMOS?',['En serie','En paralelo','Sin conectar entre sí'],0,'La salida solo debe bajar a 0 si las dos entradas valen 1, y eso exige los dos en el mismo camino.'],
['Ninguna de las dos redes conduce. ¿Qué pasa con la salida?',['Vale 0, porque no llega corriente','Vale 1, porque no se descarga','Queda flotante'],2,'No está conectada a ningún nivel. Su valor depende de la carga que quede y del ruido.'],
['¿Qué cambio reduce más la potencia dinámica?',['Bajar la tensión a la mitad','Bajar la frecuencia a la mitad','Reducir a la mitad la carga que se conmuta'],0,'La tensión va al cuadrado y deja la potencia en un cuarto. Los otros dos cambios la dejan en la mitad.']],
fuentes:[['MOSFET · Wikipedia','https://es.wikipedia.org/wiki/Transistor_de_efecto_de_campo_metal-%C3%B3xido-semiconductor'],['CMOS · Wikipedia (inglés)','https://en.wikipedia.org/wiki/CMOS'],['NAND gate · Wikipedia (inglés)','https://en.wikipedia.org/wiki/NAND_gate']]
})

ampliar('05.03',{
minutos:50,
clave:'Un número no cambia al escribirlo en otra base: cambia la forma de anotarlo. El binario refleja los cables de un circuito. El hexadecimal resume cuatro bits en un solo carácter y permite leerlos sin perderse.',
objetivos:['Convertir a mano entre decimal, binario y hexadecimal.','Calcular cuántos valores caben en un número de bits.','Leer una dirección, un color o un byte en hexadecimal.','Usar máscaras para consultar y cambiar bits sueltos.'],
requiere:['01.03'],
abre:['05.06','06.02','08.04'],
desarrollo:[
{t:'La posición da el valor',p:[
'En el número 347, el 3 vale trescientos porque está en la tercera posición. Cada puesto pesa diez veces más que el de su derecha. Es una elección histórica: podemos hacer lo mismo con cualquier otra base.',
'En **binario** solo hay dos cifras, 0 y 1, y cada puesto pesa el doble que el anterior: 1, 2, 4, 8, 16… El número `1101` vale 8 + 4 + 0 + 1 = 13. Encaja con la electrónica porque cada cifra se guarda como una de las dos zonas de tensión que viste en [[05.01]].',
'El bit de la derecha es el **menos significativo**, porque pesa 1. El de la izquierda es el **más significativo**. Si cambias el primero, el valor se mueve en una unidad. Si cambias el segundo, puede saltar a la mitad del rango.']},
{t:'De decimal a binario',p:[
'Divide entre dos una y otra vez y apunta los restos. El primer resto es el bit menos significativo, así que al terminar se leen **de abajo arriba**.',
'Otra forma, más rápida de cabeza, es restar potencias. Para 77, la mayor que cabe es 64 y quedan 13. Caben 8, quedan 5. Caben 4, queda 1. Con 64 + 8 + 4 + 1 sale `1001101`.',
'Con n bits hay 2^{n} combinaciones. Si se usan para números desde cero, el mayor es 2^{n} − 1, porque el cero también ocupa una. Un byte tiene 256 combinaciones y va de 0 a 255.']},
{t:'Por qué se usa el hexadecimal',p:[
'Lee en voz alta `1011111011101111`. Es fácil saltarse una cifra. El **hexadecimal** tiene dieciséis cifras: del 0 al 9 y de la A a la F, que valen de 10 a 15. Como 16 = 2^{4}, cada cifra equivale exactamente a cuatro bits.',
'Para convertir, agrupa los bits de cuatro en cuatro **empezando por la derecha** y traduce cada grupo: `1011 1110 1110 1111` es `BEEF`. En sentido contrario, cada cifra se despliega en sus cuatro bits. No hay que hacer ninguna división.',
{tabla:{cab:['Decimal','Binario','Hexadecimal'],filas:[['5','0101','5'],['9','1001','9'],['10','1010','A'],['12','1100','C'],['15','1111','F']]}},
'Un byte son siempre dos cifras hexadecimales. En Python y en muchos lenguajes se escribe `0x` delante del hexadecimal y `0b` delante del binario. Así `10`, `0b10` y `0x10` se distinguen: valen diez, dos y dieciséis.']},
{t:'Bits como interruptores: las máscaras',p:[
'Un byte puede guardar un número o también ocho respuestas de sí o no. Para tratar un bit concreto se usa una **máscara**, un número que tiene unos solo en las posiciones que interesan. Las posiciones se cuentan desde 0 por la derecha.',
{lista:['**Consultar** el bit k: `x & (1 << k)`. Si da cero, estaba apagado.','**Encender** el bit k: `x | (1 << k)`. Los demás no cambian.','**Apagar** el bit k: `x & ~(1 << k)`.','**Alternar** el bit k: `x ^ (1 << k)`.']},
'La expresión `1 << k` desplaza un 1 k puestos a la izquierda y vale 2^{k}. Desplazar un número positivo a la izquierda un puesto lo multiplica por dos. A la derecha, lo divide y descarta el resto.']}
],
formal:[
{n:'Valor posicional',f:'N = Σ d_{i} · b^{i}',d:'La cifra d_{i} ocupa la posición i, contando desde 0 por la derecha, en base b.'},
{n:'Combinaciones',f:'n bits ⟹ 2^{n} valores, de 0 a 2^{n} − 1',d:'Para números sin signo. Los negativos se tratan en [[06.02]].'},
{n:'Bits necesarios',f:'bits(N) = ⌊log_{2} N⌋ + 1, con N ≥ 1',d:'Con N = 255 da 8 y con N = 256 da 9.'},
{n:'Agrupación',f:'1 cifra hexadecimal = 4 bits',d:'Se agrupa desde la derecha y se completan con ceros los bits que falten a la izquierda.'},
{n:'Máscara de un bit',f:'m = 1 << k = 2^{k}',d:'Un único 1 en la posición k.'}],
ejemplo:{t:'El 173 en las tres bases',p:['Quieres pasar 173 a binario y a hexadecimal. Divide entre dos y anota los restos hasta que el cociente sea 0. Antes de cada paso, intenta adelantar el resto: es 1 si el número es impar.'],
traza:{cab:['Número','Cociente','Resto','Peso del bit'],filas:[['173','86','1','1'],['86','43','0','2'],['43','21','1','4'],['21','10','1','8'],['10','5','0','16'],['5','2','1','32'],['2','1','0','64'],['1','0','1','128']]},
fin:['Leídos de abajo arriba, los restos forman `10101101`. Se comprueba sumando pesos: 128 + 32 + 8 + 4 + 1 = 173.','Para el hexadecimal, separa en `1010` y `1101`. Son 10 y 13, es decir, A y D. El resultado es `0xAD`, y 10 × 16 + 13 = 173 lo confirma.']},
codigo:[{t:'Convierte sin usar las funciones del lenguaje',p:['Python tiene `bin()` y `hex()`. Aquí se hace con divisiones para ver que el método es el mismo en cualquier base.'],
src:String.raw`CIFRAS = "0123456789ABCDEF"

def a_base(n, base):
    if n == 0:
        return "0"
    texto = ""
    while n > 0:
        n, resto = divmod(n, base)
        texto = CIFRAS[resto] + texto
    return texto

def a_decimal(texto, base):
    total = 0
    for c in texto:
        total = total * base + CIFRAS.index(c)
    return total

for n in [13, 173, 255, 256, 48879]:
    b = a_base(n, 2)
    h = a_base(n, 16)
    print(n, b, h, a_decimal(b, 2) == n == a_decimal(h, 16))`,
observa:['El resto nuevo se coloca delante del texto. Esa línea hace el trabajo de leer los restos de abajo arriba. Prueba también con la base 8.']},
{t:'Ocho interruptores en un byte',p:['Cada bit representa una luz de una casa. Se encienden, se apagan y se consultan sin tocar las demás.'],
src:String.raw`def ver(x):
    print(f"{x:08b}", f"0x{x:02X}", x)

luces = 0
luces = luces | (1 << 2)
ver(luces)
luces = luces | (1 << 5)
ver(luces)
luces = luces & ~(1 << 2)
ver(luces)
luces = luces ^ (1 << 0)
ver(luces)
print("¿Luz 5?", luces & (1 << 5) != 0)`,
observa:['Repite una de las líneas que encienden una luz. El valor no cambia, porque encender algo encendido no hace nada. Si repites la que alterna, sí.']}],
ejercicios:[
{p:'¿Qué valor decimal tiene el binario `1100101`?',r:101,pista:'Los pesos, desde la izquierda, son 64, 32, 16, 8, 4, 2 y 1.',sol:'64 + 32 + 4 + 1 = 101.',py:'print(0b1100101)'},
{p:'Escribe 188 en hexadecimal, sin el prefijo.',r:'BC',pista:'Divide entre 16. El cociente y el resto son las dos cifras.',sol:'188 = 11 × 16 + 12. El 11 es B y el 12 es C: `BC`.',py:'print(format(188,"X"))'},
{p:'¿Cuántos bits hacen falta como mínimo para dar un código distinto a 1.000 corredores?',r:10,u:'bits',pista:'Busca la primera potencia de dos que llegue a 1.000.',sol:'2^{9} = 512 no basta y 2^{10} = 1.024 sí. Sobran 24 códigos.',py:'print((1000-1).bit_length())'},
{p:'Un byte vale `0x5A`. ¿Qué valor decimal queda al apagar el bit 3?',r:82,pista:'`0x5A` es `0101 1010`. El bit 3 pesa 8.',sol:'0x5A vale 90 y tiene encendido el bit 3. Al apagarlo queda `0101 0010`, que son 82.',py:'print(0x5A & ~(1<<3))'}],
reto:{t:'Leer un color web',p:['Los colores web se escriben como `#1A7F3C`: dos cifras hexadecimales para el rojo, dos para el verde y dos para el azul. Completa `rgb(texto)` para que devuelva una tupla con los tres valores de 0 a 255. Debe aceptar mayúsculas y minúsculas.'],
plantilla:String.raw`def rgb(texto):
    # Quita la almohadilla y convierte cada pareja de cifras
    return (0, 0, 0)`,
solucion:String.raw`def rgb(texto):
    texto = texto[1:]
    return (int(texto[0:2], 16), int(texto[2:4], 16), int(texto[4:6], 16))`,
casos:[['rgb("#000000")','(0, 0, 0)'],['rgb("#FFFFFF")','(255, 255, 255)'],['rgb("#1A7F3C")','(26, 127, 60)'],['rgb("#ff8000")','(255, 128, 0)'],['rgb("#00000A")','(0, 0, 10)']],
comentario:'`int(texto, 16)` interpreta el texto en base 16. También podrías convertir las seis cifras en un solo número y separar los bytes con desplazamientos y máscaras.'},
practica:['Los colores web, las direcciones de memoria y las de las tarjetas de red se escriben en hexadecimal. Con `02:1A:7F:00:3C:5D` tienes seis bytes a la vista. En binario serían 48 cifras.','Los permisos de Linux son tres bits por grupo: lectura, escritura y ejecución. Por eso se escriben en octal, con una cifra por cada tres bits. `rwxr-x---` es `750`. Lo usarás en [[07.10]].','Un editor hexadecimal enseña los bytes de un archivo tal como están guardados. Los PNG empiezan siempre por `89 50 4E 47`, y los tres últimos de esos bytes son las letras PNG. Así un programa reconoce el formato aunque la extensión esté mal.'],
errores:[
['Leer los restos en el orden en que salen','El primer resto es el bit de la derecha. Si los lees de arriba abajo, el número queda invertido.'],
['Agrupar los bits desde la izquierda','`101101` se separa como `10 1101`, que es 2D. Si empiezas por la izquierda sale `1011 01`, que no equivale a nada.'],
['Creer que un byte llega a 256','Tiene 256 valores, pero el primero es el 0. El mayor es 255.'],
['Confundir `10` con `0x10`','El prefijo cambia el valor. Si lees un manual técnico, comprueba en qué base están los números.']],
test:[
['¿A cuántos bits equivale una cifra hexadecimal?',['Dos','Cuatro','Ocho'],1,'Hay 16 cifras y 16 = 2^{4}.'],
['¿Cuál es el mayor número sin signo de 8 bits?',['255','256','128'],0,'Hay 256 combinaciones y una de ellas representa el cero.'],
['Se añade un bit a un código. ¿Cuántas combinaciones hay ahora?',['Una más','El doble','Diez veces más'],1,'Cada combinación anterior se puede completar con un 0 o con un 1.'],
['¿Qué hace `x | (1 << 4)`?',['Apaga el bit 4','Enciende el bit 4','Divide x entre 16'],1,'Una disyunción con 1 da 1 y con 0 deja el bit como estaba.'],
['¿Qué número es `0x20` en decimal?',['20','32','200'],1,'El 2 ocupa la posición de los dieciseises: 2 × 16 = 32.']],
fuentes:[['Sistema binario · Wikipedia','https://es.wikipedia.org/wiki/Sistema_binario'],['Sistema hexadecimal · Wikipedia','https://es.wikipedia.org/wiki/Sistema_hexadecimal'],['Mask (computing) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Mask_(computing)']]
})

ampliar('05.04',{
minutos:55,
clave:'El álgebra de Boole trabaja con dos valores y tres operaciones. Sirve para demostrar que dos circuitos distintos hacen lo mismo y quedarse con el más sencillo. Las mismas reglas simplifican las condiciones de un programa.',
objetivos:['Evaluar expresiones booleanas con una tabla de verdad.','Simplificar usando absorción, factor común y De Morgan.','Escribir una expresión a partir de una tabla.','Comprobar si dos expresiones son equivalentes.'],
requiere:['03.01','05.03'],
abre:['05.05','05.07','09.04'],
desarrollo:[
{t:'Calcular con dos valores',p:[
'Una alarma debe sonar si está armada y se abre la puerta, o si está armada y se rompe la ventana, o si está armada y pasan las dos cosas. La frase es correcta y larga. ¿Hace falta un circuito para cada parte?',
'George Boole propuso en el siglo XIX tratar la lógica con reglas de cálculo. En 1937, Claude Shannon mostró que esas reglas describen los circuitos de interruptores. Desde entonces, diseñar lógica digital consiste en gran parte en transformar expresiones.',
'Hay tres operaciones básicas. La **conjunción** A·B vale 1 si ambas valen 1. La **disyunción** A + B vale 1 si alguna vale 1. La **negación** ¬A cambia el valor. Ojo con el signo +: aquí 1 + 1 = 1, porque no es una suma de números.',
'La negación se aplica primero, después el producto y al final la suma. A + B·C significa A + (B·C).']},
{t:'Las leyes que más se usan',p:[
'Algunas se parecen a las de los números, como el factor común: A·B + A·C = A·(B + C). Otras no tienen equivalente en la aritmética.',
{tabla:{cab:['Ley','Con suma','Con producto'],filas:[['Identidad','A + 0 = A','A·1 = A'],['Dominación','A + 1 = 1','A·0 = 0'],['Idempotencia','A + A = A','A·A = A'],['Complemento','A + ¬A = 1','A·¬A = 0'],['Absorción','A + A·B = A','A·(A + B) = A'],['Distributiva','A + B·C = (A + B)·(A + C)','A·(B + C) = A·B + A·C']],pie:'Cada pareja se obtiene cambiando + por · y 0 por 1. Se llama dualidad.'}},
'La **absorción** se entiende con una frase. «Entra si eres socio, o si eres socio y llevas entrada» es lo mismo que «entra si eres socio». La segunda parte no añade ningún caso.']},
{t:'De Morgan: negar una condición compuesta',p:[
'Lo contrario de «llueve y hace frío» no es «no llueve y no hace frío». Basta que falle una de las dos. Al negar, la conjunción pasa a disyunción y cada parte se niega: ¬(A·B) = ¬A + ¬B.',
'La otra ley es la simétrica: ¬(A + B) = ¬A·¬B. Para que no ocurra ninguna de las dos cosas tienen que faltar ambas.',
'En hardware, estas leyes permiten construir cualquier función solo con puertas NAND. En código sirven para invertir una condición sin equivocarse.']},
{t:'De una tabla a una expresión',p:[
'Si conoces la salida para cada combinación, puedes escribir la función sin inspiración. Toma cada fila con salida 1 y forma un producto con todas las variables: tal cual si vale 1, negada si vale 0. Ese producto se llama **minitérmino**. La suma de todos es la función.',
'El resultado es correcto, pero puede ser largo. Después se simplifica. El movimiento más útil es juntar dos términos que solo difieren en una variable: A·B·C + A·B·¬C = A·B·(C + ¬C) = A·B.',
'Los **mapas de Karnaugh** son una forma gráfica de encontrar esas parejas con tres o cuatro variables. Con muchas más, el trabajo lo hacen programas.']},
{t:'Cómo estar seguro de que dos expresiones son iguales',p:[
'Hay dos caminos. Puedes transformar una en otra aplicando leyes, o comparar sus tablas completas. Con n variables hay 2^{n} filas, así que la tabla es definitiva pero crece rápido: 8 filas con tres variables y más de un millón con veinte.',
'Una sola fila diferente demuestra que no son equivalentes. En cambio, coincidir en unas cuantas filas no demuestra nada.']}
],
formal:[
{n:'De Morgan',f:'¬(A·B) = ¬A + ¬B    ¬(A + B) = ¬A·¬B',d:'Cambia la operación y niega cada parte. Se extiende a cualquier número de variables.'},
{n:'Absorción',f:'A + A·B = A    A·(A + B) = A',d:'El término más largo no aporta casos nuevos.'},
{n:'Fusión de términos',f:'X·C + X·¬C = X',d:'Si el resultado no depende de C, esa variable desaparece.'},
{n:'Suma de minitérminos',f:'F = Σ m_{i}, para cada fila i con F = 1',d:'Forma canónica. Cada función tiene una sola, sin contar el orden.'},
{n:'Número de funciones',f:'2^{2^n} funciones distintas de n variables',d:'Con dos variables hay 16. Con tres, 256.'}],
ejemplo:{t:'La alarma, simplificada',p:[
'A indica que la alarma está armada, P que se abre la puerta y V que se rompe la ventana. La frase del principio queda F = A·P·¬V + A·¬P·V + A·P·V, un minitérmino por cada situación en la que debe sonar.'],
traza:{cab:['Paso','Expresión','Ley'],filas:[
['0','A·P·¬V + A·¬P·V + A·P·V','Punto de partida'],
['1','A·P·¬V + A·P·V + A·¬P·V + A·P·V','Idempotencia: se repite A·P·V'],
['2','A·P·(¬V + V) + A·V·(¬P + P)','Factor común dos veces'],
['3','A·P + A·V','Complemento e identidad'],
['4','A·(P + V)','Factor común']]},
fin:['De tres productos de tres variables se pasa a una puerta OR y una AND. La frase también se acorta: suena si está armada y falla la puerta o la ventana.','El paso 1 parece ir hacia atrás. Repetir un término no cambia el valor y permite emparejarlo con los otros dos.']},
codigo:[{t:'Comprueba equivalencias probando todas las filas',p:['Cada expresión es una función. `equivalentes` recorre todas las combinaciones y devuelve la primera en la que no coinciden, si existe.'],
src:String.raw`from itertools import product

def diferencia(f, g, n):
    for fila in product([0, 1], repeat=n):
        if bool(f(*fila)) != bool(g(*fila)):
            return fila
    return None

def larga(a, p, v):
    return (a and p and not v) or (a and not p and v) or (a and p and v)

def corta(a, p, v):
    return a and (p or v)

def sin_parentesis(a, p, v):
    return a and p or v

print("larga y corta:", diferencia(larga, corta, 3))
print("corta y sin paréntesis:", diferencia(corta, sin_parentesis, 3))

mal = lambda a, b: (not a) and (not b)
negada = lambda a, b: not (a and b)
print("De Morgan mal aplicado:", diferencia(negada, mal, 2))`,
observa:['La versión sin paréntesis hace sonar la alarma desarmada cuando se rompe la ventana. En Python, `and` se aplica antes que `or`, igual que el producto antes que la suma.']}],
ejercicios:[
{p:'¿Cuántas filas tiene la tabla de verdad de una función de 5 variables?',r:32,u:'filas',pista:'Cada variable duplica las filas.',sol:'2^{5} = 32.',py:'print(2**5)'},
{p:'¿En cuántas de las 8 combinaciones de A, B y C vale 1 la expresión A + B·C?',r:5,u:'combinaciones',pista:'Cuenta las de A = 1 y añade las que falten con A = 0.',sol:'Con A = 1 hay 4. Con A = 0 solo cumple B = C = 1. En total, 5.',py:'print(sum(1 for a in(0,1) for b in(0,1) for c in(0,1) if a or(b and c)))'},
{p:'Simplifica A·B + A·¬B + ¬A·B. Escribe el resultado sin espacios.',r:'A+B',pista:'Repite A·B y empareja.',sol:['A·B + A·¬B = A y A·B + ¬A·B = B. Queda A + B.','La tabla lo confirma: la expresión solo vale 0 con A = B = 0.'],py:'f=lambda a,b:(a and b)or(a and not b)or(not a and b)\nprint("A+B" if all(bool(f(a,b))==bool(a or b) for a in(0,1) for b in(0,1)) else "no")'}],
reto:{t:'Minitérminos de una función',p:['Completa `minterminos(f, n)`. Recibe una función de n entradas que valen 0 o 1 y devuelve la lista de números de fila en los que da verdadero. La fila se obtiene leyendo las entradas como un número binario: con entradas 1, 0, 1 es la fila 5.'],
plantilla:String.raw`def minterminos(f, n):
    # Recorre las 2 ** n filas y saca los bits de cada número
    return []`,
solucion:String.raw`def minterminos(f, n):
    filas = []
    for i in range(2 ** n):
        bits = [(i >> k) & 1 for k in range(n - 1, -1, -1)]
        if f(*bits):
            filas.append(i)
    return filas`,
casos:[['minterminos(lambda a, b: a and b, 2)','[3]'],['minterminos(lambda a, b: a != b, 2)','[1, 2]'],['minterminos(lambda a, b, c: a and (b or c), 3)','[5, 6, 7]'],['minterminos(lambda a: 0, 1)','[]'],['minterminos(lambda a: not a, 1)','[0]']],
comentario:'Dos funciones con el mismo número de entradas son equivalentes si tienen la misma lista. El desplazamiento `(i >> k) & 1` extrae el bit k, como en la ficha anterior.'},
practica:['En un programa aparecen condiciones como `if not (edad >= 18 and tiene_permiso)`. De Morgan la convierte en `if edad < 18 or not tiene_permiso`. A veces la segunda se lee mejor, y saber pasar de una a otra evita errores al refactorizar.','En los lenguajes de programación, `and` y `or` suelen dejar de evaluar en cuanto conocen el resultado. Por eso `if lista and lista[0] == 3` es segura y el orden contrario falla con la lista vacía. En el álgebra el orden no importa. En el código sí puede importar.','Las herramientas de diseño de chips reciben una descripción del circuito y buscan una versión equivalente con menos puertas o menos retardo. Después otra herramienta comprueba que la función sigue siendo la misma.'],
errores:[
['Negar sin cambiar la operación','¬(A·B) no es ¬A·¬B. Con A = 1 y B = 0, la primera vale 1 y la segunda 0.'],
['Tratar + como la suma de números','En esta álgebra 1 + 1 = 1. Tampoco se puede restar un término en los dos lados de una igualdad.'],
['Dar por buena una simplificación con dos pruebas','Hay que revisar todas las filas o justificar cada paso con una ley.'],
['Olvidar los paréntesis al sacar factor común','A·P + V y A·(P + V) difieren cuando A = 0 y V = 1.']],
test:[
['¿A qué equivale ¬(A + B)?',['¬A + ¬B','¬A·¬B','A·B'],1,'Para que no se cumpla ninguna, las dos tienen que ser falsas.'],
['¿Cuánto vale A + A·B?',['A','B','A·B'],0,'Es la absorción. Si A vale 1 el resultado es 1, y si vale 0 los dos términos son 0.'],
['¿Cuánto vale A·¬A?',['1','0','A'],1,'Una de las dos partes siempre es 0.'],
['Dos expresiones coinciden en 7 de 8 filas. ¿Son equivalentes?',['Sí','No','Solo si la fila distinta es la última'],1,'Una diferencia basta para que representen funciones distintas.'],
['¿Qué filas de la tabla se usan para formar los minitérminos?',['Las que tienen salida 1','Las que tienen salida 0','Solo la primera y la última'],0,'Cada una genera un producto que vale 1 solo en esa fila.']],
fuentes:[['Álgebra de Boole · Wikipedia','https://es.wikipedia.org/wiki/%C3%81lgebra_de_Boole'],['Leyes de De Morgan · Wikipedia','https://es.wikipedia.org/wiki/Leyes_de_De_Morgan'],['A Symbolic Analysis of Relay and Switching Circuits · Wikipedia (inglés)','https://en.wikipedia.org/wiki/A_Symbolic_Analysis_of_Relay_and_Switching_Circuits']]
})

ampliar('05.05',{
minutos:50,
clave:'Una puerta lógica convierte una operación booleana en un componente con entradas, salida y retardo. Con NAND puedes construir todas las demás. El camino más largo entre entrada y salida marca la velocidad del circuito.',
objetivos:['Reconocer las puertas básicas por su tabla de verdad.','Construir NOT, AND, OR y XOR solo con NAND.','Calcular el retardo de un circuito por su camino crítico.','Reconocer un pulso falso causado por retardos distintos.'],
requiere:['05.02','05.04'],
abre:['05.06','05.07','06.03'],
desarrollo:[
{t:'De la expresión al circuito',p:[
'La expresión A·(P + V) de [[05.04]] se convierte en dos componentes: una OR que recibe P y V, y una AND que recibe el resultado y A. Cada operador es una **puerta lógica** y cada variable un cable.',
'Un circuito así se llama **combinacional**: la salida depende solo de las entradas actuales. No recuerda nada. Para guardar un bit hará falta conectar una salida de vuelta a una entrada, como verás en [[05.08]].']},
{t:'Las puertas y qué pregunta responden',p:[
{tabla:{cab:['A','B','AND','OR','XOR','NAND','NOR','XNOR'],filas:[['0','0','0','0','0','1','1','1'],['0','1','0','1','1','1','0','0'],['1','0','0','1','1','1','0','0'],['1','1','1','1','0','0','0','1']]}},
{lista:['**AND**: ¿están todas a 1?','**OR**: ¿hay alguna a 1?','**XOR**: ¿son distintas? Con más entradas, ¿hay un número impar de unos?','**NAND**, **NOR** y **XNOR** dan el resultado contrario.','**NOT**, con una sola entrada, la invierte.']},
'Otra forma de ver AND es como una compuerta de paso. Si una entrada es un permiso, con permiso 1 sale la otra señal sin cambios y con permiso 0 sale siempre 0. XOR actúa como inversor controlado: con control 0 deja pasar el dato y con control 1 lo invierte.']},
{t:'NAND basta para todo',p:[
'Un conjunto de puertas es **universal** si con él se puede construir cualquier función. NAND lo es por sí sola, y NOR también.',
{lista:['NOT A = A NAND A','A AND B = NOT (A NAND B), que son dos NAND','A OR B = (NOT A) NAND (NOT B), que son tres NAND']},
'La tercera sale de De Morgan. Como cualquier tabla se escribe con NOT, AND y OR, tener estas tres es suficiente. Un chip real no usa únicamente NAND: combina varios tipos para ahorrar espacio y tiempo.',
'AND y OR juntas no bastan. Si todas las entradas son 1, cualquier combinación de ellas da 1, así que nunca podrán fabricar un NOT.']},
{t:'Las puertas tardan',p:[
'Cuando cambia una entrada, la salida tarda un poco en ajustarse. Es el **retardo de propagación**, del orden de picosegundos en un chip moderno y de nanosegundos en los chips sueltos de prácticas.',
'Si varias puertas van en cadena, los retardos se suman. Si van en paralelo, cuenta el más largo. El recorrido más lento de una entrada a la salida es el **camino crítico**. Marca cuánto hay que esperar antes de confiar en el resultado.',
'Por eso una AND de ocho entradas se organiza en árbol. En cadena son siete niveles y en árbol, tres, con el mismo número de puertas de dos entradas.']},
{t:'Pulsos falsos',p:[
'Piensa en F = A·¬A. Según el álgebra siempre vale 0. En el circuito, ¬A llega un poco después que A porque pasa por un inversor. Cuando A sube de 0 a 1, durante un instante la AND ve dos unos y la salida da un pulso.',
'A ese pulso se le llama **glitch** o azar lógico. No es un fallo de la tabla de verdad, sino del tiempo. En la mayoría de los circuitos se resuelve esperando a que todo se estabilice, y para eso sirve el reloj de [[05.09]].']}
],
formal:[
{n:'NAND como base',f:'¬A = A↑A    A·B = (A↑B)↑(A↑B)    A + B = (A↑A)↑(B↑B)',d:'El símbolo ↑ representa NAND.'},
{n:'XOR',f:'A⊕B = A·¬B + ¬A·B',d:'Vale 1 cuando las entradas son distintas. Con NAND se hace en cuatro puertas.'},
{n:'Paridad',f:'A_{1}⊕A_{2}⊕…⊕A_{n} = 1 ⟺ hay un número impar de unos',d:'El orden en que se encadenen no altera el resultado.'},
{n:'Llegada de una señal',f:'t(salida) = retardo de la puerta + máx t(entradas)',d:'Se aplica puerta a puerta desde las entradas.'},
{n:'Profundidad en árbol',f:'⌈log_{2} n⌉ niveles y n − 1 puertas',d:'Para combinar n señales con puertas AND u OR de dos entradas.'}],
ejemplo:{t:'Una XOR con cuatro NAND',p:[
'Estas son las conexiones: M = A NAND B. P = A NAND M. Q = B NAND M. La salida es S = P NAND Q. La primera puerta se comparte, y ahí está el ahorro.',
{figura:faGrafo({nodos:{A:[60,50],B:[60,170],M:[190,110],P:[330,50],Q:[330,170],S:[470,110]},aristas:[['A','M'],['B','M'],['A','P'],['M','P'],['M','Q'],['B','Q'],['P','S'],['Q','S']],dirigido:true,titulo:'Cuatro puertas NAND: M recibe A y B, P recibe A y M, Q recibe B y M, S recibe P y Q'}),pie:'M alimenta a las dos puertas intermedias. La señal atraviesa como máximo tres puertas.'},
'Calcula cada columna antes de descubrir la fila. Recuerda que NAND solo da 0 con las dos entradas a 1.'],
traza:{cab:['A','B','M','P','Q','S'],filas:[['0','0','1','1','1','0'],['0','1','1','1','0','1'],['1','0','1','0','1','1'],['1','1','0','1','1','0']]},
fin:['La columna S coincide con la de XOR. Para el retardo, si cada NAND tarda 10 ps, M está lista a los 10, P y Q a los 20 y S a los 30 ps. Hay cuatro puertas, pero el camino crítico solo cruza tres.']},
codigo:[{t:'Valor y tiempo de llegada',p:['Cada señal es una pareja: su valor y el instante en que queda estable. Todas las puertas de este modelo son NAND y tardan 10 ps.'],
src:String.raw`RETARDO = 10
usadas = 0

def nand(x, y):
    global usadas
    usadas += 1
    valor = 0 if x[0] and y[0] else 1
    return valor, RETARDO + max(x[1], y[1])

def no(x):
    return nand(x, x)

def y_logica(x, y):
    return no(nand(x, y))

def o_logica(x, y):
    return nand(no(x), no(y))

def xor(x, y):
    m = nand(x, y)
    return nand(nand(x, m), nand(y, m))

for nombre, f in [("AND", y_logica), ("OR", o_logica), ("XOR", xor)]:
    valores = []
    for a in [0, 1]:
        for b in [0, 1]:
            usadas = 0
            v, t = f((a, 0), (b, 0))
            valores.append(v)
    print(nombre, valores, "puertas:", usadas, "retardo:", t, "ps")`,
observa:['OR usa más puertas que AND y las dos tardan lo mismo, porque sus dos inversores trabajan a la vez. Cambia el instante inicial de B de 0 a 25 y observa cómo se retrasa la salida.']}],
ejercicios:[
{p:'Una puerta XOR de cinco entradas recibe 1, 0, 1, 1, 0. ¿Qué bit sale?',r:1,pista:'Cuenta los unos.',sol:'Hay tres unos, un número impar, así que sale 1.',py:'print(1^0^1^1^0)'},
{p:'Quieres una AND de 16 entradas con puertas AND de dos, en árbol. ¿Cuántos niveles tiene?',r:4,u:'niveles',pista:'Cada nivel reduce las señales a la mitad.',sol:'16, 8, 4, 2, 1: son 4 niveles. Usa 15 puertas, las mismas que en cadena.',py:'import math\nprint(math.ceil(math.log2(16)))'},
{p:'A y B entran en una XOR de 30 ps. Su salida y C entran en una AND de 20 ps. Todas las entradas cambian en el instante 0, salvo C, que llega a los 40 ps. ¿Cuándo es estable la salida?',r:60,u:'ps',pista:'La AND espera a la última de sus dos entradas.',sol:'La XOR está lista a los 30 ps y C a los 40. La AND añade 20 desde la última: 40 + 20 = 60 ps.',py:'print(max(0+30,40)+20)'}],
reto:{t:'El bit de paridad',p:['Al enviar datos se puede añadir un bit para que el total de unos sea siempre par. Completa `con_paridad(bits)`, que recibe una lista de ceros y unos y devuelve una lista nueva con ese bit al final. No modifiques la lista recibida.'],
plantilla:String.raw`def con_paridad(bits):
    # Encadena XOR sobre todos los bits
    return bits`,
solucion:String.raw`def con_paridad(bits):
    p = 0
    for b in bits:
        p = p ^ b
    return bits + [p]`,
casos:[['con_paridad([1, 0, 1, 1])','[1, 0, 1, 1, 1]'],['con_paridad([1, 1])','[1, 1, 0]'],['con_paridad([])','[0]'],['con_paridad([0, 0, 0])','[0, 0, 0, 0]'],['con_paridad([1])','[1, 1]']],
comentario:'El receptor hace XOR de todo lo recibido. Si sale 1, sabe que algo ha cambiado. Con dos bits alterados el resultado vuelve a ser 0 y el error no se detecta.'},
practica:['En los laboratorios se usan los chips de la serie 7400. El 7400 original contiene cuatro puertas NAND de dos entradas, justo las que necesita una XOR. Con una placa de pruebas y dos pulsadores puedes comprobar la tabla de esta ficha.','Los diseños grandes se describen en lenguajes como Verilog o VHDL. Escribes la función y una herramienta elige las puertas, las coloca y calcula el camino crítico. Si no cumple el tiempo pedido, toca reorganizar la lógica.','XOR aparece también en el software. Aplicada dos veces con la misma clave devuelve el dato original. Esa propiedad se usa en cifrado y en algunos sistemas de discos redundantes para reconstruir un disco perdido.'],
errores:[
['Confundir OR con XOR','En la lengua corriente, «café o té» suele excluir las dos cosas. La puerta OR da 1 también cuando ambas valen 1.'],
['Sumar el retardo de todas las puertas','Las que trabajan en paralelo no se esperan entre sí. Suma solo a lo largo del camino más lento.'],
['Creer que menos puertas siempre significa más rápido','El tiempo depende de la profundidad. Un circuito con más puertas en paralelo puede acabar antes.'],
['Unir dos salidas con un cable','Si una intenta poner 0 y otra 1, se forma un cortocircuito. Para combinar señales hace falta una puerta o un multiplexor.']],
test:[
['¿Cuándo vale 0 una NAND de dos entradas?',['Con las dos a 1','Con las dos a 0','Cuando son distintas'],0,'Es la negación de AND, que solo vale 1 en ese caso.'],
['¿Qué da XOR con dos entradas iguales?',['1','0','El valor de las entradas'],1,'XOR detecta diferencias. Si no las hay, da 0.'],
['¿Por qué AND y OR no forman un conjunto universal?',['Porque solo admiten dos entradas y hacen falta tres','Porque con todas las entradas a 1 no pueden dar 0','Porque son más lentas que NAND'],1,'Les falta una forma de invertir. Con NOT añadida sí se puede construir todo.'],
['¿Qué determina el camino crítico?',['El tiempo mínimo que hay que esperar para confiar en la salida','El número total de transistores que necesita el circuito completo','La tensión que debe dar la fuente'],0,'Es el recorrido más lento. Antes de que termine, la salida puede no ser definitiva.'],
['Según su tabla una salida debería valer siempre 0, y aparece un pulso breve. ¿Qué es lo más probable?',['Las leyes de Boole no se cumplen','Dos señales llegan con retardos distintos','Falta memoria'],1,'Durante un instante la puerta ve una combinación de valores antiguos y nuevos.']],
fuentes:[['Puerta lógica · Wikipedia','https://es.wikipedia.org/wiki/Puerta_l%C3%B3gica'],['NAND logic · Wikipedia (inglés)','https://en.wikipedia.org/wiki/NAND_logic'],['Propagation delay · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Propagation_delay']]
})

ampliar('05.06',{
minutos:55,
clave:'Un ordenador suma como tú en papel, columna a columna y llevando una. Con dos puertas se suma una columna sin acarreo y con cinco se completa. El problema de fondo es la espera: cada columna necesita el acarreo de la anterior.',
objetivos:['Construir un semisumador y un sumador completo.','Seguir el acarreo en una suma binaria de varios bits.','Restar reutilizando el mismo sumador.','Comparar el retardo de dos diseños de sumador.'],
requiere:['05.03','05.05'],
abre:['05.09','06.02','06.03'],
desarrollo:[
{t:'Sumar una columna',p:[
'En decimal, 7 + 5 da 2 y me llevo una. En binario ocurre lo mismo antes: 1 + 1 son dos, que se escribe `10`. Se apunta 0 y se lleva 1. A lo que se lleva se le llama **acarreo**.',
'Mira por separado las dos salidas. La suma vale 1 cuando los bits son distintos: es una XOR. El acarreo vale 1 cuando los dos son 1: es una AND. Con esas dos puertas tienes un **semisumador**.',
'Le falta algo. A partir de la segunda columna hay que sumar tres bits: los dos números y el acarreo que llega.']},
{t:'El sumador completo',p:[
'Un **sumador completo** recibe A, B y el acarreo de entrada C, y entrega la suma S y el acarreo de salida. El total va de 0 a 3, así que siempre cabe en esos dos bits.',
'Se construye con dos semisumadores. El primero suma A y B. El segundo suma ese resultado y C. Hay acarreo de salida si lo produce cualquiera de los dos, de modo que se unen con una OR. En total, cinco puertas.',
'Nunca producen acarreo los dos a la vez. Si A + B ya dio 2, su bit de suma es 0, y el segundo semisumador no puede llegar a 2.']},
{t:'Encadenar columnas',p:[
'Para sumar números de n bits se ponen n sumadores completos en fila. El acarreo de salida de cada uno entra en el siguiente. Es el sumador con **propagación de acarreo**, o ripple carry.',
{figura:faGrafo({nodos:{'S0':[80,60],'S1':[210,60],'S2':[340,60],'S3':[470,60]},aristas:[['S0','S1','acarreo'],['S1','S2','acarreo'],['S2','S3','acarreo']],dirigido:true,ruta:['S0','S1','S2','S3'],etiquetas:{S0:'A0 + B0',S1:'A1 + B1',S2:'A2 + B2',S3:'A3 + B3'},alto:120,titulo:'Cuatro sumadores completos en fila que se pasan el acarreo'}),pie:'El bit menos significativo está a la izquierda en este dibujo para seguir el sentido del acarreo.'},
'El acarreo que sale de la última columna indica que el resultado no cabe en n bits, si los números no tienen signo. Con 4 bits, 9 + 8 = 17 deja `0001` y un acarreo de 1. Si ignoras ese aviso, lees 1.']},
{t:'Restar con el mismo circuito',p:[
'Para calcular A − B se suma A con el **complemento a dos** de B, que se obtiene invirtiendo sus bits y sumando 1. El circuito aprovecha dos detalles: una XOR invierte un bit si su otra entrada es 1, y el acarreo inicial del sumador puede ser ese 1 que falta.',
'Basta una señal de control. Si vale 0, B pasa igual y el acarreo inicial es 0: suma. Si vale 1, B se invierte y el acarreo inicial es 1: resta. El sumador no sabe qué está haciendo. Los negativos se explican en [[06.02]].']},
{t:'El acarreo es lo lento',p:[
'Suma `1111` y `0001`. El acarreo nace en la primera columna y recorre todas hasta la última. Con 64 bits, ese camino crítico es largo y obligaría a bajar la velocidad del procesador.',
'La mejora consiste en calcular los acarreos antes. Cada columna sabe desde el principio si **genera** uno, porque A y B son 1, o si **propagará** el que le llegue, porque solo uno de los dos es 1. Con esos datos se decide el acarreo de grupos enteros a la vez.',
'Es el sumador con **acarreo anticipado**. Usa más puertas a cambio de un retardo que crece de forma logarítmica en lugar de proporcional a los bits. Es un intercambio muy habitual: superficie por tiempo.']}
],
formal:[
{n:'Semisumador',f:'S = A⊕B    C_{sal} = A·B',d:'Suma dos bits sin acarreo de entrada.'},
{n:'Sumador completo',f:'S = A⊕B⊕C    C_{sal} = A·B + C·(A⊕B)',d:'Se cumple A + B + C = 2·C_{sal} + S, ahora con sumas de números.'},
{n:'Generar y propagar',f:'g_{i} = A_{i}·B_{i}    p_{i} = A_{i}⊕B_{i}    c_{i+1} = g_{i} + p_{i}·c_{i}',d:'Una columna produce acarreo o deja pasar el que recibe.'},
{n:'Resta',f:'A − B = A + ¬B + 1, en n bits',d:'El acarreo final se descarta. ¬B invierte los n bits.'},
{n:'Retardo del sumador en fila',f:'T(n) = Θ(n)',d:'El peor caso ocurre cuando un acarreo cruza todas las columnas.'}],
ejemplo:{t:'11 + 6 con cuatro bits',p:['11 es `1011` y 6 es `0110`. Empieza por la derecha y suma tres bits en cada columna. Adelanta el total antes de descubrir la fila.'],
traza:{cab:['Columna','A','B','Entra','Total','Suma','Sale'],filas:[['0 (pesa 1)','1','0','0','1','1','0'],['1 (pesa 2)','1','1','0','2','0','1'],['2 (pesa 4)','0','1','1','2','0','1'],['3 (pesa 8)','1','0','1','2','0','1']]},
fin:['Los cuatro bits de suma son `0001` y sale un acarreo. Con ese quinto bit el número es `10001`, que vale 17. Si solo guardas cuatro bits, queda 1, que es 17 − 16.','La columna 1 genera el acarreo. Las columnas 2 y 3 solo lo dejan pasar, porque en cada una hay un único 1.']},
codigo:[{t:'Un sumador hecho de puertas',p:['Las listas guardan el bit menos significativo primero. La misma función suma y resta según el valor de `restar`.'],
src:String.raw`def completo(a, b, c):
    parcial = a ^ b
    return parcial ^ c, (a & b) | (parcial & c)

def a_bits(n, ancho):
    return [(n >> i) & 1 for i in range(ancho)]

def a_numero(bits):
    return sum(b << i for i, b in enumerate(bits))

def operar(x, y, ancho, restar=0):
    acarreo = restar
    salida = []
    for a, b in zip(a_bits(x, ancho), a_bits(y, ancho)):
        s, acarreo = completo(a, b ^ restar, acarreo)
        salida.append(s)
    return a_numero(salida), acarreo

for x, y in [(11, 6), (5, 3), (15, 1)]:
    print(x, "+", y, "=", operar(x, y, 4))
for x, y in [(11, 6), (6, 6), (3, 5)]:
    print(x, "-", y, "=", operar(x, y, 4, 1))

errores = 0
for x in range(16):
    for y in range(16):
        total, sale = operar(x, y, 4)
        if total + 16 * sale != x + y:
            errores += 1
print("fallos en 256 sumas:", errores)`,
observa:['En 3 − 5 sale 14 con acarreo 0. En una resta sin signo hecha así, el acarreo 0 avisa de que falta. Leído en complemento a dos con cuatro bits, `1110` es −2.']}],
ejercicios:[
{p:'Un sumador completo recibe A = 1, B = 1 y C = 1. ¿Qué total representan sus dos salidas juntas?',r:3,pista:'El acarreo de salida pesa 2.',sol:'S = 1 y el acarreo es 1: 2 + 1 = 3.',py:'print(1+1+1)'},
{p:'En un sumador de 8 bits sin signo se suman 200 y 100. ¿Qué número queda en los 8 bits?',r:44,pista:'El acarreo que se pierde pesa 256.',sol:'200 + 100 = 300. Al descartar 256 quedan 44.',py:'print((200+100)%256)'},
{p:'Un sumador en fila de 32 bits tarda 20 ps en pasar el acarreo por cada columna. Contando solo ese recorrido, ¿cuántos picosegundos tarda en el peor caso?',r:640,u:'ps',pista:'El acarreo cruza todas las columnas.',sol:'32 × 20 = 640 ps. Con 64 bits serían 1.280.',py:'print(32*20)'},
{p:'¿Cuántas columnas generan acarreo por sí mismas, sin contar las que lo propagan, al sumar `1101` y `0101`?',r:2,u:'columnas',pista:'Busca las columnas con los dos bits a 1.',sol:'Coinciden dos unos en la columna que pesa 1 y en la que pesa 4.',py:'print(bin(0b1101&0b0101).count("1"))'}],
reto:{t:'El acarreo más largo',p:['Completa `recorrido(x, y, ancho)`. Devuelve el mayor número de columnas seguidas que recibieron un acarreo igual a 1 durante la suma. Con 11 + 6 en 4 bits son 2: las columnas 2 y 3.'],
plantilla:String.raw`def recorrido(x, y, ancho):
    # Recorre los bits, lleva el acarreo y cuenta la racha
    return -1`,
solucion:String.raw`def recorrido(x, y, ancho):
    acarreo = 0
    racha = mejor = 0
    for i in range(ancho):
        racha = racha + 1 if acarreo else 0
        mejor = max(mejor, racha)
        total = ((x >> i) & 1) + ((y >> i) & 1) + acarreo
        acarreo = total // 2
    return mejor`,
casos:[['recorrido(11, 6, 4)','2'],['recorrido(0, 0, 4)','0'],['recorrido(15, 1, 4)','3'],['recorrido(255, 1, 8)','7'],['recorrido(5, 5, 4)','1'],['recorrido(10, 5, 4)','0']],
comentario:'La primera columna no recibe acarreo, así que el máximo es `ancho − 1`. Con números al azar las rachas suelen ser cortas, pero el circuito tiene que esperar siempre lo que exige el peor caso.'},
practica:['La suma está en todas partes dentro de un procesador: calcula direcciones de memoria, avanza a la siguiente instrucción y compara números restándolos. Mejorar el sumador beneficia a casi todos los programas.','El desbordamiento se nota en el software. En C o en Java, un entero de 32 bits que supera su máximo no crece más. En Python los enteros se amplían solos, así que el mismo cálculo puede dar resultados distintos al pasar el código a otro lenguaje.','Para multiplicar, un circuito forma varios productos parciales y los suma. Los sumadores completos sirven ahí para reducir tres números a dos sin esperar a que los acarreos se propaguen.'],
errores:[
['Usar semisumadores en todas las columnas','Solo admiten dos entradas. Desde la segunda columna hace falta sitio para el acarreo.'],
['Olvidar el último acarreo','Con n bits por sumando, el resultado puede necesitar n + 1. Guárdalo o comprueba si es 1.'],
['Invertir y no sumar 1','El complemento a dos tiene dos partes. Si falta el 1, la resta queda corta en una unidad.'],
['Medir con un caso favorable','Sumar 0 y 0 no mueve ningún acarreo. El tiempo de un circuito se fija con el recorrido más largo.']],
test:[
['¿Qué puerta calcula el bit de suma de un semisumador?',['AND','XOR','NOR'],1,'El bit de suma es 1 cuando los dos bits son distintos.'],
['¿Cuándo una columna genera un acarreo aunque no le llegue ninguno?',['Con A y B a 1','Con solo uno de los dos a 1','Con A y B a 0'],0,'1 + 1 ya suma dos. Con un único 1 solo puede dejar pasar el que reciba.'],
['¿Cómo se resta con un sumador?',['Se intercambian los números','Se invierte el segundo y se pone 1 en el acarreo inicial','Se borra el último acarreo antes de empezar'],1,'Eso equivale a sumar el complemento a dos.'],
['¿Qué ventaja tiene el acarreo anticipado?',['Usa menos puertas','Reduce el tiempo de espera','Evita los desbordamientos'],1,'Calcula varios acarreos a la vez a cambio de más circuito.'],
['Sumas dos números de 8 bits sin signo. ¿Cuántos bits bastan siempre para el resultado?',['8','9','16'],1,'El máximo es 255 + 255 = 510, menor que 512 = 2^{9}.']],
fuentes:[['Sumador · Wikipedia','https://es.wikipedia.org/wiki/Sumador'],['Carry-lookahead adder · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Carry-lookahead_adder'],['Adder (electronics) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Adder_(electronics)']]
})

ampliar('05.07',{
minutos:50,
clave:'Un multiplexor elige una entrada entre varias y la lleva a la salida. Un decodificador hace el camino opuesto: activa una sola línea entre muchas. Con ellos un procesador escoge qué registro leer y qué operación aprovechar.',
objetivos:['Calcular cuántas líneas de selección necesita un multiplexor.','Construir uno grande a partir de otros pequeños.','Implementar una tabla de verdad con un multiplexor.','Distinguir multiplexor, demultiplexor y decodificador.'],
requiere:['05.04','05.05'],
abre:['05.09','06.03','06.04'],
desarrollo:[
{t:'Muchos datos, un solo cable',p:[
'Cuatro sensores envían un bit cada uno y solo hay un cable hasta la pantalla. No puedes unir los cuatro, porque uno puede poner 0 y otro 1. Hace falta un circuito que deje pasar el que pidas.',
'Eso es un **multiplexor**, o mux. Tiene entradas de datos, unas líneas de **selección** y una salida. El número escrito en las líneas de selección indica qué dato sale. Con dos líneas eliges entre cuatro entradas, con tres entre ocho.',
'Un mux de n entradas necesita ⌈log_{2} n⌉ líneas de selección. Con seis datos hacen falta tres líneas y sobran dos códigos. Hay que decidir qué ocurre con ellos.']},
{t:'Por dentro',p:[
'El de dos entradas se expresa como Y = ¬S·D_{0} + S·D_{1}. Cada AND deja pasar su dato o lo bloquea. Como S y ¬S son contrarias, solo uno de los dos caminos está abierto, y la OR junta el resultado.',
'Para elegir entre cuatro puedes usar tres mux de dos entradas. Dos hacen la primera ronda con el bit bajo de selección y el tercero escoge entre los ganadores con el bit alto. Es un torneo: para n entradas hacen falta n − 1 mux de dos y ⌈log_{2} n⌉ rondas.',
'Si los datos son palabras de 32 bits, se colocan 32 multiplexores en paralelo que comparten la misma selección.']},
{t:'Decodificadores: del número a la línea',p:[
'Un **decodificador** recibe un número binario y activa una única salida, la de ese número. Con 3 bits de entrada controla 8 salidas. Es lo que hace falta para escribir en una memoria: la dirección es un número y hay que activar una sola fila.',
'Un **demultiplexor** reparte un dato: lo lleva a la salida elegida y deja las demás a 0. Se obtiene de un decodificador haciendo una AND de cada línea con el dato.',
{tabla:{cab:['Circuito','Entra','Sale'],filas:[['Multiplexor','Varios datos y una selección','El dato elegido'],['Demultiplexor','Un dato y una selección','El dato en una de varias salidas'],['Decodificador','Un número','Una línea activa'],['Codificador','Una línea activa','Su número']]}}]},
{t:'Una tabla de verdad dentro de un mux',p:[
'Conecta las variables de una función a las líneas de selección. Cada combinación escoge una entrada distinta. Si pones en cada entrada fija el valor que la función debe dar en esa fila, el mux calcula la función.',
'No hace falta simplificar nada: se copia la columna de resultados. Así funcionan las **tablas de consulta** o LUT de las FPGA, chips que se pueden reconfigurar. Cambiar el circuito consiste en escribir otros bits en esas tablas.']},
{t:'Elegir en lugar de decidir',p:[
'Un programa con `if` ejecuta una rama u otra. Un circuito combinacional no puede hacer eso: todas sus puertas están siempre ahí. Lo habitual es calcular los dos resultados y escoger uno con un multiplexor.',
'Verás ese patrón en la unidad aritmético-lógica de [[06.03]]. El sumador, la AND y la XOR trabajan a la vez, y el código de operación selecciona cuál sale.']}
],
formal:[
{n:'Mux de dos entradas',f:'Y = ¬S·D_{0} + S·D_{1}',d:'Con S = 0 sale D_{0} y con S = 1 sale D_{1}.'},
{n:'Líneas de selección',f:'k = ⌈log_{2} n⌉',d:'Para elegir entre n entradas. Sobran 2^{k} − n códigos.'},
{n:'Mux general',f:'Y = Σ m_{i}(S)·D_{i}',d:'m_{i} es el minitérmino que vale 1 solo cuando S representa el número i.'},
{n:'Decodificador',f:'O_{i} = 1 ⟺ S = i',d:'Con k bits de entrada tiene 2^{k} salidas y solo una activa.'},
{n:'Árbol de mux',f:'n − 1 mux de dos entradas, ⌈log_{2} n⌉ niveles',d:'Para reunir n datos de un bit.'}],
ejemplo:{t:'Elegir entre cuatro sensores',p:['Los datos son D0 = 1, D1 = 0, D2 = 0 y D3 = 1. La selección S1S0 se lee como un número de dos bits. La primera ronda compara D0 con D1 y D2 con D3 usando S0. La segunda usa S1.'],
traza:{cab:['S1','S0','Gana entre D0 y D1','Gana entre D2 y D3','Salida'],filas:[['0','0','D0 = 1','D2 = 0','1 (D0)'],['0','1','D1 = 0','D3 = 1','0 (D1)'],['1','0','D0 = 1','D2 = 0','0 (D2)'],['1','1','D1 = 0','D3 = 1','1 (D3)']]},
fin:['Los datos de las entradas son 1, 0, 0, 1. Vistos como columna de una tabla de verdad, son la función XNOR de S1 y S0. Sin proponértelo, has construido un comparador de igualdad de dos bits.']},
codigo:[{t:'Un torneo de multiplexores',p:['`mux` reduce la lista a la mitad en cada ronda. Los bits de selección se dan con el menos significativo primero.'],
src:String.raw`def mux2(d0, d1, s):
    return ((1 - s) & d0) | (s & d1)

def mux(datos, seleccion):
    ronda = datos
    for s in seleccion:
        ronda = [mux2(ronda[i], ronda[i + 1], s) for i in range(0, len(ronda), 2)]
        print("   quedan", ronda)
    return ronda[0]

sensores = [1, 0, 0, 1, 1, 1, 0, 0]
for elegido in [3, 6]:
    bits = [(elegido >> k) & 1 for k in range(3)]
    print("sensor", elegido, "selección", bits)
    print("salida", mux(sensores, bits))

# La mayoría de tres votos, copiada de su tabla de verdad
mayoria = [0, 0, 0, 1, 0, 1, 1, 1]
print("votos 1, 0, 1")
print("resultado", mux(mayoria, [1, 0, 1]))`,
observa:['La función `mux` es la misma para leer sensores y para calcular la mayoría. Cambia la lista `mayoria` por otros ocho bits y tendrás otra función de tres variables.']}],
ejercicios:[
{p:'¿Cuántas líneas de selección necesitas para elegir entre 12 entradas?',r:4,u:'líneas',pista:'Con tres solo distingues ocho.',sol:'2^{4} = 16 es la primera potencia que llega a 12. Quedan 4 códigos sin usar.',py:'import math\nprint(math.ceil(math.log2(12)))'},
{p:'Quieres elegir entre 8 registros de 32 bits usando mux de dos entradas de un bit. ¿Cuántos hacen falta?',r:224,u:'mux',pista:'Calcula primero los que necesita un solo bit.',sol:'Para un bit, 8 − 1 = 7. Para los 32 bits, 7 × 32 = 224.',py:'print(7*32)'},
{p:'Un decodificador recibe `101`, con el bit más significativo a la izquierda. ¿Qué número de salida se activa?',r:5,pista:'Lee la entrada como un número binario.',sol:'`101` es 4 + 1 = 5. Se activa la salida 5 y las otras siete quedan a 0.',py:'print(int("101",2))'}],
reto:{t:'Decodificador con permiso',p:['Completa `decodificar(n, bits, permiso)`. Devuelve una lista de 2^{bits} ceros con un 1 en la posición n si `permiso` vale 1. Si vale 0, todas las salidas son 0.'],
plantilla:String.raw`def decodificar(n, bits, permiso):
    # Una salida por cada número posible
    return []`,
solucion:String.raw`def decodificar(n, bits, permiso):
    return [1 if permiso and i == n else 0 for i in range(2 ** bits)]`,
casos:[['decodificar(2, 2, 1)','[0, 0, 1, 0]'],['decodificar(2, 2, 0)','[0, 0, 0, 0]'],['decodificar(0, 1, 1)','[1, 0]'],['decodificar(7, 3, 1)','[0, 0, 0, 0, 0, 0, 0, 1]'],['sum(decodificar(9, 4, 1))','1']],
comentario:'Si conectas el dato al permiso, este mismo circuito es un demultiplexor. La entrada de permiso también sirve para unir varios decodificadores pequeños en uno mayor.'},
practica:['Una placa con pocos pines puede leer muchos sensores con un chip multiplexor. Tres pines eligen el canal y uno recibe el dato. A cambio, no se leen todos a la vez: hay que recorrerlos y dejar un pequeño tiempo de espera tras cada cambio.','En una FPGA, una LUT de cuatro entradas guarda 16 bits. Las herramientas reparten el circuito entre miles de estas tablas. Por eso allí una función complicada de cuatro variables ocupa lo mismo que una AND.','En telecomunicaciones, multiplexar significa compartir un medio entre varias señales. Se puede repartir el tiempo, las frecuencias o los colores de la luz en una fibra. La idea de fondo coincide con la del circuito: muchos datos por un mismo camino.'],
errores:[
['Confundir líneas de selección con entradas','Un mux de ocho entradas tiene ocho datos y tres líneas de selección, once cables en total.'],
['Leer los bits de selección al revés','S1S0 = 10 elige D2. Con el orden cambiado elegirías D1. Decide qué bit pesa más y anótalo.'],
['Confundir decodificador y demultiplexor','El decodificador activa una línea. El demultiplexor lleva hasta ella un dato que puede ser 0 o 1.'],
['Olvidar los códigos sobrantes','Si solo hay seis entradas, los códigos 6 y 7 también pueden aparecer. Asígnales un valor conocido.']],
test:[
['¿Qué hace un multiplexor?',['Suma los bits que recibe y da el total','Lleva a la salida una de sus entradas','Guarda el último bit que ha recibido'],1,'La selección decide cuál. No tiene memoria.'],
['Un mux de dos entradas tiene D0 = 1, D1 = 0 y S = 1. ¿Qué sale?',['1','0','No se puede saber'],1,'Con S = 1 sale D1, que vale 0.'],
['¿Cuántas salidas tiene un decodificador de 4 bits de entrada?',['4','8','16'],2,'Una por cada número de 4 bits: 2^{4}.'],
['¿Cómo se implementa una función de tres variables con un mux de ocho entradas?',['Con las variables en la selección y la columna de resultados en los datos','Con las variables en los datos y la columna de resultados en la selección','No se puede sin añadir puertas a la salida'],0,'Cada fila de la tabla escoge su propio resultado.'],
['¿Qué circuito activa una sola fila de una memoria a partir de su dirección?',['Un multiplexor','Un decodificador','Un sumador completo'],1,'Convierte el número de la dirección en una línea activa.']],
fuentes:[['Multiplexor · Wikipedia','https://es.wikipedia.org/wiki/Multiplexor'],['Decodificador · Wikipedia','https://es.wikipedia.org/wiki/Decodificador'],['Lookup table · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Lookup_table']]
})

ampliar('05.08',{
minutos:55,
clave:'Si la salida de un circuito vuelve a su entrada, el circuito puede recordar. Un biestable mantiene un 0 o un 1 hasta que se le ordena cambiar. El flanco del reloj decide el instante exacto en que mira el dato.',
objetivos:['Explicar por qué la realimentación permite guardar un bit.','Seguir un latch SR y reconocer su combinación prohibida.','Distinguir un latch de un flip-flop D.','Comprobar los tiempos de preparación y mantenimiento.'],
requiere:['05.05','05.07'],
abre:['05.09','05.10','06.04'],
desarrollo:[
{t:'Un circuito que recuerda',p:[
'Pulsas el botón de una lámpara de mesa y la luz se queda encendida al soltarlo. El botón ya no aprieta, así que algo tiene que recordar la última orden. Ninguna combinación de puertas de las fichas anteriores puede hacerlo, porque su salida depende solo de las entradas presentes.',
'La solución es devolver la salida a la entrada. Pon dos inversores en círculo: si el primero saca 1, el segundo saca 0, que a su vez mantiene el 1 del primero. También es estable la situación contraria. Son dos estados que se sostienen solos: un **biestable**, capaz de guardar un bit.',
'Ese círculo no se puede controlar desde fuera. Hay que añadir entradas.']},
{t:'El latch SR',p:[
'Sustituye los inversores por dos puertas NOR cruzadas. La entrada S, de set, pone la salida Q a 1. La entrada R, de reset, la pone a 0. Con las dos a 0, Q conserva su valor: es el modo de memoria.',
{tabla:{cab:['S','R','Q siguiente','Qué hace'],filas:[['0','0','Q anterior','Recuerda'],['1','0','1','Pone a 1'],['0','1','0','Pone a 0'],['1','1','Prohibido','Las dos salidas quedan a 0']]}},
'La última fila causa problemas. Q y su complementaria dejan de ser opuestas. Si después S y R bajan a la vez, el valor final depende de qué puerta sea un poco más rápida. No se puede predecir a partir de la tabla.']},
{t:'El latch D: transparente mientras hay permiso',p:[
'Para evitar el caso prohibido, se usa una sola entrada de dato D y se obtiene R como su contraria. Se añade una señal de permiso E. Con E = 1, la salida copia a D en todo momento. Con E = 0, conserva el último valor.',
'Se dice que es **transparente** mientras E vale 1. Si D cambia tres veces en ese tiempo, Q también. Eso complica los circuitos en los que la salida vuelve a la entrada: el nuevo valor puede dar la vuelta varias veces durante el mismo permiso.']},
{t:'El flip-flop D: solo cuenta el flanco',p:[
'Se encadenan dos latches con permisos opuestos, llamados maestro y esclavo. Cuando el reloj está a 0, el maestro sigue a D y el esclavo está cerrado. Al subir el reloj, el maestro se cierra con lo que tenía y el esclavo lo muestra.',
'El efecto es que la salida solo cambia en el **flanco de subida**, el paso de 0 a 1. Lo que haga D el resto del tiempo no llega a Q. Es el componente con el que se construyen los registros de [[05.09]].',
'En el uso habitual, **latch** es el que responde al nivel y **flip-flop** el que responde al flanco. Algunos textos en español llaman biestable a los dos, así que mira siempre cuándo cambia.']},
{t:'No le muevas el dato en la foto',p:[
'El flip-flop hace una foto de D en el flanco. Si D se mueve justo entonces, la foto sale borrosa. Por eso el fabricante pide que D esté quieta un poco antes, el **tiempo de preparación** o setup, y un poco después, el **tiempo de mantenimiento** o hold.',
'Si no se respeta, la salida puede entrar en **metaestabilidad**: se queda un rato entre 0 y 1 antes de caer hacia un lado. Le pasa a cualquier señal que venga de fuera sin relación con el reloj, como un botón. Se reduce el riesgo pasando la señal por dos flip-flops seguidos.']}
],
formal:[
{n:'Latch SR con NOR',f:'Q = ¬(R + Q̄)    Q̄ = ¬(S + Q)',d:'Las dos ecuaciones se cumplen a la vez. Con S = R = 0 tienen dos soluciones estables.'},
{n:'Latch D',f:'Q⁺ = E·D + ¬E·Q',d:'Q⁺ es el valor siguiente. Es un multiplexor con la salida conectada a una entrada.'},
{n:'Flip-flop D',f:'en cada flanco de subida: Q⁺ = D',d:'Entre flancos, Q no cambia.'},
{n:'Ventana de seguridad',f:'D estable desde t − t_{setup} hasta t + t_{hold}',d:'t es el instante del flanco.'},
{n:'Capacidad',f:'n biestables guardan n bits y permiten 2^{n} estados',d:'Con tres biestables se distinguen ocho situaciones.'}],
ejemplo:{t:'Latch y flip-flop ante la misma señal',p:['Los dos reciben el mismo dato D y el mismo reloj, y empiezan con 0. El latch es transparente con el reloj a 1. El flip-flop solo mira en el flanco de subida. Predice las dos salidas en cada instante.'],
traza:{cab:['Instante','Reloj','D','Latch','Flip-flop','Motivo'],filas:[
['1','0','1','0','0','El reloj está a 0'],
['2','1','1','1','1','Flanco de subida con D = 1'],
['3','1','0','0','1','El latch sigue a D'],
['4','0','1','0','1','Los dos conservan'],
['5','1','0','0','0','Flanco de subida con D = 0'],
['6','1','1','1','0','El latch vuelve a seguir a D']]},
fin:['En los instantes 3 y 6 no hay flanco. El latch cambia y el flip-flop no. En el instante 4, D vale 1, pero ninguno lo recoge porque el reloj está a 0.','Se supone que en cada fila D cambia antes que el reloj y que respeta el tiempo de preparación.']},
codigo:[{t:'Dos memorias, una señal',p:['Cada clase guarda su bit entre llamadas. El flip-flop necesita recordar además el valor anterior del reloj para reconocer el flanco.'],
src:String.raw`class Latch:
    def __init__(self):
        self.q = 0
    def paso(self, reloj, d):
        if reloj == 1:
            self.q = d
        return self.q

class FlipFlop:
    def __init__(self):
        self.q = 0
        self.antes = 0
    def paso(self, reloj, d):
        if self.antes == 0 and reloj == 1:
            self.q = d
        self.antes = reloj
        return self.q

reloj = [0, 1, 1, 0, 1, 1, 0, 1]
dato  = [1, 1, 0, 1, 0, 1, 1, 1]
latch, ff = Latch(), FlipFlop()
sale_l, sale_f = [], []
for c, d in zip(reloj, dato):
    sale_l.append(latch.paso(c, d))
    sale_f.append(ff.paso(c, d))

for nombre, lista in [("reloj", reloj), ("dato", dato), ("latch", sale_l), ("flip-flop", sale_f)]:
    print(f"{nombre:>10}", "".join("█" if x else "_" for x in lista))`,
observa:['Cambia el dato en un instante en el que el reloj ya estaba a 1. La línea del latch se modifica y la del flip-flop no.']}],
ejercicios:[
{p:'Un latch SR recibe estas órdenes seguidas: S = 1, R = 0; después S = 0, R = 0; después S = 0, R = 1; después S = 0, R = 0. ¿Cuánto vale Q al final?',r:0,pista:'La última orden que no sea «recuerda» decide.',sol:'Set lo pone a 1, después lo conserva, reset lo pone a 0 y después conserva ese 0.',py:'q=0\nfor s,r in [(1,0),(0,0),(0,1),(0,0)]:\n    q=1 if s else 0 if r else q\nprint(q)'},
{p:'Un flip-flop tiene un tiempo de preparación de 3 ns y de mantenimiento de 1 ns. El flanco llega en el instante 50 ns. ¿Cuál es el último instante en que puede cambiar D antes del flanco?',r:47,u:'ns',pista:'D debe llevar 3 ns quieta.',sol:'50 − 3 = 47 ns. Tampoco puede volver a cambiar hasta los 51 ns.',py:'print(50-3)'},
{p:'¿Cuántos biestables hacen falta como mínimo para distinguir 20 estados?',r:5,u:'biestables',pista:'Con n biestables hay 2^{n} estados.',sol:'Con 4 hay 16 y no bastan. Con 5 hay 32.',py:'print((20-1).bit_length())'}],
reto:{t:'Buscar los flancos',p:['Completa `muestrear(reloj, dato)`. Recibe dos listas de igual longitud y devuelve la lista de valores que captura un flip-flop D: el dato en cada instante en que el reloj pasa de 0 a 1. Antes de empezar, el reloj estaba a 0.'],
plantilla:String.raw`def muestrear(reloj, dato):
    # Compara cada valor del reloj con el anterior
    return None`,
solucion:String.raw`def muestrear(reloj, dato):
    capturas = []
    antes = 0
    for c, d in zip(reloj, dato):
        if antes == 0 and c == 1:
            capturas.append(d)
        antes = c
    return capturas`,
casos:[['muestrear([0, 1, 1, 0, 1], [0, 1, 0, 0, 0])','[1, 0]'],['muestrear([1, 1, 1], [1, 0, 0])','[1]'],['muestrear([0, 0, 0], [1, 1, 1])','[]'],['muestrear([], [])','[]'],['muestrear([1, 0, 1, 0], [0, 1, 1, 0])','[0, 1]']],
comentario:'Si escribes solo `if c == 1`, obtienes un latch: recogerías también los instantes en que el reloj sigue a 1.'},
practica:['Las memorias rápidas de los procesadores, las SRAM, guardan cada bit en un par de inversores cruzados con transistores de acceso. Mantienen el dato mientras haya alimentación. La RAM principal usa otra técnica, con un condensador por bit que hay que recargar.','Un pulsador mecánico rebota y da varios pulsos en unos milisegundos. Si cuentas flancos sin más, una pulsación puede sumar tres. Se filtra esperando a que la señal lleve un rato estable, con un circuito o por programa.','Al describir hardware con Verilog es fácil crear un latch sin querer: basta olvidar qué vale una salida en alguna rama. La herramienta entiende que debe recordar el valor anterior y suele avisar. Conviene leer ese aviso.'],
errores:[
['Usar latch y flip-flop como sinónimos','Responden en momentos distintos. El latch sigue al dato mientras tiene permiso y el flip-flop solo en el flanco.'],
['Activar S y R a la vez','La salida deja de tener sentido y el valor posterior puede ser cualquiera. El latch D evita ese caso.'],
['Creer que el flip-flop copia el dato de forma continua','Entre un flanco y el siguiente ignora D por completo.'],
['Conectar un botón directamente a la lógica con reloj','Puede cambiar justo en el flanco. Hace falta sincronizarlo y filtrar los rebotes.']],
test:[
['¿Qué permite a un circuito guardar un bit?',['Que la salida influya en su propia entrada','Que tenga un número par de puertas en serie','Que trabaje con una tensión más alta'],0,'La realimentación crea dos situaciones que se mantienen solas.'],
['En un latch SR con NOR, S = 0 y R = 0. ¿Qué hace Q?',['Pasa siempre a 0','Conserva su valor','Pasa siempre a 1'],1,'Es el modo de memoria. No hay orden de cambio.'],
['El reloj está a 1 y D cambia. ¿Cuál modifica su salida?',['El latch D','El flip-flop D de flanco de subida','Los dos'],0,'El latch es transparente a ese nivel. El flip-flop ya hizo su captura en el flanco.'],
['¿Qué es el tiempo de preparación?',['El que tarda en encenderse el circuito','El que D debe estar estable antes del flanco','La duración del ciclo de reloj'],1,'Si D cambia dentro de ese intervalo, la captura no es fiable.'],
['¿Para qué se pasan las señales externas por dos flip-flops seguidos?',['Para reducir el riesgo de metaestabilidad','Para retrasarlas hasta que coincidan con otra señal','Para duplicar su frecuencia'],0,'El primero puede quedar indeciso un instante, y tiene un ciclo para resolverse antes de que lo lea el segundo.']],
fuentes:[['Biestable · Wikipedia','https://es.wikipedia.org/wiki/Biestable'],['Flip-flop (electronics) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Flip-flop_(electronics)'],['Metastability (electronics) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Metastability_(electronics)']]
})

ampliar('05.09',{
minutos:55,
clave:'Un registro guarda una palabra y el reloj marca cuándo cambia. Entre dos flancos, la lógica calcula el valor siguiente. El camino más lento entre registros decide la frecuencia máxima, y dividirlo en etapas permite subirla.',
objetivos:['Relacionar periodo y frecuencia de un reloj.','Construir un registro con permiso de escritura y un contador.','Calcular la frecuencia máxima de un circuito.','Distinguir latencia de rendimiento al dividir en etapas.'],
requiere:['05.06','05.08'],
abre:['05.10','06.04','06.07'],
desarrollo:[
{t:'Todos al mismo compás',p:[
'En [[05.05]] viste que las señales llegan con retrasos distintos y producen pulsos falsos. Con millones de puertas no se puede vigilar cada una. La solución es ponerse de acuerdo en cuándo mirar.',
'El **reloj** es una señal que alterna entre 0 y 1 a ritmo constante. El tiempo de una vuelta completa es el **periodo** y el número de vueltas por segundo, la **frecuencia**, en hercios. A 1 GHz el periodo es 1 nanosegundo. A 4 GHz, 0,25 ns.',
'En un circuito **síncrono**, los biestables cambian en el flanco del reloj. Durante el resto del ciclo la lógica puede dar todos los pulsos falsos que quiera. Solo importa que esté quieta cuando llegue el flanco siguiente.']},
{t:'Un registro: biestables que trabajan juntos',p:[
'Un **registro** de 8 bits son ocho flip-flops D con el mismo reloj. Guardan un byte completo de una vez.',
'Tal cual, copiaría la entrada en todos los flancos. Para poder conservar el dato se añade un **permiso de escritura**. Delante de cada flip-flop va un multiplexor: con permiso 1 deja pasar el dato nuevo y con permiso 0 devuelve al flip-flop su propia salida.',
'Conviene hacerlo así en vez de apagar el reloj con una AND. Cortar el reloj con una puerta cualquiera puede crear un pulso falso que el registro tomaría por un flanco.']},
{t:'Registro más lógica: el contador',p:[
'Conecta la salida de un registro a un sumador que añade 1 y devuelve el resultado a la entrada. En cada flanco el valor avanza una unidad. Es un **contador**.',
'Con n bits recorre 2^{n} valores y vuelve a cero. Su bit más bajo cambia en cada ciclo, el siguiente cada dos y así sucesivamente. Por eso un contador también sirve para dividir frecuencias: el bit k oscila a la frecuencia del reloj dividida entre 2^{k+1}.',
'Este esquema de registro, cálculo y vuelta al registro es el corazón de cualquier procesador.']},
{t:'Qué limita la frecuencia',p:[
'Tras el flanco, el registro tarda un poco en mostrar el dato nuevo. Después la lógica calcula. Por último, el resultado debe estar listo un tiempo de preparación antes del siguiente flanco. La suma de los tres es el periodo mínimo.',
'Manda el camino más lento de todo el circuito. Si noventa y nueve caminos tardan 0,5 ns y uno tarda 2 ns, el reloj tiene que esperar los 2 ns.',
'También existe el fallo contrario. Si el dato nuevo llega demasiado pronto al siguiente registro, puede romper el tiempo de mantenimiento. Ese error no se arregla bajando la frecuencia, porque no depende del periodo.']},
{t:'Partir el camino en etapas',p:[
'Si un cálculo es largo, puedes colocar un registro en mitad. Cada parte es más corta y el reloj puede ir más rápido. Es la **segmentación** o pipeline.',
'Cada dato tarda ahora varios ciclos en salir. A ese tiempo total se le llama **latencia**, y suele empeorar un poco porque cada registro añade su propio retardo. A cambio, entra un dato nuevo en cada ciclo y el **rendimiento** sube. En [[06.07]] verás esta idea aplicada a las instrucciones.']}
],
formal:[
{n:'Periodo y frecuencia',f:'T = 1 / f',d:'1 GHz ⟹ 1 ns. 100 MHz ⟹ 10 ns.'},
{n:'Registro con permiso',f:'Q⁺ = E·D + ¬E·Q, en el flanco',d:'E es el permiso de escritura. Se aplica a cada bit.'},
{n:'Contador de n bits',f:'Q⁺ = (Q + 1) mod 2^{n}',d:'Después del valor 2^{n} − 1 vuelve al 0.'},
{n:'Periodo mínimo',f:'T ≥ t_{clk→Q} + t_{lógica} + t_{setup}',d:'t_{clk→Q} es lo que tarda el registro en mostrar el dato y t_{lógica}, el retardo del camino más lento.'},
{n:'Condición de mantenimiento',f:'t_{clk→Q} + t_{lógica mínima} ≥ t_{hold}',d:'No aparece T, así que cambiar la frecuencia no la resuelve.'}],
ejemplo:{t:'¿A qué frecuencia puede ir?',p:[
'Un circuito lee dos registros, multiplica, suma y guarda. Sus tiempos son: 50 ps para mostrar el dato, 600 ps la multiplicación, 300 ps la suma y 50 ps de preparación.',
{pasos:[
['Sin dividir','Todo ocurre en un ciclo: 50 + 600 + 300 + 50 = 1.000 ps. La frecuencia máxima es 1 GHz.'],
['Con un registro entre multiplicar y sumar','La primera etapa necesita 50 + 600 + 50 = 700 ps y la segunda 50 + 300 + 50 = 400 ps. Manda la más lenta: 700 ps, unos 1,43 GHz.'],
['Mira la latencia','Un dato cruza dos ciclos de 700 ps, 1.400 ps en total. Antes tardaba 1.000.']]},
'Compara el tiempo para procesar muchos datos. Con dos etapas, el primero sale tras dos ciclos y después sale uno por ciclo.'],
traza:{cab:['Datos','Una etapa','Dos etapas','Gana'],filas:[['1','1.000 ps','1.400 ps','Una etapa'],['2','2.000 ps','2.100 ps','Una etapa'],['3','3.000 ps','2.800 ps','Dos etapas'],['100','100.000 ps','70.700 ps','Dos etapas']]},
fin:['Para dos etapas se usa (n + 1) × 700. Dividir ayuda cuando hay una corriente de trabajo, no cuando se hace una sola operación.','Las etapas están desequilibradas: la segunda espera 300 ps en cada ciclo. Partir la multiplicación en dos sería el siguiente paso lógico.']},
codigo:[{t:'Un contador con permiso',p:['El registro guarda su valor hasta el flanco. `siguiente` es la lógica combinacional y `flanco` la captura. Separarlas evita usar un dato a medio cambiar.'],
src:String.raw`class Registro:
    def __init__(self, bits):
        self.limite = 2 ** bits
        self.q = 0
    def flanco(self, d, permiso):
        if permiso:
            self.q = d % self.limite

contador = Registro(3)
permisos = [1, 1, 1, 0, 0, 1, 1, 1, 1, 1]
for ciclo, permiso in enumerate(permisos):
    siguiente = contador.q + 1
    antes = contador.q
    contador.flanco(siguiente, permiso)
    print(f"ciclo {ciclo}: {antes:03b} -> {contador.q:03b}", "" if permiso else "(en pausa)")`,
observa:['En los ciclos 3 y 4 el sumador sigue calculando, pero el registro no recoge el resultado. En el ciclo 9 el valor pasa de `111` a `000`.']},
{t:'¿Cuántas etapas convienen?',p:['Se reparte una lógica de 2.000 ps en etapas iguales. Cada registro añade 100 ps entre mostrar el dato y prepararlo.'],
src:String.raw`logica, extra = 2000, 100
print("etapas periodo  GHz  latencia")
for etapas in [1, 2, 4, 5, 10, 20]:
    periodo = logica / etapas + extra
    print(f"{etapas:>6} {periodo:>7.0f} {1000 / periodo:>5.2f} {etapas * periodo:>8.0f}")`,
observa:['De 1 a 2 etapas la frecuencia casi se duplica. De 10 a 20 crece mucho menos, porque los 100 ps fijos ya pesan tanto como la lógica.']}],
ejercicios:[
{p:'¿Cuántos nanosegundos dura un ciclo a 2,5 GHz?',r:.4,u:'ns',tol:.001,pista:'A 1 GHz dura 1 ns.',sol:'1 / 2,5 = 0,4 ns.',py:'print(1/2.5)'},
{p:'El registro tarda 40 ps en mostrar el dato, la lógica más lenta 320 ps y la preparación 40 ps. ¿Cuál es la frecuencia máxima en GHz?',r:2.5,u:'GHz',tol:.01,pista:'Suma los tres tiempos y pasa a nanosegundos.',sol:'40 + 320 + 40 = 400 ps = 0,4 ns. La frecuencia es 1 / 0,4 = 2,5 GHz.',py:'print(1000/(40+320+40))'},
{p:'Un contador de 4 bits vale 13. ¿Cuánto vale después de 6 flancos?',r:3,pista:'Tras el 15 viene el 0.',sol:'13 + 6 = 19 y 19 − 16 = 3.',py:'print((13+6)%16)'},
{p:'¿Qué frecuencia tiene el bit 3 de un contador alimentado por un reloj de 16 MHz? Los bits se numeran desde 0.',r:1,u:'MHz',tol:.001,pista:'El bit 0 oscila a la mitad del reloj.',sol:'Se divide entre 2^{4} = 16. El resultado es 1 MHz.',py:'print(16/2**4)'}],
reto:{t:'Frecuencia máxima de una cadena',p:['Completa `periodo_minimo(etapas, registro)`. `etapas` es una lista con los retardos de las puertas de cada etapa, por ejemplo `[[200, 100], [250]]`. `registro` es el tiempo que añade el registro en cada una. Devuelve el periodo mínimo. Las puertas de una etapa van en cadena.'],
plantilla:String.raw`def periodo_minimo(etapas, registro):
    # Calcula el tiempo de cada etapa y quédate con el que manda
    return 0`,
solucion:String.raw`def periodo_minimo(etapas, registro):
    return max(sum(puertas) for puertas in etapas) + registro`,
casos:[['periodo_minimo([[200, 100], [250]], 50)','350'],['periodo_minimo([[100]], 20)','120'],['periodo_minimo([[100], [100], [400]], 0)','400'],['periodo_minimo([[], [30]], 10)','40'],['periodo_minimo([[600], [300]], 100)','700']],
comentario:'Dentro de una etapa se suma y entre etapas se toma el máximo. Es la misma regla del camino crítico, aplicada entre registros.'},
practica:['La frecuencia del procesador no basta para comparar equipos. También cuenta cuánto trabajo termina en cada ciclo. Un chip a 3 GHz puede superar a otro a 4 GHz si completa más instrucciones por ciclo.','En microcontroladores, los temporizadores son contadores. Con un reloj de 16 MHz y un divisor de 64, avanzan cada 4 microsegundos. Contar 250 pasos da un milisegundo exacto, sin que el programa tenga que estar esperando.','El reloj no llega a todos los rincones de un chip a la vez. Esa diferencia se llama desfase o skew. Los diseñadores reparten la señal con un árbol de cables equilibrado y dejan un margen en los cálculos.'],
errores:[
['Calcular la frecuencia con el retardo medio','El reloj es común a todos los caminos. Uno solo que no llegue a tiempo produce un error.'],
['Creer que la segmentación acelera cada operación','La latencia de una operación aislada no mejora. Lo que sube es cuántas terminan por segundo.'],
['Olvidar el tiempo del registro','Con lógica muy corta, el retardo fijo de los registros puede ocupar casi todo el ciclo.'],
['Bajar la frecuencia para arreglar un fallo de mantenimiento','Ese fallo ocurre alrededor de un mismo flanco. Se corrige retrasando el dato, no alargando el ciclo.']],
test:[
['El periodo de un reloj se reduce a la mitad. ¿Qué hace la frecuencia?',['Se duplica','Baja a la mitad','No cambia'],0,'Son inversas: f = 1 / T.'],
['¿Cómo conserva su valor un registro con permiso de escritura a 0?',['Se le corta la alimentación','Vuelve a cargar su propia salida','Pone todos sus bits a 1'],1,'Un multiplexor le devuelve el dato que ya tenía.'],
['¿Qué camino fija la frecuencia máxima?',['El más corto entre dos registros','El promedio de todos los caminos','El más lento entre dos registros'],2,'Todos deben terminar antes del siguiente flanco.'],
['Al dividir la lógica en etapas, ¿qué suele ocurrir?',['Sube el rendimiento y aumenta algo la latencia','Bajan los dos','Desaparece el retardo de los registros'],0,'El ciclo se acorta, pero cada dato atraviesa más registros.'],
['¿Qué valor sigue al 15 en un contador de 4 bits?',['16','0','1'],1,'Con 4 bits hay 16 valores, del 0 al 15, y después vuelve a empezar.']],
fuentes:[['Registro (hardware) · Wikipedia','https://es.wikipedia.org/wiki/Registro_(hardware)'],['Clock signal · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Clock_signal'],['Static timing analysis · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Static_timing_analysis']]
})

ampliar('05.10',{
minutos:60,
clave:'Una máquina de estados resume el pasado en una situación con nombre y define qué cambia con cada entrada. En hardware es un registro con dos bloques de lógica. En software es una tabla que evita marañas de condiciones.',
objetivos:['Modelar un problema con estados, entradas y transiciones.','Distinguir salidas de Moore y de Mealy.','Detectar transiciones que faltan y estados inalcanzables.','Traducir el diagrama a un circuito y a un programa.'],
requiere:['05.08','05.09'],
abre:['06.05','13.02','23.06'],
desarrollo:[
{t:'La misma pulsación, distinto efecto',p:[
'Empujas el torno de una estación y no se mueve. Pasas el billete, empujas igual y te deja entrar. La acción ha sido la misma. Lo que ha cambiado es la situación del torno.',
'Esa situación es el **estado**. Resume lo que hace falta saber del pasado para decidir qué hacer ahora. El torno no necesita recordar cuántas personas han pasado hoy ni a qué hora: le basta con saber si está bloqueado o libre.',
'Una **máquina de estados finitos** tiene una lista cerrada de estados, uno inicial, las entradas posibles y una regla que indica el estado siguiente para cada combinación.']},
{t:'Diagrama y tabla',p:[
'El diagrama dibuja un círculo por estado y una flecha por transición, con la entrada que la provoca. Es bueno para hablar con otras personas. La tabla tiene una fila por estado y una columna por entrada, y es buena para encontrar huecos.',
{tabla:{cab:['Estado','billete','empujar'],filas:[['Bloqueado','Libre','Bloqueado'],['Libre','Libre','Bloqueado']],pie:'Cuatro casillas y ninguna vacía. La segunda fila obliga a decidir qué pasa si alguien valida dos billetes.'}},
'Una casilla vacía es una pregunta sin responder. ¿Se ignora la entrada? ¿Se avisa de un error? Con dos estados se ve a simple vista. Con diez, la tabla evita olvidos.']},
{t:'Moore y Mealy',p:[
'La salida puede depender solo del estado, como la luz verde encendida mientras el torno está libre. Es el modelo de **Moore**. También puede depender del estado y de la entrada del momento, como el pitido que suena al empujar estando bloqueado. Es el de **Mealy**.',
'Una máquina de Mealy suele necesitar menos estados y reacciona en el mismo ciclo. En un circuito, su salida puede arrastrar pulsos falsos de la entrada. La de Moore es más estable, aunque a menudo responde un ciclo después.']},
{t:'Del dibujo al circuito',p:[
'Primero se asigna un código binario a cada estado. Con k estados bastan ⌈log_{2} k⌉ biestables. Un registro guarda el estado actual, un bloque combinacional calcula el siguiente y otro calcula la salida. En cada flanco del reloj se avanza una transición.',
'Otra opción es usar un biestable por estado, con uno solo a 1. Se llama codificación **one-hot**. Gasta más memoria y a cambio la lógica suele ser más sencilla y rápida.',
'Si sobran códigos, hay que pensar qué hacer si el circuito cae en uno por una interferencia. Lo prudente es que vuelva al estado inicial.']},
{t:'En software',p:[
'Los programas acumulan variables como `conectado`, `esperando` y `con_error`. Tres variables de sí o no permiten ocho combinaciones, y quizá solo cuatro tengan sentido. Un estado único con cuatro nombres hace imposible representar las otras.',
'El límite de estas máquinas es la memoria. Con un número fijo de estados no puedes comprobar que una secuencia de paréntesis de cualquier profundidad está equilibrada. Lo verás con detalle en [[13.02]] y [[13.06]].']}
],
formal:[
{n:'Máquina de estados',f:'M = (Q, Σ, δ, q_{0}, λ)',d:'Estados, entradas, función de transición, estado inicial y función de salida.'},
{n:'Transición',f:'q⁺ = δ(q, x)',d:'El estado siguiente depende del actual y de la entrada.'},
{n:'Salida',f:'Moore: y = λ(q)    Mealy: y = λ(q, x)',d:'La diferencia es si la entrada del momento interviene directamente.'},
{n:'Biestables necesarios',f:'binaria: ⌈log_{2} |Q|⌉    one-hot: |Q|',d:'|Q| es el número de estados.'},
{n:'Tabla completa',f:'|Q| · |Σ| casillas, todas definidas',d:'Permite comprobar que no falta ninguna transición.'}],
ejemplo:{t:'Un semáforo con botón para peatones',p:[
'El semáforo de coches está en verde hasta que alguien pulsa. Después pasa por ámbar, permite cruzar y vuelve a verde. Hay dos entradas: `pulsar` y `tiempo`, que avisa cuando termina la espera del estado actual.',
{figura:faGrafo({nodos:{V:[110,60],A:[450,60],C:[280,180]},aristas:[['V','A','pulsar'],['A','C'],['C','V']],dirigido:true,etiquetas:{V:'Verde',A:'Ámbar',C:'Cruce'},alto:230,titulo:'Semáforo con tres estados: de verde a ámbar al pulsar, de ámbar a cruce y de cruce a verde con el tiempo'}),pie:'Las flechas sin rótulo se recorren con `tiempo`. Las entradas que no aparecen en una flecha dejan la máquina en el mismo estado.'},
'Sigue la secuencia de entradas y adelanta el siguiente estado.'],
traza:{cab:['Entrada','Estado antes','Estado después','Comentario'],filas:[
['tiempo','Verde','Verde','Sin petición, sigue en verde'],
['pulsar','Verde','Ámbar','Se atiende la petición'],
['pulsar','Ámbar','Ámbar','Pulsar otra vez no acelera nada'],
['tiempo','Ámbar','Cruce','Coches en rojo y peatones en verde'],
['tiempo','Cruce','Verde','Vuelve al principio']]},
fin:['Hay tres estados y dos entradas: seis casillas. Con codificación binaria hacen falta dos biestables y sobra un código.','Este modelo se deja una pregunta: ¿y si alguien pulsa durante el cruce? Aquí la petición se pierde. Para recordarla necesitas un estado más, «cruce con petición». Un hueco del diseño se resuelve añadiendo estados, no excepciones.']},
codigo:[{t:'La tabla es el programa',p:['El diccionario contiene solo los cambios. Las parejas que no aparecen mantienen el estado. Al final se comprueba a qué estados se puede llegar desde el inicial.'],
src:String.raw`CAMBIOS = {
    ("verde", "pulsar"): "ambar",
    ("ambar", "tiempo"): "cruce",
    ("cruce", "tiempo"): "verde",
    ("averia", "tiempo"): "verde",
}
LUZ_PEATON = {"verde": "rojo", "ambar": "rojo", "cruce": "VERDE", "averia": "apagado"}

estado = "verde"
for entrada in ["tiempo", "pulsar", "pulsar", "tiempo", "pulsar", "tiempo"]:
    nuevo = CAMBIOS.get((estado, entrada), estado)
    print(f"{entrada:<7} {estado:<6} -> {nuevo:<6} peatón: {LUZ_PEATON[nuevo]}")
    estado = nuevo

visitados = ["verde"]
for e in visitados:
    for (origen, entrada), destino in CAMBIOS.items():
        if origen == e and destino not in visitados:
            visitados.append(destino)
print("alcanzables:", visitados)
print("inalcanzables:", [e for e in LUZ_PEATON if e not in visitados])`,
observa:['El estado de avería tiene salida pero no entrada: nadie escribió cómo se llega a él. Añade `("verde", "fallo"): "averia"` y desaparecerá de la última línea.']}],
ejercicios:[
{p:'Una máquina tiene 9 estados. ¿Cuántos biestables necesita con codificación binaria?',r:4,u:'biestables',pista:'Con tres se distinguen ocho estados.',sol:'2^{3} = 8 no llega. Con 4 hay 16 códigos y sobran 7. En one-hot serían 9.',py:'import math\nprint(math.ceil(math.log2(9)))'},
{p:'¿Cuántas casillas hay que rellenar en la tabla de una máquina con 5 estados y 4 entradas?',r:20,u:'casillas',pista:'Una por cada pareja de estado y entrada.',sol:'5 × 4 = 20.',py:'print(5*4)'},
{p:'Una máquina tiene los estados P e I. Empieza en P. La entrada 1 cambia de estado y la 0 lo mantiene. ¿En qué estado termina con 1, 1, 0, 1, 0?',r:'I',pista:'Cuenta los unos.',sol:'P, I, P, P, I, I. Hay tres unos, un número impar. Con dos estados calcula la paridad de una secuencia de cualquier longitud.',py:'e="P"\nfor x in "11010":\n    if x=="1": e="I" if e=="P" else "P"\nprint(e)'}],
reto:{t:'Detector de una secuencia',p:['Una cerradura se abre cuando los últimos tres bits recibidos son 1, 0, 1. Completa `detectar(bits)` para que devuelva las posiciones en las que se completa la secuencia, contando desde 0. Puede haber solapamientos: en 1, 0, 1, 0, 1 se completa dos veces.','Usa estados que indiquen cuánto llevas acertado. Evita guardar los bits anteriores.'],
plantilla:String.raw`def detectar(bits):
    # Estados: 0 nada, 1 visto "1", 2 visto "10"
    estado = 0
    posiciones = []
    return None`,
solucion:String.raw`def detectar(bits):
    estado = 0
    posiciones = []
    for i, b in enumerate(bits):
        if b == 1:
            if estado == 2:
                posiciones.append(i)
            estado = 1
        else:
            estado = 2 if estado == 1 else 0
    return posiciones`,
casos:[['detectar([1, 0, 1])','[2]'],['detectar([1, 0, 1, 0, 1])','[2, 4]'],['detectar([1, 1, 0, 1])','[3]'],['detectar([1, 0, 0, 1])','[]'],['detectar([])','[]']],
comentario:'Es una máquina de Mealy: la detección ocurre al recibir el último 1. Después de acertar vuelve al estado 1, no al 0, porque ese 1 puede ser el comienzo de otra secuencia.'},
practica:['Una conexión de red es una máquina de estados. El protocolo TCP define los suyos en su especificación, entre ellos escuchando, conexión establecida y espera final. Los verás al consultar las conexiones de un ordenador.','En las interfaces, un formulario puede estar en edición, enviando, enviado o con error. Si lo modelas con un solo estado, evitas que aparezcan a la vez el indicador de carga y el mensaje de error.','Los pedidos de una tienda, los personajes de un juego y los electrodomésticos siguen el mismo esquema. Antes de programar, escribe la tabla con la persona que conoce el problema. Las casillas vacías suelen descubrir los casos en los que nadie había pensado.'],
errores:[
['Crear estados para cosas que son salidas','«Luz verde encendida» suele ser consecuencia de un estado. Pregúntate si cambia lo que ocurrirá después.'],
['Dejar transiciones sin definir','Un dato inesperado en un estado poco común acaba apareciendo. Decide si se ignora, se rechaza o provoca un cambio.'],
['Volver siempre al inicio cuando falla una secuencia','Parte de lo recibido puede servir para el siguiente intento. Es el error típico del reto.'],
['Representar un estado con muchas variables de sí o no','Aparecen combinaciones contradictorias. Un único valor con nombre las hace imposibles.']],
test:[
['¿Qué debe resumir el estado?',['Todas las entradas recibidas desde el arranque del circuito','Lo necesario del pasado para decidir lo siguiente','Solo el valor de la última salida'],1,'Guardar más no ayuda, y guardar menos impide distinguir situaciones que deben tratarse de otro modo.'],
['¿De qué depende la salida en una máquina de Moore?',['Solo del estado','Del estado y de la entrada','Solo de la entrada'],0,'La de Mealy es la que añade la entrada del momento.'],
['¿Qué parte del circuito guarda el estado actual?',['La lógica combinacional','Un registro','El decodificador de salida'],1,'Los biestables conservan el código del estado entre flancos.'],
['Un estado no recibe ninguna flecha y no es el inicial. ¿Qué indica?',['Que es inalcanzable','Que es el estado final','Que la máquina es de Mealy'],0,'Ninguna secuencia de entradas puede llegar a él. Falta una transición o sobra el estado.'],
['¿Qué ventaja tiene usar un único valor de estado en un programa?',['Impide combinaciones contradictorias','Hace que no haya que probarlo','Elimina todas las condiciones'],0,'El programa solo puede estar en una situación de la lista.']],
fuentes:[['Finite-state machine · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Finite-state_machine'],['Máquina de Moore · Wikipedia','https://es.wikipedia.org/wiki/M%C3%A1quina_de_Moore'],['Máquina de Mealy · Wikipedia','https://es.wikipedia.org/wiki/M%C3%A1quina_de_Mealy']]
})
