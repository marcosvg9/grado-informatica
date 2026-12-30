// Bloque 10 · Paradigmas de programación
ampliar('10.01',{
minutos:45,
clave:'Programar de forma imperativa es dar órdenes que cambian el estado: primero esto, después aquello. Es la forma más cercana a cómo trabaja el procesador. Para entender un programa así hay que saber qué contiene cada variable en cada momento.',
objetivos:['Describir el estado de un programa y cómo lo cambia cada instrucción.','Usar un invariante para comprobar que un bucle es correcto.','Reconocer los tres bloques con los que se construye cualquier programa.','Localizar los problemas que causa el estado compartido.'],
requiere:['09.05','09.06'],
abre:['10.02','10.06','10.08'],
desarrollo:[
{t:'Qué es un paradigma',p:[
'Un paradigma es una forma de organizar un programa y de pensar en él. El mismo problema se puede resolver dando órdenes, conectando objetos, componiendo funciones o describiendo el resultado. Ninguna es la buena para todo.',
'Python permite mezclarlas. En este bloque verás cada una por separado para reconocerlas y elegir. La imperativa es la que has usado hasta ahora en [[09.05]].']},
{t:'Estado e instrucciones',p:[
'El **estado** es el conjunto de valores que tienen las variables en un instante. Una **instrucción** lo transforma. El programa completo es una sucesión de estados, del inicial al final.',
'El orden importa. `x = x + 1` seguido de `x = x * 2` no da lo mismo que al revés. Con x = 3 salen 8 y 7. En una fórmula matemática eso no pasa, porque una letra vale siempre lo mismo.']},
{t:'Tres piezas bastan',p:[
'En los años sesenta se demostró que cualquier algoritmo se puede escribir con tres estructuras: **secuencia**, una instrucción tras otra; **selección**, con `if`; y **repetición**, con `while`. No hace falta saltar de una línea a otra cualquiera.',
'Esa disciplina se llama **programación estructurada**. Cada bloque tiene una entrada y una salida claras, así que se puede entender por separado. Antes abundaba la orden `goto`, que permitía saltar a cualquier punto y volvía muy difícil saber cómo se había llegado a una línea.',
'Al agrupar instrucciones en funciones se habla de programación **procedimental**. Es el siguiente paso para que el programa no sea un único texto largo.']},
{t:'Invariantes: una frase que siempre es cierta',p:[
'Para fiarse de un bucle no basta con probarlo. Busca una frase que sea verdad antes de empezar y siga siéndolo después de cada vuelta. En una suma: «`total` contiene la suma de los elementos ya recorridos».',
'Antes de empezar no hay ninguno recorrido y `total` es 0: se cumple. En cada vuelta se suma uno más: se mantiene. Al acabar, los recorridos son todos, así que `total` es la suma completa. Has demostrado que funciona para cualquier lista.']},
{t:'El coste de compartir estado',p:[
'Si varias funciones modifican la misma variable global, para entender una hay que conocer todas. Un fallo puede estar muy lejos de donde se nota.',
'Los otros paradigmas nacen en parte de aquí. Los objetos encierran el estado junto con las operaciones que lo cambian. La programación funcional evita cambiarlo. Puedes aplicar las dos ideas sin abandonar el estilo imperativo: estado pequeño, local y con un único responsable.']}
],
formal:[
{n:'Estado',f:'σ : variables → valores',d:'Una asignación x = e produce un estado igual, salvo que x vale lo que daba e en el anterior.'},
{n:'Secuencia',f:'ejecutar(A; B, σ) = ejecutar(B, ejecutar(A, σ))',d:'B empieza donde terminó A.'},
{n:'Terna de Hoare',f:'{P} S {Q}',d:'Si se cumple P antes de ejecutar S, y S termina, después se cumple Q.'},
{n:'Regla del invariante',f:'si {I y C} cuerpo {I}, entonces {I} while C: cuerpo {I y no C}',d:'Al salir del bucle se sabe que el invariante sigue siendo cierto y que la condición ha dejado de serlo.'}],
ejemplo:{t:'Dividir sin usar la división',p:['Se calcula el cociente y el resto de 17 entre 5 restando. El invariante es `17 = 5 * q + r`. Comprueba que se cumple en cada fila.',{codigo:'q, r = 0, 17\nwhile r >= 5:\n    r = r - 5\n    q = q + 1'}],
traza:{cab:['Vuelta','q','r','5 · q + r','¿r ≥ 5?'],filas:[['inicio','0','17','17','Sí'],['1','1','12','17','Sí'],['2','2','7','17','Sí'],['3','3','2','17','No. Fin']]},
fin:['Al salir se sabe que 17 = 5q + r y que r < 5. Con r mayor o igual que cero, esa es justo la definición de cociente y resto.','Además termina: r es un entero que baja 5 en cada vuelta. Con un divisor igual a 0 no bajaría y el bucle no acabaría nunca.']},
codigo:[{t:'Comprobar el invariante mientras se ejecuta',p:['`assert` detiene el programa si la condición es falsa. Aquí vigila el invariante en cada vuelta.'],
src:String.raw`def dividir(a, b):
    q, r = 0, a
    while r >= b:
        r = r - b
        q = q + 1
        assert a == b * q + r and r >= 0
        print(f"  q={q} r={r}")
    return q, r

print("17 entre 5")
print(dividir(17, 5))

# El orden de las instrucciones cambia el resultado
x = 3
x = x + 1
x = x * 2
y = 3
y = y * 2
y = y + 1
print(x, y)`,
observa:['Cambia `q = q + 1` por `q = q + 2`. La aserción falla en la primera vuelta y señala dónde se rompe la relación.']}],
ejercicios:[
{p:'Empieza con a = 2 y b = 7. Se ejecuta `a = a + b`, `b = a - b`, `a = a - b`. ¿Cuánto vale 10 · a + b al final?',r:72,pista:'Anota los dos valores después de cada línea.',sol:'a = 9, b = 2, a = 7. Los valores se han intercambiado, así que 10 × 7 + 2 = 72. En Python es más claro `a, b = b, a`.',py:'a,b=2,7\na=a+b\nb=a-b\na=a-b\nprint(10*a+b)'},
{p:'El bucle es `while a != b:` y dentro `if a > b: a = a - b` y `else: b = b - a`. Empezando con a = 48 y b = 36, ¿con qué valor terminan?',r:12,pista:'48 y 36, 12 y 36…',sol:'12 y 36, 12 y 24, 12 y 12. El invariante es que el máximo común divisor de a y b no cambia. Es el algoritmo de Euclides con restas.',py:'a,b=48,36\nwhile a!=b:\n    if a>b: a-=b\n    else: b-=a\nprint(a)'},
{p:'¿Cuántas vueltas da ese mismo bucle con a = 48 y b = 36?',r:3,u:'vueltas',pista:'Cuenta los cambios de la solución anterior.',sol:'De (48, 36) a (12, 36), a (12, 24) y a (12, 12). Son tres.',py:'a,b=48,36;n=0\nwhile a!=b:\n    n+=1\n    if a>b: a-=b\n    else: b-=a\nprint(n)'}],
reto:{t:'Potencia con pocas multiplicaciones',p:['Escribe `potencia(b, e)` para un exponente entero no negativo sin usar `**` ni `pow`. En cada vuelta, si e es impar multiplica el resultado por b. Después eleva b al cuadrado y divide e entre dos.','El invariante es: resultado × b^{e} no cambia de valor.'],
plantilla:String.raw`def potencia(b, e):
    resultado = 1
    while e > 0:
        # Mantén constante resultado * b elevado a e
        e = e - 1
    return resultado`,
solucion:String.raw`def potencia(b, e):
    resultado = 1
    while e > 0:
        if e % 2 == 1:
            resultado = resultado * b
        b = b * b
        e = e // 2
    return resultado`,
casos:[['potencia(2, 10)','1024'],['potencia(5, 0)','1'],['potencia(3, 5)','243'],['potencia(7, 1)','7'],['potencia(2, 100)','1267650600228229401496703205376']],
comentario:'Al terminar e vale 0 y b^{0} es 1, así que el invariante dice que `resultado` es la potencia buscada. Con e = 100 solo da 7 vueltas.'},
practica:['Los programas de microcontroladores, los sistemas operativos y los bucles que procesan muchos datos suelen escribirse en estilo imperativo, porque permite controlar qué se guarda y cuándo.','Cuando heredes una función larga, haz una lista de las variables que modifica. Si son más de cinco o seis, probablemente mezcla varias tareas y conviene partirla.','No hace falta escribir demostraciones formales. Pero poner el invariante en un comentario encima de un bucle delicado ayuda a quien lo cambie después, también a ti.'],
errores:[
['Suponer que una variable conserva su valor inicial','Tras reasignarla, el valor anterior se pierde. Guárdalo con otro nombre si lo necesitas.'],
['Comprobar un invariante a mitad del cuerpo','Puede romperse durante la vuelta y restaurarse al final. Se comprueba entre vueltas.'],
['Reutilizar una variable para dos cosas','`x` que primero es un índice y luego un total obliga a seguir toda la historia para entenderla.'],
['Creer que imperativo significa malo','Es una herramienta. Los problemas vienen de repartir los cambios de estado por todo el programa.']],
test:[
['¿Qué ocurre si inicializas `total` a cero dentro de cada vuelta de una suma?',['Conservas solo el último elemento','La suma se duplica','Nada, el resultado es el mismo'],0,'Cada reinicio borra lo que se llevaba sumado.'],
['¿Qué es el estado de un programa?',['El número de líneas','Los valores de sus variables en un instante','El sistema operativo en que se ejecuta'],1,'Cada instrucción lo transforma en otro.'],
['¿Cuáles son las estructuras básicas de la programación estructurada?',['Clases, objetos y herencia','Entrada, proceso y salida','Secuencia, selección y repetición'],2,'Con ellas se puede escribir cualquier algoritmo.'],
['¿Qué debe cumplir un invariante de bucle?',['Ser cierto antes de empezar y después de cada vuelta','Ser falso al empezar y volverse cierto en la última vuelta','Contener todas las variables del bucle'],0,'Junto con la condición de salida, explica qué se ha conseguido al terminar.'],
['¿Qué problema trae modificar una variable global desde muchas funciones?',['Que cada función trabaja con su propia copia de la variable','Que el valor depende de qué se haya ejecutado antes','Que Python impide leerla desde otra función'],1,'Para entender o probar una función hay que conocer la historia de las demás.']],
fuentes:[['Programación imperativa · Wikipedia','https://es.wikipedia.org/wiki/Programaci%C3%B3n_imperativa'],['Programación estructurada · Wikipedia','https://es.wikipedia.org/wiki/Programaci%C3%B3n_estructurada']]
})

ampliar('10.02',{
minutos:60,
clave:'Un objeto reúne unos datos y las operaciones que trabajan con ellos. La clase es el molde y cada instancia tiene sus propios valores. Sirve cuando varios datos cambian juntos y siempre con las mismas reglas.',
objetivos:['Definir una clase con constructor, atributos y métodos.','Explicar qué es self y cuándo dos variables señalan el mismo objeto.','Distinguir atributos de instancia y de clase.','Dar a un objeto una forma legible y una igualdad propia.'],
requiere:['09.06','09.07'],
abre:['10.03','10.04','10.05'],
desarrollo:[
{t:'De los datos sueltos al objeto',p:[
'Imagina que llevas el control de varias bicicletas con listas separadas: una de nombres, otra de kilómetros, otra de fechas de revisión. Para añadir una bici hay que tocar las tres, y si olvidas una se descolocan todas.',
'Un diccionario por bici ya lo mejora. Una **clase** da un paso más: junta los datos con las funciones que los usan, y así `bici.rodar(30)` sabe qué kilómetros sumar y cuándo avisar de la revisión.']},
{t:'Anatomía de una clase',p:[
{codigo:'class Bici:\n    def __init__(self, nombre):\n        self.nombre = nombre\n        self.km = 0\n\n    def rodar(self, km):\n        self.km += km\n\nroja = Bici("Roja")\nroja.rodar(30)'},
'`class` define el molde. `Bici("Roja")` crea una **instancia** y llama a `__init__`, que prepara sus **atributos**. Las funciones de dentro son **métodos**.',
'`self` es el objeto sobre el que se llama. Al escribir `roja.rodar(30)`, Python ejecuta `Bici.rodar(roja, 30)`. Por eso el método tiene un parámetro más que los argumentos que pones tú.']},
{t:'Identidad: ¿el mismo o uno igual?',p:[
'Dos llamadas a `Bici("Roja")` crean dos objetos distintos aunque tengan los mismos datos. Rodar con uno no afecta al otro. En cambio, `otra = roja` no crea nada: son dos nombres para el mismo objeto.',
{figura:'<svg viewBox="0 0 560 180" role="img" aria-label="Los nombres roja y otra apuntan al mismo objeto; el nombre nueva apunta a otro objeto con los mismos datos iniciales"><rect x="30" y="16" width="90" height="34" rx="7" fill="#103b34"/><text x="75" y="38" text-anchor="middle" fill="#ffffff">roja</text><rect x="30" y="73" width="90" height="34" rx="7" fill="#103b34"/><text x="75" y="95" text-anchor="middle" fill="#ffffff">otra</text><rect x="30" y="130" width="90" height="34" rx="7" fill="#103b34"/><text x="75" y="152" text-anchor="middle" fill="#ffffff">nueva</text><path d="M120 33L266 45.2" stroke="#8fa8a0" stroke-width="2"/><path d="M276 46L265.6 50.2L266.4 40.2Z" fill="#8fa8a0"/><path d="M120 90L266.1 65.6" stroke="#8fa8a0" stroke-width="2"/><path d="M276 64L267 70.6L265.3 60.7Z" fill="#8fa8a0"/><path d="M120 147L266 140.4" stroke="#8fa8a0" stroke-width="2"/><path d="M276 140L266.2 145.4L265.8 135.5Z" fill="#8fa8a0"/><rect x="280" y="28" width="240" height="50" rx="7" fill="#b4edcf"/><text x="400" y="58" text-anchor="middle" fill="#10312b">nombre: Roja · km: 30</text><rect x="280" y="114" width="240" height="50" rx="7" fill="#b4edcf"/><text x="400" y="144" text-anchor="middle" fill="#10312b">nombre: Roja · km: 0</text></svg>',pie:'Tras `otra = roja`, rodar 30 km con cualquiera de los dos nombres cambia el mismo objeto. `nueva = Bici("Roja")` es otra bici y sigue a cero.'},
'`is` pregunta si son el mismo. `==` pregunta si son iguales. Si no defines qué significa ser igual, Python usa la identidad. Para cambiarlo se escribe el método `__eq__`.']},
{t:'Atributos de instancia y de clase',p:[
'Lo que asignas a `self` pertenece a cada objeto. Lo que escribes directamente en el cuerpo de la clase lo comparten todos, y sirve para constantes como `RUEDAS = 2`.',
'Si pones ahí una lista, todas las instancias añadirán elementos a la misma. Es el mismo problema que la lista por defecto de [[09.06]]. Las colecciones de cada objeto se crean en `__init__`.']},
{t:'Métodos especiales',p:[
'Los nombres con dos guiones bajos a cada lado conectan tu clase con la sintaxis de Python. `__repr__` dice cómo se muestra un objeto, `__len__` responde a `len(x)`, `__add__` a la suma y `__lt__` a la comparación que usa `sorted`.',
'Define pocos y solo si el significado es evidente. Sumar dos distancias se entiende. Sumar dos bicis, no.',
'Para clases que sobre todo guardan datos, Python ofrece `@dataclass`, que escribe por ti `__init__`, `__repr__` y `__eq__`. El intérprete de esta página no lo incluye.']}
],
formal:[
{n:'Objeto',f:'identidad + estado + comportamiento',d:'La identidad no cambia. El estado son sus atributos. El comportamiento, sus métodos.'},
{n:'Llamada a un método',f:'obj.m(a) ≡ Clase.m(obj, a)',d:'Clase es el tipo de obj.'},
{n:'Búsqueda de un atributo',f:'obj.x: primero en el objeto, después en su clase y en las clases de las que hereda',d:'Asignar `obj.x = v` crea o cambia el de la instancia, no el de la clase.'},
{n:'Igualdad e identidad',f:'a is b ⟹ a == b, salvo casos especiales',d:'Al revés no tiene por qué cumplirse. El valor especial `nan` de los decimales no es igual ni a sí mismo.'}],
ejemplo:{t:'Tres variables, dos objetos',p:['Dibuja cada objeto como una caja y cada variable como una flecha. Después adelántate a la tabla.',{codigo:'a = Bici("A")\nb = Bici("B")\nc = a\na.rodar(10)\nc.rodar(5)\nb.rodar(1)\na = b'}],
traza:{cab:['Línea','Caja 1 (A)','Caja 2 (B)','Señalan a la caja 1'],filas:[['a = Bici("A")','km 0','','a'],['b = Bici("B")','km 0','km 0','a'],['c = a','km 0','km 0','a, c'],['a.rodar(10)','km 10','km 0','a, c'],['c.rodar(5)','km 15','km 0','a, c'],['b.rodar(1)','km 15','km 1','a, c'],['a = b','km 15','km 1','c']]},
fin:['`a = b` no modifica ningún objeto. Solo mueve la flecha. La caja 1 sigue existiendo porque `c` la señala. Si nadie la señalara, Python liberaría su memoria.']},
codigo:[{t:'Una clase completa',p:['La bici recuerda cada cuántos kilómetros toca revisión y avisa cuando se pasa.'],
src:String.raw`class Bici:
    RUEDAS = 2

    def __init__(self, nombre, revision=500):
        self.nombre = nombre
        self.km = 0
        self.revision = revision
        self.salidas = []

    def rodar(self, km):
        self.km += km
        self.salidas.append(km)

    def necesita_revision(self):
        return self.km >= self.revision

    def __repr__(self):
        return f"Bici({self.nombre}, {self.km} km)"

    def __eq__(self, otra):
        return self.nombre == otra.nombre

roja = Bici("Roja", revision=60)
azul = Bici("Azul")
roja.rodar(40)
roja.rodar(25)
azul.rodar(10)

for b in [roja, azul]:
    print(b, b.salidas, "revisar" if b.necesita_revision() else "bien")

misma = roja
copia = Bici("Roja")
print(misma is roja, copia is roja, copia == roja)`,
observa:['Borra el método `__repr__` y ejecuta. Los objetos se muestran con un texto técnico que no ayuda.','Mueve `salidas = []` al cuerpo de la clase, junto a RUEDAS, y quítalo de `__init__`. Las dos bicis compartirán las salidas.']}],
ejercicios:[
{p:'Un contador empieza en 0 y `avanzar()` suma 1. Se ejecuta `a = Contador()`, `b = Contador()`, `a.avanzar()`, `a.avanzar()`, `b = a`, `b.avanzar()`. ¿Cuánto vale `a.n`?',r:3,pista:'Después de `b = a`, ¿cuántos objetos usas?',sol:'Las dos primeras llamadas dejan a.n en 2. Desde `b = a`, ambos nombres señalan el mismo objeto, y la tercera lo lleva a 3.',py:'class C:\n    def __init__(s): s.n=0\n    def avanzar(s): s.n+=1\na=C();b=C();a.avanzar();a.avanzar();b=a;b.avanzar()\nprint(a.n)'},
{p:'Un método se define como `def mover(self, x, y=0)`. ¿Cuántos argumentos escribes como mínimo entre los paréntesis al llamar a `p.mover(...)`?',r:1,u:'argumento',pista:'Uno lo pone Python y otro tiene valor por defecto.',sol:'`self` es el propio `p`, y `y` puede omitirse. Solo hace falta x.',py:'class P:\n    def mover(self,x,y=0): return 1\nprint(P().mover(5))'},
{p:'Una clase tiene en su cuerpo `total = 0` y en `__init__` la línea `Registro.total += 1`. Se crean cuatro instancias. ¿Cuánto vale `Registro.total`?',r:4,pista:'Es un atributo de la clase, compartido.',sol:'Cada creación suma uno al mismo atributo. Si se escribiera `self.total += 1`, cada instancia tendría su propio total igual a 1 y el de la clase seguiría en 0.',py:'class Registro:\n    total=0\n    def __init__(self): Registro.total+=1\nfor _ in range(4): Registro()\nprint(Registro.total)'}],
reto:{t:'Una lista de reproducción',p:['Completa la clase `Lista`. `anadir(titulo, segundos)` guarda una canción. `duracion()` devuelve el total en segundos. `len(lista)` debe dar el número de canciones. `mas_larga()` devuelve el título de la más larga, la primera si hay empate, o `None` si no hay ninguna.'],
plantilla:String.raw`class Lista:
    def __init__(self):
        self.canciones = []

    def anadir(self, titulo, segundos):
        pass

    def duracion(self):
        return 0

    def mas_larga(self):
        return ""

    def __len__(self):
        return -1

def prueba(*pares):
    l = Lista()
    for titulo, segundos in pares:
        l.anadir(titulo, segundos)
    return l`,
solucion:String.raw`class Lista:
    def __init__(self):
        self.canciones = []

    def anadir(self, titulo, segundos):
        self.canciones.append((titulo, segundos))

    def duracion(self):
        return sum(s for _, s in self.canciones)

    def mas_larga(self):
        if not self.canciones:
            return None
        return max(self.canciones, key=lambda c: c[1])[0]

    def __len__(self):
        return len(self.canciones)

def prueba(*pares):
    l = Lista()
    for titulo, segundos in pares:
        l.anadir(titulo, segundos)
    return l`,
casos:[['prueba(("A", 200), ("B", 240)).duracion()','440'],['len(prueba(("A", 200), ("B", 240)))','2'],['prueba(("A", 200), ("B", 240), ("C", 240)).mas_larga()','"B"'],['prueba().mas_larga()','None'],['prueba().duracion()','0']],
comentario:'La función `prueba` ya estaba escrita y solo sirve para crear listas con datos. `max` devuelve el primero de los empatados.'},
practica:['Los objetos funcionan bien para cosas con identidad y vida propia: una conexión, un usuario, una ventana, una partida. Para un cálculo sin memoria, una función es suficiente.','Señal de que falta una clase: varias funciones reciben siempre los mismos cuatro parámetros. Señal de que sobra: una clase con un único método aparte del constructor.','Las herramientas que convierten tablas de una base de datos en objetos usan esta correspondencia: una clase por tabla, una instancia por fila y un atributo por columna.'],
errores:[
['Olvidar self','`km += 5` dentro de un método trabaja con una variable local. Hay que escribir `self.km += 5`.'],
['Llamar al método sin paréntesis','`roja.necesita_revision` es la función, y en un `if` siempre cuenta como verdadera.'],
['Compartir una lista en la clase','Todas las instancias la modifican. Créala en `__init__`.'],
['Crear atributos nuevos fuera de __init__','Unos objetos los tienen y otros no. Prepara todos en el constructor, aunque sea con None.']],
test:[
['Con dos instancias distintas, avanzas solo `a`. ¿Qué le pasa a `b.n`?',['Nada','Avanza también','Se pone a cero'],0,'Cada instancia guarda su propio estado.'],
['¿Qué es `self`?',['La clase','El objeto sobre el que se llama al método','Una palabra reservada de Python'],1,'Lo pone Python al llamar. El nombre es una costumbre que conviene respetar.'],
['¿Qué hace `c = a` si a es un objeto?',['Crea una copia independiente de a','Crea otro objeto de la misma clase','Da otro nombre al mismo objeto'],2,'Los cambios hechos con uno se ven con el otro.'],
['Sin definir `__eq__`, ¿cuándo son iguales dos objetos de tu clase?',['Cuando tienen los mismos atributos','Cuando son el mismo objeto','Nunca'],1,'La comparación por defecto usa la identidad.'],
['¿Dónde se crea la lista propia de cada objeto?',['En `__init__`, con self','En el cuerpo de la clase','Fuera de la clase'],0,'En el cuerpo de la clase sería una sola lista compartida.']],
fuentes:[['Tutorial de Python · Clases','https://docs.python.org/es/3/tutorial/classes.html']]
})

ampliar('10.03',{
minutos:50,
clave:'Encapsular es ofrecer operaciones y esconder los detalles. Quien usa el objeto sabe qué puede pedirle, y el objeto se encarga de que sus datos cumplan siempre las reglas. Así puedes cambiar lo de dentro sin romper lo de fuera.',
objetivos:['Enunciar el invariante de una clase y protegerlo.','Diseñar métodos que acepten todo el cambio o ninguno.','Usar propiedades para validar sin cambiar la forma de uso.','Evitar que se escapen referencias a los datos internos.'],
requiere:['10.02','09.10'],
abre:['10.04','10.05','17.06'],
desarrollo:[
{t:'El problema de dejarlo todo abierto',p:[
'Un depósito tiene capacidad para 10 litros. Si cualquiera puede escribir `deposito.litros = 50`, el objeto queda en una situación imposible. El fallo aparecerá más tarde, en otro sitio, cuando algún cálculo dé un resultado absurdo.',
'La alternativa es que nadie toque `litros` directamente. Se pide `deposito.llenar(5)` y el método decide si es posible. La regla se comprueba en un solo lugar.']},
{t:'El invariante de la clase',p:[
'Escribe una frase que deba cumplirse siempre entre una operación y otra: «los litros están entre 0 y la capacidad». Es el **invariante de la clase**.',
{lista:['El constructor lo establece. Si los datos iniciales no lo permiten, lanza un error y el objeto no llega a existir.','Cada método público lo encuentra cumplido y lo deja cumplido.','Durante un método puede romperse un momento, siempre que se restaure antes de volver.']},
'Si todas las modificaciones pasan por métodos que lo respetan, ningún otro código tiene que volver a comprobarlo.']},
{t:'Todo o nada',p:[
'¿Qué debe pasar si pides llenar 5 litros y solo caben 3? Hay varias políticas: rechazar, llenar hasta el borde o devolver lo que ha sobrado. Cualquiera vale si se decide y se documenta.',
'Lo que no vale es quedarse a medias. Comprueba **primero** todas las condiciones y modifica **después**. Si lanzas un error tras haber cambiado algo, el objeto queda en un estado que nadie ha previsto.']},
{t:'Privado por acuerdo',p:[
'Java o C++ tienen la palabra `private` y el compilador impide el acceso. Python confía en una costumbre: un nombre que empieza por guion bajo, como `_litros`, es interno. Nada impide usarlo, pero quien lo hace sabe que puede cambiar sin aviso.',
'Para ofrecer una lectura cómoda y controlar la escritura está `@property`. Permite escribir `d.litros` como si fuera un atributo mientras por debajo se ejecuta un método. Puedes empezar con un atributo normal y convertirlo en propiedad cuando necesites validar, sin cambiar el código que ya lo usa.']},
{t:'Fugas de datos internos',p:[
'Un método que devuelve una lista interna entrega también el control sobre ella. Quien la recibe puede hacer `append` y saltarse todas tus comprobaciones.',
'Devuelve una copia, una tupla o un dato ya calculado. Lo mismo ocurre al recibir: si guardas la lista que te pasan, quien te la dio aún puede modificarla.']}
],
formal:[
{n:'Invariante de clase',f:'Inv(obj) es cierto al terminar el constructor y al empezar y terminar cada método público',d:'Para el depósito, Inv es 0 ≤ litros ≤ capacidad.'},
{n:'Precondición y postcondición',f:'{Inv y Pre} método {Inv y Post}',d:'La precondición es lo que debe cumplir quien llama. La postcondición, lo que promete el método.'},
{n:'Interfaz e implementación',f:'dos implementaciones son intercambiables si cumplen el mismo contrato',d:'Quien usa el objeto no puede distinguirlas por su comportamiento, salvo por el tiempo o la memoria.'},
{n:'Garantía fuerte ante errores',f:'si el método lanza una excepción, el estado es el de antes de la llamada',d:'Es la política de todo o nada.'}],
ejemplo:{t:'Un depósito de 10 litros',p:['El invariante es 0 ≤ litros ≤ 10. La política elegida es rechazar cualquier operación que no se pueda hacer entera. Decide antes de ver cada fila.'],
traza:{cab:['Operación','Comprobación','Resultado','Litros'],filas:[['Depósito(10)','capacidad > 0','Se crea vacío','0'],['llenar(7)','0 + 7 ≤ 10','Aceptada','7'],['llenar(5)','7 + 5 = 12 > 10','Rechazada, sin cambios','7'],['sacar(2)','7 − 2 ≥ 0','Aceptada','5'],['llenar(−3)','la cantidad debe ser positiva','Rechazada, sin cambios','5'],['sacar(5)','5 − 5 ≥ 0','Aceptada','0']]},
fin:['La quinta operación muestra una regla fácil de olvidar. Si se aceptaran cantidades negativas, `llenar(-3)` sería una forma escondida de sacar, y un `llenar(-20)` dejaría el depósito en negativo.']},
codigo:[{t:'El depósito, con propiedad de solo lectura',p:['`litros` se puede consultar como un atributo. Al no definir cómo se escribe, asignarle un valor es un error.'],
src:String.raw`class Deposito:
    def __init__(self, capacidad):
        if capacidad <= 0:
            raise ValueError("la capacidad debe ser positiva")
        self._capacidad = capacidad
        self._litros = 0
        self._historial = []

    @property
    def litros(self):
        return self._litros

    @property
    def historial(self):
        return tuple(self._historial)

    def llenar(self, cantidad):
        self._cambiar(cantidad, cantidad)

    def sacar(self, cantidad):
        self._cambiar(cantidad, -cantidad)

    def _cambiar(self, cantidad, efecto):
        if cantidad <= 0:
            raise ValueError("la cantidad debe ser positiva")
        nuevo = self._litros + efecto
        if not 0 <= nuevo <= self._capacidad:
            raise ValueError(f"no se puede pasar de {self._litros} a {nuevo}")
        self._litros = nuevo
        self._historial.append(efecto)

d = Deposito(10)
for accion, cantidad in [(d.llenar, 7), (d.llenar, 5), (d.sacar, 2), (d.llenar, -3)]:
    try:
        accion(cantidad)
        print("hecho, quedan", d.litros)
    except ValueError as e:
        print("rechazado,", e)
print(d.historial)`,
observa:['Añade al final `d._litros = 99` y muestra `d.litros`. Python lo permite: el guion bajo es un aviso y no un candado.','Las dos operaciones públicas comparten `_cambiar`. La regla está escrita una sola vez.']}],
ejercicios:[
{p:'Un depósito de 20 litros rechaza enteras las operaciones imposibles. Desde vacío: llenar 12, llenar 10, sacar 5, llenar 13, sacar 1. ¿Cuántos litros quedan?',r:19,u:'litros',pista:'Hay una operación rechazada.',sol:'12, después 22 no cabe y sigue en 12, 7, 20 y 19.',py:'l=0\nfor x in (12,10,-5,13,-1):\n    if 0<=l+x<=20: l+=x\nprint(l)'},
{p:'Las mismas operaciones, pero con la política de llenar hasta el borde. ¿Cuántos litros quedan?',r:19,u:'litros',pista:'La segunda operación deja el depósito lleno.',sol:'12, 20, 15, 20 y 19. Aquí coincide el resultado final, pero el recorrido es distinto. Con otra secuencia, los totales podrían no coincidir.',py:'l=0\nfor x in (12,10,-5,13,-1): l=min(20,max(0,l+x))\nprint(l)'},
{p:'Una clase guarda `self._notas` y su método `notas()` devuelve esa misma lista. Tiene [5, 7]. Fuera se hace `x = obj.notas()` y `x.append(12)`. ¿Cuántas notas tiene ahora el objeto?',r:3,u:'notas',pista:'¿Se devuelve una copia?',sol:'Tiene 3, incluida una nota de 12 que ningún método comprobó. Con `return self._notas[:]` tendría 2.',py:'class A:\n    def __init__(s): s._n=[5,7]\n    def notas(s): return s._n\no=A();x=o.notas();x.append(12)\nprint(len(o._n))'}],
reto:{t:'Una cuenta que no se queda en negativo',p:['Completa la clase `Cuenta`. Trabaja en céntimos enteros y empieza en 0. `ingresar(c)` y `retirar(c)` devuelven `True` si la operación se hace y `False` si se rechaza. Se rechazan las cantidades que no sean positivas y las retiradas mayores que el saldo. `transferir(otra, c)` mueve dinero entre cuentas, entero o nada.'],
plantilla:String.raw`class Cuenta:
    def __init__(self):
        self._saldo = 0

    @property
    def saldo(self):
        return self._saldo

    def ingresar(self, c):
        self._saldo += c
        return True

    def retirar(self, c):
        self._saldo -= c
        return True

    def transferir(self, otra, c):
        return False

def simular(*pasos):
    a, b = Cuenta(), Cuenta()
    r = []
    for op, c in pasos:
        r.append(a.transferir(b, c) if op == "t" else a.ingresar(c) if op == "i" else a.retirar(c))
    return r, a.saldo, b.saldo`,
solucion:String.raw`class Cuenta:
    def __init__(self):
        self._saldo = 0

    @property
    def saldo(self):
        return self._saldo

    def ingresar(self, c):
        if c <= 0:
            return False
        self._saldo += c
        return True

    def retirar(self, c):
        if c <= 0 or c > self._saldo:
            return False
        self._saldo -= c
        return True

    def transferir(self, otra, c):
        if not self.retirar(c):
            return False
        otra.ingresar(c)
        return True

def simular(*pasos):
    a, b = Cuenta(), Cuenta()
    r = []
    for op, c in pasos:
        r.append(a.transferir(b, c) if op == "t" else a.ingresar(c) if op == "i" else a.retirar(c))
    return r, a.saldo, b.saldo`,
casos:[['simular(("i", 500), ("r", 200))','([True, True], 300, 0)'],['simular(("i", 100), ("r", 101))','([True, False], 100, 0)'],['simular(("i", -5), ("r", -5))','([False, False], 0, 0)'],['simular(("i", 100), ("t", 60))','([True, True], 40, 60)'],['simular(("i", 100), ("t", 160))','([True, False], 100, 0)']],
comentario:'`transferir` reutiliza `retirar`, que ya comprueba todo. Si la retirada sale bien, el ingreso no puede fallar, porque la cantidad es positiva.'},
practica:['Una interfaz pequeña es más fácil de mantener. Cada método público es una promesa a quien lo usa y cuesta retirarla. Empieza ofreciendo poco.','La idea vale a mayor escala: un módulo, un servicio web o una biblioteca exponen operaciones y esconden cómo las hacen. Lo encontrarás en [[17.06]].','Encapsular no es escribir un método para leer y otro para cambiar cada atributo. Eso deja los datos igual de expuestos. Ofrece acciones con significado, como `llenar`.'],
errores:[
['Validar en quien llama y no en la clase','Bastará con que un sitio lo olvide. La regla debe vivir donde están los datos.'],
['Modificar antes de comprobar','Si después se lanza el error, el objeto queda a medias.'],
['Devolver colecciones internas','Se pueden cambiar desde fuera. Devuelve una copia o una tupla.'],
['Esconder demasiado','Si para usar un objeto hay que mirar su código, falta un método o falta documentación.']],
test:[
['El depósito tiene 7 litros y rechaza una carga de 5. ¿Cuántos quedan?',['7','10','12'],0,'Rechazar toda la operación deja intacto el estado anterior.'],
['¿Qué indica en Python el nombre `_saldo`?',['Que el acceso está bloqueado','Que es de uso interno por convenio','Que es una constante'],1,'Es una señal para quien lee el código. El lenguaje no lo impide.'],
['¿Quién debe garantizar el invariante de una clase?',['Quien usa el objeto','La propia clase','El sistema operativo'],1,'Así la comprobación está en un solo sitio.'],
['¿Qué permite `@property`?',['Que un método se use como un atributo','Que un atributo sea más rápido','Que la clase tenga herederos'],0,'Se puede validar o calcular sin cambiar cómo se escribe desde fuera.'],
['¿Cuándo hay que comprobar las condiciones de una operación?',['Después de modificar los datos','Solo durante las pruebas','Antes de modificar nada'],2,'Si algo no se cumple, se avisa con el estado sin tocar.']],
fuentes:[['Tutorial de Python · Clases, variables privadas','https://docs.python.org/es/3/tutorial/classes.html'],['Encapsulamiento · Wikipedia','https://es.wikipedia.org/wiki/Encapsulamiento_(inform%C3%A1tica)']]
})

ampliar('10.04',{
minutos:60,
clave:'Hay dos formas de reutilizar una clase: ser una versión especial de ella o tener una dentro. Heredar es cómodo, pero ata las dos clases para siempre. Componer permite cambiar las piezas, y por eso suele ser la primera opción.',
objetivos:['Distinguir «es un» de «tiene un» con ejemplos dudosos.','Extender una clase con super() sin repetir código.','Comprobar si una subclase puede sustituir a su base.','Reemplazar una herencia por composición.'],
requiere:['10.03'],
abre:['10.05','17.04','17.05'],
desarrollo:[
{t:'Herencia: una versión especial',p:[
'Si todo entrenamiento tiene fecha y duración, y una carrera además tiene kilómetros, se puede escribir `class Carrera(Entrenamiento)`. La **subclase** recibe los atributos y métodos de la **clase base**, añade los suyos y puede **redefinir** los que necesite.',
'`super()` llama a la versión de la base. Se usa sobre todo en el constructor: primero se prepara la parte común y después la propia. Si lo olvidas, faltarán los atributos que la base creaba.']},
{t:'Composición: un objeto que usa otros',p:[
'Un coche no es un motor: **tiene** un motor. Con composición, un objeto guarda referencias a otros y les encarga parte del trabajo. A ese encargo se le llama **delegar**.',
'Una aplicación que exporta entrenamientos puede guardar un exportador CSV en un atributo. Para usar JSON basta con darle otro objeto, incluso mientras funciona. La aplicación no cambia, porque solo necesita que el exportador tenga un método `escribir`.',
{figura:'<svg viewBox="0 0 560 236" role="img" aria-label="A la izquierda, Carrera hereda de Entrenamiento. A la derecha, Aplicación tiene un exportador que puede ser CSV o JSON"><text x="120" y="20" text-anchor="middle" fill="#49645f">Herencia: es un</text><text x="405" y="20" text-anchor="middle" fill="#49645f">Composición: tiene un</text><path d="M250 10V226" stroke="#8fa8a0" stroke-width="1"/><rect x="40" y="38" width="160" height="40" rx="7" fill="#b4edcf"/><text x="120" y="63" text-anchor="middle" fill="#10312b">Entrenamiento</text><rect x="40" y="160" width="160" height="40" rx="7" fill="#b4edcf"/><text x="120" y="185" text-anchor="middle" fill="#10312b">Carrera</text><path d="M120 160L120 90" stroke="#0e6e62" stroke-width="2"/><path d="M120 80L125 90L115 90Z" fill="#0e6e62"/><text x="132" y="125" fill="#49645f" font-size="13">hereda de</text><rect x="325" y="38" width="160" height="40" rx="7" fill="#b4edcf"/><text x="405" y="63" text-anchor="middle" fill="#10312b">Aplicación</text><rect x="275" y="160" width="120" height="40" rx="7" fill="#b4edcf"/><text x="335" y="185" text-anchor="middle" fill="#10312b">ExportaCSV</text><rect x="415" y="160" width="120" height="40" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="475" y="185" text-anchor="middle" fill="#10312b">ExportaJSON</text><path d="M385 78L344.9 149.3" stroke="#0e6e62" stroke-width="2"/><path d="M340 158L340.5 146.8L349.3 151.7Z" fill="#0e6e62"/><path d="M425 78L470 158" stroke="#8fa8a0" stroke-width="2" stroke-dasharray="6 5"/><text x="405" y="122" text-anchor="middle" fill="#49645f" font-size="13">guarda</text><text x="405" y="222" text-anchor="middle" fill="#49645f" font-size="13">se puede cambiar en marcha</text></svg>',pie:'La herencia queda fijada al escribir `Carrera`. La aplicación, en cambio, puede cambiar de exportador sin tocar su código.'}]},
{t:'La prueba de la sustitución',p:[
'«Es un» en el lenguaje corriente no basta. En geometría un cuadrado es un rectángulo. Pero si la clase Rectángulo permite cambiar el ancho dejando el alto como estaba, un Cuadrado no puede cumplirlo. El código que espera un rectángulo dejará de funcionar.',
'La pregunta útil es: **¿puedo poner un objeto de la subclase en cualquier sitio donde se espera uno de la base, sin sorpresas?** Es el principio de sustitución de Liskov. Si la respuesta es no, la herencia está mal elegida.']},
{t:'Por qué heredar ata tanto',p:[
'La subclase depende de detalles de la base que quizá no están documentados. Un cambio interno en la base puede romper clases que su autor ni conoce.',
'También crecen las combinaciones. Con tres tipos de informe y tres formatos, por herencia pueden hacer falta nueve clases. Con composición son tres y tres, y se combinan al crear el objeto.',
{tabla:{cab:['','Herencia','Composición'],filas:[['Relación','Es un','Tiene un, usa un'],['Se decide','Al escribir la clase','Al crear el objeto o después'],['Acceso','A lo interno de la base','Solo a lo que ofrece la pieza'],['Conviene si','La sustitución se cumple siempre','La pieza puede cambiar']]}}]},
{t:'Clases base como contrato',p:[
'A veces la base no aporta código, sino una promesa: toda figura sabrá calcular su área. En Python se marca con clases abstractas del módulo `abc`, que impiden crear objetos incompletos. En otros lenguajes se usan interfaces.',
'Python admite heredar de varias clases a la vez. Es potente y fácil de enredar. Mientras aprendes, limítate a una base y a jerarquías de dos niveles.']}
],
formal:[
{n:'Subtipo',f:'S es subtipo de T si donde se espera un T se puede usar un S sin romper el contrato',d:'La subclase puede pedir menos y prometer más. Nunca al revés.'},
{n:'Redefinición',f:'obj.m() usa la versión de la clase más específica de obj',d:'Aunque la llamada esté escrita dentro de la clase base.'},
{n:'Orden de búsqueda',f:'clase → base → base de la base → … → object',d:'Con herencia múltiple, Python calcula un orden que se consulta en `Clase.__mro__`.'},
{n:'Combinaciones',f:'por herencia hasta a × b clases      por composición a + b',d:'Con a variantes de una característica y b de otra independiente.'}],
ejemplo:{t:'¿Heredar o componer?',p:['Para cada pareja, aplica la prueba de sustitución antes de ver la respuesta.'],
traza:{cab:['Pareja','¿Se puede sustituir siempre?','Decisión'],filas:[['Bici eléctrica y Bici','Sí, hace todo lo que hace una bici y añade batería','Herencia razonable'],['Bici y Rueda','No, una bici no se usa como rueda','Composición'],['Pila y Lista','No, una lista permite insertar en medio y la pila no debería','Composición: la pila guarda una lista'],['Cuadrado y Rectángulo modificable','No, cambiar solo el ancho lo rompe','Clases separadas'],['Informe y Formato PDF','No, el formato puede cambiar','Composición']]},
fin:['La tercera fila es un fallo clásico. Si Pila hereda de lista, cualquiera puede hacer `pila.insert(0, x)` y saltarse la regla de entrar y salir por el mismo extremo. Guardando la lista dentro, solo se ofrecen `apilar` y `desapilar`.']},
codigo:[{t:'Las dos técnicas en el mismo programa',p:['`Carrera` hereda porque es un entrenamiento. `Diario` recibe un exportador, que es una pieza intercambiable.'],
src:String.raw`class Entrenamiento:
    def __init__(self, fecha, minutos):
        self.fecha = fecha
        self.minutos = minutos

    def resumen(self):
        return f"{self.fecha}, {self.minutos} min"

class Carrera(Entrenamiento):
    def __init__(self, fecha, minutos, km):
        super().__init__(fecha, minutos)
        self.km = km

    def resumen(self):
        return super().resumen() + f", {self.km} km"

class ExportadorLinea:
    def escribir(self, textos):
        return " | ".join(textos)

class ExportadorLista:
    def escribir(self, textos):
        return "\n".join("- " + t for t in textos)

class Diario:
    def __init__(self, exportador):
        self.exportador = exportador
        self.sesiones = []

    def exportar(self):
        return self.exportador.escribir([s.resumen() for s in self.sesiones])

diario = Diario(ExportadorLinea())
diario.sesiones.append(Entrenamiento("lunes", 45))
diario.sesiones.append(Carrera("martes", 50, 10))
print(diario.exportar())

diario.exportador = ExportadorLista()
print(diario.exportar())`,
observa:['`Diario` llama a `resumen` sin saber de qué clase es cada sesión.','Escribe un `ExportadorTabla` con su método `escribir` y úsalo. No tendrás que tocar ninguna de las demás clases.']}],
ejercicios:[
{p:'Una clase base define `coste(self): return 10`. Una subclase define `coste(self): return super().coste() + 5`, y otra que hereda de ella `coste(self): return super().coste() * 2`. ¿Qué da un objeto de la última?',r:30,pista:'Empieza por la base y sube.',sol:'La base da 10, la intermedia 15 y la última 30.',py:'class A:\n    def c(s): return 10\nclass B(A):\n    def c(s): return super().c()+5\nclass C(B):\n    def c(s): return super().c()*2\nprint(C().c())'},
{p:'Un programa combina 4 tipos de documento con 5 formatos de salida. ¿Cuántas clases te ahorras usando composición (una por tipo y una por formato) en vez de una clase por combinación?',r:11,u:'clases',pista:'Compara 4 × 5 con 4 + 5.',sol:'Son 20 frente a 9. Además, un formato nuevo añade una clase en lugar de cuatro.',py:'print(4*5-(4+5))'},
{p:'La base tiene `def info(self): return self.valor() + 1` y `def valor(self): return 1`. La subclase solo redefine `valor` para devolver 7. ¿Qué da `info()` en un objeto de la subclase?',r:8,pista:'¿Qué versión de `valor` se ejecuta?',sol:'`info` está escrita en la base, pero `self` es de la subclase. Se usa su `valor` y sale 7 + 1.',py:'class A:\n    def info(s): return s.valor()+1\n    def valor(s): return 1\nclass B(A):\n    def valor(s): return 7\nprint(B().info())'}],
reto:{t:'Precios con descuentos intercambiables',p:['`Carrito` debe **tener** una política de descuento. Completa las tres clases de política, cada una con `aplicar(total)`, y el método `total()` del carrito. Los importes están en céntimos.','`SinDescuento` no cambia nada. `Porcentaje(p)` quita el p por ciento con división entera: `total * p // 100`. `Fijo(c)` quita c céntimos sin bajar de cero.'],
plantilla:String.raw`class SinDescuento:
    def aplicar(self, total):
        return total

class Porcentaje:
    def __init__(self, p):
        self.p = p

    def aplicar(self, total):
        return total

class Fijo:
    def __init__(self, c):
        self.c = c

    def aplicar(self, total):
        return total

class Carrito:
    def __init__(self, politica):
        self.politica = politica
        self.precios = []

    def total(self):
        # Suma los precios y delega el descuento
        return -1

def comprar(politica, *precios):
    c = Carrito(politica)
    c.precios.extend(precios)
    return c.total()`,
solucion:String.raw`class SinDescuento:
    def aplicar(self, total):
        return total

class Porcentaje:
    def __init__(self, p):
        self.p = p

    def aplicar(self, total):
        return total - total * self.p // 100

class Fijo:
    def __init__(self, c):
        self.c = c

    def aplicar(self, total):
        return max(0, total - self.c)

class Carrito:
    def __init__(self, politica):
        self.politica = politica
        self.precios = []

    def total(self):
        return self.politica.aplicar(sum(self.precios))

def comprar(politica, *precios):
    c = Carrito(politica)
    c.precios.extend(precios)
    return c.total()`,
casos:[['comprar(SinDescuento(), 1000, 250)','1250'],['comprar(Porcentaje(10), 1000, 250)','1125'],['comprar(Fijo(300), 1000)','700'],['comprar(Fijo(300), 100)','0'],['comprar(Porcentaje(50))','0']],
comentario:'Este diseño se conoce como patrón Estrategia. El carrito no tiene ningún `if` sobre el tipo de descuento.'},
practica:['Las bibliotecas de interfaces gráficas y de pruebas usan mucho la herencia: escribes una subclase y rellenas unos métodos. Es un uso natural, porque la base está pensada y documentada para ello.','En tu propio código, empieza componiendo. Si después descubres dos clases que se sustituyen siempre y repiten código, extrae una base común.','Para probar una clase que depende de otra, la composición facilita las cosas: le das una pieza falsa que responde lo que te interesa. Lo verás en [[17.07]].'],
errores:[
['Heredar solo para aprovechar código','Se arrastran también los métodos que no tienen sentido. Si solo quieres una función, úsala o guarda el objeto que la tiene.'],
['Olvidar super().__init__()','Los atributos de la base no se crean y el fallo aparece al usarlos.'],
['Preguntar por el tipo con una cadena de if','`if tipo == "csv"` repartido por el programa indica que falta polimorfismo o una pieza intercambiable.'],
['Redefinir para lanzar un error','Una subclase que anula un método con «no disponible» incumple el contrato de su base.']],
test:[
['¿Qué diseño permite cambiar el exportador sin tocar la aplicación?',['Copiar la aplicación por formato','Guardar una referencia a un exportador intercambiable','Que la aplicación herede de todos los exportadores'],1,'La aplicación delega en la pieza que le hayan dado.'],
['¿Qué comprueba el principio de sustitución de Liskov?',['Que la subclase redefina todos los métodos que tiene la clase base','Que la clase base no tenga atributos propios','Que la subclase pueda ocupar el lugar de la base sin sorpresas'],2,'Es el criterio para decidir si la herencia es adecuada.'],
['¿Qué hace `super().resumen()`?',['Llama a la versión de la clase base','Crea un objeto nuevo de la clase base y lo devuelve','Sustituye el método de la clase base'],0,'Permite ampliar un comportamiento en vez de repetirlo.'],
['Una pila se implementa con una lista. ¿Qué es mejor?',['Que la pila herede de list','Que la pila guarde una lista dentro','Usar una variable global'],1,'Así solo se ofrecen las operaciones propias de una pila.'],
['¿Qué ventaja tiene la composición frente a la herencia?',['Que las piezas se pueden cambiar durante la ejecución','Que siempre ocupa menos memoria que una clase heredada','Que permite prescindir de los métodos'],0,'La herencia queda fijada al escribir la clase.']],
fuentes:[['Tutorial de Python · Clases, herencia','https://docs.python.org/es/3/tutorial/classes.html'],['Principio de sustitución de Liskov · Wikipedia','https://es.wikipedia.org/wiki/Principio_de_sustituci%C3%B3n_de_Liskov']]
})

ampliar('10.05',{
minutos:50,
clave:'Polimorfismo es escribir una vez el código y que funcione con tipos distintos, porque todos responden a la misma operación a su manera. Quien llama pide qué quiere. Cada objeto decide cómo hacerlo.',
objetivos:['Sustituir una cadena de if por tipos mediante una operación común.','Explicar el tipado de pato y sus límites.','Conectar una clase propia con las operaciones de Python.','Distinguir polimorfismo por subtipos, genérico y por sobrecarga.'],
requiere:['10.02','10.04'],
abre:['10.07','17.05'],
desarrollo:[
{t:'Ya lo usas sin saberlo',p:[
'`len("hola")`, `len([1, 2])` y `len({"a": 1})` funcionan aunque los tres tipos guardan sus datos de formas muy diferentes. Cada uno sabe decir cuántos elementos tiene. `len` solo pregunta.',
'Lo mismo hace `for`: recorre una lista, un texto, un diccionario o un archivo. No contiene un caso para cada tipo. Pide el siguiente elemento, y cada objeto lo entrega como sabe.']},
{t:'Del if por tipos al método común',p:[
'Imagina una función que calcula áreas con `if figura["tipo"] == "circulo"` y así para cada figura. Con el tiempo habrá otra para el perímetro y otra para dibujar, todas con la misma lista de casos. Añadir una figura obliga a buscar y tocar todas.',
'Con polimorfismo, cada figura tiene su método `area`. La función que suma áreas es `sum(f.area() for f in figuras)` y no cambia nunca. Para añadir una figura se escribe una clase y nada más.',
{nota:'El intercambio no es gratis. Añadir un tipo es fácil. Añadir una **operación** nueva obliga a tocar todas las clases. Si los tipos son fijos y lo que crece son las operaciones, los `if` agrupados en funciones pueden ser mejor opción.'}]},
{t:'Si camina como un pato',p:[
'En Python no hace falta que las clases tengan una base común. Basta con que tengan el método que se va a usar. Se llama **tipado de pato**: si camina como un pato y grazna como un pato, lo tratamos como un pato.',
'Da mucha libertad, pero el error aparece al ejecutar. Si un objeto no tiene `area`, verás un `AttributeError` cuando le toque. Otros lenguajes lo comprueban al compilar. En Python se puede acercar uno a eso con anotaciones de tipos y un verificador externo.',
'Que dos métodos se llamen igual no garantiza que signifiquen lo mismo. `disparar` no es lo mismo en una cámara que en un arco. El contrato incluye el significado, no solo el nombre.']},
{t:'Las operaciones de Python son métodos',p:[
{tabla:{cab:['Escribes','Python llama a'],filas:[['len(x)','x.__len__()'],['a + b','a.__add__(b)'],['a == b','a.__eq__(b)'],['a < b','a.__lt__(b)'],['x in c','c.__contains__(x)'],['for x in c','c.__iter__()'],['str(x)','x.__str__()']]}},
'Al definirlos, tu clase funciona con las herramientas que ya existen. Con `__lt__`, `sorted` sabe ordenar tus objetos. Con `__iter__`, sirven en un `for`, en `sum` o en `list`.']},
{t:'Tres formas de polimorfismo',p:[
{lista:['**Por subtipos:** distintas clases con la misma operación, como las figuras.','**Paramétrico o genérico:** el mismo código para cualquier tipo de elemento. Una lista guarda textos o fechas sin cambiar.','**Por sobrecarga:** el mismo nombre hace cosas distintas según los argumentos. El signo + suma números y une textos.']}]}
],
formal:[
{n:'Despacho dinámico',f:'x.m() ejecuta la m de la clase real de x, decidida al ejecutar',d:'No depende del nombre de la variable ni de dónde esté escrita la llamada.'},
{n:'Contrato de una operación',f:'nombre + parámetros + qué devuelve + qué promete',d:'Todos los tipos que participan deben cumplirlo entero.'},
{n:'Orden coherente',f:'si a < b y b < c, entonces a < c;  a < b excluye b < a',d:'Al definir `__lt__` hay que respetarlo. Si no, el resultado de ordenar no tiene sentido.'},
{n:'Dos direcciones de crecimiento',f:'tabla de tipos × operaciones',d:'Con clases es fácil añadir una fila. Con funciones y casos, una columna.'}],
ejemplo:{t:'Quién responde a cada llamada',p:['Hay una clase `Figura` con `area()` que devuelve 0 y `texto()` que devuelve `"área " + str(self.area())`. `Cuadrado` redefine `area` como lado por lado. `Punto` no redefine nada. Predice cada resultado.'],
traza:{cab:['Llamada','texto() se toma de','area() se toma de','Resultado'],filas:[['Cuadrado(3).texto()','Figura','Cuadrado','área 9'],['Punto().texto()','Figura','Figura','área 0'],['Cuadrado(3).area()','','Cuadrado','9'],['len(Cuadrado(3))','','','TypeError: no define `__len__`']]},
fin:['En la primera fila, el código de `texto` se escribió antes de que existiera `Cuadrado`, y aun así llama a su `area`. Eso permite que una biblioteca funcione con clases que tú escribirás después.']},
codigo:[{t:'Una lista, tres tipos',p:['Las clases no comparten base. Solo coinciden en `area` y `nombre`. `Segmento` está hecho para verse como una colección de puntos.'],
src:String.raw`import math

class Circulo:
    nombre = "círculo"
    def __init__(self, r):
        self.r = r
    def area(self):
        return math.pi * self.r ** 2

class Rectangulo:
    nombre = "rectángulo"
    def __init__(self, a, b):
        self.a, self.b = a, b
    def area(self):
        return self.a * self.b

class Segmento:
    nombre = "segmento"
    def __init__(self, inicio, fin):
        self.inicio, self.fin = inicio, fin
    def area(self):
        return 0
    def __len__(self):
        return self.fin - self.inicio + 1
    def __iter__(self):
        return iter(range(self.inicio, self.fin + 1))
    def __contains__(self, x):
        return self.inicio <= x <= self.fin

figuras = [Rectangulo(3, 4), Circulo(1), Segmento(5, 8)]
for f in sorted(figuras, key=lambda f: f.area()):
    print(f"{f.nombre:<11}{f.area():6.2f}")
print(f"Total {sum(f.area() for f in figuras):.2f}")

s = figuras[2]
print(len(s), list(s), 6 in s, sum(s))`,
observa:['Añade un triángulo. No tienes que modificar el bucle, la ordenación ni la suma.','Mete un número suelto en la lista de figuras. El error llega al pedirle su área, no al añadirlo.']}],
ejercicios:[
{p:'¿Cuánto da `len("ñu") + len({"a": 1, "b": 2, "a": 3}) + len([[1, 2], [3]])`?',r:6,pista:'¿Cuántas claves distintas hay? ¿Cuántos elementos tiene la lista de fuera?',sol:'2 caracteres, 2 claves y 2 elementos. La clave "a" repetida no cuenta dos veces.',py:'print(len("ñu")+len({"a":1,"b":2,"a":3})+len([[1,2],[3]]))'},
{p:'Un programa tiene 6 tipos de figura y 4 operaciones escritas como funciones con un `if` por tipo. Añades un tipo nuevo. ¿Cuántas funciones existentes tienes que modificar?',r:4,u:'funciones',pista:'Cada operación tiene su propia lista de casos.',sol:'Las cuatro. Con clases, no tocarías ninguna existente y escribirías una clase con cuatro métodos.',py:'print(4)'},
{p:'Una clase `Euros` define `__add__` sumando céntimos. Un objeto tiene 250 y otro 175. ¿Cuántos céntimos tiene `a + b + a`?',r:675,u:'céntimos',pista:'Se evalúa de izquierda a derecha.',sol:'Primero `a + b` crea un objeto con 425. Después se suma a y queda 675.',py:'class E:\n    def __init__(s,c): s.c=c\n    def __add__(s,o): return E(s.c+o.c)\na=E(250);b=E(175)\nprint((a+b+a).c)'}],
reto:{t:'Una duración que se suma y se ordena',p:['Completa la clase `Duracion`, creada con minutos y segundos. Debe normalizar: 1 minuto y 75 segundos son 2:15. `a + b` devuelve otra `Duracion`, `a < b` compara el tiempo total y `str(a)` da un texto como `"2:15"`.'],
plantilla:String.raw`class Duracion:
    def __init__(self, minutos, segundos=0):
        self.total = 0

    def __add__(self, otra):
        return self

    def __lt__(self, otra):
        return False

    def __str__(self):
        return ""`,
solucion:String.raw`class Duracion:
    def __init__(self, minutos, segundos=0):
        self.total = minutos * 60 + segundos

    def __add__(self, otra):
        return Duracion(0, self.total + otra.total)

    def __lt__(self, otra):
        return self.total < otra.total

    def __str__(self):
        return f"{self.total // 60}:{self.total % 60:02d}"`,
casos:[['str(Duracion(1, 75))','"2:15"'],['str(Duracion(3, 40) + Duracion(1, 30))','"5:10"'],['str(Duracion(4))','"4:00"'],['Duracion(1, 59) < Duracion(2)','True'],['Duracion(2) < Duracion(1, 60)','False'],['[str(d) for d in sorted([Duracion(5), Duracion(3, 5), Duracion(4)])]','["3:05", "4:00", "5:00"]']],
comentario:'Guardar solo los segundos totales hace triviales la suma y la comparación. El reparto en minutos y segundos se hace al mostrar.'},
practica:['Los controladores de dispositivos son un buen ejemplo: el sistema operativo pide «escribe estos bytes» sin saber si detrás hay un disco, una memoria USB o una impresora.','En pruebas automáticas, un objeto falso que responde a los mismos métodos sustituye a un servicio real de correo o de pagos.','Prefiere `isinstance` solo en los bordes del programa, al recibir datos de fuera. Dentro, una cadena de `isinstance` suele indicar que la operación debería ser un método.'],
errores:[
['Preguntar el tipo en cada función','Repite la lista de casos por todo el programa y alguno se olvidará al crecer.'],
['Usar el mismo nombre con otro significado','El código no falla y hace algo que nadie espera.'],
['Definir `__eq__` y olvidar `__hash__`','Python deja de permitir el objeto como clave de diccionario. Si son iguales, sus hash deben coincidir.'],
['Que `__add__` modifique el objeto','`a + b` debería crear uno nuevo y dejar a y b como estaban.']],
test:[
['¿Qué cuenta `len` en un diccionario?',['Sus claves','Sus claves y sus valores','Los bytes que ocupa'],0,'Es el número de entradas, una por clave.'],
['¿Qué es el tipado de pato?',['Declarar el tipo de cada parámetro para que Python lo compruebe','Aceptar cualquier objeto que tenga la operación necesaria','Convertir los datos al tipo que haga falta'],1,'Importa lo que el objeto sabe hacer, no de qué clase hereda.'],
['¿Qué método debe definir una clase para que `sorted` ordene sus objetos sin usar key?',['`__len__`','`__str__`','`__lt__`'],2,'La ordenación solo necesita comparar si uno va antes que otro.'],
['Con clases polimórficas, ¿qué resulta más fácil?',['Añadir un tipo nuevo','Añadir una operación a todos los tipos','Eliminar métodos'],0,'Basta con escribir otra clase. Una operación nueva obliga a tocar todas.'],
['¿Cuándo se decide qué método se ejecuta en `x.area()`?',['Al escribirlo, según el tipo declarado','Al ejecutar la llamada, según la clase de x','Al importar el módulo de la clase'],1,'Es el despacho dinámico.']],
fuentes:[['Python · Modelo de datos, métodos especiales','https://docs.python.org/es/3/reference/datamodel.html'],['Polimorfismo · Wikipedia','https://es.wikipedia.org/wiki/Polimorfismo_(inform%C3%A1tica)']]
})

ampliar('10.06',{
minutos:45,
clave:'Una función pura depende solo de lo que recibe y no cambia nada fuera de ella. Con los mismos datos da siempre el mismo resultado. Eso permite probarla, reutilizarla, guardar sus resultados y ejecutarla en paralelo sin sorpresas.',
objetivos:['Decidir si una función es pura y señalar qué lo impide.','Convertir una función con efectos en otra pura.','Separar un programa en un núcleo de cálculo y un borde con efectos.','Relacionar la pureza con las pruebas y la caché.'],
requiere:['09.06','10.01'],
abre:['10.07','17.07'],
desarrollo:[
{t:'Dos condiciones',p:[
'Una función es **pura** si cumple dos cosas. La primera: su resultado depende solo de sus argumentos. La segunda: no produce **efectos secundarios**, es decir, no deja ninguna huella aparte del valor que devuelve.',
'Convertir kilómetros en metros es puro: `km * 1000`. Convertir euros a dólares consultando el cambio de hoy en internet no lo es, porque mañana la misma llamada dará otro número. La versión pura recibe el cambio como argumento.']},
{t:'Qué cuenta como efecto o dependencia oculta',p:[
{tabla:{cab:['La función…','¿Pura?','Motivo'],filas:[['Suma los elementos de una lista','Sí','Lee el argumento y devuelve un número'],['Ordena la lista recibida con .sort()','No','Modifica un dato de quien llama'],['Imprime un resultado','No','Escribe en la pantalla'],['Lee la hora o un número aleatorio','No','Depende de algo que no recibe'],['Usa una constante global como PI','Sí, en la práctica','El valor no cambia nunca'],['Usa una lista local y hace append','Sí','El cambio no se ve desde fuera']]}},
'La última fila sorprende. Una función puede ser imperativa por dentro y pura por fuera. Lo que importa es lo que observa quien la llama.']},
{t:'Qué se gana',p:[
{lista:['**Pruebas sencillas.** Das unos valores y compruebas el resultado. No hay que preparar archivos ni bases de datos.','**Lectura local.** Para entenderla basta con mirarla. No importa qué se ejecutó antes.','**Caché segura.** Si los argumentos se repiten, puedes devolver el resultado guardado. Es la base de la programación dinámica de [[12.09]].','**Paralelismo.** Varias copias pueden ejecutarse a la vez, porque no se disputan ningún dato.']},
'También puedes sustituir la llamada por su valor en cualquier lugar. Si `doble(4)` es 8, escribir una cosa o la otra es lo mismo. Se llama **transparencia referencial**.']},
{t:'Núcleo puro y borde con efectos',p:[
'Un programa sin ningún efecto no sirve de nada: no lee ni muestra. La idea no es eliminarlos, sino **colocarlos en el borde**. Primero se leen los datos, después un núcleo puro calcula, y al final se guarda o se muestra.',
{figura:'<svg viewBox="0 0 560 150" role="img" aria-label="Los datos entran por el borde, pasan por el núcleo puro y salen por el borde"><rect x="10" y="10" width="540" height="130" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="28" y="33" fill="#49645f" font-size="13">Borde: aquí están los efectos</text><rect x="30" y="62" width="120" height="46" rx="7" fill="#ffffff" stroke="#b4552d" stroke-width="2"/><text x="90" y="90" text-anchor="middle" fill="#10312b">leer archivo</text><rect x="210" y="50" width="140" height="70" rx="7" fill="#103b34"/><text x="280" y="90" text-anchor="middle" fill="#ffffff">núcleo puro</text><rect x="410" y="62" width="120" height="46" rx="7" fill="#ffffff" stroke="#b4552d" stroke-width="2"/><text x="470" y="90" text-anchor="middle" fill="#10312b">mostrar</text><path d="M150 85L198 85" stroke="#8fa8a0" stroke-width="2"/><path d="M208 85L198 90L198 80Z" fill="#8fa8a0"/><path d="M350 85L398 85" stroke="#8fa8a0" stroke-width="2"/><path d="M408 85L398 90L398 80Z" fill="#8fa8a0"/><text x="179" y="76" text-anchor="middle" fill="#49645f" font-size="12">datos</text><text x="379" y="76" text-anchor="middle" fill="#49645f" font-size="12">valor</text></svg>',pie:'El núcleo recibe datos y devuelve un valor, así que se prueba sin archivos ni pantalla.'},
'La mayor parte de la dificultad queda en el centro, que es la parte fácil de probar. En el borde quedan unas pocas líneas sin apenas decisiones.']},
{t:'Trabajar sin modificar',p:[
'Para no tocar los datos recibidos se crean otros nuevos: `sorted(v)` en vez de `v.sort()`, `v + [x]` en vez de `v.append(x)`, `{**d, "km": 5}` en vez de `d["km"] = 5`.',
'Tiene un coste: copiar una lista de n elementos cuesta O(n). Dentro de un bucle puede convertir un algoritmo lineal en cuadrático. La solución habitual es modificar una estructura local mientras se construye y devolverla terminada.']}
],
formal:[
{n:'Determinismo',f:'x = y  ⟹  f(x) = f(y), en cualquier momento',d:'Es la misma idea que función en matemáticas.'},
{n:'Ausencia de efectos',f:'estado del exterior antes = estado del exterior después',d:'Incluye los argumentos, las variables globales, la pantalla, los archivos y la red.'},
{n:'Transparencia referencial',f:'cualquier expresión f(a) se puede sustituir por su valor',d:'Sin que cambie el significado del programa.'},
{n:'Composición',f:'(g ∘ f)(x) = g(f(x))',d:'Componer dos funciones puras da otra función pura.'}],
ejemplo:{t:'De una función con cuatro problemas a una pura',p:['Esta función calcula el precio de un pedido, pero hace demasiadas cosas.',{codigo:'def cobrar(pedido):\n    global ventas\n    pedido["total"] = pedido["base"] * IVA\n    if hoy() == "lunes":\n        pedido["total"] -= 5\n    ventas += pedido["total"]\n    print("Total:", pedido["total"])'}],
traza:{cab:['Problema','Por qué estorba','Solución'],filas:[['Modifica pedido','Llamarla dos veces resta el descuento sobre datos ya cambiados o confunde a quien lo usa','Devolver el total'],['Consulta hoy()','La prueba solo sale bien los lunes','Recibir el día como argumento'],['Cambia ventas','El orden y el número de llamadas alteran el resultado global','Que sume quien llama'],['Imprime','No se puede usar sin ensuciar la pantalla','Mostrar en el borde']]},
fin:['Queda `total(base, iva, dia)`, con dos líneas de cálculo. Fuera quedan una lectura del día, una suma y un `print`. Hacen lo mismo que antes, pero el cálculo se puede comprobar con cualquier día.']},
codigo:[{t:'La misma tarea, con y sin efectos',p:['La primera función modifica la lista que recibe. La segunda trabaja con una nueva.'],
src:String.raw`def aplicar_descuento_impura(precios, d):
    for i in range(len(precios)):
        precios[i] = precios[i] - d
    return precios

def aplicar_descuento(precios, d):
    return [p - d for p in precios]

tarifa = [30, 45, 60]
print("pura   ", aplicar_descuento(tarifa, 5), aplicar_descuento(tarifa, 5))
print("tarifa ", tarifa)

print("impura ", aplicar_descuento_impura(tarifa, 5))
print("impura ", aplicar_descuento_impura(tarifa, 5))
print("tarifa ", tarifa)

# Una función pura admite caché sin riesgo
calculos = 0
def lento(n):
    global calculos
    calculos += 1
    return n * n

guardado = {}
def con_cache(n):
    if n not in guardado:
        guardado[n] = lento(n)
    return guardado[n]

print(sum(con_cache(n) for n in [4, 5, 4, 4, 5]), "con", calculos, "cálculos")`,
observa:['La función impura da resultados distintos con la misma llamada: el segundo descuento se aplica sobre el primero.','`con_cache` modifica un diccionario, pero quien la usa solo nota que responde antes. El contador `calculos` es un efecto añadido para poder verlo.']}],
ejercicios:[
{p:'De estas cinco, ¿cuántas son puras? Calcular una media; añadir una línea a un archivo; devolver una lista ordenada nueva; devolver la hora actual; contar las vocales de un texto.',r:3,pista:'Descarta las que escriben fuera y las que dependen de algo no recibido.',sol:'Son puras la media, la lista ordenada nueva y contar vocales. El archivo es un efecto y la hora es una dependencia oculta.',py:'print(3)'},
{p:'`f(v)` hace `v.append(len(v))` y devuelve `sum(v)`. Con `v = [1, 2]`, se calcula `f(v) + f(v)`. ¿Cuánto da?',r:13,pista:'La segunda llamada recibe otra lista.',sol:'La primera añade 2 y suma 5. La segunda añade 3 y suma 8. Total: 13. Con una función pura habrían sido dos valores iguales.',py:'def f(v):\n    v.append(len(v)); return sum(v)\nv=[1,2]\nprint(f(v)+f(v))'},
{p:'Construyes una lista de 1.000 elementos con `v = v + [x]` empezando vacía. En la vuelta k se copian los k − 1 elementos anteriores. ¿Cuántas copias de elementos anteriores hay en total?',r:499500,u:'copias',pista:'Suma 0 + 1 + … + 999.',sol:'999 × 1.000 / 2 = 499.500. Con `append` sobre una lista local, el trabajo es proporcional a 1.000.',py:'print(sum(range(1000)))'}],
reto:{t:'Registrar una salida sin modificar nada',p:['Escribe `registrar(diario, dia, km)`. `diario` es un diccionario de día a lista de kilómetros. Devuelve un diccionario **nuevo** en el que el día tiene ese dato añadido al final. Ni el diccionario recibido ni ninguna de sus listas deben cambiar.'],
plantilla:String.raw`def registrar(diario, dia, km):
    diario.setdefault(dia, []).append(km)
    return diario

def intacto(diario, dia, km):
    # Comprueba que el original no cambia
    antes = str(sorted(diario.items()))
    registrar(diario, dia, km)
    return str(sorted(diario.items())) == antes`,
solucion:String.raw`def registrar(diario, dia, km):
    nuevo = dict(diario)
    nuevo[dia] = diario.get(dia, []) + [km]
    return nuevo

def intacto(diario, dia, km):
    # Comprueba que el original no cambia
    antes = str(sorted(diario.items()))
    registrar(diario, dia, km)
    return str(sorted(diario.items())) == antes`,
casos:[['registrar({}, "lunes", 10)','{"lunes": [10]}'],['registrar({"lunes": [10]}, "lunes", 5)','{"lunes": [10, 5]}'],['registrar({"lunes": [10]}, "martes", 8)','{"lunes": [10], "martes": [8]}'],['intacto({"lunes": [10]}, "lunes", 5)','True'],['intacto({"lunes": [10]}, "martes", 5)','True']],
comentario:'`dict(diario)` copia solo el primer nivel. Las listas de los demás días se comparten con el original, y no pasa nada porque no se modifican. La del día afectado sí se crea de nuevo.'},
practica:['Al arreglar un fallo difícil de reproducir, separa el cálculo de la lectura de datos. Si guardas la entrada que falló, podrás repetirlo en una prueba tantas veces como quieras.','Las interfaces web modernas suelen describir la pantalla como una función pura de los datos: mismo estado, misma pantalla.','Los sistemas que reparten un cálculo entre muchos ordenadores repiten las tareas que fallan. Solo es seguro si repetirlas no duplica ningún efecto.'],
errores:[
['Creer que pura significa sin variables','Puede usar bucles y variables locales. Lo que no puede es dejar huella fuera.'],
['Devolver y además modificar','Quien llama usa el resultado y no se entera de que su lista ha cambiado.'],
['Guardar en caché una función con efectos','Las llamadas repetidas ya no harán el efecto, o devolverán un dato caducado.'],
['Pasar al otro extremo','Llevar diez parámetros por todo el programa para evitar cualquier estado también dificulta la lectura.']],
test:[
['¿Cuál tiene un efecto secundario?',['Sumar dos argumentos','Guardar una fila en un archivo','Calcular el doble de un número'],1,'El archivo queda modificado después de la llamada.'],
['Una función usa internamente una lista local a la que hace `append` y la devuelve. ¿Es pura?',['Sí, el cambio no se ve desde fuera','No, porque `append` modifica una lista','Solo si la lista llega como argumento'],0,'Cuenta el comportamiento observable, no el estilo interior.'],
['¿Cómo se hace pura una función que consulta la hora?',['Usando una variable global','Consultándola dos veces','Recibiendo la hora como argumento'],2,'La dependencia oculta se convierte en un dato visible.'],
['¿Por qué se puede guardar en caché una función pura?',['Porque no recibe ningún dato que pueda cambiar','Porque con los mismos argumentos siempre da lo mismo','Porque siempre tarda menos que leer la caché'],1,'El valor guardado no puede quedar anticuado.'],
['¿Dónde conviene dejar los efectos de un programa?',['En el borde, separados del cálculo','Repartidos por todas las funciones','En ningún sitio'],0,'Así la parte compleja se prueba sin preparar el exterior.']],
fuentes:[['Programación funcional · Guía de Python','https://docs.python.org/es/3/howto/functional.html'],['Función pura · Wikipedia (inglés)','https://en.wikipedia.org/wiki/Pure_function']]
})

ampliar('10.07',{
minutos:55,
clave:'En Python una función es un valor más. Puedes guardarla en una variable, pasarla a otra función o devolverla. Eso permite escribir el recorrido una vez y cambiar solo lo que se hace con cada elemento.',
objetivos:['Pasar funciones como argumento y escribir lambdas sencillas.','Usar map, filter y reduce, y reconocer su equivalente con comprensiones.','Explicar qué recuerda una clausura.','Leer y escribir un decorador.'],
requiere:['10.06','09.08'],
abre:['10.08','10.10','16.04'],
desarrollo:[
{t:'Funciones como valores',p:[
'`doble` sin paréntesis es la función. `doble(4)` es su resultado. Por eso `f = doble` es válido, y después `f(4)` da 8. Lo mismo se puede hacer en una lista o un diccionario: `{"+": sumar, "-": restar}` es una pequeña calculadora sin ningún `if`.',
'Una función que recibe o devuelve otra función se llama **de orden superior**. Ya has usado una: `sorted(v, key=len)` recibe `len`.']},
{t:'Separar el recorrido de la acción',p:[
'Muchos bucles se parecen: recorren una lista y cambian solo en un detalle. Tres formas cubren casi todos los casos.',
{tabla:{cab:['Operación','Qué hace','Con una comprensión'],filas:[['map(f, v)','Transforma cada elemento','[f(x) for x in v]'],['filter(p, v)','Se queda con los que cumplen','[x for x in v if p(x)]'],['reduce(f, v, inicio)','Combina todos en uno','Un bucle con acumulador']]}},
'`map` y `filter` no devuelven una lista, sino un iterador que calcula cuando se le pide. En Python suele preferirse la comprensión por claridad. Conocer los tres nombres es útil porque aparecen en casi todos los lenguajes.']},
{t:'Lambdas',p:[
'`lambda x: x * 2` crea una función sin nombre con una sola expresión. Es práctica como argumento breve: `sorted(rutas, key=lambda r: r["km"])`.',
'Si necesitas darle un nombre, usa `def`. Si no cabe cómoda en la línea, también.']},
{t:'Clausuras: funciones que recuerdan',p:[
'Una función definida dentro de otra puede usar las variables de la exterior, incluso cuando esta ya ha terminado. A la función junto con esas variables se le llama **clausura**.',
{codigo:'def multiplicar_por(n):\n    def f(x):\n        return x * n\n    return f\n\ndoble = multiplicar_por(2)\ntriple = multiplicar_por(3)'},
'Cada llamada a `multiplicar_por` crea una variable `n` distinta, así que `doble` y `triple` no se mezclan. La clausura recuerda la **variable**, no una copia de su valor. Eso causa el fallo típico de crear funciones en un bucle.']},
{t:'Decoradores',p:[
'Un **decorador** recibe una función y devuelve otra que la envuelve. Sirve para añadir algo alrededor, como medir el tiempo, comprobar permisos o guardar resultados, sin tocar la original.',
'La línea `@registrar` encima de `def subir()` equivale a escribir después `subir = registrar(subir)`. No hay más misterio. `@property` y `@lru_cache` son decoradores que ya vienen hechos.']}
],
formal:[
{n:'map',f:'map(f, [x₁, …, xₙ]) = [f(x₁), …, f(xₙ)]',d:'Conserva el orden y el número de elementos.'},
{n:'filter',f:'filter(p, v) = los x de v con p(x) cierto',d:'Conserva el orden. Puede reducir el número.'},
{n:'reduce',f:'reduce(f, [a, b, c], i) = f(f(f(i, a), b), c)',d:'Con la lista vacía devuelve i. Sin i, con la lista vacía hay error.'},
{n:'Fusión de map',f:'map(g, map(f, v)) = map(g ∘ f, v)',d:'Con funciones puras, dos recorridos se pueden unir en uno.'}],
ejemplo:{t:'Un reduce por dentro',p:['`reduce(f, [3, 9, 4, 12], 0)` con `f = lambda a, x: a if a > x else x`. En la variable a llega lo acumulado y en x el siguiente elemento.'],
traza:{cab:['Paso','a','x','f(a, x)'],filas:[['1','0','3','3'],['2','3','9','9'],['3','9','4','9'],['4','9','12','12']],pie:'El resultado es 12: es el máximo.'},
fin:['El valor inicial forma parte del diseño. Con la lista [−5, −2] y el inicio 0 daría 0, que no está en la lista. Para un máximo conviene empezar por el primer elemento. Para una suma, por 0. Para un producto, por 1.']},
codigo:[{t:'Las cuatro ideas en un programa',p:['La función `cuenta_llamadas` es un decorador escrito a mano. Guarda el contador como atributo de la función nueva.'],
src:String.raw`from functools import reduce

salidas = [12, 35, 8, 41]

largas = list(filter(lambda km: km > 10, salidas))
metros = list(map(lambda km: km * 1000, largas))
total = reduce(lambda a, x: a + x, metros, 0)
print(largas, metros, total)

def al_menos(n):
    return lambda x: x >= n

for nombre, prueba in [("10+", al_menos(10)), ("40+", al_menos(40))]:
    print(nombre, [km for km in salidas if prueba(km)])

def cuenta_llamadas(f):
    def nueva(*args):
        nueva.veces += 1
        return f(*args)
    nueva.veces = 0
    return nueva

@cuenta_llamadas
def coste(km):
    return 2 + km * 0.5

print([coste(km) for km in salidas])
print("llamadas:", coste.veces)

# El fallo clásico y su arreglo
mal = [lambda: i for i in range(3)]
bien = [lambda i=i: i for i in range(3)]
print([f() for f in mal], [f() for f in bien])`,
observa:['Las tres funciones de `mal` comparten la misma variable i, que al terminar vale 2. En `bien`, cada una guarda su valor como argumento por defecto.','Añade `@cuenta_llamadas` a otra función. Cada una lleva su propio contador.']}],
ejercicios:[
{p:'¿Cuánto da `sum(map(lambda x: x * x, filter(lambda x: x % 2, range(7))))`?',r:35,pista:'El filtro deja pasar los que dan resto distinto de cero.',sol:'Quedan 1, 3 y 5. Sus cuadrados son 1, 9 y 25, y suman 35.',py:'print(sum(map(lambda x:x*x,filter(lambda x:x%2,range(7)))))'},
{p:'`compón(f, g)` devuelve la función que hace f(g(x)). Con f = sumar 3 y g = multiplicar por 2, ¿cuánto vale compón(f, g)(5) − compón(g, f)(5)?',r:-3,pista:'Calcula 5 × 2 + 3 y (5 + 3) × 2.',sol:'13 − 16 = −3. Componer no es conmutativo: el orden importa.',py:'c=lambda f,g: lambda x: f(g(x))\nf=lambda x:x+3\ng=lambda x:x*2\nprint(c(f,g)(5)-c(g,f)(5))'},
{p:'¿Qué da `reduce(lambda a, x: a * 10 + x, [4, 0, 7], 0)`?',r:407,pista:'Aplica la función tres veces.',sol:'0 × 10 + 4 = 4. Después 4 × 10 + 0 = 40. Y 40 × 10 + 7 = 407. Convierte una lista de cifras en número.',py:'from functools import reduce\nprint(reduce(lambda a,x:a*10+x,[4,0,7],0))'}],
reto:{t:'Una tubería de transformaciones',p:['Escribe `tuberia(*funciones)`. Devuelve una función que aplica todas en orden, de izquierda a derecha, pasando a cada una el resultado de la anterior. Sin funciones, devuelve el dato tal como llega.'],
plantilla:String.raw`def tuberia(*funciones):
    def aplicar(x):
        return x
    return aplicar

mas_uno = lambda x: x + 1
doble = lambda x: x * 2`,
solucion:String.raw`def tuberia(*funciones):
    def aplicar(x):
        for f in funciones:
            x = f(x)
        return x
    return aplicar

mas_uno = lambda x: x + 1
doble = lambda x: x * 2`,
casos:[['tuberia(mas_uno, doble)(5)','12'],['tuberia(doble, mas_uno)(5)','11'],['tuberia()(7)','7'],['tuberia(str.strip, str.upper)("  hola ")','"HOLA"'],['tuberia(sorted, list, len)([3, 1, 2])','3']],
comentario:'La función interior es una clausura: recuerda `funciones`. Con `reduce` cabe en una línea: `lambda x: reduce(lambda a, f: f(a), funciones, x)`.'},
practica:['Los botones de una interfaz reciben funciones: «cuando pulsen, ejecuta esto». Se llaman **callbacks** y son funciones de orden superior.','Los decoradores aparecen en los marcos web: una línea sobre una función indica qué dirección atiende. En pruebas, otra indica con qué datos se repite.','Al ordenar, prefiere `key` con una función sencilla. Se ejecuta una vez por elemento, no una por comparación.'],
errores:[
['Pasar el resultado en vez de la función','`map(doble(3), v)` pasa el número 6. Se escribe `map(doble, v)`.'],
['Recorrer dos veces un map','Es un iterador y se agota. Conviértelo en lista si lo vas a reutilizar.'],
['Crear lambdas en un bucle','Todas ven el último valor de la variable. Fíjalo con un argumento por defecto.'],
['Olvidar el return en el decorador','La función envuelta deja de devolver su resultado y da None.']],
test:[
['¿Qué se pasa a `transformar` como argumento f?',['El resultado de llamar a f','La función sin ejecutar','El nombre de f como texto'],1,'La ejecutará ella con cada elemento.'],
['¿Cuántos elementos tiene `list(map(f, v))`?',['Los mismos que v','Solo los que cumplen f','Uno'],0,'`map` transforma y no descarta.'],
['¿Qué es una clausura?',['Una función que no recibe argumentos ni usa variables de fuera','Una función que se llama a sí misma hasta terminar','Una función junto con las variables que recuerda de donde se creó'],2,'Por eso `doble` sabe que su n es 2.'],
['¿Qué significa `@medir` encima de `def f`?',['f = medir(f)','medir = f(medir)','Que f no se puede llamar'],0,'El nombre f pasa a señalar la función que devuelve el decorador.'],
['¿Qué devuelve `reduce(f, [], 10)`?',['0','Un error','10'],2,'Sin elementos que combinar, queda el valor inicial.']],
fuentes:[['Programación funcional · Guía de Python','https://docs.python.org/es/3/howto/functional.html'],['Módulo functools · Python','https://docs.python.org/3/library/functools.html']]
})

ampliar('10.08',{
minutos:50,
clave:'En el estilo declarativo describes el resultado que quieres, y otro sistema decide los pasos. SQL, las hojas de cálculo o CSS funcionan así. Se gana claridad y margen para optimizar, y se pierde control sobre el cómo.',
objetivos:['Comparar una solución imperativa y otra declarativa del mismo problema.','Reconocer lenguajes declarativos de uso diario.','Explicar por qué un motor puede elegir el plan de ejecución.','Construir una pequeña solución guiada por reglas.'],
requiere:['10.01','10.07'],
abre:['15.04','15.08','13.04'],
desarrollo:[
{t:'Pedir un resultado',p:[
'Quieres las rutas de más de 40 km, de la más larga a la más corta. De forma imperativa creas una lista vacía, recorres las rutas, preguntas por los kilómetros, añades y ordenas.',
'De forma declarativa escribes `SELECT nombre FROM rutas WHERE km > 40 ORDER BY km DESC`. No hay bucle ni orden de pasos. Has descrito qué filas quieres y cómo deben salir.']},
{t:'Quién decide el cómo',p:[
'Entre tu petición y el resultado hay un **motor**. El de una base de datos mira el tamaño de las tablas y los índices que existen, compara varios planes y elige uno. La misma consulta puede ejecutarse de una forma con 100 filas y de otra con 100 millones.',
'Si mañana añades un índice, la consulta puede ir más rápida sin que cambies ni una letra. Un bucle escrito a mano no tiene esa suerte: hace lo que dice.']},
{t:'Dónde lo encuentras',p:[
{tabla:{cab:['Lenguaje','Qué describes','Quién lo resuelve'],filas:[['SQL','Las filas que quieres','El motor de la base de datos'],['HTML y CSS','La estructura y el aspecto','El navegador'],['Expresiones regulares','La forma de un texto','El motor de búsqueda de patrones'],['Hoja de cálculo','Qué valor tiene cada celda','El programa, en el orden necesario'],['Archivos de configuración','El estado final deseado','La herramienta que lo aplica']]}},
'En una hoja de cálculo escribes que C1 es A1 más B1. No dices cuándo calcularlo. Al cambiar A1, el programa sabe qué celdas dependen de ella.']},
{t:'Una escala, no dos cajas',p:[
'Una comprensión como `[r for r in rutas if r.km > 40]` es más declarativa que un bucle con `append`, aunque siga siendo Python. `sorted(rutas, key=...)` lo es más que escribir una ordenación.',
'Todo lo declarativo descansa en algo imperativo. La ventaja es que ese código lo han escrito y probado otros, y tú trabajas un nivel por encima.']},
{t:'Lo que se paga',p:[
'Cuando va lento, hay que entender qué ha decidido el motor. Las bases de datos muestran el plan con `EXPLAIN`, como verás en [[15.08]].',
'Además hay cosas difíciles de expresar. Un procedimiento con muchos pasos y excepciones suele quedar más claro de forma imperativa. Lo normal es combinar: SQL para obtener los datos y Python para el resto.']}
],
formal:[
{n:'Selección',f:'σ_{km>40}(rutas)',d:'El conjunto de filas que cumplen una condición. No dice cómo encontrarlas.'},
{n:'Proyección',f:'π_{nombre}(R)',d:'Se queda con algunas columnas.'},
{n:'Equivalencia de planes',f:'σ_{A}(σ_{B}(R)) = σ_{B}(σ_{A}(R))',d:'El motor puede filtrar en el orden que prefiera porque el resultado es el mismo.'},
{n:'Idempotencia',f:'aplicar(aplicar(s)) = aplicar(s)',d:'Describir un estado final permite repetir la orden sin duplicar cambios. «La luz está encendida» frente a «pulsa el interruptor».'}],
ejemplo:{t:'Una consulta, dos planes',p:['Hay 10.000 rutas. 50 superan los 40 km. Pides sus nombres. El motor puede leer la tabla entera o usar un índice ordenado por km, si existe.'],
traza:{cab:['Plan','Qué hace','Filas o entradas que mira'],filas:[['Recorrido completo','Lee las 10.000 filas y descarta','10.000'],['Con índice','Baja por el índice hasta 40 y lee las siguientes','Unos 14 pasos más 50 filas'],['Con índice, pero condición km > 1','Casi todas cumplen: iría y volvería a la tabla unas 10.000 veces','Más caro que leerla entera']]},
fin:['El mejor plan depende de los datos. Con km > 40 conviene el índice y con km > 1 no. Tu consulta tiene la misma forma en los dos casos, y es el motor quien cambia de plan.']},
codigo:[{t:'Dos formas de resolver la misma pregunta',p:['¿Cuántos kilómetros suma cada tipo de ruta, contando solo las de más de 10 km, de mayor a menor? La función `consultar` es un motor diminuto: recibe una descripción y decide los pasos.'],
src:String.raw`rutas = [
    {"nombre": "Río", "tipo": "paseo", "km": 12},
    {"nombre": "Puerto", "tipo": "monte", "km": 45},
    {"nombre": "Parque", "tipo": "paseo", "km": 6},
    {"nombre": "Lago", "tipo": "monte", "km": 30},
    {"nombre": "Costa", "tipo": "paseo", "km": 28},
]

# Imperativo: cada paso está escrito
totales = {}
for r in rutas:
    if r["km"] > 10:
        totales[r["tipo"]] = totales.get(r["tipo"], 0) + r["km"]
pares = list(totales.items())
pares.sort(key=lambda p: -p[1])
print(pares)

# Declarativo: una descripción y un motor general
def consultar(tabla, donde, agrupar, sumar, descendente):
    grupos = {}
    for fila in tabla:
        if donde(fila):
            grupos.setdefault(fila[agrupar], []).append(fila[sumar])
    return sorted(((k, sum(v)) for k, v in grupos.items()),
                  key=lambda p: p[1], reverse=descendente)

print(consultar(rutas, donde=lambda r: r["km"] > 10,
                agrupar="tipo", sumar="km", descendente=True))
# En SQL:
# SELECT tipo, SUM(km) FROM rutas WHERE km > 10
# GROUP BY tipo ORDER BY SUM(km) DESC`,
observa:['Cambia la descripción para agrupar por nombre. No tocas el motor.','En la versión imperativa, la condición, el grupo y el orden están mezclados con los pasos.']}],
ejercicios:[
{p:'Con la tabla del programa, ¿cuánto suma `SELECT SUM(km) FROM rutas WHERE tipo = \'paseo\' AND km > 10`?',r:40,u:'km',pista:'Parque no cumple la segunda condición.',sol:'Río y Costa: 12 + 28 = 40.',py:'print(sum(k for t,k in [("p",12),("m",45),("p",6),("m",30),("p",28)] if t=="p" and k>10))'},
{p:'Un índice ordenado permite buscar por mitades. ¿Cuántos pasos como máximo hacen falta para localizar una posición entre 1.000.000 de entradas?',r:20,tol:0,u:'pasos',pista:'¿Qué potencia de dos supera el millón?',sol:'2^{20} es 1.048.576. Con 20 mitades basta, frente a un millón de filas en el recorrido completo.',py:'print((1000000).bit_length())'},
{p:'En una hoja, A1 = 5, B1 = A1 × 2, C1 = A1 + B1 y D1 = 7. Cambias A1. ¿Cuántas celdas con fórmula hay que recalcular?',r:2,u:'celdas',pista:'Sigue las dependencias.',sol:'B1 y C1. Además B1 debe ir antes, porque C1 la usa. El programa deduce ese orden del grafo de dependencias. D1 es un valor fijo.',py:'print(2)'}],
reto:{t:'Un validador guiado por reglas',p:['Escribe `validar(dato, reglas)`. `reglas` es una lista de tuplas `(campo, comprobación, mensaje)`. Devuelve la lista de mensajes de las reglas que no se cumplen, en orden. Si falta el campo, la regla no se cumple y no debe llamarse a la comprobación.','Las reglas describen qué es válido. Tu función es el motor.'],
plantilla:String.raw`REGLAS = [
    ("nombre", lambda x: len(x) > 0, "falta el nombre"),
    ("km", lambda x: x > 0, "los km deben ser positivos"),
    ("km", lambda x: x < 500, "demasiados km"),
]

def validar(dato, reglas):
    return []`,
solucion:String.raw`REGLAS = [
    ("nombre", lambda x: len(x) > 0, "falta el nombre"),
    ("km", lambda x: x > 0, "los km deben ser positivos"),
    ("km", lambda x: x < 500, "demasiados km"),
]

def validar(dato, reglas):
    return [mensaje for campo, cumple, mensaje in reglas
            if campo not in dato or not cumple(dato[campo])]`,
casos:[['validar({"nombre": "Río", "km": 12}, REGLAS)','[]'],['validar({"nombre": "", "km": 12}, REGLAS)','["falta el nombre"]'],['validar({"nombre": "Río", "km": -1}, REGLAS)','["los km deben ser positivos"]'],['validar({"km": 900}, REGLAS)','["falta el nombre", "demasiados km"]'],['validar({}, [])','[]']],
comentario:'Añadir una regla es añadir una línea de datos. Las bibliotecas de formularios y de validación funcionan con esta idea.'},
practica:['En la infraestructura moderna se describe el estado final, por ejemplo tres copias de un servicio, y la herramienta crea o elimina lo que haga falta. Lo verás en [[18.08]].','No traigas una tabla entera para filtrarla en Python. Deja que la base de datos filtre: envía menos datos y puede usar índices.','Cuando tengas una lista larga de `if` muy parecidos, piensa en convertirla en una tabla de reglas.'],
errores:[
['Esperar un orden que no se ha pedido','Sin `ORDER BY`, una base de datos puede devolver las filas en cualquier orden, aunque hoy salgan ordenadas.'],
['Creer que declarativo es siempre más rápido','Depende del motor y de los datos. Hay que medir y mirar el plan.'],
['Escribir SQL como un bucle','Pedir una fila en cada vuelta multiplica los viajes a la base de datos. Pide el conjunto de una vez.'],
['Inventar un minilenguaje para todo','Un motor propio hay que mantenerlo. Solo compensa si las reglas cambian mucho más que él.']],
test:[
['¿Qué expresa mejor `WHERE km > 40`?',['El orden en que el motor tiene que leer las filas de la tabla','Una condición que deben cumplir las filas devueltas','Un bucle que añade filas una a una'],1,'Describe el conjunto buscado, sin decir cómo recorrer la tabla.'],
['¿Quién decide si se usa un índice en una consulta SQL normal?',['El motor de la base de datos','El navegador','Quien escribe el SELECT, siempre'],0,'Compara planes según los datos y los índices disponibles.'],
['¿Cuál de estos es declarativo?',['Un bucle while','Un contador que suma uno','Una hoja de estilos CSS'],2,'Describe el aspecto y el navegador calcula cómo dibujarlo.'],
['Una consulta sin `ORDER BY` devuelve hoy las filas ordenadas. ¿Está garantizado?',['Sí','No','Solo con pocas filas'],1,'El orden es un detalle del plan y puede cambiar.'],
['¿Qué desventaja tiene el estilo declarativo?',['Que obliga a escribir todos los pasos a mano','Que solo sirve para las bases de datos','Que es más difícil controlar cómo se ejecuta'],2,'Si va lento, hay que averiguar qué decidió el motor.']],
fuentes:[['Programación declarativa · Wikipedia','https://es.wikipedia.org/wiki/Programaci%C3%B3n_declarativa'],['Programación funcional · Guía de Python','https://docs.python.org/es/3/howto/functional.html']]
})

ampliar('10.09',{
minutos:60,
clave:'Concurrencia es tener varias tareas a medias a la vez. Paralelismo es ejecutar varias en el mismo instante. En cuanto comparten datos, el resultado puede depender de quién llegue antes, y hay que coordinar el acceso.',
objetivos:['Distinguir concurrencia y paralelismo.','Encontrar una condición de carrera en una intercalación.','Proteger una sección crítica y explicar su coste.','Calcular el límite de mejora con la ley de Amdahl.'],
requiere:['07.04','07.06'],
abre:['10.10','18.05','20.09'],
desarrollo:[
{t:'A la vez, en dos sentidos',p:[
'Una persona que cocina y vigila el horno lleva dos tareas **concurrentes**: alterna entre ellas. Dos personas cocinando trabajan en **paralelo**. Un ordenador con un núcleo puede tener cien programas en marcha alternando muy deprisa, sin que haya dos instrucciones en el mismo instante.',
'La concurrencia es una forma de **organizar** el programa. El paralelismo es una forma de **ejecutarlo**. Puede haber una sin el otro.']},
{t:'Hilos y procesos',p:[
{tabla:{cab:['','Procesos','Hilos'],filas:[['Memoria','Cada uno la suya','Compartida'],['Comunicación','Mensajes, archivos o tuberías','Leen y escriben las mismas variables'],['Fallo','Suele quedar aislado','Puede afectar a todo el proceso'],['Coste de crearlos','Mayor','Menor']]}},
'Compartir memoria es rápido y peligroso. En la versión habitual de Python, un cerrojo interno llamado GIL permite que solo un hilo ejecute código Python en cada instante. Los hilos sirven para esperar a la red o al disco, y para cálculos largos se usan procesos. Desde Python 3.13 existe además una versión sin ese cerrojo.']},
{t:'La condición de carrera',p:[
'`contador += 1` parece una sola acción. Son tres: leer el valor, sumar uno y escribir. Si dos hilos leen 5 antes de que ninguno escriba, los dos escriben 6. Se ha perdido un incremento.',
{figura:'<svg viewBox="0 0 560 214" role="img" aria-label="Dos hilos leen 5, los dos suman uno y los dos escriben 6"><text x="70" y="54" text-anchor="end" fill="#10312b">Hilo A</text><text x="70" y="114" text-anchor="end" fill="#10312b">Hilo B</text><text x="70" y="176" text-anchor="end" fill="#49645f">contador</text><rect x="90" y="32" width="100" height="34" rx="7" fill="#b4edcf"/><text x="140" y="54" text-anchor="middle" fill="#10312b">lee 5</text><rect x="280" y="32" width="80" height="34" rx="7" fill="#b4edcf"/><text x="320" y="54" text-anchor="middle" fill="#10312b">suma</text><rect x="370" y="32" width="100" height="34" rx="7" fill="#b4edcf"/><text x="420" y="54" text-anchor="middle" fill="#10312b">escribe 6</text><rect x="185" y="92" width="90" height="34" rx="7" fill="#ffffff" stroke="#b4552d" stroke-width="2"/><text x="230" y="114" text-anchor="middle" fill="#10312b">lee 5</text><rect x="370" y="92" width="80" height="34" rx="7" fill="#ffffff" stroke="#b4552d" stroke-width="2"/><text x="410" y="114" text-anchor="middle" fill="#10312b">suma</text><rect x="455" y="92" width="100" height="34" rx="7" fill="#ffffff" stroke="#b4552d" stroke-width="2"/><text x="505" y="114" text-anchor="middle" fill="#10312b">escribe 6</text><path d="M90 171H550" stroke="#8fa8a0" stroke-width="2"/><circle cx="110" cy="171" r="14" fill="#b4edcf"/><text x="110" y="176" text-anchor="middle" fill="#10312b">5</text><circle cx="420" cy="171" r="14" fill="#b4edcf"/><text x="420" y="176" text-anchor="middle" fill="#10312b">6</text><circle cx="505" cy="171" r="14" fill="#b4edcf"/><text x="505" y="176" text-anchor="middle" fill="#10312b">6</text><text x="320" y="206" text-anchor="middle" fill="#49645f" font-size="13">tiempo →</text></svg>',pie:'B lee antes de que A escriba. Son dos incrementos y el contador solo sube de 5 a 6.'},
'Eso es una **condición de carrera**: el resultado depende del orden en que se intercalan los pasos. Lo peor es que casi siempre sale bien. Puede fallar una vez entre un millón, y no volver a hacerlo cuando lo buscas.']},
{t:'Exclusión mutua',p:[
'La zona que toca el dato compartido se llama **sección crítica**. Un **cerrojo** hace que solo entre un hilo cada vez. En Python se escribe `with cerrojo:` y así se libera aunque haya un error.',
'Tiene dos costes. Los demás esperan, por lo que conviene que la sección sea corta. Y con dos cerrojos puede aparecer un **interbloqueo**: cada hilo tiene uno y espera el del otro. Se evita pidiéndolos siempre en el mismo orden, como viste en [[07.07]].']},
{t:'No compartir es más sencillo',p:[
'La mejor sección crítica es la que no existe. Reparte el trabajo, deja que cada tarea calcule su parte sin tocar nada común y junta los resultados al final. Es fácil si las funciones son puras.',
'Otra opción es una **cola** de mensajes. Unas tareas dejan trabajo y otras lo recogen, y la cola se ocupa de la coordinación.']}
],
formal:[
{n:'Intercalaciones',f:'(m + n)! / (m! · n!)',d:'Formas de mezclar m pasos de un hilo con n de otro conservando el orden de cada uno. Con 3 y 3 son 20.'},
{n:'Exclusión mutua',f:'en cada instante hay como máximo un hilo en la sección crítica',d:'Debe cumplirse en todas las intercalaciones posibles, no solo en las probadas.'},
{n:'Ley de Amdahl',f:'mejora = 1 / ((1 − p) + p / n)',d:'p es la fracción que se puede repartir entre n procesadores.'},
{n:'Límite de la mejora',f:'1 / (1 − p) con n → ∞',d:'Si el 10 % es secuencial, nunca se pasa de 10 veces más rápido.'}],
ejemplo:{t:'Un incremento perdido',p:['El contador vale 5. Los hilos A y B hacen cada uno leer, sumar y escribir. Debería acabar en 7. Esta es una de las 20 intercalaciones.'],
traza:{cab:['Paso','Hilo','Acción','Valor propio','Contador'],filas:[['1','A','lee','5','5'],['2','B','lee','5','5'],['3','A','suma','6','5'],['4','A','escribe','6','6'],['5','B','suma','6','6'],['6','B','escribe','6','6']],pie:'El incremento de A ha quedado sobrescrito.'},
fin:['De las 20 intercalaciones, solo son correctas aquellas en que un hilo termina de escribir antes de que el otro lea. Son 2: primero A entero o primero B entero. En la práctica los pasos son tan breves que casi siempre ocurre eso, y por eso el fallo se esconde.']},
codigo:[{t:'Probar todas las intercalaciones',p:['El intérprete de esta página no tiene hilos. A cambio podemos simular cada orden posible y contar los fallos, algo que con hilos reales no se puede controlar.'],
src:String.raw`from itertools import permutations

def ejecutar(orden, con_cerrojo):
    contador = 5
    propio = {"A": None, "B": None}
    paso = {"A": 0, "B": 0}
    pendientes = list(orden)
    duenno = None
    while pendientes:
        # Avanza el primer hilo de la lista que pueda hacerlo
        for i, h in enumerate(pendientes):
            if not con_cerrojo or duenno in (None, h):
                break
        pendientes.pop(i)
        duenno = h
        if paso[h] == 0:
            propio[h] = contador
        elif paso[h] == 1:
            propio[h] += 1
        else:
            contador = propio[h]
            duenno = None
        paso[h] += 1
    return contador

ordenes = sorted(set(permutations("AAABBB")))
print(len(ordenes), "intercalaciones")
for cerrojo in (False, True):
    finales = [ejecutar(o, cerrojo) for o in ordenes]
    print("con cerrojo" if cerrojo else "sin cerrojo",
          {v: finales.count(v) for v in sorted(set(finales))})

def amdahl(p, n):
    return 1 / ((1 - p) + p / n)
for n in (2, 8, 64, 1024):
    print(f"{n:>5} núcleos: {amdahl(0.9, n):.2f} veces más rápido")`,
observa:['Sin cerrojo, 18 de los 20 órdenes pierden un incremento. Con cerrojo, los 20 son correctos.','Con un 90 % repartible, pasar de 64 a 1.024 núcleos apenas mejora. Cambia 0,9 por 0,99.']}],
ejercicios:[
{p:'Un trabajo tarda 100 s y el 80 % se puede repartir. ¿Cuántos segundos tarda con 4 procesadores?',r:40,u:'s',pista:'La parte secuencial no baja.',sol:'20 s secuenciales más 80 / 4 = 20 s. Total 40 s, es decir, 2,5 veces más rápido y no 4.',py:'print(20+80/4)'},
{p:'¿Cuántas intercalaciones hay de un hilo con 2 pasos y otro con 4?',r:15,pista:'6! / (2! · 4!)',sol:'720 / (2 × 24) = 15. Con hilos de 100 pasos el número es tan grande que no se pueden probar todas.',py:'import math\nprint(math.factorial(6)//(math.factorial(2)*math.factorial(4)))'},
{p:'Tres hilos hacen `contador += 1` una vez cada uno, sin cerrojo y empezando en 0. ¿Cuál es el valor final más bajo posible?',r:1,pista:'¿Y si los tres leen antes de que nadie escriba?',sol:'Los tres leen 0 y los tres escriben 1. Se pierden dos incrementos.',py:'print(1)'}],
reto:{t:'Repartir y juntar',p:['Escribe `repartir(datos, n)`, que divide una lista en n trozos seguidos lo más iguales posible. Los primeros trozos se quedan los elementos sobrantes. Después escribe `suma_repartida(datos, n)`, que suma cada trozo por separado y combina los resultados.'],
plantilla:String.raw`def repartir(datos, n):
    return [datos]

def suma_repartida(datos, n):
    return 0`,
solucion:String.raw`def repartir(datos, n):
    base, sobra = divmod(len(datos), n)
    trozos, inicio = [], 0
    for i in range(n):
        fin = inicio + base + (1 if i < sobra else 0)
        trozos.append(datos[inicio:fin])
        inicio = fin
    return trozos

def suma_repartida(datos, n):
    parciales = [sum(t) for t in repartir(datos, n)]
    return sum(parciales)`,
casos:[['repartir([1, 2, 3, 4, 5], 2)','[[1, 2, 3], [4, 5]]'],['repartir([1, 2, 3, 4], 4)','[[1], [2], [3], [4]]'],['repartir([1, 2], 3)','[[1], [2], []]'],['repartir(list(range(10)), 3)','[[0, 1, 2, 3], [4, 5, 6], [7, 8, 9]]'],['suma_repartida(list(range(101)), 7)','5050']],
comentario:'Cada trozo podría sumarse en un proceso distinto sin ningún cerrojo. Solo se coordinan al final. El esquema se llama repartir y combinar, o map-reduce.'},
practica:['Un servidor web atiende muchas peticiones a la vez. Si cada una pasa casi todo el tiempo esperando a la base de datos, la concurrencia mejora mucho aunque haya un solo núcleo.','Las bases de datos resuelven este mismo problema con transacciones, que verás en [[15.07]]. Dos compras simultáneas de la última entrada son una condición de carrera.','Antes de repartir un cálculo, mide. Crear procesos y copiar datos cuesta, y en tareas pequeñas la versión paralela puede ser más lenta.'],
errores:[
['Decir que un programa es correcto porque nunca ha fallado','Con concurrencia, las pruebas solo recorren unas pocas intercalaciones. Hay que razonar sobre todas.'],
['Proteger solo la escritura','Si la lectura queda fuera del cerrojo, dos hilos pueden seguir leyendo el mismo valor.'],
['Mantener el cerrojo durante una espera larga','Todos los demás se quedan parados. Descarga primero y bloquea solo para guardar.'],
['Suponer que n núcleos dan n veces más velocidad','Lo impide la parte secuencial, y también el coste de coordinar.']],
test:[
['¿Puede haber concurrencia con un único núcleo?',['Sí, alternando el avance de las tareas','No, siempre hacen falta dos procesadores','Solo si no hay sistema operativo'],0,'Varias tareas pueden estar en curso aunque no se ejecute más de una en cada instante.'],
['¿Qué es una condición de carrera?',['Que dos tareas se quedan esperando la una a la otra sin poder avanzar','Que el resultado depende del orden en que se intercalan las tareas','Que una tarea termina mucho antes que las demás'],1,'Aparece al compartir un dato sin coordinación.'],
['¿Qué garantiza un cerrojo?',['Que los hilos entran en la sección crítica por orden de llegada','Que el programa no tendrá interbloqueos','Que solo un hilo a la vez entra en la sección crítica'],2,'Los demás esperan a que se libere.'],
['Si el 50 % de un programa es secuencial, ¿cuál es la mejora máxima?',['2 veces','50 veces','No tiene límite'],0,'1 / 0,5 = 2, aunque uses mil procesadores.'],
['¿Cuál es la forma más sencilla de evitar carreras?',['Repetir el programa','No compartir datos modificables','Usar nombres distintos para los hilos'],1,'Cada tarea calcula su parte y se juntan los resultados al final.']],
fuentes:[['Ejecución concurrente · Python','https://docs.python.org/es/3/library/concurrency.html'],['Ley de Amdahl · Wikipedia','https://es.wikipedia.org/wiki/Ley_de_Amdahl']]
})

ampliar('10.10',{
minutos:60,
clave:'Un programa asíncrono aprovecha las esperas. Cuando una tarea espera a la red, cede el turno y avanza otra. Con un solo hilo se pueden atender miles de conexiones, siempre que ninguna tarea se quede con el turno demasiado tiempo.',
objetivos:['Calcular el tiempo de varias esperas seguidas y solapadas.','Explicar qué hace el bucle de eventos en cada await.','Leer y escribir un programa sencillo con async y gather.','Elegir entre asincronía, hilos y procesos.'],
requiere:['10.09','09.09'],
abre:['16.04','18.05','18.02'],
desarrollo:[
{t:'Esperar no es trabajar',p:[
'Descargas dos archivos. Uno tarda 3 segundos y otro 5. Si pides el segundo cuando acaba el primero, tardas 8. Pero durante esos 8 segundos el procesador apenas ha hecho nada: esperaba a la red.',
'Si pides los dos al principio, las esperas se solapan y terminas en unos 5. No ha hecho falta ningún procesador más. Es como poner la lavadora y después cocinar, en vez de mirar cómo gira.',
{figura:'<svg viewBox="0 0 560 186" role="img" aria-label="Una descarga tras otra tarda 8 segundos; las dos solapadas tardan 5"><text x="20" y="20" fill="#49645f">Una detrás de otra: 8 s</text><rect x="20" y="30" width="180" height="30" rx="7" fill="#b4edcf"/><text x="110" y="50" text-anchor="middle" fill="#10312b">mapa, 3 s</text><rect x="203" y="30" width="297" height="30" rx="7" fill="#103b34"/><text x="351.5" y="50" text-anchor="middle" fill="#ffffff">foto, 5 s</text><text x="20" y="88" fill="#49645f">A la vez: 5 s</text><rect x="20" y="98" width="180" height="28" rx="7" fill="#b4edcf"/><text x="110" y="117" text-anchor="middle" fill="#10312b">mapa, 3 s</text><rect x="20" y="129" width="300" height="28" rx="7" fill="#103b34"/><text x="170" y="148" text-anchor="middle" fill="#ffffff">foto, 5 s</text><path d="M20 164H500" stroke="#8fa8a0" stroke-width="2"/><text x="20" y="181" fill="#49645f" font-size="12">0 s</text><text x="140" y="181" text-anchor="middle" fill="#49645f" font-size="12">2 s</text><text x="260" y="181" text-anchor="middle" fill="#49645f" font-size="12">4 s</text><text x="380" y="181" text-anchor="middle" fill="#49645f" font-size="12">6 s</text><text x="500" y="181" text-anchor="middle" fill="#49645f" font-size="12">8 s</text></svg>',pie:'El ancho es tiempo de espera. Al solapar las dos esperas, el total es el de la más larga.'}]},
{t:'Corrutinas y await',p:[
'Una función definida con `async def` es una **corrutina**. Al llamarla no se ejecuta: devuelve un objeto que hay que esperar o entregar a alguien que lo ejecute. Con `await` dice: «necesito este resultado, mientras tanto que avancen otras».',
{codigo:'import asyncio\n\nasync def descargar(nombre, s):\n    await asyncio.sleep(s)\n    return nombre\n\nasync def principal():\n    r = await asyncio.gather(\n        descargar("mapa", 3),\n        descargar("foto", 5))\n    print(r)\n\nasyncio.run(principal())'},
'`gather` pone en marcha las dos y espera a que acaben. Devuelve los resultados en el orden en que se pidieron, no en el que terminaron. Este código funciona en tu ordenador. El intérprete de esta página no incluye `asyncio`, y más abajo construimos una versión en miniatura.']},
{t:'El bucle de eventos',p:[
'Detrás hay un **bucle de eventos**: una cola de tareas listas y una lista de las que esperan algo. Toma una lista, la ejecuta hasta su siguiente `await` y pasa a otra. Cuando no queda ninguna lista, duerme hasta que llegue el primer aviso.',
'La cooperación es voluntaria. El cambio solo ocurre en un `await` que de verdad espera. Entre dos `await` nadie te interrumpe, lo que evita muchas condiciones de carrera. No todas: si lees un dato, esperas y luego lo escribes, otra tarea pudo cambiarlo mientras.']},
{t:'El gran error: bloquear el bucle',p:[
'Si una tarea hace un cálculo de 2 segundos sin ningún `await`, las demás quedan paradas 2 segundos. Lo mismo ocurre con una espera normal como `time.sleep`, que detiene el hilo entero.',
'Dentro de una corrutina se usan versiones asíncronas para esperar. Los cálculos largos se mandan a otro proceso.']},
{t:'Qué elegir',p:[
{tabla:{cab:['Tu programa…','Herramienta','Motivo'],filas:[['Espera a muchas conexiones','Asíncrono','Cada tarea ocupa muy poco'],['Espera, pero usa bibliotecas que bloquean','Hilos','El sistema operativo cambia de uno a otro'],['Calcula sin parar','Procesos','Aprovechan varios núcleos'],['Hace una sola cosa','Ninguna','Secuencial es más fácil de entender']]}},
'La asincronía complica el código y se extiende: una función que usa `await` tiene que ser `async`, y también quien la espera. Úsala si las esperas lo justifican.']}
],
formal:[
{n:'Tiempo secuencial',f:'T = t₁ + t₂ + … + tₙ',d:'Cada espera empieza al terminar la anterior.'},
{n:'Tiempo solapado',f:'T ≈ máx(t₁, t₂, …, tₙ)',d:'Si todas son independientes, empiezan a la vez y el procesador casi no trabaja.'},
{n:'Con un límite de k a la vez',f:'T ≥ máx(máx tᵢ, (t₁ + … + tₙ) / k)',d:'Es una cota inferior. Limitar evita saturar el servidor al que preguntas.'},
{n:'Estados de una tarea',f:'lista → en ejecución → esperando → lista → … → terminada',d:'Solo hay una en ejecución en cada momento.'}],
ejemplo:{t:'Tres descargas de 3, 5 y 2 segundos',p:['Las tres se piden al principio. Sigue el reloj y la lista de espera.'],
traza:{cab:['Reloj','Qué ocurre','Siguen esperando'],filas:[['0 s','Se inician A (3), B (5) y C (2)','A, B, C'],['2 s','Llega C','A, B'],['3 s','Llega A','B'],['5 s','Llega B. Fin','ninguna']]},
fin:['Tiempo total: 5 segundos en lugar de 10. Si la descarga B necesitara un dato que trae A, no se podrían solapar: B empezaría en el segundo 3 y terminaría en el 8. Las dependencias marcan el mínimo posible.']},
codigo:[{t:'Un bucle de eventos en miniatura',p:['Un generador puede detenerse y continuar, como una corrutina. Aquí `yield 3` hace el papel de `await asyncio.sleep(3)`. El reloj es simulado: salta directamente al siguiente aviso.'],
src:String.raw`import heapq

def descargar(nombre, partes):
    for i, segundos in enumerate(partes, 1):
        yield segundos            # cede el turno mientras espera
        print(f"    {nombre}: parte {i} de {len(partes)}")

def ejecutar(tareas):
    reloj, orden = 0, 0
    avisos = []
    for t in tareas:
        heapq.heappush(avisos, (0, orden, t))
        orden += 1
    while avisos:
        reloj, _, tarea = heapq.heappop(avisos)
        print(f"{reloj:>3} s")
        try:
            espera = next(tarea)
            heapq.heappush(avisos, (reloj + espera, orden, tarea))
            orden += 1
        except StopIteration:
            pass
    return reloj

total = ejecutar([descargar("mapa", [3]),
                  descargar("vídeo", [2, 4]),
                  descargar("foto", [1])])
print("Tiempo solapado:", total, "s")
print("Tiempo seguido: ", 3 + 2 + 4 + 1, "s")`,
observa:['Las partes salen mezcladas en el orden en que terminan, aunque solo hay un hilo.','El bucle no sabe qué hace cada tarea. Solo sabe cuándo despertarla.','Cambia las duraciones para que el mapa tarde 10. El total pasa a ser 10, no la suma.']}],
ejercicios:[
{p:'Cuatro peticiones independientes tardan 2, 7, 4 y 3 segundos. ¿Cuántos segundos ahorras solapándolas en vez de hacerlas seguidas?',r:9,u:'s',pista:'Resta el máximo a la suma.',sol:'Seguidas son 16 y solapadas 7. Ahorras 9.',py:'v=[2,7,4,3]\nprint(sum(v)-max(v))'},
{p:'Primero hay que iniciar sesión (1 s). Después se piden a la vez el perfil (2 s) y los pedidos (3 s). Con los pedidos ya recibidos se piden sus fotos (2 s). ¿Cuántos segundos en total?',r:6,u:'s',pista:'Busca la cadena de dependencias más larga.',sol:'1 + 3 + 2 = 6. El perfil termina en el segundo 3 y no alarga nada.',py:'print(1+max(2,3+2))'},
{p:'Tres tareas esperan 4 segundos cada una, solapadas. Al empezar, una de ellas hace antes un cálculo de 2 segundos sin ceder el turno, y las otras dos aún no han comenzado su espera. ¿Cuántos segundos tarda todo?',r:6,u:'s',pista:'Durante el cálculo nadie más puede iniciar su espera.',sol:'El cálculo ocupa de 0 a 2. Después las tres esperan a la vez hasta el segundo 6. Dos segundos de bloqueo retrasan a todas.',py:'print(2+4)'}],
reto:{t:'Descargas con un límite',p:['Escribe `tiempo_total(duraciones, k)`. Las descargas se inician en orden y puede haber como máximo k a la vez. En cuanto acaba una, empieza la siguiente. Devuelve en qué segundo termina la última.'],
plantilla:String.raw`import heapq

def tiempo_total(duraciones, k):
    # Guarda en un montículo cuándo queda libre cada puesto
    return sum(duraciones)`,
solucion:String.raw`import heapq

def tiempo_total(duraciones, k):
    libres = [0] * k
    fin = 0
    for d in duraciones:
        inicio = heapq.heappop(libres)
        termina = inicio + d
        fin = max(fin, termina)
        heapq.heappush(libres, termina)
    return fin`,
casos:[['tiempo_total([3, 5, 2], 3)','5'],['tiempo_total([3, 5, 2], 1)','10'],['tiempo_total([3, 5, 2], 2)','5'],['tiempo_total([4, 4, 4, 4, 4], 2)','12'],['tiempo_total([], 3)','0']],
comentario:'Cada puesto se libera en un momento y la siguiente descarga toma el primero que quede libre. En `asyncio`, el límite se pone con un semáforo.'},
practica:['Las páginas web usan asincronía constantemente. El navegador tiene un hilo principal, y si tu código lo ocupa, la página se congela.','Pon siempre un tiempo máximo a cada espera de red. Una petición que nunca responde puede dejar una tarea esperando para siempre.','Al descargar muchas páginas, limita cuántas pides a la vez y respeta las condiciones del sitio. Mil peticiones simultáneas pueden parecer un ataque.'],
errores:[
['Escribir await uno detrás de otro sin necesidad','`await a()` y después `await b()` se ejecutan seguidas. Para solaparlas hay que iniciarlas juntas, con `gather` o con tareas.'],
['Olvidar el await','La corrutina no llega a ejecutarse. Python muestra un aviso y el resultado es un objeto extraño.'],
['Usar esperas que bloquean','`time.sleep` detiene todo el bucle. En su lugar va `await asyncio.sleep`.'],
['Esperar más velocidad en cálculos','La asincronía solo aprovecha las esperas. Un cálculo de 10 segundos sigue costando 10.']],
test:[
['En el modelo ideal, ¿cuánto tardan solapadas esperas independientes de 3 y 5 segundos?',['5 segundos','8 segundos','15 segundos'],0,'Empiezan a la vez y termina el conjunto cuando acaba la más larga.'],
['¿Qué ocurre en un `await` que tiene que esperar?',['El programa entero se detiene a esperar','La tarea cede el turno y puede avanzar otra','Se crea un hilo nuevo que espera'],1,'El bucle de eventos la retomará cuando llegue el resultado.'],
['¿Qué pasa si una corrutina hace un cálculo largo sin ningún await?',['Se reparte entre los núcleos','Se cancela','Las demás tareas quedan paradas'],2,'Hay un solo hilo y nadie lo cede.'],
['Un programa comprime vídeo sin parar. ¿Qué conviene para usar varios núcleos?',['Varias corrutinas','Varios procesos','Más `await` en el bucle'],1,'Es trabajo de cálculo, no de espera.'],
['¿Qué devuelve llamar a una función definida con `async def` sin esperar?',['Un objeto corrutina que aún no se ha ejecutado','El resultado de la función, como cualquier otra','Siempre None, hasta que termine'],0,'Hay que usar await o entregarla al bucle de eventos.']],
fuentes:[['Corrutinas y tareas · Python','https://docs.python.org/es/3/library/asyncio-task.html'],['Ejecución concurrente · Python','https://docs.python.org/es/3/library/concurrency.html']]
})
