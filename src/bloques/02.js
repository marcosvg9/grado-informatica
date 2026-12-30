// Bloque 02 · Matemáticas para informática
ampliar('02.01',{
minutos:60,
clave:'Una función asocia a cada entrada una sola salida. El logaritmo responde a una pregunta concreta: cuántas veces hay que multiplicar o dividir para llegar a un número. Por eso crece tan despacio y aparece en todos los algoritmos que parten datos.',
objetivos:['Reconocer el dominio de una función y componer dos funciones.','Comparar crecimientos lineales, cuadráticos y exponenciales.','Calcular logaritmos a mano y cambiar de base.','Usar logaritmos para saber cuántos bits, pasos o periodos hacen falta.'],
requiere:['01.03'],
abre:['02.06','12.02','12.03'],
desarrollo:[
{t:'Una entrada, una salida',p:[
'Un taxi cobra 3 euros de salida y 1,20 por kilómetro. Si sabes los kilómetros, sabes el precio. Escribimos f(x) = 3 + 1,2x y decimos que el precio es **función** de la distancia.',
'Lo esencial es que a cada entrada le corresponde exactamente una salida. Dos entradas distintas sí pueden compartirla: (−2)^{2} y 2^{2} son 4. El **dominio** es el conjunto de entradas permitidas. En el taxi no tienen sentido los kilómetros negativos, y en 1/x no se admite el cero.',
'Una función de un programa se parece, con un matiz. Si lee el reloj o un archivo, puede devolver cosas distintas con la misma entrada. Las que se comportan como en matemáticas se llaman funciones puras y las verás en [[10.06]].']},
{t:'Encadenar y deshacer',p:[
'**Componer** es usar la salida de una función como entrada de otra. Si g pasa millas a kilómetros y f calcula el precio, f(g(x)) es el precio a partir de las millas. El orden importa: primero se aplica la de dentro.',
'La **inversa** deshace el camino. Si el taxi ha costado 15 euros, los kilómetros son (15 − 3)/1,2 = 10. Solo hay inversa si dos entradas nunca dan la misma salida. Con x^{2} no podrías saber si venías de 2 o de −2, salvo que limites el dominio a los positivos.']},
{t:'Crecer sumando y crecer multiplicando',p:[
'En una función **lineal**, cada paso suma lo mismo. En una **exponencial**, cada paso multiplica por lo mismo. Al principio se parecen y después no tienen nada que ver.',
{tabla:{cab:['n','10n','n^{2}','2^{n}'],filas:[['5','50','25','32'],['10','100','100','1.024'],['20','200','400','1.048.576'],['30','300','900','1.073.741.824']]}},
'Una contraseña con una letra más no es un poco más difícil de adivinar: el número de posibilidades se multiplica por el tamaño del alfabeto.']},
{t:'El logaritmo: la pregunta inversa',p:[
'La exponencial responde a «si duplico 10 veces, ¿cuánto tengo?». El **logaritmo** responde a «¿cuántas veces tengo que duplicar para llegar a 1.024?». La respuesta es 10 y se escribe log_{2} 1.024 = 10.',
'También puede leerse al revés: cuántas veces puedes dividir 1.024 entre 2 hasta llegar a 1. Buscar una palabra en un diccionario abriendo siempre por la mitad de lo que queda usa ese número de pasos.',
{figura:faCurvas({titulo:'Comparación de una recta, una exponencial y un logaritmo en base dos',maxX:16,maxY:16,ejeX:'x',ejeY:'valor',curvas:[['2^x',x=>2**x,'#b4552d'],['x',x=>x,'#49645f'],['log₂ x',x=>x>=1?Math.log2(x):NaN,'#0e6e62']]}),pie:'La exponencial se sale enseguida. El logaritmo llega a 4 cuando x vale 16, y solo a 10 cuando x vale 1.024.'},
'Hay tres bases habituales. La base 2 aparece al partir por la mitad y al contar bits. La base 10 cuenta órdenes de magnitud. La base e ≈ 2,718, el logaritmo natural o ln, simplifica las derivadas de [[02.07]].']},
{t:'Las reglas que ahorran cuentas',p:[
'Como el logaritmo cuenta multiplicaciones, convierte productos en sumas. Para llegar a 8 × 4 desde 1 duplicas 3 veces y luego 2 más: log_{2} 32 = 3 + 2 = 5.',
'Y como una potencia es una multiplicación repetida, el exponente sale fuera: log_{2} 8^{5} = 5 · 3 = 15.',
'Cambiar de base solo multiplica por una constante. log_{2} x es siempre unas 3,32 veces log_{10} x. De ahí que en [[12.02]] se escriba O(log n) sin decir la base.',
{nota:'El logaritmo de un producto es una suma, pero el logaritmo de una suma no se puede separar. log(a + b) no es log a + log b.'}]}
],
formal:[
{n:'Función',f:'f: A → B, a cada x de A le corresponde un único f(x) de B',d:'A es el dominio. El conjunto de salidas que realmente aparecen es la imagen.'},
{n:'Composición',f:'(f ∘ g)(x) = f(g(x))',d:'Primero actúa g. En general, f ∘ g y g ∘ f son distintas.'},
{n:'Logaritmo',f:'log_{b} x = y ⇔ b^{y} = x',d:'Con b > 0, b ≠ 1 y x > 0. No existe el logaritmo real de cero ni de un número negativo.'},
{n:'Propiedades',f:'log(xy) = log x + log y; log(x/y) = log x − log y; log(x^{k}) = k · log x',d:'Valen en cualquier base, con x e y positivos.'},
{n:'Cambio de base',f:'log_{b} x = log_{c} x / log_{c} b',d:'Permite calcular cualquier logaritmo con los que trae la calculadora.'}],
ejemplo:{t:'¿Cuándo se llena el disco?',p:[
'Una base de datos ocupa 50 GB y crece un 20 % cada mes. El disco es de 500 GB. ¿Cuántos meses quedan?',
{pasos:[['Plantear','Cada mes se multiplica por 1,2. Tras n meses hay 50 · 1,2^{n}.'],['Igualar','50 · 1,2^{n} = 500, es decir, 1,2^{n} = 10.'],['Usar el logaritmo','n = log_{1,2} 10 = ln 10 / ln 1,2 = 2,3026 / 0,1823 ≈ 12,63.']]},
'Comprueba el resultado con la tabla.'],
traza:{cab:['Mes','Factor 1,2^{n}','Ocupado'],filas:[['0','1','50 GB'],['4','2,07','103,7 GB'],['8','4,30','215,0 GB'],['12','8,92','445,8 GB'],['13','10,70','535,0 GB']]},
fin:['Al final del mes 12 todavía cabe y en el 13 ya no. Quien hubiera calculado de forma lineal, 10 GB al mes, habría esperado 45 meses.','Dato útil: 50 GB tardan unos 4 meses en duplicarse, porque ln 2 / ln 1,2 ≈ 3,8. Duplicar el disco solo daría 4 meses más.']},
codigo:[{t:'Contar divisiones y compararlas con el logaritmo',p:['La función divide entre 2 hasta llegar a 1 y cuenta los pasos. Al lado aparece el logaritmo que da la biblioteca.'],
src:String.raw`import math

def divisiones(n):
    pasos = 0
    while n > 1:
        n = n // 2
        pasos += 1
    return pasos

print("          n  pasos   log2(n)")
for n in [8, 1000, 1024, 1000000, 8000000000]:
    print(f"{n:>11} {divisiones(n):>6} {math.log(n) / math.log(2):>9.3f}")

def periodos(inicio, meta, factor):
    return math.log(meta / inicio) / math.log(factor)

print(f"Disco lleno en {periodos(50, 500, 1.2):.2f} meses")
print(f"Se duplica cada {periodos(1, 2, 1.2):.2f} meses")`,
observa:['Con ocho mil millones, más o menos la población mundial, bastan 32 divisiones. Los pasos coinciden con la parte entera del logaritmo.','Python tiene `math.log2`, más exacto para potencias de dos. Aquí se usa el cambio de base para que lo veas funcionar.']}],
ejercicios:[
{p:'Calcula log_{2} 4.096.',r:12,u:'',pista:'2^{10} = 1.024. ¿Cuántas veces más hay que duplicar?',sol:'1.024 × 4 = 4.096, así que son 10 + 2 = 12.',py:'import math\nprint(round(math.log2(4096)))'},
{p:'Con f(x) = 3 + 1,2x y g(x) = 1,6x, calcula f(g(5)).',r:12.6,tol:0.01,u:'',pista:'Empieza por la función de dentro.',sol:'g(5) = 8 y f(8) = 3 + 9,6 = 12,6. Al revés, g(f(5)) = 1,6 · 9 = 14,4: el orden importa.',py:'print(3+1.2*(1.6*5))'},
{p:'Una cantidad crece un 7 % cada año. ¿Cuántos años tarda en duplicarse? Redondea a un decimal.',r:10.2,tol:0.06,u:'años',pista:'Resuelve 1,07^{n} = 2.',sol:'n = ln 2 / ln 1,07 = 0,6931 / 0,0677 ≈ 10,2. Con un crecimiento lineal del 7 % harían falta 14,3 años.',py:'import math\nprint(math.log(2)/math.log(1.07))'},
{p:'Si log_{10} a = 2 y log_{10} b = 3, ¿cuánto vale log_{10}(a^{2} · b)?',r:7,u:'',pista:'El producto se convierte en suma y el exponente sale fuera.',sol:'2 · 2 + 3 = 7. Comprobación: a = 100 y b = 1.000, y 10.000 × 1.000 = 10^{7}.',py:'print(len(str(100**2*1000))-1)'}],
reto:{t:'Logaritmo entero sin biblioteca',p:['Escribe `log_entero(n, b)`. Devuelve el mayor k tal que b^{k} ≤ n, usando solo enteros. Si n es menor que 1 o b es menor que 2, devuelve `None`. No uses `math`.'],
plantilla:String.raw`def log_entero(n, b):
    # Multiplica por b mientras no te pases de n
    pass`,
solucion:String.raw`def log_entero(n, b):
    if n < 1 or b < 2:
        return None
    k, potencia = 0, 1
    while potencia * b <= n:
        potencia *= b
        k += 1
    return k`,
casos:[['log_entero(1024, 2)','10'],['log_entero(1023, 2)','9'],['log_entero(1, 10)','0'],['log_entero(1000, 10)','3'],['log_entero(0, 2)','None'],['log_entero(5, 1)','None'],['log_entero(3 ** 40, 3)','40']],
comentario:'Trabajar con enteros evita un fallo real: `math.log(1000, 10)` da en muchos equipos 2,9999999999999996, y al quedarse con la parte entera saldría 2.'},
practica:['Cuando veas un algoritmo con coste log n, piensa en partir por la mitad. Los índices de las bases de datos funcionan así: pasar de un millón a mil millones de filas añade unos pocos pasos, no mil veces más trabajo.','Las gráficas con escala logarítmica dedican el mismo espacio a cada multiplicación por diez. Un crecimiento exponencial se ve como una recta. Mira siempre la escala del eje antes de comparar alturas.','Los programas que multiplican muchas probabilidades pequeñas suman sus logaritmos. Así evitan que el resultado se redondee a cero. Lo verás en los modelos de [[21.09]].'],
errores:[
['Separar el logaritmo de una suma','log(100 + 100) = log 200 ≈ 2,3, y log 100 + log 100 = 4. La regla de la suma vale para el producto de dentro.'],
['Calcular un crecimiento porcentual sumando','Un 20 % mensual durante 12 meses no es un 240 %. Es multiplicar por 1,2 doce veces, casi 9.'],
['Confundir n^{2} con 2^{n}','En la primera la base crece y el exponente es fijo. En la segunda crece el exponente, y eso lo cambia todo.'],
['Olvidar el dominio','Pedir el logaritmo de 0 da un error. Si tus datos pueden contener ceros, decide antes qué hacer con ellos.']],
test:[
['¿Cuánto vale log_{2} 1?',['0','1','No existe'],0,'Hacen falta cero duplicaciones para llegar a 1 desde 1.'],
['¿Qué función no tiene inversa si admite todos los números reales?',['3x + 1','x^{2}','x − 5'],1,'2 y −2 dan el mismo resultado, así que no se puede volver atrás.'],
['Una lista pasa de mil a un millón de elementos. ¿Qué hace su logaritmo en base 2?',['Se multiplica por mil','Se duplica más o menos','No cambia'],1,'Pasa de unos 10 a unos 20, porque un millón es mil por mil.'],
['f(x) = x + 1 y g(x) = 2x. ¿Cuánto es f(g(3))?',['8','7','6'],1,'Primero g(3) = 6 y luego 6 + 1 = 7. El 8 sale si las aplicas al revés.'],
['¿Qué ocurre al cambiar la base de un logaritmo?',['Se multiplica por una constante','Cambia el dominio','Pasa a crecer más deprisa que una recta'],0,'Por eso, al estudiar crecimientos, la base no importa.']],
fuentes:[['OpenStax · Cálculo volumen 1, funciones: conceptos clave','https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/1-conceptos-clave'],['Wikipedia · Logaritmo','https://es.wikipedia.org/wiki/Logaritmo'],['Python · Módulo math (inglés)','https://docs.python.org/3/library/math.html']]
})

ampliar('02.02',{
minutos:60,
clave:'Un vector es una lista de números con un significado geométrico: una flecha con dirección y longitud. El producto escalar mide cuánto apuntan dos flechas hacia el mismo lado, y con eso se comparan textos, gustos o imágenes.',
objetivos:['Sumar vectores, multiplicarlos por un número e interpretar el resultado.','Calcular longitudes y distancias.','Usar el producto escalar para hallar ángulos y comprobar perpendicularidad.','Decidir entre distancia y similitud del coseno.'],
requiere:['02.01'],
abre:['02.03','22.01','21.04'],
desarrollo:[
{t:'Flechas y listas',p:[
'Un dron se mueve 3 metros al este y 4 al norte. Puedes dibujar una flecha o escribir (3, 4). Las dos cosas describen el mismo **vector**. La flecha ayuda a imaginar y la lista ayuda a calcular.',
'Un vector no dice dónde empieza. «3 al este y 4 al norte» es el mismo desplazamiento en Madrid que en Lima. Un **punto** indica una posición y un vector indica cómo ir de una a otra. Si A = (1, 2) y B = (4, 6), el vector de A a B es B − A = (3, 4).',
'Con más de tres números ya no se puede dibujar, pero las cuentas son iguales. Un cliente descrito por edad, compras y visitas es un vector de tres componentes. Un texto puede convertirse en uno de mil.']},
{t:'Sumar y escalar',p:[
'Sumar vectores es hacer un desplazamiento detrás de otro: (3, 4) + (1, −2) = (4, 2). Se suma componente a componente.',
'Multiplicar por un número, un **escalar**, estira o encoge la flecha. 2 · (3, 4) = (6, 8) apunta igual y mide el doble. Un factor negativo le da la vuelta.',
'Con esas dos operaciones se construye casi todo. Un personaje de un juego en la posición p y con velocidad v estará, tras t segundos, en p + t · v.']},
{t:'Longitud y distancia',p:[
'La longitud de (3, 4) sale del teorema de Pitágoras: raíz de 9 + 16 = 25, que es 5. Se llama **norma** y se escribe ‖v‖. En más dimensiones se suman más cuadrados.',
'La **distancia** entre dos puntos es la norma de su diferencia. Es la base para decidir qué cliente se parece más a otro o qué enemigo está más cerca.',
'Dividir un vector entre su norma da un vector **unitario**, de longitud 1: (0,6; 0,8). Conserva la dirección y olvida el tamaño.']},
{t:'El producto escalar',p:[
'El **producto escalar** multiplica componente a componente y suma. (3, 4) · (2, 1) = 6 + 4 = 10. El resultado es un número, no un vector.',
'Su significado está en el signo. Positivo: las flechas apuntan más o menos hacia el mismo lado. Cero: son **perpendiculares**. Negativo: apuntan a lados contrarios.',
{figura:`<svg viewBox="0 0 560 210" role="img" aria-label="Tres parejas de flechas: ángulo agudo, recto y obtuso">${[[90,60,'positivo'],[280,90,'cero'],[470,130,'negativo']].map(([x,g,t])=>{const f=(a,c)=>{const r=a*Math.PI/180,X=x+75*Math.cos(r),Y=140-75*Math.sin(r),u=Math.cos(r),v=-Math.sin(r);return `<line x1="${x}" y1="140" x2="${(X-u*8).toFixed(1)}" y2="${(Y-v*8).toFixed(1)}" stroke="${c}" stroke-width="4"/><path fill="${c}" d="M${X.toFixed(1)} ${Y.toFixed(1)}L${(X-u*14-v*6).toFixed(1)} ${(Y-v*14+u*6).toFixed(1)}L${(X-u*14+v*6).toFixed(1)} ${(Y-v*14-u*6).toFixed(1)}Z"/>`};return f(0,'#8fa8a0')+f(g,'#0e6e62')+`<text x="${x+10}" y="180" text-anchor="middle" fill="#10312b">${t}</text>`}).join('')}</svg>`,pie:'Signo del producto escalar según el ángulo: menor de 90°, justo 90° y mayor de 90°.'},
'Si además divides entre las dos longitudes, obtienes el **coseno** del ángulo. Va de −1 a 1 y no depende del tamaño de los vectores.']},
{t:'¿Distancia o coseno?',p:[
'Dos personas puntúan películas. Una da (1, 2, 1) y la otra (2, 4, 2). La distancia dice que son diferentes. El coseno vale 1: tienen los mismos gustos y una puntúa más alto.',
'Usa la distancia cuando la magnitud importa, como en un mapa. Usa el coseno cuando interesa la proporción, como al comparar un texto corto y otro largo sobre el mismo tema.',
{nota:'Antes de medir distancias, revisa las unidades. Si una componente son euros, con valores de miles, y otra son años, con valores de decenas, los euros decidirán todo. Suele hacer falta poner las variables en una escala común.'}]}
],
formal:[
{n:'Suma y escalado',f:'(u + v)_{i} = u_{i} + v_{i}; (k · u)_{i} = k · u_{i}',d:'Solo se pueden sumar vectores con el mismo número de componentes.'},
{n:'Norma euclídea',f:'‖v‖ = √(v_{1}^{2} + v_{2}^{2} + … + v_{n}^{2})',d:'Siempre es mayor o igual que cero. Solo vale cero para el vector nulo.'},
{n:'Producto escalar',f:'u · v = u_{1}v_{1} + … + u_{n}v_{n} = ‖u‖ ‖v‖ cos θ',d:'θ es el ángulo entre los dos. Se cumple v · v = ‖v‖^{2}.'},
{n:'Similitud del coseno',f:'cos θ = (u · v) / (‖u‖ ‖v‖)',d:'No está definida si alguno de los dos es el vector nulo.'},
{n:'Proyección',f:'proy_{v} u = ((u · v) / (v · v)) · v',d:'La sombra de u sobre la recta que marca v. Sirve para separar un movimiento en dos partes.'}],
ejemplo:{t:'¿A quién se parece más Ana?',p:[
'Tres personas puntúan cuánto escuchan rock, jazz y pop, de 0 a 5. Ana: (4, 0, 3). Leo: (2, 0, 1). Eva: (3, 4, 2). Compara con las dos medidas.',
{pasos:[['Normas','‖Ana‖ = √25 = 5. ‖Leo‖ = √5 ≈ 2,236. ‖Eva‖ = √29 ≈ 5,385.'],['Productos','Ana · Leo = 8 + 0 + 3 = 11. Ana · Eva = 12 + 0 + 6 = 18.'],['Diferencias','Ana − Leo = (2, 0, 2). Ana − Eva = (1, −4, 1).']]}],
traza:{cab:['Pareja','Producto escalar','Coseno','Distancia'],filas:[['Ana y Leo','11','11 / (5 · 2,236) ≈ 0,984','√8 ≈ 2,83'],['Ana y Eva','18','18 / (5 · 5,385) ≈ 0,669','√18 ≈ 4,24']]},
fin:['Las dos medidas eligen a Leo. Pero mira el producto escalar solo: es mayor con Eva. No significa que se parezcan más, sino que Eva escucha mucho de todo. Por eso se divide entre las normas.','Que coincidan distancia y coseno depende de los datos. En el reto puedes buscar un caso en que no lo hagan.']},
codigo:[{t:'Las operaciones, desde cero',p:['Los vectores son listas de Python. El programa busca a la persona más parecida con cada medida.'],
src:String.raw`import math

def escalar(u, v):
    return sum(a * b for a, b in zip(u, v))

def norma(v):
    return math.sqrt(escalar(v, v))

def distancia(u, v):
    return norma([a - b for a, b in zip(u, v)])

def coseno(u, v):
    return escalar(u, v) / (norma(u) * norma(v))

ana = [4, 0, 3]
otros = {"Leo": [2, 0, 1], "Eva": [3, 4, 2], "Iris": [1, 0, 0.75]}

print("       distancia  coseno  ángulo")
for nombre, v in otros.items():
    c = coseno(ana, v)
    grados = math.degrees(math.acos(min(1, c)))
    print(f"{nombre:<6} {distancia(ana, v):>9.2f} {c:>7.3f} {grados:>6.1f}°")

print("Perpendiculares:", escalar([3, 4], [-4, 3]) == 0)`,
observa:['Iris escucha poca música, pero en la misma proporción que Ana. El coseno la pone primera y la distancia la aleja más que a Leo.','El `min(1, c)` protege de un redondeo: el coseno puede salir 1,0000000000000002 y `acos` daría un error.']}],
ejercicios:[
{p:'¿Cuál es la norma de (2, 3, 6)?',r:7,u:'',pista:'Suma los cuadrados y saca la raíz.',sol:'4 + 9 + 36 = 49, y √49 = 7.',py:'print((4+9+36)**.5)'},
{p:'¿Qué valor de k hace perpendiculares a (k, 2) y (3, −6)?',r:4,u:'',pista:'El producto escalar tiene que ser cero.',sol:'3k − 12 = 0, luego k = 4.',py:'print([k for k in range(-20,20) if 3*k-12==0][0])'},
{p:'Un personaje está en (10, 5) y se mueve con velocidad (−2, 3) por segundo. ¿A qué distancia del origen (0, 0) está a los 3 segundos? Redondea a dos decimales.',r:14.56,tol:0.01,u:'',pista:'Calcula primero la posición nueva.',sol:'Posición: (10 − 6, 5 + 9) = (4, 14). Distancia: √(16 + 196) = √212 ≈ 14,56.',py:'print((4**2+14**2)**.5)'}],
reto:{t:'El vecino más parecido',p:['Escribe `mas_parecido(objetivo, otros)`. `otros` es un diccionario de nombre a vector. Devuelve el nombre con mayor similitud del coseno. Ignora los vectores nulos. Si no queda ninguno, o el objetivo es nulo, devuelve `None`.'],
plantilla:String.raw`import math

def coseno(u, v):
    # Devuelve None si alguno es el vector nulo
    pass

def mas_parecido(objetivo, otros):
    pass`,
solucion:String.raw`import math

def coseno(u, v):
    nu = math.sqrt(sum(a * a for a in u))
    nv = math.sqrt(sum(b * b for b in v))
    if nu == 0 or nv == 0:
        return None
    return sum(a * b for a, b in zip(u, v)) / (nu * nv)

def mas_parecido(objetivo, otros):
    mejor, valor = None, None
    for nombre, v in otros.items():
        c = coseno(objetivo, v)
        if c is not None and (valor is None or c > valor):
            mejor, valor = nombre, c
    return mejor`,
casos:[['mas_parecido([1, 0], {"a": [0, 5], "b": [9, 1]})','"b"'],['mas_parecido([1, 1], {"lejos": [50, 51], "cerca": [1, 0]})','"lejos"'],['mas_parecido([1, 2], {"cero": [0, 0]})','None'],['mas_parecido([0, 0], {"a": [1, 1]})','None'],['mas_parecido([1, 0], {"opuesto": [-1, 0], "recto": [0, 1]})','"recto"']],
comentario:'En el segundo caso, el vector (50, 51) está muchísimo más lejos y aun así gana, porque apunta casi en la misma dirección. Con distancia habría ganado el otro.'},
practica:['Los buscadores semánticos convierten cada texto en un vector de cientos de componentes, de modo que textos parecidos queden cerca. Buscar consiste en encontrar los vectores con mayor coseno respecto a la pregunta. Lo usarás en [[21.09]].','En gráficos, el producto escalar entre la luz y la perpendicular a una superficie dice cuánto se ilumina. Es una línea de código que se ejecuta millones de veces por imagen.','Si solo comparas distancias entre sí, puedes ahorrarte la raíz cuadrada. El menor cuadrado corresponde a la menor distancia.'],
errores:[
['Sumar vectores de tamaños distintos','En Python, `zip` corta en silencio al más corto y da un resultado falso. Comprueba las longitudes si los datos vienen de fuera.'],
['Esperar un vector del producto escalar','El resultado es un único número. Multiplicar componente a componente sin sumar es otra operación.'],
['Sumar las normas','La norma de una suma no es la suma de las normas. Andar 3 al este y 4 al norte son 7 pasos, y te alejas solo 5.'],
['Mezclar escalas','Edad e ingresos en la misma distancia hacen que solo cuenten los ingresos.']],
test:[
['¿Qué vector va de A = (2, 1) a B = (5, 5)?',['(7, 6)','(3, 4)','(−3, −4)'],1,'Se resta el origen al destino. (−3, −4) es el camino de vuelta.'],
['El producto escalar de dos vectores no nulos es 0. ¿Qué sabes?',['Son perpendiculares','Son iguales','Tienen la misma norma'],0,'El coseno del ángulo es 0, y eso ocurre a 90°.'],
['¿Cuánto vale el coseno entre v y 3v, con v no nulo?',['3','1','Depende de v'],1,'Apuntan en la misma dirección. El tamaño se cancela al dividir.'],
['¿Qué medida usarías para el repartidor más cercano a un restaurante?',['La similitud del coseno','La distancia','El producto escalar'],1,'Importa la separación real, no la dirección desde un origen arbitrario.'],
['¿Cuál es la norma de −2v si ‖v‖ = 5?',['10','−10','7'],0,'La longitud se multiplica por el valor absoluto del factor. Una norma nunca es negativa.']],
fuentes:[['Interactive Linear Algebra · Vectors (inglés)','https://textbooks.math.gatech.edu/ila/vectors.html'],['OpenStax · Cálculo volumen 3, vectores en el plano','https://openstax.org/books/c%C3%A1lculo-volumen-3/pages/2-1-vectores-en-el-plano'],['Wikipedia · Producto escalar','https://es.wikipedia.org/wiki/Producto_escalar']]
})

ampliar('02.03',{
minutos:65,
clave:'Una matriz es una tabla de números que también es una máquina: recibe un vector y devuelve otro. Multiplicar matrices es encadenar esas máquinas, y por eso el orden importa.',
objetivos:['Comprobar si dos matrices se pueden multiplicar y qué tamaño sale.','Calcular un producto a mano y explicar cada celda.','Interpretar un producto como totales de una tabla.','Contar las operaciones de un producto y elegir el orden más barato.'],
requiere:['02.02'],
abre:['02.04','02.05','21.05'],
desarrollo:[
{t:'Una tabla con filas y columnas',p:[
'Dos tiendas venden pan, leche y café. Las ventas de un día caben en una tabla con una fila por tienda y una columna por producto. Quita los rótulos y queda una **matriz** de 2 × 3: dos filas y tres columnas.',
{codigo:`        pan  leche  café
norte    10      5     2
sur       4      8     3`},
'El tamaño se dice siempre en el orden filas por columnas. El elemento a_{ij} está en la fila i y la columna j. En matemáticas se cuenta desde 1 y en Python desde 0.',
'Las matrices del mismo tamaño se suman celda a celda, como quien junta las ventas de dos días. Multiplicar por un número multiplica todas las celdas.']},
{t:'Matriz por vector: muchos productos escalares',p:[
'El pan cuesta 1 euro, la leche 2 y el café 5. ¿Cuánto ha ingresado cada tienda? Para la del norte: 10 · 1 + 5 · 2 + 2 · 5 = 30. Para la del sur: 4 · 1 + 8 · 2 + 3 · 5 = 35.',
'Acabas de multiplicar una matriz por un vector. Cada resultado es el producto escalar de una fila por el vector. Entra un vector de tres precios y sale uno de dos totales.']},
{t:'Matriz por matriz',p:[
'Si ahora hay dos listas de precios, la normal y la de socio, las pones en dos columnas y repites el cálculo con cada una. Eso es el **producto de matrices**: la celda (i, j) es la fila i de la primera por la columna j de la segunda.',
'Las columnas de la primera deben coincidir con las filas de la segunda. Una de 2 × **3** por una de **3** × 2 da una de 2 × 2. Los números de dentro tienen que ser iguales y desaparecen. Los de fuera dan el tamaño del resultado.']},
{t:'El orden importa',p:[
'Con números, 3 × 5 = 5 × 3. Con matrices no. A veces una de las dos multiplicaciones ni siquiera se puede hacer, y cuando las dos existen suelen dar resultados distintos.',
'Tiene sentido si piensas en acciones: girar y después avanzar no te deja en el mismo sitio que avanzar y después girar.',
'Lo que sí se mantiene es la asociatividad: (AB)C = A(BC). Puedes elegir por dónde empezar, y esa elección puede ahorrar mucho trabajo.']},
{t:'Matrices especiales',p:[
{lista:['La **identidad** I tiene unos en la diagonal y ceros fuera. Multiplicar por ella no cambia nada.','La **traspuesta** A^{T} cambia filas por columnas. La tabla de tiendas por productos pasa a ser de productos por tiendas.','La **inversa** A^{−1} deshace lo que hace A. Solo la tienen algunas matrices cuadradas.','Una matriz **dispersa** tiene casi todo ceros. Guardar solo los demás ahorra memoria y tiempo.']},
'La relación de amistad en una red social con un millón de personas sería una matriz de un billón de celdas. Como cada persona conoce a unos cientos, casi todas son cero y nadie la guarda entera.']}
],
formal:[
{n:'Producto matriz por vector',f:'(Ax)_{i} = Σ_{j} a_{ij} · x_{j}',d:'A es de m × n, x tiene n componentes y el resultado tiene m.'},
{n:'Producto de matrices',f:'(AB)_{ij} = Σ_{k} a_{ik} · b_{kj}',d:'A de m × n por B de n × p da una matriz de m × p.'},
{n:'Coste del producto directo',f:'m · n · p multiplicaciones',d:'Hay m · p celdas y cada una necesita n. Para dos matrices cuadradas de lado n son n^{3}.'},
{n:'Propiedades',f:'(AB)C = A(BC); A(B + C) = AB + AC; (AB)^{T} = B^{T}A^{T}',d:'En general AB ≠ BA. Al trasponer un producto, el orden se invierte.'},
{n:'Inversa',f:'A · A^{−1} = A^{−1} · A = I',d:'Si existe, es única. Una matriz sin inversa se llama singular.'}],
ejemplo:{t:'Ingresos con dos tarifas',p:[
'La matriz A son las ventas y la matriz B los precios, con la tarifa normal en la primera columna y la de socio en la segunda.',
{codigo:`A = | 10  5  2 |      B = | 1  1 |
    |  4  8  3 |          | 2  1 |
                          | 5  4 |`},
'A es de 2 × 3 y B de 3 × 2. El resultado será de 2 × 2: tiendas por tarifas.'],
traza:{cab:['Celda','Fila por columna','Resultado','Qué es'],filas:[['(1, 1)','10 · 1 + 5 · 2 + 2 · 5','30','Norte, tarifa normal'],['(1, 2)','10 · 1 + 5 · 1 + 2 · 4','23','Norte, tarifa de socio'],['(2, 1)','4 · 1 + 8 · 2 + 3 · 5','35','Sur, tarifa normal'],['(2, 2)','4 · 1 + 8 · 1 + 3 · 4','24','Sur, tarifa de socio']]},
fin:['El producto BA también se puede calcular: es de 3 × 3. Pero sumaría cosas sin sentido, precios de un producto por ventas de otro. Que los tamaños encajen no garantiza que la cuenta signifique algo.','Un truco para no equivocarse: escribe las etiquetas de cada lado. (tiendas × productos) por (productos × tarifas) da (tiendas × tarifas).']},
codigo:[{t:'Producto de matrices y coste según el orden',p:['La función comprueba los tamaños antes de multiplicar. Después, el programa cuenta operaciones para dos maneras de calcular ABx.'],
src:String.raw`def producto(A, B):
    if len(A[0]) != len(B):
        raise ValueError("los tamaños no encajan")
    filas, comun, columnas = len(A), len(B), len(B[0])
    return [[sum(A[i][k] * B[k][j] for k in range(comun))
             for j in range(columnas)]
            for i in range(filas)]

ventas = [[10, 5, 2], [4, 8, 3]]
precios = [[1, 1], [2, 1], [5, 4]]
print("ingresos:", producto(ventas, precios))

girar = [[0, -1], [1, 0]]
estirar = [[2, 0], [0, 1]]
print("girar tras estirar:", producto(girar, estirar))
print("estirar tras girar:", producto(estirar, girar))

try:
    producto(ventas, ventas)
except ValueError as e:
    print("2x3 por 2x3:", e)

# A y B de n x n, x de n x 1
n = 100
print("(AB)x:", n * n * n + n * n, "multiplicaciones")
print("A(Bx):", n * n + n * n, "multiplicaciones")`,
observa:['Las dos formas de calcular ABx dan el mismo vector. Una hace más de un millón de multiplicaciones y la otra, veinte mil. Solo has movido un paréntesis.']}],
ejercicios:[
{p:'A es de 4 × 6 y B de 6 × 3. ¿Cuántas celdas tiene AB?',r:12,u:'celdas',pista:'Quédate con los números de fuera.',sol:'AB es de 4 × 3, con 12 celdas. Calcularlo cuesta 4 · 6 · 3 = 72 multiplicaciones.',py:'print(4*3)'},
{p:'La fila de A es (2, −1, 3) y la columna de B es (4, 5, 1). ¿Qué valor tiene la celda correspondiente de AB?',r:6,u:'',pista:'Es un producto escalar.',sol:'8 − 5 + 3 = 6.',py:'print(2*4-5+3)'},
{p:'A es de 10 × 100, B de 100 × 5 y C de 5 × 50. ¿Cuántas multiplicaciones necesita (AB)C?',r:7500,u:'multiplicaciones',pista:'Suma el coste de AB, de tamaño 10 × 5, y el de multiplicar ese resultado por C.',sol:'AB cuesta 10 · 100 · 5 = 5.000. Después, 10 · 5 · 50 = 2.500. Total: 7.500. Si empiezas por BC son 25.000 + 50.000 = 75.000, diez veces más.',py:'print(10*100*5+10*5*50)'}],
reto:{t:'Producto con matrices dispersas',p:['Una matriz dispersa se guarda como un diccionario `{(fila, columna): valor}` solo con los valores distintos de cero. Escribe `por_vector(M, x, filas)`, que devuelve la lista con el producto de la matriz por el vector `x`. `filas` es el número de filas.'],
plantilla:String.raw`def por_vector(M, x, filas):
    y = [0] * filas
    # Recorre solo las celdas guardadas
    return None`,
solucion:String.raw`def por_vector(M, x, filas):
    y = [0] * filas
    for (i, j), valor in M.items():
        y[i] += valor * x[j]
    return y`,
casos:[['por_vector({(0, 0): 10, (0, 1): 5, (1, 1): 8}, [1, 2], 2)','[20, 16]'],['por_vector({}, [1, 2, 3], 2)','[0, 0]'],['por_vector({(2, 0): 7}, [3], 3)','[0, 0, 21]'],['por_vector({(0, 0): 1, (0, 1): -1}, [5, 5], 1)','[0]'],['por_vector({(0, 99999): 2}, list(range(100000)), 1)','[199998]']],
comentario:'El coste es proporcional al número de celdas guardadas, no a filas por columnas. En el último caso solo hace una multiplicación aunque el vector tenga cien mil componentes.'},
practica:['En Python se usa NumPy: `A @ B` hace el producto y es muchísimo más rápido que los bucles, porque llama a código compilado que aprovecha la caché y las instrucciones vectoriales. Escríbelo a mano una vez para entenderlo y después usa la biblioteca.','Una capa de una red neuronal multiplica una matriz de pesos por un vector de entrada. Los errores más frecuentes al montarlas son de tamaños. Imprimir las dimensiones de cada matriz resuelve la mayoría.','No confundas `A * B` con `A @ B` en NumPy. El primero multiplica celda a celda y no da error si los tamaños coinciden.'],
errores:[
['Multiplicar celda a celda','Es otra operación. El producto de matrices combina filas con columnas.'],
['Cambiar el orden sin darse cuenta','AB y BA suelen ser distintas. En una cadena de transformaciones, la que está más cerca del vector actúa primero.'],
['Confundir filas con columnas','El tamaño 2 × 3 son dos filas. En Python, `A[i][j]` usa la fila primero.'],
['Calcular la inversa para resolver un sistema','Se puede, pero cuesta más y pierde más precisión que la eliminación de [[02.04]].']],
test:[
['¿Se puede multiplicar una matriz de 3 × 4 por otra de 3 × 4?',['Sí, y da 3 × 4','No','Sí, y da 4 × 4'],1,'Las 4 columnas de la primera no coinciden con las 3 filas de la segunda.'],
['¿Qué hace la matriz identidad?',['Deja igual lo que multiplica','Pone a cero lo que está fuera de la diagonal','Cambia filas por columnas'],0,'Hace el papel del 1 en la multiplicación.'],
['¿Cuántas multiplicaciones hace el producto directo de dos matrices de 10 × 10?',['100','200','1.000'],2,'Son 100 celdas y cada una necesita 10 multiplicaciones.'],
['En ABx, ¿qué matriz actúa primero sobre x?',['A','B','Da igual'],1,'B es la que está pegada al vector. A recibe el resultado.'],
['¿Cuándo conviene guardar una matriz como dispersa?',['Cuando casi todas las celdas son cero','Cuando tiene tantas filas como columnas','Cuando se puede calcular su inversa'],0,'Se ahorra la memoria y el trabajo de los ceros. Si hay pocos ceros, guardar las posiciones sale más caro.']],
fuentes:[['Interactive Linear Algebra · Matrix Multiplication (inglés)','https://textbooks.math.gatech.edu/ila/matrix-multiplication.html'],['Wikipedia · Multiplicación de matrices','https://es.wikipedia.org/wiki/Multiplicaci%C3%B3n_de_matrices']]
})

ampliar('02.04',{
minutos:65,
clave:'Un sistema lineal busca valores que cumplan varias condiciones a la vez. La eliminación de Gauss va quitando incógnitas hasta dejar una ecuación que se resuelve sola. Por el camino descubres si hay una solución, ninguna o infinitas.',
objetivos:['Traducir un enunciado a ecuaciones y a una matriz ampliada.','Resolver un sistema por eliminación y sustitución hacia atrás.','Reconocer sistemas sin solución y con infinitas.','Explicar por qué conviene elegir el pivote más grande.'],
requiere:['02.03'],
abre:['02.05','02.10','04.09'],
desarrollo:[
{t:'Varias condiciones a la vez',p:[
'Dos cafés y un bollo cuestan 5 euros. Un café y tres bollos cuestan 7,50. ¿Cuánto vale cada cosa? Ninguna de las dos frases basta por separado. Juntas, sí.',
'Con c para el café y b para el bollo: 2c + b = 5 y c + 3b = 7,5. Es un **sistema lineal**: las incógnitas solo se multiplican por números y se suman. No hay cuadrados ni productos entre incógnitas.',
'Cada ecuación con dos incógnitas es una recta en el plano. Resolver el sistema es buscar el punto donde se cortan.']},
{t:'Tres finales posibles',p:[
{figura:`<svg viewBox="0 0 560 190" role="img" aria-label="Dos rectas que se cortan, dos paralelas y dos coincidentes">${[['una solución','M30 130L160 40M30 50L160 120'],['ninguna','M220 120L340 50M230 145L350 75'],['infinitas','M410 130L530 45']].map(([t,d],i)=>`<path d="${d}" fill="none" stroke="#0e6e62" stroke-width="${i===2?7:3}"/><text x="${95+i*188}" y="178" text-anchor="middle" fill="#10312b">${t}</text>`).join('')}<path d="M410 130L530 45" stroke="#b4edcf" stroke-width="2"/></svg>`,pie:'Se cortan, son paralelas o son la misma recta.'},
'Si dos ecuaciones se contradicen, como x + y = 3 y x + y = 5, no hay solución. Si una repite lo que dice la otra, como x + y = 3 y 2x + 2y = 6, sobran respuestas: falta información.',
'Con cien incógnitas pasa lo mismo. Nunca hay exactamente dos soluciones: si hay más de una, hay infinitas.']},
{t:'Eliminación de Gauss',p:[
'El método se apoya en algo sencillo. Si dos ecuaciones son ciertas, también lo es su suma, y puedes multiplicar una por un número antes de sumarla. Se elige el número que haga desaparecer una incógnita.',
'Se escriben solo los coeficientes, con el término independiente al final, en una **matriz ampliada**. Hay tres operaciones que no cambian las soluciones: intercambiar dos filas, multiplicar una fila por un número distinto de cero y sumar a una fila un múltiplo de otra.',
'El objetivo es poner ceros debajo de la diagonal. Entonces la última ecuación tiene una sola incógnita, la penúltima dos, y se va **sustituyendo hacia atrás**.']},
{t:'El pivote',p:[
'Para eliminar la primera columna divides entre su primer elemento, el **pivote**. Si es cero, no se puede: hay que intercambiar la fila con otra que no lo tenga.',
'Si es muy pequeño, sí se puede, pero dividir entre 0,0001 multiplica por diez mil los errores de redondeo. Por eso los programas buscan en la columna el valor de mayor tamaño y lo suben. Se llama **pivoteo parcial**.',
'Si en una columna no queda ningún pivote distinto de cero, la matriz es singular. No habrá solución única.']},
{t:'Leer el resultado',p:[
{lista:['Una fila 0 0 0 | 5 dice «0 = 5». El sistema no tiene solución.','Una fila 0 0 0 | 0 dice «0 = 0». No aporta nada y puede faltar información.','Si cada incógnita tiene su pivote, la solución es única.']},
'El trabajo crece con el cubo del número de incógnitas. Resolver 1.000 ecuaciones cuesta unas mil veces más que resolver 100.',
{nota:'Si tienes que resolver muchos sistemas con los mismos coeficientes y distintos términos independientes, se guarda la eliminación ya hecha. Es lo que se llama factorización LU.'}]}
],
formal:[
{n:'Sistema en forma matricial',f:'A · x = b',d:'A contiene los coeficientes, x las incógnitas y b los términos independientes.'},
{n:'Operación de eliminación',f:'F_{j} ← F_{j} − m · F_{i}, con m = a_{ji} / a_{ii}',d:'a_{ii} es el pivote. La operación pone un cero en la posición (j, i).'},
{n:'Sustitución hacia atrás',f:'x_{i} = (b_{i} − Σ_{j>i} a_{ij} · x_{j}) / a_{ii}',d:'Se empieza por la última incógnita y se sube.'},
{n:'Solución única',f:'hay n pivotes distintos de cero ⇔ A tiene inversa',d:'Para un sistema con tantas ecuaciones como incógnitas.'},
{n:'Coste',f:'aproximadamente 2n^{3} / 3 operaciones',d:'Es la eliminación. La sustitución hacia atrás solo añade del orden de n^{2}.'}],
ejemplo:{t:'Tres entradas, tres incógnitas',p:[
'Una carrera cobra tarifas distintas a adultos (x), juveniles (y) e infantiles (z). Tres familias han pagado lo siguiente:',
{codigo:` x +  y +  z =  9
2x +  y + 3z = 19
 x + 3y + 2z = 17`},
'F1, F2 y F3 son las filas de la matriz ampliada.'],
traza:{cab:['Operación','F1','F2','F3'],filas:[['Inicio','1 1 1 | 9','2 1 3 | 19','1 3 2 | 17'],['F2 ← F2 − 2 F1','1 1 1 | 9','0 −1 1 | 1','1 3 2 | 17'],['F3 ← F3 − F1','1 1 1 | 9','0 −1 1 | 1','0 2 1 | 8'],['F3 ← F3 + 2 F2','1 1 1 | 9','0 −1 1 | 1','0 0 3 | 10']]},
fin:['La última fila dice 3z = 10, así que z = 10/3 ≈ 3,33. La segunda da −y + z = 1, luego y = 7/3 ≈ 2,33. La primera, x = 9 − 7/3 − 10/3 = 10/3 ≈ 3,33.','Comprueba siempre en las ecuaciones originales. En la segunda: 20/3 + 7/3 + 30/3 = 57/3 = 19. Correcto. Si comprobaras en las filas ya transformadas, un error del principio pasaría inadvertido.']},
codigo:[{t:'Gauss con pivoteo parcial',p:['La función trabaja sobre una copia de los datos. Devuelve `None` cuando no hay solución única.'],
src:String.raw`def resolver(A, b):
    n = len(A)
    M = [A[i][:] + [b[i]] for i in range(n)]
    for i in range(n):
        # Pivote: la fila con mayor valor absoluto en la columna i
        p = max(range(i, n), key=lambda f: abs(M[f][i]))
        if abs(M[p][i]) < 1e-12:
            return None
        M[i], M[p] = M[p], M[i]
        for j in range(i + 1, n):
            m = M[j][i] / M[i][i]
            for k in range(i, n + 1):
                M[j][k] -= m * M[i][k]
    x = [0] * n
    for i in range(n - 1, -1, -1):
        resto = sum(M[i][k] * x[k] for k in range(i + 1, n))
        x[i] = (M[i][n] - resto) / M[i][i]
    return x

def mostrar(x):
    return "sin solución única" if x is None else " ".join(f"{v:.3f}" for v in x)

print("bar:     ", mostrar(resolver([[2, 1], [1, 3]], [5, 7.5])))
print("carrera: ", mostrar(resolver([[1, 1, 1], [2, 1, 3], [1, 3, 2]], [9, 19, 17])))
print("pivote 0:", mostrar(resolver([[0, 1], [1, 0]], [4, 6])))
print("paralelas:", mostrar(resolver([[1, 1], [2, 2]], [3, 5])))`,
observa:['El tercer sistema tiene un cero en la esquina. Sin intercambiar filas, el programa dividiría entre cero.','El umbral `1e-12` sustituye a la comparación con cero, que con decimales casi nunca es exacta. Para datos muy grandes o muy pequeños habría que ajustarlo.']}],
ejercicios:[
{p:'Resuelve 2c + b = 5 y c + 3b = 7,5. ¿Cuánto cuesta el bollo (b)?',r:2,tol:0.001,u:'euros',pista:'Despeja b en la primera y sustituye, o resta a la primera el doble de la segunda.',sol:'La primera menos el doble de la segunda: −5b = −10, así que b = 2. El café sale a 1,50.',py:'print((5-2*7.5)/(1-6))'},
{p:'¿Para qué valor de k el sistema x + 2y = 3, 2x + ky = 7 no tiene solución?',r:4,u:'',pista:'Busca cuándo los coeficientes de una ecuación son múltiplos de los de la otra.',sol:'Con k = 4 el lado izquierdo de la segunda es el doble del de la primera, pero 7 no es el doble de 3. Son rectas paralelas.',py:'print([k for k in range(10) if 1*k-2*2==0][0])'},
{p:'Un programa resuelve 200 ecuaciones en 0,5 segundos. Si el tiempo crece como n^{3}, ¿cuántos segundos tarda con 800?',r:32,u:'segundos',pista:'¿Por cuánto se multiplica n? Eleva ese número al cubo.',sol:'n se multiplica por 4 y el tiempo por 4^{3} = 64. Son 0,5 · 64 = 32 segundos.',py:'print(0.5*(800/200)**3)'}],
reto:{t:'¿Cuántas soluciones hay?',p:['Escribe `clasifica(a, b, c, d, e, f)` para el sistema ax + by = e, cx + dy = f, con coeficientes enteros. Devuelve la pareja `(x, y)` si la solución es única, `"ninguna"` si no hay y `"infinitas"` si hay más de una. Puedes suponer que en cada ecuación hay algún coeficiente distinto de cero.','Fíjate en el orden de los parámetros: los cuatro coeficientes y después los dos términos independientes.'],
plantilla:String.raw`def clasifica(a, b, c, d, e, f):
    det = a * d - b * c
    # Si det no es cero, hay una única solución
    pass`,
solucion:String.raw`def clasifica(a, b, c, d, e, f):
    det = a * d - b * c
    if det != 0:
        return ((e * d - b * f) / det, (a * f - e * c) / det)
    if a * f == c * e and b * f == d * e:
        return "infinitas"
    return "ninguna"`,
casos:[['clasifica(1, 1, 1, -1, 5, 1)','(3, 2)'],['clasifica(1, 1, 2, 2, 3, 6)','"infinitas"'],['clasifica(1, 1, 2, 2, 3, 5)','"ninguna"'],['clasifica(0, 1, 1, 0, 4, 6)','(6, 4)'],['clasifica(0, 2, 0, 3, 4, 6)','"infinitas"'],['clasifica(0, 2, 0, 3, 4, 5)','"ninguna"']],
comentario:'ad − bc es el determinante. Que valga cero significa que las rectas tienen la misma dirección. Comparar multiplicando en cruz, en lugar de dividir, evita las divisiones entre cero y los decimales.'},
practica:['En un proyecto real se llama a `numpy.linalg.solve(A, b)`. Hace eliminación con pivoteo y está muy probada. Evita calcular la inversa y multiplicar: es más lento y pierde más precisión.','Los sistemas aparecen donde hay equilibrio: corrientes en un circuito, tráfico que entra y sale de un cruce, fuerzas en un puente o el ajuste de una recta a unos datos, que verás en [[04.09]].','Cuando el sistema tiene millones de incógnitas y casi todo son ceros, Gauss llena de números la matriz. Se usan entonces métodos iterativos, que empiezan con una respuesta aproximada y la van corrigiendo.'],
errores:[
['Olvidar el término independiente','Al operar con una fila hay que operar también con su última columna. Si no, cambias el problema.'],
['Creer que con tantas ecuaciones como incógnitas siempre hay solución','Una puede repetir o contradecir a las otras. Lo que cuenta es cuántas son independientes.'],
['No comprobar en el sistema original','Sustituir la respuesta cuesta poco y detecta casi todos los errores de cálculo.'],
['Comparar con cero exacto','Tras muchas restas, un cero teórico puede ser 0,00000000000000003. El programa lo tomaría por pivote y daría números enormes.']],
test:[
['Tras eliminar aparece la fila 0 0 | 4. ¿Qué significa?',['Hay infinitas soluciones','No hay solución','La última incógnita vale 4'],1,'La fila dice 0 = 4, que es imposible.'],
['¿Qué operación puede cambiar las soluciones?',['Intercambiar dos filas','Multiplicar una fila por cero','Sumar a una fila el triple de otra'],1,'Multiplicar por cero borra una condición. Las otras se pueden deshacer.'],
['¿Cuántas soluciones puede tener un sistema lineal con números reales?',['Ninguna, una o infinitas','Ninguna, una o dos','Tantas como incógnitas'],0,'Si hay dos soluciones distintas, todos los puntos de la recta que las une también lo son.'],
['¿Para qué se intercambia la fila del pivote por la de mayor valor absoluto?',['Para que la matriz sea simétrica','Para usar menos memoria','Para reducir los errores de redondeo'],2,'Dividir entre números muy pequeños agranda los errores.'],
['Duplicas el número de ecuaciones e incógnitas. ¿Por cuánto se multiplica aproximadamente el trabajo?',['2','4','8'],2,'El coste es cúbico: 2^{3} = 8.']],
fuentes:[['Interactive Linear Algebra · Row Reduction (inglés)','https://textbooks.math.gatech.edu/ila/row-reduction.html'],['Interactive Linear Algebra · Systems of Linear Equations (inglés)','https://textbooks.math.gatech.edu/ila/1553/chap-algebra.html'],['Wikipedia · Eliminación de Gauss-Jordan','https://es.wikipedia.org/wiki/Eliminaci%C3%B3n_de_Gauss-Jordan']]
})

ampliar('02.05',{
minutos:60,
clave:'Una transformación lineal mueve el plano sin curvar las rectas y sin mover el origen. Basta saber adónde van los vectores básicos para conocer adónde va todo lo demás, y eso es exactamente lo que guarda una matriz.',
objetivos:['Comprobar si una transformación es lineal.','Escribir la matriz de un giro, un reflejo o un cambio de escala.','Componer transformaciones en el orden correcto.','Interpretar el determinante como factor de área y saber cuándo no hay vuelta atrás.'],
requiere:['02.02','02.03'],
abre:['22.02','21.05','24.02'],
desarrollo:[
{t:'Mover todos los puntos con una regla',p:[
'Quieres girar una imagen de 2.000 × 2.000 píxeles. No vas a decidir el destino de cuatro millones de puntos uno a uno. Necesitas una regla que valga para todos.',
'Una **transformación** toma un vector y devuelve otro. Las **lineales** cumplen dos condiciones: transformar una suma es lo mismo que sumar los transformados, y transformar el doble de un vector da el doble del transformado.',
'Visto en el plano, las rectas siguen siendo rectas, las paralelas siguen siendo paralelas y el origen no se mueve. Girar, reflejar, estirar o inclinar son lineales. Desplazar no lo es, porque mueve el origen.']},
{t:'Solo hay que seguir a dos vectores',p:[
'Cualquier vector del plano se escribe con dos piezas: (3, 2) = 3 · (1, 0) + 2 · (0, 1). Si la transformación T respeta sumas y productos, entonces T(3, 2) = 3 · T(1, 0) + 2 · T(0, 1).',
'Por tanto, basta con saber adónde van (1, 0) y (0, 1), la **base** habitual. Pon esos dos resultados como columnas y tienes la matriz de la transformación.',
{nota:'Regla para recordar: las columnas de la matriz son los destinos de los vectores de la base.'}]},
{t:'Construir las matrices más útiles',p:[
'Un giro de 90 grados a la izquierda lleva (1, 0) a (0, 1), y (0, 1) a (−1, 0). Las columnas son esas dos parejas. Para un ángulo cualquiera θ, (1, 0) va a (cos θ, sen θ) y (0, 1) va a (−sen θ, cos θ).',
{tabla:{cab:['Transformación','Primera columna','Segunda columna'],filas:[['Giro de 90°','(0, 1)','(−1, 0)'],['Estirar el doble en horizontal','(2, 0)','(0, 1)'],['Reflejo que cambia x por y','(0, 1)','(1, 0)'],['Inclinar hacia la derecha','(1, 0)','(1, 1)'],['Proyectar sobre el eje x','(1, 0)','(0, 0)']]}}]},
{t:'Encadenar es multiplicar',p:[
'Aplicar primero B y después A equivale a una única transformación, cuya matriz es AB. Por eso el producto de matrices se define de esa forma y no celda a celda.',
'Tiene una consecuencia práctica. Si un modelo 3D tiene un millón de vértices y a cada uno hay que aplicarle cinco transformaciones, se multiplican primero las cinco matrices y luego se usa solo el resultado.']},
{t:'El determinante: cuánto cambia el área',p:[
'El cuadrado de lado 1 se convierte en un paralelogramo. Su área es el valor absoluto del **determinante**, que en 2 × 2 vale ad − bc. Si es 3, todas las áreas se triplican. Si es negativo, además la figura queda como en un espejo.',
{figura:`<svg viewBox="0 0 560 210" role="img" aria-label="Cuadrado unidad y el paralelogramo en que se transforma"><path d="M60 170H200M60 170V40M300 170H540M300 170V20" stroke="#8fa8a0" stroke-width="2"/><path d="M60 170h50v-50h-50Z" fill="#b4edcf" stroke="#0e6e62" stroke-width="3"/><path d="M300 170L400 170L450 70L350 70Z" fill="#b4edcf" stroke="#0e6e62" stroke-width="3"/><text x="85" y="150" text-anchor="middle" fill="#10312b">1</text><text x="375" y="126" text-anchor="middle" fill="#10312b">4</text><text x="230" y="110" text-anchor="middle" font-size="26" fill="#0e6e62">→</text><text x="400" y="192" text-anchor="middle" fill="#49645f" font-size="13">(2, 0)</text><text x="345" y="60" text-anchor="middle" fill="#49645f" font-size="13">(1, 2)</text></svg>`,pie:'Con columnas (2, 0) y (1, 2), el determinante es 2 · 2 − 1 · 0 = 4 y el cuadrado de área 1 pasa a tener área 4.'},
'Si el determinante es cero, el plano se aplasta sobre una recta o un punto. Muchos vectores distintos acaban en el mismo sitio y no hay inversa: la información se ha perdido.']}
],
formal:[
{n:'Linealidad',f:'T(u + v) = T(u) + T(v); T(k · u) = k · T(u)',d:'Se deduce que T(0) = 0. Es una comprobación rápida: si el origen se mueve, no es lineal.'},
{n:'Matriz de una transformación',f:'A = [ T(e_{1}) | T(e_{2}) | … | T(e_{n}) ]',d:'e_{i} es el vector con un 1 en la posición i y ceros en las demás.'},
{n:'Giro de ángulo θ',f:'(x, y) → (x cos θ − y sen θ, x sen θ + y cos θ)',d:'En sentido contrario a las agujas del reloj, con el eje y hacia arriba.'},
{n:'Determinante de 2 × 2',f:'det(A) = ad − bc, con filas (a, b) y (c, d)',d:'Factor por el que se multiplican las áreas, con signo.'},
{n:'Determinante de un producto',f:'det(AB) = det(A) · det(B)',d:'Los factores de área se multiplican al encadenar.'}],
ejemplo:{t:'Girar y estirar un triángulo',p:[
'Tienes el triángulo con vértices P = (1, 0), Q = (3, 0) y R = (1, 2). Primero lo giras 90° a la izquierda y después lo estiras el doble en horizontal.',
{pasos:[['Giro G','(x, y) pasa a (−y, x).'],['Estiramiento E','(x, y) pasa a (2x, y).'],['Las dos juntas, EG','(x, y) pasa a (−2y, x). Sus columnas son (0, 1) y (−2, 0).']]}],
traza:{cab:['Vértice','Original','Tras girar','Tras estirar'],filas:[['P','(1, 0)','(0, 1)','(0, 1)'],['Q','(3, 0)','(0, 3)','(0, 3)'],['R','(1, 2)','(−2, 1)','(−4, 1)']]},
fin:['El determinante de EG es 0 · 0 − (−2) · 1 = 2, así que el área se duplica. Era 2 y ahora es 4: base 2 en vertical y altura 4 en horizontal.','Si estiras primero y giras después, R acaba en (−2, 2). Es otra figura con la misma área, porque el determinante del producto no depende del orden aunque la matriz sí.']},
codigo:[{t:'Construye la matriz a partir de la base',p:['El programa recibe una transformación como función, averigua su matriz mirando solo dos vectores y comprueba que funciona con otros. Con la última no lo consigue.'],
src:String.raw`import math

def matriz_de(T):
    a, c = T((1, 0))
    b, d = T((0, 1))
    return [[a, b], [c, d]]

def aplicar(M, v):
    return (M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1])

def det(M):
    return M[0][0] * M[1][1] - M[0][1] * M[1][0]

transformaciones = {
    "giro 90":   lambda v: (-v[1], v[0]),
    "inclinar":  lambda v: (v[0] + v[1], v[1]),
    "proyectar": lambda v: (v[0], 0),
    "desplazar": lambda v: (v[0] + 1, v[1]),
}
pruebas = [(3, 2), (-1, 4), (0, 0)]
for nombre, T in transformaciones.items():
    M = matriz_de(T)
    bien = all(aplicar(M, v) == T(v) for v in pruebas)
    print(f"{nombre:<10} {str(M):<20} det {det(M):>2}  la matriz sirve: {bien}")

t = math.radians(30)
x, y = aplicar([[math.cos(t), -math.sin(t)], [math.sin(t), math.cos(t)]], (2, 0))
print(f"(2, 0) girado 30 grados: ({x:.3f}, {y:.3f})")`,
observa:['Desplazar no es lineal y ninguna matriz de 2 × 2 puede hacerlo. En gráficos se resuelve añadiendo una coordenada más que siempre vale 1. Lo verás en [[22.02]].']}],
ejercicios:[
{p:'Una transformación lineal lleva (1, 0) a (2, 1) y (0, 1) a (−1, 3). ¿Cuál es la primera componente del transformado de (4, 5)?',r:3,u:'',pista:'(4, 5) = 4 · (1, 0) + 5 · (0, 1).',sol:'4 · (2, 1) + 5 · (−1, 3) = (8 − 5, 4 + 15) = (3, 19). La primera componente es 3.',py:'print(4*2+5*-1)'},
{p:'¿Por cuánto multiplica las áreas la matriz con filas (3, 1) y (2, 4)?',r:10,u:'',pista:'Calcula ad − bc.',sol:'3 · 4 − 1 · 2 = 10. Un sello de 2 cm² pasaría a ocupar 20 cm².',py:'print(3*4-1*2)'},
{p:'Giras (5, 0) un ángulo de 60° a la izquierda. ¿Cuánto vale la nueva coordenada y? Redondea a dos decimales.',r:4.33,tol:0.01,u:'',pista:'La columna del giro para (1, 0) es (cos θ, sen θ).',sol:'5 · sen 60° = 5 · 0,8660 ≈ 4,33. La x pasa a ser 2,5 y la longitud sigue siendo 5.',py:'import math\nprint(5*math.sin(math.radians(60)))'}],
reto:{t:'Deshacer una transformación',p:['Escribe `inversa(M)` para una matriz de 2 × 2 dada como lista de filas. Devuelve la matriz inversa o `None` si no existe. Para las filas (a, b) y (c, d), la inversa tiene filas (d, −b) y (−c, a), todo dividido entre el determinante.'],
plantilla:String.raw`def inversa(M):
    (a, b), (c, d) = M
    # Calcula el determinante y decide si se puede invertir
    pass`,
solucion:String.raw`def inversa(M):
    (a, b), (c, d) = M
    det = a * d - b * c
    if det == 0:
        return None
    return [[d / det, -b / det], [-c / det, a / det]]`,
casos:[['inversa([[1, 0], [0, 1]])','[[1, 0], [0, 1]]'],['inversa([[2, 0], [0, 4]])','[[0.5, 0], [0, 0.25]]'],['inversa([[0, -1], [1, 0]])','[[0, 1], [-1, 0]]'],['inversa([[1, 2], [2, 4]])','None'],['inversa([[2, 1], [1, 1]])','[[1, -1], [-1, 2]]']],
comentario:'La inversa de un giro de 90° a la izquierda es un giro de 90° a la derecha. En la matriz con filas (1, 2) y (2, 4), las dos columnas apuntan en la misma dirección: el plano se aplasta sobre una recta y no hay vuelta.'},
practica:['En una página web, `transform: rotate(30deg) scale(2)` es un producto de matrices. El orden en que escribes las funciones cambia el resultado, por la misma razón que en el ejemplo.','Al girar una imagen se recorre la de destino y se pregunta de qué punto viene cada píxel, usando la inversa. Si se hiciera al revés, el redondeo dejaría huecos sin pintar.','En una red neuronal, cada capa aplica una transformación lineal y después una función no lineal. Sin esa segunda parte, cien capas serían equivalentes a una sola, porque el producto de matrices es otra matriz.'],
errores:[
['Escribir los destinos en las filas','Van en las columnas. Si los pones en filas obtienes la traspuesta, que en un giro es el giro contrario.'],
['Pensar que desplazar es lineal','El origen se mueve. Es una transformación afín y necesita una coordenada adicional para expresarse con una matriz.'],
['Mezclar grados y radianes','`math.sin(90)` no es 1. Las funciones de casi todos los lenguajes esperan radianes.'],
['Olvidar hacia dónde crece el eje y','En la pantalla la y crece hacia abajo, y un giro que en el papel va a la izquierda se ve hacia la derecha.']],
test:[
['¿Qué transformación no es lineal?',['Girar 45°','Sumar 2 a cada coordenada','Multiplicar todo por 3'],1,'Mueve el origen a (2, 2).'],
['Una matriz tiene columnas (0, 1) y (1, 0). ¿Qué hace con (7, 2)?',['Lo deja en (7, 2)','Lo lleva a (2, 7)','Lo lleva a (−2, 7)'],1,'7 · (0, 1) + 2 · (1, 0) = (2, 7). Intercambia las coordenadas.'],
['Quieres girar con G y después estirar con E. ¿Qué producto usas sobre el vector v?',['GEv','EGv','(G + E)v'],1,'La primera que actúa es la que queda junto a v.'],
['¿Qué indica un determinante igual a cero?',['Que la transformación deja todos los puntos en su sitio','Que se pierde al menos una dimensión','Que es un giro'],1,'El área se reduce a cero y no se puede invertir.'],
['A duplica las áreas y B las triplica. ¿Qué hace AB?',['Las multiplica por 6','Las multiplica por 5','Depende del orden'],0,'det(AB) = 2 · 3. El factor no depende del orden.']],
fuentes:[['Interactive Linear Algebra · Matrix Transformations (inglés)','https://textbooks.math.gatech.edu/ila/matrix-transformations.html'],['Interactive Linear Algebra · Linear Transformations (inglés)','https://textbooks.math.gatech.edu/ila/linear-transformations.html'],['Wikipedia · Aplicación lineal','https://es.wikipedia.org/wiki/Aplicaci%C3%B3n_lineal']]
})

ampliar('02.06',{
minutos:55,
clave:'Un límite describe a qué valor se acerca una cantidad, aunque nunca llegue a él. Permite hablar con precisión de «cuando n es muy grande» o «cuando el paso es muy pequeño», dos ideas que la informática usa a diario.',
objetivos:['Estimar un límite con una tabla y confirmarlo con álgebra.','Distinguir el límite en un punto del valor en ese punto.','Comparar crecimientos con el límite de un cociente.','Usar un margen de error para decidir cuándo parar un cálculo.'],
requiere:['02.01'],
abre:['02.07','02.08','12.02'],
desarrollo:[
{t:'Acercarse sin llegar',p:[
'Tienes una tableta de chocolate y cada día te comes la mitad de lo que queda. El primer día queda 1/2, luego 1/4, 1/8, 1/16. Nunca llegas a cero, pero te acercas todo lo que quieras. Decimos que el **límite** es 0.',
'La clave está en «todo lo que quieras». Si alguien pide que quede menos de una milésima, basta con 10 días, porque 1/1.024 ya es menor. Si pide una millonésima, con 20. Para cada exigencia hay un momento a partir del cual siempre se cumple.']},
{t:'Límites cuando n crece',p:[
'Un servidor tarda 3 segundos en arrancar y 0,2 por petición. El tiempo medio por petición, si atiende n, es (3 + 0,2n)/n = 3/n + 0,2.',
'Con 1 petición son 3,2 segundos. Con 100, 0,23. Con 10.000, 0,2003. El término 3/n desaparece y la media tiende a 0,2. El coste de arrancar se ha repartido.',
'No todas las sucesiones tienen límite. 1, −1, 1, −1… salta sin acercarse a nada. Y n^{2} crece sin parar: se dice que tiende a infinito, que no es un número, sino una forma de decir que supera cualquier valor que propongas.']},
{t:'Límites en un punto',p:[
'La función f(x) = (x^{2} − 1)/(x − 1) no se puede calcular en x = 1, porque sale 0/0. ¿Y cerca de 1?',
{tabla:{cab:['x','0,9','0,99','1','1,01','1,1'],filas:[['f(x)','1,9','1,99','no existe','2,01','2,1']]}},
'Se acerca a 2 por los dos lados. El álgebra lo confirma: x^{2} − 1 = (x − 1)(x + 1), así que para cualquier x distinto de 1, f(x) = x + 1.',
'El límite solo mira lo que pasa **alrededor**. El valor en el punto puede no existir o ser otro. Cuando el límite y el valor coinciden, la función es **continua** ahí: se puede dibujar sin levantar el lápiz.']},
{t:'¿Quién crece más deprisa?',p:[
'Para comparar dos crecimientos se divide uno entre otro y se mira el límite. Con 100n y n^{2}, el cociente es 100/n, que tiende a 0. Aunque para n = 10 sea mayor 100n, a la larga gana n^{2}.',
'Con 3n^{2} + 5n y n^{2} el cociente es 3 + 5/n y tiende a 3. Crecen al mismo ritmo salvo un factor. Este es el fundamento de la notación asintótica de [[12.02]].']},
{t:'El ordenador no llega al infinito',p:[
'Un programa no puede dar infinitos pasos. Se detiene cuando la diferencia entre dos resultados seguidos es menor que un margen. Funciona a menudo, pero no es una demostración.',
'La suma 1 + 1/2 + 1/3 + 1/4 + … añade términos cada vez más pequeños y, sin embargo, crece sin límite, muy despacio. Que lo que añades tienda a cero no asegura que la suma se detenga.',
{nota:'Una tabla da una pista y puede engañar. Si acercas x demasiado, el redondeo de [[02.10]] estropea el resultado. Usa la tabla para sospechar y el álgebra para confirmar.'}]}
],
formal:[
{n:'Límite de una sucesión',f:'lim a_{n} = L ⇔ para todo ε > 0 existe N tal que, si n > N, |a_{n} − L| < ε',d:'ε es el margen exigido y N el momento a partir del cual se cumple siempre.'},
{n:'Límite en un punto',f:'lim_{x→c} f(x) = L ⇔ para todo ε > 0 existe δ > 0 tal que 0 < |x − c| < δ implica |f(x) − L| < ε',d:'El 0 < |x − c| excluye el propio punto c.'},
{n:'Continuidad',f:'f es continua en c ⇔ lim_{x→c} f(x) = f(c)',d:'Existe el límite, existe el valor y coinciden.'},
{n:'Operaciones',f:'lim (f + g) = lim f + lim g; lim (f · g) = lim f · lim g',d:'Valen si los dos límites existen y son números. El cociente exige además que el de abajo no sea 0.'},
{n:'Comparar crecimientos',f:'lim f(n)/g(n) = 0, un número positivo o ∞',d:'0: g gana. Un número positivo: crecen al mismo ritmo. ∞: gana f.'}],
ejemplo:{t:'De un interés anual a uno continuo',p:[
'Un banco imaginario paga un 100 % anual. Si paga una vez al año, 1 euro se convierte en 2. Si paga un 50 % cada semestre, en 1,5 · 1,5 = 2,25. ¿Y si paga cada mes, cada día o cada segundo?',
'Con n pagos al año, el resultado es (1 + 1/n)^{n}. Hay dos fuerzas opuestas: la base se acerca a 1 y el exponente crece.'],
traza:{cab:['Pagos al año (n)','(1 + 1/n)^{n}','Aumento sobre la fila anterior'],filas:[['1','2',''],['2','2,25','0,25'],['12','2,6130','0,3630'],['365','2,7146','0,1015'],['10.000','2,7181','0,0036'],['1.000.000','2,71828','0,0001']]},
fin:['No crece sin parar. Se acerca al número **e** ≈ 2,71828, la base de los logaritmos naturales.','Es un caso de 1^{∞}, que no se puede resolver mirando cada parte por separado. Quien dice «la base tiende a 1, luego el resultado es 1» se equivoca, y quien dice «el exponente tiende a infinito, luego es infinito», también.']},
codigo:[{t:'Un límite, tres comportamientos',p:['El programa calcula varias expresiones con n cada vez mayor. Clasifica cada columna antes de ejecutar: tiende a un número, tiende a cero o crece sin límite.'],
src:String.raw`import math

print("       n  media serv.  100n/n^2  (1+1/n)^n   armónica")
for n in [1, 10, 100, 1000, 10000]:
    media = (3 + 0.2 * n) / n
    cociente = 100 * n / n ** 2
    e = (1 + 1 / n) ** n
    armonica = sum(1 / k for k in range(1, n + 1))
    print(f"{n:>8} {media:>11.4f} {cociente:>9.4f} {e:>10.5f} {armonica:>10.4f}")

# ¿Desde qué n la media dista de 0.2 menos que eps?
for eps in [0.07, 0.007, 0.0007]:
    n = 1
    while abs((3 + 0.2 * n) / n - 0.2) >= eps:
        n += 1
    print(f"margen {eps:.4f}: se cumple desde n = {n}")`,
observa:['La última columna sube unos 2,3 cada vez que n se multiplica por diez. No se detiene nunca, y parece estable si solo miras unos pocos términos.','El segundo bucle es la definición de límite puesta en marcha: tú das el margen y él encuentra el N.']}],
ejercicios:[
{p:'¿A qué valor tiende (4n^{2} + 7n)/(2n^{2} + 1) cuando n crece?',r:2,u:'',pista:'Divide arriba y abajo entre n^{2}.',sol:'Queda (4 + 7/n)/(2 + 1/n^{2}). Los términos con n abajo tienden a 0 y el cociente a 4/2 = 2.',py:'n=10**9\nprint(round((4*n*n+7*n)/(2*n*n+1),4))'},
{p:'Calcula el límite de (x^{2} − 9)/(x − 3) cuando x tiende a 3.',r:6,u:'',pista:'x^{2} − 9 es una diferencia de cuadrados.',sol:'(x − 3)(x + 3)/(x − 3) = x + 3 para x ≠ 3. Al acercarse a 3, tiende a 6.',py:'x=3+1e-6\nprint(round((x*x-9)/(x-3),4))'},
{p:'Cada día queda la mitad que el anterior y empiezas con 1. ¿Cuál es el primer día en que queda menos de 0,001?',r:10,u:'días',pista:'Busca la primera potencia de 2 mayor que 1.000.',sol:'2^{9} = 512 no basta y 2^{10} = 1.024 sí: 1/1.024 ≈ 0,00098.',py:'d=0;q=1\nwhile q>=0.001:\n    q/=2;d+=1\nprint(d)'}],
reto:{t:'Parar a tiempo',p:['La raíz cuadrada de a es el límite de repetir x ← (x + a/x)/2. Escribe `raiz(a, margen)`: empieza en x = a y repite hasta que dos valores seguidos difieran menos que el margen. Devuelve la pareja `(x, vueltas)`, con x redondeado a 6 decimales. Suponemos a > 0.'],
plantilla:String.raw`def raiz(a, margen):
    x = a
    vueltas = 0
    # Repite x = (x + a / x) / 2 y compara con el valor anterior
    return round(x, 6), vueltas`,
solucion:String.raw`def raiz(a, margen):
    x = a
    vueltas = 0
    while True:
        nuevo = (x + a / x) / 2
        vueltas += 1
        if abs(nuevo - x) < margen:
            return round(nuevo, 6), vueltas
        x = nuevo`,
casos:[['raiz(1, 0.001)','(1, 1)'],['raiz(4, 0.001)','(2, 4)'],['raiz(2, 0.000001)','(1.414214, 5)'],['raiz(100, 0.001)[0]','10'],['raiz(0.25, 0.0001)[0]','0.5']],
comentario:'Es el método de Newton aplicado a x^{2} − a = 0. Cerca de la solución, los decimales correctos se duplican más o menos en cada vuelta. Por eso bastan tan pocas.'},
practica:['Los métodos numéricos repiten un paso hasta que el cambio es pequeño. Pon siempre también un máximo de vueltas: si el cálculo no converge, el programa debe avisar y no quedarse colgado.','El coste medio por elemento explica por qué se agrupan operaciones. Enviar mil registros en una sola llamada reparte el coste fijo de la conexión, igual que el arranque del servidor en la ficha.','Al elegir entre dos algoritmos, el límite dice cuál ganará con datos enormes. Para el tamaño que tienes hoy, mide. El que pierde en el límite puede ganar con cien elementos.'],
errores:[
['Sustituir sin mirar','Si al sustituir sale 0/0, no significa que el límite sea 0, 1 ni que no exista. Hay que simplificar o buscar otra vía.'],
['Confundir el límite con el valor','Una función puede valer 100 en un punto y tener límite 2 en él. El límite solo depende de los alrededores.'],
['Tratar infinito como un número','∞ − ∞ y ∞/∞ no tienen un valor fijo. n^{2} − n tiende a infinito y n − n^{2} a menos infinito.'],
['Dar por bueno que «ya casi no cambia»','La suma de 1/k cambia cada vez menos y no tiene límite finito. Que los pasos sean pequeños no basta.']],
test:[
['¿A qué tiende 5 + 3/n cuando n crece?',['8','5','0'],1,'3/n tiende a 0 y queda el 5.'],
['f(2) no existe, pero f se acerca a 7 por los dos lados. ¿Cuál es el límite en 2?',['No existe','2','7'],2,'El límite no necesita que la función esté definida en el punto.'],
['¿Qué crece más deprisa a la larga, 1.000n o n^{2}?',['n^{2}','1.000n','Igual'],0,'El cociente 1.000n/n^{2} = 1.000/n tiende a 0. El cambio ocurre en n = 1.000.'],
['Una función tiende a 1 por la izquierda de 0 y a 3 por la derecha. ¿Cuál es el límite en 0?',['2, la media','No existe','3'],1,'Los dos lados deben acercarse al mismo valor.'],
['¿Qué papel tiene ε en la definición?',['Es el margen de error exigido','Es el número de pasos','Es el valor del límite'],0,'Para cada margen, por pequeño que sea, hay que encontrar un momento a partir del cual se cumple.']],
fuentes:[['OpenStax · Cálculo volumen 1, el límite de una función','https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/2-2-el-limite-de-una-funcion'],['OpenStax · Cálculo volumen 1, límites: conceptos clave','https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/2-conceptos-clave'],['Wikipedia · Límite de una función','https://es.wikipedia.org/wiki/L%C3%ADmite_de_una_funci%C3%B3n']]
})

ampliar('02.07',{
minutos:60,
clave:'La derivada mide lo rápido que cambia algo en un instante. Es la pendiente de la curva cuando la miras tan de cerca que parece una recta, y sirve para saber en qué dirección mejorar.',
objetivos:['Pasar de una velocidad media a una instantánea.','Derivar polinomios, exponenciales, logaritmos y composiciones.','Encontrar máximos y mínimos con el signo de la derivada.','Aproximar una derivada con un programa y elegir bien el paso.'],
requiere:['02.06'],
abre:['02.09','21.06','23.07'],
desarrollo:[
{t:'De la media al instante',p:[
'Un coche recorre 120 kilómetros en 2 horas. Su velocidad media es 60 km/h, pero el radar te multa por la velocidad de un momento. ¿Cómo se mide un momento, si en un instante no se avanza nada?',
'Se toma un intervalo muy corto alrededor. Supón que la posición, en metros, es s(t) = t^{2}. Entre los segundos 3 y 4 avanza 16 − 9 = 7 m/s. Entre 3 y 3,1, (9,61 − 9)/0,1 = 6,1. Entre 3 y 3,01, 6,01. Se acerca a 6.',
'Ese límite es la **derivada** de s en t = 3. Con cualquier t sale 2t: la velocidad en cada instante es el doble del tiempo.']},
{t:'La pendiente de la tangente',p:[
'Dibujada, la velocidad media es la pendiente de la recta que une dos puntos de la curva. Al acercar los puntos, esa recta se convierte en la **tangente**.',
{figura:`<svg viewBox="0 0 560 260" role="img" aria-label="Parábola con una recta secante y la recta tangente en un punto"><path d="M40 20V230H530" fill="none" stroke="#8fa8a0" stroke-width="2"/><path d="${Array.from({length:81},(_,i)=>{const x=i/80*4.4;return (i?'L':'M')+(40+x*100).toFixed(1)+' '+(230-x*x*10.5).toFixed(1)}).join('')}" fill="none" stroke="#49645f" stroke-width="3"/><path d="M170 232.1L500 24.2" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="6 5" /><path d="M140 230L480 87.2" stroke="#0e6e62" stroke-width="3"/><circle cx="240" cy="188" r="6" fill="#103b34"/><circle cx="440" cy="62" r="6" fill="#8fa8a0"/><text x="484" y="112" text-anchor="middle" fill="#0e6e62">tangente</text><text x="395" y="60" text-anchor="end" fill="#49645f">secante</text></svg>`,pie:'La secante une dos puntos. Si el segundo se acerca al primero, la secante se convierte en la tangente.'},
'Derivada positiva: la función sube. Negativa: baja. Cero: en ese punto está plana.',
'No siempre existe. El valor absoluto tiene un pico en 0. Por la izquierda la pendiente es −1 y por la derecha 1, así que no hay una única tangente.']},
{t:'Las reglas que evitan el límite',p:[
'Nadie calcula límites cada vez. Con unas pocas reglas se deriva casi todo.',
{tabla:{cab:['Función','Derivada','Comentario'],filas:[['c (constante)','0','No cambia'],['x^{n}','n · x^{n − 1}','x^{3} pasa a 3x^{2}'],['e^{x}','e^{x}','Crece a un ritmo igual a su valor'],['ln x','1/x','Crece cada vez más despacio'],['sen x','cos x','Con x en radianes']]}},
'La derivada de una suma es la suma de derivadas, y las constantes que multiplican se quedan. Así, la de 5x^{2} − 3x + 7 es 10x − 3.']},
{t:'La regla de la cadena',p:[
'Si una rueda hace que otra gire el triple de rápido, y esa mueve una tercera el doble de rápido, la primera mueve la tercera 6 veces más rápido. Los ritmos se **multiplican**.',
'Con funciones es igual. Para (2x + 1)^{3}, la parte de fuera es un cubo y la de dentro 2x + 1. La derivada es 3(2x + 1)^{2} · 2 = 6(2x + 1)^{2}.',
'Una red neuronal es una composición de muchas funciones. Entrenarla exige aplicar esta regla de atrás hacia delante, y eso es la retropropagación de [[21.06]].']},
{t:'Buscar lo mejor',p:[
'En lo más alto o lo más bajo de una curva suave, la tangente es horizontal. Para encontrar candidatos se iguala la derivada a cero.',
'Después hay que comprobar qué son. Si la derivada pasa de positiva a negativa, hay un máximo. Si pasa de negativa a positiva, un mínimo. Si no cambia de signo, como x^{3} en 0, no es ninguna de las dos cosas.',
'Cuando x solo puede moverse en un intervalo, mira también los extremos. El mejor valor puede estar en el borde, donde la derivada no tiene por qué ser cero.']}
],
formal:[
{n:'Derivada',f:'f′(x) = lim_{h→0} (f(x + h) − f(x)) / h',d:'Si el límite existe, f es derivable en x. Entonces también es continua en x.'},
{n:'Regla del producto',f:'(f · g)′ = f′ · g + f · g′',d:'No es el producto de las derivadas.'},
{n:'Regla de la cadena',f:'(f(g(x)))′ = f′(g(x)) · g′(x)',d:'La derivada de fuera se evalúa en g(x), no en x.'},
{n:'Aproximación lineal',f:'f(x + h) ≈ f(x) + f′(x) · h',d:'Vale para h pequeño. Es la idea detrás de casi todos los métodos numéricos.'},
{n:'Derivada numérica centrada',f:'f′(x) ≈ (f(x + h) − f(x − h)) / (2h)',d:'Su error baja con h^{2}. El de la fórmula de un solo lado baja con h.'}],
ejemplo:{t:'El precio que más ingresa',p:[
'Vendes una app. A 0 euros la descargarían 1.000 personas y por cada euro que sube el precio la compran 50 menos. ¿Qué precio da más ingresos?',
{pasos:[['Modelo','Con precio x, venden 1.000 − 50x. Ingresos: I(x) = x(1.000 − 50x) = 1.000x − 50x^{2}, con x entre 0 y 20.'],['Derivar','I′(x) = 1.000 − 100x.'],['Igualar a cero','1.000 − 100x = 0 da x = 10.'],['Comprobar','Antes de 10 la derivada es positiva y después negativa. Es un máximo. En los extremos, 0 y 20, los ingresos son 0.']]}],
traza:{cab:['Precio','Ventas','Ingresos','I′(x)'],filas:[['5','750','3.750','500'],['9','550','4.950','100'],['10','500','5.000','0'],['11','450','4.950','−100'],['15','250','3.750','−500']]},
fin:['La derivada en 5 vale 500: subir un poco el precio desde 5 aumenta los ingresos a razón de unos 500 euros por euro. No significa que al subir un euro se ganen exactamente 500, porque la pendiente va cambiando. De 5 a 6 se ganan 450.','Todo depende de que el modelo sea bueno. La matemática encuentra el máximo de la fórmula, no el de la realidad.']},
codigo:[{t:'Derivadas aproximadas y el paso adecuado',p:['Se compara la derivada exacta de x^{3} en 2, que es 12, con dos aproximaciones. Predice qué pasa al hacer h cada vez más pequeño.'],
src:String.raw`def f(x):
    return x ** 3

def un_lado(f, x, h):
    return (f(x + h) - f(x)) / h

def centrada(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)

print("     h       error un lado  error centrada")
for k in [1, 2, 3, 5]:
    h = 10 ** -k
    a = abs(un_lado(f, 2, h) - 12)
    b = abs(centrada(f, 2, h) - 12)
    print(f"  10^-{k} {a:>16.8f} {b:>15.8f}")

h = 10 ** -15
print(f"  10^-15 {abs(un_lado(f, 2, h) - 12):>15.2f}  <- demasiado pequeño")

def ingresos(x):
    return 1000 * x - 50 * x ** 2

for x in [5, 10, 15]:
    print(f"I'({x}) = {centrada(ingresos, x, 0.001):.3f}")`,
observa:['Dividir h entre 10 reduce el error de un lado unas 10 veces y el de la centrada unas 100. Con un h diminuto todo empeora, porque se restan dos números casi iguales. Lo entenderás en [[02.10]].']}],
ejercicios:[
{p:'f(x) = 4x^{3} − 6x + 1. ¿Cuánto vale f′(2)?',r:42,u:'',pista:'Deriva término a término y sustituye al final.',sol:'f′(x) = 12x^{2} − 6. En 2: 48 − 6 = 42.',py:'f=lambda x:4*x**3-6*x+1\nprint(round((f(2.001)-f(1.999))/0.002,3))'},
{p:'¿Cuánto vale en x = 1 la derivada de (3x − 1)^{4}?',r:96,u:'',pista:'Fuera hay una potencia cuarta y dentro 3x − 1.',sol:'4(3x − 1)^{3} · 3 = 12(3x − 1)^{3}. En 1: 12 · 8 = 96. Olvidar el 3 de dentro daría 32.',py:'f=lambda x:(3*x-1)**4\nprint(round((f(1.0001)-f(.9999))/0.0002,2))'},
{p:'El coste por hora de un servidor con x procesos es C(x) = x^{2} − 12x + 50. ¿Con cuántos procesos es mínimo?',r:6,u:'procesos',pista:'Iguala la derivada a cero.',sol:'C′(x) = 2x − 12 = 0 da x = 6. La derivada pasa de negativa a positiva, así que es un mínimo. Cuesta 14.',py:'print(min(range(50),key=lambda x:x*x-12*x+50))'}],
reto:{t:'Derivar un polinomio',p:['Un polinomio se guarda como lista de coeficientes, del grado 0 en adelante. `[7, -3, 5]` es 7 − 3x + 5x^{2}. Escribe `derivar(p)`, que devuelve la lista de su derivada. La derivada de una constante es `[0]`.'],
plantilla:String.raw`def derivar(p):
    # El coeficiente de grado i pasa a la posición i - 1 multiplicado por i
    pass`,
solucion:String.raw`def derivar(p):
    if len(p) <= 1:
        return [0]
    return [i * p[i] for i in range(1, len(p))]`,
casos:[['derivar([7, -3, 5])','[-3, 10]'],['derivar([4])','[0]'],['derivar([0, 0, 0, 1])','[0, 0, 3]'],['derivar([1, 1])','[1]'],['derivar(derivar([0, 0, 0, 1]))','[0, 6]']],
comentario:'El último caso es la segunda derivada de x^{3}, que vale 6x. Esto es derivación simbólica: el resultado es exacto porque trabaja con las reglas y no con aproximaciones.'},
practica:['Las bibliotecas de aprendizaje automático no usan fórmulas aproximadas ni álgebra a mano. Registran las operaciones del programa y aplican la regla de la cadena a cada una. Se llama derivación automática y da resultados precisos.','La fórmula centrada sigue siendo muy útil para comprobar. Si has programado una derivada, compárala con la aproximada en unos cuantos puntos. Una diferencia grande delata un error de signo o de regla.','En un gráfico de servidores, el valor puede ser normal y la derivada preocupante. Un disco al 60 % que sube un 5 % por hora necesita atención antes que otro al 80 % que no se mueve.'],
errores:[
['Derivar un producto multiplicando derivadas','x · x tiene derivada 2x. El producto de las derivadas daría 1 · 1 = 1.'],
['Olvidar la derivada de dentro','En una composición falta un factor. Es el error más común con potencias de paréntesis y con exponenciales.'],
['Creer que derivada cero significa máximo','Puede ser un mínimo o ninguna de las dos cosas. Comprueba el signo a los dos lados.'],
['Tomar un h diminuto por precaución','Por debajo de cierto tamaño manda el redondeo. Para la centrada suele funcionar un h del orden de 10^{−5}, según la función y la escala.']],
test:[
['¿Qué indica f′(4) = −3?',['Que la función vale −3 en x = 4 y desde ahí empieza a crecer','Que cerca de 4 la función baja unas 3 unidades por cada unidad de x','Que la función toma valores negativos cerca de 4'],1,'La derivada habla del ritmo de cambio, no del valor.'],
['¿Cuál es la derivada de x^{5}?',['5x^{4}','x^{4}','5x^{5}'],0,'El exponente baja multiplicando y se resta uno.'],
['¿Dónde no es derivable |x|?',['En 0','En ningún punto','En los negativos'],0,'Las pendientes a los dos lados son −1 y 1. Hay un pico.'],
['La derivada cambia de negativa a positiva en x = 2. ¿Qué hay ahí?',['Un máximo','Un mínimo','Un punto sin tangente'],1,'La función bajaba y empieza a subir.'],
['f(10) = 100 y f′(10) = 4. ¿Cuánto vale f(10,5) aproximadamente?',['102','104','104,5'],0,'100 + 4 · 0,5 = 102, con la aproximación lineal.']],
fuentes:[['OpenStax · Cálculo volumen 1, definir la derivada','https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/3-1-definir-la-derivada'],['OpenStax · Cálculo volumen 1, derivadas: conceptos clave','https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/3-conceptos-clave'],['Wikipedia · Derivada','https://es.wikipedia.org/wiki/Derivada']]
})

ampliar('02.08',{
minutos:60,
clave:'La integral acumula: suma infinitos trozos muy finos para obtener un total. Si conoces la velocidad en cada instante, la integral te da la distancia. Es el camino inverso de la derivada.',
objetivos:['Interpretar una integral como área con signo y como cantidad acumulada.','Aproximar una integral con rectángulos y con trapecios.','Calcular integrales sencillas con una primitiva.','Elegir el número de tramos según el error que admites.'],
requiere:['02.07'],
abre:['04.05','04.10','23.07'],
desarrollo:[
{t:'Sumar cuando el ritmo cambia',p:[
'Un grifo que da 6 litros por minuto durante 5 minutos llena 30 litros. Basta con multiplicar. ¿Y si alguien va abriendo el grifo y el caudal cambia a cada instante?',
'La solución es partir el tiempo en trozos cortos. En cada trozo el caudal apenas cambia, así que multiplicas como antes y sumas todos los resultados. Con trozos más finos, el error es menor.',
'El límite de esa suma, cuando los trozos se hacen tan finos como quieras, es la **integral**. El símbolo ∫ es una S estirada, de suma.']},
{t:'Un área con signo',p:[
'Si dibujas el caudal en función del tiempo, cada trozo es un rectángulo: base por altura. La integral es el área entre la curva y el eje.',
{figura:`<svg viewBox="0 0 560 230" role="img" aria-label="Área bajo una curva aproximada con ocho rectángulos"><path d="M40 20V200H530" fill="none" stroke="#8fa8a0" stroke-width="2"/>${Array.from({length:8},(_,i)=>{const h=(60+110*Math.sin((i+.5)/8*2.6)).toFixed(1);return `<rect x="${50+i*56}" y="${(200-h).toFixed(1)}" width="56" height="${h}" fill="#b4edcf" stroke="#0e6e62"/>`}).join('')}<path d="${Array.from({length:81},(_,i)=>(i?'L':'M')+(50+i*5.6).toFixed(1)+' '+(200-60-110*Math.sin(i/80*2.6)).toFixed(1)).join('')}" fill="none" stroke="#103b34" stroke-width="3"/><text x="285" y="221" text-anchor="middle" fill="#49645f" font-size="13">tiempo</text></svg>`,pie:'Ocho rectángulos con la altura tomada en el centro de cada tramo. Lo que sobra en un lado compensa parte de lo que falta en el otro.'},
'Las zonas por debajo del eje cuentan como negativas. Si la función es la velocidad y el coche da marcha atrás, la integral resta. El resultado es el desplazamiento, la diferencia entre salida y llegada, y no los kilómetros que marca el cuentakilómetros.']},
{t:'El puente con la derivada',p:[
'La posición es lo acumulado por la velocidad, y la velocidad es la derivada de la posición. Son operaciones contrarias. Eso es el **teorema fundamental del cálculo**.',
'La consecuencia práctica es enorme. Para calcular el área de f entre a y b, busca una función F cuya derivada sea f, llamada **primitiva**, y resta: F(b) − F(a). No hace falta sumar nada.',
'Ejemplo: el área de x^{2} entre 0 y 3. Una primitiva es x^{3}/3, porque su derivada es x^{2}. El resultado es 27/3 − 0 = 9.']},
{t:'Cuando no hay fórmula',p:[
'Muchas funciones no tienen una primitiva que se pueda escribir con las operaciones habituales. La curva de campana e^{−x²}, base de media estadística, es un ejemplo. Y en la vida real a menudo no hay función, solo medidas de un sensor cada segundo.',
'Entonces se integra numéricamente. La **regla del trapecio** une cada pareja de medidas con una recta y suma las áreas. Suele acertar mucho más que tomar rectángulos con la altura de un extremo.',
'Si divides cada tramo por la mitad, el error de los trapecios baja unas cuatro veces en funciones suaves. Esto permite estimar el error sin conocer la respuesta: calcula con n tramos, repite con 2n y mira cuánto cambia.']},
{t:'Integrales que ya usas',p:[
{lista:['La energía consumida es la integral de la potencia. De ahí el kilovatio hora: potencia por tiempo.','La probabilidad de que una medida caiga entre dos valores es el área bajo su curva, como verás en [[04.05]].','La media de una función en un intervalo es su integral dividida entre la longitud del intervalo.','El término integral de un control PID acumula el error pasado para corregir una desviación persistente.']}]}
],
formal:[
{n:'Integral definida',f:'∫_{a}^{b} f(x) dx = lim_{n→∞} Σ_{i=1}^{n} f(x_{i}) · Δx, con Δx = (b − a)/n',d:'x_{i} es un punto cualquiera del tramo i. El límite existe si f es continua en [a, b].'},
{n:'Teorema fundamental',f:'∫_{a}^{b} f(x) dx = F(b) − F(a), si F′ = f',d:'Convierte una suma infinita en una resta.'},
{n:'Primitiva de una potencia',f:'∫ x^{n} dx = x^{n+1}/(n + 1) + C, con n ≠ −1',d:'C es una constante cualquiera. Para n = −1 la primitiva es ln |x| + C.'},
{n:'Regla del trapecio',f:'T = Δx · (f(x_{0})/2 + f(x_{1}) + … + f(x_{n−1}) + f(x_{n})/2)',d:'Los extremos cuentan la mitad porque pertenecen a un solo trapecio.'},
{n:'Valor medio',f:'media = (1/(b − a)) · ∫_{a}^{b} f(x) dx',d:'La altura del rectángulo que tiene la misma base y la misma área.'}],
ejemplo:{t:'¿Cuánto ha gastado el servidor?',p:[
'Un medidor anota la potencia de un servidor cada hora. A las 0, 1, 2, 3 y 4 horas marca 200, 260, 320, 280 y 220 vatios. ¿Cuánta energía ha consumido?',
'Cada tramo dura 1 hora. El área de un trapecio es la media de sus dos alturas por la base.'],
traza:{cab:['Tramo','Media de los extremos','Energía','Acumulado'],filas:[['0 a 1 h','(200 + 260)/2 = 230 W','230 Wh','230 Wh'],['1 a 2 h','(260 + 320)/2 = 290 W','290 Wh','520 Wh'],['2 a 3 h','(320 + 280)/2 = 300 W','300 Wh','820 Wh'],['3 a 4 h','(280 + 220)/2 = 250 W','250 Wh','1.070 Wh']]},
fin:['Son 1.070 vatios hora, 1,07 kWh. La potencia media ha sido 1.070/4 = 267,5 W. No coincide con la media de las cinco lecturas, que es 256, porque las de los extremos representan media hora y las demás una hora.','Con la fórmula sale lo mismo: 1 · (100 + 260 + 320 + 280 + 110) = 1.070.','Si entre dos lecturas hubo un pico de 900 W, esta cuenta no lo sabe. Ninguna regla de integración recupera lo que no se midió.']},
codigo:[{t:'Rectángulos contra trapecios',p:['Se calcula el área de x^{2} entre 0 y 3, que vale exactamente 9. Fíjate en cómo baja el error de cada método al duplicar los tramos.'],
src:String.raw`def f(x):
    return x * x

def rectangulos(f, a, b, n):
    dx = (b - a) / n
    return sum(f(a + i * dx) for i in range(n)) * dx

def trapecios(f, a, b, n):
    dx = (b - a) / n
    dentro = sum(f(a + i * dx) for i in range(1, n))
    return dx * (f(a) / 2 + dentro + f(b) / 2)

print(" tramos  rectáng.    error trapecios    error")
for n in [3, 6, 12, 24, 48]:
    r, t = rectangulos(f, 0, 3, n), trapecios(f, 0, 3, n)
    print(f"{n:>6} {r:>9.5f} {9 - r:>8.5f} {t:>9.5f} {t - 9:>8.5f}")

# Estimar el error sin conocer la respuesta
t1, t2 = trapecios(f, 0, 3, 24), trapecios(f, 0, 3, 48)
print(f"cambio al duplicar: {abs(t1 - t2):.4f}")
print(f"error estimado con 48: {abs(t1 - t2) / 3:.4f}")`,
observa:['El error de los rectángulos se reduce a la mitad y el de los trapecios a la cuarta parte. Con 48 tramos, la diferencia es enorme.','Dividir el cambio entre 3 da una buena estimación del error que queda, porque el error se ha dividido entre 4 y el cambio son las otras tres partes.']}],
ejercicios:[
{p:'Calcula la integral de 3x^{2} + 2 entre 1 y 4.',r:69,u:'',pista:'Una primitiva es x^{3} + 2x.',sol:'F(4) = 64 + 8 = 72 y F(1) = 1 + 2 = 3. La diferencia es 69.',py:'print((4**3+8)-(1+2))'},
{p:'Un robot lleva velocidad v(t) = 6 − 2t metros por segundo. ¿A qué distancia de la salida está en t = 5 segundos? Una posición por detrás de la salida se escribe en negativo.',r:5,u:'m',pista:'Integra v entre 0 y 5. A partir de t = 3 va hacia atrás.',sol:['La primitiva es 6t − t^{2}. En 5: 30 − 25 = 5 metros.','Ha recorrido más: 9 metros hacia delante y 4 hacia atrás, 13 en total. La integral da el desplazamiento.'],py:'print(6*5-25)'},
{p:'Un sensor de caudal mide 2, 4, 5 y 3 litros por minuto en los minutos 0, 10, 20 y 30. ¿Cuántos litros han pasado, con la regla del trapecio?',r:115,u:'litros',pista:'La base de cada tramo es 10.',sol:'10 · (2/2 + 4 + 5 + 3/2) = 10 · 11,5 = 115 litros.',py:'print(10*(1+4+5+1.5))'}],
reto:{t:'Trapecios con tiempos irregulares',p:['Un sensor no siempre mide a intervalos iguales. Escribe `acumulado(tiempos, valores)`. Aplica la regla del trapecio a cada pareja de medidas seguidas y devuelve la lista de lo acumulado en cada instante, empezando en 0. Con listas vacías devuelve `[]`.'],
plantilla:String.raw`def acumulado(tiempos, valores):
    total = 0
    salida = []
    # Suma el área de cada trapecio y guarda el total parcial
    return None`,
solucion:String.raw`def acumulado(tiempos, valores):
    total = 0
    salida = []
    for i in range(len(tiempos)):
        if i > 0:
            base = tiempos[i] - tiempos[i - 1]
            total += base * (valores[i] + valores[i - 1]) / 2
        salida.append(total)
    return salida`,
casos:[['acumulado([0, 1, 2, 3, 4], [200, 260, 320, 280, 220])','[0, 230, 520, 820, 1070]'],['acumulado([0, 1, 4], [2, 2, 2])','[0, 2, 8]'],['acumulado([5], [9])','[0]'],['acumulado([], [])','[]'],['acumulado([0, 2, 4], [3, 0, -3])','[0, 3, 0]']],
comentario:'Guardar los parciales permite responder «cuánto se consumió entre dos momentos» con una sola resta, igual que F(b) − F(a).'},
practica:['En código científico se usa `scipy.integrate.quad`, que coloca más puntos donde la función cambia deprisa y devuelve también una estimación del error. Léela: si es grande, no te fíes del resultado.','Los móviles estiman el movimiento integrando la aceleración para obtener velocidad y otra vez para obtener posición. Un error pequeño y constante en el sensor se acumula y crece con el cuadrado del tiempo. Por eso se combina con el GPS, como verás en [[23.08]].','Si trabajas con datos de consumo o de tráfico, pregunta si cada valor es un ritmo o un total del periodo. Integrar totales, o sumar ritmos sin multiplicar por el tiempo, es un error muy común.'],
errores:[
['Confundir desplazamiento con distancia recorrida','La integral de la velocidad resta los tramos hacia atrás. Para la distancia hay que integrar su valor absoluto.'],
['Olvidar el límite inferior','F(b) solo es la respuesta si F(a) vale 0. Hay que restar siempre.'],
['Sumar lecturas sin multiplicar por el tiempo','200 + 260 + 320 vatios no es una energía. Falta la base de cada rectángulo.'],
['Integrar un producto multiplicando las integrales','No funciona, igual que no funcionaba con derivadas. La integral de x · x entre 0 y 1 es 1/3, y (1/2) · (1/2) es 1/4.']],
test:[
['Si f es el caudal en litros por minuto, ¿qué es su integral entre 0 y 10 minutos?',['El caudal final','Los litros que han pasado','La variación del caudal'],1,'Acumula ritmo por tiempo, y el resultado son litros.'],
['¿Cuál es una primitiva de 2x?',['x^{2}','2','2x^{2}'],0,'La derivada de x^{2} es 2x. También valen x^{2} + 5 y todas las demás constantes.'],
['Una función vale −4 en todo el intervalo de 0 a 3. ¿Cuánto vale su integral?',['12','−12','−4'],1,'El área queda bajo el eje y cuenta con signo negativo.'],
['Duplicas los tramos en la regla del trapecio con una función suave. ¿Qué pasa con el error?',['Se reduce a la mitad, como el tamaño del tramo','Se reduce a la cuarta parte más o menos','No cambia si la función es suave'],1,'El error es proporcional al cuadrado del tamaño del tramo.'],
['¿Qué dice el teorema fundamental del cálculo?',['Que integrar y derivar son operaciones inversas','Que toda función tiene máximo','Que las áreas son siempre positivas'],0,'Gracias a eso, un área se calcula restando dos valores de una primitiva.']],
fuentes:[['OpenStax · Cálculo volumen 1, integración: conceptos clave','https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/5-conceptos-clave'],['OpenStax · Calculus Volume 1, The Definite Integral (inglés)','https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral'],['Wikipedia · Regla del trapecio','https://es.wikipedia.org/wiki/Regla_del_trapecio']]
})

ampliar('02.09',{
minutos:65,
clave:'El gradiente señala hacia dónde sube más rápido una función de varias variables. Para bajar, camina en sentido contrario con pasos cortos. Con esa idea se entrenan casi todas las redes neuronales.',
objetivos:['Calcular derivadas parciales y formar el gradiente.','Dar pasos de descenso a mano y seguir su avance.','Reconocer un paso demasiado grande o demasiado pequeño.','Explicar qué garantiza y qué no garantiza el descenso de gradiente.'],
requiere:['02.02','02.07'],
abre:['04.09','21.01','21.06'],
desarrollo:[
{t:'Bajar una montaña con niebla',p:[
'Estás en una ladera con niebla cerrada y quieres llegar al valle. No ves más allá de tus pies, pero notas hacia dónde se inclina el suelo. Das un paso cuesta abajo, vuelves a tantear y repites.',
'Eso es el **descenso de gradiente**. La altura es la función que quieres hacer pequeña, por ejemplo el error de un modelo. Tu posición son los valores que puedes ajustar.']},
{t:'Una derivada por cada variable',p:[
'Si la función depende de dos variables, hay una pendiente en cada dirección. La **derivada parcial** respecto a x se calcula como siempre, tratando las demás variables como si fueran números fijos.',
'Con f(x, y) = x^{2} + 3y^{2}, la parcial respecto a x es 2x, porque 3y^{2} no cambia al mover x. La parcial respecto a y es 6y.',
'Junta las parciales en un vector y tienes el **gradiente**. En el punto (4, 1) es (8, 6). Señala la dirección en la que la función sube más rápido, y su norma, 10, dice con qué pendiente.']},
{t:'El algoritmo',p:[
'Para bajar se resta: punto nuevo = punto − η · gradiente. La letra η (eta) es la **tasa de aprendizaje**, que regula la longitud del paso.',
'Cerca del mínimo el gradiente se hace pequeño y los pasos se acortan solos. Se para cuando la norma del gradiente es casi cero, cuando la función deja de mejorar o cuando se agota un máximo de vueltas.',
{figura:`<svg viewBox="0 0 560 230" role="img" aria-label="Curvas de nivel elípticas y camino del descenso hacia el centro">${[[200,95],[150,71],[100,47],[50,24]].map(([a,b])=>`<ellipse cx="280" cy="115" rx="${a}" ry="${b}" fill="none" stroke="#8fa8a0" stroke-width="2"/>`).join('')}<path d="M440 65L408 95L380 107L357 111.8L340 113.7L326 114.5L315 115L300 115" fill="none" stroke="#0e6e62" stroke-width="4"/>${[[440,65],[408,95],[380,107],[357,111.8],[340,113.7],[326,114.5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#103b34"/>`).join('')}<circle cx="280" cy="115" r="6" fill="#b4552d"/><text x="272" y="106" text-anchor="middle" fill="#b4552d" font-size="13">mínimo</text></svg>`,pie:'Cada elipse une puntos con la misma altura. El gradiente es perpendicular a ellas, así que el camino no va recto hacia el centro.'}]},
{t:'El tamaño del paso',p:[
'Con f(x) = x^{2}, el paso es x ← x − η · 2x = (1 − 2η) · x. Todo depende de ese factor.',
{tabla:{cab:['η','Factor 1 − 2η','Qué ocurre partiendo de 10'],filas:[['0,01','0,98','Baja, pero necesita más de cien pasos'],['0,1','0,8','10; 8; 6,4; 5,12… baja con calma'],['0,5','0','Llega en un paso'],['0,9','−0,8','Salta de un lado a otro y acaba bajando'],['1,1','−1,2','10; −12; 14,4… se aleja cada vez más']]}},
'En problemas reales no se conoce la fórmula y η se elige probando. Si el error sube o aparecen valores enormes, redúcelo.']},
{t:'Qué puede salir mal',p:[
'El método solo ve los alrededores. Si hay varios valles, puede terminar en uno que no es el más bajo: un **mínimo local**. Si la función es **convexa**, con forma de cuenco, no hay ese peligro, porque todo mínimo local es el global.',
'También puede quedarse casi parado en una meseta o en un **punto de silla**, donde se sube en una dirección y se baja en otra.',
'Con millones de datos, calcular el gradiente completo cuesta demasiado. Se estima con unos pocos ejemplos elegidos al azar, un **minilote**. Cada paso es más torpe, pero se dan muchísimos más en el mismo tiempo.']}
],
formal:[
{n:'Derivada parcial',f:'∂f/∂x = lim_{h→0} (f(x + h, y) − f(x, y)) / h',d:'Solo se mueve x. Las demás variables se mantienen fijas.'},
{n:'Gradiente',f:'∇f = (∂f/∂x_{1}, ∂f/∂x_{2}, …, ∂f/∂x_{n})',d:'Dirección de máximo crecimiento. Es perpendicular a las curvas de nivel.'},
{n:'Paso de descenso',f:'x_{k+1} = x_{k} − η · ∇f(x_{k}), con η > 0',d:'Si el gradiente no es cero y η es suficientemente pequeño, la función disminuye.'},
{n:'Condición de mínimo',f:'si x* es un mínimo interior y f es derivable, ∇f(x*) = 0',d:'Al revés no vale: un gradiente nulo también aparece en máximos y puntos de silla.'},
{n:'Convexidad',f:'f(t·a + (1 − t)·b) ≤ t·f(a) + (1 − t)·f(b), con 0 ≤ t ≤ 1',d:'El segmento que une dos puntos de la gráfica nunca queda por debajo de ella.'}],
ejemplo:{t:'Tres pasos cuesta abajo',p:[
'Minimiza f(x, y) = x^{2} + 3y^{2} desde (4, 1) con η = 0,1. El gradiente es (2x, 6y).',
{pasos:[['Primer gradiente','En (4, 1) vale (8, 6).'],['Primer paso','(4 − 0,1 · 8, 1 − 0,1 · 6) = (3,2; 0,4).'],['Repetir','Se recalcula el gradiente en el punto nuevo. Nunca se reutiliza el anterior.']]}],
traza:{cab:['Paso','(x, y)','Gradiente','f(x, y)'],filas:[['0','(4; 1)','(8; 6)','19'],['1','(3,2; 0,4)','(6,4; 2,4)','10,72'],['2','(2,56; 0,16)','(5,12; 0,96)','6,63'],['3','(2,048; 0,064)','(4,096; 0,384)','4,21']]},
fin:['La y se acerca a 0 más deprisa que la x: su factor es 1 − 0,6 = 0,4 y el de x es 0,8. La dirección con más curvatura se corrige antes.','Si subes η a 0,4, el factor de y es 1 − 2,4 = −1,4 y diverge, aunque a x le iría muy bien. La dirección más empinada limita el paso de todas. Por eso ayuda poner las variables en la misma escala.']},
codigo:[{t:'Descenso con varias tasas',p:['La misma función y el mismo punto de partida, con tres valores de η. Uno de ellos se dispara.'],
src:String.raw`def f(p):
    x, y = p
    return x * x + 3 * y * y

def gradiente(p):
    x, y = p
    return 2 * x, 6 * y

def descenso(p, eta, max_pasos=500):
    for k in range(max_pasos):
        gx, gy = gradiente(p)
        norma = (gx * gx + gy * gy) ** 0.5
        if norma < 0.001:
            return p, k, "llega"
        if norma > 1000000:
            return p, k, "se dispara"
        p = (p[0] - eta * gx, p[1] - eta * gy)
    return p, max_pasos, "agota los pasos"

for eta in [0.002, 0.1, 0.25, 0.32, 0.4]:
    (x, y), pasos, fin = descenso((4, 1), eta)
    detalle = f"f = {f((x, y)):.6f}" if fin != "se dispara" else ""
    print(f"eta {eta:<6} {fin:<16} pasos {pasos:>3}  {detalle}")`,
observa:['Pasar de 0,25 a 0,32 empeora, porque y rebota de un lado a otro y casi no se acerca. El límite está en 1/3: a partir de ahí, y deja de acercarse.','Cambia el 3 de la función por un 30 y ajusta el gradiente. Tendrás que reducir η diez veces, y x tardará mucho más en llegar.']}],
ejercicios:[
{p:'f(x, y) = x^{2}y + 5y. ¿Cuánto vale la derivada parcial respecto a y en (3, 2)?',r:14,u:'',pista:'Trata x como un número fijo.',sol:'∂f/∂y = x^{2} + 5. En x = 3 vale 9 + 5 = 14. El valor de y no interviene.',py:'f=lambda x,y:x*x*y+5*y\nprint(round((f(3,2.001)-f(3,1.999))/0.002,4))'},
{p:'Minimizas f(x) = (x − 5)^{2} desde x = 1 con η = 0,25. ¿Dónde estás tras dos pasos?',r:4,u:'',pista:'La derivada es 2(x − 5).',sol:'Paso 1: 1 − 0,25 · (−8) = 3. Paso 2: 3 − 0,25 · (−4) = 4. La distancia a 5 se reduce a la mitad cada vez.',py:'x=1\nfor _ in range(2):x-=0.25*2*(x-5)\nprint(x)'},
{p:'El gradiente en un punto es (−6, 8). ¿Cuál es su norma, es decir, la pendiente máxima en ese punto?',r:10,u:'',pista:'Es la longitud de un vector.',sol:'√(36 + 64) = 10. Para bajar hay que moverse en la dirección (6, −8).',py:'print((36+64)**.5)'}],
reto:{t:'Descenso general',p:['Escribe `minimizar(grad, inicio, eta, pasos)`. `grad` es una función que recibe una lista y devuelve la lista con el gradiente. Da exactamente `pasos` pasos y devuelve el punto final, con cada componente redondeada a 4 decimales. Debe servir para cualquier número de variables y no modificar la lista `inicio`.'],
plantilla:String.raw`def minimizar(grad, inicio, eta, pasos):
    p = inicio[:]
    # Repite: calcula el gradiente en p y muévete en contra
    return None

def g1(p):
    return [2 * (p[0] - 5)]

def g2(p):
    return [2 * p[0], 6 * p[1]]`,
solucion:String.raw`def minimizar(grad, inicio, eta, pasos):
    p = inicio[:]
    for _ in range(pasos):
        g = grad(p)
        p = [x - eta * d for x, d in zip(p, g)]
    return [round(x, 4) for x in p]

def g1(p):
    return [2 * (p[0] - 5)]

def g2(p):
    return [2 * p[0], 6 * p[1]]`,
casos:[['minimizar(g1, [1], 0.25, 2)','[4]'],['minimizar(g2, [4, 1], 0.1, 3)','[2.048, 0.064]'],['minimizar(g2, [4, 1], 0.1, 0)','[4, 1]'],['minimizar(g1, [1], 0.25, 60)','[5]'],['minimizar(g2, [0, 0], 0.1, 10)','[0, 0]']],
comentario:'El gradiente se calcula una vez por paso y todas las componentes se actualizan a la vez. Si actualizaras x y luego usaras la x nueva para calcular la parcial de y, estarías aplicando otro método.'},
practica:['Al entrenar un modelo, dibuja siempre el error frente al número de pasos. Una curva que sube pide una tasa menor. Una que baja casi en horizontal pide una mayor. Una con mucho ruido suele venir de minilotes pequeños.','Las bibliotecas ofrecen variantes como Adam, que adapta el paso de cada variable. Siguen siendo descenso de gradiente y siguen necesitando una tasa razonable.','No todo se optimiza así. Si la función no es derivable, o las variables son enteras, hacen falta otras técnicas. Y si el problema es lineal o cuadrático, a menudo hay una solución directa.'],
errores:[
['Sumar el gradiente en lugar de restarlo','Sumar sube. Es lo correcto si quieres un máximo y un desastre si buscas un mínimo.'],
['Pensar que el gradiente apunta al mínimo','Su opuesto indica la bajada más rápida desde donde estás. En un valle alargado, eso puede desviarse bastante del camino directo.'],
['Tomar un gradiente casi nulo por un éxito','Puede ser una meseta o un punto de silla. Prueba desde varios puntos de partida.'],
['No escalar las variables','Si una va de 0 a 1 y otra de 0 a un millón, el paso que sirve para una es malo para la otra.']],
test:[
['¿Hacia dónde apunta el gradiente?',['Hacia donde la función crece más rápido','Hacia el mínimo más cercano de la función','Hacia el origen de coordenadas'],0,'Para bajar se avanza en sentido contrario.'],
['El error aumenta en cada paso y acaba en cifras enormes. ¿Qué pruebas primero?',['Aumentar la tasa','Reducir la tasa','Dar más pasos'],1,'Es el síntoma de un paso demasiado grande, que salta por encima del valle.'],
['¿Cuál es el gradiente de f(x, y) = 5x + 2y?',['(5, 2)','(5x, 2y)','7'],0,'Las parciales son constantes. Un plano tiene la misma inclinación en todas partes.'],
['¿Cuándo es seguro que un mínimo local es el global?',['Cuando la tasa es pequeña','Cuando la función es convexa','Cuando hay pocas variables'],1,'Una función con forma de cuenco no tiene valles secundarios.'],
['¿Para qué se usan minilotes?',['Para obtener el gradiente exacto','Para dar muchos pasos aproximados y baratos','Para evitar elegir la tasa'],1,'El gradiente estimado tiene ruido, pero cuesta mucho menos.']],
fuentes:[['OpenStax · Cálculo volumen 3, derivadas direccionales y el gradiente','https://openstax.org/books/c%C3%A1lculo-volumen-3/pages/4-6-derivadas-direccionales-y-el-gradiente'],['Google · Descenso de gradiente (inglés)','https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent'],['Wikipedia · Descenso del gradiente','https://es.wikipedia.org/wiki/Descenso_del_gradiente']]
})

ampliar('02.10',{
minutos:60,
clave:'Un ordenador guarda los decimales con un número limitado de cifras, así que casi todos quedan un poco redondeados. El error de cada cuenta es minúsculo. El problema aparece cuando una operación lo agranda o cuando comparas esperando exactitud.',
objetivos:['Explicar por qué 0,1 no se guarda de forma exacta.','Medir un error absoluto y uno relativo.','Detectar una resta que pierde cifras y reescribirla.','Comparar decimales y representar dinero de forma segura.'],
requiere:['01.03','02.06'],
abre:['06.02','20.10','22.09'],
desarrollo:[
{t:'Una suma que no cuadra',p:[
'En casi cualquier lenguaje, 0,1 + 0,2 da 0,30000000000000004 y la comparación con 0,3 es falsa. No es un fallo del ordenador. Es la consecuencia de escribir con un número fijo de cifras.',
'Te pasa también en decimal. Con cuatro cifras, 1/3 es 0,3333. Si lo sumas tres veces obtienes 0,9999. En binario ocurre con 1/10: su desarrollo es 0,0001100110011… y no termina nunca. Se corta y se guarda el número más cercano que cabe.',
'Solo son exactas las fracciones cuyo denominador es una potencia de dos: 0,5, 0,25, 0,375. Y los enteros, hasta cierto tamaño.']},
{t:'Coma flotante: notación científica en binario',p:[
'Los decimales habituales siguen la norma IEEE 754 con 64 bits: 1 para el signo, 11 para el exponente y 52 para las cifras. Con el uno inicial, que se da por supuesto, son 53 cifras binarias, unas 16 decimales.',
'Lo que está limitado es el número de **cifras significativas**, no los decimales. Entre 1 y 2, dos números vecinos distan unos 2,2 · 10^{−16}. Alrededor de 10^{16} distan 2: sumar 1 puede no cambiar nada.',
'Imagina una regla cuyas marcas se van separando a medida que te alejas del cero.']},
{t:'Error absoluto y error relativo',p:[
'Fallar por 1 centímetro al medir una mesa es distinto que al medir una pieza de motor. El **error absoluto** es la diferencia con el valor real. El **error relativo** la divide entre ese valor.',
'Cada operación en coma flotante introduce un error relativo de 1,1 · 10^{−16} como mucho. Es insignificante. Lo peligroso es lo que venga después.']},
{t:'Cancelación: restar números casi iguales',p:[
'Tienes dos medidas con seis cifras fiables, 1,23456 y 1,23455. Al restarlas queda 0,00001. Las cifras buenas se han anulado y lo que queda depende de la última, la más dudosa. El error absoluto no ha cambiado y el relativo se ha disparado.',
'Se llama **cancelación**. A menudo se evita con álgebra. √(x + 1) − √x con x enorme es una resta peligrosa. La expresión 1/(√(x + 1) + √x) es igual en teoría y no resta nada parecido.',
'Hay problemas delicados por naturaleza, en los que un cambio minúsculo en los datos mueve mucho la respuesta. Se dice que están **mal condicionados**, y ahí ningún truco de cálculo sustituye a mejores datos.']},
{t:'Costumbres que evitan sustos',p:[
{lista:['No compares decimales con `==`. Comprueba si la diferencia es pequeña, con `math.isclose`.','Guarda el dinero en céntimos enteros o con un tipo decimal.','Al sumar muchos números de tamaños muy distintos, empieza por los pequeños o usa `math.fsum`.','No uses un decimal como contador de un bucle. Cuenta con enteros y divide.','Redondea al mostrar, no en los pasos intermedios.']},
{nota:'La página ejecuta Python en el navegador e imprime menos cifras de las que imprimiría Python en tu ordenador. Por eso los ejemplos muestran la diferencia con formato, para que se vea el error.'}]}
],
formal:[
{n:'Errores',f:'absoluto = |aprox − real|; relativo = |aprox − real| / |real|',d:'El relativo no está definido si el valor real es cero.'},
{n:'Modelo de redondeo',f:'fl(a ∘ b) = (a ∘ b)(1 + δ), con |δ| ≤ u',d:'∘ es suma, resta, producto o división, y fl es el resultado guardado. Con 64 bits, u = 2^{−53} ≈ 1,1 · 10^{−16}. Vale si no hay desbordamiento.'},
{n:'Épsilon de máquina',f:'ε = 2^{−52} ≈ 2,2 · 10^{−16}',d:'Distancia entre 1 y el siguiente número representable con 64 bits.'},
{n:'Comparación con tolerancia',f:'|a − b| ≤ máx(rel · máx(|a|, |b|), abs)',d:'La parte relativa sirve para números grandes y la absoluta para cuando se compara con cero.'},
{n:'Enteros exactos',f:'todos los enteros con |n| ≤ 2^{53} son exactos',d:'2^{53} = 9.007.199.254.740.992. A partir de ahí empiezan a faltar algunos.'}],
ejemplo:{t:'Trabajar con cuatro cifras',p:[
'Imagina una máquina que solo guarda 4 cifras significativas. Quieres calcular √1.001 − √1.000. El valor real es 0,015807.',
{pasos:[['Directo','√1.001 = 31,6386… se guarda 31,64. √1.000 = 31,6228… se guarda 31,62. La resta da 0,02.'],['Reescrito','1/(√1.001 + √1.000) = 1/(31,64 + 31,62) = 1/63,26 = 0,01581.']]}],
traza:{cab:['Método','Resultado','Error absoluto','Error relativo'],filas:[['Valor real','0,015807','',''],['Restar','0,02','0,0042','27 %'],['Reescribir','0,01581','0,000003','0,02 %']]},
fin:['Los dos métodos parten de las mismas raíces redondeadas y hacen pocas operaciones. La diferencia está en la resta: de cuatro cifras buenas ha dejado una.','Con 16 cifras ocurre lo mismo, solo que hacen falta números mayores para notarlo.']},
codigo:[{t:'Ver el error',p:['Se imprimen diferencias con muchos decimales. El tercer bloque repite el ejemplo anterior con números grandes.'],
src:String.raw`import math

print("0.1 + 0.2 == 0.3 ?", 0.1 + 0.2 == 0.3)
print(f"diferencia: {(0.1 + 0.2) - 0.3:.2e}")
print("0.25 + 0.5 == 0.75 ?", 0.25 + 0.5 == 0.75)

total = 0.0
for _ in range(10000):
    total += 0.1
print(f"10000 veces 0.1: error {total - 1000:.2e}")
centimos = 0
for _ in range(10000):
    centimos += 10
print("en céntimos:", centimos / 100, "exacto:", centimos == 100000)

print("1e16 + 1 - 1e16 =", f"{(1e16 + 1) - 1e16:.1f}")

print("      x        restando        reescrito")
for k in [4, 8, 12, 15]:
    x = 10.0 ** k
    a = math.sqrt(x + 1) - math.sqrt(x)
    b = 1 / (math.sqrt(x + 1) + math.sqrt(x))
    print(f"  10^{k:<3} {a:>15.6e} {b:>15.6e}")`,
observa:['Con 10^{15} la resta ya ha perdido casi todas las cifras y la versión reescrita sigue bien.','El error al sumar 0,1 diez mil veces es pequeño, pero suficiente para que falle un `==` o para que un bucle dé una vuelta de más.']}],
ejercicios:[
{p:'El valor real es 250 y tu programa da 249. ¿Cuál es el error relativo, en porcentaje?',r:0.4,tol:0.001,u:'%',pista:'Divide la diferencia entre el valor real.',sol:'1/250 = 0,004, un 0,4 %.',py:'print(100*1/250)'},
{p:'¿Cuál de estos números se guarda exacto en binario: 0,1; 0,2; 0,3; 0,375? Escríbelo.',r:0.375,u:'',pista:'Busca el que se puede escribir como fracción con denominador potencia de dos.',sol:'0,375 = 3/8. Los otros tienen un 5 en el denominador, que ninguna potencia de 2 contiene.',py:'from fractions import Fraction\nfor t in ["0.1","0.2","0.3","0.375"]:\n    if Fraction(float(t))==Fraction(t):print(t)'},
{p:'En una máquina con 3 cifras significativas, 1.000 + 4 se guarda como 1.000. ¿Cuánto da en ella sumar 4 a 1.000 cien veces, de una en una?',r:1000,u:'',pista:'¿Qué ocurre después de cada suma?',sol:'Cada suma da 1.004, que se redondea a 1.000. El total nunca se mueve. Si se suman antes los cuatros, salen 400, y el resultado es 1.400.',py:'x=1000\nfor _ in range(100):x=float("%.3g"%(x+4))\nprint(x)'}],
reto:{t:'Reparto justo al céntimo',p:['Escribe `repartir(centimos, personas)`. Reparte una cantidad entera de céntimos en partes lo más iguales posible y devuelve la lista. Si no es exacto, las primeras personas pagan un céntimo más. La suma debe coincidir siempre con el total. Si `personas` es 0 o menos, devuelve `None`.'],
plantilla:String.raw`def repartir(centimos, personas):
    # Usa cociente y resto, no divisiones con decimales
    return []`,
solucion:String.raw`def repartir(centimos, personas):
    if personas <= 0:
        return None
    base = centimos // personas
    sobran = centimos % personas
    return [base + 1 if i < sobran else base for i in range(personas)]`,
casos:[['repartir(1000, 3)','[334, 333, 333]'],['repartir(1000, 4)','[250, 250, 250, 250]'],['repartir(2, 5)','[1, 1, 0, 0, 0]'],['repartir(0, 2)','[0, 0]'],['repartir(500, 0)','None'],['sum(repartir(123457, 7))','123457']],
comentario:'Con decimales, 10,00 / 3 son 3,33 cada uno y se pierde un céntimo. En una factura, alguien tendrá que explicar dónde está. Con enteros, el resto dice exactamente cuánto falta por asignar.'},
practica:['En 1991, un sistema antimisiles Patriot contaba el tiempo en décimas de segundo con un valor de 0,1 recortado. Tras unas 100 horas encendido, el desfase era de un tercio de segundo y falló al seguir un misil. Murieron 28 personas.','Para importes, usa enteros o `decimal.Decimal` y decide por escrito cómo se redondea. Las normas contables y fiscales suelen decirlo.','En pruebas automáticas, compara con tolerancia: `math.isclose(a, b, rel_tol=1e-9)`. Al comparar con cero añade `abs_tol`, porque una tolerancia relativa de cero sigue siendo cero.'],
errores:[
['Pensar que es un fallo de Python','Ocurre en cualquier lenguaje que use coma flotante binaria. Cambia solo cuántas cifras muestra al imprimir.'],
['Redondear en cada paso','Cada redondeo intermedio añade un error nuevo. Guarda todas las cifras y redondea al final.'],
['Usar una tolerancia fija para todo','0,001 es enorme si comparas tamaños de átomos y ridículo si comparas distancias entre planetas. Usa una relativa.'],
['Creer que más cifras lo arreglan todo','Retrasan el problema. Una cancelación fuerte o un problema mal condicionado también pueden agotar 34 cifras.']],
test:[
['¿Por qué 0,1 no es exacto en coma flotante binaria?',['Porque es menor que el número más pequeño que se puede guardar','Porque su desarrollo en binario no termina','Porque Python lo redondea al imprimir'],1,'Igual que 1/3 en decimal, hay que cortarlo en algún punto.'],
['¿Qué operación es más arriesgada para la precisión?',['Multiplicar dos números grandes','Dividir entre 2','Restar dos números casi iguales'],2,'Las cifras correctas se anulan y quedan las dudosas.'],
['¿Cómo compararías dos resultados decimales?',['Con `a == b`, porque las dos cuentas son equivalentes','Comprobando que la diferencia es menor que una tolerancia','Convirtiéndolos en texto y comparando las cifras'],1,'La tolerancia debe tener en cuenta el tamaño de los números.'],
['¿Cuánto da (10^{16} + 1) − 10^{16} con 64 bits?',['1','0','2'],1,'Entre 10^{16} y el siguiente número representable hay 2, y el resultado se redondea a 10^{16}.'],
['¿Cómo guardarías el precio 19,99 en una tienda?',['1999 céntimos en un entero','19.99 en coma flotante','20, redondeado'],0,'Los enteros se suman sin error. También valdría un tipo decimal.']],
fuentes:[['Python · Aritmética de coma flotante, problemas y limitaciones','https://docs.python.org/es/3.11/tutorial/floatingpoint.html'],['Wikipedia · IEEE 754','https://es.wikipedia.org/wiki/IEEE_754'],['Python · Módulo decimal (inglés)','https://docs.python.org/3/library/decimal.html']]
})
