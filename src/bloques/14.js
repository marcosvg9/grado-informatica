// Bloque 14 · Compiladores e intérpretes
ampliar('14.01',{
minutos:45,
clave:'Diseñar un lenguaje es decidir dos cosas: qué textos son programas válidos y qué hace cada uno. En este bloque construiremos uno pequeño de principio a fin, desde el texto hasta la máquina que lo ejecuta.',
objetivos:['Separar sintaxis y semántica.','Fijar la precedencia y la asociatividad de los operadores.','Describir las etapas de un compilador.','Valorar qué se gana y qué se pierde con cada decisión.'],
requiere:['13.05','10.08'],
abre:['14.02','14.03','14.06'],
desarrollo:[
{t:'Para qué querrías un lenguaje nuevo',p:[
'Escribes `=SUMA(A1:A5)*1,21` en una hoja de cálculo y funciona. Alguien diseñó ese lenguaje. También el de las búsquedas de una tienda, el de las reglas de un filtro de correo o el de los niveles de un videojuego.',
'Son lenguajes **de dominio específico**: hacen una cosa y la hacen con pocas palabras. Los de uso general, como Python, sirven para casi todo. Los dos se construyen con las mismas piezas, y entenderlas te hará leer los errores del compilador con otros ojos.']},
{t:'Sintaxis y semántica',p:[
'La **sintaxis** dice qué textos están bien formados. `2 + * 3` no lo está. La **semántica** dice qué significan los que sí lo están. `1 / 0` está bien escrito, pero al ejecutarlo falla.',
'El mismo texto puede significar cosas distintas en dos lenguajes. `7 / 2` da 3,5 en Python y 3 en C. `"3" + 4` da un error en Python y `"34"` en JavaScript. Por eso no basta con una gramática. Hay que escribir también qué hace cada construcción.']},
{t:'Precedencia y asociatividad',p:[
'La **precedencia** dice qué operador agrupa antes. En `2 + 3 * 4` el producto agrupa más fuerte y sale 14.',
'La **asociatividad** decide entre operadores de la misma precedencia. La resta asocia por la izquierda: `20 - 8 - 3` es `(20 - 8) - 3`, que da 9. Por la derecha daría 15. La potencia suele asociar por la derecha: en Python, `2 ** 3 ** 2` es 2 elevado a 9.',
'Son decisiones de quien diseña. Conviene respetar las costumbres. Un lenguaje en el que la suma fuese antes que el producto sería legal y una fuente constante de fallos.']},
{t:'Del texto a la ejecución',p:[
{pasos:[['Análisis léxico','Corta el texto en piezas: números, nombres, operadores. Ficha [[14.02]].'],['Análisis sintáctico','Comprueba que las piezas encajan y construye un árbol. Fichas [[14.03]] y [[14.04]].'],['Análisis semántico','Revisa nombres y tipos. Fichas [[14.05]] y [[14.06]].'],['Ejecución o traducción','Un **intérprete** recorre el árbol y calcula. Un **compilador** lo traduce a otro lenguaje. Fichas [[14.07]], [[14.08]] y [[14.09]].'],['La máquina','Real o virtual, ejecuta las instrucciones. Ficha [[14.10]].']]},
'Separar etapas permite combinar. Con un solo lenguaje intermedio, tres lenguajes de entrada y cuatro procesadores necesitan 3 + 4 piezas en vez de 3 × 4.']},
{t:'Decisiones que se pagan',p:[
{tabla:{cab:['Decisión','Se gana','Se pierde'],filas:[['Declarar tipos','Errores antes de ejecutar','Más texto que escribir'],['Gestionar la memoria sola','Menos fallos','Control y algo de velocidad'],['Muchas formas de decir lo mismo','Comodidad al escribir','Claridad al leer'],['Errores estrictos','Los fallos se ven pronto','Permisividad con entradas dudosas']]}},
'No hay un lenguaje mejor en todo. Hay lenguajes adecuados a un uso.']}
],
formal:[
{n:'Lenguaje de programación',f:'(gramática, función de significado)',d:'La gramática define el conjunto de textos válidos. La función asigna a cada uno su comportamiento.'},
{n:'Significado composicional',f:'⟦a + b⟧ = ⟦a⟧ + ⟦b⟧',d:'El significado de un todo se obtiene del de sus partes. ⟦x⟧ se lee «lo que significa x».'},
{n:'Asociatividad por la izquierda',f:'a ∘ b ∘ c = (a ∘ b) ∘ c',d:'Por la derecha sería a ∘ (b ∘ c).'},
{n:'Corrección de un compilador',f:'ejecutar(compilar(p), x) = interpretar(p, x)',d:'Para todo programa p y entrada x, el programa traducido hace lo mismo que el original.'}],
ejemplo:{t:'El mismo texto con cuatro reglas distintas',p:['`2 + 3 * 4 - 1` según lo que decida quien diseña el lenguaje.'],
traza:{cab:['Regla elegida','Cómo se agrupa','Resultado'],filas:[['Producto antes; + y − por la izquierda (la habitual)','((2 + (3 * 4)) − 1)','13'],['Todos iguales, por la izquierda','(((2 + 3) * 4) − 1)','19'],['Todos iguales, por la derecha','(2 + (3 * (4 − 1)))','11'],['Sumas y restas antes que productos','((2 + 3) * (4 − 1))','15']]},
fin:['Cuatro lenguajes correctos y cuatro respuestas. El texto no lleva dentro su significado: se lo dan las reglas. Los paréntesis sirven para no depender de ellas.','La segunda regla no es inventada. Algunas calculadoras de bolsillo y lenguajes antiguos trabajan así.']},
codigo:[{t:'Un lenguaje de rutas en veinte líneas',p:['Cada línea es una orden. Fíjate en las tres clases de fallo: no se entiende, no tiene sentido y no se puede hacer.'],
src:String.raw`def ejecutar(programa):
    x, y, recorrido = 0, 0, 0
    MOVER = {"norte": (0, 1), "sur": (0, -1), "este": (1, 0), "oeste": (-1, 0)}
    for n, linea in enumerate(programa.strip().split("\n"), 1):
        partes = linea.split("#")[0].split()
        if not partes:
            continue
        if partes[0] in MOVER and len(partes) == 2 and partes[1].isdigit():
            d = int(partes[1])
            x, y = x + MOVER[partes[0]][0] * d, y + MOVER[partes[0]][1] * d
            recorrido += d
        elif partes == ["volver"]:
            recorrido += abs(x) + abs(y)
            x = y = 0
        else:
            return f"línea {n}: no entiendo '{linea.strip()}'"
    return f"posición ({x}, {y}), recorrido {recorrido}"

print(ejecutar("""
norte 5
este 3      # hasta el puente
sur 2
"""))
print(ejecutar("norte 5\neste 3\nvolver"))
print(ejecutar("norte 5\nsaltar 3"))

# La asociatividad cambia el resultado
print((20 - 8) - 3, 20 - (8 - 3), 20 - 8 - 3)
print(2 ** 3 ** 2, (2 ** 3) ** 2)`,
observa:['Añade la orden `repetir 3 norte 2`. Descubrirás pronto que partir por espacios se queda corto. Para eso están las fichas siguientes.','El mensaje de error dice la línea y el texto. Es parte del diseño del lenguaje.']}],
ejercicios:[
{p:'En un lenguaje donde todos los operadores tienen la misma precedencia y asocian por la izquierda, ¿cuánto vale `10 - 2 * 3 + 1`?',r:25,pista:'Opera siempre de izquierda a derecha.',sol:'(10 − 2) = 8, 8 × 3 = 24, 24 + 1 = 25. Con las reglas habituales sería 5.',py:'print((10-2)*3+1)'},
{p:'Un equipo quiere compilar 6 lenguajes para 5 procesadores. ¿Cuántas piezas se ahorra usando un lenguaje intermedio común en vez de un compilador por pareja?',r:19,u:'piezas',pista:'6 × 5 frente a 6 + 5.',sol:'30 − 11 = 19. Es la razón de ser de proyectos como LLVM.',py:'print(6*5-(6+5))'},
{p:'En un lenguaje en el que la potencia asociara por la izquierda, ¿cuánto valdría 2 ^ 3 ^ 2?',r:64,pista:'(2 ^ 3) ^ 2',sol:'8² = 64. En Python, `2 ** 3 ** 2` es 2⁹ = 512.',py:'print((2**3)**2)'}],
reto:{t:'Tu primera orden con variables',p:['Escribe `ejecutar(programa)` para un lenguaje con dos órdenes, una por línea: `pon x 5` da un valor a una variable y `suma x 3` le añade una cantidad. El segundo argumento puede ser un entero o el nombre de otra variable ya definida. Devuelve el diccionario de variables. Ignora las líneas vacías.','Si se usa una variable sin definir o una orden desconocida, devuelve `"error en la línea N"`, contando desde 1.'],
plantilla:String.raw`def ejecutar(programa):
    variables = {}
    for n, linea in enumerate(programa.split("\n"), 1):
        partes = linea.split()
        if not partes:
            continue
        orden, nombre, valor = partes
        if orden == "pon":
            variables[nombre] = int(valor)
    return variables`,
solucion:String.raw`def ejecutar(programa):
    variables = {}
    for n, linea in enumerate(programa.split("\n"), 1):
        partes = linea.split()
        if not partes:
            continue
        error = f"error en la línea {n}"
        if len(partes) != 3:
            return error
        orden, nombre, valor = partes
        if valor.isdigit():
            v = int(valor)
        elif valor in variables:
            v = variables[valor]
        else:
            return error
        if orden == "pon":
            variables[nombre] = v
        elif orden == "suma" and nombre in variables:
            variables[nombre] += v
        else:
            return error
    return variables`,
casos:[['ejecutar("pon x 5\\nsuma x 3")','{"x": 8}'],['ejecutar("pon a 2\\npon b a\\nsuma b a")','{"a": 2, "b": 4}'],['ejecutar("pon x 1\\nsuma y 2")','"error en la línea 2"'],['ejecutar("\\npon x z")','"error en la línea 2"'],['ejecutar("")','{}']],
comentario:'Has tomado decisiones de diseño: sumar sobre una variable inexistente es un error y no un cero. Otro lenguaje podría elegir lo contrario.'},
practica:['Antes de inventar un lenguaje, comprueba si basta con un formato conocido como JSON o con una biblioteca del que ya usas. Un lenguaje propio necesita documentación, mensajes de error y soporte del editor.','Si lo haces, escribe primero diez programas de ejemplo. Son la mejor prueba de que se lee bien.','Muchos lenguajes empezaron como un proyecto de vacaciones, Python incluido.'],
errores:[
['Definir solo la gramática','Queda sin decir qué pasa al dividir entre cero o al desbordar. Cada cual lo hará a su manera.'],
['Confundir error de sintaxis con error de ejecución','El primero se detecta sin ejecutar nada. El segundo depende de los datos.'],
['Cambiar precedencias conocidas','Quien use tu lenguaje se equivocará una y otra vez.'],
['Decir que un lenguaje «es interpretado»','Eso lo decide la herramienta. Hay intérpretes de C y compiladores de Python.']],
test:[
['¿Qué regla hace que 2 + 3 * 4 sea 14?',['La lectura de izquierda a derecha','La mayor precedencia del producto','La asociatividad de la suma'],1,'El producto agrupa antes que la suma.'],
['`1 / 0` en Python es…',['un error de sintaxis','un programa sin significado posible','un texto bien escrito que falla al ejecutarse'],2,'La gramática lo permite. El problema está en los valores.'],
['¿Cuánto vale 20 - 8 - 3 si la resta asocia por la izquierda?',['9','15','31'],0,'(20 − 8) − 3.'],
['¿Qué hace un compilador?',['Ejecuta el programa línea a línea','Traduce el programa a otro lenguaje','Corrige los errores'],1,'El resultado puede ser código máquina u otro lenguaje.'],
['¿Qué ventaja tiene un lenguaje intermedio común?',['Reduce el número de traductores que hay que escribir','Hace que todos compartan la misma gramática','Elimina los errores de sintaxis'],0,'Cada lenguaje se traduce a él, y desde él se genera para cada máquina.']],
fuentes:[['Crafting Interpreters · Robert Nystrom','https://craftinginterpreters.com/contents.html'],['Compilador · Wikipedia','https://es.wikipedia.org/wiki/Compilador']]
})

ampliar('14.02',{
minutos:50,
clave:'El análisis léxico convierte una fila de caracteres en una fila de piezas con nombre: número, operador, palabra clave. Quita lo que no importa, como los espacios, y anota la posición de cada pieza para poder señalar los errores.',
objetivos:['Dividir un texto en tokens a mano y con un programa.','Aplicar la regla de la coincidencia más larga.','Distinguir palabras clave de identificadores.','Informar de un carácter inesperado con su posición.'],
requiere:['14.01','13.02','13.04'],
abre:['14.03','14.05'],
desarrollo:[
{t:'Leer palabras, no letras',p:[
'Al leer «el tren sale a las 10» no piensas en letras sueltas. Ves palabras y un número. El **analizador léxico** hace lo mismo con el código, y entrega a la etapa siguiente un material mucho más cómodo.',
'Cada pieza es un **token**, con una categoría, el texto exacto y la posición. De `km = 12 + 3` salen cinco: nombre `km`, operador `=`, número `12`, operador `+` y número `3`.']},
{t:'Un patrón por categoría',p:[
{tabla:{cab:['Categoría','Patrón','Ejemplos'],filas:[['Número','\\d+(\\.\\d+)?','12, 3.5'],['Nombre','[a-zA-Z_]\\w*','km, total_1'],['Operador','<=|>=|==|[-+*/()=<>]','<=, +, ('],['Espacio','[ \\t]+','se descarta'],['Comentario','#.*','se descarta']]}},
'Son expresiones regulares, y por tanto autómatas finitos. Basta con un recorrido del texto, de izquierda a derecha, en tiempo lineal.']},
{t:'Dos reglas para desempatar',p:[
{lista:['**La coincidencia más larga.** `12` es un número, no dos. `<=` es un operador, no `<` seguido de `=`. Se toma siempre la pieza más larga posible.','**El orden de las categorías.** Si dos patrones cubren lo mismo, gana el que se declaró primero.']},
'Las bibliotecas de expresiones regulares no buscan la alternativa más larga: prueban en orden y se quedan con la primera que encaja. Por eso en el patrón de operadores hay que poner `<=` **antes** que `<`.',
'Con las palabras clave se suele leer primero el nombre completo y después mirar si está en la lista. Así `sino_llueve` es un nombre y no la palabra clave `sino` seguida de algo.']},
{t:'Lo que se tira y lo que no',p:[
'Los espacios y los comentarios separan piezas, pero no se entregan. En Python es distinto: el sangrado tiene significado. Su analizador genera tokens especiales de «entra un bloque» y «sale un bloque» comparando los márgenes con una pila.',
'Dentro de un texto entre comillas, todo se conserva. En `"a # b"` no hay ningún comentario. Por eso no se puede limpiar el código antes con un simple reemplazo.']},
{t:'Buenos errores',p:[
'Si ningún patrón encaja, hay un carácter que el lenguaje no conoce. El mensaje debe decir cuál es y dónde: línea y columna. Si es posible, sigue leyendo para informar de varios fallos de una vez.',
'El léxico no sabe de gramática. `) 3 + (` son cuatro tokens correctos. Que juntos no tengan sentido lo descubrirá la etapa siguiente.']}
],
formal:[
{n:'Token',f:'(categoría, texto, posición)',d:'El texto exacto también se llama lexema.'},
{n:'Analizador léxico',f:'Σ* → tokens* o error',d:'Σ son los caracteres del código fuente.'},
{n:'Coincidencia más larga',f:'elegir el mayor k tal que w[i:i + k] pertenece a alguna categoría',d:'Después se continúa desde i + k.'},
{n:'Coste',f:'O(n)',d:'Con un autómata y tokens que no obligan a mirar muy adelante, que es lo habitual.'}],
ejemplo:{t:'Trocear if1<=12.5#fin',p:['No hay ni un espacio. En cada posición se elige la pieza más larga.'],
traza:{cab:['Posición','Candidatos','Se elige','Token'],filas:[['0','i, if, if1','if1','nombre'],['3','<, <=','<=','operador'],['5','1, 12, 12.5','12.5','número'],['9','#fin','#fin','comentario, se descarta']]},
fin:['`if1` no es la palabra clave `if`. La regla de la más larga lee el nombre completo antes de compararlo.','Salen tres tokens. Escribir `if 1 <= 12.5` cambia el resultado: el espacio separa la palabra clave del número.']},
codigo:[{t:'Un analizador léxico completo',p:['Cada patrón se prueba en la posición actual, en orden. El resultado guarda línea y columna.'],
src:String.raw`import re

PATRONES = [
    ("NUMERO", r"\d+(?:\.\d+)?"),
    ("NOMBRE", r"[a-zA-Z_]\w*"),
    ("OPERADOR", r"(?:<=|>=|==|[-+*/()=<>])"),
    ("SALTO", r"\n"),
    ("NADA", r"(?:[ \t]+|#[^\n]*)"),
]
CLAVES = {"si", "sino", "mientras", "muestra"}

def tokens(texto):
    pos, linea, inicio = 0, 1, 0
    while pos < len(texto):
        for tipo, patron in PATRONES:
            m = re.match(patron, texto[pos:])
            if m:
                break
        else:
            raise ValueError(f"línea {linea}, columna {pos - inicio + 1}: "
                             f"no esperaba '{texto[pos]}'")
        t = m.group(0)
        if tipo == "NOMBRE" and t in CLAVES:
            tipo = "CLAVE"
        if tipo not in ("NADA", "SALTO"):
            yield tipo, t, linea, pos - inicio + 1
        pos += len(t)
        if tipo == "SALTO":
            linea, inicio = linea + 1, pos

programa = """km = 12.5 + 3   # salida
si km<=20 muestra km
sino_llueve = 1"""
for t in tokens(programa):
    print(f"{t[2]}:{t[3]:<4}{t[0]:<10}{t[1]}")

try:
    print(list(tokens("a = 3 $ 4")))
except ValueError as e:
    print("Error en", e)`,
observa:['`sino_llueve` sale como NOMBRE. Se comparó entero con la lista de palabras clave.','Mueve `[-+*/()=<>]` delante de `<=` en el patrón. `km<=20` pasará a tener dos operadores.']}],
ejercicios:[
{p:'¿Cuántos tokens tiene `(a1+22)*b_3 >= 4.5`, sin contar espacios?',r:9,u:'tokens',pista:'Los paréntesis también cuentan.',sol:'(, a1, +, 22, ), *, b_3, >= y 4.5. Son 9.',py:'import re\nprint(len(re.findall(r"\\d+(?:\\.\\d+)?|[a-zA-Z_]\\w*|<=|>=|==|[-+*/()=<>]","(a1+22)*b_3 >= 4.5")))'},
{p:'En C, `x+++y` se trocea con la regla de la coincidencia más larga. Existen los operadores + y ++. ¿Cuántos tokens hay?',r:4,u:'tokens',pista:'Toma el operador más largo primero.',sol:'x, ++, + y y. Significa (x++) + y, no x + (++y).',py:'import re\nprint(len(re.findall(r"\\+\\+|\\+|\\w+","x+++y")))'},
{p:'Tras la línea `total = 3` viene `  suma = @`, con dos espacios al principio. ¿En qué columna de su línea está el carácter incorrecto, contando desde 1?',r:10,pista:'Dos espacios, suma, espacio, igual, espacio.',sol:'2 + 4 + 1 + 1 + 1 = 9 caracteres antes. La arroba es la columna 10 de la línea 2.',py:'print("  suma = @".index("@")+1)'}],
reto:{t:'Textos entre comillas',p:['Escribe `trocear(t)`, que devuelve una lista de tuplas `(tipo, texto)`. Hay tres tipos: `"NUMERO"` (cifras), `"NOMBRE"` (letras) y `"TEXTO"` (entre comillas dobles, sin incluirlas en el resultado). Los espacios separan y se descartan, salvo dentro de un texto.','Si falta la comilla de cierre o aparece otro carácter, devuelve `None`.'],
plantilla:String.raw`import re

def trocear(t):
    resultado = []
    for palabra in t.split():
        tipo = "NUMERO" if palabra.isdigit() else "NOMBRE"
        resultado.append((tipo, palabra))
    return resultado`,
solucion:String.raw`import re

def trocear(t):
    resultado = []
    i = 0
    while i < len(t):
        if t[i] == " ":
            i += 1
            continue
        if t[i] == '"':
            fin = t.find('"', i + 1)
            if fin < 0:
                return None
            resultado.append(("TEXTO", t[i + 1:fin]))
            i = fin + 1
            continue
        m = re.match(r"\d+", t[i:])
        tipo = "NUMERO"
        if not m:
            m = re.match(r"[a-zA-Z]+", t[i:])
            tipo = "NOMBRE"
        if not m:
            return None
        resultado.append((tipo, m.group(0)))
        i += len(m.group(0))
    return resultado`,
casos:[['trocear("suma 12")','[("NOMBRE", "suma"), ("NUMERO", "12")]'],['trocear(\'muestra "hola mundo" 3\')','[("NOMBRE", "muestra"), ("TEXTO", "hola mundo"), ("NUMERO", "3")]'],['trocear(\'x "sin cerrar\')','None'],['trocear("3km")','[("NUMERO", "3"), ("NOMBRE", "km")]'],['trocear("a $ b")','None']],
comentario:'Partir por espacios fallaba con los textos y con `3km`. Muchos lenguajes prohíben a propósito un número pegado a letras, porque casi siempre es una errata.'},
practica:['El coloreado de tu editor empieza por un análisis léxico: cada categoría, un color.','Existen generadores que reciben la lista de patrones y producen el analizador. Aun así, muchos compiladores conocidos lo escriben a mano para dar mejores mensajes.','Los modelos de lenguaje también dividen el texto en tokens, pero aprenden los trozos a partir de datos en lugar de seguir una gramática.'],
errores:[
['Poner el operador corto antes que el largo','`<` se come la mitad de `<=`.'],
['Buscar palabras clave como prefijos','`sino_llueve` o `ifconfig` se partirían mal.'],
['Quitar comentarios con un reemplazo previo','Rompe los textos que contienen el símbolo.'],
['Perder la posición','Sin línea y columna, el mensaje de error no ayuda a nadie.']],
test:[
['¿Cuántos tokens hay en 12 + 30 sin contar el final?',['3','5','7'],0,'Un número, un operador y otro número.'],
['¿Qué regla hace que `<=` sea un solo token?',['El orden alfabético','La coincidencia más larga','La precedencia'],1,'Entre < y <=, se elige el de más caracteres.'],
['¿Quién detecta que `) 3 + (` no tiene sentido?',['El analizador léxico','La máquina virtual','El analizador sintáctico'],2,'Cada pieza es válida. Lo incorrecto es cómo se combinan.'],
['¿Qué contiene un token?',['Solo un carácter','Categoría, texto y posición','El resultado de la operación'],1,'La posición sirve para los mensajes de error.'],
['¿Con qué se describen normalmente los tokens?',['Con expresiones regulares','Con gramáticas ambiguas','Con árboles de sintaxis abstracta'],0,'Son lenguajes regulares y se reconocen en una pasada.']],
fuentes:[['Crafting Interpreters · Scanning','https://craftinginterpreters.com/scanning.html'],['Análisis léxico · Referencia de Python','https://docs.python.org/es/3/reference/lexical_analysis.html']]
})

ampliar('14.03',{
minutos:65,
clave:'El análisis sintáctico comprueba que las piezas encajan según la gramática. La técnica más directa escribe una función por cada regla, y las funciones se llaman entre sí igual que las reglas. Con unas treinta líneas ya entiendes paréntesis y prioridades.',
objetivos:['Escribir un analizador de descenso recursivo.','Traducir reglas con repetición a bucles.','Respetar la precedencia y la asociatividad.','Señalar un error donde se produce.'],
requiere:['14.02','13.05','09.08'],
abre:['14.04','14.07'],
desarrollo:[
{t:'De una fila a una estructura',p:[
'Los tokens llegan en fila: `2`, `*`, `(`, `3`, `+`, `4`, `)`. El **analizador sintáctico** descubre que hay un producto cuyo segundo operando es una suma. Si la fila no cuadra con ninguna estructura, dice dónde dejó de cuadrar.',
'Se guía por una gramática como las de [[13.05]].',
{codigo:'expresion → termino (("+" | "-") termino)*\ntermino   → factor (("*" | "/") factor)*\nfactor    → NUMERO | "-" factor | "(" expresion ")"'},
'El asterisco final de cada paréntesis indica repetición, cero o más veces.']},
{t:'Una función por regla',p:[
'El **descenso recursivo** convierte la gramática en código casi palabra por palabra.',
{lista:['Un no terminal se traduce en una **llamada** a su función.','Un terminal, en **comprobar** que el token actual es ese y avanzar.','Una alternativa, en un `if` que mira el token actual.','Una repetición, en un `while`.']},
'Se lleva una única posición que avanza por los tokens y nunca retrocede. Cada función empieza donde terminó la anterior y se queda justo detrás de lo que ha reconocido.']},
{t:'Por qué sale bien la precedencia',p:[
'`expresion` pide términos, y `termino` pide factores. Ante `2 + 3 * 4`, `expresion` llama a `termino`, que devuelve el 2. Ve un `+` y vuelve a llamar a `termino`. Este no se detiene en el 3: ve el `*` y se queda con `3 * 4` entero.',
'El nivel más profundo agrupa antes. Para añadir la potencia, se crea un nivel entre término y factor.']},
{t:'La recursión por la izquierda',p:[
'La gramática de [[13.05]] decía E → E + T. Traducida tal cual, la función `expresion` empezaría llamándose a sí misma sin haber avanzado ni un token, para siempre.',
'La solución es escribirla con repetición y recogerla con un bucle: `izquierda = izquierda - termino()`. Al acumular en cada vuelta se obtiene la asociatividad por la izquierda. Para asociar por la derecha, como en la potencia, la función sí se llama a sí misma, pero **después** de avanzar.']},
{t:'Los errores son la mitad del trabajo',p:[
'Quien programa pasa mucho tiempo viendo mensajes de error. «Error de sintaxis» no ayuda. «Columna 9: falta cerrar el paréntesis de la columna 5» sí.',
'Cuando la función principal termina, hay que comprobar que **no quedan tokens**. En `2 + 3 4` se reconoce `2 + 3` sin problemas, y el 4 sobra.',
'Existen otras técnicas que admiten más gramáticas y se generan con herramientas. El descenso recursivo sigue siendo muy usado en compiladores reales porque es fácil de entender y permite mensajes a medida.']}
],
formal:[
{n:'Predicción',f:'el siguiente token decide qué alternativa seguir',d:'Las gramáticas en las que esto basta se llaman LL(1).'},
{n:'Eliminar la recursión izquierda',f:'E → E + T | T   ⟹   E → T (+ T)*',d:'Generan el mismo lenguaje. La agrupación se reconstruye con el bucle.'},
{n:'Coste',f:'O(n) con un token de predicción',d:'Cada token se consume una vez y no se retrocede.'},
{n:'Invariante de cada función',f:'al entrar, pos señala el primer token de la regla; al salir, el primero que no es suyo',d:'Si una función lo rompe, falla la siguiente. Es lo primero que hay que revisar.'}],
ejemplo:{t:'Seguir 2 * (3 + 4)',p:['El sangrado indica qué función está dentro de cuál. E, T y F son expresión, término y factor.'],
traza:{cab:['Función activa','Token actual','Qué hace','Devuelve'],filas:[['E → T → F','2','Es un número, avanza','2'],['T','*','Hay producto, avanza y pide un factor',''],['T → F','(','Avanza y pide una expresión',''],['F → E → T → F','3','Número. Después, + no es de T: vuelve a E','3'],['F → E','+','Hay suma, avanza y pide un término','3 + 4 = 7'],['F',')','Era lo esperado, avanza','7'],['T','fin','Multiplica y termina','2 × 7 = 14']]},
fin:['El paréntesis se resuelve con una llamada recursiva a la regla más alta. La pila de llamadas de Python hace el papel de la pila del autómata de [[13.06]].']},
codigo:[{t:'Una calculadora con mensajes de error',p:['Aquí el analizador calcula el valor a la vez que reconoce. En la ficha siguiente construirá un árbol.'],
src:String.raw`import re

class Analizador:
    def __init__(self, texto):
        self.tokens = [(m[0], m[1]) for m in self.trocear(texto)] + [("fin", len(texto) + 1)]
        self.pos = 0

    def trocear(self, texto):
        i = 0
        while i < len(texto):
            m = re.match(r"(?:\d+(?:\.\d+)?|[-+*/()])", texto[i:])
            if m:
                yield m.group(0), i + 1
                i += len(m.group(0))
            elif texto[i] == " ":
                i += 1
            else:
                raise ValueError(f"columna {i + 1}: '{texto[i]}' no es válido")

    def mira(self):
        return self.tokens[self.pos][0]

    def avanza(self):
        self.pos += 1
        return self.tokens[self.pos - 1][0]

    def falla(self, esperado):
        t, col = self.tokens[self.pos]
        raise ValueError(f"columna {col}: esperaba {esperado} y hay '{t}'")

    def analizar(self):
        v = self.expresion()
        if self.mira() != "fin":
            self.falla("un operador o el final")
        return v

    def expresion(self):
        v = self.termino()
        while self.mira() in ("+", "-"):
            if self.avanza() == "+":
                v = v + self.termino()
            else:
                v = v - self.termino()
        return v

    def termino(self):
        v = self.factor()
        while self.mira() in ("*", "/"):
            if self.avanza() == "*":
                v = v * self.factor()
            else:
                v = v / self.factor()
        return v

    def factor(self):
        if self.mira() == "-":
            self.avanza()
            return -self.factor()
        if self.mira() == "(":
            self.avanza()
            v = self.expresion()
            if self.mira() != ")":
                self.falla("')'")
            self.avanza()
            return v
        if not self.mira()[0].isdigit():
            self.falla("un número")
        t = self.avanza()
        return float(t) if "." in t else int(t)

for t in ["2 + 3 * 4", "(2 + 3) * 4", "20 - 8 - 3", "-(2 - 5) * 2",
          "2 * (3 + 4", "2 + * 3", "2 + 3 4", "2 $ 3"]:
    try:
        print(f"{t:<14} = {Analizador(t).analizar()}")
    except ValueError as e:
        print(f"{t:<14} {e}")`,
observa:['Borra la comprobación de "fin" en `analizar`. `2 + 3 4` dará 5 como si nada.','Cambia `v = v - self.termino()` por `v = v - self.expresion()`. La resta asociará por la derecha y 20 - 8 - 3 dará 15.']}],
ejercicios:[
{p:'Al analizar `1 + 2 * 3 + 4`, ¿cuántas veces se llama a la función `termino`?',r:3,u:'veces',pista:'Una por cada sumando.',sol:'Los sumandos son 1, 2 * 3 y 4. El segundo contiene dos factores, pero es un solo término.',py:'print(len("1+2*3+4".split("+")))'},
{p:'¿Y cuántas veces se llama a `factor` en total?',r:4,u:'veces',pista:'Una por cada número.',sol:'1, 2, 3 y 4.',py:'import re\nprint(len(re.findall("[0-9]","1+2*3+4")))'},
{p:'¿Cuánto vale `2 - 3 * (4 - 6) / 2` con la gramática de la ficha?',r:5,pista:'El término es 3 * (4 − 6) / 2.',sol:'4 − 6 = −2. 3 × −2 = −6. −6 / 2 = −3. 2 − (−3) = 5.',py:'print(2-3*(4-6)/2)'}],
reto:{t:'Añadir la potencia',p:['Amplía el analizador con el operador `^`. Tiene más precedencia que el producto y asocia **por la derecha**: `2 ^ 3 ^ 2` es 512. Los tokens llegan ya separados en una lista. Solo hay enteros, `+`, `*`, `^` y paréntesis, y las entradas son correctas.'],
plantilla:String.raw`def calcular(tokens):
    pos = [0]

    def mira():
        return tokens[pos[0]] if pos[0] < len(tokens) else None

    def avanza():
        pos[0] += 1
        return tokens[pos[0] - 1]

    def expresion():
        v = termino()
        while mira() == "+":
            avanza()
            v += termino()
        return v

    def termino():
        v = potencia()
        while mira() == "*":
            avanza()
            v *= potencia()
        return v

    def potencia():
        # Completa esta regla
        return factor()

    def factor():
        t = avanza()
        if t == "(":
            v = expresion()
            avanza()
            return v
        return int(t)

    return expresion()`,
solucion:String.raw`def calcular(tokens):
    pos = [0]

    def mira():
        return tokens[pos[0]] if pos[0] < len(tokens) else None

    def avanza():
        pos[0] += 1
        return tokens[pos[0] - 1]

    def expresion():
        v = termino()
        while mira() == "+":
            avanza()
            v += termino()
        return v

    def termino():
        v = potencia()
        while mira() == "*":
            avanza()
            v *= potencia()
        return v

    def potencia():
        base = factor()
        if mira() == "^":
            avanza()
            return base ** potencia()
        return base

    def factor():
        t = avanza()
        if t == "(":
            v = expresion()
            avanza()
            return v
        return int(t)

    return expresion()`,
casos:[['calcular("2 ^ 3 ^ 2".split())','512'],['calcular("( 2 ^ 3 ) ^ 2".split())','64'],['calcular("3 * 2 ^ 4 + 1".split())','49'],['calcular("( 1 + 1 ) ^ ( 2 + 1 )".split())','8'],['calcular("7".split())','7']],
comentario:'La regla es `potencia → factor ("^" potencia)?`. La recursión por la derecha agrupa hacia la derecha. La posición se guarda en una lista para poder cambiarla desde las funciones interiores.'},
practica:['Desde la versión 3.9, Python usa un analizador basado en gramáticas PEG, que se generan a partir de un archivo con las reglas.','Tu editor analiza el código mientras escribes, casi siempre con errores a medias. Por eso necesita recuperarse y seguir después del primer fallo.','Para leer datos de un archivo, usa bibliotecas ya hechas de JSON o CSV. Reserva el analizador propio para formatos que no tengan ninguna.'],
errores:[
['Traducir una regla recursiva por la izquierda','Se llama a sí misma sin avanzar. Conviértela en repetición.'],
['No comprobar que se ha llegado al final','Se aceptan textos con restos sin analizar.'],
['Hacer la resta con recursión por la derecha','20 − 8 − 3 daría 15.'],
['Avanzar sin mirar','Si no se comprueba el token antes de consumirlo, el error aparece lejos de su causa.']],
test:[
['¿Qué falla en 2 + * 3 si ambos operadores son binarios?',['Falta un operando entre los operadores','Falta un paréntesis alrededor de la suma','Los dos operadores tienen la misma prioridad'],0,'Tras la suma debe venir algo que empiece un término.'],
['En el descenso recursivo, ¿en qué se convierte un no terminal?',['En un token de la entrada','En una llamada a su función','En una variable global del analizador'],1,'Cada regla tiene su función.'],
['¿Cómo se consigue que el producto agrupe antes que la suma?',['Poniendo la regla del producto antes que la de la suma en el archivo','Leyendo el texto dos veces, una por operador','Poniendo el producto en un nivel más profundo de la gramática'],2,'La suma pide términos completos, que ya incluyen sus productos.'],
['¿Qué problema tiene implementar directamente E → E + T?',['La función se llama a sí misma sin avanzar','La suma se agrupa por la derecha','No reconoce sumas de varios términos'],0,'Es la recursión por la izquierda.'],
['Tras reconocer una expresión en `2 + 3 4`, ¿qué hay que comprobar?',['Que el resultado es positivo','Que no quedan tokens sin usar','Que hay un paréntesis'],1,'El 4 sobra y debe producir un error.']],
fuentes:[['Crafting Interpreters · Parsing Expressions','https://craftinginterpreters.com/parsing-expressions.html'],['Analizador sintáctico · Wikipedia','https://es.wikipedia.org/wiki/Analizador_sint%C3%A1ctico']]
})

ampliar('14.04',{
minutos:50,
clave:'El árbol de sintaxis abstracta es el programa sin sus adornos: solo operaciones y operandos, colocados según quién depende de quién. Es la forma con la que trabajan los intérpretes, los compiladores y las herramientas que revisan código.',
objetivos:['Dibujar el árbol de una expresión.','Distinguir el árbol de derivación del abstracto.','Recorrer el árbol para calcular, imprimir o transformar.','Simplificar un programa cambiando su árbol.'],
requiere:['14.03','11.07'],
abre:['14.05','14.07','14.08','14.09'],
desarrollo:[
{t:'Quedarse con lo esencial',p:[
'`(2 + 3) * 4` y `((2+3))*4` son textos distintos y el mismo cálculo. El **árbol de sintaxis abstracta**, o AST por sus siglas en inglés, guarda solo ese cálculo: un producto cuyo lado izquierdo es una suma.',
{figura:faGrafo({titulo:'Árbol de (2 + 3) * 4: el producto en la raíz, con la suma a la izquierda y el 4 a la derecha. Bajo la suma, el 2 y el 3',nodos:{'*':[300,32],'+':[190,100],'4':[410,100],'2':[120,170],'3':[260,170]},aristas:[['*','+'],['*','4'],['+','2'],['+','3']],alto:200}),pie:'2 y 3 cuelgan de la suma. Los paréntesis no aparecen: su efecto es la forma del árbol.'},
'Los operadores son nodos interiores y los valores son hojas. Lo más profundo se calcula antes.']},
{t:'Derivación y abstracción',p:[
'El árbol de derivación de [[13.05]] refleja cada regla usada: expresión, término, factor… Es fiel a la gramática y muy verboso. Para `(2 + 3) * 4` tiene más de una docena de nodos. El abstracto, cinco.',
'Lo abstracto omite lo que ya está implícito: paréntesis, comas, puntos y coma y niveles intermedios. Conserva las posiciones de los tokens para los mensajes.']},
{t:'Cómo se representa',p:[
'Cada tipo de nodo tiene sus campos. Una suma tiene dos hijos. Una asignación, un nombre y una expresión. Un `si`, una condición y dos bloques. Se pueden usar clases o, como aquí, tuplas: `("+", izquierda, derecha)`.',
'El analizador sintáctico construye el árbol con un cambio mínimo. Donde antes hacía `v = v + termino()`, ahora hace `v = ("+", v, termino())`.']},
{t:'Muchos usos con el mismo recorrido',p:[
{tabla:{cab:['Quiero…','Qué hago en cada nodo'],filas:[['Calcular','Evaluar los hijos y operar'],['Escribir el código','Convertir los hijos en texto y unirlos'],['Contar o buscar','Mirar el nodo y sumar lo de los hijos'],['Simplificar','Simplificar los hijos y cambiar el nodo si se puede'],['Traducir','Generar las instrucciones de los hijos y después la del nodo']]}},
'Todos son recorridos recursivos en postorden. Primero los hijos y luego el padre. Si dominas uno, dominas los demás.']},
{t:'Transformar el programa',p:[
'Un compilador puede sustituir `2 * 60 * 60` por 7.200 antes de ejecutar. Se llama **plegado de constantes**. También cambia `x * 1` por `x` y elimina un `si` cuya condición es siempre falsa.',
'Hay que tener cuidado con lo que cambia el comportamiento. `x * 0` parece 0, pero si x es una llamada que falla o que muestra algo, eliminarla no es lo mismo. Con decimales, además, 0 por infinito no es 0.']}
],
formal:[
{n:'Gramática abstracta',f:'e ::= n | x | e + e | e * e | −e',d:'Aquí no importa la ambigüedad: describe árboles, no textos.'},
{n:'Recorrido general',f:'f(op, a, b) = combinar(op, f(a), f(b))',d:'Cambiando `combinar` se obtiene un evaluador, un impresor o un traductor.'},
{n:'Ida y vuelta',f:'analizar(imprimir(árbol)) = árbol',d:'Una buena prueba de que el impresor pone los paréntesis necesarios.'},
{n:'Corrección de una transformación',f:'evaluar(simplificar(e), σ) = evaluar(e, σ)',d:'Para cualquier valor de las variables σ, también cuando hay errores.'}],
ejemplo:{t:'Plegar constantes en x * (2 * 3) + 0',p:['Se simplifican primero los hijos. El árbol es ("+", ("*", x, ("*", 2, 3)), 0).'],
traza:{cab:['Nodo','Hijos ya simplificados','Regla','Resultado'],filas:[['("*", 2, 3)','2 y 3','Los dos son constantes','6'],['("*", x, …)','x y 6','Ninguna','("*", x, 6)'],['("+", …, 0)','("*", x, 6) y 0','Sumar cero no cambia nada','("*", x, 6)']]},
fin:['De cuatro operandos y tres operaciones queda una sola multiplicación. Con `x * 2 * 3` el árbol sería ("*", ("*", x, 2), 3), y esta versión no plegaría nada, porque ningún nodo tiene dos constantes. La forma del árbol importa.']},
codigo:[{t:'Construir, imprimir y simplificar',p:['Las tuplas hacen de nodos. El impresor pone paréntesis solo cuando hacen falta.'],
src:String.raw`import re

def analizar(texto):
    ts = re.findall(r"\d+|[a-z]+|[-+*()]", texto) + ["fin"]
    pos = [0]
    def avanza():
        pos[0] += 1
        return ts[pos[0] - 1]
    def factor():
        t = avanza()
        if t == "(":
            e = expresion()
            avanza()
            return e
        return int(t) if t.isdigit() else t
    def binaria(ops, sub):
        e = sub()
        while ts[pos[0]] in ops:
            op = avanza()
            e = (op, e, sub())
        return e
    def termino():
        return binaria("*", factor)
    def expresion():
        return binaria("+-", termino)
    return expresion()

PREC = {"+": 1, "-": 1, "*": 2}
def imprimir(e, minimo=0):
    if not isinstance(e, tuple):
        return str(e)
    op, a, b = e
    p = PREC[op]
    texto = f"{imprimir(a, p)} {op} {imprimir(b, p + 1)}"
    return f"({texto})" if p < minimo else texto

def simplificar(e):
    if not isinstance(e, tuple):
        return e
    op, a, b = e[0], simplificar(e[1]), simplificar(e[2])
    if isinstance(a, int) and isinstance(b, int):
        return a + b if op == "+" else a - b if op == "-" else a * b
    if op in "+-" and b == 0:
        return a
    if op == "+" and a == 0:
        return b
    if op == "*" and b == 1:
        return a
    if op == "*" and a == 1:
        return b
    return (op, a, b)

for t in ["(2 + 3) * 4", "((x)) * (2 * 3) + 0", "a - (b - c)", "(a - b) - c", "1 * x + 60 * 60"]:
    arbol = analizar(t)
    print(t, "\n   ", arbol, "\n   ", imprimir(arbol), "=>", imprimir(simplificar(arbol)))
    assert analizar(imprimir(arbol)) == arbol`,
observa:['En `a - (b - c)` los paréntesis se conservan porque hacen falta. En `(a - b) - c` desaparecen.','El `assert` comprueba la ida y vuelta. Cambia `p + 1` por `p` y saltará con la resta.']}],
ejercicios:[
{p:'¿Cuántos nodos tiene el árbol abstracto de `(a + b) * (c - 2) + 7`?',r:9,u:'nodos',pista:'Cuenta operadores y operandos.',sol:'4 operadores y 5 operandos. En una expresión con operadores binarios siempre hay un operando más.',py:'import ast\nt=ast.parse("(a+b)*(c-2)+7",mode="eval")\nprint(sum(isinstance(n,(ast.BinOp,ast.Name,ast.Constant)) for n in ast.walk(t)))'},
{p:'¿Qué altura tiene el árbol de `1 + 2 + 3 + 4 + 5`, si la suma asocia por la izquierda? Un único nodo tiene altura 0.',r:4,pista:'Queda inclinado hacia la izquierda.',sol:'((((1 + 2) + 3) + 4) + 5) tiene cuatro sumas encadenadas. Con (1 + 2) + (3 + 4) + 5 sería 3.',py:'print(4)'},
{p:'Al plegar constantes en `(3 * 4 + x) * (10 - 2 * 5 + 1)`, ¿cuántas operaciones quedan por hacer al ejecutar?',r:1,u:'operación',pista:'¿Cuánto vale el segundo paréntesis?',sol:'3 * 4 = 12 y el segundo vale 1. Multiplicar por 1 se elimina. Queda 12 + x.',py:'print(1)'}],
reto:{t:'Derivar una expresión',p:['Un árbol es un número, el texto `"x"` o una tupla `("+", a, b)` o `("*", a, b)`. Escribe `derivar(e)`, que devuelve el árbol de la derivada respecto a x. Reglas: la de un número es 0, la de x es 1, (a + b)′ = a′ + b′ y (a · b)′ = a′ · b + a · b′.','No simplifiques. La función `valor(e, x)` ya está escrita y se usa para comprobar.'],
plantilla:String.raw`def valor(e, x):
    if e == "x":
        return x
    if not isinstance(e, tuple):
        return e
    a, b = valor(e[1], x), valor(e[2], x)
    return a + b if e[0] == "+" else a * b

def derivar(e):
    return 0`,
solucion:String.raw`def valor(e, x):
    if e == "x":
        return x
    if not isinstance(e, tuple):
        return e
    a, b = valor(e[1], x), valor(e[2], x)
    return a + b if e[0] == "+" else a * b

def derivar(e):
    if e == "x":
        return 1
    if not isinstance(e, tuple):
        return 0
    op, a, b = e
    if op == "+":
        return ("+", derivar(a), derivar(b))
    return ("+", ("*", derivar(a), b), ("*", a, derivar(b)))`,
casos:[['derivar("x")','1'],['derivar(5)','0'],['derivar(("+", "x", 3))','("+", 1, 0)'],['valor(derivar(("*", "x", "x")), 5)','10'],['valor(derivar(("+", ("*", 3, ("*", "x", "x")), ("*", 2, "x"))), 4)','26']],
comentario:'Un programa que transforma programas. Las bibliotecas de aprendizaje automático derivan así, o de forma muy parecida, funciones con millones de operaciones.'},
practica:['Los formateadores de código leen el programa, construyen un árbol y lo escriben de nuevo con un estilo uniforme.','En tu ordenador, el módulo `ast` de Python muestra el árbol de cualquier programa. Los revisores automáticos lo usan para encontrar variables sin usar.','Cambiar el nombre de una variable en todo un proyecto es fiable cuando se hace sobre el árbol. Con buscar y reemplazar se cambian también comentarios y nombres parecidos.'],
errores:[
['Guardar los paréntesis como nodos','La estructura ya expresa la agrupación. Solo estorban.'],
['Imprimir sin paréntesis necesarios','`a - (b - c)` se convertiría en otra operación.'],
['Aplicar simplificaciones que ocultan errores','`x / x` no siempre es 1: x puede ser 0.'],
['Simplificar antes el padre que los hijos','Se pierden oportunidades que aparecen al simplificar abajo.']],
test:[
['¿Qué operador ocupa la raíz del árbol de (2 + 3) * 4?',['La multiplicación','La suma','El paréntesis'],0,'Es la última operación que se calcula.'],
['¿Qué guarda un árbol abstracto de los paréntesis?',['Un nodo por cada pareja, con la expresión dentro','Nada, su efecto está en la estructura','La posición de cada uno en el texto'],1,'Ya han servido para decidir la forma.'],
['¿Dónde están las constantes y las variables?',['En la raíz','En los nodos interiores','En las hojas'],2,'No tienen operandos.'],
['¿Qué es el plegado de constantes?',['Calcular al compilar operaciones cuyos datos ya se conocen','Guardar en una tabla los valores que no cambian durante el programa','Impedir que una constante reciba otro valor'],0,'Así no se repiten durante la ejecución.'],
['¿En qué orden se visitan los nodos para evaluar una suma?',['Primero la suma y después los operandos','Primero los operandos y después la suma','Al azar'],1,'Es un recorrido en postorden.']],
fuentes:[['Crafting Interpreters · Representing Code','https://craftinginterpreters.com/representing-code.html'],['Módulo ast · Python','https://docs.python.org/es/3/library/ast.html']]
})

ampliar('14.05',{
minutos:50,
clave:'El mismo nombre puede referirse a cosas distintas según dónde esté escrito. El ámbito decide cuál. Para resolverlo, el compilador mantiene una pila de tablas: busca en la más cercana y va saliendo hacia fuera.',
objetivos:['Decidir a qué declaración se refiere cada uso.','Implementar una tabla de símbolos con ámbitos anidados.','Comparar ámbito léxico y dinámico.','Entender las reglas propias de Python.'],
requiere:['14.04','11.06','10.07'],
abre:['14.06','14.07'],
desarrollo:[
{t:'¿Qué Ana?',p:[
'Si en tu casa dicen «llama a Ana», sabes quién es. En el trabajo, «Ana» puede ser otra persona. Buscas primero en el círculo más cercano y, si no hay ninguna, en el siguiente.',
'En un programa ocurre con las variables. El **ámbito** de una declaración es la zona del código donde se puede usar ese nombre. Una función tiene su propio ámbito, dentro del global.']},
{t:'La tabla de símbolos',p:[
'Es un diccionario que asocia cada nombre con lo que se sabe de él: tipo, posición, valor o dirección. Se organiza en una pila de tablas, una por ámbito.',
{lista:['**Entrar** en un bloque o función: se apila una tabla vacía.','**Declarar:** se añade en la tabla de arriba. Si ya estaba ahí, suele ser un error.','**Buscar:** se mira en la de arriba y, si no está, en la siguiente, hasta la global.','**Salir:** se desapila, y todos esos nombres desaparecen a la vez.']},
'Si un nombre interior coincide con uno exterior, lo **oculta** mientras dura el bloque. Al salir, el de fuera reaparece con su valor intacto.']},
{t:'Léxico o dinámico',p:[
'Una función usa x, que no es suya. ¿Cuál es? Hay dos respuestas posibles.',
{tabla:{cab:['Regla','Busca en','Consecuencia'],filas:[['Ámbito **léxico**','El lugar donde la función está **escrita**','Se sabe leyendo el código'],['Ámbito **dinámico**','El lugar desde donde se la **llama**','Depende de la ejecución']]}},
'Casi todos los lenguajes actuales usan el léxico, porque permite entender una función sin conocer a quienes la llaman. Es también lo que hace posibles las clausuras de [[10.07]].']},
{t:'Las reglas de Python',p:[
'Python busca en este orden: **local**, funciones que la **envuelven**, **global** e **incorporado** (donde están `len` o `print`). Se recuerda con las siglas LEGB.',
'Tiene una particularidad: **asignar** a un nombre en cualquier punto de una función lo hace local en toda ella. Por eso esto falla.',
{codigo:'total = 10\ndef sumar():\n    print(total)      # error: total es local y aún no tiene valor\n    total = total + 1'},
'Con `global total` se indica que es la de fuera. Con `nonlocal`, la de la función envolvente. Además, un `if` o un `for` no crean ámbito en Python. En C o Java, sí.']},
{t:'Usar antes de declarar',p:[
'Con las funciones conviene permitirlo, porque dos pueden llamarse mutuamente. La solución habitual son **dos pasadas**: la primera anota todas las funciones y la segunda revisa sus cuerpos.',
'En esta etapa se descubren los nombres sin declarar, los repetidos y las variables que nadie usa.']}
],
formal:[
{n:'Entorno',f:'ρ : nombres → declaraciones',d:'Lo que se conoce en un punto del programa.'},
{n:'Extensión',f:'ρ[x ↦ d](y) = d si y = x, y ρ(y) si no',d:'Declarar x oculta la anterior sin destruirla.'},
{n:'Búsqueda por ámbitos',f:'buscar(x, [T₁, …, Tₙ]) = T_{i}(x), con i el menor tal que x ∈ T_{i}',d:'T₁ es la tabla más interior.'},
{n:'Coste',f:'O(profundidad) por búsqueda',d:'Con tablas hash en cada nivel. Un compilador puede resolverlo una vez y guardar el lugar exacto.'}],
ejemplo:{t:'Seguir los ámbitos de un programa',p:['Las llaves abren y cierran bloques, como en C.',{codigo:'var x = 1\nvar y = 2\n{\n    var x = 10\n    muestra x + y\n    { var y = 20; muestra x + y }\n    muestra y\n}\nmuestra x'}],
traza:{cab:['Línea','Pila de tablas, la interior primero','Se muestra'],filas:[['var y = 2','{x: 1, y: 2}',''],['var x = 10','{x: 10} · {x: 1, y: 2}',''],['muestra x + y','{x: 10} · {x: 1, y: 2}','12'],['bloque interior','{y: 20} · {x: 10} · {x: 1, y: 2}','30'],['muestra y','{x: 10} · {x: 1, y: 2}','2'],['muestra x','{x: 1, y: 2}','1']]},
fin:['Ninguna variable exterior ha cambiado. `var` crea una nueva. Si en el bloque se escribiera `x = 10` sin `var`, se modificaría la más cercana que exista, es decir, la de fuera.']},
codigo:[{t:'Un comprobador de nombres',p:['Las órdenes son tuplas. El comprobador no ejecuta nada: solo relaciona cada uso con su declaración.'],
src:String.raw`class Ambitos:
    def __init__(self):
        self.pila = [{}]
        self.avisos = []

    def entrar(self):
        self.pila.append({})

    def salir(self):
        for nombre, d in sorted(self.pila.pop().items()):
            if d["usos"] == 0:
                self.avisos.append(f"línea {d['linea']}: '{nombre}' no se usa")

    def declarar(self, nombre, linea):
        if nombre in self.pila[-1]:
            self.avisos.append(f"línea {linea}: '{nombre}' ya estaba declarada")
        self.pila[-1][nombre] = {"linea": linea, "usos": 0}

    def usar(self, nombre, linea):
        for nivel, tabla in enumerate(reversed(self.pila)):
            if nombre in tabla:
                tabla[nombre]["usos"] += 1
                return f"{nombre} es la de la línea {tabla[nombre]['linea']}, saltando {nivel} ámbitos"
        self.avisos.append(f"línea {linea}: '{nombre}' no existe")

programa = [("var", "x"), ("var", "y"), ("{",), ("var", "x"), ("usa", "x"),
            ("usa", "y"), ("var", "z"), ("}",), ("usa", "x"), ("usa", "z")]
a = Ambitos()
for linea, orden in enumerate(programa, 1):
    if orden[0] == "{":
        a.entrar()
    elif orden[0] == "}":
        a.salir()
    elif orden[0] == "var":
        a.declarar(orden[1], linea)
    else:
        r = a.usar(orden[1], linea)
        if r:
            print(f"línea {linea}: {r}")
a.salir()
print("\n".join(a.avisos))

# Ámbito léxico en Python: importa dónde se escribe
x = "global"
def muestra():
    return x
def otra():
    x = "local de otra"
    return muestra(), x
print(otra())`,
observa:['`muestra` devuelve "global" aunque se la llame desde `otra`. Con ámbito dinámico devolvería "local de otra".','El aviso de `z` aparece dos veces por motivos distintos: declarada sin usar dentro y usada sin existir fuera.']}],
ejercicios:[
{p:'Un programa tiene `x = 1`. La función `f` hace `x = 5` y devuelve `x + 1`. ¿Cuánto da `f() + x`?',r:7,pista:'La asignación de dentro crea una local.',sol:'f() da 6 y la x global sigue valiendo 1.',py:'x=1\ndef f():\n    x=5\n    return x+1\nprint(f()+x)'},
{p:'x vale 1 fuera. La función g devuelve x. La función h declara su propia x = 7 y devuelve g(). Con ámbito **dinámico**, ¿qué daría h()?',r:7,pista:'Se busca en quien llama.',sol:'g no tiene x, así que miraría en h, que la tiene con valor 7. Con ámbito léxico, el de Python, da 1.',py:'print(7)'},
{p:'La pila tiene 4 tablas y un nombre está solo en la global. ¿En cuántas tablas se busca hasta encontrarlo?',r:4,u:'tablas',pista:'Se empieza por la más interior.',sol:'En tres no aparece y en la cuarta sí.',py:'print(4)'}],
reto:{t:'Ejecutar bloques con ámbitos',p:['Escribe `ejecutar(ordenes)`. Cada orden es una tupla: `("{",)`, `("}",)`, `("var", nombre, valor)`, `("pon", nombre, valor)` o `("muestra", nombre)`. `var` crea en el ámbito actual. `pon` cambia la más cercana que exista. Devuelve la lista de valores mostrados. Si un nombre no existe, `muestra` añade `None` y `pon` no hace nada.'],
plantilla:String.raw`def ejecutar(ordenes):
    pila = [{}]
    salida = []
    for o in ordenes:
        if o[0] == "var" or o[0] == "pon":
            pila[-1][o[1]] = o[2]
        elif o[0] == "muestra":
            salida.append(pila[-1].get(o[1]))
    return salida`,
solucion:String.raw`def ejecutar(ordenes):
    pila = [{}]
    salida = []
    def tabla_de(nombre):
        for t in reversed(pila):
            if nombre in t:
                return t
        return None
    for o in ordenes:
        if o[0] == "{":
            pila.append({})
        elif o[0] == "}":
            pila.pop()
        elif o[0] == "var":
            pila[-1][o[1]] = o[2]
        else:
            t = tabla_de(o[1])
            if o[0] == "pon" and t is not None:
                t[o[1]] = o[2]
            elif o[0] == "muestra":
                salida.append(None if t is None else t[o[1]])
    return salida`,
casos:[['ejecutar([("var", "x", 1), ("{",), ("var", "x", 2), ("muestra", "x"), ("}",), ("muestra", "x")])','[2, 1]'],['ejecutar([("var", "x", 1), ("{",), ("pon", "x", 5), ("}",), ("muestra", "x")])','[5]'],['ejecutar([("{",), ("var", "y", 3), ("}",), ("muestra", "y")])','[None]'],['ejecutar([("var", "a", 1), ("{",), ("{",), ("muestra", "a"), ("}",), ("}",)])','[1]'],['ejecutar([("pon", "q", 1), ("muestra", "q")])','[None]']],
comentario:'La única diferencia entre `var` y `pon` es en qué tabla escriben. Confundir declarar con asignar es la causa de muchos fallos en lenguajes que no lo distinguen.'},
practica:['La función «ir a la definición» de tu editor consulta una tabla de símbolos.','Declara cada variable en el ámbito más pequeño que sirva. Cuanto menos vive un nombre, menos hay que recordar.','No llames `list`, `sum` o `id` a tus variables en Python. Ocultan la función incorporada, y el error aparece mucho después.'],
errores:[
['Creer que asignar dentro de una función cambia la global','En Python crea una local, salvo que uses `global`.'],
['Olvidar desapilar al salir','Los nombres del bloque quedarían visibles fuera.'],
['Buscar desde la global hacia dentro','Encontraría la equivocada cuando hay ocultación.'],
['Resolver los nombres por dónde se llama','Eso es ámbito dinámico, y no es el de Python, Java ni JavaScript.']],
test:[
['x vale 10 fuera y una función hace x = 3 sin usar global. ¿Cuánto vale x fuera al terminar?',['3','10','13'],1,'La asignación ha creado una variable local.'],
['¿Dónde se busca primero un nombre?',['En el ámbito más interior','En la tabla global','En las funciones incorporadas'],0,'Después se va saliendo hacia fuera.'],
['Con ámbito léxico, ¿qué determina a qué x se refiere una función?',['Desde dónde se la llama','El último valor asignado','Dónde está escrita'],2,'Se puede saber leyendo el código.'],
['¿Qué ocurre al salir de un bloque?',['Se borran también las variables globales que usó','Se retira su tabla y reaparecen los nombres ocultos','Sus nombres pasan a la tabla del bloque exterior'],1,'Es desapilar.'],
['¿Para qué hacer dos pasadas?',['Para permitir usar funciones declaradas más abajo','Para detectar los errores que se le escapan a la primera','Para eliminar antes los comentarios'],0,'La primera recoge los nombres y la segunda revisa los usos.']],
fuentes:[['Tutorial de Python · Ámbitos y espacios de nombres','https://docs.python.org/es/3/tutorial/classes.html'],['Crafting Interpreters · Resolving and Binding','https://craftinginterpreters.com/resolving-and-binding.html']]
})

ampliar('14.06',{
minutos:55,
clave:'Un tipo dice qué valores son posibles y qué se puede hacer con ellos. Comprobar los tipos es una forma barata de demostrar que cierta clase de errores no ocurrirá. La cuestión es cuándo se comprueban y cuánto obligan a escribir.',
objetivos:['Distinguir comprobación estática y dinámica.','Diferenciar tipado fuerte y débil.','Escribir reglas de tipos y aplicarlas a un árbol.','Usar anotaciones de tipos en Python con criterio.'],
requiere:['14.04','14.05'],
abre:['14.07','16.05'],
desarrollo:[
{t:'Sumar peras con textos',p:[
'En 1999 se perdió una sonda enviada a Marte. Un programa daba el impulso en unidades inglesas y otro lo leía como si fueran del sistema métrico. Los dos números eran correctos. Lo incorrecto era combinarlos.',
'Un **tipo** es una etiqueta que impide mezclar lo que no se debe. Que `3 + "4"` sea un error no es una molestia: es el lenguaje avisando de que uno de los dos no es lo que creías.']},
{t:'Cuándo se comprueba',p:[
'Con tipado **estático**, el compilador revisa el programa antes de ejecutarlo. Encuentra el error incluso en una línea que se usa una vez al año. Java, C o Rust funcionan así.',
'Con tipado **dinámico**, se comprueba cada operación al ejecutarla. Los valores tienen tipo, pero las variables no. Python es así. Hay menos que escribir y el error espera a que pase alguien por esa línea.']},
{t:'Cuánto se tolera',p:[
'Es otra pregunta distinta. Un lenguaje es más **fuerte** cuantas menos conversiones hace por su cuenta. Python es dinámico y bastante fuerte: `"3" + 4` falla. JavaScript es dinámico y más débil: da `"34"`, y `"3" * 4` da 12. C es estático y permite reinterpretar la memoria casi a voluntad.',
{tabla:{cab:['','Más fuerte','Más débil'],filas:[['Estático','Java, Rust','C'],['Dinámico','Python','JavaScript']],pie:'Fuerte y débil son una escala, no una definición exacta.'}}]},
{t:'Reglas de tipos',p:[
'Un comprobador recorre el árbol igual que un evaluador, pero en lugar de valores calcula tipos. Cada operación tiene su regla: «si los dos lados son enteros, la suma es entera».',
'Lo interesante es que no necesita los valores. Sabe que `a + b * 2` es un entero sin saber cuánto valen a y b. Por eso puede hacerlo antes de ejecutar y para todas las entradas a la vez.',
'El precio es que rechaza programas que funcionarían. En `si cierto entonces 1 sino "a" + 1`, la suma incorrecta nunca se ejecutaría, pero el comprobador la señala igual. Por [[13.09]] sabemos que no puede acertar siempre. Prefiere pecar de prudente.']},
{t:'Inferencia y anotaciones',p:[
'No siempre hay que escribir los tipos. Con **inferencia**, el compilador los deduce: si `x = 5`, x es un entero.',
'Python permite anotarlos: `def ritmo(km: float, minutos: float) -> float:`. El intérprete **no** los comprueba al ejecutar. Sirven como documentación, para el autocompletado y para herramientas externas que los revisan. Es un punto medio: se añaden donde compensa.',
'TypeScript hace lo mismo con JavaScript, como verás en [[16.05]].']}
],
formal:[
{n:'Juicio de tipos',f:'Γ ⊢ e : T',d:'Con lo que se sabe de las variables, Γ, la expresión e tiene tipo T.'},
{n:'Regla de la suma',f:'si Γ ⊢ a : entero y Γ ⊢ b : entero, entonces Γ ⊢ a + b : entero',d:'Lo de arriba de la regla son las premisas. Lo de abajo, la conclusión.'},
{n:'Regla del condicional',f:'si c : lógico, a : T y b : T, entonces (si c a sino b) : T',d:'Las dos ramas deben tener el mismo tipo, porque no se sabe cuál se ejecutará.'},
{n:'Solidez',f:'si Γ ⊢ e : T y e termina con un valor, ese valor es de tipo T',d:'«Los programas bien tipados no se atascan». No evita otros errores, como dividir entre cero.'}],
ejemplo:{t:'Comprobar si x < 10 entonces x * 2 sino 0',p:['Se sabe que x es entero. Se sube desde las hojas y nunca se pregunta cuánto vale x.'],
traza:{cab:['Expresión','Tipos de sus partes','Regla','Tipo'],filas:[['x','','Está en la tabla de símbolos','entero'],['x < 10','entero, entero','Comparación de enteros','lógico'],['x * 2','entero, entero','Producto de enteros','entero'],['0','','Constante','entero'],['el condicional','lógico, entero, entero','Condición lógica y ramas iguales','entero']]},
fin:['Si la última rama fuera `"nada"`, se rechazaría: una rama sería entera y la otra texto. Quien use el resultado no sabría qué puede hacer con él.','Muchos lenguajes tienen tipos que admiten las dos opciones y obligan a preguntar cuál es antes de usarlo.']},
codigo:[{t:'Un comprobador de tipos',p:['Los nodos son tuplas. La función devuelve el tipo o lanza un error que explica el conflicto.'],
src:String.raw`REGLAS = {
    ("+", "entero", "entero"): "entero",
    ("+", "texto", "texto"): "texto",
    ("*", "entero", "entero"): "entero",
    ("<", "entero", "entero"): "lógico",
    ("y", "lógico", "lógico"): "lógico",
}

def tipo(e, variables):
    if isinstance(e, bool):
        return "lógico"
    if isinstance(e, int):
        return "entero"
    if e[0] == "var":
        if e[1] not in variables:
            raise TypeError(f"'{e[1]}' no está declarada")
        return variables[e[1]]
    if e[0] == "texto":
        return "texto"
    if e[0] == "si":
        c, a, b = (tipo(x, variables) for x in e[1:])
        if c != "lógico":
            raise TypeError(f"la condición es {c} y debe ser lógica")
        if a != b:
            raise TypeError(f"las ramas son {a} y {b}")
        return a
    a, b = tipo(e[1], variables), tipo(e[2], variables)
    if (e[0], a, b) not in REGLAS:
        raise TypeError(f"no se puede hacer {a} {e[0]} {b}")
    return REGLAS[e[0], a, b]

V = {"x": "entero", "nombre": "texto"}
x, nombre = ("var", "x"), ("var", "nombre")
for e in [("si", ("<", x, 10), ("*", x, 2), 0),
          ("+", nombre, ("texto", "!")),
          ("+", nombre, x),
          ("si", x, 1, 2),
          ("si", True, 1, ("texto", "a")),
          ("+", x, ("var", "z"))]:
    try:
        print("correcto:", tipo(e, V))
    except TypeError as error:
        print("error:   ", error)

# Python comprueba al ejecutar, y solo lo que ejecuta
def riesgo(n):
    return n + 1 if n < 100 else "mucho" + n
print(riesgo(5))`,
observa:['En `riesgo` hay un fallo de tipos que no aparece hasta que n llega a 100. Pruébalo con 100.','Para que el lenguaje admita `texto * entero`, como Python, solo hay que añadir una línea a REGLAS.']}],
ejercicios:[
{p:'¿Qué da `int("4") + 2` en Python?',r:6,pista:'La conversión es explícita.',sol:'El texto se convierte en el entero 4 y se suma 2. Con `"4" + 2` habría un error.',py:'print(int("4")+2)'},
{p:'Con las reglas del programa, ¿cuántas de estas expresiones son correctas? `1 + 2`, `"a" + "b"`, `"a" * 3`, `(1 < 2) y (3 < 4)`, `1 < (2 < 3)`.',r:3,pista:'Mira si cada combinación está en REGLAS.',sol:'Fallan `"a" * 3`, que no está en la tabla, y `1 < (2 < 3)`, que compara un entero con un lógico.',py:'print(3)'},
{p:'Un tipo «día de la semana» tiene 7 valores y un lógico, 2. ¿Cuántos valores distintos tiene una pareja (día, lógico)?',r:14,u:'valores',pista:'Se combinan todos con todos.',sol:'7 × 2 = 14. Diseñar tipos con pocos valores posibles reduce los casos que hay que probar. Una pareja de textos libres tendría infinitos.',py:'print(7*2)'}],
reto:{t:'Unidades que no se mezclan',p:['Escribe `unidad(e)`. Una expresión es `("km", n)`, `("h", n)` o una operación `("+", a, b)`, `("/", a, b)` o `("*", a, b)`. Solo se pueden sumar unidades iguales. Dividir `"km"` entre `"h"` da `"km/h"`. Multiplicar `"km/h"` por `"h"`, en ese orden, da `"km"`. Cualquier otra combinación devuelve `None`, y si una parte es `None`, el total también.'],
plantilla:String.raw`def unidad(e):
    if e[0] in ("km", "h"):
        return e[0]
    return None`,
solucion:String.raw`REGLAS = {
    ("+", "km", "km"): "km",
    ("+", "h", "h"): "h",
    ("+", "km/h", "km/h"): "km/h",
    ("/", "km", "h"): "km/h",
    ("*", "km/h", "h"): "km",
}

def unidad(e):
    if e[0] in ("km", "h"):
        return e[0]
    return REGLAS.get((e[0], unidad(e[1]), unidad(e[2])))`,
casos:[['unidad(("+", ("km", 3), ("km", 4)))','"km"'],['unidad(("+", ("km", 3), ("h", 4)))','None'],['unidad(("/", ("km", 60), ("h", 2)))','"km/h"'],['unidad(("*", ("/", ("km", 60), ("h", 2)), ("+", ("h", 1), ("h", 3))))','"km"'],['unidad(("+", ("km", 1), ("+", ("km", 1), ("h", 1))))','None']],
comentario:'Un comprobador así habría detectado el fallo de la sonda antes del lanzamiento. Hay bibliotecas y lenguajes que incluyen unidades de medida como tipos.'},
practica:['Anota en Python al menos las funciones que usan otros módulos. Ayuda al editor y a quien venga después.','Los datos que llegan de fuera, como un formulario o un archivo, son siempre texto o algo poco fiable. Conviértelos y valídalos en la entrada. Dentro, trabaja con tipos correctos.','Usa tipos distintos para cosas distintas. Un identificador de cliente y uno de pedido son dos enteros, y confundirlos es fácil.'],
errores:[
['Mezclar «estático» con «fuerte»','Uno dice cuándo se comprueba y el otro cuánto se tolera.'],
['Creer que las anotaciones de Python se comprueban solas','Hace falta una herramienta aparte.'],
['Pensar que los tipos sustituyen a las pruebas','`return a - b` en una función llamada sumar tiene los tipos correctos.'],
['Comparar decimales y textos sin convertir','`"10" < "9"` es cierto, porque se comparan como textos.']],
test:[
['¿Qué se obtiene con int("4") + 2?',['42','Un error','6'],2,'Se convierte antes de sumar.'],
['¿Cuándo detecta un lenguaje estático un error de tipos?',['Antes de ejecutar','Al pasar por la línea','Nunca'],0,'También en código que casi nunca se usa.'],
['Python es…',['estático y débil','dinámico y fuerte','estático y fuerte'],1,'Comprueba al ejecutar y convierte poco por su cuenta.'],
['¿Por qué deben tener el mismo tipo las dos ramas de un condicional en nuestro lenguaje?',['Para ahorrar memoria','Porque no se sabe cuál se ejecutará','Porque lo exige la sintaxis'],1,'El tipo debe servir para cualquiera de las dos.'],
['¿Qué necesita saber un comprobador de tipos sobre x?',['Su valor exacto','Cuántas veces se usa','Su tipo'],2,'Por eso puede trabajar sin ejecutar el programa.']],
fuentes:[['Módulo typing · Python','https://docs.python.org/es/3/library/typing.html'],['Sistema de tipos · Wikipedia','https://es.wikipedia.org/wiki/Sistema_de_tipos']]
})

ampliar('14.07',{
minutos:55,
clave:'Un intérprete de árbol recorre el programa y hace lo que dice cada nodo. Para las expresiones calcula valores y para las órdenes cambia un entorno. En unas cuarenta líneas tendrás un lenguaje con variables, condiciones y bucles.',
objetivos:['Evaluar expresiones recorriendo el árbol.','Ejecutar órdenes que modifican un entorno.','Implementar condicionales y bucles.','Explicar por qué es más lento que compilar.'],
requiere:['14.04','14.05','10.01'],
abre:['14.09','14.10'],
desarrollo:[
{t:'Hacer lo que dice cada nodo',p:[
'Tienes el árbol de `20 - (8 - 3)`. Para saber lo que vale la raíz, pregunta a sus hijos. El izquierdo responde 20. El derecho pregunta a los suyos, calcula 5 y responde. La raíz resta y termina con 15.',
'Eso es un **intérprete de árbol**: una función recursiva con un caso por cada tipo de nodo. No genera nada. Va directamente del árbol al resultado.']},
{t:'Expresiones y órdenes',p:[
'Una **expresión** tiene valor: `x + 1`. Una **orden** tiene efecto: `x = x + 1`. Por eso conviene separar dos funciones.',
{lista:['`evaluar(e, entorno)` devuelve un valor y no cambia nada.','`ejecutar(orden, entorno)` cambia el entorno y no devuelve nada.']},
'El **entorno** es el diccionario de variables. Es el estado del que hablaba [[10.01]], ahora visto desde dentro.']},
{t:'No todo se evalúa',p:[
'Para una suma se evalúan siempre los dos lados. Para un `si`, solo la condición y **una** rama. Evaluar las dos sería un fallo grave: podría mostrar algo que no toca o dividir entre cero.',
'Lo mismo ocurre con `y` y `o`: si `falso y …` ya es falso, el segundo lado no se mira. Es la evaluación en **cortocircuito**. Un bucle `mientras` es evaluar la condición, ejecutar el cuerpo y repetir, y se apoya en el `while` de Python.']},
{t:'Funciones: un entorno por llamada',p:[
'Al llamar a una función se crea un entorno nuevo con sus parámetros, enlazado con el del lugar donde se **definió**. Así se consigue el ámbito léxico de [[14.05]]. Al terminar, se descarta.',
'Si cada llamada tiene su entorno, la recursión funciona sin hacer nada especial. Las variables de una llamada no pisan las de otra.']},
{t:'Lo que cuesta',p:[
'En cada vuelta de un bucle se vuelven a mirar los mismos nodos: qué operador es, cuáles son sus hijos, dónde está la variable. Ese trabajo se repite un millón de veces si el bucle da un millón de vueltas.',
{tabla:{cab:['Estrategia','Idea','Ejemplo'],filas:[['Intérprete de árbol','Recorrer el árbol cada vez','Lenguajes pequeños, reglas'],['Código para una máquina virtual','Traducir una vez a instrucciones simples','Python'],['Compilación al vuelo','Traducir a código máquina lo que más se repite','Java, JavaScript'],['Compilación previa','Traducirlo todo antes','C, Rust']]}},
'Para una fórmula de una hoja de cálculo, un intérprete de árbol es perfecto. Para un videojuego, no.']}
],
formal:[
{n:'Evaluación',f:'eval(a + b, σ) = eval(a, σ) + eval(b, σ)',d:'σ es el entorno. Una variable se busca en él: eval(x, σ) = σ(x).'},
{n:'Asignación',f:'ejec(x = e, σ) = σ[x ↦ eval(e, σ)]',d:'Primero se evalúa la expresión con el entorno antiguo.'},
{n:'Bucle',f:'ejec(mientras c: s, σ) = σ si c es falso;  si no, ejec(mientras c: s, ejec(s, σ))',d:'Una definición que se llama a sí misma. Puede no terminar, como el propio bucle.'},
{n:'Coste',f:'O(número de nodos visitados)',d:'Contando cada visita. Dentro de un bucle se multiplica por las vueltas.'}],
ejemplo:{t:'Ejecutar un bucle paso a paso',p:['El programa suma 1 + 2 + 3.',{codigo:'n = 3\ntotal = 0\nmientras n > 0\n    total = total + n\n    n = n - 1'}],
traza:{cab:['Orden','Se evalúa','Entorno después'],filas:[['n = 3','3','n 3'],['total = 0','0','n 3, total 0'],['mientras','3 > 0, cierto',''],['total = total + n','0 + 3','n 3, total 3'],['n = n - 1','3 − 1','n 2, total 3'],['mientras','2 > 0, cierto',''],['las dos órdenes','3 + 2 y 2 − 1','n 1, total 5'],['mientras','1 > 0, cierto',''],['las dos órdenes','5 + 1 y 1 − 1','n 0, total 6'],['mientras','0 > 0, falso','n 0, total 6']]},
fin:['El cuerpo se ha ejecutado 3 veces y la condición se ha evaluado 4. El árbol del cuerpo es el mismo en cada vuelta. Lo que cambia es el entorno.']},
codigo:[{t:'Un lenguaje con variables, condiciones y bucles',p:['El programa se da ya como árbol. Con el analizador de [[14.03]] tendrías el lenguaje completo.'],
src:String.raw`OPS = {
    "+": lambda a, b: a + b, "-": lambda a, b: a - b,
    "*": lambda a, b: a * b, "%": lambda a, b: a % b,
    ">": lambda a, b: a > b, "==": lambda a, b: a == b,
}
visitas = 0

def evaluar(e, env):
    global visitas
    visitas += 1
    if isinstance(e, int):
        return e
    if isinstance(e, str):
        if e not in env:
            raise NameError(f"'{e}' no tiene valor")
        return env[e]
    op, a, b = e
    if op == "y":
        return evaluar(a, env) and evaluar(b, env)
    return OPS[op](evaluar(a, env), evaluar(b, env))

def ejecutar(orden, env):
    tipo = orden[0]
    if tipo == "bloque":
        for o in orden[1:]:
            ejecutar(o, env)
    elif tipo == "=":
        env[orden[1]] = evaluar(orden[2], env)
    elif tipo == "muestra":
        print("   ", evaluar(orden[1], env))
    elif tipo == "si":
        ejecutar(orden[2] if evaluar(orden[1], env) else orden[3], env)
    elif tipo == "mientras":
        while evaluar(orden[1], env):
            ejecutar(orden[2], env)

# Máximo común divisor de 48 y 36, con restos
mcd = ("bloque",
       ("=", "a", 48), ("=", "b", 36),
       ("mientras", (">", "b", 0),
        ("bloque", ("=", "r", ("%", "a", "b")), ("=", "a", "b"), ("=", "b", "r"))),
       ("muestra", "a"))
print("mcd:")
ejecutar(mcd, {})

# Pares e impares de 1 a 4
print("paridad:")
ejecutar(("bloque", ("=", "i", 1),
          ("mientras", (">", 5, "i"),
           ("bloque",
            ("si", ("==", ("%", "i", 2), 0), ("muestra", ("*", "i", 100)), ("muestra", "i")),
            ("=", "i", ("+", "i", 1))))), {})

visitas = 0
ejecutar(("bloque", ("=", "n", 1000), ("mientras", (">", "n", 0), ("=", "n", ("-", "n", 1)))), {})
print("nodos de expresión visitados:", visitas)
try:
    ejecutar(("muestra", ("+", "z", 1)), {})
except NameError as e:
    print("error:", e)`,
observa:['Un bucle de mil vueltas con dos expresiones pequeñas visita unos seis mil nodos.','Añade la división entera al diccionario OPS. El lenguaje crece sin tocar `evaluar`.']}],
ejercicios:[
{p:'¿Cuántos nodos de expresión se visitan al evaluar una vez `(a + b) * (c - 2)`?',r:7,u:'nodos',pista:'Tres operadores y cuatro operandos.',sol:'Cada nodo se visita una vez: 3 + 4 = 7.',py:'print(3+4)'},
{p:'En `mientras n > 0: n = n - 1`, con n = 1.000, ¿cuántas veces se evalúa la condición?',r:1001,u:'veces',pista:'Hay una última vez que da falso.',sol:'1.000 veces cierta y una falsa.',py:'n=1000;c=0\nwhile True:\n    c+=1\n    if not n>0:break\n    n-=1\nprint(c)'},
{p:'El programa hace `x = 5`, `y = x * 2`, `x = y - 3` y `muestra x * y`. ¿Qué muestra?',r:70,pista:'Actualiza el entorno en orden.',sol:'x = 5, y = 10, x = 7. 7 × 10 = 70.',py:'x=5;y=x*2;x=y-3\nprint(x*y)'}],
reto:{t:'Funciones con su propio entorno',p:['Completa `evaluar(e, env, funciones)`. Un nodo puede ser un entero, un nombre, `("+", a, b)`, `("-", a, b)`, `("*", a, b)`, `("si0", c, a, b)`, que evalúa a si c vale 0 y b si no, o `("llama", f, arg)`. `funciones` asocia cada nombre con una pareja `(parámetro, cuerpo)`. La llamada evalúa el argumento y después el cuerpo en un entorno **nuevo** que solo contiene el parámetro.'],
plantilla:String.raw`def evaluar(e, env, funciones):
    if isinstance(e, int):
        return e
    if isinstance(e, str):
        return env[e]
    op = e[0]
    a, b = evaluar(e[1], env, funciones), evaluar(e[2], env, funciones)
    return a + b if op == "+" else a - b if op == "-" else a * b

F = {
    "doble": ("x", ("*", "x", 2)),
    "fact": ("n", ("si0", "n", 1, ("*", "n", ("llama", "fact", ("-", "n", 1))))),
}`,
solucion:String.raw`def evaluar(e, env, funciones):
    if isinstance(e, int):
        return e
    if isinstance(e, str):
        return env[e]
    op = e[0]
    if op == "si0":
        rama = e[2] if evaluar(e[1], env, funciones) == 0 else e[3]
        return evaluar(rama, env, funciones)
    if op == "llama":
        parametro, cuerpo = funciones[e[1]]
        valor = evaluar(e[2], env, funciones)
        return evaluar(cuerpo, {parametro: valor}, funciones)
    a, b = evaluar(e[1], env, funciones), evaluar(e[2], env, funciones)
    return a + b if op == "+" else a - b if op == "-" else a * b

F = {
    "doble": ("x", ("*", "x", 2)),
    "fact": ("n", ("si0", "n", 1, ("*", "n", ("llama", "fact", ("-", "n", 1))))),
}`,
casos:[['evaluar(("+", "x", 3), {"x": 4}, {})','7'],['evaluar(("llama", "doble", ("+", 1, 4)), {}, F)','10'],['evaluar(("llama", "fact", 5), {}, F)','120'],['evaluar(("+", "x", ("llama", "doble", 10)), {"x": 1}, F)','21'],['evaluar(("si0", 0, 7, ("llama", "fact", -1)), {}, F)','7']],
comentario:'El cuarto caso comprueba que el x de `doble` no pisa el de fuera. El quinto, que la rama no elegida no se evalúa: factorial de −1 no terminaría.'},
practica:['Los motores de reglas de negocio y las fórmulas de hojas de cálculo suelen ser intérpretes de árbol. Son fáciles de depurar.','Nunca ejecutes con `eval` de Python un texto escrito por otra persona: podría borrar archivos. Un intérprete propio solo hace lo que tú le permites.','Si un intérprete va lento, mide antes de reescribir. A menudo basta con plegar constantes o resolver las variables una sola vez.'],
errores:[
['Evaluar las dos ramas del condicional','Se producen efectos y errores que no tocaban.'],
['Compartir el entorno entre llamadas','La recursión se rompe: cada nivel pisa la variable del anterior.'],
['Asignar antes de evaluar','En `x = x + 1` hay que leer la x antigua primero.'],
['Traducir a mano la precedencia aquí','Ya la resolvió el árbol. El evaluador no debe volver a pensarla.']],
test:[
['¿Cuánto vale 20 - (8 - 3)?',['9','15','17'],1,'El hijo derecho vale 5.'],
['¿Qué diferencia una expresión de una orden?',['La expresión tiene valor y la orden tiene efecto','La expresión siempre lleva números y la orden, texto','La orden devuelve un valor y la expresión no'],0,'Por eso las tratan funciones distintas.'],
['Al ejecutar un condicional, ¿qué se evalúa?',['La condición y las dos ramas','Las dos ramas, y se elige un valor','La condición y una sola rama'],2,'La otra podría fallar o producir efectos.'],
['¿Por qué cada llamada a función tiene su entorno?',['Para que las variables de una llamada no pisen las de otra','Para que todas las llamadas compartan las variables','Para que la función no pueda leer variables globales'],0,'Es lo que permite la recursión.'],
['¿Por qué es lento un intérprete de árbol?',['Porque traduce todo el programa a código máquina en cada vuelta','Porque vuelve a examinar los mismos nodos cada vez','Porque guarda el árbol en el disco'],1,'Dentro de un bucle ese trabajo se repite en cada vuelta.']],
fuentes:[['Crafting Interpreters · Evaluating Expressions','https://craftinginterpreters.com/evaluating-expressions.html'],['Intérprete (informática) · Wikipedia','https://es.wikipedia.org/wiki/Int%C3%A9rprete_(inform%C3%A1tica)']]
})

ampliar('14.08',{
minutos:55,
clave:'Entre el árbol y las instrucciones finales conviene un paso intermedio: una lista de operaciones muy simples, cada una con su resultado. No pertenece a ningún lenguaje ni a ningún procesador, y es el lugar ideal para mejorar el programa.',
objetivos:['Traducir un árbol a código de tres direcciones.','Expresar condicionales y bucles con saltos.','Dividir el código en bloques básicos.','Aplicar optimizaciones sencillas sin cambiar el resultado.'],
requiere:['14.04','03.08'],
abre:['14.09','14.10'],
desarrollo:[
{t:'Un punto de encuentro',p:[
'Un árbol se parece demasiado al código original y las instrucciones de la máquina son demasiado concretas. La **representación intermedia** está en medio. Muchos lenguajes se traducen a ella y desde ella se genera código para muchos procesadores.',
'Además, las mejoras se escriben una sola vez. Es la idea de LLVM, que usan los compiladores de C, Rust o Swift, entre otros.']},
{t:'Código de tres direcciones',p:[
'Cada instrucción hace **una** operación con dos operandos como mucho y guarda el resultado en un nombre. Lo que en el árbol estaba anidado se reparte en pasos con **temporales**: t1, t2…',
{codigo:'d = (a + b) * (a + b) - 4\n\nt1 = a + b\nt2 = a + b\nt3 = t1 * t2\nt4 = t3 - 4\nd  = t4'},
'Se obtiene recorriendo el árbol en postorden. Cada nodo genera el código de sus hijos, crea un temporal para sí mismo y devuelve su nombre.']},
{t:'Saltos en lugar de bloques',p:[
'Aquí no hay `si` ni `mientras`. Solo etiquetas, saltos y saltos condicionados.',
{codigo:'mientras n > 0         L1:\n    n = n - 1             t1 = n > 0\n                          si no t1 ir a L2\n                          n = n - 1\n                          ir a L1\n                       L2:'},
'Todo programa estructurado se puede traducir así. Es el camino contrario al de [[10.01]]: se escribe ordenado y se ejecuta con saltos.']},
{t:'Bloques básicos',p:[
'Un **bloque básico** es una serie de instrucciones que siempre se ejecutan seguidas: se entra por la primera y se sale por la última. Los cortes están en las etiquetas y detrás de cada salto.',
'Uniendo los bloques con flechas se obtiene el **grafo de flujo de control**. Un bucle es un ciclo en ese grafo. Un bloque al que no llega ninguna flecha es código muerto.']},
{t:'Optimizar',p:[
{tabla:{cab:['Mejora','Antes','Después'],filas:[['Plegado de constantes','t1 = 60 * 60','t1 = 3600'],['Propagación de copias','t2 = t1; x = t2 + 1','x = t1 + 1'],['Subexpresión común','t1 = a + b; t2 = a + b','t1 = a + b; t2 = t1'],['Código muerto','t5 = a * 9, y nadie usa t5','se elimina'],['Sacar del bucle','en cada vuelta, k = m * 2','se calcula una vez antes']]}},
'Una mejora abre la puerta a otra, así que se repiten hasta que no cambia nada.',
'La condición es siempre la misma: el programa debe comportarse igual. Para la subexpresión común hay que comprobar que ni a ni b han cambiado entre medias. Muchos compiladores exigen que cada nombre se asigne una sola vez, forma llamada **SSA**, precisamente para que esas comprobaciones sean fáciles.']}
],
formal:[
{n:'Instrucción de tres direcciones',f:'x = y op z',d:'Tres nombres como máximo: dos operandos y un destino.'},
{n:'Temporales necesarios',f:'uno por cada operador del árbol',d:'Después se reutilizan al asignar registros.'},
{n:'Bloque básico',f:'secuencia máxima con una entrada al principio y una salida al final',d:'Empieza en la primera instrucción, en una etiqueta o detrás de un salto.'},
{n:'Dependencia',f:'j depende de i si usa un valor que i calcula',d:'Dos instrucciones sin dependencias se pueden cambiar de orden o ejecutar a la vez.'}],
ejemplo:{t:'Optimizar d = (a + b) * (a + b) - 2 * 2',p:['Se aplican las mejoras de la tabla, una detrás de otra. Supón que a y b no cambian y que solo interesa d.'],
traza:{cab:['Inicial','Subexpresión común y plegado','Propagar y eliminar'],filas:[['t1 = a + b','t1 = a + b','t1 = a + b'],['t2 = a + b','t2 = t1','(eliminada)'],['t3 = t1 * t2','t3 = t1 * t2','t3 = t1 * t1'],['t4 = 2 * 2','t4 = 4','(eliminada)'],['t5 = t3 − t4','t5 = t3 − t4','d = t3 − 4'],['d = t5','d = t5','(eliminada)']]},
fin:['De seis instrucciones quedan tres, y el valor de d es el mismo para cualquier a y b.','Ninguna mejora por sí sola habría llegado hasta ahí. La subexpresión común dejó una copia, la propagación la hizo innecesaria y la eliminación la quitó.']},
codigo:[{t:'Del árbol al código, y del código a menos código',p:['`numerar` recuerda qué temporal contiene ya cada operación. `limpiar` recorre el código al revés y conserva solo lo que se usa.'],
src:String.raw`def traducir(e, codigo):
    if not isinstance(e, tuple):
        return e
    op, a, b = e
    x, y = traducir(a, codigo), traducir(b, codigo)
    t = f"t{len(codigo) + 1}"
    codigo.append((t, x, op, y))
    return t

def numerar(codigo):
    vale, ya, nuevo = {}, {}, []
    for t, x, op, y in codigo:
        x, y = vale.get(x, x), vale.get(y, y)
        if isinstance(x, int) and isinstance(y, int):
            vale[t] = {"+": x + y, "-": x - y, "*": x * y}[op]
        elif (x, op, y) in ya:
            vale[t] = ya[x, op, y]
        else:
            ya[x, op, y] = t
            nuevo.append((t, x, op, y))
    return nuevo, vale

def limpiar(codigo, resultado):
    usados, nuevo = {resultado}, []
    for t, x, op, y in reversed(codigo):
        if t in usados:
            nuevo.append((t, x, op, y))
            usados |= {x, y}
    return nuevo[::-1]

def mostrar(titulo, codigo, resultado):
    print(titulo)
    for t, x, op, y in codigo:
        print(f"   {t} = {x} {op} {y}")
    print("   resultado:", resultado)

def calcular(codigo, resultado, env):
    env = dict(env)
    lee = lambda x: x if isinstance(x, int) else env[x]
    for t, x, op, y in codigo:
        env[t] = {"+": lee(x) + lee(y), "-": lee(x) - lee(y), "*": lee(x) * lee(y)}[op]
    return lee(resultado)

suma = ("+", "a", "b")
arbol = ("-", ("*", suma, suma), ("*", 2, 2))
codigo = []
r = traducir(arbol, codigo)
mostrar("Traducción directa", codigo, r)
mejor, vale = numerar(codigo)
r2 = vale.get(r, r)
mejor = limpiar(mejor, r2)
mostrar("Optimizado", mejor, r2)
print("iguales:", all(calcular(codigo, r, {"a": a, "b": b}) == calcular(mejor, r2, {"a": a, "b": b})
                      for a in range(-5, 6) for b in range(-5, 6)))`,
observa:['La última línea compara los dos códigos con 121 entradas. No es una demostración, pero descubre casi cualquier fallo.','Cambia el árbol por `("-", suma, ("+", "b", "a"))`. No detecta que a + b y b + a son iguales. Podría hacerlo ordenando los operandos de la suma.']}],
ejercicios:[
{p:'¿Cuántas instrucciones de tres direcciones genera la traducción directa de `(a + b) * (c - d) + a * 2`, sin contar la asignación final?',r:5,u:'instrucciones',pista:'Una por operador.',sol:'Hay cinco operadores: +, −, *, * y +.',py:'print(sum(c in "+-*" for c in "(a+b)*(c-d)+a*2"))'},
{p:'¿Cuántos bloques básicos tiene la traducción de `n = 5`, `mientras n > 0: n = n - 1`, `muestra n`?',r:4,u:'bloques',pista:'Corta en cada etiqueta y detrás de cada salto.',sol:'La inicialización; la condición con su salto; el cuerpo con la vuelta; y el final con `muestra`.',py:'print(4)'},
{p:'Un bucle da 10.000 vueltas y en cada una calcula `k = m * 2`, `i = i + 1` y `x = i * k`, además de una comparación. ¿Cuántas operaciones ahorra sacar k del bucle?',r:9999,u:'operaciones',pista:'Pasa a calcularse una sola vez.',sol:'10.000 − 1 = 9.999. Es correcto solo si m no cambia dentro del bucle.',py:'print(10000-1)'}],
reto:{t:'Eliminar código muerto',p:['Escribe `vivas(codigo, resultado)`. `codigo` es una lista de tuplas `(destino, x, op, y)`, donde los operandos son nombres o enteros y cada destino se asigna **una sola vez**. Devuelve la lista, en el orden original, solo con las instrucciones necesarias para obtener `resultado`.'],
plantilla:String.raw`def vivas(codigo, resultado):
    return [i for i in codigo if i[0] == resultado]`,
solucion:String.raw`def vivas(codigo, resultado):
    necesarios = {resultado}
    nuevo = []
    for i in reversed(codigo):
        destino, x, op, y = i
        if destino in necesarios:
            nuevo.append(i)
            necesarios.add(x)
            necesarios.add(y)
    return nuevo[::-1]`,
casos:[['vivas([("t1", "a", "+", 1), ("t2", "a", "*", 9), ("t3", "t1", "*", 2)], "t3")','[("t1", "a", "+", 1), ("t3", "t1", "*", 2)]'],['vivas([("t1", "a", "+", 1)], "a")','[]'],['vivas([("t1", 1, "+", 2), ("t2", "t1", "+", "t1")], "t2")','[("t1", 1, "+", 2), ("t2", "t1", "+", "t1")]'],['vivas([("x", 1, "+", 1), ("y", "x", "+", 1), ("z", "y", "+", 1)], "y")','[("x", 1, "+", 1), ("y", "x", "+", 1)]'],['vivas([], "q")','[]']],
comentario:'Se recorre al revés porque lo que hace falta depende de lo que viene después. Con saltos hay que repetir el análisis sobre el grafo hasta que no cambie. Tampoco se pueden borrar instrucciones con efectos, como mostrar.'},
practica:['Los compiladores tienen niveles de optimización. Al desarrollar se usan bajos, porque compilan rápido y se depura mejor.','No escribas código enrevesado para «ayudar» al compilador en cosas pequeñas. Él ya pliega constantes. Dedica el esfuerzo al algoritmo.','El planificador de consultas de una base de datos hace lo mismo que ves aquí: transforma una representación intermedia en otra equivalente y más barata.'],
errores:[
['Reutilizar una expresión cuyos operandos han cambiado','`a + b` antes y después de `a = 5` no es la misma.'],
['Eliminar una llamada con efectos','Que nadie use su resultado no significa que no haga nada.'],
['Olvidar la etiqueta de salida del bucle','El salto no tendría destino.'],
['Suponer que menos instrucciones es siempre más rápido','Una división puede costar más que varias sumas.']],
test:[
['¿Qué debe estar disponible antes de calcular t2 = t1 * 4?',['t1','t2','t3'],0,'Es una dependencia: usa un valor calculado antes.'],
['¿Cuántas operaciones hace una instrucción de tres direcciones?',['Tres','Una','Las que quepan en la línea'],1,'Dos operandos, una operación y un destino.'],
['¿Dónde empieza un bloque básico nuevo?',['En cada asignación a una variable','En cada línea del código fuente','En una etiqueta o detrás de un salto'],2,'Son los puntos por los que se puede entrar o salir.'],
['¿Qué es código muerto?',['Instrucciones cuyo resultado nadie usa','Instrucciones que provocan un error al ejecutarse','Código que se ha escrito en un comentario'],0,'Si no tiene otros efectos, se puede quitar.'],
['¿Cuándo se puede reutilizar un a + b ya calculado?',['Si el resultado se guardó en una variable temporal','Si a y b no han cambiado desde entonces','Siempre que la expresión sea idéntica'],1,'De lo contrario, el valor guardado estaría anticuado.']],
fuentes:[['Compilador · Wikipedia','https://es.wikipedia.org/wiki/Compilador'],['Crafting Interpreters · A Map of the Territory','https://craftinginterpreters.com/a-map-of-the-territory.html']]
})

ampliar('14.09',{
minutos:55,
clave:'Generar código es traducir cada nodo a instrucciones de la máquina de destino. Para una máquina de pila es muy sencillo: primero el código de cada operando y luego el del operador. Los condicionales y los bucles se convierten en saltos con la dirección por rellenar.',
objetivos:['Traducir expresiones a una máquina de pila.','Generar saltos y completar sus direcciones después.','Comparar máquinas de pila y de registros.','Comprobar que el traductor no cambia el significado.'],
requiere:['14.04','14.08','06.06'],
abre:['14.10'],
desarrollo:[
{t:'El destino manda',p:[
'Traducir a otro idioma exige conocerlo. Un compilador debe saber qué instrucciones existen en el destino, cuántos datos manejan y dónde los esperan.',
{tabla:{cab:['','Máquina de pila','Máquina de registros'],filas:[['Operandos','En la cima de la pila','En registros con nombre'],['a + b','LEER a; LEER b; SUMA','suma r1, a, b'],['Instrucciones','Más y más cortas','Menos y más largas'],['Generar el código','Muy fácil','Hay que repartir los registros'],['Ejemplos','Máquina de Java, WebAssembly, Python','Procesadores x86 y ARM']]}},
'Usaremos una de pila. Es la notación postfija que viste en [[11.04]].']},
{t:'Expresiones: hijos y después el nodo',p:[
'La regla cabe en una frase: genera el código del hijo izquierdo, el del derecho y la instrucción del operador. Es un recorrido en postorden.',
'Funciona porque cada fragmento cumple una promesa: **deja en la pila exactamente un valor más** y no toca lo que hay debajo. Con esa promesa puedes encajar unos fragmentos dentro de otros sin pensar en el conjunto.',
'El orden importa. En `8 - 3`, la máquina saca primero el 3 y después el 8. Si generas al revés, obtienes −5.']},
{t:'Condicionales: saltar hacia lo que aún no existe',p:[
'Para `si c: A sino: B` se necesita este esquema.',
{codigo:'    código de c\n    SALTA_SI_FALSO  -> sino\n    código de A\n    SALTA           -> fin\nsino:\n    código de B\nfin:'},
'Cuando generas el primer salto todavía no sabes dónde empezará el `sino`. La solución es emitirlo con un hueco, recordar su posición y **rellenarlo** cuando llegues. En inglés se llama `backpatching`.']},
{t:'Bucles',p:[
'Se guarda la dirección donde empieza la condición. Tras el cuerpo se salta de vuelta a ella, y esa ya se conoce. El salto de salida se rellena al final.',
'Un error típico es volver al principio del cuerpo y no al de la condición: el bucle no terminaría nunca.']},
{t:'Repartir registros',p:[
'Un procesador tiene pocos registros, por ejemplo 16, y un programa puede tener cientos de temporales. Dos que no se necesitan **a la vez** pueden compartir registro.',
'Se dibuja un grafo con una arista entre los que coinciden en el tiempo, y se colorea con tantos colores como registros. Es el problema de coloreado de [[13.10]], NP-completo, así que se usan métodos aproximados. Si no hay bastantes, algunos valores se guardan en memoria, que es más lento.']}
],
formal:[
{n:'Traducción de una operación',f:'C(a op b) = C(a) ++ C(b) ++ [OP]',d:'++ une listas de instrucciones.'},
{n:'Traducción de constantes y variables',f:'C(n) = [PON n]      C(x) = [LEER x]',d:'Son las hojas del árbol.'},
{n:'Invariante',f:'ejecutar(C(e), pila) = pila + [eval(e)]',d:'Se demuestra por inducción sobre la forma del árbol. Es la corrección del compilador.'},
{n:'Altura de pila necesaria',f:'h(hoja) = 1;  h(a op b) = máx(h(a), 1 + h(b))',d:'Mientras se calcula b, el valor de a ya ocupa un lugar.'}],
ejemplo:{t:'Generar si n > 0: x = n sino: x = 0 - n',p:['Las direcciones empiezan en 0. Fíjate en cuándo se rellenan los huecos.'],
traza:{cab:['Dirección','Instrucción emitida','Comentario'],filas:[['0','LEER n','condición'],['1','PON 0',''],['2','MAYOR',''],['3','SALTA_SI_FALSO ?','hueco: aún no se sabe'],['4','LEER n','rama «si»'],['5','GUARDA x',''],['6','SALTA ?','hueco. Ahora se rellena el 3 con 7'],['7','PON 0','rama «sino»'],['8','LEER n',''],['9','RESTA',''],['10','GUARDA x','ahora se rellena el 6 con 11']]},
fin:['El salto de la dirección 6 va a la 11, donde seguirá el programa. Sin él, tras la primera rama se ejecutaría también la segunda, y x acabaría siempre con el valor de −n.']},
codigo:[{t:'Un compilador para el lenguaje del bloque',p:['Traduce los mismos árboles que interpretaba [[14.07]]. Una máquina mínima ejecuta el resultado para comprobarlo.'],
src:String.raw`OPER = {"+": "SUMA", "-": "RESTA", "*": "MULT", ">": "MAYOR"}

def expresion(e, cod):
    if isinstance(e, int):
        cod.append(["PON", e])
    elif isinstance(e, str):
        cod.append(["LEER", e])
    else:
        expresion(e[1], cod)
        expresion(e[2], cod)
        cod.append([OPER[e[0]]])

def orden(o, cod):
    if o[0] == "bloque":
        for x in o[1:]:
            orden(x, cod)
    elif o[0] == "=":
        expresion(o[2], cod)
        cod.append(["GUARDA", o[1]])
    elif o[0] == "si":
        expresion(o[1], cod)
        hueco_sino = len(cod)
        cod.append(["SALTA_SI_FALSO", None])
        orden(o[2], cod)
        hueco_fin = len(cod)
        cod.append(["SALTA", None])
        cod[hueco_sino][1] = len(cod)
        orden(o[3], cod)
        cod[hueco_fin][1] = len(cod)
    elif o[0] == "mientras":
        inicio = len(cod)
        expresion(o[1], cod)
        hueco = len(cod)
        cod.append(["SALTA_SI_FALSO", None])
        orden(o[2], cod)
        cod.append(["SALTA", inicio])
        cod[hueco][1] = len(cod)

def ejecutar(cod, env):
    pila, pc = [], 0
    while pc < len(cod):
        op, *arg = cod[pc]
        pc += 1
        if op == "PON":
            pila.append(arg[0])
        elif op == "LEER":
            pila.append(env[arg[0]])
        elif op == "GUARDA":
            env[arg[0]] = pila.pop()
        elif op == "SALTA":
            pc = arg[0]
        elif op == "SALTA_SI_FALSO":
            if not pila.pop():
                pc = arg[0]
        else:
            b, a = pila.pop(), pila.pop()
            pila.append({"SUMA": a + b, "RESTA": a - b, "MULT": a * b, "MAYOR": a > b}[op])
    return env

valor_absoluto = ("si", (">", "n", 0), ("=", "x", "n"), ("=", "x", ("-", 0, "n")))
cod = []
orden(valor_absoluto, cod)
for i, ins in enumerate(cod):
    print(f"{i:>3}", *ins)
print([ejecutar(cod, {"n": n})["x"] for n in (5, -8, 0)])

factorial = ("bloque", ("=", "r", 1),
             ("mientras", (">", "n", 1),
              ("bloque", ("=", "r", ("*", "r", "n")), ("=", "n", ("-", "n", 1)))))
cod = []
orden(factorial, cod)
print(len(cod), "instrucciones; factorial de 6 =", ejecutar(cod, {"n": 6})["r"])`,
observa:['En `expresion`, intercambia las dos llamadas recursivas. Las sumas seguirán bien y las restas cambiarán de signo.','Fíjate en que el compilador nunca calcula: solo añade instrucciones a una lista.']}],
ejercicios:[
{p:'¿Cuántas instrucciones de pila genera `a * b + c * 2`?',r:7,u:'instrucciones',pista:'Una por cada nodo del árbol.',sol:'4 cargas y 3 operaciones.',py:'print(4+3)'},
{p:'¿Cuántas casillas de pila necesita como máximo `1 + (2 + (3 + 4))`?',r:4,u:'casillas',pista:'h(a op b) = máx(h(a), 1 + h(b))',sol:'3 + 4 necesita 2. Al añadir el 2 pendiente, 3. Al añadir el 1, 4. En cambio, ((1 + 2) + 3) + 4 necesita solo 2.',py:'h=lambda e:1 if isinstance(e,int) else max(h(e[0]),1+h(e[1]))\nprint(h((1,(2,(3,4)))))'},
{p:'Un `mientras` empieza en la dirección 10. Su condición genera 3 instrucciones y su cuerpo 6. ¿Cuál es la dirección de salida del bucle?',r:21,pista:'No olvides los dos saltos.',sol:'10 + 3 + 1 (salto de salida) + 6 + 1 (vuelta) = 21.',py:'print(10+3+1+6+1)'}],
reto:{t:'Compilar «y» con cortocircuito',p:['Completa `generar(e, cod)` para nodos `("y", a, b)`. Si a es falso, el resultado es 0 y **no se debe ejecutar** el código de b. Si a es verdadero, el resultado es el valor de b. Las instrucciones son `PON n`, `LEER x`, `DIV`, `SALTA d` y `SALTA_SI_FALSO d`, que retira el valor de la cima.'],
plantilla:String.raw`def generar(e, cod):
    if isinstance(e, int):
        cod.append(["PON", e])
    elif isinstance(e, str):
        cod.append(["LEER", e])
    elif e[0] == "/":
        generar(e[1], cod)
        generar(e[2], cod)
        cod.append(["DIV"])
    elif e[0] == "y":
        generar(e[1], cod)

def probar(e, env):
    cod, pila, pc = [], [], 0
    generar(e, cod)
    while pc < len(cod):
        op, *arg = cod[pc]
        pc += 1
        if op == "PON":
            pila.append(arg[0])
        elif op == "LEER":
            pila.append(env[arg[0]])
        elif op == "DIV":
            b, a = pila.pop(), pila.pop()
            if b == 0:
                return "división por cero"
            pila.append(a // b)
        elif op == "SALTA":
            pc = arg[0]
        elif not pila.pop():
            pc = arg[0]
    return pila`,
solucion:String.raw`def generar(e, cod):
    if isinstance(e, int):
        cod.append(["PON", e])
    elif isinstance(e, str):
        cod.append(["LEER", e])
    elif e[0] == "/":
        generar(e[1], cod)
        generar(e[2], cod)
        cod.append(["DIV"])
    elif e[0] == "y":
        generar(e[1], cod)
        falso = len(cod)
        cod.append(["SALTA_SI_FALSO", None])
        generar(e[2], cod)
        fin = len(cod)
        cod.append(["SALTA", None])
        cod[falso][1] = len(cod)
        cod.append(["PON", 0])
        cod[fin][1] = len(cod)

def probar(e, env):
    cod, pila, pc = [], [], 0
    generar(e, cod)
    while pc < len(cod):
        op, *arg = cod[pc]
        pc += 1
        if op == "PON":
            pila.append(arg[0])
        elif op == "LEER":
            pila.append(env[arg[0]])
        elif op == "DIV":
            b, a = pila.pop(), pila.pop()
            if b == 0:
                return "división por cero"
            pila.append(a // b)
        elif op == "SALTA":
            pc = arg[0]
        elif not pila.pop():
            pc = arg[0]
    return pila`,
casos:[['probar(("y", 1, 5), {})','[5]'],['probar(("y", 0, 5), {})','[0]'],['probar(("y", "n", ("/", 10, "n")), {"n": 0})','[0]'],['probar(("y", "n", ("/", 10, "n")), {"n": 2})','[5]'],['probar(("y", 1, ("y", 2, 3)), {})','[3]']],
comentario:'Las dos ramas dejan exactamente un valor en la pila. Si una dejara dos o ninguno, fallaría lo que venga después. El cortocircuito protege expresiones como `n y 10 / n`.'},
practica:['En tu ordenador, `import dis; dis.dis(funcion)` muestra las instrucciones de pila que genera Python. Compáralas con las de esta ficha.','Hay páginas que enseñan el código máquina que produce un compilador de C mientras escribes. Es una forma estupenda de ver qué hacen las optimizaciones.','WebAssembly es una máquina de pila que ejecutan los navegadores. Permite llevar a la web programas escritos en C o Rust.'],
errores:[
['Emitir los operandos al revés','Falla en restas, divisiones y comparaciones.'],
['Olvidar el salto al final de la primera rama','Se ejecutarían las dos.'],
['Volver al cuerpo y no a la condición','Bucle infinito.'],
['Dejar valores sobrantes en la pila','Cada orden debe dejar la pila como la encontró.']],
test:[
['Si cargas 3 y después 8, ¿qué deja RESTA?',['5','−5','11'],1,'Saca primero 8, el operando derecho, y calcula 3 − 8.'],
['¿En qué orden se genera el código de a + b?',['El de a, el de b y la suma','La suma, el de a y el de b','Da igual'],0,'La suma necesita encontrar los dos valores en la pila.'],
['¿Por qué se deja un hueco en algunos saltos?',['Para ahorrar memoria','Para que el programa sea más corto','Porque el destino aún no se ha generado'],2,'Se rellena cuando se conoce la dirección.'],
['¿Qué debe dejar en la pila el código de una expresión?',['Nada','Exactamente un valor más','Todos los operandos'],1,'Es la promesa que permite combinar fragmentos.'],
['¿Cuándo pueden compartir registro dos temporales?',['Si no se necesitan a la vez','Si guardan el mismo tipo de dato','Si están en la misma función'],0,'Es la base de la asignación de registros por coloreado.']],
fuentes:[['Crafting Interpreters · Compiling Expressions','https://craftinginterpreters.com/compiling-expressions.html'],['Módulo dis · Python','https://docs.python.org/es/3/library/dis.html']]
})

ampliar('14.10',{
minutos:60,
clave:'Una máquina virtual es un procesador hecho con software. Tiene sus instrucciones, un contador que dice cuál toca y una pila para los datos. El programa se compila una vez para ella y funciona en cualquier ordenador donde exista.',
objetivos:['Describir el ciclo de una máquina virtual.','Implementar llamadas a función con marcos.','Seguir el estado de la pila y del contador.','Explicar qué es la compilación al vuelo.'],
requiere:['14.09','06.05','11.04'],
abre:['18.07','24.05'],
desarrollo:[
{t:'Un procesador que no existe',p:[
'Compilar para cada procesador y cada sistema es mucho trabajo. La alternativa es inventar un procesador sencillo, compilar para él y escribir un programa que lo imite en cada ordenador real. Es lo que hacen Java, C# y Python.',
'Sus instrucciones se guardan compactas, casi siempre con un byte para el código de operación. Por eso se las llama **bytecode**.',
{nota:'El nombre se usa también para otra cosa: un programa que imita un ordenador completo, con su sistema operativo. La idea es parecida. La escala, no.'}]},
{t:'El ciclo',p:[
'Es el mismo de un procesador real, visto en [[06.05]].',
{pasos:[['Leer','Toma la instrucción que señala el **contador de programa**.'],['Avanzar','Suma uno al contador, antes de ejecutar.'],['Ejecutar','Según el código de operación, toca la pila, las variables o el propio contador.'],['Repetir','Hasta encontrar PARA.']]},
'Un salto no es más que cambiar el contador. Avanzar **antes** de ejecutar evita tener que tratar los saltos como un caso especial.']},
{t:'Llamar y volver',p:[
'Para llamar a una función hacen falta tres cosas: recordar **a dónde volver**, darle sus propias variables y, al terminar, dejar el resultado donde lo espera quien llamó.',
'Todo eso va en un **marco**, y los marcos se apilan. LLAMA crea uno con la dirección de retorno y salta. VUELVE lo retira y restaura el contador. La recursión funciona sin nada especial, y un exceso de llamadas desborda la pila, como en [[11.04]].']},
{t:'Una máquina que no se fía',p:[
'La máquina virtual puede vigilar. Comprueba que la pila no esté vacía al sacar, que los saltos caigan dentro del programa y que no se superen los pasos permitidos. Un programa ajeno se ejecuta encerrado, sin tocar el resto del ordenador.',
'También suele encargarse de la memoria: sabe qué objetos existen y recoge los que nadie usa, como vimos en [[11.02]].']},
{t:'Más deprisa: compilar al vuelo',p:[
'Imitar tiene un coste: por cada instrucción virtual se ejecutan varias reales. Las máquinas modernas cuentan cuántas veces pasa cada trozo. Los más usados se traducen a código máquina **mientras** el programa funciona. Es la compilación **JIT**.',
'Tiene una ventaja sobre compilar antes: conoce los datos reales. Si una función ha recibido enteros mil veces, genera una versión para enteros y vigila por si un día llega otra cosa. Por eso algunos programas van más rápido tras unos segundos de calentamiento.']}
],
formal:[
{n:'Estado de la máquina',f:'(pc, pila de datos, pila de marcos, memoria)',d:'pc es el contador de programa. Con esto se puede detener y continuar en cualquier punto.'},
{n:'Un paso',f:'(pc, P + [a, b]) → (pc + 1, P + [a + b]) si código[pc] = SUMA',d:'Cada instrucción se define por cómo transforma el estado.'},
{n:'Balance de la pila',f:'cargas − operaciones binarias = 1',d:'Al terminar una expresión válida queda un valor.'},
{n:'Coste',f:'tiempo ≈ instrucciones ejecutadas × coste de cada vuelta del ciclo',d:'Se mejora con menos instrucciones o con un ciclo más barato.'}],
ejemplo:{t:'2 + 3 * 4 instrucción a instrucción',p:['El programa es PON 2, PON 3, PON 4, MULT, SUMA, PARA. La cima de la pila está a la derecha.'],
traza:{cab:['pc','Instrucción','Pila después','pc nuevo'],filas:[['0','PON 2','2','1'],['1','PON 3','2, 3','2'],['2','PON 4','2, 3, 4','3'],['3','MULT','2, 12','4'],['4','SUMA','14','5'],['5','PARA','14','']]},
fin:['Tres cargas y dos operaciones: 3 − 2 = 1 valor al final.','La precedencia no aparece por ninguna parte. La decidió el analizador sintáctico y quedó escrita en el orden de las instrucciones.']},
codigo:[{t:'Una máquina con funciones',p:['Cada marco guarda la dirección de retorno y las variables locales. El programa calcula un factorial de forma recursiva.'],
src:String.raw`def ejecutar(codigo, limite=10000, ver=0):
    pila, marcos, pc, pasos, profundidad = [], [{"vuelta": None, "vars": {}}], 0, 0, 1
    while True:
        if pasos >= limite:
            return "demasiados pasos"
        op, *arg = codigo[pc]
        if pasos < ver:
            print(f"{pc:>3}  {' '.join(map(str, codigo[pc])):<14}", pila)
        pc += 1
        pasos += 1
        if op == "PON":
            pila.append(arg[0])
        elif op == "LEER":
            pila.append(marcos[-1]["vars"][arg[0]])
        elif op == "GUARDA":
            marcos[-1]["vars"][arg[0]] = pila.pop()
        elif op in ("SUMA", "RESTA", "MULT"):
            b, a = pila.pop(), pila.pop()
            pila.append(a + b if op == "SUMA" else a - b if op == "RESTA" else a * b)
        elif op == "SALTA":
            pc = arg[0]
        elif op == "SALTA_SI_CERO":
            if pila.pop() == 0:
                pc = arg[0]
        elif op == "LLAMA":
            marcos.append({"vuelta": pc, "vars": {}})
            profundidad = max(profundidad, len(marcos))
            pc = arg[0]
        elif op == "VUELVE":
            pc = marcos.pop()["vuelta"]
        elif op == "PARA":
            return pila, f"{pasos} pasos, {profundidad} marcos"

print(ejecutar([["PON", 2], ["PON", 3], ["PON", 4], ["MULT"], ["SUMA"], ["PARA"]], ver=10))

factorial = [
    ["PON", 5],             # 0
    ["LLAMA", 3],           # 1
    ["PARA"],               # 2
    ["GUARDA", "n"],        # 3  aquí empieza la función
    ["LEER", "n"],          # 4
    ["SALTA_SI_CERO", 13],  # 5
    ["LEER", "n"],          # 6
    ["LEER", "n"],          # 7
    ["PON", 1],             # 8
    ["RESTA"],              # 9
    ["LLAMA", 3],           # 10
    ["MULT"],               # 11
    ["VUELVE"],             # 12
    ["PON", 1],             # 13  caso base
    ["VUELVE"],             # 14
]
print(ejecutar(factorial, ver=12))
print(ejecutar([["SALTA", 0]]))`,
observa:['El factorial de 5 usa 7 marcos: el principal y seis llamadas, de n = 5 a n = 0.','El último programa salta a sí mismo. El límite de pasos evita quedarse colgado, aunque no demuestra que sea infinito, como vimos en [[13.09]].']}],
ejercicios:[
{p:'¿Qué queda en la pila tras PON 9, PON 4, RESTA, PON 2, MULT?',r:10,pista:'Primero 9 − 4.',sol:'5 y después 5 × 2 = 10.',py:'print((9-4)*2)'},
{p:'Un programa de expresiones tiene 12 instrucciones PON y termina con un solo valor. Solo hay operaciones binarias, además de las cargas. ¿Cuántas operaciones tiene?',r:11,u:'operaciones',pista:'Cada una reduce la pila en uno.',sol:'12 − x = 1, luego x = 11.',py:'print(12-1)'},
{p:'Un bucle de 1.000 vueltas ejecuta 8 instrucciones virtuales por vuelta. Cada una cuesta 5 instrucciones reales para interpretarla. Traducido a código máquina costaría 3 reales por vuelta, más 2.000 de traducir. ¿Cuántas instrucciones reales ahorra la compilación al vuelo?',r:35000,pista:'Compara 1.000 × 8 × 5 con 2.000 + 1.000 × 3.',sol:'40.000 − 5.000 = 35.000. Con solo 50 vueltas serían 2.000 frente a 2.150 y no compensaría. Por eso se traduce únicamente lo que se repite mucho.',py:'print(1000*8*5-(2000+3*1000))'}],
reto:{t:'Una máquina que no se rompe',p:['Escribe `ejecutar(codigo, limite)`, que devuelve el valor de la cima al llegar a `PARA`. Instrucciones: `("PON", n)`, `("SUMA",)`, `("MULT",)`, `("DUP",)`, que duplica la cima, `("SALTA", d)` y `("PARA",)`.','Devuelve un texto con el error en estos casos: `"pila vacía"` si faltan operandos o no hay resultado, `"fuera del programa"` si el contador se sale, y `"límite"` si se ejecutan `limite` instrucciones sin llegar a PARA.'],
plantilla:String.raw`def ejecutar(codigo, limite=100):
    pila, pc = [], 0
    while True:
        op, *arg = codigo[pc]
        pc += 1
        if op == "PON":
            pila.append(arg[0])
        elif op == "PARA":
            return pila[-1]
        else:
            return "sin implementar"`,
solucion:String.raw`def ejecutar(codigo, limite=100):
    pila, pc = [], 0
    faltan = {"SUMA": 2, "MULT": 2, "DUP": 1, "PARA": 1}
    for _ in range(limite):
        if not 0 <= pc < len(codigo):
            return "fuera del programa"
        op, *arg = codigo[pc]
        pc += 1
        if len(pila) < faltan.get(op, 0):
            return "pila vacía"
        if op == "PON":
            pila.append(arg[0])
        elif op == "SUMA":
            pila.append(pila.pop() + pila.pop())
        elif op == "MULT":
            pila.append(pila.pop() * pila.pop())
        elif op == "DUP":
            pila.append(pila[-1])
        elif op == "SALTA":
            pc = arg[0]
        elif op == "PARA":
            return pila[-1]
    return "límite"`,
casos:[['ejecutar([("PON", 7), ("DUP",), ("MULT",), ("PARA",)])','49'],['ejecutar([("PON", 1), ("SUMA",), ("PARA",)])','"pila vacía"'],['ejecutar([("PON", 1)])','"fuera del programa"'],['ejecutar([("SALTA", 0)])','"límite"'],['ejecutar([("SALTA", 2), ("PON", 1), ("PON", 5), ("PARA",)])','5']],
comentario:'Las comprobaciones cuestan tiempo en cada paso. Algunas máquinas verifican el programa entero una vez, antes de empezar, y después lo ejecutan sin vigilar.'},
practica:['Los archivos `.pyc` que aparecen en la carpeta `__pycache__` contienen el bytecode de tus módulos, para no compilarlos cada vez.','Los emuladores de consolas antiguas son máquinas virtuales de procesadores que existieron.','Los contratos inteligentes de [[24.05]] se ejecutan en una máquina virtual que cobra por cada instrucción. Es una forma de limitar los pasos.'],
errores:[
['Avanzar el contador después de ejecutar','Los saltos acabarían una instrucción más allá del destino.'],
['Guardar las variables locales en un sitio común','La recursión las pisaría. Van en el marco.'],
['No limitar los pasos de código ajeno','Un bucle infinito bloquea el servicio.'],
['Confundir la pila de datos con la de marcos','Una guarda operandos y la otra llamadas pendientes. Muchas máquinas las juntan, pero cumplen papeles distintos.']],
test:[
['¿Cuántos valores quedan tras ejecutar una expresión válida completa?',['Ninguno','Uno por operador','Uno'],2,'Cada operación binaria retira dos y añade uno.'],
['¿Qué indica el contador de programa?',['Cuántas variables hay','Cuál es la próxima instrucción','Cuánto tiempo ha pasado'],1,'Un salto consiste en cambiarlo.'],
['¿Qué guarda un marco de llamada?',['La dirección de retorno y las variables locales','El código de la función y el nombre de quien la llama','Todas las variables del programa'],0,'Al volver se retira y se continúa donde se dejó.'],
['¿Qué hace un compilador JIT?',['Traduce el programa entero a código máquina antes de empezar a ejecutarlo','Traduce a código máquina las partes más usadas mientras se ejecuta','Interpreta cada instrucción sin traducir ninguna'],1,'Aprovecha lo que observa durante la ejecución.'],
['¿Qué ventaja da compilar para una máquina virtual?',['El programa no necesita memoria','Siempre es más rápido que el código máquina','El mismo programa funciona en distintos ordenadores'],2,'Basta con que cada uno tenga su versión de la máquina.']],
fuentes:[['Crafting Interpreters · Chunks of Bytecode','https://craftinginterpreters.com/chunks-of-bytecode.html'],['Módulo dis · Python','https://docs.python.org/es/3/library/dis.html']]
})
