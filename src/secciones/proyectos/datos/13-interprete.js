dato('interprete',{
  titulo:'Intérprete de un lenguaje propio',
  ruta:null,
  horas:9,
  archivo:'mini.py',
  resumen:'Un lenguaje pequeño con variables, condiciones, bucles y funciones que recuerdan dónde nacieron. Escribes las tres piezas que hay dentro de cualquier intérprete.',
  requiere:['09.08','14.02','14.03','14.04','14.07'],
  encargo:[
    'Una academia quiere que sus alumnos programen sin instalar nada y con mensajes de error en español. Python les parece demasiado grande para la primera semana. Te piden un lenguaje mínimo, «Mini», con las palabras justas.',
    {codigo:'fun factorial(n) {\n  si n < 2 { devuelve 1 }\n  devuelve n * factorial(n - 1)\n}\nmuestra factorial(5);'},
    'El texto pasa por tres transformaciones: de letras a piezas, de piezas a un árbol y del árbol al resultado. Así funcionan también los lenguajes grandes, que añaden muchas mejoras a cada etapa.',
    {tabla:{cab:['Etapa','Entrada','Salida'],filas:[['Análisis léxico','`a+2`','`a`, `+`, `2`'],['Análisis sintáctico','las piezas','`(\'+\', (\'var\', \'a\'), (\'num\', 2))`'],['Interpretación','el árbol','un valor']]}}
  ],
  decision:{
    p:['Un alumno escribe `total` donde quería escribir `totla`, o al revés. ¿Qué hace Mini al leer una variable que no existe: devuelve 0 o se detiene? ¿Y al asignar a un nombre nuevo: lo crea o exige haberlo declarado?'],
    respuesta:['Leer algo que no existe es un error, siempre. Devolver 0 esconde la errata y el alumno verá un resultado extraño muy lejos de donde se equivocó.','Asignar es más discutible. Python crea la variable y no detecta la errata. Mini usa dos formas: `sea x = 1;` la crea y `x = 2;` exige que exista. Cuesta escribir una palabra más, y a cambio cada errata se señala donde se comete. También aclara en qué ámbito vive cada nombre.']
  },
  pasos:[
    {t:'De letras a piezas',fichas:['14.02','13.04'],
      p:['Escribe `piezas(texto)`. Devuelve una lista de tuplas `(tipo, valor, línea)`:',
        {lista:['`("num", 3.5, 1)` para los números, con decimales opcionales. Los enteros se guardan como `int`.','`("nombre", "total", 1)` para letras, cifras y guion bajo, sin empezar por cifra.','`("sea", "sea", 1)`: las palabras reservadas de `RESERVADAS` usan la propia palabra como tipo.','`("<=", "<=", 1)` para los símbolos. Los de dos caracteres tienen prioridad sobre los de uno.']},
        'Los espacios se saltan y `#` ignora hasta el final de la línea. Termina siempre con `("fin", "", línea)`. Un carácter desconocido lanza `ErrorMini` con el texto `línea N: no entiendo '.replace('`línea N: no entiendo ','`línea N: no entiendo «@»`.')],
      plantilla:String.raw`RESERVADAS = {"sea", "si", "sino", "mientras", "fun", "devuelve", "muestra", "y", "o", "no"}
SIMBOLOS = ["<=", ">=", "==", "!=", "+", "-", "*", "/", "%", "<", ">", "=", "(", ")", "{", "}", ",", ";"]
LETRAS = "abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ_áéíóúü"


class ErrorMini(Exception):
    pass


def piezas(texto):
    lista, i, linea = [], 0, 1
    return lista


def fallo(funcion, *datos):
    """Devuelve el mensaje si la función lanza ErrorMini."""
    try:
        funcion(*datos)
    except ErrorMini as error:
        return str(error)
    return None
`,
      solucion:String.raw`RESERVADAS = {"sea", "si", "sino", "mientras", "fun", "devuelve", "muestra", "y", "o", "no"}
SIMBOLOS = ["<=", ">=", "==", "!=", "+", "-", "*", "/", "%", "<", ">", "=", "(", ")", "{", "}", ",", ";"]
LETRAS = "abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ_áéíóúü"


class ErrorMini(Exception):
    pass


def piezas(texto):
    lista, i, linea = [], 0, 1
    while i < len(texto):
        c = texto[i]
        if c == "\n":
            linea += 1
            i += 1
        elif c in " \t\r":
            i += 1
        elif c == "#":
            while i < len(texto) and texto[i] != "\n":
                i += 1
        elif c in "0123456789":
            j = i
            while j < len(texto) and texto[j] in "0123456789":
                j += 1
            entero = True
            if texto[j:j + 1] == "." and j + 1 < len(texto) and texto[j + 1] in "0123456789":
                entero = False
                j += 1
                while j < len(texto) and texto[j] in "0123456789":
                    j += 1
            lista.append(("num", int(texto[i:j]) if entero else float(texto[i:j]), linea))
            i = j
        elif c in LETRAS:
            j = i
            while j < len(texto) and (texto[j] in LETRAS or texto[j] in "0123456789"):
                j += 1
            palabra = texto[i:j]
            lista.append((palabra if palabra in RESERVADAS else "nombre", palabra, linea))
            i = j
        else:
            for s in SIMBOLOS:
                if texto[i:i + len(s)] == s:
                    lista.append((s, s, linea))
                    i += len(s)
                    break
            else:
                raise ErrorMini("línea " + str(linea) + ": no entiendo «" + c + "»")
    lista.append(("fin", "", linea))
    return lista


def fallo(funcion, *datos):
    """Devuelve el mensaje si la función lanza ErrorMini."""
    try:
        funcion(*datos)
    except ErrorMini as error:
        return str(error)
    return None
`,
      casos:[
        ['piezas("")','[("fin", "", 1)]'],['piezas("a<=10")','[("nombre", "a", 1), ("<=", "<=", 1), ("num", 10, 1), ("fin", "", 1)]'],['[p[0] for p in piezas("sea x = 2.5; # nota")]','["sea", "nombre", "=", "num", ";", "fin"]'],
        ['[p[1] for p in piezas("año2 siempre")]','["año2", "siempre", ""]'],['[p[2] for p in piezas("a\\n\\nb")]','[1, 3, 3]'],['fallo(piezas, "a\\n@")','"línea 2: no entiendo «@»"'],['[p[0] for p in piezas("a==b=c")]','["nombre", "==", "nombre", "=", "nombre", "fin"]']],
      pista:'Lee la palabra entera antes de mirar si es reservada. Si comparas el principio, `siempre` se partiría en `si` y `empre`.',
      comentario:'La línea viaja con cada pieza hasta el final. Es la diferencia entre «error» y «línea 12: falta un paréntesis», y añadirla después obliga a tocar todo el programa.'},
    {t:'De piezas a un árbol: expresiones',fichas:['14.03','14.04'],
      p:['`2 + 3 * 4` tiene que dar 14, así que la multiplicación queda más abajo en el árbol. La clase `Lector` ya sabe avanzar. Completa `expresion(nivel)` con este método, llamado escalada de precedencia:',
        {pasos:[['Lee un operando','Con `self.unario()`, que ya está hecho.'],['Mira el operador siguiente','Si no está en `FUERZA` o es más débil que `nivel`, termina.'],['Lee la derecha con más exigencia','Llama a `expresion(fuerza + 1)` y combina en `(operador, izquierda, derecha)`. Vuelve al segundo paso.']]},
        'Ese `+ 1` hace que `8 - 3 - 2` se agrupe por la izquierda.'],
      plantilla:String.raw`FUERZA = {"o": 1, "y": 2, "==": 3, "!=": 3, "<": 4, ">": 4, "<=": 4, ">=": 4,
          "+": 5, "-": 5, "*": 6, "/": 6, "%": 6}


class Lector:
    def __init__(self, texto):
        self.lista, self.i = piezas(texto), 0

    def ver(self):
        return self.lista[self.i][0]

    def tomar(self, tipo):
        """Consume una pieza del tipo pedido y devuelve su valor."""
        hay, valor, linea = self.lista[self.i]
        if hay != tipo:
            raise ErrorMini("línea " + str(linea) + ": esperaba «" + tipo + "» y hay «" + str(valor or "el final") + "»")
        self.i += 1
        return valor

    def expresion(self, nivel=1):
        return self.unario()

    def unario(self):
        if self.ver() in ("-", "no"):
            return (self.tomar(self.ver()) + "1", self.unario())
        if self.ver() == "num":
            return ("num", self.tomar("num"))
        if self.ver() == "(":
            self.tomar("(")
            dentro = self.expresion()
            self.tomar(")")
            return dentro
        nombre = self.tomar("nombre")
        if self.ver() != "(":
            return ("var", nombre)
        self.tomar("(")
        datos = []
        while self.ver() != ")":
            datos.append(self.expresion())
            if self.ver() != ")":
                self.tomar(",")
        self.tomar(")")
        return ("llama", nombre, datos)


def arbol(texto):
    lector = Lector(texto)
    e = lector.expresion()
    lector.tomar("fin")
    return e


def forma(e):
    """Escribe el árbol con todos los paréntesis."""
    if e[0] in ("num", "var"):
        return str(e[1])
    if e[0] == "llama":
        return e[1] + "(" + ", ".join([forma(d) for d in e[2]]) + ")"
    if len(e) == 2:
        return "(" + e[0][:-1] + " " + forma(e[1]) + ")"
    return "(" + forma(e[1]) + " " + e[0] + " " + forma(e[2]) + ")"
`,
      solucion:String.raw`FUERZA = {"o": 1, "y": 2, "==": 3, "!=": 3, "<": 4, ">": 4, "<=": 4, ">=": 4,
          "+": 5, "-": 5, "*": 6, "/": 6, "%": 6}


class Lector:
    def __init__(self, texto):
        self.lista, self.i = piezas(texto), 0

    def ver(self):
        return self.lista[self.i][0]

    def tomar(self, tipo):
        """Consume una pieza del tipo pedido y devuelve su valor."""
        hay, valor, linea = self.lista[self.i]
        if hay != tipo:
            raise ErrorMini("línea " + str(linea) + ": esperaba «" + tipo + "» y hay «" + str(valor or "el final") + "»")
        self.i += 1
        return valor

    def expresion(self, nivel=1):
        izquierda = self.unario()
        while self.ver() in FUERZA and FUERZA[self.ver()] >= nivel:
            operador = self.tomar(self.ver())
            izquierda = (operador, izquierda, self.expresion(FUERZA[operador] + 1))
        return izquierda

    def unario(self):
        if self.ver() in ("-", "no"):
            return (self.tomar(self.ver()) + "1", self.unario())
        if self.ver() == "num":
            return ("num", self.tomar("num"))
        if self.ver() == "(":
            self.tomar("(")
            dentro = self.expresion()
            self.tomar(")")
            return dentro
        nombre = self.tomar("nombre")
        if self.ver() != "(":
            return ("var", nombre)
        self.tomar("(")
        datos = []
        while self.ver() != ")":
            datos.append(self.expresion())
            if self.ver() != ")":
                self.tomar(",")
        self.tomar(")")
        return ("llama", nombre, datos)


def arbol(texto):
    lector = Lector(texto)
    e = lector.expresion()
    lector.tomar("fin")
    return e


def forma(e):
    """Escribe el árbol con todos los paréntesis."""
    if e[0] in ("num", "var"):
        return str(e[1])
    if e[0] == "llama":
        return e[1] + "(" + ", ".join([forma(d) for d in e[2]]) + ")"
    if len(e) == 2:
        return "(" + e[0][:-1] + " " + forma(e[1]) + ")"
    return "(" + forma(e[1]) + " " + e[0] + " " + forma(e[2]) + ")"
`,
      casos:[
        ['forma(arbol("2 + 3 * 4"))','"(2 + (3 * 4))"'],['forma(arbol("8 - 3 - 2"))','"((8 - 3) - 2)"'],['forma(arbol("(8 - 3) * -2"))','"((8 - 3) * (- 2))"'],['forma(arbol("a < 3 y b == 2 o c"))','"(((a < 3) y (b == 2)) o c)"'],
        ['forma(arbol("f(1, g(2)) + 1"))','"(f(1, g(2)) + 1)"'],['fallo(arbol, "2 +")','"línea 1: esperaba «nombre» y hay «el final»"'],['fallo(arbol, "(1")','"línea 1: esperaba «)» y hay «el final»"'],['fallo(arbol, "1 2")','"línea 1: esperaba «fin» y hay «2»"']],
      pista:'Es un `while`. Mientras el operador siguiente sea bastante fuerte, consúmelo, lee la parte derecha y envuelve lo que llevas.',
      comentario:'Cambia `FUERZA` y cambias el lenguaje sin tocar el código. Con `expresion(fuerza)` en lugar de `fuerza + 1`, los operadores se agruparían por la derecha, que es lo que necesita la potencia.'},
    {t:'Calcular con variables',fichas:['14.05','14.07'],
      p:['La clase `Ambito` guarda nombres y conoce a su `padre`. Una función tendrá su propio ámbito y podrá ver los de fuera. Completa:',
        {lista:['`crear(nombre, valor)`: lo guarda aquí. Si ya existe en este mismo ámbito, `ErrorMini`.','`leer(nombre)` y `cambiar(nombre, valor)`: buscan aquí y después en el padre. Si no aparece, `ErrorMini` con el texto `no existe «x»`.']},
        'Escribe también `calcular(e, a)` para los números, las variables y los operadores. `y` y `o` devuelven verdadero o falso y no calculan la derecha si no hace falta. Dividir entre 0 es un `ErrorMini` con el texto `división entre cero`. Las llamadas llegan en el paso 5.'],
      plantilla:String.raw`class Ambito:
    def __init__(self, padre=None):
        self.nombres, self.padre = {}, padre

    def crear(self, nombre, valor):
        self.nombres[nombre] = valor

    def leer(self, nombre):
        return None

    def cambiar(self, nombre, valor):
        pass


def llamar(e, a):
    raise ErrorMini("todavía no hay funciones")


def calcular(e, a):
    return None


def valor(texto, **nombres):
    a = Ambito()
    for n in nombres:
        a.crear(n, nombres[n])
    return calcular(arbol(texto), a)
`,
      solucion:String.raw`class Ambito:
    def __init__(self, padre=None):
        self.nombres, self.padre = {}, padre

    def crear(self, nombre, valor):
        if nombre in self.nombres:
            raise ErrorMini("ya existe «" + nombre + "»")
        self.nombres[nombre] = valor

    def donde(self, nombre):
        a = self
        while a is not None:
            if nombre in a.nombres:
                return a
            a = a.padre
        raise ErrorMini("no existe «" + nombre + "»")

    def leer(self, nombre):
        return self.donde(nombre).nombres[nombre]

    def cambiar(self, nombre, valor):
        self.donde(nombre).nombres[nombre] = valor


def llamar(e, a):
    raise ErrorMini("todavía no hay funciones")


def calcular(e, a):
    tipo = e[0]
    if tipo == "num":
        return e[1]
    if tipo == "var":
        return a.leer(e[1])
    if tipo == "llama":
        return llamar(e, a)
    if tipo == "-1":
        return -calcular(e[1], a)
    if tipo == "no1":
        return not calcular(e[1], a)
    if tipo == "y":
        return bool(calcular(e[1], a)) and bool(calcular(e[2], a))
    if tipo == "o":
        return bool(calcular(e[1], a)) or bool(calcular(e[2], a))
    x, y = calcular(e[1], a), calcular(e[2], a)
    if tipo in ("/", "%") and y == 0:
        raise ErrorMini("división entre cero")
    if tipo == "+":
        return x + y
    if tipo == "-":
        return x - y
    if tipo == "*":
        return x * y
    if tipo == "/":
        return x / y
    if tipo == "%":
        return x % y
    if tipo == "==":
        return x == y
    if tipo == "!=":
        return x != y
    if tipo == "<":
        return x < y
    if tipo == ">":
        return x > y
    if tipo == "<=":
        return x <= y
    return x >= y


def valor(texto, **nombres):
    a = Ambito()
    for n in nombres:
        a.crear(n, nombres[n])
    return calcular(arbol(texto), a)
`,
      casos:[
        ['valor("2 + 3 * 4")','14'],['valor("8 - 3 - 2")','3'],['valor("-(a + 1) % 4", a=2)','1'],['valor("7 / 2")','3.5'],['valor("a > 1 y no (a == 3)", a=2)','True'],['valor("a == 0 o 1 / a > 0", a=0)','True'],
        ['fallo(valor, "1 / 0")','"división entre cero"'],['fallo(valor, "x + 1")','"no existe «x»"'],['(lambda f: [f.crear("a", 1), Ambito(f).cambiar("a", 5), f.leer("a")][2])(Ambito())','5'],['(lambda f: [f.crear("a", 1), Ambito(f).crear("a", 5), f.leer("a")][2])(Ambito())','1']],
      pista:'Cada caso de `calcular` llama a `calcular` con las ramas del árbol. En `y` y `o`, mira la izquierda antes de tocar la derecha.',
      comentario:'El sexto caso solo funciona si `o` se detiene a tiempo: con `a = 0`, la derecha dividiría entre cero. Los dos últimos muestran la diferencia entre cambiar una variable de fuera y crear otra con el mismo nombre.'},
    {t:'Instrucciones y bucles',fichas:['13.05','14.07'],
      p:['`programa(texto)` ya convierte el código en una lista de instrucciones en forma de tuplas. Escribe `ejecutar(instrucciones, a, salida)`, que las recorre en orden:',
        {tabla:{cab:['Instrucción','Qué hace'],filas:[['`("sea", nombre, e)`','Crea la variable en `a`'],['`("cambia", nombre, e)`','Cambia una que existe'],['`("muestra", e)`','Añade el valor a la lista `salida`'],['`("si", e, bloque, otro)`','Ejecuta uno de los dos bloques'],['`("mientras", e, bloque)`','Repite el bloque'],['`("suelta", e)`','Calcula y descarta el resultado']]}},
        'Cada bloque se ejecuta en un ámbito nuevo, hijo de `a`. En los bucles, uno por vuelta. Si un bucle pasa de 10.000 vueltas, `ErrorMini` con el texto `el bucle no termina`.'],
      plantilla:String.raw`def bloque(l):
    l.tomar("{")
    lista = []
    while l.ver() != "}":
        lista.append(instruccion(l))
    l.tomar("}")
    return lista


def instruccion(l):
    tipo = l.ver()
    if tipo == "si":
        l.tomar("si")
        condicion, cuerpo, otro = l.expresion(), bloque(l), []
        if l.ver() == "sino":
            l.tomar("sino")
            otro = [instruccion(l)] if l.ver() == "si" else bloque(l)
        return ("si", condicion, cuerpo, otro)
    if tipo == "mientras":
        l.tomar("mientras")
        condicion = l.expresion()
        return ("mientras", condicion, bloque(l))
    if tipo == "fun":
        l.tomar("fun")
        nombre, datos = l.tomar("nombre"), []
        l.tomar("(")
        while l.ver() != ")":
            datos.append(l.tomar("nombre"))
            if l.ver() != ")":
                l.tomar(",")
        l.tomar(")")
        return ("fun", nombre, datos, bloque(l))
    if tipo == "sea":
        l.tomar("sea")
        nombre = l.tomar("nombre")
        l.tomar("=")
        nodo = ("sea", nombre, l.expresion())
    elif tipo in ("muestra", "devuelve"):
        l.tomar(tipo)
        nodo = (tipo, l.expresion())
    else:
        e = l.expresion()
        if e[0] == "var" and l.ver() == "=":
            l.tomar("=")
            nodo = ("cambia", e[1], l.expresion())
        else:
            nodo = ("suelta", e)
    if l.ver() != "}":  # el último punto y coma de un bloque es opcional
        l.tomar(";")
    return nodo


def programa(texto):
    l, lista = Lector(texto), []
    while l.ver() != "fin":
        lista.append(instruccion(l))
    return lista


# Hasta aquí está hecho. Completa ejecutar.
def ejecutar(instrucciones, a, salida):
    pass


def probar(texto):
    salida = []
    ejecutar(programa(texto), Ambito(), salida)
    return salida
`,
      solucion:String.raw`def bloque(l):
    l.tomar("{")
    lista = []
    while l.ver() != "}":
        lista.append(instruccion(l))
    l.tomar("}")
    return lista


def instruccion(l):
    tipo = l.ver()
    if tipo == "si":
        l.tomar("si")
        condicion, cuerpo, otro = l.expresion(), bloque(l), []
        if l.ver() == "sino":
            l.tomar("sino")
            otro = [instruccion(l)] if l.ver() == "si" else bloque(l)
        return ("si", condicion, cuerpo, otro)
    if tipo == "mientras":
        l.tomar("mientras")
        condicion = l.expresion()
        return ("mientras", condicion, bloque(l))
    if tipo == "fun":
        l.tomar("fun")
        nombre, datos = l.tomar("nombre"), []
        l.tomar("(")
        while l.ver() != ")":
            datos.append(l.tomar("nombre"))
            if l.ver() != ")":
                l.tomar(",")
        l.tomar(")")
        return ("fun", nombre, datos, bloque(l))
    if tipo == "sea":
        l.tomar("sea")
        nombre = l.tomar("nombre")
        l.tomar("=")
        nodo = ("sea", nombre, l.expresion())
    elif tipo in ("muestra", "devuelve"):
        l.tomar(tipo)
        nodo = (tipo, l.expresion())
    else:
        e = l.expresion()
        if e[0] == "var" and l.ver() == "=":
            l.tomar("=")
            nodo = ("cambia", e[1], l.expresion())
        else:
            nodo = ("suelta", e)
    if l.ver() != "}":  # el último punto y coma de un bloque es opcional
        l.tomar(";")
    return nodo


def programa(texto):
    l, lista = Lector(texto), []
    while l.ver() != "fin":
        lista.append(instruccion(l))
    return lista


VUELTAS = 10000


def ejecutar(instrucciones, a, salida):
    for n in instrucciones:
        tipo = n[0]
        if tipo == "sea":
            a.crear(n[1], calcular(n[2], a))
        elif tipo == "cambia":
            a.cambiar(n[1], calcular(n[2], a))
        elif tipo == "muestra":
            salida.append(calcular(n[1], a))
        elif tipo == "si":
            ejecutar(n[2] if calcular(n[1], a) else n[3], Ambito(a), salida)
        elif tipo == "mientras":
            vueltas = 0
            while calcular(n[1], a):
                vueltas += 1
                if vueltas > VUELTAS:
                    raise ErrorMini("el bucle no termina")
                ejecutar(n[2], Ambito(a), salida)
        else:
            calcular(n[1], a)


def probar(texto):
    salida = []
    ejecutar(programa(texto), Ambito(), salida)
    return salida
`,
      casos:[
        ['probar("sea x = 2; x = x * 5; muestra x;")','[10]'],['probar("sea i = 0; mientras i < 3 { i = i + 1; muestra i }")','[1, 2, 3]'],['probar("sea n = 5; si n % 2 == 0 { muestra 0 } sino si n > 4 { muestra 1 } sino { muestra 2 }")','[1]'],
        ['probar("sea x = 1; si 1 < 2 { sea x = 9; muestra x } muestra x;")','[9, 1]'],['fallo(probar, "x = 1;")','"no existe «x»"'],['fallo(probar, "mientras 1 { 2 }")','"el bucle no termina"'],['fallo(probar, "sea x = 1")','"línea 1: esperaba «;» y hay «el final»"'],
        ['probar("sea i = 0; mientras i < 2 { sea doble = i * 2; muestra doble; i = i + 1 }")','[0, 2]']],
      pista:'Un `si` y un `mientras` llaman a `ejecutar` con su bloque y con `Ambito(a)`.',
      comentario:'La última prueba falla si reutilizas el mismo ámbito en todas las vueltas: en la segunda, `sea doble` encontraría que ya existe. El límite de vueltas es una decisión para una academia. Un lenguaje de uso general no lo tendría.'},
    {t:'Funciones que recuerdan',fichas:['09.06','10.07','14.05'],
      p:['Una función guarda sus parámetros, su bloque y el ámbito donde se creó. Ese último dato la convierte en una clausura: puede usar las variables que la rodeaban, aunque la llamen desde otro sitio.',
        'Escribe la clase `Funcion(datos, cuerpo, ambito)` y la función `llamar(e, a)`, que recibe `("llama", nombre, [expresiones])`:',
        {lista:['Calcula los argumentos en `a`, el ámbito de quien llama.','Crea un ámbito hijo de `ambito`, el de la función, con los parámetros.','Ejecuta el cuerpo y devuelve lo que indique `devuelve`, o 0 si no hay ninguno.','Si no es una función o no coincide el número de argumentos, `ErrorMini`. Si hay más de 60 llamadas anidadas, `ErrorMini` con el texto `demasiadas llamadas`.']},
        '`ejecutar` ya está ampliada: `devuelve` lanza la excepción `Vuelta`, que tienes que capturar en `llamar`.'],
      plantilla:String.raw`class Vuelta(Exception):
    def __init__(self, valor):
        Exception.__init__(self)
        self.valor = valor


class Funcion:
    def __init__(self, datos, cuerpo, ambito):
        self.datos, self.cuerpo, self.ambito = datos, cuerpo, ambito


ejecutar_simple, SALIDA, PROFUNDIDAD = ejecutar, [], [0]


def ejecutar(instrucciones, a, salida):
    for n in instrucciones:
        if n[0] == "fun":
            a.crear(n[1], Funcion(n[2], n[3], a))
        elif n[0] == "devuelve":
            raise Vuelta(calcular(n[1], a))
        else:
            ejecutar_simple([n], a, salida)


def llamar(e, a):
    # Usa ejecutar(funcion.cuerpo, ambito_nuevo, SALIDA) y PROFUNDIDAD[0]
    return None


def probar(texto):
    SALIDA.clear()
    PROFUNDIDAD[0] = 0
    ejecutar(programa(texto), Ambito(), SALIDA)
    return list(SALIDA)
`,
      solucion:String.raw`class Vuelta(Exception):
    def __init__(self, valor):
        Exception.__init__(self)
        self.valor = valor


class Funcion:
    def __init__(self, datos, cuerpo, ambito):
        self.datos, self.cuerpo, self.ambito = datos, cuerpo, ambito


ejecutar_simple, SALIDA, PROFUNDIDAD = ejecutar, [], [0]


def ejecutar(instrucciones, a, salida):
    for n in instrucciones:
        if n[0] == "fun":
            a.crear(n[1], Funcion(n[2], n[3], a))
        elif n[0] == "devuelve":
            raise Vuelta(calcular(n[1], a))
        else:
            ejecutar_simple([n], a, salida)


def llamar(e, a):
    f = a.leer(e[1])
    if not isinstance(f, Funcion):
        raise ErrorMini("«" + e[1] + "» no es una función")
    if len(e[2]) != len(f.datos):
        raise ErrorMini("«" + e[1] + "» espera " + str(len(f.datos)) + " datos y recibe " + str(len(e[2])))
    valores = [calcular(x, a) for x in e[2]]
    dentro = Ambito(f.ambito)
    for nombre, v in zip(f.datos, valores):
        dentro.crear(nombre, v)
    if PROFUNDIDAD[0] >= 60:
        raise ErrorMini("demasiadas llamadas")
    PROFUNDIDAD[0] += 1
    resultado = 0
    try:
        ejecutar(f.cuerpo, dentro, SALIDA)
    except Vuelta as v:
        resultado = v.valor
    finally:
        PROFUNDIDAD[0] -= 1
    return resultado


def probar(texto):
    SALIDA.clear()
    PROFUNDIDAD[0] = 0
    ejecutar(programa(texto), Ambito(), SALIDA)
    return list(SALIDA)
`,
      casos:[
        ['probar("fun f(n) { si n < 2 { devuelve 1 } devuelve n * f(n - 1) } muestra f(5);")','[120]'],['probar("fun suma(a, b) { devuelve a + b } muestra suma(suma(1, 2), 3);")','[6]'],
        ['probar("fun contador() { sea n = 0; fun mas() { n = n + 1; devuelve n } devuelve mas } sea a = contador(); sea b = contador(); a(); muestra a(); muestra b();")','[2, 1]'],
        ['probar("sea x = 1; fun f() { devuelve x } fun g() { sea x = 2; devuelve f() } muestra g();")','[1]'],['probar("fun nada() { } muestra nada();")','[0]'],
        ['fallo(probar, "fun f(a) { } f();")','"«f» espera 1 datos y recibe 0"'],['fallo(probar, "fun f() { devuelve f() } f();")','"demasiadas llamadas"'],['probar("fun f() { mientras 1 { si 1 { devuelve 7 } } } muestra f();")','[7]']],
      pista:'Dos ámbitos distintos: los argumentos se calculan en `a` y el ámbito nuevo cuelga de `f.ambito`. Si cuelga de `a`, el cuarto caso da 2.',
      comentario:'Con `contador`, cada llamada crea su propia `n`, que sigue viva porque la función `mas` guarda el ámbito. Usar una excepción para `devuelve` permite salir de golpe de varios bloques anidados. Los intérpretes rápidos compilan antes a instrucciones con saltos, como en [[14.09]].'}
  ],
  demo:{
    p:['Un programa completo en tu lenguaje. Cámbialo, o provoca un error y lee el mensaje como lo leería un alumno.'],
    src:String.raw`PROGRAMA = """
# Números primos hasta 30
fun es_primo(n) {
  sea d = 2;
  mientras d * d <= n {
    si n % d == 0 { devuelve 0 }
    d = d + 1
  }
  devuelve 1
}
sea n = 2;
mientras n <= 30 {
  si es_primo(n) { muestra n }
  n = n + 1
}
"""
print(probar(PROGRAMA))
print(forma(arbol("1 + 2 * 3 < 10 y no x")))
print(fallo(probar, "sea total = 1;\nmuestra totla;"))
`,
    observa:['El mensaje de la variable mal escrita no dice en qué línea está: la línea se pierde al construir el árbol. Guardarla en cada nodo es una buena primera ampliación.']
  },
  ordenador:[
    {t:'Una terminal para Mini',
      p:['Un programa que ejecuta archivos `.mini` y que, sin argumentos, abre una consola donde las variables se conservan entre una línea y la siguiente.'],
      archivo:'ejecuta.py',
      src:String.raw`import sys
from pathlib import Path

import mini


def presentar(valor):
    if isinstance(valor, bool):
        return "verdadero" if valor else "falso"
    if isinstance(valor, mini.Funcion):
        return "función(" + ", ".join(valor.datos) + ")"
    return str(valor)


def correr(texto, ambito):
    """Ejecuta y muestra la salida. Devuelve False si hubo un error."""
    mini.SALIDA.clear()
    mini.PROFUNDIDAD[0] = 0
    error = None
    try:
        mini.ejecutar(mini.programa(texto), ambito, mini.SALIDA)
    except mini.ErrorMini as e:
        error = str(e)
    except mini.Vuelta:
        error = "«devuelve» solo se puede usar dentro de una función"
    except TypeError:
        error = "operación entre valores que no son números"
    for valor in mini.SALIDA:
        print(presentar(valor))
    if error:
        print("Error:", error, file=sys.stderr)
    return error is None


def consola():
    ambito = mini.Ambito()
    print("Mini. Escribe una instrucción o «salir».")
    while True:
        try:
            linea = input("mini> ").strip()
        except EOFError:
            break
        if linea == "salir":
            break
        if linea and linea[-1] not in ";}":
            linea = "muestra " + linea + ";" if not linea.startswith(("sea ", "muestra ")) and "=" not in linea else linea + ";"
        correr(linea, ambito)


if len(sys.argv) > 1:
    sys.exit(0 if correr(Path(sys.argv[1]).read_text(encoding="utf-8"), mini.Ambito()) else 1)
consola()
`,
      orden:'python3 ejecuta.py primos.mini\npython3 ejecuta.py',
      comprueba:['Escribe tres programas de prueba con su resultado esperado. Después suma una función a un número y comprueba que sale un mensaje de Mini y no una traza de Python.'],
      prueba:()=>`printf 'fun f(n) { devuelve n * 2 }\\nmuestra f(21); muestra 1 < 2;' > a.mini; test "$(python3 ejecuta.py a.mini)" = "42
verdadero"
printf 'sea x = 4\\nx * 2\\nfun g() { devuelve 1 }\\ng + 1\\nsalir\\n' | python3 ejecuta.py > s 2> e; grep -q 8 s; grep -q 'no son números' e
if printf 'muestra y;' > b.mini && python3 ejecuta.py b.mini 2> e; then exit 1; fi; grep -q 'esperaba' e`}
  ],
  memoria:['Escribe el manual de Mini en dos páginas para alguien que nunca ha programado: un ejemplo por cada instrucción y una tabla con los cinco errores más probables y cómo arreglarlos. Al final, para quien lo mantenga, explica qué archivo y qué función tocarías para añadir la instrucción `repite 5 { … }`.'.replace('`repite 5 { … }`','`repite 5 { muestra 1 }`')],
  rubrica:[['Los cinco pasos pasan todas las pruebas con mi código',3],['La terminal ejecuta un archivo mío de más de veinte líneas',2],['He añadido una instrucción nueva con sus pruebas',3],['El manual lo ha entendido alguien que no programa',1],['Sé explicar con el ejemplo del contador qué es una clausura',1]],
  seguir:['Guarda la línea en cada nodo del árbol y dala en los errores de ejecución.','Añade textos y listas. Decide qué ocurre al sumar un texto y un número.','Compila el árbol a instrucciones de pila y mide cuánto acelera. Sigue [[14.09]] y [[14.10]].','Comprueba los tipos antes de ejecutar, con las ideas de [[14.06]].']
})
