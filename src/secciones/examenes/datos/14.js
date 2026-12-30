dato('14',{
test:[
['14.01','Un lenguaje nuevo permite escribir `a < b < c`. ¿Qué hay que decidir además de su sintaxis?',['Su significado: dos comparaciones o comparar un booleano','Los nombres que pueden tener las variables','El número máximo de caracteres por línea','El color con que lo muestra el editor'],'En Python equivale a `a < b and b < c`. En C se compara el resultado de la primera con c. La misma forma tiene semánticas distintas.'],
['14.01','Hay 5 lenguajes y 4 procesadores. ¿Cuántas piezas ahorra una representación intermedia común frente a un compilador por pareja?',['11','9','20','1'],'Sin ella hacen falta 5 · 4 = 20. Con ella, 5 entradas y 4 salidas, que son 9.'],
['14.02','¿Cuántos tokens produce `x1=3.5*(y+2)` sin contar el final?',['9','10','12','7'],'x1, =, 3.5, *, (, y, +, 2 y ). El número decimal y el nombre son un token cada uno.'],
['14.02','Un analizador léxico lee `iffy` como la palabra reservada `if` y el nombre `fy`. ¿Qué regla incumple?',['Tomar siempre la coincidencia más larga','Dar prioridad a las palabras reservadas','Descartar los espacios','Guardar la posición de cada token'],'El nombre completo tiene 4 letras y gana a `if`. La prioridad solo decide cuando las longitudes empatan.'],
['14.03','En la gramática `E → T (("+"|"-") T)*`, ¿qué estructura se usa en un analizador descendente para la parte repetida?',['Un bucle que combina con lo acumulado','Una llamada a E al principio','Una pila explícita de paréntesis','Un retroceso al inicio de la entrada'],'Con el bucle, `8 - 3 - 2` se agrupa por la izquierda. Llamar a E al principio daría recursión infinita.'],
['14.03','Un compilador muestra 40 errores y solo faltaba un punto y coma. ¿Qué técnica reduce esa cascada?',['Saltar hasta un punto seguro y seguir','Parar tras leer cada token','Volver a leer el archivo desde el principio','Quitar las posiciones de los mensajes'],'La recuperación avanza hasta un `;` o una llave, donde el analizador vuelve a saber en qué punto está.'],
['14.04','Un recorrido del árbol cambia `x * 1` por `x` y `x + 0` por `x`. ¿En qué orden conviene visitar los nodos?',['Primero los hijos y después el padre','Primero el padre y después los hijos','De izquierda a derecha en el texto','Por niveles desde la raíz'],'En `(x + 0) * 1`, simplificar antes el interior permite que el exterior vea ya `x * 1`.'],
['14.04','¿Qué herramienta de uso diario trabaja sobre el árbol y no sobre el texto?',['Un formateador que reescribe el código con el mismo significado','Un buscador de palabras en archivos','Un contador de líneas','Un programa que comprime archivos'],'El formateador analiza el programa y lo vuelve a escribir desde su estructura.'],
['14.05',['¿Qué muestra este programa en Python?',{codigo:'x = 1\ndef f():\n    print(x)\n    x = 2\nf()'}],['Un error, porque x es local en toda la función','1','2','1 y después 2'],'La asignación hace que x sea local en todo el cuerpo, también antes de la línea que la asigna.'],
['14.05',['¿Qué muestra?',{codigo:'fs = []\nfor i in range(3):\n    fs.append(lambda: i)\nprint([f() for f in fs])'}],['[2, 2, 2]','[0, 1, 2]','[3, 3, 3]','Un error'],'Las tres funciones leen la misma variable i cuando se las llama, y entonces vale 2. Con `lambda i=i: i` se guarda el valor.'],
['14.06','Un comprobador estático rechaza `if False: x = "a" + 1`. ¿Por qué, si nunca se ejecuta?',['Porque comprueba el texto y no qué ramas se recorren','Porque `False` no es un tipo válido','Porque el error ocurriría igualmente','Porque las constantes no se admiten en condiciones'],'La comprobación es conservadora. Rechaza algunos programas que irían bien a cambio de garantías sobre los aceptados.'],
['14.06','¿Qué tipo infiere un compilador para `f` en `f(x) = x + 1`, si `+` solo acepta enteros?',['De entero a entero','De cualquier tipo a entero','De entero a cualquier tipo','No lo puede saber sin anotaciones'],'Como 1 y x se suman, x tiene que ser entero y el resultado también.'],
['14.07','El operador `and` de tu intérprete evalúa siempre los dos lados. ¿Qué programa deja de funcionar?',['`i < len(v) and v[i] > 0`','`a > 0 and b > 0`','`True and True`','`not (a and b)`'],'Con i fuera de rango, `v[i]` falla aunque la primera parte ya sea falsa. Por eso existe el cortocircuito.'],
['14.07','¿Cómo implementa un intérprete de árbol la orden `return` dentro de tres bucles anidados?',['Con una excepción interna que captura la llamada','Terminando el intérprete completo','Borrando los nodos que faltan','Poniendo las condiciones a falso en la tabla'],'Hay que abandonar varios niveles de recorrido de golpe. Otra opción es devolver una señal en cada nivel.'],
['14.08',['¿Qué queda tras propagar constantes y plegar?',{codigo:'t1 = 4\nt2 = t1 * 2\nt3 = x + t2'}],['`t3 = x + 8`','`t3 = x + t1`','`t3 = 12`','`t2 = 8` y `t3 = 8`'],'t1 y t2 pasan a ser constantes y su cálculo queda como código muerto.'],
['14.08','Sacas de un bucle el cálculo `a * b`. ¿Qué condición lo hace correcto?',['Que ni a ni b cambien dentro del bucle','Que el bucle tenga más de una vuelta','Que a y b sean positivos','Que el resultado se use al final'],'Es un cálculo invariante. Si además pudiera fallar, habría que cuidar el caso de cero vueltas.'],
['14.09','¿Qué instrucciones de pila calculan `a - b * c`?',['a, b, c, MUL, RESTA','a, b, RESTA, c, MUL','b, c, MUL, a, RESTA','a, b, c, RESTA, MUL'],'Se generan los hijos en orden y después el operador. La tercera opción calcularía b · c − a.'],
['14.09','Un bloque tiene 6 valores vivos a la vez y el procesador 4 registros libres. ¿Qué hace el compilador?',['Guarda al menos dos en memoria','Usa solo cuatro y descarta dos','Divide el programa en dos procesos','Reduce la precisión de los valores'],'Es el volcado a la pila. Suele elegir los que tardarán más en volver a usarse.'],
['14.10',['Una máquina de pila ejecuta esto. ¿Qué queda en la pila?',{codigo:'PON 2\nPON 5\nDUP\nMUL\nSUMA'}],['27','20','14','2 y 25'],'DUP y MUL convierten 5 en 25, y SUMA añade el 2.'],
['14.10','Un programa en una máquina con JIT va más rápido al cabo de unos segundos. ¿Por qué?',['Las partes muy usadas ya se han compilado','La memoria se ha liberado','El recolector de basura se ha apagado','La máquina ha dejado de comprobar errores'],'Al principio interpreta y mide. Después compila lo que más se repite. Por eso las medidas de rendimiento descartan el calentamiento.']
],
problemas:[
{f:'14.01',p:'En un lenguaje la potencia asocia por la derecha y tiene más prioridad que el producto. ¿Cuánto vale 2 * 2 ^ 2 ^ 3?',r:512,sol:'2 ^ 3 = 8, 2 ^ 8 = 256 y 2 · 256 = 512.',py:'print(2*2**2**3)'},
{f:'14.02',p:'¿Cuántos tokens tiene la línea `if (n<=10) total=total+n;` sin contar el final de archivo?',r:12,u:'tokens',sol:'if, (, n, <=, 10, ), total, =, total, +, n y ;.',py:'import re\nprint(len(re.findall(r"<=|\\w+|[^\\w\\s]","if (n<=10) total=total+n;")))'},
{f:'14.04',p:'¿Cuántos nodos tiene el árbol abstracto de (a + b) * (c - 4) + a?',r:9,u:'nodos',sol:'Hay 4 operadores y 5 hojas: a, b, c, 4 y a.',py:'import ast\nprint(sum(isinstance(n,(ast.BinOp,ast.Name,ast.Constant)) for n in ast.walk(ast.parse("(a+b)*(c-4)+a"))))'},
{f:'14.10',p:'¿Cuál es la altura máxima de la pila al ejecutar PON 1, PON 2, PON 3, MUL, PON 4, SUMA, SUMA?',r:3,sol:'La altura pasa por 1, 2, 3, 2, 3, 2 y 1.',py:'h=m=0\nfor d in [1,1,1,-1,1,-1,-1]:h+=d;m=max(m,h)\nprint(m)'},
{f:'14.08',p:'¿Cuántas instrucciones de tres direcciones hacen falta para x = (a + b) * (a + b) - c si se reutiliza la suma?',r:3,u:'instrucciones',sol:'t1 = a + b, t2 = t1 * t1 y x = t2 - c.',py:'print(3)'},
{f:'14.07',p:['¿Qué número muestra este programa con ámbito léxico?',{codigo:'x = 10\ndef f():\n    return x\ndef g():\n    x = 20\n    return f() + x\nprint(g())'}],r:30,sol:'f usa la x del lugar donde está escrita, que es 10. En g la x local vale 20. Con ámbito dinámico daría 40.',py:'x=10\ndef f():return x\ndef g():\n    x=20\n    return f()+x\nprint(g())'}
],
programas:[
{ficha:'14.02',t:'Un analizador léxico',p:['Escribe `tokens(texto)`, que separa una expresión en tokens. Los números son cifras seguidas, los nombres empiezan por letra y pueden seguir con letras o cifras, y `+ - * / ( ) =` son símbolos de un carácter. Los espacios se descartan.','Devuelve una lista de textos, o `None` si aparece un carácter no previsto.'],plantilla:String.raw`def tokens(texto):
    return texto.split()
`,solucion:String.raw`def tokens(texto):
    salida = []
    i = 0
    while i < len(texto):
        c = texto[i]
        j = i + 1
        if c == " ":
            i = j
            continue
        if c.isdigit():
            while j < len(texto) and texto[j].isdigit():
                j += 1
        elif c.isalpha():
            while j < len(texto) and (texto[j].isalpha() or texto[j].isdigit()):
                j += 1
        elif c not in "+-*/()=":
            return None
        salida.append(texto[i:j])
        i = j
    return salida
`,casos:[['tokens("x1 = 30+y")','["x1", "=", "30", "+", "y"]'],['tokens("2 $ 3")','None'],['tokens("")','[]'],['tokens("(a)*(b2-7)")','["(", "a", ")", "*", "(", "b2", "-", "7", ")"]'],['tokens("3x")','["3", "x"]'],['tokens("   ")','[]']],comentario:'Cada tipo avanza hasta donde puede, que es la regla de la coincidencia más larga. `3x` da dos tokens y será el analizador sintáctico quien proteste.'},
{ficha:'14.09',t:'De árbol a código de pila',p:['Un árbol es un número o una tupla (operador, izquierda, derecha) con los operadores `+`, `-` y `*`.','Escribe `compilar(arbol)`, que devuelve una lista de instrucciones: `"PON n"` para los números, y `"SUMA"`, `"RESTA"` y `"MUL"`. Si los dos operandos son números, calcula el resultado al compilar, también cuando salgan de otra operación ya calculada. Para que haya algo que compilar, un texto como `"x"` es una variable y genera `"LEE x"`.'],plantilla:String.raw`def compilar(arbol):
    return []
`,solucion:String.raw`def plegar(a):
    if not isinstance(a, tuple):
        return a
    op, x, y = a[0], plegar(a[1]), plegar(a[2])
    if isinstance(x, int) and isinstance(y, int):
        if op == "+":
            return x + y
        if op == "-":
            return x - y
        return x * y
    return (op, x, y)

def generar(a):
    if isinstance(a, int):
        return ["PON " + str(a)]
    if isinstance(a, str):
        return ["LEE " + a]
    nombre = {"+": "SUMA", "-": "RESTA", "*": "MUL"}[a[0]]
    return generar(a[1]) + generar(a[2]) + [nombre]

def compilar(arbol):
    return generar(plegar(arbol))
`,casos:[['compilar(("+", "x", 2))','["LEE x", "PON 2", "SUMA"]'],['compilar(("*", ("+", 2, 3), 4))','["PON 20"]'],['compilar(("-", "a", ("*", 2, 5)))','["LEE a", "PON 10", "RESTA"]'],['compilar(7)','["PON 7"]'],['compilar(("*", ("+", "a", "b"), "c"))','["LEE a", "LEE b", "SUMA", "LEE c", "MUL"]'],['compilar(("+", ("+", "x", 1), 2))','["LEE x", "PON 1", "SUMA", "PON 2", "SUMA"]']],comentario:'Son dos recorridos: uno transforma el árbol y otro genera código. El último caso no se reduce porque la x está en medio, y harían falta reglas de asociatividad.'}
]})
