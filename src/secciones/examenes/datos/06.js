dato('06',{
test:[
['06.01','Un programa sobrescribe por error una dirección donde estaban sus propias instrucciones. En una máquina de Von Neumann sin protección, ¿qué puede pasar?',['Que la CPU ejecute esos datos como si fueran órdenes','Que la CPU detecte que son datos y los salte','Que la escritura se ignore','Que el contador de programa vuelva a cero'],'Instrucciones y datos comparten memoria y no llevan ninguna marca. Si el contador llega ahí, se decodifica lo que haya.'],
['06.01','¿Por qué los procesadores actuales tienen una caché de nivel 1 para instrucciones y otra para datos?',['Para leer una instrucción y un dato en el mismo ciclo','Para que los programas no puedan modificar datos','Porque las instrucciones no caben en la memoria','Porque los datos cambian de tamaño al ejecutarse'],'Es una idea de Harvard aplicada cerca del núcleo. Más allá, la memoria sigue siendo única.'],
['06.02','En 8 bits con complemento a dos, ¿cuánto da 100 + 50?',['−106','150','−150','22'],'150 no cabe porque el máximo es 127. El patrón se lee como 150 − 256 = −106.'],
['06.02','En `float` de 32 bits hay 24 bits de precisión. ¿Qué entero es el primero que no se puede guardar exacto?',['16.777.217','4.294.967.296','2.147.483.648','8.388.608'],'2^{24} = 16.777.216 cabe. A partir de ahí los valores van de 2 en 2 y el siguiente impar se pierde.'],
['06.03','Una ALU de 8 bits calcula 5 − 5. ¿Qué indicadores quedan encendidos seguro?',['Z, porque el resultado es cero','N, porque se ha restado','V, porque hay desbordamiento','Z y V a la vez'],'El resultado 0 enciende Z. No es negativo y cabe sin problema.'],
['06.03','El patrón 1111 0000 representa −16. ¿Qué da un desplazamiento lógico de 2 a la derecha?',['0011 1100, que es 60','1111 1100, que es −4','1100 0000, que es −64','0011 1100, que es −4'],'El desplazamiento lógico mete ceros y pierde el signo. El aritmético habría dado −4.'],
['06.04','Una función necesita más registros de los que hay libres. ¿Qué coste añade el compilador?',['Escrituras y lecturas en la pila','Más ciclos en cada suma','Un cambio de contexto','Un fallo de página'],'Guarda valores en memoria y los recupera después. Por eso se intenta que los bucles más usados quepan en registros.'],
['06.04','¿Qué valor debe tener el puntero de pila al salir de una función respecto a la entrada?',['El mismo','El de la última variable local','Cero','El del contador de programa'],'Lo que se reserva al entrar se libera al salir. Si no, la función que llamó buscaría sus datos en otro sitio.'],
['06.05','Un programa ejecuta 2.000 millones de instrucciones con CPI 1,5 a 3 GHz. ¿Cuánto tarda?',['1 segundo','4,5 segundos','0,44 segundos','2 segundos'],'2.000 millones · 1,5 = 3.000 millones de ciclos, a 3.000 millones por segundo.'],
['06.05','Un compilador nuevo reduce un 20 % las instrucciones y sube el CPI un 25 %. ¿Qué pasa con el tiempo?',['No cambia','Baja un 5 %','Sube un 5 %','Baja un 20 %'],'0,8 · 1,25 = 1. El tiempo depende del producto de los tres factores.'],
['06.06',['¿Qué deja en `x3` este programa RISC-V si `x1` vale 4?',{codigo:'  addi x3, x0, 0\nbucle:\n  add  x3, x3, x1\n  addi x1, x1, -1\n  bne  x1, x0, bucle'}],['10','4','6','0'],'Suma 4 + 3 + 2 + 1 y sale cuando `x1` llega a 0.'],
['06.06','Una lista de enteros de 4 bytes empieza en la dirección que guarda `x5`. ¿Cómo cargas el elemento de índice 3?',['`lw x6, 12(x5)`','`lw x6, 3(x5)`','`lw x6, 4(x5)`','`addi x6, x5, 3`'],'El desplazamiento va en bytes, 3 · 4 = 12. `addi` calcularía una dirección sin leer la memoria.'],
['06.07','Una segmentación de 5 etapas ejecuta 100 instrucciones sin paradas. ¿Cuántos ciclos usa?',['104','500','100','20'],'La primera tarda 5 ciclos y después termina una por ciclo: 5 + 99.'],
['06.07','El 20 % de las instrucciones son saltos, se predice mal el 10 % y cada fallo cuesta 15 ciclos. ¿Cuánto sube el CPI?',['0,3','3','1,5','0,03'],'0,2 · 0,1 · 15 = 0,3 ciclos por instrucción.'],
['06.08','Una caché acierta el 95 %, tarda 1 ns y cada fallo añade 100 ns. ¿Cuál es el tiempo medio?',['6 ns','5,95 ns de aciertos y 100 de fallos','96 ns','2 ns'],'1 + 0,05 · 100 = 6 ns. Con un 99 % de aciertos bajaría a 2.'],
['06.08','Recorres una matriz grande por columnas y otra persona por filas, con los mismos cálculos. ¿Por qué tarda más tu versión?',['Cada acceso toca una línea de caché distinta','Hace más multiplicaciones','Necesita más memoria RAM','El procesador no puede segmentar los bucles'],'En una matriz guardada por filas, los elementos de una columna están lejos entre sí y las líneas cargadas no se aprovechan.'],
['06.09','Un disco tarda 0,1 ms en responder y transfiere 500 MB/s. Lees 4 KB sueltos, uno detrás de otro. ¿A qué velocidad efectiva?',['Unos 37 MB/s','Unos 500 MB/s','Unos 250 MB/s','Unos 4 MB/s'],'Cada lectura cuesta 0,1 ms de espera y 0,008 de transferencia. 4 KB cada 0,108 ms son unos 37 MB/s.'],
['06.09','Una tarjeta de red recibe millones de paquetes por segundo. ¿Por qué su controlador agrupa interrupciones?',['Porque atender una por paquete ocuparía toda la CPU','Porque la tarjeta no puede generar más de una por segundo','Porque así los paquetes llegan ordenados','Porque el DMA solo funciona sin interrupciones'],'Cada interrupción tiene un coste fijo. Al agrupar se reparte entre muchos paquetes, a cambio de algo de latencia.'],
['06.10','Un programa tiene un 80 % paralelizable. ¿Qué aceleración da con 4 núcleos?',['2,5','4','3,2','5'],'1 / (0,2 + 0,8 / 4) = 1 / 0,4 = 2,5. El límite con infinitos núcleos sería 5.'],
['06.10','Mandas a la GPU una suma de dos listas de 100 números y tarda más que en la CPU. ¿Por qué?',['Copiar los datos y lanzar el trabajo cuesta más que sumar','La GPU suma cada número más despacio de uno en uno','La suma no se puede hacer en paralelo','Los datos no caben en la memoria de la GPU'],'El coste fijo del viaje solo compensa con mucho trabajo por cada envío.']
],
problemas:[
{f:'06.02',p:'¿Qué número decimal es 1110 1001 en complemento a dos con 8 bits?',r:-23,sol:'Sin signo es 233, y 233 − 256 = −23.',py:'print(0b11101001-256)'},
{f:'06.08',p:'Una caché de correspondencia directa tiene 64 KB y líneas de 64 bytes. ¿Cuántas líneas tiene?',r:1024,u:'líneas',sol:'65.536 / 64 = 1.024.',py:'print(64*1024//64)'},
{f:'06.08',p:'Con direcciones de 32 bits, líneas de 64 bytes y 1.024 líneas de correspondencia directa, ¿cuántos bits tiene la etiqueta?',r:16,u:'bits',sol:'El desplazamiento usa 6 bits y el índice 10. Quedan 32 − 16 = 16.',py:'from math import log2\nprint(int(32-log2(64)-log2(1024)))'},
{f:'06.05',p:'Un programa tiene un 50 % de operaciones de 1 ciclo, un 30 % de cargas de 4 y un 20 % de saltos de 2. ¿Cuál es el CPI medio?',r:2.1,tol:0.001,sol:'0,5 · 1 + 0,3 · 4 + 0,2 · 2 = 2,1.',py:'print(.5+1.2+.4)'},
{f:'06.10',p:'Quieres que un programa vaya 8 veces más rápido con 16 núcleos. ¿Qué porcentaje debe ser paralelizable como mínimo?',r:93.33,tol:0.1,u:'%',sol:'1/8 = (1 − p) + p/16. Despejando, p = (7/8) / (15/16) = 14/15 = 93,33 %.',py:'print(100*(7/8)/(15/16))'},
{f:'06.02',p:'En coma flotante de 32 bits el exponente se guarda sumando 127. ¿Qué valor hay en el campo exponente del número 20?',r:131,sol:'20 = 1,25 · 2^{4}. El campo guarda 4 + 127 = 131.',py:'import struct\nprint(struct.unpack(">I",struct.pack(">f",20))[0]>>23&255)'}
],
programas:[
{ficha:'06.08',t:'Simular una caché directa',p:['Una caché de correspondencia directa tiene `lineas` líneas de `tam` bytes. El bloque de una dirección es `direccion // tam` y va a la línea `bloque % lineas`.','Escribe `aciertos(direcciones, lineas, tam)`, que devuelve cuántos accesos aciertan si la caché empieza vacía.'],plantilla:String.raw`def aciertos(direcciones, lineas, tam):
    return 0
`,solucion:String.raw`def aciertos(direcciones, lineas, tam):
    cache = [None] * lineas
    n = 0
    for d in direcciones:
        bloque = d // tam
        i = bloque % lineas
        if cache[i] == bloque:
            n += 1
        else:
            cache[i] = bloque
    return n
`,casos:[['aciertos([0, 4, 8, 12, 16], 4, 16)','3'],['aciertos([0, 64, 0, 64], 4, 16)','0'],['aciertos([], 4, 16)','0'],['aciertos([0, 64, 0, 64], 8, 16)','2'],['aciertos(list(range(100)), 2, 10)','90'],['aciertos([5, 5, 5], 1, 1)','2']],comentario:'En el segundo caso los bloques 0 y 4 caen en la misma línea y se expulsan sin parar. Con el doble de líneas el conflicto desaparece.'},
{ficha:'06.04',t:'Una máquina de pila',p:['Escribe `ejecutar(programa)`, que recibe una lista de instrucciones y devuelve la pila final.','Un entero se apila. `"+"`, `"-"` y `"*"` sacan dos valores y apilan el resultado; el segundo que se saca es el operando izquierdo. `"dup"` duplica la cima. Si faltan valores, devuelve `None`.'],plantilla:String.raw`def ejecutar(programa):
    pila = []
    return pila
`,solucion:String.raw`def ejecutar(programa):
    pila = []
    for x in programa:
        if x == "dup":
            if not pila:
                return None
            pila.append(pila[-1])
        elif x in ["+", "-", "*"]:
            if len(pila) < 2:
                return None
            b = pila.pop()
            a = pila.pop()
            if x == "+":
                pila.append(a + b)
            elif x == "-":
                pila.append(a - b)
            else:
                pila.append(a * b)
        else:
            pila.append(x)
    return pila
`,casos:[['ejecutar([2, 3, "+", 4, "*"])','[20]'],['ejecutar([1, "+"])','None'],['ejecutar([10, 3, "-"])','[7]'],['ejecutar([5, "dup", "*", 1, "+"])','[26]'],['ejecutar(["dup"])','None'],['ejecutar([1, 2, 3])','[1, 2, 3]']],comentario:'El orden al sacar importa en la resta. Así funcionan las máquinas virtuales de pila, como la de CPython.'}
]})
