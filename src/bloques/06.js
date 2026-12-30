// Bloque 06 · Arquitectura de computadores
ampliar('06.01',{
minutos:50,
clave:'En el modelo de Von Neumann, las instrucciones y los datos viven en la misma memoria. Eso permite cambiar de programa sin cambiar el circuito. También crea un atasco, porque todo pasa por el mismo camino entre memoria y procesador.',
objetivos:['Identificar las partes de un computador y qué hace cada una.','Seguir un programa sencillo que está en memoria junto a sus datos.','Explicar el cuello de botella entre procesador y memoria.','Comparar los modelos de Von Neumann y Harvard.'],
requiere:['01.02','05.10'],
abre:['06.04','06.05','06.08'],
desarrollo:[
{t:'Cambiar de tarea sin tocar los cables',p:[
'El ENIAC, presentado en 1946, calculaba mucho más deprisa que una persona. Para darle un problema nuevo había que mover cables e interruptores, un trabajo que podía llevar días. El cálculo era rápido y el cambio de tarea, lento.',
'La solución fue guardar el programa como se guardan los datos: con números en la memoria. Cambiar de tarea pasa a ser escribir otros números. Es la idea de **programa almacenado**, descrita en 1945 en un informe firmado por John von Neumann. En ella participaron también otras personas del proyecto, como Eckert y Mauchly.',
'Es lo que hace tu ordenador cuando abres una aplicación: copia sus instrucciones a la memoria y empieza a leerlas.']},
{t:'Las piezas',p:[
{lista:['La **memoria** es una fila de casillas numeradas. El número es la **dirección** y lo que hay dentro, el contenido.','La **unidad aritmético-lógica** o ALU suma, compara y opera con bits.','La **unidad de control** lee cada instrucción y ordena al resto lo que debe hacer.','Los **registros** guardan unos pocos valores dentro del procesador.','La **entrada y salida** conecta con teclado, pantalla, disco o red.']},
'La ALU, el control y los registros forman la **CPU**. Los une un conjunto de cables compartidos llamado **bus**, por el que viajan direcciones, datos y señales de control.',
'No confundas dirección y contenido. En la casilla 12 puede estar guardado el número 7. Pedir «lo que hay en 12» devuelve 7.']},
{t:'Un número puede ser una orden',p:[
'Cada instrucción se codifica como un número. En la máquina de esta ficha, las centenas indican la operación y el resto la dirección. El 112 significa «carga lo que hay en la casilla 12», y el 213, «suma lo que hay en la 13».',
'La casilla no lleva ninguna etiqueta que diga si guarda una orden o un dato. Lo decide el uso: si el **contador de programa** apunta a ella, se interpreta como instrucción. Si una instrucción la lee, se trata como dato.',
'Gracias a esto un compilador puede producir programas y un sistema operativo cargarlos. También existe un riesgo: si un atacante consigue que sus datos se ejecuten, toma el control. Los procesadores actuales permiten marcar zonas de memoria como no ejecutables para impedirlo.']},
{t:'El cuello de botella',p:[
'Como instrucciones y datos comparten memoria y bus, cada instrucción que suma un dato necesita al menos dos viajes: uno para leer la instrucción y otro para leer el dato. Aunque la ALU sea inmediata, el procesador espera.',
'Esa limitación se llama **cuello de botella de Von Neumann**. Con los años ha empeorado, porque los procesadores han acelerado más que la memoria. La respuesta principal son las cachés de [[06.08]], que guardan cerca lo que se usa a menudo.']},
{t:'Harvard y las mezclas',p:[
'La arquitectura **Harvard** separa la memoria de instrucciones y la de datos, con un camino para cada una. Puede leer las dos a la vez. A cambio, el espacio que sobre en una no sirve para la otra. Es común en microcontroladores, como los AVR de muchas placas Arduino.',
'Los procesadores de ordenadores y móviles combinan ideas. Para el programador hay una sola memoria. En el interior, la primera caché suele estar dividida en una parte de instrucciones y otra de datos. Se la conoce como Harvard modificada.']}
],
formal:[
{n:'Memoria',f:'M : dirección → contenido',d:'Con direcciones de k bits se distinguen 2^{k} casillas.'},
{n:'Contador de programa',f:'PC⁺ = PC + 1, o el destino de un salto',d:'Indica la dirección de la siguiente instrucción. En máquinas reales avanza el tamaño de la instrucción en bytes.'},
{n:'Codificación del ejemplo',f:'instrucción = 100 · operación + dirección',d:'Es una convención de esta ficha. Cada procesador define la suya.'},
{n:'Accesos a memoria',f:'accesos = instrucciones leídas + datos leídos o escritos',d:'Mide el tráfico por el camino compartido.'},
{n:'Límite del bus',f:'tiempo ≥ bytes transferidos / ancho de banda',d:'Ninguna ALU, por rápida que sea, baja de ese tiempo.'}],
ejemplo:{t:'Sumar dos números que están en memoria',p:[
'La máquina tiene un solo registro de cálculo, el acumulador. Entiende cuatro órdenes: 1 carga una casilla, 2 suma una casilla, 3 guarda el acumulador y 0 termina.',
{tabla:{cab:['Dirección','Contenido','Cómo se usa'],filas:[['0','112','Instrucción: carga la 12'],['1','213','Instrucción: suma la 13'],['2','314','Instrucción: guarda en la 14'],['3','0','Instrucción: termina'],['12','7','Dato'],['13','5','Dato'],['14','0','Aquí irá el resultado']]}},
'Descubre cada paso y cuenta los accesos a memoria.'],
traza:{cab:['PC','Instrucción leída','Acumulador','Casilla 14','Accesos acumulados'],filas:[['0','112','7','0','2'],['1','213','12','0','4'],['2','314','12','12','6'],['3','0','12','12','7']]},
fin:['Siete accesos para una sola suma. Cuatro son para leer instrucciones y tres para mover datos.','Para sumar otros números basta cambiar las casillas 12 y 13. Para hacer otro cálculo, las casillas 0 a 3. El circuito es el mismo.']},
codigo:[{t:'Una máquina de programa almacenado',p:['El programa y los datos están en la misma lista. Al final se prueba algo poco recomendable: que el programa se cambie a sí mismo.'],
src:String.raw`def ejecutar(memoria):
    pc = ac = accesos = 0
    while True:
        orden = memoria[pc]
        accesos += 1
        op, d = orden // 100, orden % 100
        pc += 1
        if op == 0:
            return ac, accesos
        accesos += 1
        if op == 1:
            ac = memoria[d]
        elif op == 2:
            ac += memoria[d]
        elif op == 3:
            memoria[d] = ac

m = [112, 213, 314, 0] + [0] * 8 + [7, 5, 0]
print("resultado y accesos:", ejecutar(m))
print("casilla 14:", m[14])

# Carga la casilla 3, le suma 1 y la guarda: la instrucción 3 cambia
m = [103, 212, 303, 112, 0] + [0] * 7 + [1, 40]
print("orden antes:", m[3])
print("resultado y accesos:", ejecutar(m))
print("orden después:", m[3])`,
observa:['En el segundo programa, la casilla 3 decía «carga la 12» y al llegar a ella ya dice «carga la 13». Por eso el resultado es 40. Para la máquina, una orden es un número más.']}],
ejercicios:[
{p:'En la máquina del ejemplo, ¿qué dirección usa la instrucción 247?',r:47,pista:'Las centenas son la operación.',sol:'247 = 2 × 100 + 47. La operación es sumar y la dirección, la 47.',py:'print(247%100)'},
{p:'¿Cuántas casillas distintas se pueden numerar con direcciones de 16 bits?',r:65536,u:'casillas',pista:'Son 2^{16}.',sol:'2^{16} = 65.536. Con una casilla por byte son 64 KiB.',py:'print(2**16)'},
{p:'Un programa hace una carga, cinco sumas y un guardado, y después termina. ¿Cuántos accesos a memoria hace?',r:15,u:'accesos',pista:'Todas las instrucciones se leen. ¿Cuáles acceden además a un dato?',sol:'Hay 8 instrucciones, incluida la de terminar, y 7 acceden a datos: 8 + 7 = 15.',py:'print((1+5+1+1)+(1+5+1))'}],
reto:{t:'Desensamblar un programa',p:['Completa `leer(memoria)`. Devuelve una lista con el texto de cada instrucción desde la dirección 0 hasta la primera que valga 0, esta incluida. Usa `"CARGA d"`, `"SUMA d"`, `"GUARDA d"` y `"FIN"`, con d la dirección.'],
plantilla:String.raw`def leer(memoria):
    nombres = {1: "CARGA", 2: "SUMA", 3: "GUARDA"}
    return []`,
solucion:String.raw`def leer(memoria):
    nombres = {1: "CARGA", 2: "SUMA", 3: "GUARDA"}
    texto = []
    for orden in memoria:
        if orden == 0:
            texto.append("FIN")
            break
        texto.append(nombres[orden // 100] + " " + str(orden % 100))
    return texto`,
casos:[['leer([112, 213, 314, 0, 7, 5])','["CARGA 12", "SUMA 13", "GUARDA 14", "FIN"]'],['leer([0])','["FIN"]'],['leer([0, 112])','["FIN"]'],['leer([105, 305, 0])','["CARGA 5", "GUARDA 5", "FIN"]'],['leer([200, 0])','["SUMA 0", "FIN"]']],
comentario:'Hay que parar en el 0, porque lo que viene después pueden ser datos. Un desensamblador real tiene ese mismo problema: solo con los números no siempre se sabe dónde acaba el código.'},
practica:['Cuando un programa procesa listas grandes, a menudo el límite está en traer los datos y no en calcular. Recorrerlos en orden y no copiarlos sin necesidad ayuda más que ahorrar una suma.','El hardware especializado para redes neuronales coloca memoria muy cerca de las unidades de cálculo por este motivo. Mover un dato puede gastar mucha más energía que operar con él.','La protección contra ejecución de datos ya viene activada en los sistemas operativos actuales. Los entornos que generan código al vuelo, como los motores de JavaScript, tienen que pedir permiso de forma explícita para que una zona sea ejecutable.'],
errores:[
['Confundir la dirección con el contenido','La 12 es el lugar y el 7 lo que hay allí. Al depurar, anota siempre las dos cosas.'],
['Pensar que la memoria distingue órdenes de datos','Una casilla guarda bits. Es el contador de programa quien los convierte en instrucción.'],
['Atribuir todo a una sola persona','El informe lleva el nombre de Von Neumann, pero recoge trabajo de un equipo. Turing había descrito en 1936 una máquina universal teórica.'],
['Creer que un ordenador actual es una máquina pura de un tipo','Conserva una memoria común y añade cachés separadas y varios núcleos.']],
test:[
['¿Qué permite el programa almacenado?',['Cambiar de tarea escribiendo en memoria','Calcular sin energía','Prescindir de la unidad de control'],0,'El circuito no cambia. Cambian los números que interpreta.'],
['¿Cuándo se trata una casilla como instrucción?',['Cuando su valor es mayor que 100','Cuando el contador de programa apunta a ella','Cuando está al principio de la memoria'],1,'Lo decide el uso, no el contenido ni la posición.'],
['¿Qué es el cuello de botella de Von Neumann?',['El límite del camino entre procesador y memoria','El límite de instrucciones que caben en un programa','La falta de registros dentro de la ALU'],0,'Instrucciones y datos comparten ese camino, y el procesador espera.'],
['¿Qué distingue a la arquitectura Harvard?',['No usa memoria','Tiene caminos separados para instrucciones y datos','Solo ejecuta un programa en toda su vida'],1,'Así puede leer una instrucción y un dato a la vez.'],
['La casilla 20 contiene un 8. ¿Qué devuelve leer la dirección 20?',['20','8','28'],1,'La dirección indica dónde mirar. Se obtiene el contenido.']],
fuentes:[['Arquitectura de Von Neumann · Wikipedia','https://es.wikipedia.org/wiki/Arquitectura_de_Von_Neumann'],['Arquitectura Harvard · Wikipedia','https://es.wikipedia.org/wiki/Arquitectura_Harvard'],['Stored-program computer · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Stored-program_computer']]
})

ampliar('06.02',{
minutos:60,
clave:'Con un número fijo de bits hay que elegir qué valores se pueden representar. El complemento a dos reparte el rango entre negativos y positivos. La coma flotante cubre magnitudes enormes a cambio de guardar solo unas cuantas cifras significativas.',
objetivos:['Pasar enteros negativos a complemento a dos y volver.','Detectar un desbordamiento con signo.','Descomponer un número en signo, exponente y fracción.','Comparar resultados decimales con una tolerancia adecuada.'],
requiere:['05.03','05.06'],
abre:['06.03','02.10'],
desarrollo:[
{t:'Dónde se guarda el signo menos',p:[
'En ocho bits no hay sitio para escribir un guion. Hay 256 combinaciones y todas parecen números positivos. Representar negativos consiste en acordar que algunas signifiquen otra cosa.',
'La primera idea es reservar un bit para el signo. Funciona mal: aparecen dos ceros, +0 y −0, y el sumador tiene que tratar aparte cada caso.',
'El **complemento a dos** lo resuelve cambiando un peso. En ocho bits, el bit más alto pesa −128 en lugar de 128. Los demás no cambian. Así, `11111111` vale −128 + 127 = −1.',
{figura:faNiveles({niveles:[['−128','64','32','16','8','4','2','1'],['1','1','1','1','1','0','1','1']],titulo:'Pesos de un byte en complemento a dos y los bits de menos cinco'}),pie:'El patrón `11111011` vale −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5.'}]},
{t:'Negar, sumar y desbordar',p:[
'Para cambiar el signo se invierten todos los bits y se suma 1. De 5, `00000101`, se pasa a `11111010` y después a `11111011`. Aplicarlo otra vez devuelve el 5.',
'La ventaja es que el sumador de [[05.06]] sirve sin cambios. Suma `00000101` y `11111011`: salen ocho ceros y un acarreo que se descarta. 5 + (−5) = 0.',
'Con ocho bits el rango va de −128 a 127. Hay un negativo más que positivos, porque el cero ocupa una combinación de las que empiezan por 0. Si sumas 100 + 50, el resultado no cabe y se lee −106. Es un **desbordamiento**. Se detecta porque dos números del mismo signo han dado uno del signo contrario.']},
{t:'Números con decimales: la coma flotante',p:[
'La notación científica escribe 299.792.458 como 2,99792458 × 10^{8}. Guarda unas cifras y una escala. La **coma flotante** hace lo mismo en base dos.',
'El formato de 64 bits del estándar IEEE 754, el `float` de Python, usa 1 bit de signo, 11 de exponente y 52 de fracción. Un número normalizado siempre empieza por `1,` en binario, así que ese 1 no se guarda y se gana un bit. En total hay 53 bits de precisión, entre 15 y 17 cifras decimales.',
'El exponente se guarda sumándole 1.023, el **sesgo**. De esa forma no necesita signo y los números positivos se pueden comparar casi como enteros.']},
{t:'Por qué 0,1 no es exacto',p:[
'En decimal, 1/3 no termina: 0,333… En binario le pasa a muchos más, entre ellos a 0,1. Solo se escriben con un número finito de bits las fracciones cuyo denominador, una vez simplificadas, es una potencia de dos, como 0,5 o 0,375.',
'El ordenador guarda el valor representable más cercano. Al sumar 0,1 + 0,2 salen dos pequeños redondeos y un tercero en el resultado, que no coincide con el valor guardado para 0,3.',
'Por eso no se comparan con `==` dos resultados que vienen de caminos distintos. Se mira si su diferencia es pequeña **en relación con su tamaño**. Para dinero se usan céntimos enteros o un tipo decimal.']},
{t:'Los huecos crecen',p:[
'Entre 1 y 2 hay tantos valores representables como entre 1.024 y 2.048. En el segundo tramo están mil veces más separados. A partir de 2^{53}, los `float` de 64 bits ya no distinguen todos los enteros: sumar 1 puede no cambiar nada.',
'El estándar incluye además valores especiales: infinitos, dos ceros y un valor **no numérico**, que Python muestra como `nan` y aparece en operaciones sin sentido como infinito menos infinito. Ese valor no es igual ni a sí mismo.']}
],
formal:[
{n:'Complemento a dos',f:'N = −b_{n−1}·2^{n−1} + Σ b_{i}·2^{i}, con i de 0 a n − 2',d:'Solo cambia el peso del bit más alto.'},
{n:'Rango con signo',f:'−2^{n−1} ≤ N ≤ 2^{n−1} − 1',d:'Con 8 bits, de −128 a 127. Con 32, de −2.147.483.648 a 2.147.483.647.'},
{n:'Desbordamiento al sumar',f:'signo(a) = signo(b) ≠ signo(resultado)',d:'Si los sumandos tienen signos opuestos, no puede ocurrir.'},
{n:'Coma flotante de 64 bits',f:'x = (−1)^{s} · 1,f · 2^{e − 1023}',d:'Para números normalizados. s es el signo, f los 52 bits de fracción y e el exponente guardado.'},
{n:'Error relativo de redondeo',f:'|guardado − real| / |real| ≤ 2^{−53}',d:'En 64 bits, redondeando al más cercano y dentro del rango normal.'}],
ejemplo:{t:'Guardar −6,5 en coma flotante',p:[
{pasos:[
['Signo','Es negativo: s = 1.'],
['Pasa 6,5 a binario','6 es `110` y 0,5 es la primera posición tras la coma: `110,1`.'],
['Normaliza','Mueve la coma hasta dejar un solo 1 delante: `1,101` × 2^{2}. El exponente real es 2.'],
['Añade el sesgo','2 + 1.023 = 1.025, que en 11 bits es `10000000001`.'],
['Guarda la fracción','Se quita el 1 inicial y queda `101`, seguido de 49 ceros hasta completar 52 bits.']]},
'La tabla compara cómo quedan otros números. Los tres primeros son exactos.'],
traza:{cab:['Número','Normalizado','Exponente guardado','¿Exacto?'],filas:[['1','1,0 × 2^{0}','1.023','Sí'],['0,375','1,1 × 2^{−2}','1.021','Sí'],['−6,5','−1,101 × 2^{2}','1.025','Sí'],['0,1','1,1001100110… × 2^{−4}','1.019','No, la fracción es periódica']]},
fin:['6,5 = 13/2 tiene denominador potencia de dos y se guarda sin pérdida. 0,1 = 1/10 no lo tiene, porque queda un factor 5.']},
codigo:[{t:'Enteros de ocho bits',p:['Los enteros de Python crecen sin límite. Para imitar los de ocho bits, se recorta con una máscara y se interpreta el bit de signo.'],
src:String.raw`def a_patron(n, bits=8):
    return n & (2 ** bits - 1)

def con_signo(patron, bits=8):
    if patron >> (bits - 1):
        return patron - 2 ** bits
    return patron

def sumar(a, b, bits=8):
    r = con_signo(a_patron(a + b, bits), bits)
    desborda = (a < 0) == (b < 0) and (r < 0) != (a < 0)
    return r, desborda

for n in [5, -5, 127, -128]:
    print(f"{n:>5} {a_patron(n):08b}")
for a, b in [(5, -5), (100, 27), (100, 50), (-100, -50)]:
    r, desborda = sumar(a, b)
    print(a, "+", b, "=", r, "DESBORDA" if desborda else "")`,
observa:['Con 100 + 27 se llega justo al máximo. Prueba 100 + 28. El resultado salta al otro extremo del rango.']},
{t:'Los límites de la precisión',p:['Tres comprobaciones con `float`. Antes de ejecutar, decide cuáles serán verdaderas.'],
src:String.raw`def cerca(a, b, relativa=1e-9):
    return abs(a - b) <= relativa * max(abs(a), abs(b))

print("0.1 + 0.2 == 0.3:", 0.1 + 0.2 == 0.3)
print("con tolerancia:", cerca(0.1 + 0.2, 0.3))
print("0.5 + 0.25 == 0.75:", 0.5 + 0.25 == 0.75)

grande = 2.0 ** 53
print("sumar 1 a 2^53 no cambia nada:", grande + 1 == grande)

total = 0.0
for _ in range(10):
    total += 0.1
print("diez veces 0.1 es 1:", total == 1.0)
print(f"error: {abs(total - 1.0):.2e}")`,
observa:['La tolerancia es relativa. Con valores cercanos a cero esa fórmula exige demasiado, y conviene añadir una tolerancia absoluta. `math.isclose` de Python permite indicar las dos.']}],
ejercicios:[
{p:'¿Qué número representa `11110000` en complemento a dos de 8 bits?',r:-16,pista:'El bit alto pesa −128.',sol:'−128 + 64 + 32 + 16 = −16.',py:'print(0b11110000-256)'},
{p:'¿Qué patrón de 8 bits representa −20?',r:'11101100',pista:'20 es `00010100`. Invierte y suma 1.',sol:'Al invertir queda `11101011` y al sumar 1, `11101100`. Comprueba: −128 + 64 + 32 + 8 + 4 = −20.',py:'print(format(-20&255,"08b"))'},
{p:'En 8 bits con signo se calcula 90 + 60. ¿Qué valor se lee?',r:-106,pista:'150 no cabe. Resta 256.',sol:'150 − 256 = −106. Dos positivos han dado un negativo, señal de desbordamiento.',py:'print(150-256)'},
{p:'¿Qué exponente guarda un `float` de 64 bits para el número 40?',r:1028,pista:'40 está entre 32 = 2^{5} y 64.',sol:'40 = 1,25 × 2^{5}. Se guarda 5 + 1.023 = 1.028.',py:'import struct\nprint((struct.unpack(">Q",struct.pack(">d",40))[0]>>52)&2047)'}],
reto:{t:'¿Se guarda exacto?',p:['Completa `exacta(a, b)`. Recibe dos enteros positivos y dice si la fracción a/b se puede escribir en binario con un número finito de cifras. No tengas en cuenta el límite de 53 bits. Simplifica antes la fracción.'],
plantilla:String.raw`def exacta(a, b):
    # Reduce la fracción y estudia el denominador
    return None`,
solucion:String.raw`def exacta(a, b):
    x, y = a, b
    while y:
        x, y = y, x % y
    b = b // x
    while b % 2 == 0:
        b = b // 2
    return b == 1`,
casos:[['exacta(1, 2)','True'],['exacta(1, 10)','False'],['exacta(3, 8)','True'],['exacta(3, 6)','True'],['exacta(7, 1)','True'],['exacta(5, 12)','False']],
comentario:'El bucle inicial es el algoritmo de Euclides. 3/6 parece problemática y no lo es, porque equivale a 1/2.'},
practica:['En 2014, YouTube avisó de que el contador de visitas de un vídeo muy popular iba a superar el máximo de un entero de 32 bits con signo, y lo pasó a 64. Con contadores, identificadores y fechas conviene pensar en el crecimiento desde el principio.','Los sistemas que guardan la hora como segundos desde 1970 en 32 bits con signo dejarán de funcionar bien en enero de 2038. La solución es usar 64 bits, y muchos sistemas ya han hecho el cambio.','En aprendizaje automático se usan formatos de 16 bits e incluso menores. Se pierde precisión y a cambio caben más números en la memoria y se mueven antes.'],
errores:[
['Leer un patrón sin saber su tipo','`11111111` es 255 sin signo y −1 con signo. Los bits no llevan esa información.'],
['Confundir acarreo con desbordamiento con signo','En 5 + (−5) hay acarreo final y el resultado es correcto. En 100 + 50 no lo hay y es incorrecto.'],
['Guardar dinero en `float`','Los céntimos se redondean y los totales dejan de cuadrar. Usa enteros en céntimos o un tipo decimal.'],
['Usar siempre la misma tolerancia absoluta','Una diferencia de 0,001 es enorme al medir micras y mínima al medir distancias entre ciudades.']],
test:[
['¿Cuál es el rango de 8 bits en complemento a dos?',['De −127 a 127','De −128 a 127','De −128 a 128'],1,'El cero ocupa una de las combinaciones que empiezan por 0.'],
['¿Cuándo es imposible el desbordamiento al sumar con signo?',['Cuando los números tienen signos distintos','Cuando los dos números son positivos y pares','Cuando el resultado es un número par'],0,'El resultado queda entre ambos o cerca de cero, siempre dentro del rango.'],
['¿Cuál de estos números se guarda exactamente en binario?',['0,1','0,625','0,3'],1,'0,625 = 5/8 y 8 es potencia de dos.'],
['¿Qué guarda el exponente de un número en coma flotante?',['El signo','La escala','Las cifras después de la coma'],1,'Indica por qué potencia de dos hay que multiplicar. Las cifras están en la fracción.'],
['¿Cómo conviene comparar dos cálculos con `float`?',['Con `==`, porque los redondeos son siempre los mismos en los dos','Comprobando que su diferencia es pequeña respecto a su tamaño','Convirtiéndolos a texto y comparando las cifras'],1,'Los redondeos pueden ser distintos aunque las fórmulas sean equivalentes.']],
fuentes:[['Complemento a dos · Wikipedia','https://es.wikipedia.org/wiki/Complemento_a_dos'],['IEEE 754 · Wikipedia','https://es.wikipedia.org/wiki/IEEE_754'],['Double-precision floating-point format · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Double-precision_floating-point_format'],['Year 2038 problem · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Year_2038_problem']]
})

ampliar('06.03',{
minutos:50,
clave:'La ALU reúne en un bloque las operaciones básicas del procesador. Las calcula en paralelo y un multiplexor escoge una. Junto al resultado entrega unos bits de aviso, los indicadores, con los que después se toman decisiones.',
objetivos:['Dibujar el esquema de una ALU sencilla.','Obtener los indicadores Z, N, C y V de una operación.','Comparar números usando una resta.','Elegir entre desplazamiento lógico y aritmético.'],
requiere:['05.06','05.07','06.02'],
abre:['06.05','06.06'],
desarrollo:[
{t:'Una caja con muchas operaciones',p:[
'Un programa suma, compara, combina permisos y multiplica por dos. Construir un circuito separado para cada instrucción repetiría piezas. La **unidad aritmético-lógica** concentra esas operaciones y las comparte.',
'Recibe dos operandos, A y B, y un **código de operación**. Entrega un resultado. Es un circuito combinacional: no recuerda nada. Los operandos vienen de los registros y el resultado vuelve a ellos.',
'Por dentro, el sumador, la AND, la OR y la XOR trabajan a la vez con las mismas entradas. Un multiplexor deja salir el resultado que pide el código. Lo que calculan los demás se ignora.']},
{t:'Sumar y restar con una sola pieza',p:[
'Como viste en [[05.06]], para restar basta invertir B y poner a 1 el acarreo inicial. La ALU tiene una señal que hace las dos cosas. Un solo sumador atiende sumas, restas, comparaciones y cálculos de direcciones.',
'La comparación es una resta cuyo resultado se tira. No interesa cuánto vale A − B, sino si ha dado cero o negativo. Esa información sale por otro lado.']},
{t:'Los indicadores',p:[
'Además del resultado, muchas ALU producen unos bits llamados **indicadores** o flags.',
{lista:['**Z**, cero: todos los bits del resultado son 0.','**N**, negativo: copia del bit más alto del resultado.','**C**, acarreo: el que sale de la última columna. Informa sobre números sin signo.','**V**, desbordamiento: el resultado con signo no cabe.']},
'La ALU no sabe si tus números tienen signo. Calcula los cuatro indicadores siempre, y la instrucción siguiente mira los que le convienen. Procesadores como x86 y ARM los guardan en un registro. RISC-V no tiene indicadores: sus saltos comparan dos registros directamente.']},
{t:'Comparar bien',p:[
'Para saber si A < B con signo, no basta con mirar N. Con ocho bits, 100 − (−100) da 200, que se lee −56. N vale 1 y parece que 100 es menor que −100. El fallo es que ha habido desbordamiento.',
'La regla correcta es que A < B cuando N y V son distintos. Si no hubo desbordamiento, N dice la verdad. Si lo hubo, dice lo contrario.',
'Con números sin signo se usa C. En una resta hecha como suma del complemento, C = 0 significa que A es menor que B. Es el convenio de ARM. En x86 el indicador se guarda al revés, como aviso de que falta. Mira siempre el manual del procesador.']},
{t:'Desplazar bits',p:[
'Desplazar a la izquierda un puesto multiplica por dos, si no se pierden bits por arriba. A la derecha, divide entre dos y redondea hacia abajo.',
'Hay dos formas de ir a la derecha. El desplazamiento **lógico** mete ceros por la izquierda y sirve para números sin signo o patrones de bits. El **aritmético** repite el bit de signo. Con ocho bits, −8 es `11111000`. El aritmético da `11111100`, que es −4. El lógico da `01111100`, que es 124.']}
],
formal:[
{n:'Función de la ALU',f:'(R, Z, N, C, V) = alu(op, A, B)',d:'No tiene memoria: las mismas entradas dan siempre las mismas salidas.'},
{n:'Cero y negativo',f:'Z = 1 ⟺ R = 0    N = R_{n−1}',d:'R_{n−1} es el bit más alto del resultado.'},
{n:'Desbordamiento en la suma',f:'V = 1 ⟺ signo(A) = signo(B) y signo(R) ≠ signo(A)',d:'En la resta se aplica con el signo contrario de B.'},
{n:'Menor que, con signo',f:'A < B ⟺ N ⊕ V = 1, tras calcular A − B',d:'Si no hay desbordamiento se reduce a mirar N.'},
{n:'Menor que, sin signo',f:'A < B ⟺ C = 0, tras calcular A + ¬B + 1',d:'Con el convenio de acarreo de esta ficha.'}],
ejemplo:{t:'Cuatro restas de ocho bits',p:['Se calcula A − B y se anotan los indicadores. Intenta decidir cada comparación con signo antes de descubrir la fila: compara N con V.'],
traza:{cab:['A − B','Resultado leído','Z','N','C','V','A < B con signo'],filas:[
['9 − 9','0','1','0','1','0','No, N = V'],
['5 − 9','−4','0','1','0','0','Sí, N ≠ V'],
['9 − 5','4','0','0','1','0','No, N = V'],
['100 − (−100)','−56','0','1','0','1','No, N = V'],
['−100 − 100','56','0','0','1','1','Sí, N ≠ V']]},
fin:['Las dos últimas filas son las que engañan a quien solo mira N. El resultado tiene el signo equivocado y V lo advierte.','Observa C en la cuarta fila. Sin signo, −100 es el patrón 156, y 100 es menor que 156. Por eso C = 0. La misma resta responde dos preguntas distintas.']},
codigo:[{t:'Una ALU de ocho bits',p:['Todos los resultados se calculan antes de elegir, igual que en el circuito. Los indicadores C y V solo tienen interés en suma y resta.'],
src:String.raw`def alu(op, a, b):
    a, b = a & 255, b & 255
    resta = 1 if op == "SUB" else 0
    b2 = b ^ 255 if resta else b
    total = a + b2 + resta
    salidas = {"ADD": total & 255, "SUB": total & 255,
               "AND": a & b, "OR": a | b, "XOR": a ^ b}
    r = salidas[op]
    z = int(r == 0)
    n = r >> 7
    c = v = 0
    if op in ("ADD", "SUB"):
        c = total >> 8
        v = int((a >> 7) == (b2 >> 7) and (r >> 7) != (a >> 7))
    return r, z, n, c, v

def menor(a, b):
    r, z, n, c, v = alu("SUB", a, b)
    return n != v

for op, a, b in [("ADD", 100, 50), ("SUB", 5, 9), ("AND", 12, 10), ("XOR", 7, 7)]:
    r, z, n, c, v = alu(op, a, b)
    print(f"{op:<3} {a:>3} {b:>3} -> {r:08b}  Z={z} N={n} C={c} V={v}")

fallos = 0
for a in range(-128, 128, 3):
    for b in range(-128, 128, 5):
        if menor(a, b) != (a < b):
            fallos += 1
print("comparaciones incorrectas:", fallos)`,
observa:['Cambia `n != v` por `n == 1` y repite. Falla más o menos una de cada cuatro comparaciones, siempre en restas que desbordan.']}],
ejercicios:[
{p:'Una ALU de 8 bits calcula `10110100 AND 00001111`. ¿Qué valor decimal da?',r:4,pista:'La máscara conserva solo los cuatro bits bajos.',sol:'Quedan los bits `0100`, que valen 4.',py:'print(0b10110100&15)'},
{p:'Se suma 127 + 1 con 8 bits. ¿Cuánto vale el indicador V?',r:1,pista:'¿Qué signo tiene `10000000`?',sol:'El resultado se lee −128. Dos positivos dan un negativo, así que V = 1. C vale 0.',py:'r=(127+1)&255\nprint(int(r>>7!=0))'},
{p:'El patrón `11110000` se desplaza dos puestos a la derecha de forma aritmética. ¿Qué número con signo queda?',r:-4,pista:'El patrón original vale −16.',sol:'Se repite el bit de signo: `11111100`, que es −4. Coincide con −16 / 4.',py:'print(-16>>2)'},
{p:'En A − B se obtiene N = 1 y V = 1. ¿Es A menor que B con signo? Responde sí o no.',r:'no',pista:'Compara los dos indicadores.',sol:'Son iguales, así que A no es menor. El signo negativo se debe al desbordamiento.',py:'print("no" if 1==1 else "sí")'}],
reto:{t:'Los dos desplazamientos',p:['Completa `derecha(patron, k, aritmetico)` para patrones de 8 bits, de 0 a 255, con k entre 0 y 7. Devuelve el patrón resultante, también de 0 a 255. Si `aritmetico` es `True`, los huecos de la izquierda se rellenan con el bit de signo. Si no, con ceros.'],
plantilla:String.raw`def derecha(patron, k, aritmetico):
    return patron`,
solucion:String.raw`def derecha(patron, k, aritmetico):
    r = patron >> k
    if aritmetico and patron >> 7:
        relleno = (255 << (8 - k)) & 255
        r = r | relleno
    return r`,
casos:[['derecha(0b11111000, 1, True)','0b11111100'],['derecha(0b11111000, 1, False)','0b01111100'],['derecha(0b01000000, 3, True)','0b00001000'],['derecha(128, 7, True)','255'],['derecha(128, 7, False)','1'],['derecha(200, 0, True)','200']],
comentario:'El relleno son k unos en la parte alta. Con k = 0 vale 0 y no cambia nada. En Python, `>>` sobre un entero negativo ya es aritmético.'},
practica:['Cuando un programa en C compara un entero con signo con otro sin signo, el compilador convierte los dos al mismo tipo. Así, −1 puede convertirse en un número enorme y la comparación da un resultado absurdo. Los avisos del compilador sobre este caso merecen atención.','Los compiladores sustituyen multiplicaciones por potencias de dos por desplazamientos. No hace falta que lo hagas a mano. Escribe `x * 8` si eso es lo que quieres decir.','Los procesadores actuales tienen varias ALU por núcleo y trabajan en paralelo cuando las instrucciones no dependen entre sí. La multiplicación, la división y la coma flotante suelen ir en unidades aparte porque tardan más.'],
errores:[
['Creer que la ALU decide qué operación toca','La decide la unidad de control al leer la instrucción. La ALU obedece el código que recibe.'],
['Usar C para números con signo','C habla de números sin signo. Para los que tienen signo está V.'],
['Mirar solo N para comparar','Falla cuando la resta desborda. Hay que combinarlo con V.'],
['Desplazar un negativo con ceros','Se pierde el signo y −8 pasa a ser 124. Hace falta el desplazamiento aritmético.']],
test:[
['¿Cómo elige una ALU qué resultado entrega?',['Con un multiplexor controlado por el código de operación','Apagando los circuitos de las operaciones que no se han pedido','Tomando el resultado que termina antes'],0,'Las operaciones se calculan a la vez y se selecciona una.'],
['¿Qué indica Z = 1 después de una resta?',['Que A y B son iguales','Que A es negativo','Que ha habido acarreo'],0,'Si A − B da cero, eran iguales.'],
['¿Qué indicador avisa de un desbordamiento con signo?',['Z','V','N'],1,'V se activa cuando el resultado no cabe en el rango con signo.'],
['¿Para qué sirve el desplazamiento aritmético a la derecha?',['Para dividir números con signo entre potencias de dos','Para dividir solo números sin signo, porque mete ceros','Para multiplicar por potencias de dos'],0,'Repite el bit de signo y el número sigue siendo negativo si lo era.'],
['¿Dónde se guardan los operandos entre una operación y otra?',['En la propia ALU','En los registros','En los indicadores'],1,'La ALU es combinacional y no conserva valores.']],
fuentes:[['Unidad aritmética lógica · Wikipedia','https://es.wikipedia.org/wiki/Unidad_aritm%C3%A9tica_l%C3%B3gica'],['Status register · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Status_register'],['Arithmetic shift · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Arithmetic_shift']]
})

ampliar('06.04',{
minutos:50,
clave:'Los registros son los pocos huecos de memoria que hay dentro de la CPU, y las operaciones se hacen con ellos. Son rapidísimos y muy escasos. Cuando no alcanzan, los valores viajan a la pila y el programa paga accesos a memoria.',
objetivos:['Explicar para qué sirven los registros generales y los especiales.','Seguir una operación desde la memoria a los registros y de vuelta.','Usar la pila para guardar y recuperar valores.','Calcular cuántos registros necesita un cálculo.'],
requiere:['05.09','06.01'],
abre:['06.05','06.06','07.03'],
desarrollo:[
{t:'La mesa y el almacén',p:[
'Si montas un mueble, no vuelves al almacén por cada tornillo. Llevas unos cuantos a la mesa, trabajas y devuelves lo terminado. La memoria es el almacén y los **registros** son la mesa.',
'Un registro guarda una palabra, hoy normalmente de 64 bits. Se lee en una fracción de ciclo. Ir a la memoria principal puede costar cientos de ciclos si el dato no está en la caché.',
'Son pocos a propósito. RISC-V tiene 32 registros enteros, y x86-64 ha tenido 16 de uso general desde su origen. Un número pequeño permite que el circuito que los elige sea rápido y que su identificador quepa en la instrucción: para 32 registros bastan 5 bits.']},
{t:'El banco de registros',p:[
'Los registros se agrupan en un **banco** con varios puertos. Uno típico permite leer dos y escribir uno en el mismo ciclo, justo lo que pide una suma como `add x3, x1, x2`.',
'Por dentro ya conoces las piezas. Dos multiplexores escogen los que se leen y un decodificador activa el permiso de escritura del que recibe el resultado.',
'En RISC-V el registro `x0` vale siempre 0. Parece un desperdicio, pero evita instrucciones especiales. Copiar un registro es sumarle `x0`, y descartar un resultado es escribirlo en `x0`.']},
{t:'Cargar, operar, guardar',p:[
'En arquitecturas como RISC-V y ARM, la ALU solo opera con registros. Los datos se traen con una **carga** y se devuelven con un **almacenamiento**. Se llaman arquitecturas de carga y almacenamiento.',
'Para sumar 1 a un contador que está en memoria hacen falta tres pasos: cargarlo, sumar y guardarlo. En x86 se puede escribir en una sola instrucción, aunque por dentro el procesador hace los mismos tres pasos.',
'Que sean tres pasos tiene consecuencias. Si dos hilos lo hacen a la vez, pueden cargar el mismo valor y perder una suma. Lo verás en [[07.06]].']},
{t:'Los que tienen un trabajo fijo',p:[
{lista:['El **contador de programa** (PC) guarda la dirección de la instrucción que toca.','El **puntero de pila** (SP) señala la cima de la pila.','El registro de **dirección de retorno** recuerda a dónde volver tras una función, en arquitecturas que lo usan.','El registro de **estado** reúne los indicadores de [[06.03]], donde existen.']},
'Cuando el sistema operativo cambia de proceso, guarda todos estos valores y carga los del siguiente. Ese conjunto es el **contexto**. Si se restaura completo, el programa continúa sin notar que se detuvo.']},
{t:'Cuando no caben: la pila',p:[
'La **pila** es una zona de memoria que crece y mengua por un solo extremo. Se guarda un valor moviendo el puntero y escribiendo. Se recupera leyendo y moviéndolo de vuelta. El último en entrar es el primero en salir.',
'Las funciones la usan para no pisar los registros de quien las llama. Hay un acuerdo, la **convención de llamada**, que reparte la responsabilidad: unos registros los debe salvar quien llama y otros la función llamada.',
'El compilador decide qué variables viven en registros. Si hay más valores activos que registros, manda algunos a la pila. A eso se le llama volcado o spill.']}
],
formal:[
{n:'Bits para nombrar un registro',f:'⌈log_{2} R⌉',d:'Con 32 registros, 5 bits. Una suma con tres registros gasta 15 solo en nombrarlos.'},
{n:'Banco de registros',f:'2 lecturas + 1 escritura por ciclo',d:'Configuración sencilla habitual en procesadores de enseñanza.'},
{n:'Meter en la pila',f:'SP = SP − 8, después M[SP] = valor',d:'Con palabras de 64 bits y una pila que crece hacia direcciones menores.'},
{n:'Sacar de la pila',f:'valor = M[SP], después SP = SP + 8',d:'El orden de los pasos es el inverso.'},
{n:'Tiempo medio de acceso',f:'t = p · t_{registro} + (1 − p) · t_{memoria}',d:'p es la proporción de operandos que ya están en registros.'}],
ejemplo:{t:'(a + b) · (c − d) con tres registros',p:[
'Las cuatro variables están en memoria: a = 6, b = 4, c = 9 y d = 2. Solo puedes usar r1, r2 y r3. Hay que liberar cada registro en cuanto su valor deje de hacer falta.'],
traza:{cab:['Instrucción','r1','r2','r3','Qué contiene lo nuevo'],filas:[
['carga r1, a','6','','','a'],
['carga r2, b','6','4','','b'],
['suma r1, r1, r2','10','4','','a + b. Ya no hacen falta a ni b'],
['carga r2, c','10','9','','c, encima de b'],
['carga r3, d','10','9','2','d'],
['resta r2, r2, r3','10','7','2','c − d'],
['multiplica r1, r1, r2','70','7','2','El resultado']]},
fin:['Bastan tres registros aunque intervienen cuatro variables y dos resultados intermedios. Lo que cuenta es cuántos valores están vivos a la vez.','Si primero cargaras las cuatro variables, necesitarías cuatro registros. El orden de las operaciones influye.']},
codigo:[{t:'Cuántos registros pide una expresión',p:['Una expresión se escribe como una tupla: operación, izquierda y derecha. Para evaluar un nodo conviene empezar por el lado que pide más registros. Si los dos lados piden lo mismo, hace falta uno adicional para guardar el primer resultado.'],
src:String.raw`def necesarios(e):
    if isinstance(e, str):
        return 1
    _, izq, der = e
    a, b = necesarios(izq), necesarios(der)
    return a + 1 if a == b else max(a, b)

pruebas = {
    "a + b": ("+", "a", "b"),
    "(a+b) * (c-d)": ("*", ("+", "a", "b"), ("-", "c", "d")),
    "a + (b + (c + d))": ("+", "a", ("+", "b", ("+", "c", "d"))),
    "producto de dos como la segunda": None,
}
doble = pruebas["(a+b) * (c-d)"]
pruebas["producto de dos como la segunda"] = ("*", doble, doble)

for nombre, e in pruebas.items():
    print(f"{nombre:<32} {necesarios(e)} registros")`,
observa:['La tercera expresión tiene tantas variables como la segunda y pide un registro menos. Es larga por un solo lado, así que nunca hay que recordar dos resultados grandes a la vez.']},
{t:'Una pila que crece hacia abajo',p:['Se guardan dos registros antes de llamar a una función y se recuperan en orden inverso.'],
src:String.raw`memoria = {}
reg = {"sp": 1000, "r1": 11, "r2": 22}

def meter(nombre):
    reg["sp"] -= 8
    memoria[reg["sp"]] = reg[nombre]

def sacar(nombre):
    reg[nombre] = memoria[reg["sp"]]
    reg["sp"] += 8

meter("r1")
meter("r2")
print("cima en", reg["sp"], "contenido", memoria)
reg["r1"] = reg["r2"] = 0
print("la función usa los registros:", reg)
sacar("r2")
sacar("r1")
print("al volver:", reg)`,
observa:['Intercambia las dos últimas llamadas a `sacar`. Los valores vuelven cruzados y no aparece ningún error.']}],
ejercicios:[
{p:'Una arquitectura tiene 64 registros y sus sumas nombran tres. ¿Cuántos bits de la instrucción se van en nombrarlos?',r:18,u:'bits',pista:'2^{6} = 64.',sol:'6 bits por registro y 3 registros: 18.',py:'print(6*3)'},
{p:'El puntero de pila vale 4.096. Se guardan cinco valores de 8 bytes y se recuperan dos. ¿Cuánto vale después?',r:4072,pista:'Quedan tres valores dentro.',sol:'4.096 − 5 × 8 + 2 × 8 = 4.072. La pila de esta ficha crece hacia direcciones menores.',py:'print(4096-40+16)'},
{p:'Leer un registro cuesta 1 ciclo y leer de memoria 101. Si el 90 % de los operandos está en registros, ¿cuántos ciclos cuesta de media?',r:11,u:'ciclos',tol:.01,pista:'Media ponderada.',sol:'0,9 × 1 + 0,1 × 101 = 0,9 + 10,1 = 11. El 10 % que va a memoria se lleva casi todo el tiempo.',py:'print(0.9*1+0.1*101)'}],
reto:{t:'Una máquina con cuatro registros',p:['Completa `ejecutar(programa)`. Los registros r0 a r3 empiezan a 0. Cada instrucción es una tupla: `("pon", d, n)` guarda el número n en el registro d, `("suma", d, a, b)` guarda en d la suma de los registros a y b, y `("resta", d, a, b)`, su diferencia. El registro 0 vale siempre 0, aunque se intente escribir en él. Devuelve la lista de los cuatro valores.'],
plantilla:String.raw`def ejecutar(programa):
    r = [0, 0, 0, 0]
    return None`,
solucion:String.raw`def ejecutar(programa):
    r = [0, 0, 0, 0]
    for orden in programa:
        op, d = orden[0], orden[1]
        if op == "pon":
            r[d] = orden[2]
        elif op == "suma":
            r[d] = r[orden[2]] + r[orden[3]]
        elif op == "resta":
            r[d] = r[orden[2]] - r[orden[3]]
        r[0] = 0
    return r`,
casos:[['ejecutar([("pon", 1, 6), ("pon", 2, 4), ("suma", 3, 1, 2)])','[0, 6, 4, 10]'],['ejecutar([("pon", 0, 9), ("suma", 1, 0, 0)])','[0, 0, 0, 0]'],['ejecutar([("pon", 1, 5), ("resta", 1, 0, 1)])','[0, -5, 0, 0]'],['ejecutar([("pon", 1, 3), ("suma", 1, 1, 1), ("suma", 1, 1, 1)])','[0, 12, 0, 0]'],['ejecutar([])','[0, 0, 0, 0]']],
comentario:'Restaurar r[0] después de cada orden es suficiente. En el circuito es todavía más sencillo: esa posición no tiene biestables y su lectura da cero.'},
practica:['Un depurador permite detener el programa y ver los registros. Cuando un programa en C falla, el puntero de pila y el contador de programa dicen dónde estaba y quién lo había llamado.','La recursión sin fin llena la pila, porque cada llamada pendiente ocupa un trozo. El error de desbordamiento de pila tiene este origen. Python corta antes con su propio límite de llamadas.','Los procesadores potentes tienen muchos más registros físicos que los que ve el programa. Asignan uno nuevo a cada resultado para poder adelantar trabajo sin que dos instrucciones se pisen el nombre. La técnica se llama renombrado de registros.'],
errores:[
['Creer que un registro tiene dirección de memoria','En casi todas las arquitecturas se nombra directamente en la instrucción y no ocupa una casilla de memoria.'],
['Recuperar de la pila en el mismo orden en que se guardó','El último en entrar sale primero. Al revés, los valores acaban en registros equivocados.'],
['Suponer que una variable siempre tiene su registro','El compilador reutiliza registros. En momentos distintos el mismo puede guardar variables diferentes.'],
['Pensar que más registros siempre es mejor','Alargan las instrucciones, complican el circuito y aumentan lo que hay que salvar en cada cambio de contexto.']],
test:[
['En una arquitectura de carga y almacenamiento, ¿con qué opera la ALU?',['Con registros','Directamente con el disco','Con cualquier casilla de memoria'],0,'Los datos de memoria se cargan antes con instrucciones propias.'],
['¿Qué guarda el contador de programa?',['Cuántos programas hay abiertos','La dirección de la instrucción que toca','El resultado de la última suma'],1,'Avanza con cada instrucción y cambia con los saltos.'],
['Se guardan A, B y C en la pila, en ese orden. ¿Cuál se recupera primero?',['A','B','C'],2,'La pila devuelve primero lo último que entró.'],
['¿Qué es un volcado de registros a la pila?',['Borrar los registros cuando el programa deja de usarlos','Mandar valores a memoria porque no caben en los registros','Guardar el contenido de la pila en el disco'],1,'Lo decide el compilador cuando hay demasiados valores activos.'],
['¿Qué debe hacer el sistema antes de pasar a otro proceso?',['Borrar la memoria principal','Guardar el contexto del actual','Reiniciar el contador de programa a cero'],1,'Sin sus registros, el proceso no podría continuar donde estaba.']],
fuentes:[['Registro (hardware) · Wikipedia','https://es.wikipedia.org/wiki/Registro_(hardware)'],['RISC-V Instruction Set Manual (inglés, código abierto)','https://github.com/riscv/riscv-isa-manual'],['Calling convention · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Calling_convention']]
})

ampliar('06.05',{
minutos:50,
clave:'La CPU repite siempre lo mismo: lee una instrucción, la interpreta y la ejecuta. Un salto consiste en cambiar la dirección de la siguiente. Con ese bucle y un puñado de órdenes se construyen las condiciones y repeticiones de cualquier programa.',
objetivos:['Describir las fases del ciclo de instrucción.','Seguir un programa con saltos condicionales.','Calcular el tiempo de un programa a partir de sus instrucciones, CPI y frecuencia.','Explicar qué hace una interrupción.'],
requiere:['06.01','06.04'],
abre:['06.06','06.07','07.01'],
desarrollo:[
{t:'El bucle que nunca para',p:[
'Mientras lees esto, tu procesador repite la misma rutina miles de millones de veces por segundo. No conoce tu navegador ni tus archivos. Solo sabe tomar la siguiente instrucción y obedecerla.',
{pasos:[
['Búsqueda','Lee en memoria la instrucción a la que apunta el PC.'],
['Decodificación','Separa el código de operación y los registros, y lee sus valores.'],
['Ejecución','La ALU calcula un resultado, una dirección o una comparación.'],
['Memoria','Las cargas y los almacenamientos acceden al dato. Las demás no hacen nada aquí.'],
['Escritura','El resultado se guarda en un registro y se fija el PC siguiente.']]},
'Los nombres y el número de fases cambian según el procesador. Algunos textos las resumen en tres.']},
{t:'Decodificar es repartir bits',p:[
'Una instrucción es un número dividido en campos. En una suma de RISC-V, de 32 bits, hay 7 bits para el tipo de operación, 5 para el registro de destino, 5 para cada origen y otros 10 que concretan la operación.',
'Los campos están siempre en el mismo sitio, así que el circuito puede leer los registros mientras averigua de qué instrucción se trata. En x86 las instrucciones ocupan entre 1 y 15 bytes, y encontrar dónde empieza la siguiente ya es un trabajo.']},
{t:'Saltos: decidir es cambiar el PC',p:[
'En una ejecución normal, el PC avanza hasta la instrucción de al lado. Un **salto** escribe otra dirección. Si es condicional, solo lo hace cuando se cumple una comparación.',
'Con eso basta para todo el control de un lenguaje. Un `if` es un salto que evita un trozo de código. Un `while` es un salto hacia atrás. Llamar a una función es un salto que antes anota a dónde hay que volver.']},
{t:'Cuánto tarda un programa',p:[
'Tres factores deciden el tiempo: cuántas instrucciones se ejecutan, cuántos ciclos necesita cada una de media y cuánto dura un ciclo. La media de ciclos por instrucción se llama **CPI**.',
'Ninguno cuenta la historia por sí solo. Un procesador con más frecuencia puede perder si su CPI es peor. Un compilador puede reducir el número de instrucciones y empeorar el CPI si las que quedan son más lentas.',
'Cuenta las instrucciones **ejecutadas**, no las escritas. Un bucle de cuatro líneas que da un millón de vueltas ejecuta cuatro millones.']},
{t:'Interrupciones',p:[
'¿Cómo se entera la CPU de que has pulsado una tecla si está ocupada en su bucle? El dispositivo activa una señal, la **interrupción**. Al terminar una instrucción, la CPU comprueba si hay alguna pendiente.',
'Si la hay, guarda el PC, salta a una rutina del sistema operativo y después vuelve donde estaba. El programa interrumpido no se entera. Las **excepciones** usan un mecanismo parecido, pero las causa la propia instrucción, por ejemplo al acceder a una dirección prohibida.']}
],
formal:[
{n:'Ciclo básico',f:'IR = M[PC]; PC = PC + tamaño; ejecutar(IR)',d:'IR es el registro de instrucción, donde queda la que se está procesando.'},
{n:'Salto condicional',f:'PC⁺ = destino si se cumple la condición; si no, PC + tamaño',d:'El destino suele guardarse como una distancia respecto al PC.'},
{n:'Tiempo de CPU',f:'T = instrucciones · CPI / f',d:'f en hercios da el tiempo en segundos.'},
{n:'CPI medio',f:'CPI = Σ (proporción_{i} · ciclos_{i})',d:'Media ponderada por la frecuencia con que aparece cada tipo.'},
{n:'Instrucciones por ciclo',f:'IPC = 1 / CPI',d:'Puede superar 1 en procesadores que terminan varias instrucciones a la vez.'}],
ejemplo:{t:'Sumar 3 + 2 + 1 con un bucle',p:[
'El programa ocupa las direcciones 0 a 5. Empieza con n = 3 y total = 0.',
{codigo:'0: pon n, 3\n1: pon total, 0\n2: suma total, total, n\n3: resta n, n, 1\n4: salta a 2 si n no es 0\n5: fin'},
'Sigue la columna del PC siguiente. Es la única que cambia de comportamiento en la línea 4.'],
traza:{cab:['PC','Instrucción','n','total','PC siguiente'],filas:[
['0','pon n','3','','1'],['1','pon total','3','0','2'],
['2','suma','3','3','3'],['3','resta','2','3','4'],['4','salta','2','3','2, se cumple'],
['2','suma','2','5','3'],['3','resta','1','5','4'],['4','salta','1','5','2, se cumple'],
['2','suma','1','6','3'],['3','resta','0','6','4'],['4','salta','0','6','5, no se cumple'],
['5','fin','0','6','']]},
fin:['El programa tiene 6 instrucciones y ejecuta 12: dos de preparación, tres por cada vuelta y la final. Con n = 1.000 ejecutaría 3.003.','Con un CPI de 1,5 y un reloj de 1 GHz, esas 3.003 instrucciones tardan unos 4,5 microsegundos.']},
codigo:[{t:'Una CPU con contador de instrucciones',p:['El bucle `while` del programa Python es el ciclo de instrucción. Cada vuelta hace la búsqueda, avanza el PC y ejecuta.'],
src:String.raw`CICLOS = {"pon": 1, "suma": 1, "resta": 1, "mult": 3, "salta": 2, "fin": 1}

def cpu(programa):
    reg = {}
    valor = lambda x: reg[x] if isinstance(x, str) else x
    pc = instrucciones = ciclos = 0
    while True:
        orden = programa[pc]          # búsqueda
        pc += 1
        op = orden[0]                 # decodificación
        instrucciones += 1
        ciclos += CICLOS[op]
        if op == "fin":
            return reg, instrucciones, ciclos
        if op == "pon":               # ejecución y escritura
            reg[orden[1]] = valor(orden[2])
        elif op == "suma":
            reg[orden[1]] = valor(orden[2]) + valor(orden[3])
        elif op == "resta":
            reg[orden[1]] = valor(orden[2]) - valor(orden[3])
        elif op == "mult":
            reg[orden[1]] = valor(orden[2]) * valor(orden[3])
        elif op == "salta" and valor(orden[2]) != 0:
            pc = orden[1]

def factorial(n):
    return [("pon", "n", n), ("pon", "r", 1),
            ("mult", "r", "r", "n"), ("resta", "n", "n", 1),
            ("salta", 2, "n"), ("fin",)]

for n in [1, 5, 10]:
    reg, i, c = cpu(factorial(n))
    print(f"{n}! = {reg['r']}  instrucciones {i}  ciclos {c}  CPI {c / i:.2f}")`,
observa:['El CPI sube con n y se acerca a 2. Cada vuelta gasta 6 ciclos en 3 instrucciones, y las tres órdenes baratas del principio y del final pesan cada vez menos.']}],
ejercicios:[
{p:'Un programa ejecuta 2.000 millones de instrucciones con un CPI de 1,5 a 3 GHz. ¿Cuántos segundos tarda?',r:1,u:'s',tol:.001,pista:'Multiplica instrucciones por CPI y divide entre la frecuencia.',sol:'3.000 millones de ciclos entre 3.000 millones por segundo: 1 segundo.',py:'print(2e9*1.5/3e9)'},
{p:'El 50 % de las instrucciones tarda 1 ciclo, el 30 % tarda 4 y el 20 %, 2. ¿Cuál es el CPI medio?',r:2.1,tol:.001,pista:'Multiplica cada proporción por sus ciclos.',sol:'0,5 + 1,2 + 0,4 = 2,1.',py:'print(.5*1+.3*4+.2*2)'},
{p:'Con el programa de suma del ejemplo, ¿cuántas instrucciones se ejecutan si n empieza en 10?',r:33,u:'instrucciones',pista:'Tres por vuelta y tres fuera del bucle.',sol:'3 × 10 + 3 = 33.',py:'n=10;c=2\nwhile True:\n    c+=3;n-=1\n    if n==0:break\nprint(c+1)'}],
reto:{t:'Comparar dos procesadores',p:['Completa `mas_rapido(a, b)`. Cada procesador es una tupla con millones de instrucciones, CPI y GHz para el mismo trabajo. Devuelve `"a"`, `"b"` o `"empate"` según cuál tarde menos. Considera empate una diferencia menor de una millonésima de milisegundo.'],
plantilla:String.raw`def mas_rapido(a, b):
    # Tiempo = instrucciones * CPI / frecuencia
    return ""`,
solucion:String.raw`def mas_rapido(a, b):
    def ms(p):
        return p[0] * p[1] / p[2] / 1000
    ta, tb = ms(a), ms(b)
    if abs(ta - tb) < 1e-6:
        return "empate"
    return "a" if ta < tb else "b"`,
casos:[['mas_rapido((100, 1, 2), (100, 1, 3))','"b"'],['mas_rapido((100, 1, 3), (100, 2, 4))','"a"'],['mas_rapido((100, 2, 4), (100, 1, 2))','"empate"'],['mas_rapido((150, 1, 3), (100, 1, 3))','"b"'],['mas_rapido((80, 1.5, 3), (120, 1, 3))','"empate"']],
comentario:'El segundo caso muestra que 4 GHz con un CPI de 2 pierde ante 3 GHz con un CPI de 1. Millones de instrucciones entre GHz da milésimas de segundo; de ahí la división entre 1.000.'},
practica:['Los sistemas operativos usan las interrupciones de un temporizador para recuperar el control de la CPU cada poco tiempo. Sin ellas, un programa con un bucle infinito bloquearía el equipo. Es la base del reparto de [[07.05]].','Herramientas como `perf`, en Linux, leen contadores del propio procesador: instrucciones, ciclos, fallos de caché. Un número bajo de instrucciones por ciclo suele indicar que se espera a la memoria.','El intérprete de Python también tiene un ciclo de este tipo, hecho con software. Lee códigos de operación de una máquina virtual y ejecuta cada uno. Puedes verlos con el módulo `dis`. Lo tratarás en [[14.10]].'],
errores:[
['Contar las líneas del programa','Lo que tarda depende de las instrucciones ejecutadas. Un bucle repite las suyas.'],
['Comparar procesadores solo por los GHz','Falta el CPI y, si son arquitecturas distintas, también el número de instrucciones.'],
['Creer que el salto ejecuta el código de destino','El salto solo cambia el PC. El destino se lee en la siguiente búsqueda.'],
['Confundir interrupción y excepción','La primera llega de fuera, como una tecla. La segunda la provoca la instrucción en curso.']],
test:[
['¿Qué fase lee la instrucción de la memoria?',['Búsqueda','Decodificación','Escritura'],0,'Usa la dirección que hay en el contador de programa.'],
['¿Cómo realiza la CPU un bucle?',['Copiando el código tantas veces como vueltas','Con un salto que lleva el PC a una dirección anterior','Con un registro especial de bucles'],1,'Mientras se cumple la condición, el PC vuelve atrás.'],
['Se duplica la frecuencia, y las instrucciones y el CPI no cambian. ¿Qué pasa con el tiempo?',['Baja a la mitad','Se duplica también','No cambia, porque el CPI es igual'],0,'T es inversamente proporcional a la frecuencia.'],
['¿Qué hace la CPU al atender una interrupción?',['Espera a que acabe el programa y después la atiende','Guarda dónde estaba y salta a una rutina del sistema','Borra los registros y reinicia el programa'],1,'Al terminar recupera la posición y continúa.'],
['¿Qué significa un CPI de 0,5?',['Que termina dos instrucciones por ciclo de media','Que tarda medio segundo por instrucción','Que falla la mitad de las veces'],0,'IPC = 1 / 0,5 = 2. Es posible con varias unidades en paralelo.']],
fuentes:[['Ciclo de instrucción · Wikipedia','https://es.wikipedia.org/wiki/Ciclo_de_instrucci%C3%B3n'],['Cycles per instruction · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Cycles_per_instruction'],['Interrupción · Wikipedia','https://es.wikipedia.org/wiki/Interrupci%C3%B3n']]
})

ampliar('06.06',{
minutos:60,
clave:'El ensamblador es la forma legible de las órdenes de un procesador concreto. Cada línea es casi siempre una instrucción. Leerlo te enseña en qué se convierten un bucle, una lista o una llamada, y por qué algunas operaciones cuestan más de lo que parece.',
objetivos:['Leer un programa corto en ensamblador RISC-V.','Traducir condiciones y bucles a saltos.','Calcular la dirección de un elemento de una lista.','Explicar cómo se llama a una función y cómo se vuelve.'],
requiere:['06.04','06.05'],
abre:['06.07','11.02','14.09'],
desarrollo:[
{t:'Entre los bits y las palabras',p:[
'El procesador recibe números. Nadie quiere escribir `0x002081B3` para sumar dos registros. En **ensamblador** se escribe `add x3, x1, x2`, y un programa, también llamado ensamblador, lo convierte en ese número.',
'La correspondencia es casi de uno a uno. No hay tipos, ni bucles, ni comprobaciones. Cada familia de procesadores tiene su **repertorio de instrucciones**, o ISA: un programa para ARM no funciona en x86. En esta ficha usamos RISC-V porque es abierto y tiene pocas reglas.']},
{t:'Tres familias de órdenes',p:[
{tabla:{cab:['Instrucción','Efecto','Familia'],filas:[['`add x3, x1, x2`','x3 = x1 + x2','Cálculo'],['`addi x3, x1, 5`','x3 = x1 + 5','Cálculo con un número fijo'],['`slli x3, x1, 2`','x3 = x1 · 4','Desplazamiento'],['`lw x3, 8(x1)`','x3 = memoria[x1 + 8]','Carga de 4 bytes'],['`sw x3, 8(x1)`','memoria[x1 + 8] = x3','Almacenamiento'],['`beq x1, x2, fin`','Si x1 = x2, salta a fin','Salto'],['`bne`, `blt`, `bge`','Distinto, menor, mayor o igual','Saltos']]}},
'El destino va primero, salvo en `sw`, donde lo primero es el dato que se guarda. Los paréntesis significan «la dirección que contiene». El número delante es un desplazamiento en bytes.',
'Las palabras seguidas de dos puntos, como `bucle:`, son **etiquetas**. No generan ninguna instrucción: dan nombre a una dirección para poder saltar a ella.']},
{t:'Un `if` se escribe al revés',p:[
'En un lenguaje de alto nivel dices cuándo entrar. En ensamblador dices cuándo **saltarte** el bloque. Para `if a < b: a = b` se salta si a es mayor o igual que b.',
{codigo:'    bge  x1, x2, sigue    # si a >= b, no hagas nada\n    add  x1, x2, x0       # a = b\nsigue:'},
'`x0` vale siempre 0, y sumarlo es una forma de copiar. El ensamblador acepta también `mv x1, x2`, que traduce por una instrucción equivalente. Esas abreviaturas se llaman **pseudoinstrucciones**.']},
{t:'Recorrer una lista',p:[
'Un array de enteros de 32 bits ocupa 4 bytes por elemento. El elemento i está en base + 4·i. Avanzar al siguiente es sumar 4 a la dirección, no 1. Es el despiste más común al empezar.',
'La base de un array es la dirección del elemento 0. Por eso los índices empiezan en cero: el primero está a distancia 0 del principio. Ahí tienes también la explicación de los punteros de C, que verás en [[11.02]].']},
{t:'Llamar a una función',p:[
'`jal ra, f` salta a f y guarda en el registro `ra` la dirección de la instrucción siguiente. Para volver, `ret` salta a donde diga `ra`. Los argumentos van en `a0` a `a7` y el resultado vuelve en `a0`.',
'Si f llama a su vez a otra función, `ra` se sobrescribe. Antes hay que guardarlo en la pila. Olvidarlo produce un bucle sin salida: la función vuelve a sí misma.',
'Estos nombres, `ra`, `a0` o `t0`, son alias de los registros `x1` a `x31` que indican su papel en el acuerdo entre funciones.']}
],
formal:[
{n:'Dirección de un elemento',f:'dir(A[i]) = base + i · tamaño',d:'Tamaño en bytes: 4 para un entero de 32 bits, 8 para uno de 64.'},
{n:'Formato de una suma',f:'func7 (7) · rs2 (5) · rs1 (5) · func3 (3) · rd (5) · opcode (7)',d:'32 bits en total, de izquierda a derecha.'},
{n:'Número inmediato',f:'−2.048 ≤ inmediato ≤ 2.047',d:'`addi`, `lw` y `sw` le reservan 12 bits con signo. Los mayores necesitan dos instrucciones.'},
{n:'Llamada',f:'jal: ra = PC + 4, PC = destino    ret: PC = ra',d:'Las instrucciones base de RISC-V miden 4 bytes.'},
{n:'Bucle equivalente',f:'mientras C: B  ⟺  inicio: si ¬C salta a fin; B; salta a inicio; fin:',d:'Los compiladores suelen ponerlo de otra forma para ahorrar un salto por vuelta.'}],
ejemplo:{t:'Sumar una lista de tres enteros',p:[
'La lista [5, 8, 2] empieza en la dirección 100. x1 guarda la dirección actual, x2 los elementos que quedan y x3 el total.',
{codigo:'    addi x1, x0, 100\n    addi x2, x0, 3\n    addi x3, x0, 0\nbucle:\n    lw   x4, 0(x1)\n    add  x3, x3, x4\n    addi x1, x1, 4\n    addi x2, x2, -1\n    bne  x2, x0, bucle'},
'Cada fila muestra el estado al terminar una vuelta.'],
traza:{cab:['Vuelta','Lee de','x4','x3','x1','x2','¿Salta?'],filas:[['Inicio','','','0','100','3',''],['1','100','5','5','104','2','Sí'],['2','104','8','13','108','1','Sí'],['3','108','2','15','112','0','No']]},
fin:['Se ejecutan 3 + 5 × 3 = 18 instrucciones. Al final, x1 señala justo después de la lista, a una dirección que no hay que leer.','Con una lista vacía este programa falla: entra en el bucle, lee la posición 100 y x2 pasa a −1. Hace falta una comprobación antes de empezar.']},
codigo:[{t:'Un intérprete de RISC-V en miniatura',p:['Entiende seis instrucciones y las etiquetas. Ejecuta el programa del ejemplo con la comprobación que faltaba.'],
src:String.raw`def ensamblar(texto):
    ordenes, etiquetas = [], {}
    for linea in texto.split("\n"):
        linea = linea.split("#")[0].strip()
        if linea.endswith(":"):
            etiquetas[linea[:-1]] = len(ordenes)
        elif linea:
            op, resto = linea.split(" ", 1)
            ordenes.append((op, [p.strip() for p in resto.split(",")]))
    return ordenes, etiquetas

def ejecutar(texto, memoria):
    ordenes, etiquetas = ensamblar(texto)
    x = [0] * 32
    r = lambda nombre: int(nombre[1:])
    pc = pasos = 0
    while pc < len(ordenes):
        op, p = ordenes[pc]
        pc += 1
        pasos += 1
        if op == "add":
            x[r(p[0])] = x[r(p[1])] + x[r(p[2])]
        elif op == "addi":
            x[r(p[0])] = x[r(p[1])] + int(p[2])
        elif op in ("lw", "sw"):
            desp, base = p[1][:-1].split("(")
            d = x[r(base)] + int(desp)
            if op == "lw":
                x[r(p[0])] = memoria[d]
            else:
                memoria[d] = x[r(p[0])]
        elif op == "beq" and x[r(p[0])] == x[r(p[1])]:
            pc = etiquetas[p[2]]
        elif op == "bne" and x[r(p[0])] != x[r(p[1])]:
            pc = etiquetas[p[2]]
        x[0] = 0
    return x, pasos

def suma_lista(datos):
    memoria = {100 + 4 * i: v for i, v in enumerate(datos)}
    x, pasos = ejecutar(f"""
        addi x1, x0, 100
        addi x2, x0, {len(datos)}
        beq  x2, x0, fin
    bucle:
        lw   x4, 0(x1)
        add  x3, x3, x4
        addi x1, x1, 4
        addi x2, x2, -1
        bne  x2, x0, bucle
    fin:
    """, memoria)
    return x[3], pasos

for datos in [[5, 8, 2], [], [-4, 4, 10, 1]]:
    print(datos, "->", suma_lista(datos))`,
observa:['Cambia `addi x1, x1, 4` por `addi x1, x1, 1`. El programa intenta leer la dirección 101, que no existe en el diccionario. En un equipo real leería bytes de dos enteros mezclados o fallaría por mala alineación.']}],
ejercicios:[
{p:'Un array de enteros de 4 bytes empieza en la dirección 2.000. ¿En qué dirección está el elemento de índice 7?',r:2028,pista:'Multiplica el índice por el tamaño.',sol:'2.000 + 7 × 4 = 2.028.',py:'print(2000+7*4)'},
{p:'x1 vale 10 y x2 vale 3. Se ejecuta `add x1, x1, x2` y después `slli x2, x1, 2`. ¿Cuánto vale x2?',r:52,pista:'La segunda usa el valor nuevo de x1.',sol:'x1 pasa a 13. Desplazar dos puestos multiplica por 4: 52.',py:'print((10+3)<<2)'},
{p:'El programa que suma la lista tiene 3 instrucciones de preparación y 5 dentro del bucle. ¿Cuántas ejecuta con 100 elementos?',r:503,u:'instrucciones',pista:'Una vuelta por elemento.',sol:'3 + 5 × 100 = 503.',py:'print(3+5*100)'},
{p:'¿Cuál es el mayor número que cabe en un inmediato de 12 bits con signo?',r:2047,pista:'Es 2^{11} − 1.',sol:'2^{11} = 2.048. Al restar la combinación del cero queda 2.047.',py:'print(2**11-1)'}],
reto:{t:'Codificar una suma',p:['Completa `codificar_add(rd, rs1, rs2)`. Devuelve el número de 32 bits de `add`. Los campos, desde el bit 0, son: opcode `0b0110011` en el bit 0, rd en el bit 7, func3 = 0 en el 12, rs1 en el 15, rs2 en el 20 y func7 = 0 en el 25.'],
plantilla:String.raw`def codificar_add(rd, rs1, rs2):
    # Coloca cada campo con desplazamientos y únelos con |
    return 0b0110011`,
solucion:String.raw`def codificar_add(rd, rs1, rs2):
    return (rs2 << 20) | (rs1 << 15) | (rd << 7) | 0b0110011`,
casos:[['codificar_add(3, 1, 2)','0x002081B3'],['codificar_add(0, 0, 0)','0x33'],['codificar_add(31, 31, 31)','0x01FF8FB3'],['codificar_add(5, 6, 7)','0x007302B3']],
comentario:'Es el mismo `0x002081B3` del principio de la ficha. Para decodificar se hace lo contrario: desplazar a la derecha y aplicar una máscara de 5 bits.'},
practica:['La página Compiler Explorer, en godbolt.org, muestra el ensamblador que genera un compilador para tu código en C, C++ o Rust. Escribe un bucle y compara el resultado sin optimizar y optimizado.','Hoy se escribe poco ensamblador a mano. Aparece en el arranque de los sistemas operativos, en funciones muy concretas de vídeo o criptografía y en microcontroladores. Leerlo es más habitual, sobre todo al depurar fallos difíciles o al analizar programas sin su código fuente.','Que una versión tenga menos instrucciones no asegura que sea más rápida. Una división puede tardar decenas de ciclos y una carga que falla en la caché, cientos. Mide antes de sustituir código claro.'],
errores:[
['Avanzar un byte por elemento','Las direcciones cuentan bytes. Con enteros de 4 bytes hay que sumar 4.'],
['Escribir la condición sin invertirla','El salto indica cuándo se evita el bloque. Para entrar si a < b se salta con `bge`.'],
['Confundir `lw` y `sw`','`lw` lleva de memoria a registro y `sw` al revés. En las dos, el registro aparece primero.'],
['Perder la dirección de retorno','Una función que llama a otra tiene que guardar `ra` antes.']],
test:[
['¿Qué hace `lw x5, 8(x2)`?',['Guarda x5 en la dirección que resulta de x2 + 8','Carga en x5 el contenido de la dirección x2 + 8','Suma 8 a x2 y deja el resultado en x5'],1,'El valor de x2 se usa como dirección base.'],
['¿Qué genera una etiqueta en el programa final?',['Una instrucción de salto a la línea siguiente del código','Ninguna instrucción, solo da nombre a una dirección','Un registro nuevo que guarda la dirección'],1,'El ensamblador la sustituye por la distancia o la dirección correspondiente.'],
['Para traducir `if x1 == x2:` ¿qué salto evita el bloque?',['beq','bne','jal'],1,'Se salta el bloque cuando son distintos.'],
['¿Por qué un programa para ARM no funciona en x86?',['Porque cada ISA codifica sus propias instrucciones','Porque los registros de ARM son más pequeños que los de x86','Porque x86 no admite saltos condicionales'],0,'Los mismos bytes significan cosas distintas o no significan nada.'],
['¿Dónde guarda `jal ra, f` la dirección de vuelta?',['En el registro ra','En la cima de la pila','En el registro x0'],0,'La instrucción de retorno la usa después.']],
fuentes:[['RISC-V Instruction Set Manual (inglés, código abierto)','https://github.com/riscv/riscv-isa-manual'],['RISC-V Assembly Programmer Manual (inglés)','https://github.com/riscv-non-isa/riscv-asm-manual'],['Lenguaje ensamblador · Wikipedia','https://es.wikipedia.org/wiki/Lenguaje_ensamblador']]
})

ampliar('06.07',{
minutos:55,
clave:'La segmentación reparte cada instrucción en etapas y solapa varias, como en una cadena de montaje. En el caso ideal termina una por ciclo. Las dependencias y los saltos obligan a esperar, y buena parte del diseño consiste en evitarlo.',
objetivos:['Dibujar el solapamiento de varias instrucciones en cinco etapas.','Calcular la aceleración ideal y la real.','Localizar dependencias de datos y decidir si basta un adelantamiento.','Medir cuánto cuestan los saltos mal predichos.'],
requiere:['05.09','06.05'],
abre:['06.08','06.10','14.09'],
desarrollo:[
{t:'La lavandería',p:[
'Tienes cuatro coladas. Lavar, secar y doblar lleva media hora cada paso. Si esperas a doblar la primera para poner la segunda, tardas seis horas. Si metes la segunda en la lavadora en cuanto la primera pasa a la secadora, tardas tres.',
'Cada colada sigue tardando hora y media. Lo que mejora es cuántas terminan por hora, porque los tres aparatos trabajan a la vez. Los procesadores hacen lo mismo con las instrucciones: es la **segmentación** o pipeline.']},
{t:'Cinco etapas clásicas',p:[
{lista:['**IF**: buscar la instrucción.','**ID**: decodificar y leer registros.','**EX**: calcular en la ALU.','**MEM**: leer o escribir un dato en memoria.','**WB**: escribir el resultado en un registro.']},
'Entre cada dos etapas hay un registro que conserva los datos de esa instrucción, tal como viste en [[05.09]]. En cada ciclo todas avanzan un puesto.',
'La primera instrucción termina en el ciclo 5. A partir de ahí termina una por ciclo. Cien instrucciones necesitan 104 ciclos, no 500.',
'Los procesadores actuales tienen bastantes más etapas y varias cadenas en paralelo. La de cinco sirve para entender los problemas, que son los mismos.']},
{t:'Dependencias de datos',p:[
'Mira `add x1, x2, x3` seguida de `sub x4, x1, x5`. La segunda necesita x1 al empezar EX, y la primera no lo escribe hasta WB. Si no se hace nada, la resta usa un valor antiguo.',
'Una solución es parar la cadena, metiendo huecos llamados **burbujas**. La otra es fijarse en que el resultado ya existe al salir de la ALU, aunque no esté en el registro. Un cable lo lleva directamente a la entrada de la instrucción siguiente. Se llama **adelantamiento** o forwarding.',
'Hay un caso que el adelantamiento no resuelve del todo. Una carga obtiene su dato al final de MEM, un ciclo más tarde. Si la instrucción siguiente lo necesita, hay que esperar un ciclo. Es el conflicto de **carga y uso**.']},
{t:'Saltos: buscar sin saber dónde',p:[
'Cuando llega un salto condicional, la cadena tiene que buscar la instrucción siguiente antes de saber si se salta. Esperar cada vez saldría caro, porque los saltos son frecuentes.',
'La salida es **predecir**. El procesador recuerda qué hizo ese salto las últimas veces y apuesta por lo mismo. Si acierta, no pierde nada. Si falla, tira las instrucciones que había empezado y vuelve al punto correcto.',
'Un predictor clásico usa dos bits por salto, con cuatro estados que van de «seguro que no» a «seguro que sí». Hacen falta dos fallos seguidos para cambiar de opinión. En un bucle, eso evita equivocarse dos veces por la vuelta final.']},
{t:'Conflictos por el mismo recurso',p:[
'Si solo hubiera una memoria con un acceso por ciclo, una carga en MEM chocaría con la búsqueda de otra instrucción en IF. Es un **conflicto estructural**. Se evita separando la caché de instrucciones de la de datos.']}
],
formal:[
{n:'Ciclos ideales',f:'k + (n − 1)',d:'Para n instrucciones en k etapas, sin esperas.'},
{n:'Aceleración ideal',f:'S = n·k / (k + n − 1) → k',d:'Con etapas iguales y muchas instrucciones se acerca al número de etapas.'},
{n:'CPI real',f:'CPI = 1 + esperas por instrucción',d:'Suma las causadas por datos, por saltos y por la memoria.'},
{n:'Coste de los saltos',f:'proporción de saltos · tasa de fallo · penalización',d:'Ciclos perdidos de media por cada instrucción.'},
{n:'Dependencia verdadera',f:'j lee un registro que i escribe, con i anterior a j',d:'También se llama RAW, lectura después de escritura.'}],
ejemplo:{t:'Una carga seguida de su uso',p:[
'Tres instrucciones con adelantamiento: `lw x1, 0(x2)`, `add x3, x1, x4` y `sub x5, x3, x6`. La suma necesita el dato que se está cargando.',
'Cada fila es una instrucción y cada columna un ciclo. Descubre la segunda y busca la burbuja.'],
traza:{cab:['Instrucción','1','2','3','4','5','6','7','8'],filas:[['lw x1','IF','ID','EX','MEM','WB','','',''],['add x3','','IF','ID','espera','EX','MEM','WB',''],['sub x5','','','IF','espera','ID','EX','MEM','WB']]},
fin:['El dato sale de MEM al acabar el ciclo 4 y la suma lo recibe en el 5. Se pierde un ciclo. La resta también depende de la suma, pero ahí el adelantamiento basta y no hay otra burbuja.','Sin esperas habrían sido 5 + 2 = 7 ciclos. Son 8. Si entre la carga y la suma hubiera otra instrucción que no dependa de x1, se aprovecharía el hueco. Los compiladores reordenan el código con esa intención.']},
codigo:[{t:'Cuenta las burbujas',p:['Cada instrucción indica su tipo, el registro que escribe y los que lee. El modelo tiene cinco etapas y supone que el banco de registros permite escribir y leer en el mismo ciclo.'],
src:String.raw`def ciclos(programa, adelanta):
    esperas = 0
    disponible = {}
    ex = 2
    for tipo, destino, fuentes in programa:
        ex += 1
        necesita = max([disponible.get(f, 0) for f in fuentes] + [0])
        if necesita > ex:
            esperas += necesita - ex
            ex = necesita
        if adelanta:
            disponible[destino] = ex + (2 if tipo == "carga" else 1)
        else:
            disponible[destino] = ex + 3
    return len(programa) + 4 + esperas, esperas

malo = [("carga", "x1", ["x9"]), ("alu", "x2", ["x1", "x8"]),
        ("carga", "x3", ["x9"]), ("alu", "x4", ["x3", "x8"])]
bueno = [malo[0], malo[2], malo[1], malo[3]]

for nombre, prog in [("orden original", malo), ("reordenado", bueno)]:
    for adelanta in [False, True]:
        total, esperas = ciclos(prog, adelanta)
        print(f"{nombre:<15} adelantamiento={adelanta!s:<5} ciclos={total:>2} esperas={esperas}")`,
observa:['Con adelantamiento y el orden cambiado no queda ninguna espera. El programa hace lo mismo con las mismas instrucciones.']},
{t:'Un predictor de dos bits',p:['Un bucle da diez vueltas y se repite varias veces. El salto del final se toma en nueve de ellas y no en la última.'],
src:String.raw`def fallos(historia, bits):
    maximo = 2 ** bits - 1
    estado, mal = 0, 0
    for tomado in historia:
        apuesta = estado > maximo // 2
        if apuesta != tomado:
            mal += 1
        estado = min(maximo, estado + 1) if tomado else max(0, estado - 1)
    return mal

bucle = ([True] * 9 + [False]) * 20
alterno = [True, False] * 100
for nombre, h in [("bucle", bucle), ("alterno", alterno)]:
    for bits in [1, 2]:
        m = fallos(h, bits)
        print(f"{nombre:<8} {bits} bit(s): {m} fallos de {len(h)}, {100 * m / len(h):.1f} %")`,
observa:['Con un bit, cada repetición del bucle causa dos fallos: al salir y al volver a entrar. Con dos bits solo uno. El patrón alterno engaña a ambos, y por eso los predictores reales miran también la historia reciente.']}],
ejercicios:[
{p:'¿Cuántos ciclos tardan 20 instrucciones en una cadena de 5 etapas sin esperas?',r:24,u:'ciclos',pista:'La primera tarda 5 y las demás salen de una en una.',sol:'5 + 19 = 24.',py:'print(5+19)'},
{p:'Un 20 % de las instrucciones son saltos, se falla el 10 % de las predicciones y cada fallo cuesta 15 ciclos. Si el CPI sin fallos es 1, ¿cuál es el CPI real?',r:1.3,tol:.001,pista:'Multiplica las tres cantidades y suma 1.',sol:'0,2 × 0,1 × 15 = 0,3 ciclos por instrucción. El CPI es 1,3.',py:'print(1+.2*.1*15)'},
{p:'Diez instrucciones pasan por 5 etapas sin esperas. ¿Cuántas veces más rápido es que hacerlas de una en una, con 5 ciclos cada una? Redondea a dos decimales.',r:3.57,u:'veces',tol:.006,pista:'Compara 50 ciclos con los de la cadena.',sol:'La cadena tarda 5 + 9 = 14 ciclos. 50 / 14 = 3,57. Con pocas instrucciones no se llega a 5.',py:'print(50/14)'}],
reto:{t:'Encontrar conflictos de carga y uso',p:['Completa `cargas_y_uso(programa)`. Cada instrucción es una tupla con el tipo, el registro que escribe y la lista de los que lee. Devuelve cuántas veces una instrucción lee un registro que acaba de cargar la inmediatamente anterior, de tipo `"carga"`.'],
plantilla:String.raw`def cargas_y_uso(programa):
    # Compara cada instrucción con la anterior
    return -1`,
solucion:String.raw`def cargas_y_uso(programa):
    total = 0
    for anterior, actual in zip(programa, programa[1:]):
        if anterior[0] == "carga" and anterior[1] in actual[2]:
            total += 1
    return total`,
casos:[['cargas_y_uso([("carga", "x1", ["x2"]), ("alu", "x3", ["x1", "x4"])])','1'],['cargas_y_uso([("alu", "x1", ["x2"]), ("alu", "x3", ["x1"])])','0'],['cargas_y_uso([("carga", "x1", ["x2"]), ("alu", "x5", ["x6"]), ("alu", "x3", ["x1"])])','0'],['cargas_y_uso([("carga", "x1", ["x2"]), ("carga", "x3", ["x1"]), ("alu", "x4", ["x3", "x3"])])','2'],['cargas_y_uso([])','0']],
comentario:'La segunda carga del cuarto caso usa como dirección el dato de la primera. Es lo que ocurre al recorrer una lista enlazada, y no hay reordenación que lo evite.'},
practica:['Una condición que depende de datos al azar dentro de un bucle muy repetido provoca muchos fallos de predicción. A veces, procesar los datos ordenados acelera el programa sin cambiar el algoritmo, porque la condición pasa a ser predecible.','Los procesadores potentes van más allá: ejecutan instrucciones fuera de orden y confirman los resultados en el orden original. En 2018 se publicaron Spectre y Meltdown, ataques que aprovechaban huellas dejadas en la caché por instrucciones adelantadas que después se descartaban.','La idea vale fuera del procesador. Una cadena de integración continua o un sistema de procesamiento de vídeo también tienen etapas solapadas, y también en ellos la etapa más lenta marca el ritmo.'],
errores:[
['Decir que cada instrucción tarda menos','La latencia de una instrucción no baja. Aumenta el número de las que terminan por unidad de tiempo.'],
['Creer que cinco etapas dan siempre cinco veces más velocidad','Es el límite sin esperas y con etapas iguales. En la práctica hay dependencias y saltos.'],
['Pensar que el adelantamiento elimina todas las esperas','Tras una carga queda un ciclo, porque el dato todavía no ha salido de la memoria.'],
['Suponer que un salto mal predicho da un resultado incorrecto','Las instrucciones equivocadas se descartan antes de cambiar los registros visibles. Se pierde tiempo, no exactitud.']],
test:[
['¿Qué mejora principalmente la segmentación?',['La latencia de cada instrucción, que pasa a durar un solo ciclo','El número de instrucciones terminadas por unidad de tiempo','La cantidad de memoria que puede usar el programa'],1,'Varias instrucciones avanzan a la vez en etapas distintas.'],
['¿Qué hace el adelantamiento?',['Lleva un resultado a quien lo necesita antes de escribirlo en el registro','Ejecuta antes las instrucciones que no dependen de ninguna otra anterior','Predice el valor que tendrá una variable'],0,'El dato ya existe en la cadena y se envía por un camino directo.'],
['¿Por qué queda una espera entre una carga y su uso inmediato?',['Porque la ALU solo admite una operación cada dos ciclos','Porque el dato aparece al final de la etapa MEM','Porque la carga borra los registros'],1,'La siguiente instrucción lo necesitaría al comenzar EX en ese mismo ciclo.'],
['Se predice mal un salto. ¿Qué ocurre?',['Se descartan las instrucciones empezadas por error','Se guardan los resultados y se corrigen al final del programa','El programa termina con un fallo'],0,'El procesador vuelve al camino correcto y pierde unos ciclos.'],
['¿Qué ventaja tiene un predictor de dos bits en un bucle?',['Acierta siempre, incluida la última vuelta del bucle','No cambia de opinión por un único resultado distinto','Evita tener que ejecutar el salto'],1,'La salida del bucle causa un fallo, pero al volver a entrar sigue apostando bien.']],
fuentes:[['Instruction pipelining · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Instruction_pipelining'],['Classic RISC pipeline · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Classic_RISC_pipeline'],['Branch predictor · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Branch_predictor'],['Spectre (security vulnerability) · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Spectre_(security_vulnerability)']]
})

ampliar('06.08',{
minutos:60,
clave:'La memoria grande es lenta y la rápida es pequeña. La caché guarda cerca copias de lo que se ha usado hace poco y de lo que está al lado. Por eso el orden en que recorres los datos puede cambiar mucho el tiempo de un programa.',
objetivos:['Explicar la localidad temporal y la espacial.','Dividir una dirección en etiqueta, índice y desplazamiento.','Simular aciertos y fallos en una caché pequeña.','Calcular el tiempo medio de acceso.'],
requiere:['06.01','06.07'],
abre:['07.08','11.01','18.04'],
desarrollo:[
{t:'Mil libros y una mesa',p:[
'Estudias en una biblioteca. Ir a la estantería lleva cinco minutos, así que dejas en la mesa los libros que estás usando. La mesa es pequeña, pero casi siempre encuentras ahí lo que buscas. Una **caché** es esa mesa.',
'La memoria principal, la DRAM, guarda cada bit en un condensador diminuto que hay que recargar. Es barata y densa. La SRAM de las cachés usa varios transistores por bit: es rápida y ocupa más.',
{tabla:{cab:['Nivel','Tamaño habitual','Orden de magnitud del acceso'],filas:[['Registros','Cientos de bytes','Menos de 1 ns'],['Caché L1','Decenas de KiB por núcleo','1 ns'],['Caché L2','De cientos de KiB a varios MiB','Varios ns'],['Caché L3','Decenas de MiB','Decenas de ns'],['RAM','Gigabytes','Cerca de 100 ns'],['SSD','Cientos de GB o más','Decenas de microsegundos']],pie:'Valores orientativos. Cambian con cada modelo, pero los saltos entre niveles se mantienen.'}}]},
{t:'Por qué funciona: localidad',p:[
'Los programas no leen la memoria al azar. Un contador se usa en cada vuelta del bucle: es **localidad temporal**, lo usado hace poco volverá a usarse. Al recorrer una lista se leen direcciones vecinas: es **localidad espacial**.',
'Para aprovechar la segunda, la caché no trae bytes sueltos. Copia **líneas** completas, a menudo de 64 bytes. Si lees un entero de 4 bytes y falla, llegan también los demás de su línea. Los siguientes accesos aciertan.']},
{t:'Dónde se guarda cada línea',p:[
'Buscar una línea por toda la caché sería lento. En la caché de **correspondencia directa**, cada bloque de memoria tiene un único sitio posible: su número módulo la cantidad de líneas. Muchos bloques comparten sitio, así que se guarda además una **etiqueta** que dice cuál está ahora.',
'Eso divide la dirección en tres partes. Los bits bajos son el desplazamiento dentro de la línea. Los siguientes, el índice. El resto, la etiqueta.',
'Dos datos muy usados que caen en el mismo índice se expulsan sin parar aunque el resto de la caché esté vacío. Son **fallos de conflicto**. Se reducen con una caché **asociativa por conjuntos**: cada índice ofrece varios huecos, por ejemplo 8, y se expulsa el menos usado recientemente o una aproximación a él.']},
{t:'Tipos de fallo y escrituras',p:[
{lista:['**Obligatorio**: es la primera vez que se usa el bloque.','**De capacidad**: los datos en uso no caben todos.','**De conflicto**: caben, pero compiten por el mismo sitio.']},
'Al escribir hay que decidir cuándo se actualiza la memoria. Con **escritura directa** se hace siempre. Con **postescritura** solo se modifica la caché, se marca la línea como sucia y se copia a memoria al expulsarla. La segunda ahorra tráfico.',
'Con varios núcleos, cada uno tiene su copia. Un protocolo de **coherencia** avisa de los cambios. Si dos núcleos escriben variables distintas de la misma línea, esta va de un lado a otro sin necesidad. Es la **falsa compartición**.']}
],
formal:[
{n:'Tiempo medio de acceso',f:'t = t_{acierto} + tasa de fallos · penalización',d:'La penalización es lo que se añade al ir al nivel siguiente.'},
{n:'Reparto de la dirección',f:'bloque = ⌊dir / B⌋    índice = bloque mod S    etiqueta = ⌊bloque / S⌋',d:'B es el tamaño de línea en bytes y S el número de conjuntos.'},
{n:'Capacidad',f:'C = S · A · B',d:'A es la asociatividad, el número de huecos por conjunto. Con A = 1 es correspondencia directa.'},
{n:'Recorrido secuencial',f:'tasa de fallos ≈ tamaño del dato / B',d:'Con enteros de 4 bytes y líneas de 64, un fallo de cada 16 accesos, sin contar la lectura anticipada.'},
{n:'Bits de cada campo',f:'log_{2} B para el desplazamiento, log_{2} S para el índice',d:'El resto de la dirección es etiqueta.'}],
ejemplo:{t:'Una caché de cuatro líneas',p:[
'La caché es de correspondencia directa, con 4 líneas de 16 bytes. El programa lee estas direcciones: 0, 4, 16, 64, 0 y 20. Al principio está vacía.',
'Para cada una calcula el bloque, dividiendo entre 16, y después el índice, con el resto entre 4.'],
traza:{cab:['Dirección','Bloque','Índice','Etiqueta','Resultado'],filas:[['0','0','0','0','Fallo obligatorio'],['4','0','0','0','Acierto, misma línea'],['16','1','1','0','Fallo obligatorio'],['64','4','0','1','Fallo, expulsa el bloque 0'],['0','0','0','0','Fallo de conflicto'],['20','1','1','0','Acierto']]},
fin:['Dos aciertos de seis. El quinto acceso falla aunque las líneas 2 y 3 están vacías, porque los bloques 0 y 4 solo pueden ir al índice 0.','Con el mismo tamaño y dos huecos por conjunto, los bloques 0 y 4 convivirían y ese acceso sería un acierto.']},
codigo:[{t:'Por filas o por columnas',p:['Una matriz de 32 × 32 enteros de 4 bytes está guardada fila tras fila. Se suman todos sus elementos en dos órdenes. La caché tiene 16 líneas de 64 bytes.'],
src:String.raw`class Cache:
    def __init__(self, conjuntos, huecos, linea):
        self.c, self.h, self.b = conjuntos, huecos, linea
        self.datos = [[] for _ in range(conjuntos)]
        self.aciertos = self.fallos = 0
    def leer(self, direccion):
        bloque = direccion // self.b
        conjunto = self.datos[bloque % self.c]
        if bloque in conjunto:
            self.aciertos += 1
            conjunto.remove(bloque)
        else:
            self.fallos += 1
            if len(conjunto) == self.h:
                conjunto.pop(0)
        conjunto.append(bloque)   # el más reciente, al final

N = 32
def direccion(fila, col):
    return (fila * N + col) * 4

for nombre in ["por filas", "por columnas"]:
    cache = Cache(16, 1, 64)
    for i in range(N):
        for j in range(N):
            if nombre == "por filas":
                cache.leer(direccion(i, j))
            else:
                cache.leer(direccion(j, i))
    total = cache.aciertos + cache.fallos
    print(f"{nombre:<13} fallos {cache.fallos:>4} de {total}")

for huecos in [1, 2]:
    cache = Cache(4 // huecos, huecos, 16)
    for d in [0, 4, 16, 64, 0, 20]:
        cache.leer(d)
    print("ejemplo con", huecos, "hueco(s):", cache.aciertos, "aciertos")`,
observa:['Por columnas falla en todos los accesos: cuando vuelve a una fila, su línea ya ha sido expulsada. Aumenta los conjuntos a 64 y los dos recorridos se igualan, porque la matriz entera cabe.']}],
ejercicios:[
{p:'El acceso a la caché tarda 1 ns, el 5 % falla y cada fallo añade 80 ns. ¿Cuál es el tiempo medio en nanosegundos?',r:5,u:'ns',tol:.001,pista:'Suma el acierto y la parte de fallos.',sol:'1 + 0,05 × 80 = 5 ns. Un 5 % de fallos multiplica por cinco el tiempo ideal.',py:'print(1+.05*80)'},
{p:'Una caché directa tiene 8 líneas de 32 bytes. ¿Qué índice corresponde a la dirección 500?',r:7,pista:'Primero el bloque, después el resto entre 8.',sol:'500 // 32 = 15 y 15 mod 8 = 7.',py:'print(500//32%8)'},
{p:'Una caché de 32 KiB tiene líneas de 64 bytes y 8 huecos por conjunto. ¿Cuántos conjuntos tiene?',r:64,u:'conjuntos',pista:'Divide la capacidad entre lo que ocupa un conjunto.',sol:'Un conjunto ocupa 8 × 64 = 512 bytes. 32.768 / 512 = 64.',py:'print(32*1024//(8*64))'},
{p:'Recorres un array de 1.000 números de 8 bytes, alineado al comienzo de una línea de 64 bytes. ¿Cuántas líneas distintas se traen?',r:125,u:'líneas',pista:'¿Cuántos números caben en una línea?',sol:'Caben 8 por línea: 1.000 / 8 = 125.',py:'print(1000*8//64)'}],
reto:{t:'Contar aciertos',p:['Completa `aciertos(direcciones, lineas, tam)` para una caché de correspondencia directa que empieza vacía. Devuelve cuántos accesos encuentran su bloque.'],
plantilla:String.raw`def aciertos(direcciones, lineas, tam):
    guardado = [None] * lineas
    return -1`,
solucion:String.raw`def aciertos(direcciones, lineas, tam):
    guardado = [None] * lineas
    total = 0
    for d in direcciones:
        bloque = d // tam
        i = bloque % lineas
        if guardado[i] == bloque:
            total += 1
        else:
            guardado[i] = bloque
    return total`,
casos:[['aciertos([0, 4, 16, 64, 0, 20], 4, 16)','2'],['aciertos([], 4, 16)','0'],['aciertos([0, 64, 0, 64], 4, 16)','0'],['aciertos([5, 5, 5], 1, 8)','2'],['aciertos(list(range(64)), 4, 16)','60']],
comentario:'Guardar el número de bloque completo equivale a guardar la etiqueta, porque el índice ya se conoce por la posición. El circuito ahorra esos bits.'},
practica:['En bibliotecas como NumPy, los datos van seguidos en memoria y el orden de los ejes importa. Operar a lo largo del eje contiguo suele ser más rápido. En una lista de Python, los elementos son referencias a objetos que pueden estar repartidos, y se pierde parte de la localidad.','Una lista enlazada y un array tienen el mismo coste teórico al recorrerlos. En la práctica gana el array con diferencia, porque los nodos sueltos provocan más fallos y el procesador no puede adelantar su lectura.','La misma idea aparece en toda la informática: el navegador guarda imágenes, el DNS recuerda direcciones y los servidores web guardan respuestas. Cambian los tamaños y los tiempos. Lo estudiarás en [[18.04]].'],
errores:[
['Pensar que la caché carga solo el dato pedido','Trae la línea completa. Por eso los datos contiguos salen casi gratis.'],
['Creer que mientras quede sitio libre no se expulsa nada','En una caché directa cada bloque tiene un único destino. Puede haber conflicto con el resto vacío.'],
['Fijarse solo en la tasa de aciertos','Pasar del 95 % al 90 % parece poco y duplica los fallos. Calcula el tiempo medio.'],
['Optimizar el orden de acceso sin medir','Si los datos caben en la caché, el cambio no se nota. Comprueba primero que ahí está el problema.']],
test:[
['¿Qué es la localidad espacial?',['Se suele volver a usar lo reciente','Se suelen usar direcciones cercanas a la actual','Los datos están en el mismo edificio'],1,'Es la razón para traer líneas enteras.'],
['¿Para qué sirve la etiqueta de una línea?',['Para saber qué bloque de memoria contiene','Para saber cuántas veces se ha usado la línea','Para ordenar las líneas por dirección'],0,'Varios bloques comparten el mismo índice y hay que distinguirlos.'],
['Dos bloques caen en el mismo índice y se expulsan entre sí con la caché medio vacía. ¿Qué fallo es?',['Obligatorio','De capacidad','De conflicto'],2,'Más huecos por conjunto lo evitarían.'],
['¿Cuándo escribe en memoria una caché de postescritura?',['En cada escritura, sin esperar','Al expulsar una línea modificada','Al cargar una línea por primera vez'],1,'Hasta entonces la línea queda marcada como sucia.'],
['¿Por qué conviene recorrer por filas una matriz guardada por filas?',['Porque aprovecha las líneas ya cargadas','Porque así se leen menos elementos en total','Porque evita calcular direcciones'],0,'Los elementos consecutivos están en la misma línea.']],
fuentes:[['Caché de CPU · Wikipedia (inglés)','https://en.wikipedia.org/wiki/CPU_cache'],['Locality of reference · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Locality_of_reference'],['Memoria de acceso aleatorio · Wikipedia','https://es.wikipedia.org/wiki/Memoria_de_acceso_aleatorio']]
})

ampliar('06.09',{
minutos:50,
clave:'Los periféricos se conectan por caminos con una velocidad y unas reglas. El procesador habla con ellos leyendo y escribiendo direcciones especiales. Para no perder el tiempo, los dispositivos avisan con interrupciones y copian los datos grandes por su cuenta.',
objetivos:['Distinguir latencia y ancho de banda al mover datos.','Comparar sondeo, interrupciones y DMA.','Explicar la entrada y salida mapeada en memoria.','Calcular tiempos de transferencia sin confundir bits y bytes.'],
requiere:['06.01','06.05'],
abre:['07.01','07.09','23.05'],
desarrollo:[
{t:'Hablar con algo mucho más lento',p:[
'Entre una pulsación de teclado y la siguiente, un procesador puede ejecutar cientos de millones de instrucciones. Un SSD responde en decenas de microsegundos, que para la CPU también son una eternidad. La cuestión es qué hacer mientras tanto.',
'Primero hace falta un camino. Un **bus** clásico es un grupo de cables que comparten varios dispositivos: solo uno habla cada vez, y un árbitro decide quién. Hoy la mayoría de las conexiones rápidas, como PCI Express, son **enlaces punto a punto**: cada dispositivo tiene el suyo y un conmutador los une.']},
{t:'Latencia y ancho de banda',p:[
'La **latencia** es lo que tarda en llegar el primer dato. El **ancho de banda** es cuántos llegan por segundo a partir de ahí. Un camión lleno de discos duros tiene un ancho de banda enorme y una latencia de horas.',
'Para muchas lecturas pequeñas manda la latencia. Para un vídeo largo manda el ancho de banda. Leer 1.000 bloques de uno en uno, esperando cada respuesta, paga 1.000 veces la latencia. Pedirlos juntos la paga una vez.',
'Cuidado con las unidades. Los enlaces se anuncian en **bits** por segundo y los archivos se miden en **bytes**. A 1 Gb/s, el máximo teórico es 125 MB/s. Además, parte se gasta en cabeceras y control.']},
{t:'Un periférico parece memoria',p:[
'¿Cómo le dice la CPU a una tarjeta que empiece? El sistema más extendido es la **entrada y salida mapeada en memoria**. Ciertas direcciones no llevan a la RAM, sino a registros del dispositivo. Escribir un 1 en una puede encender un LED o iniciar una copia.',
'Esas direcciones no se comportan como memoria corriente. Leer dos veces puede dar valores distintos, porque el estado del aparato ha cambiado. Por eso no se guardan en la caché, y en C se marcan como `volatile` para que el compilador no elimine lecturas.',
'El programa que conoce esos registros es el **controlador** o driver. Ofrece al sistema operativo operaciones generales y oculta los detalles de cada modelo.']},
{t:'Tres formas de esperar',p:[
{lista:['**Sondeo**: la CPU pregunta una y otra vez si ya está. Es sencillo y responde rápido, pero la mantiene ocupada.','**Interrupción**: el dispositivo avisa cuando termina. Entre tanto, la CPU hace otra cosa. Cada aviso cuesta algo, porque hay que guardar y recuperar el contexto.','**DMA**, acceso directo a memoria: la CPU indica origen, destino y tamaño. Un controlador copia los datos sin su intervención y avisa al final con una interrupción.']},
'El sondeo no siempre es mala elección. Si el dispositivo responde en menos tiempo del que cuesta una interrupción, preguntar sale mejor. Las tarjetas de red rápidas combinan ambos: avisan con el primer paquete y después se sondean mientras haya tráfico.']},
{t:'De la tecla a la pantalla',p:[
'El teclado USB no interrumpe a la CPU por sí mismo. El controlador USB le pregunta de forma periódica, recibe la tecla y la deja en memoria con DMA. Entonces interrumpe. El driver traduce el código, el sistema lo entrega a la ventana activa y la aplicación dibuja la letra.']}
],
formal:[
{n:'Tiempo de transferencia',f:'t = latencia + tamaño / ancho de banda',d:'Con las mismas unidades: bytes con bytes por segundo, o bits con bits por segundo.'},
{n:'Bits y bytes',f:'1 byte = 8 bits',d:'100 Mb/s son 12,5 MB/s como máximo.'},
{n:'Ancho de banda de un bus paralelo',f:'líneas de datos · transferencias por segundo',d:'64 líneas a 100 millones de transferencias por segundo dan 6.400 Mb/s, es decir, 800 MB/s.'},
{n:'Uso de CPU por interrupciones',f:'u = avisos por segundo · tiempo por aviso',d:'20.000 avisos de 5 µs ocupan el 10 % de un núcleo.'},
{n:'Coste de n peticiones en serie',f:'n · (latencia + tamaño / ancho de banda)',d:'Agruparlas evita repetir la latencia.'}],
ejemplo:{t:'Leer 4 MB de un disco de cuatro maneras',p:[
'El dispositivo tiene 100 µs de latencia y 400 MB/s. Se leen 1.000 bloques de 4.000 bytes. Cada interrupción cuesta 5 µs de CPU.',
'Un bloque tarda 100 + 10 = 110 µs. Calcula primero el tiempo total y después cuánto está ocupada la CPU.'],
traza:{cab:['Método','Tiempo total','CPU ocupada'],filas:[
['Sondeo, bloque a bloque','110 ms','110 ms'],
['Interrupción por bloque, sin contar la copia','110 ms','5 ms'],
['Una petición, DMA y un aviso','10,1 ms','0,005 ms'],
['Cuatro peticiones de 1 MB con DMA','10,4 ms','0,02 ms']]},
fin:['Agrupar reduce el tiempo casi a la décima parte porque la latencia se paga una vez. El DMA, por su lado, libera a la CPU.','La última fila es un buen compromiso. Tarda casi lo mismo y permite empezar a trabajar con el primer mega antes de que llegue el resto. En las filas agrupadas se ha supuesto que cada aviso cuesta esos mismos 5 µs, y que cada petición empieza al acabar la anterior.']},
codigo:[{t:'¿Preguntar o esperar el aviso?',p:['El programa compara el tiempo de CPU que cuesta cada método según lo que tarde el dispositivo. La interrupción tiene un coste fijo de 5 µs.'],
src:String.raw`COSTE_AVISO = 5.0

def mejor(espera):
    return "sondeo" if espera < COSTE_AVISO else "interrupción"

print("dispositivo        espera     sondeo   aviso  conviene")
for nombre, espera in [("SSD muy rápido", 3), ("SSD habitual", 80),
                       ("disco mecánico", 8000), ("tecla", 150000)]:
    print(f"{nombre:<15} {espera:>7} µs {espera:>7} µs {COSTE_AVISO:>4.0f} µs  {mejor(espera)}")

def tiempo_ms(total_mb, peticiones, latencia_us, mb_s):
    return peticiones * latencia_us / 1000 + total_mb / mb_s * 1000

print()
for peticiones in [1, 10, 100, 1000]:
    t = tiempo_ms(4, peticiones, 100, 400)
    print(f"{peticiones:>5} peticiones: {t:>6.1f} ms, {4 / t * 1000:>5.0f} MB/s reales")`,
observa:['Con 1.000 peticiones, un disco de 400 MB/s rinde como uno de 36. El fabricante no miente: anuncia el ancho de banda y tú estás pagando latencia.']}],
ejercicios:[
{p:'¿Cuántos segundos tarda como mínimo en descargarse un archivo de 3 GB por una conexión de 600 Mb/s? Usa 1 GB = 1.000 MB.',r:40,u:'s',tol:.01,pista:'Pasa los gigabytes a megabits.',sol:'3 GB = 24.000 Mb. 24.000 / 600 = 40 s.',py:'print(3*8000/600)'},
{p:'Una tarjeta genera 50.000 interrupciones por segundo y cada una ocupa 4 µs de CPU. ¿Qué porcentaje de un núcleo consume?',r:20,u:'%',tol:.01,pista:'Multiplica y compara con un segundo.',sol:'50.000 × 4 µs = 200.000 µs = 0,2 s por segundo: el 20 %.',py:'print(50000*4e-6*100)'},
{p:'Un dispositivo tiene 2 ms de latencia y 100 MB/s. ¿Cuántos milisegundos tarda en leer 1 MB en una sola petición?',r:12,u:'ms',tol:.01,pista:'1 MB a 100 MB/s son 10 ms.',sol:'2 + 10 = 12 ms.',py:'print(2+1/100*1000)'}],
reto:{t:'El tamaño de petición',p:['Completa `tiempo(total, bloque, latencia, velocidad)`. Lee `total` bytes en peticiones de `bloque` bytes, una detrás de otra. La última puede ser más pequeña. `latencia` está en microsegundos y `velocidad` en bytes por microsegundo. Devuelve el tiempo total en microsegundos.'],
plantilla:String.raw`def tiempo(total, bloque, latencia, velocidad):
    # ¿Cuántas peticiones hacen falta?
    return -1`,
solucion:String.raw`def tiempo(total, bloque, latencia, velocidad):
    peticiones = (total + bloque - 1) // bloque
    return peticiones * latencia + total / velocidad`,
casos:[['tiempo(4000, 4000, 100, 400)','110'],['tiempo(4000000, 4000, 100, 400)','110000'],['tiempo(4000000, 4000000, 100, 400)','10100'],['tiempo(5000, 4000, 100, 500)','210'],['tiempo(0, 4000, 100, 400)','0']],
comentario:'La expresión `(total + bloque − 1) // bloque` redondea la división hacia arriba con enteros. Los datos se transfieren una vez, sea cual sea el reparto. Lo que se multiplica es la latencia.'},
practica:['Al copiar una carpeta con miles de archivos pequeños, la velocidad cae en picado. Cada archivo exige varias operaciones con su latencia. Un único archivo comprimido con el mismo contenido suele copiarse mucho antes.','Un puerto con forma USB-C no garantiza una velocidad. Pueden cambiar la versión del protocolo, el cable y las funciones admitidas. Consulta las especificaciones del equipo y del cable.','En un microcontrolador escribirás directamente en registros de periféricos, o usarás una biblioteca que lo hace por ti. Leer un botón en un bucle es sondeo. Configurar una interrupción por cambio de nivel permite dormir la CPU y ahorrar batería.'],
errores:[
['Dividir gigabytes entre gigabits','El resultado sale ocho veces menor. Pasa antes todo a la misma unidad.'],
['Creer que DMA elimina a la CPU','La CPU prepara la copia y atiende el final. Lo que se ahorra es mover cada dato.'],
['Pensar que las interrupciones son gratis','Muchos avisos pequeños pueden ocupar un núcleo entero. Se agrupan o se combinan con sondeo.'],
['Juzgar un disco solo por sus MB/s','Para abrir programas y manejar archivos pequeños importan más la latencia y las operaciones por segundo.']],
test:[
['¿Qué magnitud domina al leer muchos bloques pequeños de uno en uno?',['La latencia','El ancho de banda','La capacidad del disco'],0,'Se paga en cada petición, mientras que transferir cada bloque apenas tarda.'],
['¿Qué hace el DMA?',['Copia datos entre dispositivo y memoria sin que la CPU mueva cada uno','Avisa a la CPU de cada byte que llega para que lo guarde en la memoria','Guarda en la caché los datos más usados del disco'],0,'La CPU solo configura la operación y recibe el aviso final.'],
['¿Cuándo puede convenir el sondeo?',['Cuando el dispositivo tarda mucho y no se sabe cuánto','Cuando responde antes de lo que cuesta una interrupción','Cuando la CPU tiene otras tareas pendientes'],1,'Con esperas muy cortas, preguntar sale más barato que cambiar de contexto.'],
['¿Qué es la entrada y salida mapeada en memoria?',['Direcciones que corresponden a registros de un dispositivo','Una zona del disco que se usa cuando falta memoria RAM libre','Una copia en RAM de los archivos más usados'],0,'La CPU los maneja con las mismas instrucciones de carga y almacenamiento.'],
['¿Cuál es el máximo teórico en MB/s de un enlace de 2 Gb/s?',['2.000','250','16.000'],1,'2.000 Mb/s entre 8 bits por byte son 250 MB/s.']],
fuentes:[['Bus (informática) · Wikipedia','https://es.wikipedia.org/wiki/Bus_(inform%C3%A1tica)'],['Acceso directo a memoria · Wikipedia','https://es.wikipedia.org/wiki/Acceso_directo_a_memoria'],['Memory-mapped I/O and port-mapped I/O · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Memory-mapped_I/O_and_port-mapped_I/O'],['PCI Express · Wikipedia','https://es.wikipedia.org/wiki/PCI_Express']]
})

ampliar('06.10',{
minutos:55,
clave:'Una CPU tiene pocos núcleos muy capaces y una GPU, muchas unidades sencillas que hacen lo mismo con datos distintos. El paralelismo ayuda si el trabajo se puede repartir. La parte que no se reparte pone el límite.',
objetivos:['Distinguir paralelismo de datos, de tareas y de instrucciones.','Aplicar la ley de Amdahl y conocer su límite.','Decidir si un trabajo encaja en una GPU.','Incluir en el cálculo el tiempo de mover los datos.'],
requiere:['06.07','06.08'],
abre:['07.04','18.01','22.07'],
desarrollo:[
{t:'Dos maneras de acabar antes',p:[
'Hay que ensobrar 10.000 cartas. Puedes buscar a la persona más rápida del mundo o llamar a cien personas normales. Para cartas idénticas, ganan las cien. Para escribir una novela, no.',
'Durante décadas los programas aceleraban solos porque subía la frecuencia de los procesadores. A mediados de los 2000 el calor frenó esa subida. Los fabricantes pasaron a poner más núcleos, y desde entonces la velocidad extra solo llega si el programa sabe repartirse.']},
{t:'Tres niveles de paralelismo',p:[
{lista:['**De instrucciones**: un núcleo solapa y adelanta órdenes de un mismo programa. Es la segmentación de [[06.07]], y ocurre sin que lo pidas.','**De datos**: la misma operación se aplica a muchos valores. Las instrucciones **SIMD** suman, por ejemplo, ocho números de 32 bits de una vez.','**De tareas**: núcleos distintos ejecutan trabajos distintos, como en un servidor que atiende a varias personas.']},
'Conviene separar dos palabras. **Concurrencia** es tener varias tareas en marcha, aunque se turnen en un solo núcleo. **Paralelismo** es ejecutarlas en el mismo instante.']},
{t:'Qué tiene de especial una GPU',p:[
'Nació para calcular el color de millones de píxeles, la misma cuenta repetida con datos diferentes. Dedica casi todo el chip a unidades de cálculo. Una CPU gasta mucha superficie en cachés, predicción de saltos y ejecución fuera de orden, que sirven para que **un** hilo vaya rápido.',
'En la GPU los hilos avanzan en grupos, con la misma instrucción a la vez. Si dentro de un grupo unos toman el `if` y otros el `else`, se ejecutan las dos ramas por turnos y cada hilo descansa en la que no le toca. Es la **divergencia**, y desperdicia tiempo.',
'También tiene memoria con mucho ancho de banda. Eso favorece leer grandes bloques contiguos y no saltar de dirección en dirección.']},
{t:'El límite de Amdahl',p:[
'Un programa tarda 100 segundos: 90 se pueden repartir y 10 no. Con infinitos procesadores, los 90 bajan a cero, pero los 10 siguen ahí. Nunca acelerará más de diez veces.',
'Esta es la **ley de Amdahl**. Obliga a mirar la parte secuencial antes de comprar hardware. Con 10 procesadores, el programa anterior tarda 10 + 9 = 19 segundos, 5,3 veces menos y no diez.',
'Hay una lectura más optimista. A menudo, con más máquinas se resuelven problemas más grandes en el mismo tiempo, y la parte secuencial pesa menos al crecer el problema. Es el punto de vista de **Gustafson**.']},
{t:'Repartir también cuesta',p:[
'Hay que crear hilos, dividir los datos, esperar al más lento y juntar resultados. Con trabajos pequeños, la preparación tarda más que el cálculo.',
'En una GPU con memoria propia, además, los datos deben viajar por el bus y volver. Si copiar lleva 10 ms y el cálculo en CPU 8, no compensa aunque la GPU calcule al instante. Lo mejor es enviar los datos una vez y hacer muchas operaciones allí.']}
],
formal:[
{n:'Ley de Amdahl',f:'S(N) = 1 / ((1 − p) + p / N)',d:'p es la fracción del tiempo que se puede repartir y N el número de procesadores.'},
{n:'Límite',f:'S(∞) = 1 / (1 − p)',d:'Con p = 0,95 el máximo es 20, por muchos procesadores que haya.'},
{n:'Eficiencia',f:'E = S(N) / N',d:'Indica qué parte de la capacidad añadida se aprovecha.'},
{n:'Ley de Gustafson',f:'S(N) = (1 − p) + p · N',d:'Aquí p se mide sobre la ejecución paralela, y el problema crece con N.'},
{n:'Cuándo compensa la GPU',f:'t_{copia} + t_{GPU} < t_{CPU}',d:'Incluye el viaje de ida y el de vuelta.'}],
ejemplo:{t:'¿Cuántos núcleos merece la pena usar?',p:[
'Un programa de vídeo tarda 100 s en un núcleo. El 90 % se reparte bien. Calcula el tiempo con N núcleos como 10 + 90/N.',
{figura:faCurvas({curvas:[['p = 0,95',x=>1/(.05+.95/x),'#0e6e62'],['p = 0,90',x=>1/(.1+.9/x),'#c2571b'],['p = 0,50',x=>1/(.5+.5/x),'#49645f']],maxX:64,maxY:18,ejeX:'Núcleos',ejeY:'Aceleración',titulo:'Aceleración según el número de núcleos para tres fracciones paralelas'}),pie:'Las tres curvas se aplanan. La fracción secuencial decide a qué altura.'}],
traza:{cab:['Núcleos','Tiempo','Aceleración','Eficiencia'],filas:[['1','100 s','1,0','100 %'],['2','55 s','1,8','91 %'],['4','32,5 s','3,1','77 %'],['16','15,6 s','6,4','40 %'],['64','11,4 s','8,8','14 %']]},
fin:['De 16 a 64 núcleos se cuadruplica el hardware y se ahorran unos 4 segundos. Reducir la parte secuencial de 10 a 5 segundos con 16 núcleos ahorraría 5.']},
codigo:[{t:'Reparto real entre trabajadores',p:['Las tareas no duran lo mismo. Se comparan dos formas de repartirlas entre cuatro núcleos: por bloques fijos, o dando la siguiente al que quede libre.'],
src:String.raw`import heapq

def bloques(tareas, n):
    tam = (len(tareas) + n - 1) // n
    return max(sum(tareas[i:i + tam]) for i in range(0, len(tareas), tam))

def dinamico(tareas, n):
    libres = [0] * n
    heapq.heapify(libres)
    for t in tareas:
        heapq.heappush(libres, heapq.heappop(libres) + t)
    return max(libres)

tareas = [9, 8, 8, 7, 3, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0]
total = sum(tareas)
print("en un núcleo:", total)
for nombre, f in [("bloques fijos", bloques), ("dinámico", dinamico)]:
    t = f(tareas, 4)
    print(f"{nombre:<14} tiempo {t:>2}  aceleración {total / t:.2f}")

print()
for p in [0.5, 0.9, 0.95, 0.99]:
    fila = [1 / ((1 - p) + p / n) for n in [4, 16, 1000]]
    print(f"p={p:.2f}", "  ".join(f"{s:>6.2f}" for s in fila), f"  límite {1 / (1 - p):.0f}")`,
observa:['Con bloques fijos, el primer núcleo recibe todas las tareas largas y los demás esperan. El programa es totalmente paralelo y aun así acelera poco. El reparto importa tanto como el número de núcleos.']}],
ejercicios:[
{p:'El 80 % de un programa se puede repartir. ¿Cuál es la aceleración máxima con infinitos procesadores?',r:5,u:'veces',tol:.001,pista:'Solo queda la parte secuencial.',sol:'1 / (1 − 0,8) = 5.',py:'print(1/(1-.8))'},
{p:'Un programa tarda 60 s, de los que 48 se reparten entre 8 núcleos. ¿Cuánto tarda ahora?',r:18,u:'s',tol:.001,pista:'Los otros 12 segundos no cambian.',sol:'12 + 48 / 8 = 18 s.',py:'print(12+48/8)'},
{p:'Copiar los datos a la GPU y traerlos cuesta 12 ms en total. Cada operación tarda 5 ms en la CPU y 1 ms en la GPU. ¿A partir de cuántas operaciones sobre los mismos datos gana la GPU?',r:4,u:'operaciones',pista:'Plantea 12 + k < 5k.',sol:'k > 3. Con 3 empatan a 15 ms. Con 4, la GPU tarda 16 y la CPU 20.',py:'print(next(k for k in range(1,99) if 12+k<5*k))'}],
reto:{t:'¿Cuántos núcleos bastan?',p:['Completa `nucleos_para(p, objetivo, maximo)`. Devuelve el menor número de núcleos, de 1 a `maximo`, con el que la ley de Amdahl da una aceleración igual o mayor que `objetivo`. Si no se alcanza, devuelve `None`.'],
plantilla:String.raw`def nucleos_para(p, objetivo, maximo):
    # Prueba de 1 en adelante
    return 0`,
solucion:String.raw`def nucleos_para(p, objetivo, maximo):
    for n in range(1, maximo + 1):
        if 1 / ((1 - p) + p / n) >= objetivo - 1e-9:
            return n
    return None`,
casos:[['nucleos_para(0.9, 5, 100)','9'],['nucleos_para(0.9, 10, 1000)','None'],['nucleos_para(0.5, 1, 8)','1'],['nucleos_para(1, 8, 64)','8'],['nucleos_para(0.95, 15, 16)','None']],
comentario:'La pequeña resta de `1e-9` evita que un redondeo deje fuera una igualdad exacta. El segundo caso pide justo el límite, que no se alcanza con ningún número finito.'},
practica:['Las redes neuronales son sobre todo multiplicaciones de matrices, la misma operación sobre muchos datos. Por eso se entrenan en GPU. Las verás en [[21.05]]. Un algoritmo lleno de decisiones, como un compilador, suele ir mejor en CPU.','En Python, bibliotecas como NumPy llaman a código compilado que usa SIMD y a veces varios núcleos. Sustituir un bucle por una operación vectorizada puede dar más que cualquier intento de repartirlo a mano.','Antes de paralelizar, mide qué parte se lleva el tiempo. Mejora primero el algoritmo y el acceso a memoria. Añadir núcleos multiplica también los problemas de sincronización, que tratarás en [[07.06]].'],
errores:[
['Esperar que con N núcleos vaya N veces más rápido','Casi siempre hay una parte secuencial, comunicación y reparto desigual.'],
['Comparar CPU y GPU por el número de núcleos','No son unidades equivalentes. Una de las llamadas «núcleo» en una GPU es mucho más sencilla.'],
['Olvidar el coste de copiar','Una operación aislada y corta puede ser más lenta en la GPU por el viaje de los datos.'],
['Usar concurrencia y paralelismo como sinónimos','Un solo núcleo puede llevar varias tareas concurrentes. Paralelo exige que avancen en el mismo instante.']],
test:[
['¿Qué trabajo encaja mejor en una GPU?',['Aplicar el mismo filtro a millones de píxeles','Seguir una lista enlazada','Un programa con decisiones distintas en cada paso'],0,'Es la misma operación sobre muchos datos independientes.'],
['El 5 % de un programa no se puede repartir. ¿Cuál es la aceleración máxima?',['5','20','95'],1,'1 / 0,05 = 20.'],
['¿Qué es la divergencia en una GPU?',['Que hilos del mismo grupo toman ramas distintas','Que la memoria se llena','Que dos GPU dan resultados diferentes'],0,'El grupo recorre las dos ramas y parte de los hilos espera en cada una.'],
['¿Por qué los fabricantes empezaron a añadir núcleos?',['Porque los programas ya eran todos paralelos','Porque subir la frecuencia generaba demasiado calor','Porque la memoria se abarató'],1,'El consumo limitó la frecuencia a mediados de los 2000.'],
['Un reparto en bloques deja un núcleo con las tareas largas. ¿Qué pasa?',['Los demás terminan y esperan','El sistema corrige siempre el reparto','No influye en el tiempo total'],0,'El tiempo total es el del último en acabar.']],
fuentes:[['Ley de Amdahl · Wikipedia','https://es.wikipedia.org/wiki/Ley_de_Amdahl'],['Unidad de procesamiento gráfico · Wikipedia','https://es.wikipedia.org/wiki/Unidad_de_procesamiento_gr%C3%A1fico'],['Gustafson’s law · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Gustafson%27s_law'],['Single instruction, multiple data · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Single_instruction,_multiple_data']]
})
