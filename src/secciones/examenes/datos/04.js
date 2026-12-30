dato('04',{
test:[
['04.01','En una distribución de ingresos con cola larga a la derecha, ¿qué suele pasar?',['La media supera a la mediana','La mediana supera a la media','Las dos coinciden','La desviación típica es 0'],'Unos pocos valores muy altos arrastran la media, y la mediana apenas los nota.'],
['04.01','Conviertes temperaturas de Celsius a Fahrenheit con F = 1,8C + 32. ¿Qué pasa con la desviación típica?',['Se multiplica por 1,8','Se multiplica por 1,8 y se le suma 32','Se multiplica por 3,24','No cambia'],'Sumar una constante no cambia las distancias entre datos. Multiplicar sí las cambia, y 3,24 sería el factor de la varianza.'],
['04.02','El 30 % de los clientes usa la app, y de ellos el 20 % compra cada semana. ¿Qué parte del total usa la app y compra cada semana?',['6 %','50 %','20 %','66 %'],'P(app y compra) = P(app) · P(compra | app) = 0,3 · 0,2.'],
['04.02','Sacas dos cartas de una baraja de 40 con 4 ases, sin devolver la primera. ¿Cuál es la probabilidad de dos ases?',['4/40 · 3/39','4/40 · 4/40','4/40 + 3/39','8/40'],'La primera carta cambia lo que queda: 3 ases entre 39 cartas.'],
['04.03','Una prueba detecta al 100 % de los enfermos y da un 5 % de falsos positivos. La enfermedad afecta a 1 de cada 1.000. ¿Qué probabilidad tiene un positivo de estar enfermo?',['Alrededor del 2 %','Alrededor del 95 %','Alrededor del 50 %','El 100 %'],'De 1.000 personas hay 1 enferma y unas 50 sanas con positivo. 1 de 51 es casi un 2 %.'],
['04.03','Un filtro necesita más pruebas para marcar un mensaje de un contacto habitual que uno de un desconocido. ¿Qué parte de Bayes refleja?',['La probabilidad a priori','La verosimilitud','La independencia','El tamaño de la muestra'],'Antes de leer el contenido ya se parte de creencias distintas sobre cada remitente.'],
['04.04','Un juego cuesta 2 € y da 10 € con probabilidad 0,15. ¿Cuál es la ganancia media por partida?',['−0,50 €','1,50 €','8 €','0,50 €'],'0,15 · 10 − 2 = −0,50. A la larga se pierden 50 céntimos por partida.'],
['04.04','X e Y son independientes con varianzas 9 y 16. ¿Cuál es la desviación típica de X + Y?',['5','7','25','12,5'],'Se suman las varianzas, 25, y su raíz es 5. Las desviaciones típicas no se suman.'],
['04.05','Llegan de media 3 peticiones por segundo, de forma independiente. ¿Qué modelo da la probabilidad de recibir 8 en un segundo?',['Poisson con media 3','Binomial con n = 8','Normal con media 8','Geométrica con p = 1/3'],'Poisson cuenta sucesos independientes en un intervalo cuando se conoce la media.'],
['04.05','Las alturas siguen una normal con media 170 y desviación 8. ¿Qué parte aproximada supera los 186 cm?',['2,5 %','5 %','16 %','32 %'],'186 está a 2 desviaciones. Fuera de ±2 queda cerca del 5 %, y la mitad está por arriba.'],
['04.06','Mandas una encuesta a 10.000 clientes y contestan 400, casi todos con quejas. ¿Qué problema hay?',['Sesgo de no respuesta','Muestra demasiado pequeña','Exceso de estratos','Sesgo de supervivencia'],'Quien contesta no se parece a quien no contesta. Con más envíos el problema seguiría.'],
['04.06','Para un estudio eliges al azar 20 colegios y encuestas a todo su alumnado. ¿Qué muestreo es?',['Por conglomerados','Estratificado','Aleatorio simple','De conveniencia'],'Se sortean grupos enteros. En el estratificado se sortearían personas dentro de cada grupo.'],
['04.07','Con 400 encuestas el margen es de ±5 puntos. ¿Cuántas hacen falta para ±2,5?',['1.600','800','600','3.200'],'El margen baja con la raíz de n. Para dividirlo entre 2 hay que multiplicar n por 4.'],
['04.07','Dos versiones tienen conversiones del 10 % ± 2 y del 11 % ± 2. ¿Qué dices?',['Los datos no bastan para separar las dos versiones','La segunda es mejor con un 95 % de confianza','La segunda es un 1 % mejor','Las dos versiones convierten igual'],'Los intervalos se solapan casi por completo. Tampoco queda demostrado que sean iguales.'],
['04.08','Se avisa de una avería que no existe. Si H_{0} es «no hay avería», ¿qué error es?',['De tipo I','De tipo II','De muestreo','De potencia'],'Se ha rechazado H_{0} siendo cierta. No avisar de una avería real sería de tipo II.'],
['04.08','Miras una prueba A/B cada día y la paras en cuanto p baja de 0,05. ¿Qué consigues?',['Muchos más falsos positivos del 5 %','El mismo 5 % de falsos positivos en menos tiempo','Menos falsos positivos porque miras más','Más potencia sin ningún coste'],'Cada mirada es otra oportunidad de que el azar cruce el límite. El tamaño se fija antes o se usa un método secuencial.'],
['04.09','Un modelo ajusta el precio de un piso con r^{2} = 0,64. ¿Qué significa?',['Que explica el 64 % de la variación del precio','Que acierta el precio del 64 % de los pisos','Que el error medio es del 36 %','Que la correlación es 0,64'],'La correlación sería ±0,8. r^{2} habla de variación explicada y no de aciertos.'],
['04.09','Ajustas ventas con temperaturas de entre 10 y 30 grados y predices para 45. ¿Qué riesgo corres?',['Extrapolar fuera de los datos','Que los residuos sumen cero','Que la pendiente cambie de signo','Usar una muestra sesgada'],'Nada en los datos indica que la recta siga valiendo tan lejos.'],
['04.10','Tiras 10.000 puntos al azar en un cuadrado y 7.854 caen en el círculo inscrito. ¿Qué estimas de π?',['3,1416','2,4674','3,9270','0,7854'],'La proporción estima π/4. 4 · 0,7854 = 3,1416.'],
['04.10','Una simulación de averías da 0 fallos en 1.000 repeticiones. ¿Qué concluyes sobre la probabilidad de fallo?',['Que probablemente está por debajo de un 0,3 %','Que es cero','Que es exactamente un 0,1 %','Que la simulación está mal'],'Con 0 casos en n repeticiones, el límite superior al 95 % ronda 3/n. Un suceso raro necesita muchas más repeticiones.']
],
problemas:[
{f:'04.01',p:'¿Cuál es la desviación típica poblacional (dividiendo entre n) de 2, 4, 4, 4, 5, 5, 7 y 9?',r:2,sol:'La media es 5. Los cuadrados de las diferencias suman 32, y √(32 / 8) = 2.',py:'from statistics import pstdev\nprint(pstdev([2,4,4,4,5,5,7,9]))'},
{f:'04.03',p:'Dos máquinas fabrican el 70 % y el 30 % de las piezas. Fallan el 1 % y el 4 % respectivamente. Una pieza ha fallado. ¿Qué probabilidad hay, en porcentaje, de que sea de la segunda máquina?',r:63.2,tol:0.3,u:'%',sol:'Fallan 0,7 · 1 = 0,7 y 0,3 · 4 = 1,2 de cada 100 piezas. 1,2 / 1,9 = 63,2 %.',py:'print(100*.012/(.007+.012))'},
{f:'04.05',p:'Lanzas una moneda equilibrada 5 veces. ¿Qué probabilidad hay, en porcentaje, de sacar exactamente 3 caras?',r:31.25,tol:0.1,u:'%',sol:'C(5, 3) / 2^{5} = 10 / 32 = 31,25 %.',py:'print(1000/32)'},
{f:'04.04',p:'Una variable vale 1, 2 y 6 con probabilidades 0,5, 0,3 y 0,2. ¿Cuál es su esperanza?',r:2.3,tol:0.001,sol:'0,5 · 1 + 0,3 · 2 + 0,2 · 6 = 2,3.',py:'print(.5+.6+1.2)'},
{f:'04.07',p:'En una muestra de 900 datos la desviación típica es 45. ¿Cuál es el margen de la media al 95 %? Usa 1,96.',r:2.94,tol:0.01,sol:'El error típico es 45 / 30 = 1,5, y 1,96 · 1,5 = 2,94.',py:'print(1.96*45/30)'},
{f:'04.09',p:'Ajustas por mínimos cuadrados los puntos (1, 2), (2, 3) y (3, 7). ¿Cuál es la pendiente?',r:2.5,tol:0.001,sol:'Las medias son 2 y 4. La pendiente es ((−1)(−2) + 0 + 1 · 3) / (1 + 0 + 1) = 5 / 2.',py:'print(((-1)*(-2)+0+3)/2)'}
],
programas:[
{ficha:'04.01',t:'Mediana y moda',p:['Escribe `resumen(datos)`, que recibe una lista no vacía de enteros y devuelve la tupla (mediana, moda).','Con un número par de datos, la mediana es la media de los dos centrales. Si hay varias modas, devuelve la menor.'],plantilla:String.raw`def resumen(datos):
    return (0, 0)
`,solucion:String.raw`def resumen(datos):
    d = sorted(datos)
    n = len(d)
    if n % 2 == 1:
        mediana = d[n // 2]
    else:
        mediana = (d[n // 2 - 1] + d[n // 2]) / 2
    moda = d[0]
    for x in d:
        if d.count(x) > d.count(moda):
            moda = x
    return (mediana, moda)
`,casos:[['resumen([3, 1, 3, 2, 9])','(3, 3)'],['resumen([4, 1, 2, 4, 1, 3])','(2.5, 1)'],['resumen([7])','(7, 7)'],['resumen([5, 4])','(4.5, 4)'],['resumen([-1, -1, 0, 8, 8])','(0, -1)']],comentario:'Al recorrer la lista ordenada y cambiar solo con un recuento estrictamente mayor, en los empates se queda la menor.'},
{ficha:'04.03',t:'Actualizar con varias pruebas',p:['Una hipótesis tiene probabilidad inicial `p`. Llegan pruebas independientes, y de cada una se sabe la probabilidad de verla si la hipótesis es cierta y si es falsa.','Escribe `actualizar(p, pruebas)`, que recibe una lista de pares (si_cierta, si_falsa) y devuelve la probabilidad final redondeada a 4 decimales.'],plantilla:String.raw`def actualizar(p, pruebas):
    return p
`,solucion:String.raw`def actualizar(p, pruebas):
    a, b = p, 1 - p
    for cierta, falsa in pruebas:
        a *= cierta
        b *= falsa
    return round(a / (a + b), 4)
`,casos:[['actualizar(0.5, [(0.9, 0.3)])','0.75'],['actualizar(0.01, [(0.9, 0.1), (0.9, 0.1)])','0.45'],['actualizar(0.2, [])','0.2'],['actualizar(0.3, [(0.5, 0.5)])','0.3'],['actualizar(0.01, [(1, 0.05)])','0.1681'],['actualizar(0.5, [(0.2, 0.8), (0.8, 0.2)])','0.5']],comentario:'Se multiplican los dos caminos por separado y se normaliza al final. Una prueba igual de probable en ambos casos no cambia nada.'}
]})
