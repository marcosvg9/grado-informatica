dato('05',{
test:[
['05.01','Un LED con caída de 2 V se conecta a 5 V y debe pasar por él una corriente de 15 mA. ¿Qué resistencia pones?',['200 Ω','333 Ω','133 Ω','20 Ω'],'La resistencia se queda con 5 − 2 = 3 V, y 3 V / 0,015 A = 200 Ω.'],
['05.01','Conectas dos resistencias iguales en paralelo a una pila que antes alimentaba una sola. ¿Qué hace la corriente total?',['Se duplica','Baja a la mitad','No cambia','Se multiplica por cuatro'],'Cada resistencia recibe la tensión completa y deja pasar la misma corriente que antes.'],
['05.02','¿Por qué un procesador se calienta más al trabajar que en reposo, a la misma tensión y frecuencia?',['Conmutan más transistores por segundo','Los transistores aumentan su resistencia','Los PMOS y los NMOS conducen a la vez todo el tiempo','La memoria consume la corriente sobrante'],'En CMOS el gasto principal viene de cargar y descargar capacidades en cada cambio.'],
['05.02','En una NOR CMOS de dos entradas, ¿cómo están los dos NMOS que llevan la salida a 0?',['En paralelo','En serie','Uno a cada lado de la salida','No tiene transistores NMOS'],'La salida debe bajar en cuanto una de las entradas vale 1, así que basta con que conduzca uno.'],
['05.03','¿Qué expresión comprueba si el bit 3 de `x` está encendido?',['`(x & (1 << 3)) != 0`','`x | (1 << 3)`','`x ^ 3`','`x >> 3`'],'La máscara deja solo ese bit. La operación | encendería el bit en vez de mirarlo.'],
['05.03','El número 0xA7 se desplaza un bit a la derecha. ¿Qué queda?',['0x53','0xD3','0x4E','0xA6'],'0xA7 es 167 y la mitad entera es 83, que es 0x53.'],
['05.04','¿Cómo se simplifica A·B + A·¬B?',['A','B','A + B','0'],'Se saca A como factor común y queda A · (B + ¬B) = A · 1.'],
['05.04','Un programa hace `if not (edad >= 18 and socio)`. ¿Qué condición equivale?',['`edad < 18 or not socio`','`edad < 18 and not socio`','`edad <= 18 or not socio`','`not edad >= 18 and socio`'],'De Morgan cambia la conjunción por disyunción y niega cada parte. Lo contrario de ≥ es <.'],
['05.05','Unes las dos entradas de una NAND a la misma señal A. ¿Qué obtienes?',['Un inversor','Un 1 fijo','La misma señal A','Un 0 fijo'],'¬(A · A) = ¬A. Es el primer paso para construir cualquier circuito con NAND.'],
['05.05','Una señal pasa por 4 puertas de 50 ps en un camino y por 7 en otro. ¿Cuándo es fiable la salida?',['A los 350 ps','A los 200 ps','A los 550 ps','A los 150 ps'],'Los dos caminos trabajan a la vez, así que manda el más largo.'],
['05.06','Un sumador de 32 bits con acarreo en cadena tarda 2 retardos de puerta por bit. ¿Cuánto tarda en el peor caso uno de 64?',['El doble','Lo mismo','Cuatro veces más','La mitad'],'En el peor caso el acarreo recorre todas las posiciones, y ahora hay el doble.'],
['05.06','Sumas 1100 y 0111 con 4 bits. ¿Qué queda en los 4 bits y qué acarreo sale?',['0011 y acarreo 1','0011 y acarreo 0','1011 y acarreo 0','10011 y acarreo 1'],'12 + 7 = 19 = 16 + 3. El 16 no cabe y sale como acarreo.'],
['05.07','¿Cuántas señales de selección necesita un multiplexor de 20 entradas?',['5','4','20','10'],'Con 4 bits se eligen 16 entradas y no bastan. Con 5 se llega a 32.'],
['05.07','Quieres que una función devuelva `a` si `s` es 0 y `b` si es 1 sin usar saltos. ¿Qué expresión imita al multiplexor? (`s` vale 0 o 1)',['`a * (1 - s) + b * s`','`a * s + b * (1 - s)`','`(a + b) * s`','`a - b * s`'],'Cada término se anula cuando su entrada no está elegida, igual que las puertas AND del circuito.'],
['05.08','Un flip-flop D recibe D = 1 en un flanco y D baja a 0 antes del siguiente. ¿Qué vale Q entre los dos flancos?',['1','0','Alterna','No se puede saber'],'Q solo se actualiza en el flanco y conserva lo que vio en él.'],
['05.08','Conectas ¬Q a la entrada D del mismo flip-flop. ¿Qué hace Q?',['Cambia en cada flanco','Queda siempre a 0','Queda siempre a 1','Sigue al reloj sin cambios'],'En cada flanco carga lo contrario de lo que tenía. La salida tiene la mitad de frecuencia que el reloj.'],
['05.09','Un contador de 8 bits recibe un reloj de 256 kHz. ¿Cada cuánto vuelve a 0?',['Cada milisegundo','Cada segundo','Cada 256 ms','Cada 8 μs'],'Tarda 256 ciclos en dar la vuelta, y hay 256.000 ciclos por segundo.'],
['05.09','El camino más lento de un circuito es de 4 ns y hay otro de 1 ns. Mejoras el de 1 ns a 0,5. ¿Qué pasa con la frecuencia máxima?',['No cambia','Se duplica','Sube un 12 %','Sube a 2 GHz'],'Sigue limitada por los 4 ns, que permiten 250 MHz.'],
['05.10','Una máquina de estados tiene 9 estados. ¿Cuántos flip-flops necesita con codificación binaria?',['4','9','3','8'],'Con 3 bits hay 8 códigos y falta uno. Con 4 hay 16.'],
['05.10','Un botón mecánico rebota y la máquina cuenta tres pulsaciones donde hubo una. ¿Qué añades?',['Estados que exijan una señal estable un tiempo','Un reloj más rápido','Una salida de tipo Mealy','Un estado inicial distinto'],'Se acepta el cambio cuando la entrada lleva varios ciclos igual. Un reloj más rápido vería aún más rebotes.']
],
problemas:[
{f:'05.01',p:'Un divisor de tensión tiene R1 = 3 kΩ arriba y R2 = 1 kΩ abajo, y se alimenta con 12 V. ¿Qué tensión hay en R2?',r:3,u:'V',sol:'12 · 1 / (3 + 1) = 3 V.',py:'print(12*1/4)'},
{f:'05.03',p:'¿Qué número decimal es 0x3F8?',r:1016,sol:'3 · 256 + 15 · 16 + 8 = 768 + 240 + 8 = 1.016.',py:'print(0x3f8)'},
{f:'05.09',p:'Entre dos registros hay 3,2 ns de lógica. El registro tarda 0,5 ns en sacar el dato y necesita 0,3 ns de preparación. ¿Cuál es la frecuencia máxima en MHz?',r:250,u:'MHz',sol:'El periodo mínimo es 3,2 + 0,5 + 0,3 = 4 ns, que son 250 MHz.',py:'print(round(1000/4.0))'},
{f:'05.04',p:'¿En cuántas filas de la tabla de verdad vale 1 la función A·B + C, con tres variables?',r:5,u:'filas',sol:'C = 1 da 4 filas. Con C = 0 solo queda A = B = 1, una fila más.',py:'print(sum((a and b) or c for a in (0,1) for b in (0,1) for c in (0,1)))'},
{f:'05.07',p:'¿Cuántas líneas de salida tiene el decodificador completo de una memoria con 12 bits de dirección?',r:4096,u:'líneas',sol:'2^{12} = 4.096.',py:'print(2**12)'},
{f:'05.02',p:'Un chip consume 40 W de potencia dinámica a 1,2 V y 3 GHz. ¿Cuántos vatios consumirá a 0,9 V y 2 GHz, con la misma actividad y capacidad?',r:15,tol:0.05,u:'W',sol:'La potencia es proporcional a V^{2} · f. 40 · (0,9 / 1,2)^{2} · (2 / 3) = 40 · 0,5625 · 0,6667 = 15.',py:'print(40*(.9/1.2)**2*2/3)'}
],
programas:[
{ficha:'05.06',t:'Un sumador de n bits',p:['Escribe `sumar(a, b)`, que recibe dos listas de bits de la misma longitud, con el bit más significativo delante, y devuelve la tupla (bits de la suma, acarreo final).','Trabaja columna a columna, como el circuito, sin convertir las listas a números.'],plantilla:String.raw`def sumar(a, b):
    return (a, 0)
`,solucion:String.raw`def sumar(a, b):
    c = 0
    s = []
    for x, y in zip(reversed(a), reversed(b)):
        s.append(x ^ y ^ c)
        c = (x & y) | (c & (x ^ y))
    s.reverse()
    return (s, c)
`,casos:[['sumar([0, 1, 1], [0, 0, 1])','([1, 0, 0], 0)'],['sumar([1, 1, 1, 1], [0, 0, 0, 1])','([0, 0, 0, 0], 1)'],['sumar([1], [1])','([0], 1)'],['sumar([0, 0, 0], [0, 0, 0])','([0, 0, 0], 0)'],['sumar([1, 0, 1, 1], [0, 1, 1, 0])','([0, 0, 0, 1], 1)']],comentario:'Cada vuelta es un sumador completo. El acarreo de una columna entra en la siguiente, que es lo que hace lento al circuito real.'},
{ficha:'05.10',t:'Una máquina de estados con tabla',p:['Una máquina se describe con un diccionario `tabla` que asocia (estado, entrada) con el estado siguiente.','Escribe `acepta(tabla, inicio, finales, entrada)`, que recorre el texto `entrada` y devuelve si termina en un estado de `finales`. Si falta una transición, el resultado es `False`.'],plantilla:String.raw`def acepta(tabla, inicio, finales, entrada):
    return inicio in finales

par = {("P", "1"): "I", ("I", "1"): "P", ("P", "0"): "P", ("I", "0"): "I"}
`,solucion:String.raw`def acepta(tabla, inicio, finales, entrada):
    estado = inicio
    for simbolo in entrada:
        if (estado, simbolo) not in tabla:
            return False
        estado = tabla[(estado, simbolo)]
    return estado in finales

par = {("P", "1"): "I", ("I", "1"): "P", ("P", "0"): "P", ("I", "0"): "I"}
`,casos:[['acepta(par, "P", ["P"], "1011")','False'],['acepta(par, "P", ["P"], "11")','True'],['acepta(par, "P", ["P"], "")','True'],['acepta(par, "P", ["P"], "112")','False'],['acepta(par, "P", ["I"], "10110")','True'],['acepta({}, "A", ["A"], "x")','False']],comentario:'La tabla es el dato y el bucle no cambia. Con otra tabla, la misma función sirve para otra máquina.'}
]})
