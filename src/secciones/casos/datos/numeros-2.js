dato('patriot',{
area:'numeros',anio:1991,fecha:'25 de febrero de 1991',
titulo:'El misil Patriot y la décima parte de un segundo',
pregunta:'¿Cuánto daño puede hacer un error de una diezmillonésima de segundo?',
resumen:'Una batería antimisiles Patriot no interceptó un misil Scud, que cayó sobre un cuartel en Dhahran, Arabia Saudí. El sistema llevaba más de 100 horas encendido. Su reloj contaba décimas de segundo, y la décima no se puede escribir de forma exacta en binario.',
datos:[['Víctimas mortales','28 soldados estadounidenses'],['Tiempo encendido','Más de 100 horas'],['Desfase del reloj','0,3433 s'],['Desplazamiento de la zona de búsqueda','687 m']],
situacion:[
'Estás a cargo del programa. El 11 de febrero recibes datos de una batería israelí: tras 8 horas seguidas, la zona donde el radar busca el misil se ha desplazado un 20 %. Con un 50 % dejaría de verlo.',
'Preparas una corrección, que estará lista en unos días. Entretanto, reiniciar el sistema pone el reloj a cero y tarda alrededor de un minuto. Crees que nadie lo tiene encendido tanto tiempo, porque se diseñó para funcionar pocas horas en cada lugar.'],
decide:'¿Qué aviso mandarías hoy a las baterías? Escríbelo con las palabras exactas.',
cronologia:{cab:['Fecha de 1991','Qué ocurre'],filas:[
['11 de febrero','Llegan los datos israelíes con el desplazamiento del 20 % tras 8 horas.'],
['16 de febrero','Se publica la versión corregida del programa.'],
['21 de febrero','Se avisa a las baterías de que un uso «muy prolongado» puede desplazar la búsqueda. No se dice cuántas horas son.'],
['25 de febrero','La batería Alpha, con más de 100 horas encendida, pierde el Scud.'],
['26 de febrero','La versión corregida llega a Dhahran.']]},
despues:['La corrección llegó un día tarde. Durante el conflicto, el programa se modificó seis veces y cada cambio obligaba a parar entre una y dos horas.'],
causa:[
{t:'0,1 no cabe en binario',p:[
'La décima parte de uno, en binario, es 0,000110011001100… y no termina nunca. Es lo mismo que le pasa a un tercio en decimal. El Patriot guardaba ese número en un registro de 24 bits y cortaba el resto. El error es de unas 0,000000095 en cada décima.',
'El reloj contaba décimas con un entero, que es exacto. El fallo aparecía al multiplicar ese entero por la décima recortada para obtener segundos. Con cada hora, el error crece un poco. Tienes la base en [[02.10]].']},
{t:'Restar dos tiempos que no se equivocan igual',p:[
'Para predecir dónde estará el misil hacen falta dos instantes y su diferencia. Si los dos tuvieran el mismo error, se cancelaría. Una mejora anterior calculaba el tiempo con más precisión en unas partes del programa y en otras no, y la cancelación se perdió. Este detalle procede de análisis posteriores, como el de Robert Skeel.']}],
codigo:{t:'El reloj que se retrasa',p:['Recortamos 0,1 a 23 cifras binarias, que es lo que reproduce la tabla oficial. Cambia `BITS` a 47 y mira qué ocurre con el error.'],
src:String.raw`BITS = 23
exacto = 0.1
recortado = int(exacto * 2 ** BITS) / 2 ** BITS
METROS_POR_SEGUNDO = 2001      # se deduce de la tabla de la GAO

print("horas  error (s)  desplazamiento (m)")
for horas in [1, 8, 20, 48, 72, 100]:
    decimas = horas * 3600 * 10
    error = decimas * (exacto - recortado)
    metros = error * METROS_POR_SEGUNDO
    print(str(horas).rjust(5), f"{error:.4f}".rjust(10), f"{metros:.1f}".rjust(12))
`,
observa:['La columna de errores coincide con la de la GAO. Tras 20 horas, el desplazamiento llega a los 137 metros que la oficina señala como límite. Reiniciar una vez al día no bastaba.']},
ejercicios:[
{p:'¿Cuántas décimas de segundo hay en 100 horas?',r:3600000,pista:'100 · 3.600 segundos y diez décimas en cada uno.',sol:['100 · 3.600 · 10 = 3.600.000. Ese es el número por el que se multiplica el error.'],py:'print(100*3600*10)'},
{p:'Con un error de 0,0000000954 s por décima, ¿cuál es el desfase tras 100 horas? Da dos decimales.',r:0.34,tol:0.005,u:'s',pista:'Multiplica por 3.600.000.',sol:['3.600.000 · 0,0000000954 = 0,343 s.'],py:'print(3600000*0.0000000954)'},
{p:'Un misil a unos 2.000 m/s, ¿cuántos metros recorre en 0,34 s?',r:680,u:'m',pista:'Velocidad por tiempo.',sol:['2.000 · 0,34 = 680 m. El radar miraba más de medio kilómetro lejos de donde debía.'],py:'print(2000*0.34)'}],
informe:[
'La GAO, la oficina que audita al gobierno de EE. UU., publicó su informe un año después. La relación entre horas y desplazamiento está bien documentada con una tabla. El límite de 20 horas es una extrapolación suya a partir de los datos.',
'El informe no afirma que, con el reloj bien, el misil se hubiera interceptado. La eficacia real de los Patriot en esa guerra se discutió mucho. Lo demostrado es que aquella batería no podía ni intentarlo, porque no veía el objetivo.'],
cambios:[
['Avisos con números','«Más de 20 horas» se puede cumplir. «Mucho tiempo» depende de quien lo lee.'],
['Un solo reloj','Todas las partes del programa deben obtener el tiempo de la misma función.'],
['Contar con enteros hasta el final','Guarda décimas o nanosegundos como enteros y divide una sola vez, al mostrar el resultado.'],
['Pruebas de larga duración','Algunos fallos solo aparecen tras días encendido. Una prueba de diez minutos no los encuentra.']],
respuesta:[
'El aviso podría decir: «Reinicie el sistema cada 8 horas como máximo. Tarda unos 90 segundos. Si pasa de 20 horas, no detectará misiles». Tiene una acción, un plazo, un coste y una consecuencia.',
'Con los datos del día 11 ya se podía calcular ese límite: si 8 horas dan un 20 %, 20 horas dan un 50 %. Es una regla de tres.',
'Reiniciar por turnos entre baterías evita quedarse sin defensa durante ese minuto y medio. La suposición de que nadie lo tenía tanto tiempo encendido se resolvía preguntando.'],
test:[
['¿Por qué 0,1 produce un error?',['Su escritura en binario es infinita y se corta','El reloj iba demasiado lento','El radar redondeaba a metros'],0,'Solo son exactas las fracciones cuyo denominador es una potencia de dos.'],
['¿Por qué importaba el tiempo encendido?',['El error se multiplica por las décimas contadas','La memoria se llenaba','El radar se calentaba'],0,'Un error fijo por unidad crece en proporción al recuento.'],
['¿Qué fallaba en el aviso a las baterías?',['No decía cuántas horas eran demasiadas','Llegó después del ataque','Pedía apagar el sistema para siempre'],0,'Quienes lo recibieron no podían saber que 100 horas quedaban muy por encima del límite.'],
['¿Cómo evitarías acumular ese error?',['Contar en enteros y convertir al final','Usar más decimales al imprimir','Reiniciar el radar al detectar un misil'],0,'El entero es exacto. La conversión se hace una vez y no se arrastra.']],
fichas:['02.10','06.02','30.02','23.06'],
fuentes:[['GAO, informe IMTEC-92-26 (en inglés)','https://www.gao.gov/assets/imtec-92-26.pdf'],['Ficha del informe en la web de la GAO','https://www.gao.gov/products/imtec-92-26'],['Skeel, análisis del error de redondeo','https://www-users.cse.umn.edu/%7earnold/disasters/Patriot-dharan-skeel-siam.pdf']]
})

dato('pentium-fdiv',{
area:'numeros',anio:1994,fecha:'Otoño de 1994',
titulo:'El Pentium que dividía mal',
pregunta:'Si un fallo aparece una vez cada 9.000 millones de divisiones, ¿hay que decirlo?',
resumen:'El procesador estrella de Intel se equivocaba en algunas divisiones a partir del quinto dígito. La empresa lo sabía y lo consideró sin importancia. Un profesor de matemáticas lo encontró por su cuenta, la noticia corrió por internet y el cambio de procesadores costó 475 millones de dólares.',
datos:[['Frecuencia según Intel','1 de cada 9.000 millones de divisiones'],['Celdas vacías que causaban el fallo','5'],['Coste anunciado','475 millones de dólares'],['Quién lo encontró fuera','Thomas Nicely, matemático']],
situacion:[
'Diriges el producto en Intel en el verano de 1994. Las pruebas internas han encontrado un error en la división. Ya hay muchos procesadores vendidos. Tus cálculos dicen que una persona normal lo sufriría una vez cada 27.000 años.',
'La corrección está preparada para los próximos procesadores. Falta decidir qué contar. Un aviso público puede asustar a gente a la que nunca le afectará.'],
decide:'¿Lo comunicas? Si lo haces, ¿a quién ofreces el cambio y con qué condiciones?',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['Mayo de 1994','Intel descubre el fallo en sus pruebas y prepara la corrección. No lo anuncia.'],
['Junio de 1994','Thomas Nicely ve resultados raros en sus cálculos con números primos gemelos.'],
['30 de octubre','Tras descartar otras causas, escribe a varios colegas. El mensaje llega a los foros de internet.'],
['Noviembre','La noticia salta a la prensa. Intel ofrece el cambio a quien justifique que lo necesita.'],
['12 de diciembre','IBM suspende la venta de sus ordenadores con Pentium.'],
['20 de diciembre','Intel ofrece el cambio a todo el que lo pida.']]},
despues:['En enero de 1995 la empresa anotó un gasto de 475 millones de dólares.'],
causa:[
{t:'Dividir consultando una tabla',p:[
'Para ir más rápido, el Pentium calculaba dos bits del cociente en cada paso. En cada uno consultaba una tabla grabada en el chip que decía qué cifra probar: −2, −1, 0, 1 o 2. El método se llama SRT y se corrige a sí mismo si la cifra elegida es casi buena.',
'Cinco celdas que debían contener un 2 estaban vacías, así que daban un 0. Si una división pasaba por una de ellas, el error ya era demasiado grande para corregirse.']},
{t:'Celdas difíciles de alcanzar',p:[
'Hacían falta combinaciones de bits muy concretas. Las pruebas con números al azar casi nunca las tocaban. Intel dijo que las celdas se perdieron al copiar la tabla con un programa. En 2024, Ken Shirriff examinó el chip al microscopio y encontró 16 celdas vacías, de las que solo 5 causan errores. Él lo atribuye a un error matemático en los límites de la tabla.']}],
codigo:{t:'Comprobar una división con su inversa',p:['Tu ordenador divide bien, así que ponemos a mano el cociente que daba el Pentium. El resto delata el fallo sin conocer la respuesta correcta.'],
src:String.raw`a, b = 4195835, 3145727
correcto = a / b
pentium = 4195579 / 3145727        # el valor que devolvía el chip

for nombre, q in [("correcto", correcto), ("Pentium", pentium)]:
    resto = a - q * b
    print(nombre.ljust(9), f"{q:.8f}", " resto:", f"{abs(resto):.4f}")

error = abs(pentium - correcto) / correcto
print("Error relativo: 1 parte entre", int(1 / error))

def division_vigilada(a, b, q):
    resto = abs(a - q * b)
    return "sospechosa" if resto > 1e-6 * abs(a) else "aceptada"

print(division_vigilada(a, b, correcto), division_vigilada(a, b, pentium))
`,
observa:['Multiplicar es más barato que volver a dividir. Comprobar un resultado con la operación contraria sirve en muchos cálculos, y varios programas añadieron una prueba parecida como remedio temporal.']},
ejercicios:[
{p:'Si falla 1 de cada 9.000 millones de divisiones y un programa hace 1.000 divisiones por segundo, ¿cada cuántos días falla? Da un decimal.',r:104.2,tol:0.05,u:'días',pista:'Calcula los segundos y divide entre 86.400.',sol:['9.000.000 de segundos / 86.400 = 104,2 días. Un uso intensivo cambia mucho la conclusión.'],py:'print(9e9/1000/86400)'},
{p:'¿Y cuántas horas tarda en fallar, de media, si hace un millón de divisiones por segundo? Da un decimal.',r:2.5,tol:0.05,u:'horas',pista:'Son 9.000 segundos.',sol:['9.000 / 3.600 = 2,5 horas. Intel e IBM discrepaban sobre todo en cuántas divisiones hace una persona.'],py:'print(9e9/1e6/3600)'},
{p:'¿Qué resto deja 4.195.835 si se toma como cociente 4.195.579 / 3.145.727?',r:256,pista:'Multiplicar por el divisor cancela el denominador.',sol:['4.195.835 − 4.195.579 = 256. Debería ser cero.'],py:'print(4195835-4195579)'}],
informe:[
'Que el chip dividía mal es un hecho comprobable. Lo discutible es la frecuencia. Los 27.000 años de Intel suponían pocas divisiones al día y números repartidos al azar. IBM supuso otro uso y le salía un fallo cada pocos días. Las dos partes tenían intereses en el resultado.',
'Las hojas de cálculo no usan números al azar: abundan los precios y los valores casi enteros. Por eso el reparto de los datos pesa tanto como el número de operaciones.'],
cambios:[
['Comprobación formal','La industria empezó a demostrar matemáticamente partes de sus procesadores, porque probar todos los casos es imposible.'],
['Listas públicas de errores','Los fabricantes publican las erratas conocidas de cada modelo.'],
['Errores corregibles','Los procesadores posteriores admiten actualizar parte de su microcódigo. No sirve para todo, pero evita cambiar el chip en muchos casos.'],
['La confianza también cuenta','El gasto creció por la forma de responder. Pedir a la clientela que demostrara su necesidad enfadó más que el fallo.']],
respuesta:[
'Comunicarlo en junio, con ejemplos, una forma de comprobarlo y un remedio, habría costado menos que ser descubiertos. Quien hace cálculo científico necesita saberlo aunque sea una minoría.',
'Un cambio gratuito para quien lo pida no obliga a cambiar todos. La mayoría no lo solicita si confía en la explicación.',
'Es defendible priorizar a quienes más calculan. Lo que no se sostiene es decidir por ellos sin decirles que el fallo existe.'],
test:[
['¿Por qué no lo encontraron antes las pruebas al azar?',['Muy pocas combinaciones llegaban a las celdas vacías','No se probó la división','El fallo aparecía al calentarse el chip'],0,'Una prueba al azar encuentra mal lo que depende de casos muy concretos.'],
['¿Por qué Intel e IBM daban frecuencias tan distintas?',['Suponían usos y datos diferentes','Probaban procesadores distintos','Una de ellas dividía en decimal'],0,'La probabilidad por división no basta. Hay que saber cuántas se hacen y con qué números.'],
['¿Cómo se detecta el error sin conocer el cociente correcto?',['Multiplicando y mirando el resto','Repitiendo la división en el mismo chip','Contando las cifras del resultado'],0,'El mismo chip repetiría el mismo error. La operación contraria lo descubre.'],
['¿Qué empeoró la situación de Intel?',['Exigir que se justificara la necesidad del cambio','Corregir los procesadores nuevos','Publicar el fallo en mayo'],0,'En mayo no lo anunció. Las condiciones del cambio extendieron el enfado.']],
fichas:['06.03','02.10','29.05','04.02'],
fuentes:[['Ken Shirriff, el fallo visto en el silicio (en inglés)','https://righto.com/2024/12/this-die-photo-of-pentium-shows.html'],['Cleve Moler, revisión del caso','https://blogs.mathworks.com/cleve/?p=589'],['Wikipedia, con la cronología y sus referencias','https://en.wikipedia.org/wiki/Pentium_FDIV_bug']]
})
