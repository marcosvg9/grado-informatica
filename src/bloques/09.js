// Bloque 09 · Fundamentos de programación
ampliar('09.01',{
minutos:45,
clave:'Un programa es un texto con instrucciones, y el intérprete de Python las lee y las ejecuta de arriba abajo. Aprender a programar empieza por saber dónde se escribe ese texto, cómo se lanza y qué te cuenta cuando algo falla.',
objetivos:['Distinguir la sesión interactiva de un archivo .py y elegir cuál usar.','Ejecutar un programa desde la terminal en la carpeta correcta.','Leer un mensaje de error y localizar la línea afectada.','Crear un entorno virtual para separar las bibliotecas de cada proyecto.'],
requiere:['01.02','01.09'],
abre:['09.02','07.02'],
desarrollo:[
{t:'Qué hace el intérprete',p:[
'El procesador no entiende Python. Entiende instrucciones de máquina, que son números. El **intérprete** es otro programa que lee tu texto, comprueba que está bien escrito y lleva a cabo lo que pides. Por eso el mismo archivo funciona en Windows, macOS y Linux si los tres tienen Python instalado.',
'Primero revisa la **sintaxis** de todo el archivo. Si falta un paréntesis en la última línea, no se ejecuta ni la primera. Si la sintaxis es correcta, avanza instrucción a instrucción, y un fallo en la línea 10 aparece cuando las nueve anteriores ya han hecho su trabajo.']},
{t:'Dos formas de trabajar',p:[
'En la **sesión interactiva** escribes una instrucción, pulsas Intro y ves el resultado al momento. Se abre con `python3` (en Windows suele ser `py`) y se reconoce por los tres signos `>>>`. Sirve para probar una idea en segundos. Al cerrarla, lo escrito se pierde.',
'Un **archivo** con extensión `.py` guarda el programa para repetirlo y mejorarlo. Hay una diferencia que sorprende al principio: la sesión interactiva muestra el valor de lo que escribes y el archivo no. Dentro de un archivo, `2 + 3` se calcula y se descarta. Para verlo hay que escribir `print(2 + 3)`.',
{tabla:{cab:['Situación','Dónde'],filas:[['Comprobar qué hace una operación','Sesión interactiva'],['Un programa de más de cuatro líneas','Archivo .py'],['Algo que vas a ejecutar mañana','Archivo .py'],['Practicar en esta web','El editor de cada ficha']]}}]},
{t:'Ejecutar un archivo desde la terminal',p:[
'La terminal trabaja siempre dentro de una carpeta. Si guardas `saludo.py` en Documentos y la terminal está en otra carpeta, Python responderá que no encuentra el archivo. Primero hay que ir hasta allí.',
{codigo:'cd Documentos\npython3 saludo.py'},
'La primera línea cambia de carpeta y la segunda pide a Python que ejecute el archivo. Verás más órdenes de este tipo en [[07.02]]. Un editor como VS Code hace lo mismo cuando pulsas el botón de ejecutar.',
'Escribe el código en un editor de texto, no en un procesador como Word. Este último cambia las comillas rectas por tipográficas, y para Python son caracteres distintos.']},
{t:'Leer un error sin asustarse',p:[
'Cuando algo falla, Python escribe varias líneas. Empieza por la **última**: dice el tipo de error y el motivo. Después busca el número de línea.',
{codigo:'Traceback (most recent call last):\n  File "ruta.py", line 3, in <module>\n    print(kilometros)\nNameError: name \'kilometros\' is not defined'},
'La última línea avisa de que `kilometros` no existe. La segunda señala la línea 3. Quizá el nombre se escribió de otra forma más arriba. Si el error es de sintaxis, mira también la línea anterior: un paréntesis sin cerrar suele notarse una línea después.']},
{t:'Un entorno por proyecto',p:[
'Python trae muchas herramientas y otras se instalan con `pip`. Si dos proyectos necesitan versiones distintas de la misma biblioteca, instalarlas juntas da problemas. Un **entorno virtual** es una carpeta con su propio Python y sus propias bibliotecas.',
{codigo:'python3 -m venv .venv\nsource .venv/bin/activate\npip install requests'},
'En Windows la segunda línea es `.venv\\Scripts\\activate`. Para las fichas de este bloque no hace falta instalar nada: el editor de la página ejecuta Python en tu navegador.']}
],
formal:[
{n:'Programa',f:'secuencia de instrucciones que transforma unas entradas en unas salidas',d:'Un archivo .py es la forma escrita. El programa en marcha es un proceso.'},
{n:'Orden de ejecución',f:'comprobar la sintaxis de todo el archivo → ejecutar de arriba abajo',d:'Los errores de sintaxis aparecen antes de empezar. Los de ejecución, al llegar a la línea.'},
{n:'Comentario',f:'# desde la almohadilla hasta el final de la línea',d:'Python lo ignora. Sirve para explicar por qué se hace algo, porque el qué ya está en el código.'},
{n:'Sangría',f:'espacios al principio de la línea = pertenencia a un bloque',d:'En Python la sangría tiene significado. Lo habitual son cuatro espacios. Una sangría que no toca es un error.'}],
ejemplo:{t:'Qué se ve en pantalla',p:['Un archivo contiene estas cuatro líneas. Antes de descubrir la tabla, decide qué muestra cada una.',{codigo:'print("Ruta de hoy")\n4 + 10 + 3\nprint(4 + 10 + 3)\nprint("4 + 10 + 3")'}],
traza:{cab:['Línea','Qué hace Python','Qué aparece'],filas:[['1','Muestra el texto entre comillas','Ruta de hoy'],['2','Calcula 17 y lo descarta','Nada'],['3','Calcula 17 y lo muestra','17'],['4','Las comillas indican texto, no un cálculo','4 + 10 + 3']]},
fin:['Las comillas marcan la frontera entre un texto literal y algo que se calcula. Y `print` es la única de estas líneas que escribe en la pantalla.']},
codigo:[{t:'Tu primer programa con varias líneas',p:['Pulsa ejecutar. Después cambia los textos y los números, y vuelve a pulsar. El editor guarda tus cambios en este navegador.'],
src:String.raw`# Resumen de una salida en bici
print("Ruta de hoy")
print("Kilómetros:", 4 + 10 + 3)
print("Minutos:", 25 + 40)

# print admite varios valores separados por comas
print("Media por tramo:", (4 + 10 + 3) / 3)`,
observa:['Borra el último paréntesis y ejecuta. No aparece ni siquiera «Ruta de hoy», porque la sintaxis se revisa antes de empezar.','Vuelve a ponerlo y cambia el último `print` por `prin`. Ahora sí verás las primeras líneas y después un `NameError`.']}],
ejercicios:[
{p:'¿Qué muestra `print("2" + "3")`?',r:23,pista:'Hay comillas alrededor de cada número.',sol:'Son dos textos. El signo + los pega y el resultado es el texto 23. Sin comillas, `print(2 + 3)` mostraría 5.',py:'print("2"+"3")'},
{p:'Un archivo de 12 líneas tiene en la línea 9 una operación que falla al ejecutarse, por ejemplo una división entre cero. La sintaxis es correcta y todas las líneas son `print` sencillos. ¿Cuántas líneas anteriores se han ejecutado?',r:8,u:'líneas',pista:'El fallo aparece al llegar a esa línea.',sol:'Las ocho primeras ya han terminado. Las tres últimas no llegan a ejecutarse. Con un error de sintaxis en la línea 9 no se habría ejecutado ninguna.',py:'print(9-1)'},
{p:'¿Cuántas líneas aparecen en pantalla al ejecutar un archivo con estas cinco: un comentario, `3 * 7`, `print("a")`, una línea en blanco y `print(3 * 7)`?',r:2,u:'líneas',pista:'Solo escribe en pantalla quien lo pide.',sol:'Las dos instrucciones `print`. El comentario y la línea en blanco se ignoran, y `3 * 7` se calcula sin mostrarse.',py:'import subprocess,sys\nprint(len(subprocess.run([sys.executable,"-c","# x\\n3 * 7\\nprint(1)\\n\\nprint(3 * 7)"],capture_output=True,text=True).stdout.split()))'}],
reto:{t:'Un saludo a medida',p:['La línea que empieza por `def` crea una función con un dato de entrada llamado `nombre`. La estudiarás en [[09.06]]. Por ahora cambia solo el texto que va detrás de `return` para que `saludo("Ana")` dé `"Hola, Ana"`.','Recuerda que el signo + pega textos.'],
plantilla:String.raw`def saludo(nombre):
    return "Hola"`,
solucion:String.raw`def saludo(nombre):
    return "Hola, " + nombre`,
casos:[['saludo("Ana")','"Hola, Ana"'],['saludo("Marcos")','"Hola, Marcos"'],['saludo("equipo")','"Hola, equipo"']],
comentario:'La coma y el espacio van dentro de las comillas porque forman parte del texto. `nombre` va sin comillas porque es el dato que recibe la función.'},
practica:['Casi todos los proyectos incluyen un archivo README con las órdenes para prepararlos: crear el entorno, instalar las dependencias y ejecutar. Cuando algo funciona en un ordenador y en otro no, lo primero que se compara es la versión de Python y la de las bibliotecas.','La lista de bibliotecas se guarda en un archivo, a menudo `requirements.txt`, para que cualquiera pueda reproducir el mismo entorno. La carpeta del entorno no se comparte: se vuelve a crear.','La sesión interactiva sigue siendo útil cuando llevas años programando. Es la forma más rápida de comprobar una duda antes de escribirla en un archivo.'],
errores:[
['Llamar a tu archivo como una biblioteca','Si guardas tu programa como `random.py`, la instrucción `import random` cargará tu archivo en lugar del de Python. Elige otro nombre.'],
['Copiar los signos >>> dentro del archivo','Son el aviso de la sesión interactiva, no forman parte del programa.'],
['Ejecutar una versión sin guardar','El intérprete lee el archivo del disco. Si no has guardado, ejecutas la versión anterior.'],
['Leer el error desde arriba','La información principal está en la última línea. Lo anterior cuenta por dónde se llegó hasta allí.']],
test:[
['¿Qué muestra `print("2 + 3")`?',['5','2 + 3','Un error'],1,'Las comillas convierten el contenido en texto literal.'],
['En un archivo hay una línea con solo `10 * 2`. ¿Qué ocurre?',['Aparece 20 en la pantalla','Se calcula y no se muestra','Python se detiene con un error'],1,'Solo la sesión interactiva enseña los valores por su cuenta. En un archivo hace falta `print`.'],
['Falta un paréntesis en la última línea. ¿Qué se ejecuta?',['Todo menos esa línea','Nada','La primera línea'],1,'La sintaxis del archivo completo se comprueba antes de empezar.'],
['¿Por dónde conviene empezar a leer un error?',['Por la última línea','Por la primera línea','Por el nombre del archivo'],0,'Ahí están el tipo de error y el motivo.'],
['¿Para qué sirve un entorno virtual?',['Para que el programa vaya más rápido','Para ejecutar Python sin instalarlo','Para separar las bibliotecas de cada proyecto'],2,'Cada proyecto puede usar sus propias versiones sin afectar a los demás.']],
fuentes:[['Tutorial de Python · Usando el intérprete','https://docs.python.org/es/3/tutorial/interpreter.html'],['Tutorial de Python · Una introducción informal','https://docs.python.org/es/3/tutorial/introduction.html'],['Tutorial de Python · Entornos virtuales y paquetes','https://docs.python.org/es/3/tutorial/venv.html']]
})

ampliar('09.02',{
minutos:50,
clave:'Una variable es un nombre que apunta a un valor. El tipo está en el valor, no en el nombre, y decide qué se puede hacer con él. Muchos errores de principiante son un número guardado como texto.',
objetivos:['Leer una asignación de derecha a izquierda y seguir el valor de cada variable.','Reconocer los tipos int, float, str, bool y None.','Convertir entre tipos y prever cuándo falla la conversión.','Explicar por qué dos nombres pueden compartir el mismo valor.'],
requiere:['09.01','01.03'],
abre:['09.03','09.07'],
desarrollo:[
{t:'Asignar es poner un nombre',p:[
'La instrucción `km = 12` hace dos cosas en orden. Primero calcula lo que hay a la derecha. Después asocia el nombre de la izquierda a ese resultado. El signo = no significa igualdad como en matemáticas. Significa «a partir de ahora, `km` se refiere a esto».',
'Por eso tiene sentido `km = km + 5`. Se calcula 12 + 5 con el valor antiguo y el nombre pasa a señalar el 17. El 12 deja de tener nombre.',
'Usar un nombre que nunca se ha asignado produce un `NameError`. Python no supone que valga cero.']},
{t:'Elegir buenos nombres',p:[
'Un nombre puede llevar letras, números y guiones bajos, y no puede empezar por un número. Las mayúsculas importan: `Km` y `km` son nombres distintos. La costumbre en Python es escribir en minúsculas y separar palabras con guion bajo, como `tiempo_total`.',
'Un buen nombre dice qué es el dato y, si hace falta, su unidad. `tiempo` puede ser segundos u horas. `minutos` no deja dudas. Dentro de un mes agradecerás haber escrito `velocidad_media` en vez de `v2`.']},
{t:'Los tipos básicos',p:[
{tabla:{cab:['Tipo','Ejemplos','Para qué'],filas:[['int','42, −3, 0','Contar. Sin límite de tamaño fijo'],['float','3.5, 0.0, 1e6','Medir. Con precisión limitada'],['str','"Sierra", "12"','Texto'],['bool','True, False','Respuestas de sí o no'],['NoneType','None','Indicar que no hay valor']],pie:'En el código, los decimales se escriben con punto.'}},
'La función `type(x)` dice el tipo de un valor. El mismo signo hace cosas distintas según el tipo: `12 * 2` da 24 y `"12" * 2` da el texto 1212. No es un capricho. El tipo define qué significa cada operación.',
'Los float guardan los decimales en binario y muchos solo se pueden aproximar. En Python, `0.1 + 0.2` no es exactamente 0,3. Lo tienes explicado en [[02.10]]. Para dinero se suele trabajar en céntimos enteros o con tipos decimales específicos.']},
{t:'Convertir entre tipos',p:[
'Lo que llega del teclado, de un formulario o de un archivo es siempre texto. Para calcular hay que convertirlo: `int("12")` da el entero 12 y `float("2.5")` el decimal 2,5. En el otro sentido, `str(12)` da el texto.',
{lista:['`int("doce")` falla con `ValueError`: el texto no representa un número.','`int("2.5")` también falla. Para eso está `float`.','`int(3.9)` da 3. Corta los decimales, no redondea. Para redondear usa `round`.','`"12" + 3` falla con `TypeError`. Python no adivina si quieres sumar o pegar.']}]},
{t:'Dos nombres para el mismo valor',p:[
'Al escribir `b = a` no se copia nada. Los dos nombres apuntan al mismo valor. Con números y textos no se nota, porque esos valores no se pueden modificar: cualquier operación crea otro nuevo.',
'Con las listas sí se nota. Si `a` y `b` apuntan a la misma lista y añades un elemento usando `b`, también aparece al mirar `a`. Lo verás con calma en [[09.07]] y, desde dentro de la memoria, en [[11.02]].',
{figura:'<svg viewBox="0 0 560 170" role="img" aria-label="Los nombres a y b apuntan a la misma lista; el nombre n apunta a un número"><rect x="40" y="20" width="60" height="32" rx="7" fill="#103b34"/><text x="70" y="41" text-anchor="middle" fill="#ffffff">a</text><rect x="40" y="72" width="60" height="32" rx="7" fill="#103b34"/><text x="70" y="93" text-anchor="middle" fill="#ffffff">b</text><rect x="40" y="124" width="60" height="32" rx="7" fill="#103b34"/><text x="70" y="145" text-anchor="middle" fill="#ffffff">n</text><path d="M100 36L248.1 54.7" stroke="#8fa8a0" stroke-width="2"/><path d="M258 56L247.5 59.7L248.7 49.8Z" fill="#8fa8a0"/><path d="M100 88L248.1 71.1" stroke="#8fa8a0" stroke-width="2"/><path d="M258 70L248.6 76.1L247.5 66.2Z" fill="#8fa8a0"/><path d="M100 140L248 140" stroke="#8fa8a0" stroke-width="2"/><path d="M258 140L248 145L248 135Z" fill="#8fa8a0"/><rect x="262" y="46" width="50" height="34" rx="7" fill="#b4edcf"/><text x="287" y="68" text-anchor="middle" fill="#10312b">4</text><rect x="316" y="46" width="50" height="34" rx="7" fill="#b4edcf"/><text x="341" y="68" text-anchor="middle" fill="#10312b">6</text><rect x="370" y="46" width="50" height="34" rx="7" fill="#b4edcf"/><text x="395" y="68" text-anchor="middle" fill="#10312b">3</text><rect x="262" y="123" width="50" height="34" rx="7" fill="#b4edcf"/><text x="287" y="145" text-anchor="middle" fill="#10312b">12</text><text x="440" y="68" fill="#49645f" font-size="13">una sola lista</text><text x="330" y="145" fill="#49645f" font-size="13">un número</text></svg>',pie:'Tras `a = [4, 6, 3]` y `b = a` hay dos nombres y una sola lista. Lo que añadas con `b` lo verás también con `a`.'}]}
],
formal:[
{n:'Asignación',f:'nombre = expresión',d:'Se evalúa la expresión y después se vincula el nombre al resultado.'},
{n:'Asignación múltiple',f:'a, b = b, a',d:'Se calcula todo el lado derecho antes de asignar. Por eso sirve para intercambiar dos valores.'},
{n:'Asignación con operación',f:'x += k   equivale a   x = x + k',d:'Con números y textos crea un valor nuevo. Existen también -=, *= y /=.'},
{n:'Valor inmutable',f:'int, float, str, bool, None y tuplas',d:'No se modifican una vez creados. Las listas, los diccionarios y los conjuntos sí son modificables.'}],
ejemplo:{t:'Seguir las variables línea a línea',p:['Hacer una tabla con el valor de cada variable es la mejor forma de entender un programa. Prueba con este y adelántate a cada fila.',{codigo:'a = 10\nb = a\na = a + 5\nb = b * 2\na, b = b, a'}],
traza:{cab:['Línea ejecutada','a','b'],filas:[['a = 10','10','sin definir'],['b = a','10','10'],['a = a + 5','15','10'],['b = b * 2','15','20'],['a, b = b, a','20','15']]},
fin:['En la tercera línea solo cambia `a`. El nombre `b` sigue señalando el 10 al que apuntaba, porque la suma creó un número nuevo.','Si la última línea se escribiera como `a = b` y después `b = a`, los dos acabarían valiendo 20. Se perdería el 15.']},
codigo:[{t:'El tipo decide qué hace cada signo',p:['Fíjate en las comillas. Los dos primeros resultados salen del mismo signo aplicado a tipos distintos.'],
src:String.raw`km = 12
texto = "12"

print(km * 2)
print(texto * 2)
print(int(texto) * 2)

for valor in [km, texto, 2.5, True, None]:
    print(type(valor).__name__)

print(int(3.9), round(3.9))
print(f"{0.1 + 0.2:.17f}")`,
observa:['La última línea pide 17 decimales y enseña la aproximación que hay detrás de 0,1 + 0,2.','Cambia `texto` por `"doce"` y ejecuta. El programa se detiene en la conversión con un `ValueError`.']}],
ejercicios:[
{p:'¿Cuánto vale `x` al final de `x = 3`, `y = x`, `x = x * y`, `y = 1`?',r:9,pista:'Haz la tabla con dos columnas.',sol:'Tras las dos primeras líneas, los dos valen 3. La tercera calcula 3 × 3 = 9. Cambiar `y` después no afecta a `x`.',py:'x=3\ny=x\nx=x*y\ny=1\nprint(x)'},
{p:'¿Cuánto da `int(7.99) + round(7.99)`?',r:15,pista:'Una de las dos funciones no redondea.',sol:'`int` corta los decimales y da 7. `round` da 8. La suma es 15.',py:'print(int(7.99)+round(7.99))'},
{p:'¿Cuántos caracteres tiene el texto `"12" * 3`?',r:6,u:'caracteres',pista:'Escribe el texto completo.',sol:'Es el texto 121212, con seis caracteres. `len("12" * 3)` lo confirma.',py:'print(len("12"*3))'}],
reto:{t:'De texto a minutos',p:['Un reloj entrega el tiempo como dos textos, por ejemplo `"1"` y `"25"`. Completa `total_minutos(horas, minutos)` para que devuelva el total como número entero. Con esos datos debe dar 85.'],
plantilla:String.raw`def total_minutos(horas, minutos):
    # Convierte cada texto a entero antes de calcular
    return horas + minutos`,
solucion:String.raw`def total_minutos(horas, minutos):
    return int(horas) * 60 + int(minutos)`,
casos:[['total_minutos("1", "25")','85'],['total_minutos("0", "40")','40'],['total_minutos("2", "00")','120'],['total_minutos("10", "05")','605']],
comentario:'La plantilla devuelve `"125"` con los primeros datos, porque pega dos textos. `int("05")` da 5 sin problema.'},
practica:['Los datos de un CSV, de un formulario web o de una variable de entorno llegan como texto. La regla que más errores evita es convertirlos nada más entrar y trabajar dentro del programa con el tipo correcto.','No todo lo que tiene dígitos es un número. Un código postal, un teléfono o un DNI deben guardarse como texto. Si conviertes 08001 a entero, pierdes el cero inicial.','`None` aparece cuando un dato puede faltar. Guardar un cero en su lugar mezclaría «no lo sé» con «es cero», y las medias saldrían mal.'],
errores:[
['Confundir = con ==','El primero asigna y el segundo compara. `if x = 3` es un error de sintaxis en Python.'],
['Sumar texto y número','`"Total: " + 5` falla. Usa `print("Total:", 5)`, `str(5)` o un texto con formato: `f"Total: {5}"`.'],
['Esperar que int redondee','`int(2.99)` es 2. Con negativos corta hacia el cero: `int(-2.99)` es −2.'],
['Tapar un nombre de Python','Si escribes `sum = 0`, la función `sum` deja de estar disponible con ese nombre. Usa `total`.']],
test:[
['¿Qué produce `"12" * 2`?',['El número 24','El texto 1212','Un error de tipos'],1,'El operador * repite el texto.'],
['Tras `a = 5`, `b = a` y `a = 7`, ¿cuánto vale b?',['7','5','No está definida'],1,'El nombre `a` pasa a señalar otro número. `b` sigue con el anterior.'],
['¿Dónde está el tipo en Python?',['En el valor','En el nombre de la variable','En la primera letra del nombre'],0,'El mismo nombre puede señalar un número y más tarde un texto.'],
['¿Qué ocurre con `int("2.5")`?',['Da 2, sin los decimales','Da 3, al redondear','Falla con ValueError'],2,'`int` solo acepta textos con un entero. Se puede hacer `int(float("2.5"))`.'],
['¿Cómo conviene guardar un código postal?',['Como int','Como str','Como float'],1,'No se hacen cuentas con él y puede empezar por cero.']],
fuentes:[['Tutorial de Python · Una introducción informal','https://docs.python.org/es/3/tutorial/introduction.html'],['Tutorial de Python · Aritmética de punto flotante','https://docs.python.org/es/3/tutorial/floatingpoint.html']]
})

ampliar('09.03',{
minutos:45,
clave:'Una expresión es cualquier fragmento de código que produce un valor. Python la calcula siguiendo un orden de prioridades fijo. Conocerlo evita resultados que parecen correctos y no lo son.',
objetivos:['Calcular a mano el valor de una expresión respetando prioridades.','Usar // y % para repartir, agrupar y extraer cifras.','Combinar comparaciones con and, or y not.','Usar el cortocircuito para evitar un error.'],
requiere:['09.02','03.01'],
abre:['09.04','09.05'],
desarrollo:[
{t:'Prioridades',p:[
'En `10 + 20 / 2` Python divide primero. El resultado es 20.0, no 15. Las reglas son las de las matemáticas, con algunos operadores más.',
{tabla:{cab:['Orden','Operadores'],filas:[['1','Paréntesis ( )'],['2','Potencia `**`'],['3','Signo − delante de un número'],['4','* / // %'],['5','+ −'],['6','Comparaciones: < <= > >= == != in'],['7','not, después and, después or']],pie:'Con la misma prioridad se calcula de izquierda a derecha, salvo las potencias, que van de derecha a izquierda.'}},
'Cuando una expresión se hace larga, pon paréntesis aunque no sean necesarios. Cuestan dos caracteres y evitan que quien la lea tenga que recordar la tabla.']},
{t:'Tres formas de dividir',p:[
'`/` da siempre un decimal: `6 / 2` es 3.0. `//` da el cociente entero y `%` el resto. Con 95 minutos, `95 // 60` son 1 hora completa y `95 % 60` son los 35 minutos que sobran.',
'El resto tiene muchos usos. Un número es par si `n % 2 == 0`. La última cifra de un número es `n % 10`. En una lista circular de 7 días, el día siguiente al 6 es `(6 + 1) % 7`, que vuelve a 0.',
{nota:'Con negativos, `//` redondea hacia abajo y el resto queda con el signo del divisor. `-7 // 2` es −4 y `-7 % 2` es 1. Otros lenguajes redondean hacia cero y dan −3 y −1.'}]},
{t:'Comparar',p:[
'Una comparación da `True` o `False`. La igualdad se escribe `==` y la diferencia `!=`. Python permite encadenar: `0 <= nota <= 10` comprueba las dos condiciones, como en matemáticas.',
'Los textos se comparan carácter a carácter según su código. `"casa" < "cosa"` es cierto. Pero `"10" < "9"` también lo es, porque el carácter 1 va antes que el 9. Ordenar números guardados como texto da resultados absurdos.',
'Con decimales evita `==`. Es mejor preguntar si la diferencia es muy pequeña, por ejemplo con `math.isclose`.']},
{t:'Condiciones compuestas',p:[
'`and` exige las dos, `or` se conforma con una y `not` invierte. `and` tiene más prioridad que `or`: `a or b and c` se lee como `a or (b and c)`.',
'Python deja de evaluar en cuanto conoce el resultado. Si la primera parte de un `and` es falsa, no mira la segunda. Se llama **cortocircuito** y se aprovecha para protegerse: `horas > 0 and km / horas > 25` nunca divide entre cero, porque con `horas` igual a 0 se detiene antes.',
'El orden importa. Con las dos partes intercambiadas, la división se haría primero y fallaría.']}
],
formal:[
{n:'Cociente y resto',f:'a = (a // b) · b + (a % b)   con   0 ≤ a % b < b   si b > 0',d:'Las dos operaciones encajan siempre, también si a es negativo.'},
{n:'Potencia por la derecha',f:'`2 ** 3 ** 2` = `2 ** (3 ** 2)` = 512',d:'Y `-3 ** 2` vale −9, porque la potencia va antes que el signo.'},
{n:'Leyes de De Morgan',f:'not (A and B) = (not A) or (not B)      not (A or B) = (not A) and (not B)',d:'Útiles para simplificar condiciones negadas.'},
{n:'Cortocircuito',f:'False and X → False      True or X → True',d:'X no llega a evaluarse, así que tampoco puede fallar.'}],
ejemplo:{t:'Calcular paso a paso 7 + 3 * 2 ** 2 // 5 > 8 and not 4 == 5',p:['Es una expresión poco recomendable, pero sirve para practicar. En cada paso se resuelve la operación con más prioridad.'],
traza:{cab:['Paso','Operación','Queda'],filas:[['1','2 ** 2 = 4','7 + 3 * 4 // 5 > 8 and not 4 == 5'],['2','3 * 4 = 12','7 + 12 // 5 > 8 and not 4 == 5'],['3','12 // 5 = 2','7 + 2 > 8 and not 4 == 5'],['4','7 + 2 = 9','9 > 8 and not 4 == 5'],['5','9 > 8 es True','True and not 4 == 5'],['6','4 == 5 es False','True and not False'],['7','not False es True','True and True'],['8','and','True']]},
fin:['En los pasos 2 y 3, * y // tienen la misma prioridad y se va de izquierda a derecha. Si se hiciera primero 4 // 5, el resultado sería 7 en lugar de 9.']},
codigo:[{t:'Repartir segundos en horas, minutos y segundos',p:['Se separan primero las horas completas. Lo que sobra se vuelve a repartir en minutos.'],
src:String.raw`total = 7385

horas = total // 3600
resto = total % 3600
minutos = resto // 60
segundos = resto % 60
print(f"{horas}:{minutos:02d}:{segundos:02d}")

# La media: compara con y sin paréntesis
print(10 + 20 / 2, (10 + 20) / 2)

# Cortocircuito: no llega a dividir
km, tiempo = 30, 0
print(tiempo > 0 and km / tiempo > 25)`,
observa:['`{minutos:02d}` escribe el número con dos cifras y rellena con cero. Prueba con `total = 3605`.','Intercambia las dos partes de la última condición y ejecuta. Ahora aparece un `ZeroDivisionError`.']}],
ejercicios:[
{p:'¿Cuánto vale `17 % 5 * 2 + 17 // 5`?',r:7,pista:'%, * y // tienen la misma prioridad. Van antes que la suma.',sol:'17 % 5 = 2, por 2 da 4. 17 // 5 = 3. La suma es 7.',py:'print(17%5*2+17//5)'},
{p:'Tienes 250 fotos y caben 24 por página. ¿Qué número da `(250 + 24 - 1) // 24`, que calcula las páginas necesarias?',r:11,u:'páginas',pista:'Divide 273 entre 24 y quédate con la parte entera.',sol:'273 // 24 = 11. Con `250 // 24` saldrían 10 y diez fotos se quedarían fuera. Sumar el divisor menos uno redondea hacia arriba.',py:'print((250+24-1)//24)'},
{p:'Hoy es el día 5 de una semana numerada de 0 a 6. ¿Qué número tendrá el día dentro de 100 días?',r:0,pista:'Suma y toma el resto entre 7.',sol:'(5 + 100) % 7 = 105 % 7 = 0, porque 105 es 15 × 7.',py:'print((5+100)%7)'}],
reto:{t:'Años bisiestos',p:['Un año es bisiesto si es divisible entre 4 y no entre 100, o si es divisible entre 400. Completa `bisiesto(anio)` para que devuelva `True` o `False` con una sola expresión.'],
plantilla:String.raw`def bisiesto(anio):
    return anio % 4 == 0`,
solucion:String.raw`def bisiesto(anio):
    return (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0`,
casos:[['bisiesto(2024)','True'],['bisiesto(2025)','False'],['bisiesto(1900)','False'],['bisiesto(2000)','True'],['bisiesto(2100)','False']],
comentario:'Los paréntesis no son obligatorios, porque `and` va antes que `or`. Se ponen para que la regla se lea igual que en el enunciado.'},
practica:['El patrón de cociente y resto aparece en todas partes: convertir segundos a horas, calcular en qué página cae un resultado de búsqueda o repartir tareas entre varios servidores con `numero % servidores`.','Cuando una condición crece, ponle nombre a sus partes. `es_festivo = dia in festivos` y `cierra = es_festivo or hora >= 20` se leen mejor que todo en una línea. También resulta más fácil imprimir cada parte para encontrar un fallo.'],
errores:[
['Olvidar los paréntesis de una media','`a + b / 2` solo divide b. Hay que escribir `(a + b) / 2`.'],
['Escribir x == 1 or 2','Se lee como `(x == 1) or 2`, y 2 cuenta como verdadero. La condición se cumple siempre. Escribe `x == 1 or x == 2`, o `x in (1, 2)`.'],
['Usar / donde hace falta un entero','`10 / 2` da 5.0. Como índice de una lista produce un error. Usa `//`.'],
['Comparar decimales con ==','En Python, `0.1 + 0.2 == 0.3` es falso. Compara con una tolerancia.']],
test:[
['¿Cuánto vale `10 + 20 / 2` en Python?',['15.0','20.0','20'],1,'Primero se divide, y / da siempre un decimal.'],
['¿Qué calcula `n % 10` si n es un entero positivo?',['La última cifra','La primera cifra','El número de cifras'],0,'Es el resto de dividir entre diez.'],
['¿Por qué `n != 0 and 10 / n > 1` no falla con n = 0?',['Porque Python convierte la división entre cero en un valor infinito','Porque and no evalúa la segunda parte si la primera es falsa','Porque `!=` se calcula después de la división'],1,'Es el cortocircuito. Por eso la protección va delante.'],
['¿Qué valor tiene `"10" < "9"`?',['False','Un error','True'],2,'Se comparan como texto, y el carácter 1 va antes que el 9.'],
['¿Qué equivale a `not (a and b)`?',['not a and not b','not a or not b','a or b'],1,'Basta con que falle una de las dos para que no se cumplan ambas.']],
fuentes:[['Tutorial de Python · Una introducción informal','https://docs.python.org/es/3/tutorial/introduction.html'],['Tutorial de Python · Más sobre condiciones, en Estructuras de datos','https://docs.python.org/es/3/tutorial/datastructures.html']]
})

ampliar('09.04',{
minutos:45,
clave:'Un condicional permite que el programa tome caminos distintos según los datos. Lo difícil no es escribir if, sino cubrir todos los casos y ponerlos en el orden correcto.',
objetivos:['Escribir decisiones con if, elif y else.','Ordenar las condiciones para que ninguna tape a otra.','Elegir pruebas que recorran cada camino y cada frontera.','Simplificar condicionales anidados con salidas tempranas.'],
requiere:['09.03','01.09'],
abre:['09.05','17.07'],
desarrollo:[
{t:'La forma básica',p:[
'Tras `if` va una condición y dos puntos. Las líneas con sangría forman el bloque que se ejecuta solo si se cumple. Al volver al margen, el programa continúa para todos los casos.',
{codigo:'if horas > 0:\n    print("Velocidad:", km / horas)\nelse:\n    print("El tiempo debe ser positivo")\nprint("Fin")'},
'«Fin» aparece siempre, porque está fuera de los dos bloques. Mover esa línea cuatro espacios a la derecha cambia el significado del programa sin producir ningún error.']},
{t:'Varios caminos: el orden importa',p:[
'Con `elif` se añaden condiciones. Python las prueba de arriba abajo y ejecuta **solo la primera** que se cumple. Las demás ni se miran.',
'Supón que quieres clasificar una ruta: larga desde 80 km, media desde 40 y corta en otro caso. Si preguntas primero `km >= 40`, una ruta de 100 km entrará por ahí y nunca llegará a «larga». Las condiciones más exigentes van antes.',
{figura:'<svg viewBox="0 0 560 236" role="img" aria-label="Cadena de preguntas: primero si km es al menos 80, después si es al menos 40, y si no, corta"><rect x="130" y="10" width="130" height="34" rx="7" fill="#ffffff" stroke="#0e6e62" stroke-width="2"/><text x="195" y="32" text-anchor="middle" fill="#10312b">km &gt;= 80</text><rect x="130" y="92" width="130" height="34" rx="7" fill="#ffffff" stroke="#0e6e62" stroke-width="2"/><text x="195" y="114" text-anchor="middle" fill="#10312b">km &gt;= 40</text><path d="M260 27L366 27" stroke="#8fa8a0" stroke-width="2"/><path d="M376 27L366 32L366 22Z" fill="#8fa8a0"/><path d="M260 109L366 109" stroke="#8fa8a0" stroke-width="2"/><path d="M376 109L366 114L366 104Z" fill="#8fa8a0"/><path d="M195 44L195 80" stroke="#8fa8a0" stroke-width="2"/><path d="M195 90L190 80L200 80Z" fill="#8fa8a0"/><path d="M195 126L195 168" stroke="#8fa8a0" stroke-width="2"/><path d="M195 178L190 168L200 168Z" fill="#8fa8a0"/><text x="318" y="19" text-anchor="middle" fill="#49645f" font-size="13">sí</text><text x="318" y="101" text-anchor="middle" fill="#49645f" font-size="13">sí</text><text x="206" y="72" fill="#49645f" font-size="13">no</text><text x="206" y="157" fill="#49645f" font-size="13">no</text><rect x="380" y="10" width="100" height="34" rx="7" fill="#b4edcf"/><text x="430" y="32" text-anchor="middle" fill="#10312b">larga</text><rect x="380" y="92" width="100" height="34" rx="7" fill="#b4edcf"/><text x="430" y="114" text-anchor="middle" fill="#10312b">media</text><rect x="145" y="182" width="100" height="34" rx="7" fill="#b4edcf"/><text x="195" y="204" text-anchor="middle" fill="#10312b">corta</text><text x="118" y="31" text-anchor="end" fill="#49645f">if</text><text x="118" y="113" text-anchor="end" fill="#49645f">elif</text><text x="133" y="203" text-anchor="end" fill="#49645f">else</text></svg>',pie:'Una ruta de 100 km sale por la primera pregunta. A la segunda solo llegan las que miden menos de 80.'},
'Cuando ya has pasado la primera pregunta, sabes algo más. En el `elif` no hace falta escribir `km >= 40 and km < 80`, porque si se ha llegado hasta ahí es que no era 80 o más.']},
{t:'elif no es lo mismo que otro if',p:[
'Dos `if` seguidos son decisiones independientes y pueden ejecutarse los dos. Una cadena `if` / `elif` elige un único camino.',
'Usa `if` sueltos cuando las condiciones no se excluyen: un viaje puede llevar suplemento por equipaje y también por ser nocturno. Usa `elif` cuando un dato solo puede caer en una categoría.']},
{t:'Fronteras y casos que faltan',p:[
'La mayoría de los fallos están en los límites. Si el descuento es para menores de 12, ¿qué pasa con quien tiene 12? La diferencia entre `<` y `<=` afecta solo a ese valor, así que hay que probarlo.',
'Para cada frontera prueba tres valores: justo antes, justo en ella y justo después. Y pregúntate por los datos raros: cero, negativos, un texto vacío, un dato que falta.',
'Un `else` final que avisa de un caso inesperado es mejor que dejar pasar el dato sin decir nada.']},
{t:'Menos niveles',p:[
'Tres `if` uno dentro de otro obligan a recordar en qué situación estás. Una forma de evitarlo es tratar primero lo que no es válido y terminar.',
{codigo:'def precio(edad):\n    if edad < 0:\n        return None\n    if edad < 12:\n        return 5\n    return 9'},
'Cada `return` cierra un caso y lo que queda debajo ya no tiene que preocuparse por él. A estas comprobaciones iniciales se les llama **cláusulas de guarda**.']}
],
formal:[
{n:'Selección',f:'if C_{1}: B_{1}   elif C_{2}: B_{2}   …   else: B_{0}',d:'Se ejecuta el bloque de la primera condición verdadera, o B_{0} si no hay ninguna.'},
{n:'Condición efectiva del segundo bloque',f:'(not C_{1}) and C_{2}',d:'Explica por qué el orden cambia el resultado cuando las condiciones se solapan.'},
{n:'Valores que cuentan como falsos',f:'False, None, 0, 0.0, "", [], {}, set()',d:'Todo lo demás cuenta como verdadero. `if lista:` pregunta si la lista tiene algo.'},
{n:'Expresión condicional',f:'valor_si if condición else valor_no',d:'Produce un valor. Conviene para elegir entre dos opciones breves.'}],
ejemplo:{t:'Clasificar rutas con dos órdenes distintos',p:['La versión A pregunta primero por `km >= 80` y después por `km >= 40`. La B hace lo contrario. Las dos terminan con un `else` que devuelve «corta».'],
traza:{cab:['km','Versión A','Versión B','¿Coinciden?'],filas:[['20','corta','corta','Sí'],['39','corta','corta','Sí'],['40','media','media','Sí'],['79','media','media','Sí'],['80','larga','media','No'],['120','larga','media','No']]},
fin:['En la versión B, «larga» no puede salir nunca: cualquier número que sea 80 o más también es 40 o más. Es una **rama inalcanzable**.','Si solo hubieras probado con 20 y 50, las dos versiones habrían parecido iguales.']},
codigo:[{t:'Tarifa con fronteras',p:['El programa prueba a propósito los valores a cada lado de los límites. Compara la salida con las reglas: gratis hasta 3 años, reducida hasta 11 y normal desde 12.'],
src:String.raw`def tarifa(edad):
    if edad < 0:
        return "edad no válida"
    if edad <= 3:
        return "gratis"
    if edad <= 11:
        return "reducida"
    return "normal"

for edad in [-1, 0, 3, 4, 11, 12, 40]:
    print(edad, tarifa(edad))`,
observa:['Cambia `<= 11` por `< 11` y mira qué edades cambian. Solo una.','Mueve la comprobación de `edad <= 11` por encima de la de 3 y observa que «gratis» desaparece.']}],
ejercicios:[
{p:'Se parte de `x = 15`. Hay un `if x > 10: x = x - 10` y después, como `if` independiente, `if x < 10: x = x * 2`. ¿Cuánto vale x al final?',r:10,pista:'El segundo `if` usa el valor nuevo.',sol:'15 supera 10 y pasa a 5. Como 5 es menor que 10, se duplica y queda 10. Con `elif` en lugar del segundo `if`, el resultado sería 5.',py:'x=15\nif x>10: x-=10\nif x<10: x*=2\nprint(x)'},
{p:'Un envío cuesta 4 € hasta 2 kg incluidos y 7 € hasta 10 kg incluidos. Por encima son 7 € más 1 € por cada kilo que pase de 10. ¿Cuánto cuesta enviar 13 kg?',r:10,u:'€',pista:'Solo se cobran aparte los kilos por encima de 10.',sol:'7 + (13 − 10) × 1 = 10 €.',py:'k=13\nprint(4 if k<=2 else 7 if k<=10 else 7+(k-10))'},
{p:'Una función tiene tres `if` independientes, uno detrás de otro, sin `return` dentro. ¿Cuántas combinaciones distintas de caminos puede seguir la ejecución como máximo?',r:8,u:'caminos',pista:'Cada uno se cumple o no se cumple.',sol:'2 × 2 × 2 = 8. Por eso conviene separar las decisiones en funciones pequeñas que se puedan probar por separado.',py:'print(2**3)'}],
reto:{t:'Piedra, papel o tijera',p:['Escribe `ganador(a, b)`. Recibe dos textos entre `"piedra"`, `"papel"` y `"tijera"`, y devuelve 0 si empatan, 1 si gana el primero o 2 si gana el segundo.'],
plantilla:String.raw`def ganador(a, b):
    if a == b:
        return 0
    # Decide en qué casos gana a
    return None`,
solucion:String.raw`def ganador(a, b):
    if a == b:
        return 0
    if (a == "piedra" and b == "tijera") or (a == "papel" and b == "piedra") or (a == "tijera" and b == "papel"):
        return 1
    return 2`,
casos:[['ganador("piedra", "piedra")','0'],['ganador("piedra", "tijera")','1'],['ganador("papel", "tijera")','2'],['ganador("tijera", "papel")','1'],['ganador("piedra", "papel")','2']],
comentario:'Hay nueve combinaciones, pero solo tres dan la victoria al primero. Descartado el empate, lo que no es un 1 es un 2. Con un diccionario que diga a quién vence cada opción quedaría aún más corto: `return 1 if vence[a] == b else 2`.'},
practica:['Las reglas de negocio, como descuentos, permisos o tarifas, acaban siendo condicionales. Pide siempre los límites exactos. «Gratis para pequeños» no se puede programar y «hasta 3 años incluidos» sí.','Si una cadena de `elif` solo traduce un valor en otro, un diccionario es más claro y se amplía sin tocar la lógica: `precios = {"infantil": 5, "adulto": 9}`.','Cuando la lista de reglas crece, haz una tabla con todas las combinaciones antes de programar. Los huecos se ven enseguida.'],
errores:[
['Poner antes la condición más amplia','Las de debajo quedan inalcanzables. Ordena de la más exigente a la menos.'],
['Comparar con True','`if valido == True` funciona, pero sobra la mitad. Escribe `if valido`.'],
['Usar if lista cuando 0 o "" son datos válidos','`if temperatura:` trata 0 grados como si faltara el dato. Pregunta `if temperatura is not None`.'],
['Dejar una rama sin return','Si una función llega al final sin `return`, devuelve `None`. El fallo aparece más tarde, en otro sitio.']],
test:[
['En una cadena if / elif / else, ¿cuántos bloques se ejecutan?',['Uno','Todos los que se cumplan','Ninguno o todos'],0,'El de la primera condición verdadera, o el del `else`.'],
['¿Qué diferencia hay entre dos `if` seguidos y un `if` con `elif`?',['Ninguna, los dos se ejecutan igual','Los dos if pueden ejecutarse ambos','elif solo admite comparar números'],1,'Son decisiones independientes. Con `elif`, si se cumple la primera no se mira la segunda.'],
['La regla es «menos de 12 años». ¿Qué valores conviene probar?',['5, 30 y 60','11, 12 y 13','Solo el 12'],1,'Los fallos aparecen en la frontera y a sus lados.'],
['¿Qué cuenta como falso en un `if`?',['Una lista vacía','El texto "False"','El número −1'],0,'Los contenedores vacíos cuentan como falsos. Un texto no vacío cuenta como verdadero, diga lo que diga.'],
['¿Qué es una cláusula de guarda?',['Un `else` al final que recoge los casos que no se han previsto','Un comentario que avisa de los datos no válidos','Una comprobación al principio que termina si el dato no sirve'],2,'Permite que el resto del código trabaje ya con datos válidos y con menos niveles.']],
fuentes:[['Tutorial de Python · Más herramientas para control de flujo','https://docs.python.org/es/3/tutorial/controlflow.html']]
})

ampliar('09.05',{
minutos:60,
clave:'Un bucle repite un bloque. Con for recorres algo que ya tienes y con while repites mientras se cumpla una condición. Casi todos los bucles útiles siguen uno de estos patrones: acumular, contar, buscar o filtrar.',
objetivos:['Elegir entre for y while según se conozca o no el número de vueltas.','Seguir a mano un bucle con una tabla.','Reconocer los patrones de acumulador, contador, máximo, búsqueda y filtro.','Demostrar que un while termina.'],
requiere:['09.04','09.03'],
abre:['09.06','12.01'],
desarrollo:[
{t:'for: recorrer',p:[
'`for tramo in [4, 6, 3]:` ejecuta su bloque tres veces. En cada vuelta, `tramo` toma el siguiente valor. Sirve para listas, textos, diccionarios, archivos y cualquier cosa que se pueda recorrer.',
'Para repetir un número de veces está `range`. `range(5)` produce 0, 1, 2, 3 y 4. El final nunca se incluye. `range(2, 10, 3)` empieza en 2, avanza de 3 en 3 y da 2, 5 y 8.',
'Si necesitas la posición y el valor, usa `enumerate`. Para recorrer dos listas a la vez, `zip`. Son más claros que manejar índices a mano y evitan salirse de la lista.']},
{t:'while: repetir hasta que cambie algo',p:[
'`while` comprueba la condición antes de cada vuelta. Se usa cuando no se sabe cuántas harán falta: leer hasta que no quede nada, dividir hasta llegar a uno, reintentar hasta que funcione.',
'Dentro del bucle algo tiene que acercar la condición a ser falsa. Si te olvidas de actualizar la variable, el programa no acaba. En la terminal se detiene con Ctrl + C. En esta página se corta solo a los pocos segundos.',
'Para estar seguro de que termina, busca una cantidad entera que disminuya en cada vuelta y no pueda bajar de cierto valor. En `while n > 1: n = n // 2`, esa cantidad es n.']},
{t:'Los patrones que se repiten',p:[
{tabla:{cab:['Patrón','Antes del bucle','En cada vuelta'],filas:[['Acumulador','total = 0','total = total + x'],['Contador','cuenta = 0','si cumple, cuenta = cuenta + 1'],['Máximo','mayor = lista[0]','si x > mayor, mayor = x'],['Búsqueda','encontrado = None','si es el que busco, guardar y salir'],['Filtro','elegidos = []','si cumple, elegidos.append(x)']]}},
'La inicialización va **antes** del bucle. Si pones `total = 0` dentro, cada vuelta borra lo acumulado y al final solo queda el último elemento.',
'Para el máximo se empieza con el primer elemento y no con cero. Con temperaturas de −5 y −2, empezar en cero daría 0, un valor que ni siquiera está en la lista.']},
{t:'Salir antes o saltar una vuelta',p:[
'`break` termina el bucle en el acto. Es lo natural en una búsqueda: al encontrar el elemento, no hace falta seguir. `continue` salta a la vuelta siguiente y sirve para descartar datos no válidos sin añadir otro nivel de sangría.',
'Si dentro de un bucle hay otro, `break` solo sale del interior.']},
{t:'Bucles dentro de bucles',p:[
'El bucle interior completa todas sus vueltas por cada vuelta del exterior. Con 3 filas y 4 columnas son 12 ejecuciones. Es la forma de recorrer una tabla, un tablero o todas las parejas de una lista.',
'El trabajo crece deprisa: con mil elementos fuera y mil dentro ya son un millón de vueltas. En [[12.01]] aprenderás a calcular ese coste.']}
],
formal:[
{n:'Rango',f:'range(a, b, p) = a, a + p, a + 2p, …  mientras sea menor que b',d:'Con p > 0. Si p es 1, tiene b − a elementos cuando b ≥ a.'},
{n:'Invariante de un acumulador',f:'tras k vueltas, total = x_{1} + x_{2} + … + x_{k}',d:'Una frase que es cierta después de cada vuelta. Con k = 0 da el valor inicial, cero.'},
{n:'Terminación de while',f:'existe una medida entera ≥ 0 que disminuye en cada vuelta',d:'No puede disminuir para siempre, así que el bucle se detiene.'},
{n:'Bucles anidados',f:'vueltas = Σ (vueltas interiores de cada vuelta exterior)',d:'Si las interiores son siempre m y las exteriores n, el total es n · m.'}],
ejemplo:{t:'El mejor tramo y su posición',p:['Se busca el tramo más largo de `[4, 10, 3, 12, 7]` y en qué posición está. Se guardan los dos datos y solo se actualizan cuando aparece uno mayor.',{codigo:'mayor, donde = tramos[0], 0\nfor i, km in enumerate(tramos):\n    if km > mayor:\n        mayor, donde = km, i'}],
traza:{cab:['i','km','¿km > mayor?','mayor','donde'],filas:[['antes','','','4','0'],['0','4','4 > 4, no','4','0'],['1','10','10 > 4, sí','10','1'],['2','3','no','10','1'],['3','12','12 > 10, sí','12','3'],['4','7','no','12','3']]},
fin:['Con `>` se queda con el primero de los empatados. Con `>=` se quedaría con el último. Las dos opciones pueden ser correctas, pero hay que elegirla a propósito.','La lista no puede estar vacía, porque `tramos[0]` fallaría. Habría que comprobarlo antes.']},
codigo:[{t:'Cuatro patrones en un solo recorrido',p:['El programa suma, cuenta, filtra y busca. Cada tarea necesita su propia variable inicial.'],
src:String.raw`tramos = [4, 10, 3, 12, 7]

total = 0
largos = 0
cortos = []
primero_doble_cifra = None

for km in tramos:
    total += km
    if km >= 7:
        largos += 1
    else:
        cortos.append(km)
    if primero_doble_cifra is None and km >= 10:
        primero_doble_cifra = km

print("Total:", total, " Media:", total / len(tramos))
print("Largos:", largos, " Cortos:", cortos)
print("Primero de dos cifras:", primero_doble_cifra)`,
observa:['Mueve `total = 0` dentro del bucle y ejecuta. El total pasa a valer 7, que es el último tramo.']},
{t:'Un while que no sabe cuántas vueltas dará',p:['Se ahorran 50 € al mes y el dinero crece un 1 % mensual. ¿Cuántos meses hacen falta para llegar a 1.000 €? Son cifras inventadas para practicar.'],
src:String.raw`ahorro = 0
meses = 0
while ahorro < 1000:
    ahorro = ahorro * 1.01 + 50
    meses += 1
    if meses % 6 == 0:
        print(f"Mes {meses}: {ahorro:.2f}")
print(f"Llega en el mes {meses} con {ahorro:.2f}")`,
observa:['La condición se comprueba al principio de cada vuelta. Cambia el 50 por 0 y piensa qué ocurriría antes de ejecutarlo.']}],
ejercicios:[
{p:'¿Cuántos números produce `range(3, 20, 4)`?',r:5,u:'números',pista:'Escríbelos: 3, 7…',sol:'3, 7, 11, 15 y 19. El siguiente sería 23, que ya pasa de 20.',py:'print(len(range(3,20,4)))'},
{p:'¿Cuánto vale `n` al terminar? Empieza en 100 y el bucle es `while n > 5: n = n // 3`.',r:3,pista:'100, 33, 11…',sol:'100, 33, 11, 3. Con 3 la condición es falsa y se detiene.',py:'n=100\nwhile n>5: n//=3\nprint(n)'},
{p:'¿Cuántas veces se ejecuta el `print` interior? `for i in range(4):` y dentro `for j in range(i, 4): print(i, j)`.',r:10,u:'veces',pista:'El interior da 4 vueltas, luego 3…',sol:'4 + 3 + 2 + 1 = 10. Son las parejas con j mayor o igual que i.',py:'print(sum(1 for i in range(4) for j in range(i,4)))'}],
reto:{t:'La racha más larga',p:['`racha(dias)` recibe una lista de kilómetros por día y devuelve el mayor número de días seguidos con más de cero kilómetros. En `[5, 3, 0, 2, 4, 6, 0]` la respuesta es 3.'],
plantilla:String.raw`def racha(dias):
    actual = 0
    mejor = 0
    for km in dias:
        # Alarga la racha actual o empieza de nuevo
        pass
    return mejor`,
solucion:String.raw`def racha(dias):
    actual = 0
    mejor = 0
    for km in dias:
        if km > 0:
            actual += 1
            if actual > mejor:
                mejor = actual
        else:
            actual = 0
    return mejor`,
casos:[['racha([5, 3, 0, 2, 4, 6, 0])','3'],['racha([1, 1, 1, 1])','4'],['racha([0, 0, 5])','1'],['racha([0, 0])','0'],['racha([2, 0, 3, 3])','2']],
comentario:'La mejor racha se actualiza dentro del bucle. Si solo se comprobara al encontrar un cero, se perdería la que llega hasta el último día.'},
practica:['Muchos bucles ya están hechos: `sum`, `max`, `min`, `len`, `any` y `all` cubren los patrones habituales. Escríbelos a mano hasta entenderlos y después usa los de la biblioteca, que son más claros y rápidos.','Un filtro o una transformación breve se expresa bien con una comprensión: `[km for km in tramos if km < 7]`. Si necesitas varias condiciones y efectos, un bucle normal se lee mejor.','En programas que esperan algo externo, pon siempre un límite de intentos. Un `while` que reintenta sin fin puede dejar un servicio bloqueado.'],
errores:[
['Inicializar dentro del bucle','El acumulador vuelve a empezar en cada vuelta y solo conserva el último elemento.'],
['Quedarse corto o pasarse por uno','`range(1, 10)` llega hasta 9. Para incluir el 10 hay que escribir `range(1, 11)`.'],
['Modificar la lista que se está recorriendo','Al borrar un elemento, los siguientes se desplazan y alguno se salta. Construye una lista nueva.'],
['No actualizar la condición de while','El bucle no termina nunca. Comprueba qué línea acerca la condición a ser falsa.']],
test:[
['¿Qué imprime un acumulador iniciado a 0 si la lista está vacía?',['0','Un error','None'],0,'El bucle no da ninguna vuelta y la variable conserva su valor inicial.'],
['¿Cuál es el último número de `range(5)`?',['5','4','0'],1,'Empieza en cero y no incluye el final.'],
['No sabes cuántos intentos harán falta. ¿Qué bucle encaja mejor?',['for con range','Ninguno de los dos','while'],2,'Repite mientras se cumpla una condición. Añade un máximo de intentos para no esperar siempre.'],
['¿Qué hace `continue`?',['Termina el bucle','Pasa a la vuelta siguiente','Repite la vuelta actual'],1,'Lo que queda del bloque se salta solo en esa vuelta.'],
['¿Por qué no conviene empezar un máximo en 0?',['Porque todos los datos podrían ser negativos','Porque 0 es un entero y los datos pueden ser decimales','Porque el bucle se saltaría el primer dato'],0,'Devolvería 0 aunque no esté en los datos.']],
fuentes:[['Tutorial de Python · Más herramientas para control de flujo','https://docs.python.org/es/3/tutorial/controlflow.html'],['Tutorial de Python · Técnicas de iteración, en Estructuras de datos','https://docs.python.org/es/3/tutorial/datastructures.html']]
})

ampliar('09.06',{
minutos:60,
clave:'Una función pone nombre a un cálculo para poder usarlo sin pensar en cómo está hecho. Recibe datos por los parámetros y entrega un resultado con return. Lo que ocurre dentro no debería sorprender a quien la llama.',
objetivos:['Escribir funciones con parámetros, valores por defecto y return.','Distinguir devolver un valor de mostrarlo.','Predecir a qué variable se refiere un nombre dentro de una función.','Dividir un programa en funciones pequeñas que se puedan probar.'],
requiere:['09.04','09.05'],
abre:['09.08','10.06','10.07'],
desarrollo:[
{t:'Definir y llamar',p:[
'`def` crea la función, pero no ejecuta su contenido. El cuerpo se ejecuta cada vez que la **llamas** con paréntesis.',
{codigo:'def velocidad(km, horas):\n    return km / horas\n\nprint(velocidad(45, 1.5))'},
'`km` y `horas` son los **parámetros**, los nombres que usa la función por dentro. 45 y 1.5 son los **argumentos**, los valores de esa llamada concreta. También se pueden indicar por nombre: `velocidad(horas=1.5, km=45)`. Es más claro cuando hay varios números seguidos.']},
{t:'Devolver no es mostrar',p:[
'`return` termina la función y entrega un valor a quien la llamó. Ese valor se puede guardar, comparar o pasar a otra función. `print` solo escribe en la pantalla.',
'Una función que muestra el resultado y no lo devuelve parece funcionar, hasta que intentas usarla en otro cálculo. Sin `return`, la llamada vale `None`, y `2 * None` da un error.',
'Lo recomendable es que las funciones calculen y devuelvan, y que el programa principal decida si se muestra, se guarda o se envía.']},
{t:'Valores por defecto',p:[
'Un parámetro puede tener un valor para cuando no se indique: `def precio(base, iva=21)`. Así `precio(100)` y `precio(100, 10)` son válidas. Los que tienen valor por defecto van al final.',
{nota:'Nunca uses una lista o un diccionario como valor por defecto. Se crea una sola vez, al definir la función, y todas las llamadas comparten el mismo. Lo normal es poner `None` y crear la lista dentro.'}]},
{t:'Alcance: dónde vive cada nombre',p:[
'Los parámetros y las variables que asignas dentro de una función son **locales**: se crean al llamarla y desaparecen al terminar. Puede haber un `total` fuera y otro dentro sin que se estorben.',
'Si dentro lees un nombre que no es local, Python lo busca en las funciones que la rodean, después en el archivo y por último entre los nombres incorporados, como `len`. Es la regla LEGB, por las iniciales en inglés.',
{figura:'<svg viewBox="0 0 560 226" role="img" aria-label="Cuatro cajas, una dentro de otra: nombres incorporados, archivo, función que rodea y función local"><rect x="20" y="8" width="520" height="208" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="36" y="31" fill="#49645f">Incorporados: len, print, sum</text><rect x="60" y="44" width="440" height="160" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="76" y="67" fill="#49645f">Archivo: iva, total</text><rect x="100" y="80" width="360" height="112" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="116" y="103" fill="#49645f">Función que la rodea: base</text><rect x="140" y="116" width="280" height="64" rx="7" fill="#b4edcf"/><text x="156" y="139" fill="#10312b">Local: km, total</text><text x="156" y="164" fill="#0e6e62" font-size="13">la búsqueda empieza aquí</text></svg>',pie:'La búsqueda va de dentro hacia fuera y se queda con el primero que encuentra. Por eso el `total` local tapa al del archivo.'},
'Leer una variable de fuera funciona. Asignarla, en cambio, crea una local nueva, y la de fuera no cambia. Se puede forzar con `global`, pero casi siempre es mejor recibir el dato como parámetro y devolver el nuevo valor.']},
{t:'Cómo dividir un programa',p:[
'Una buena función hace una sola cosa y su nombre la describe con un verbo o con el resultado: `leer_tramos`, `media`, `es_valido`. Si para nombrarla necesitas una «y», probablemente son dos.',
'Separa la entrada, el cálculo y la salida. El cálculo queda en funciones que puedes probar con datos conocidos, sin archivos ni pantalla. Lo viste en [[01.08]] y volverá en [[10.06]].']}
],
formal:[
{n:'Llamada',f:'f(e_{1}, …, e_{n})  →  se evalúan los argumentos, se vinculan a los parámetros y se ejecuta el cuerpo',d:'Los argumentos se calculan antes de entrar en la función.'},
{n:'Valor de una llamada',f:'el de la expresión que sigue a return, o None si no se ejecuta ninguno',d:'`return` sin nada también devuelve None.'},
{n:'Búsqueda de nombres',f:'Local → Función que la rodea → Archivo → Incorporados',d:'Se usa el primero que aparezca. Es la regla LEGB.'},
{n:'Contrato',f:'si se cumplen las condiciones de entrada, el resultado cumple lo prometido',d:'Se resume en una línea de documentación bajo el def, entre tres comillas.'}],
ejemplo:{t:'Seguir una llamada dentro de otra',p:['Lee el programa y anticipa cada fila. Presta atención a que hay dos variables llamadas `x`.',{codigo:'def doble(x):\n    x = x * 2\n    return x\n\ndef calcular(a):\n    b = doble(a) + 1\n    return b\n\nx = 5\ny = calcular(x)\nprint(x, y)'}],
traza:{cab:['Momento','Dónde','Variables locales','Qué pasa'],filas:[['1','Archivo','','x vale 5 y se llama a calcular(5)'],['2','calcular','a = 5','Necesita doble(5)'],['3','doble','x = 5','Es otra x, local'],['4','doble','x = 10','Devuelve 10 y su x desaparece'],['5','calcular','a = 5, b = 11','Devuelve 11'],['6','Archivo','','y vale 11. Se muestra 5 11']]},
fin:['La `x` del archivo sigue valiendo 5. La asignación dentro de `doble` solo tocó su variable local.','Cada llamada tiene su propio juego de variables. Por eso una función puede llamarse a sí misma, que es el tema de [[09.08]].']},
codigo:[{t:'Separar cálculo y presentación',p:['Las dos primeras funciones calculan. Solo la última escribe en pantalla.'],
src:String.raw`def media(valores):
    """Devuelve la media, o None si no hay valores."""
    if not valores:
        return None
    return sum(valores) / len(valores)

def resumen(tramos, objetivo=30):
    total = sum(tramos)
    return {
        "total": total,
        "media": media(tramos),
        "cumple": total >= objetivo,
    }

def mostrar(r):
    for nombre, valor in r.items():
        print(f"{nombre}: {valor}")

mostrar(resumen([4, 10, 3, 12, 7]))
print("---")
mostrar(resumen([5, 6], objetivo=10))
print(media([]))`,
observa:['Quita el `return` de `media` y ejecuta. La media aparece como `None`: el cálculo se hace y se pierde.']},
{t:'La trampa de la lista por defecto',p:['Las dos funciones parecen iguales. Llama dos veces a cada una y compara.'],
src:String.raw`def apuntar_mal(km, lista=[]):
    lista.append(km)
    return lista

def apuntar_bien(km, lista=None):
    if lista is None:
        lista = []
    lista.append(km)
    return lista

print(apuntar_mal(4), end=" ")
print(apuntar_mal(9))
print(apuntar_bien(4), end=" ")
print(apuntar_bien(9))`,
observa:['En la primera, la segunda llamada encuentra el 4 de la anterior.']}],
ejercicios:[
{p:'Con `def f(a, b=3): return a * b`, ¿cuánto vale `f(2) + f(2, 5)`?',r:16,pista:'La primera llamada usa el valor por defecto.',sol:'f(2) es 2 × 3 = 6. f(2, 5) es 10. La suma es 16.',py:'f=lambda a,b=3:a*b\nprint(f(2)+f(2,5))'},
{p:'¿Qué número muestra este programa? `n = 10`, `def cambiar(): n = 20`, después `cambiar()` y `print(n)`.',r:10,pista:'¿De quién es la n que se asigna dentro?',sol:'La asignación crea una variable local que desaparece al terminar. La de fuera sigue en 10.',py:'n=10\ndef c():\n    n=20\nc()\nprint(n)'},
{p:'Con `def g(x): return x + 1`, ¿cuánto vale `g(g(g(4)) * 2)`?',r:13,pista:'Empieza por la llamada más interior.',sol:'g(4) = 5, g(5) = 6, 6 × 2 = 12 y g(12) = 13.',py:'g=lambda x:x+1\nprint(g(g(g(4))*2))'}],
reto:{t:'Ritmo de carrera',p:['Escribe `ritmo(km, minutos, segundos=0)`. Devuelve el ritmo por kilómetro como un texto con minutos y segundos, por ejemplo `"5:06"`. Descarta la fracción de segundo. Si los kilómetros no son positivos, devuelve `None`.','Con 10 km en 51 minutos son 306 segundos por kilómetro, es decir, 5:06.'],
plantilla:String.raw`def ritmo(km, minutos, segundos=0):
    # 1. Comprueba km  2. Pasa todo a segundos  3. Reparte con // y %
    return ""`,
solucion:String.raw`def ritmo(km, minutos, segundos=0):
    if km <= 0:
        return None
    por_km = int((minutos * 60 + segundos) / km)
    return f"{por_km // 60}:{por_km % 60:02d}"`,
casos:[['ritmo(10, 51)','"5:06"'],['ritmo(5, 25)','"5:00"'],['ritmo(5, 22, 30)','"4:30"'],['ritmo(0, 30)','None'],['ritmo(21, 105)','"5:00"']],
comentario:'El formato `:02d` evita escribir «5:6». Devolver un texto está bien aquí porque es el último paso. Si otro cálculo necesitara el ritmo, convendría devolver los segundos.'},
practica:['En un proyecto real pasas más tiempo leyendo código que escribiéndolo. Una función bien nombrada permite entender el programa sin abrirla.','Las funciones que reciben todo por parámetros y no dependen de variables globales se prueban con una línea. Las que leen y cambian datos de fuera obligan a preparar todo el entorno antes de cada prueba.','Si copias y pegas un bloque y cambias dos valores, esos dos valores son los parámetros de la función que te falta.'],
errores:[
['Olvidar los paréntesis al llamar','`velocidad` es la función. `velocidad(45, 1.5)` es su resultado. Mostrar la primera escribe algo como `<function velocidad …>`.'],
['Imprimir en vez de devolver','El resultado se ve, pero no se puede usar. La llamada vale `None`.'],
['Escribir código después de return','No se ejecuta nunca, porque `return` termina la función.'],
['Cambiar una lista recibida sin avisar','El parámetro apunta a la misma lista de fuera. Un `append` dentro la modifica también para quien llamó. Haz una copia si no es lo que quieres.']],
test:[
['¿Qué devuelve una función sin `return`?',['0','None','Un texto vacío'],1,'Toda llamada tiene un valor. Si no se indica, es None.'],
['¿Cuándo se ejecuta el cuerpo de una función?',['Al llamarla','Al leer la línea def','Al terminar el archivo'],0,'La definición solo la guarda con su nombre.'],
['Asignas `total = 0` dentro de una función y hay otro `total` en el archivo. ¿Qué ocurre?',['Cambia el del archivo','Es un error','Se crea uno local distinto'],2,'Las asignaciones dentro de una función son locales salvo que se declare otra cosa.'],
['¿Por qué es peligroso `def f(lista=[])`?',['Porque todas las llamadas comparten la misma lista','Porque las listas no pueden ser parámetros','Porque la lista ocupa mucha memoria'],0,'El valor por defecto se crea una vez, al definir la función.'],
['¿Qué función es más fácil de probar?',['La que lee un archivo y muestra el resultado','La que recibe los datos y devuelve el resultado','La que modifica una variable global'],1,'Basta con llamarla y comparar el valor devuelto.']],
fuentes:[['Tutorial de Python · Más herramientas para control de flujo, definir funciones','https://docs.python.org/es/3/tutorial/controlflow.html'],['Tutorial de Python · Ámbitos y espacios de nombres, en Clases','https://docs.python.org/es/3/tutorial/classes.html']]
})

ampliar('09.07',{
minutos:60,
clave:'Listas, tuplas, diccionarios y conjuntos guardan varios datos, pero responden bien a preguntas distintas. Elige según lo que vayas a preguntar: por posición, por nombre o si algo está.',
objetivos:['Elegir la colección adecuada para cada problema.','Usar índices, rodajas y métodos básicos sin salirse de los límites.','Contar y agrupar datos con un diccionario.','Distinguir copiar una colección de ponerle otro nombre.'],
requiere:['09.02','09.05'],
abre:['11.01','11.06','09.09'],
desarrollo:[
{t:'Cuatro colecciones',p:[
{tabla:{cab:['Tipo','Se escribe','Ordenada','Modificable','Pregunta natural'],filas:[['Lista','[4, 6, 3]','Sí','Sí','¿Qué hay en la posición 2?'],['Tupla','("Eva", 40)','Sí','No','¿Cuáles son los campos de este registro?'],['Diccionario','{"km": 12}','Por inserción','Sí','¿Qué valor tiene esta clave?'],['Conjunto','{3, 7}','No','Sí','¿Está este elemento?']]}},
'Elegir bien ahorra código. Si te ves recorriendo una lista para buscar un nombre una y otra vez, seguramente querías un diccionario.']},
{t:'Listas: posiciones y rodajas',p:[
'El primer elemento está en la posición 0. En una lista de n elementos la última es n − 1, y también se puede escribir como −1. Pedir una posición que no existe produce un `IndexError`.',
'Una **rodaja** `a[i:j]` crea una lista nueva desde i hasta j sin incluir j. `a[:3]` son los tres primeros y `a[-2:]` los dos últimos. Las rodajas no fallan si se pasan del final: devuelven lo que haya.',
{figura:'<svg viewBox="0 0 560 150" role="img" aria-label="Lista de cinco elementos con sus posiciones contadas desde el principio y desde el final, y la rodaja de 1 a 4"><text x="92" y="28" text-anchor="end" fill="#49645f" font-size="12">desde el inicio</text><text x="92" y="111" text-anchor="end" fill="#49645f" font-size="12">desde el final</text><text x="142" y="28" text-anchor="middle" fill="#49645f">0</text><rect x="104" y="40" width="76" height="44" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="142" y="67" text-anchor="middle" fill="#10312b">7</text><text x="142" y="111" text-anchor="middle" fill="#49645f">−5</text><text x="226" y="28" text-anchor="middle" fill="#49645f">1</text><rect x="188" y="40" width="76" height="44" rx="7" fill="#b4edcf"/><text x="226" y="67" text-anchor="middle" fill="#10312b">4</text><text x="226" y="111" text-anchor="middle" fill="#49645f">−4</text><text x="310" y="28" text-anchor="middle" fill="#49645f">2</text><rect x="272" y="40" width="76" height="44" rx="7" fill="#b4edcf"/><text x="310" y="67" text-anchor="middle" fill="#10312b">9</text><text x="310" y="111" text-anchor="middle" fill="#49645f">−3</text><text x="394" y="28" text-anchor="middle" fill="#49645f">3</text><rect x="356" y="40" width="76" height="44" rx="7" fill="#b4edcf"/><text x="394" y="67" text-anchor="middle" fill="#10312b">2</text><text x="394" y="111" text-anchor="middle" fill="#49645f">−2</text><text x="478" y="28" text-anchor="middle" fill="#49645f">4</text><rect x="440" y="40" width="76" height="44" rx="7" fill="#ffffff" stroke="#8fa8a0" stroke-width="2"/><text x="478" y="67" text-anchor="middle" fill="#10312b">5</text><text x="478" y="111" text-anchor="middle" fill="#49645f">−1</text><path d="M188 122V130H432V122" fill="none" stroke="#0e6e62" stroke-width="2"/><text x="310" y="146" text-anchor="middle" fill="#0e6e62">a[1:4]</text></svg>',pie:'La rodaja `a[1:4]` contiene 4, 9 y 2. El 5 está en la posición 4, que no entra.'},
'`append` añade al final, `insert` en medio, `pop` saca el último y `remove` borra la primera aparición de un valor. `sort` ordena la propia lista y devuelve `None`. `sorted` devuelve una lista nueva.']},
{t:'Diccionarios: buscar por clave',p:[
'Cada clave aparece una sola vez. Asignar otra vez la misma clave sustituye el valor. Las claves deben ser inmutables: números, textos o tuplas de valores inmutables.',
'`d["x"]` falla con `KeyError` si no existe. `d.get("x", 0)` devuelve el valor indicado en su lugar. Con eso se cuenta cualquier cosa en una línea: `cuenta[p] = cuenta.get(p, 0) + 1`.',
'Para recorrerlo, `for clave, valor in d.items()`. Internamente es una tabla hash, y por eso encontrar una clave no obliga a mirar todas. Está en [[11.06]].']},
{t:'Conjuntos y tuplas',p:[
'Un **conjunto** elimina repetidos y responde rápido a `x in s`. Permite las operaciones de [[03.03]]: unión con `|`, intersección con `&` y diferencia con `-`. El conjunto vacío se escribe `set()`, porque `{}` es un diccionario.',
'Una **tupla** agrupa datos que van juntos y no cambian, como una coordenada. Se puede desempaquetar: `nombre, tiempo = ("Eva", 40)`. Como es inmutable, sirve de clave: `mapa[(2, 3)] = "árbol"`.']},
{t:'Copiar o compartir',p:[
'`b = a` hace que los dos nombres señalen la misma lista. Un cambio con uno se ve con el otro. Para tener una copia se usa `a[:]`, `a.copy()` o `list(a)`.',
'Esa copia es **superficial**: crea una lista nueva, pero sus elementos son los mismos. Si la lista contiene otras listas, se siguen compartiendo. Para copiarlo todo está `copy.deepcopy`.',
'El caso más famoso es `[[0] * 3] * 2`. Parece una tabla de dos filas y es la misma fila dos veces. La forma correcta es `[[0] * 3 for _ in range(2)]`.']}
],
formal:[
{n:'Índices',f:'a[0], a[1], …, a[n − 1]      a[−k] = a[n − k]',d:'n es `len(a)`. Un índice fuera de rango es un error.'},
{n:'Rodaja',f:'a[i:j] tiene j − i elementos si 0 ≤ i ≤ j ≤ n',d:'Al no incluir j, a[:k] y a[k:] reparten la lista sin repetir ni perder nada.'},
{n:'Diccionario',f:'función parcial de claves en valores',d:'A cada clave le corresponde un valor como mucho.'},
{n:'Comprensión',f:'[f(x) for x in datos if condición]',d:'Equivale a un bucle que filtra, transforma y añade a una lista nueva.'},
{n:'Coste medio de buscar',f:'x in lista: Θ(n)      x in conjunto, clave in diccionario: Θ(1)',d:'Se explica en [[12.01]] y [[11.06]].'}],
ejemplo:{t:'Agrupar salidas por ciudad',p:['Tienes parejas de ciudad y kilómetros, y quieres el total de cada ciudad. La clave es la ciudad y el valor, la suma acumulada.',{codigo:'for ciudad, km in salidas:\n    total[ciudad] = total.get(ciudad, 0) + km'}],
traza:{cab:['Salida','get devuelve','total después'],filas:[['("León", 12)','0','{León: 12}'],['("Soria", 20)','0','{León: 12, Soria: 20}'],['("León", 8)','12','{León: 20, Soria: 20}'],['("Ávila", 5)','0','{León: 20, Soria: 20, Ávila: 5}']]},
fin:['Con una lista de parejas habría que buscar la ciudad en cada vuelta para saber si ya estaba. El diccionario lo resuelve con una consulta.','Si en lugar del total quisieras todas las salidas, el valor sería una lista: `grupos.setdefault(ciudad, []).append(km)`.']},
codigo:[{t:'Contar palabras y sacar conclusiones',p:['Un diccionario para contar, un conjunto para los distintos y una lista ordenada para presentar.'],
src:String.raw`texto = "sol lluvia sol viento sol lluvia niebla"
palabras = texto.split()

cuenta = {}
for p in palabras:
    cuenta[p] = cuenta.get(p, 0) + 1

print("Distintas:", len(set(palabras)))
for p, veces in sorted(cuenta.items(), key=lambda x: (-x[1], x[0])):
    print(f"{p:<8}{veces}")

frecuentes = [p for p in cuenta if cuenta[p] >= 2]
print("Al menos dos veces:", frecuentes)
print("Tres primeras:", palabras[:3], " Última:", palabras[-1])`,
observa:['La clave de ordenación `(-x[1], x[0])` ordena primero por veces, de mayor a menor, y después por orden alfabético.']},
{t:'Compartir sin querer',p:['Predice las tres líneas antes de ejecutar.'],
src:String.raw`a = [1, 2]
b = a
c = a[:]
b.append(3)
print(a, c)

mal = [[0] * 3] * 2
mal[0][0] = 9
print(mal)

bien = [[0] * 3 for _ in range(2)]
bien[0][0] = 9
print(bien)`,
observa:['En `mal`, cambiar una fila cambia las dos, porque son la misma lista con dos posiciones.']}],
ejercicios:[
{p:'Con `a = [5, 8, 2, 9, 4]`, ¿cuánto suma `a[1:4]`?',r:19,pista:'La posición 4 no entra.',sol:'La rodaja es [8, 2, 9] y suma 19.',py:'a=[5,8,2,9,4]\nprint(sum(a[1:4]))'},
{p:'¿Cuántas claves tiene `d` al final? `d = {"a": 1, "b": 2}`, `d["c"] = 3`, `d["a"] = 9` y `del d["b"]`.',r:2,u:'claves',pista:'Asignar una clave que ya existe no añade otra.',sol:'Quedan "a", con valor 9, y "c".',py:'d={"a":1,"b":2}\nd["c"]=3\nd["a"]=9\ndel d["b"]\nprint(len(d))'},
{p:'¿Cuántos elementos tiene `{1, 2, 3, 4} & {3, 4, 5} | {9}`?',r:3,u:'elementos',pista:'& va antes que |.',sol:'La intersección es {3, 4}. Al unir el 9 quedan tres elementos.',py:'print(len({1,2,3,4}&{3,4,5}|{9}))'}],
reto:{t:'Agrupar palabras por su inicial',p:['Escribe `por_inicial(palabras)`. Devuelve un diccionario cuyas claves son las primeras letras y cuyos valores son listas con las palabras, en el orden en que aparecen. Todas las palabras tienen al menos una letra.'],
plantilla:String.raw`def por_inicial(palabras):
    grupos = {}
    for p in palabras:
        # ¿Existe ya la lista de esa inicial?
        pass
    return grupos`,
solucion:String.raw`def por_inicial(palabras):
    grupos = {}
    for p in palabras:
        inicial = p[0]
        if inicial not in grupos:
            grupos[inicial] = []
        grupos[inicial].append(p)
    return grupos`,
casos:[['por_inicial(["sol", "mar", "sal"])','{"s": ["sol", "sal"], "m": ["mar"]}'],['por_inicial([])','{}'],['por_inicial(["a"])','{"a": ["a"]}'],['por_inicial(["uva", "uno", "uva"])','{"u": ["uva", "uno", "uva"]}']],
comentario:'Dos diccionarios son iguales si tienen las mismas claves con los mismos valores, sin que importe el orden. `collections.defaultdict(list)` ahorra la comprobación.'},
practica:['Los datos que devuelven las aplicaciones web suelen llegar en JSON, que combina diccionarios y listas. Una lista de diccionarios, uno por registro, es la forma más habitual de tener una tabla pequeña en memoria.','Para cruzar dos listas de datos, convierte una en diccionario con el identificador como clave. Recorres la otra y consultas. Es la misma idea que usa una base de datos en [[15.05]].','Si un registro tiene muchos campos fijos y operaciones propias, un diccionario se queda corto y conviene una clase. Lo verás en [[10.02]].'],
errores:[
['Escribir lista = lista.sort()','`sort` ordena la lista y devuelve None. Acabas de perder la lista. Usa `lista.sort()` o `lista = sorted(lista)`.'],
['Borrar mientras se recorre','Los elementos se desplazan y alguno se salta. Construye una lista nueva con una comprensión.'],
['Confundir el índice con el valor','`for x in lista` da los valores. Usar `lista[x]` dentro suele ser un error.'],
['Creer que = copia','Solo añade otro nombre a la misma colección.']],
test:[
['¿Qué devuelve `[4, 6, 3][1]`?',['4','6','3'],1,'Las posiciones empiezan en cero.'],
['¿Qué colección conviene para saber muchas veces si un código está en una lista de 100.000?',['Una lista','Una tupla','Un conjunto'],2,'Comprueba la pertenencia en un tiempo medio constante.'],
['¿Qué hace `d.get("x", 0)` si no existe la clave?',['Devuelve 0','Crea la clave con 0','Falla con KeyError'],0,'Solo consulta. El diccionario no cambia.'],
['Tras `b = a[:]`, añades un número a b. ¿Cambia a?',['Sí','No','Solo si a está vacía'],1,'La rodaja completa crea otra lista.'],
['¿Cuál de estos valores puede ser clave de un diccionario?',['[1, 2]','{1, 2}','(1, 2)'],2,'La tupla de números es inmutable. Las listas y los conjuntos se pueden modificar.']],
fuentes:[['Tutorial de Python · Estructuras de datos','https://docs.python.org/es/3/tutorial/datastructures.html'],['Python · Coste de las operaciones con listas, diccionarios y conjuntos (inglés)','https://docs.python.org/es/3/builtins/time-complexity.html']]
})

ampliar('09.08',{
minutos:60,
clave:'Una función recursiva resuelve un problema llamándose con uno más pequeño. Funciona si hay un caso que se responde directamente y cada llamada se acerca a él. Para escribirla, confía en que la llamada pequeña ya da el resultado correcto.',
objetivos:['Identificar el caso base y el paso recursivo.','Dibujar la pila de llamadas y seguir los valores que vuelven.','Resolver problemas con estructura anidada, como carpetas dentro de carpetas.','Decidir cuándo un bucle es mejor.'],
requiere:['09.06','03.05'],
abre:['12.05','12.09','12.10','11.07'],
desarrollo:[
{t:'Un problema dentro de otro igual',p:[
'La suma de los enteros de 1 a n se puede definir con otra suma: es n más la suma hasta n − 1. Y la suma hasta 0 es 0. Con esas dos frases está todo.',
{codigo:'def suma(n):\n    if n == 0:\n        return 0\n    return n + suma(n - 1)'},
'La primera parte es el **caso base**, que responde sin volver a llamar. La segunda es el **paso recursivo**, que reduce el problema y combina el resultado. Si falta la primera o si el paso no acerca a ella, las llamadas no terminan.']},
{t:'Qué ocurre en la memoria',p:[
'`suma(3)` no puede acabar hasta conocer `suma(2)`. Queda en espera, con su propia variable n, y se abre otra llamada. Las llamadas pendientes se apilan. Al llegar al caso base, los resultados vuelven en orden contrario.',
{figura:'<svg viewBox="0 0 560 226" role="img" aria-label="Pila de llamadas de suma(3): se abren de 3 a 0 y los resultados vuelven 0, 1, 3 y 6"><text x="150" y="18" text-anchor="middle" fill="#49645f" font-size="13">se abren</text><text x="390" y="18" text-anchor="middle" fill="#49645f" font-size="13">terminan</text><rect x="200" y="28" width="140" height="34" rx="7" fill="#b4edcf"/><text x="270" y="50" text-anchor="middle" fill="#10312b">suma(3)</text><path d="M150 45L150 81" stroke="#8fa8a0" stroke-width="2"/><path d="M150 91L145 81L155 81Z" fill="#8fa8a0"/><path d="M390 95L390 59" stroke="#0e6e62" stroke-width="2"/><path d="M390 49L395 59L385 59Z" fill="#0e6e62"/><text x="410" y="50" fill="#0e6e62">devuelve 6</text><rect x="200" y="78" width="140" height="34" rx="7" fill="#b4edcf"/><text x="270" y="100" text-anchor="middle" fill="#10312b">suma(2)</text><path d="M150 95L150 131" stroke="#8fa8a0" stroke-width="2"/><path d="M150 141L145 131L155 131Z" fill="#8fa8a0"/><path d="M390 145L390 109" stroke="#0e6e62" stroke-width="2"/><path d="M390 99L395 109L385 109Z" fill="#0e6e62"/><text x="410" y="100" fill="#0e6e62">devuelve 3</text><rect x="200" y="128" width="140" height="34" rx="7" fill="#b4edcf"/><text x="270" y="150" text-anchor="middle" fill="#10312b">suma(1)</text><path d="M150 145L150 181" stroke="#8fa8a0" stroke-width="2"/><path d="M150 191L145 181L155 181Z" fill="#8fa8a0"/><path d="M390 195L390 159" stroke="#0e6e62" stroke-width="2"/><path d="M390 149L395 159L385 159Z" fill="#0e6e62"/><text x="410" y="150" fill="#0e6e62">devuelve 1</text><rect x="200" y="178" width="140" height="34" rx="7" fill="#103b34"/><text x="270" y="200" text-anchor="middle" fill="#ffffff">suma(0)</text><text x="410" y="200" fill="#0e6e62">devuelve 0</text><text x="132" y="50" text-anchor="end" fill="#49645f" font-size="13">primera</text><text x="132" y="200" text-anchor="end" fill="#49645f" font-size="13">caso base</text></svg>',pie:'La primera en abrirse es la última en terminar. Mientras espera, cada llamada guarda su propia `n`.'},
'Cada llamada pendiente ocupa memoria. Por eso Python limita la profundidad, normalmente a unas mil llamadas, y al superarla lanza `RecursionError`. Sumar hasta 100.000 de esta forma no funciona, aunque la lógica sea correcta.']},
{t:'Cómo pensarla sin marearse',p:[
'Seguir mentalmente todas las llamadas solo sirve con ejemplos pequeños. Para escribir una función recursiva, haz tres preguntas:',
{lista:['¿Cuál es la entrada más pequeña y qué respuesta tiene?','Si alguien me diera resuelto el problema un poco más pequeño, ¿cómo completaría el mío?','¿Es más pequeño de verdad en todos los casos?']},
'Es el mismo razonamiento que la demostración por inducción de [[03.05]]. El caso base es el primer escalón. Suponer que la llamada pequeña es correcta es la hipótesis de inducción.']},
{t:'Donde de verdad brilla: estructuras anidadas',p:[
'Para sumar números en fila es más natural un bucle. La recursión destaca cuando los datos contienen datos del mismo tipo: carpetas con carpetas dentro, comentarios con respuestas, menús con submenús o expresiones con paréntesis.',
'No sabes cuántos niveles habrá, así que no puedes escribir un número fijo de bucles anidados. Una función que trata un nivel y se llama para los de dentro lo resuelve en pocas líneas.']},
{t:'Dos llamadas en vez de una',p:[
'Si cada llamada abre otras dos, el número total puede dispararse. La versión directa de Fibonacci calcula los mismos valores muchas veces y es impracticable con n moderado. La solución es guardar resultados, como en [[12.09]].',
'No siempre es malo. En la ordenación por mezcla también hay dos llamadas, pero sobre mitades distintas, y no se repite nada.']}
],
formal:[
{n:'Definición recursiva',f:'f(base) = valor      f(n) = combinar(n, f(n − 1))',d:'El tamaño puede reducirse de otras formas: la mitad, el resto de la lista o un subárbol.'},
{n:'Terminación',f:'cada llamada reduce una medida entera que no baja de cero',d:'Y todos los valores a los que se puede llegar terminan en un caso base.'},
{n:'Profundidad',f:'máximo de llamadas pendientes a la vez',d:'Determina la memoria de pila. En suma(n) es n + 1.'},
{n:'Corrección',f:'base correcta  y  (f(n − 1) correcta ⟹ f(n) correcta)',d:'Con las dos partes, la inducción garantiza todos los casos.'}],
ejemplo:{t:'La pila de suma(3)',p:['Las llamadas entran por arriba y salen en orden inverso. Anota qué queda pendiente en cada una.'],
traza:{cab:['Paso','Pila de llamadas','Qué ocurre'],filas:[['1','suma(3)','Necesita 3 + suma(2)'],['2','suma(3), suma(2)','Necesita 2 + suma(1)'],['3','suma(3), suma(2), suma(1)','Necesita 1 + suma(0)'],['4','suma(3), suma(2), suma(1), suma(0)','Caso base, devuelve 0'],['5','suma(3), suma(2), suma(1)','1 + 0 = 1'],['6','suma(3), suma(2)','2 + 1 = 3'],['7','suma(3)','3 + 3 = 6']]},
fin:['En el paso 4 hay cuatro llamadas abiertas a la vez. Esa es la profundidad máxima.','Con `suma(-1)` se pediría suma(−2), suma(−3) y así sin llegar nunca a cero. Hay que rechazar los negativos antes de empezar.']},
codigo:[{t:'Tamaño de una carpeta',p:['Una carpeta es un diccionario. Cada valor es un número, si es un archivo, u otro diccionario, si es una subcarpeta. La sangría de la salida muestra la profundidad.'],
src:String.raw`disco = {
    "notas.txt": 4,
    "fotos": {
        "playa.jpg": 300,
        "2025": {"nieve.jpg": 250, "sol.jpg": 180},
    },
    "vacía": {},
}

def tamano(carpeta, nivel=0):
    total = 0
    for nombre, contenido in carpeta.items():
        if isinstance(contenido, dict):
            print("  " * nivel + nombre + "/")
            t = tamano(contenido, nivel + 1)
        else:
            t = contenido
            print("  " * nivel + nombre, t)
        total += t
    print("  " * nivel + "= " + str(total))
    return total

print("Total:", tamano(disco))`,
observa:['El caso base no aparece como un `if` aparte: una carpeta sin subcarpetas no hace más llamadas, y una vacía devuelve 0 porque el bucle no da vueltas.','Añade otra carpeta dentro de «2025». La función sigue funcionando sin cambiar nada.']}],
ejercicios:[
{p:'`f(0) = 1` y `f(n) = 2 * f(n - 1) + 1`. ¿Cuánto vale `f(4)`?',r:31,pista:'Calcula f(1), f(2) y f(3) en orden.',sol:'f(1) = 3, f(2) = 7, f(3) = 15 y f(4) = 31.',py:'f=lambda n:1 if n==0 else 2*f(n-1)+1\nprint(f(4))'},
{p:'Una función resuelve una lista de n elementos llamándose con la mitad entera, `n // 2`, hasta llegar a 0. ¿Cuántas llamadas hay en total empezando con n = 20, contando la primera?',r:6,u:'llamadas',pista:'20, 10, 5…',sol:'20, 10, 5, 2, 1 y 0. Son seis llamadas. Reducir a la mitad hace que la profundidad crezca muy despacio.',py:'f=lambda n:1 if n==0 else 1+f(n//2)\nprint(f(20))'},
{p:'¿Cuántos movimientos hacen falta para pasar 5 discos en las torres de Hanói? Se mueven n − 1 discos, luego el grande, y otra vez los n − 1.',r:31,u:'movimientos',pista:'M(n) = 2 · M(n − 1) + 1, con M(0) = 0.',sol:'1, 3, 7, 15 y 31. En general son 2^{n} − 1.',py:'M=lambda n:0 if n==0 else 2*M(n-1)+1\nprint(M(5))'}],
reto:{t:'Aplanar una lista con listas dentro',p:['Escribe `aplanar(datos)`. Recibe una lista que puede contener números y otras listas, con cualquier profundidad, y devuelve una lista con todos los números en orden. `aplanar([1, [2, [3, 4]], 5])` da `[1, 2, 3, 4, 5]`.','Para saber si algo es una lista usa `isinstance(x, list)`.'],
plantilla:String.raw`def aplanar(datos):
    salida = []
    for x in datos:
        # Si x es una lista, aplánala también
        salida.append(x)
    return salida`,
solucion:String.raw`def aplanar(datos):
    salida = []
    for x in datos:
        if isinstance(x, list):
            salida.extend(aplanar(x))
        else:
            salida.append(x)
    return salida`,
casos:[['aplanar([1, [2, [3, 4]], 5])','[1, 2, 3, 4, 5]'],['aplanar([])','[]'],['aplanar([[], [[]], 7])','[7]'],['aplanar([[[[1]]], 2])','[1, 2]'],['aplanar([1, 2])','[1, 2]']],
comentario:'`extend` añade los elementos de otra lista uno a uno. Con `append` se añadiría la lista entera como un solo elemento y seguiría anidada.'},
practica:['Recorrer el árbol de una página web, buscar en carpetas, calcular el resultado de una fórmula con paréntesis o procesar un JSON de profundidad desconocida son problemas recursivos por naturaleza.','Cualquier recursión se puede convertir en un bucle con una pila propia. Se hace cuando la profundidad puede superar el límite del lenguaje o cuando se necesita controlar la memoria.','Si dudas, escribe la versión más clara. Para una lista plana será un bucle. Para un árbol, casi siempre la recursiva.'],
errores:[
['Olvidar el return en la llamada recursiva','Escribir `suma(n - 1)` sin devolverlo ni usarlo hace que el resultado se pierda y la función devuelva None.'],
['Un caso base que se puede saltar','Con `if n == 0` y un paso de dos en dos, los impares pasan de 1 a −1 y no terminan.'],
['No reducir el problema','Si la llamada recibe la misma entrada, se repite hasta agotar la pila.'],
['Usar recursión para contar hasta un número grande','La profundidad crece con n y se alcanza el límite. Un bucle no tiene ese problema.']],
test:[
['¿Qué devuelve `suma(4)`?',['4','10','6'],1,'4 + suma(3) = 4 + 6.'],
['¿Qué papel tiene el caso base?',['Dar una respuesta sin más llamadas','Hacer la función más rápida','Guardar los resultados'],0,'Es donde se detiene la cadena de llamadas.'],
['¿Por qué falla una recursión demasiado profunda?',['Porque cada llamada tarda el doble que la anterior en terminar','Porque cada llamada pendiente ocupa espacio en la pila','Porque Python solo admite recursión con números'],1,'Hay un límite de llamadas abiertas para no agotar la memoria.'],
['¿Qué problema encaja mejor con la recursión?',['Sumar los números de una lista muy larga','Leer un archivo línea a línea','Recorrer carpetas dentro de carpetas'],2,'La estructura se contiene a sí misma y no se conoce cuántos niveles tiene.'],
['¿En qué orden terminan las llamadas de `suma(3)`?',['La primera en abrirse termina la última','En el mismo orden en que se abren','Todas a la vez'],0,'Se comportan como una pila.']],
fuentes:[['Jeff Erickson · Recursion, capítulo de Algorithms (inglés, libre)','https://jeffe.cs.illinois.edu/teaching/algorithms/book/01-recursion.pdf'],['Recursión · Wikipedia','https://es.wikipedia.org/wiki/Recursi%C3%B3n'],['Torres de Hanói · Wikipedia','https://es.wikipedia.org/wiki/Torres_de_Han%C3%B3i']]
})

ampliar('09.09',{
minutos:55,
clave:'Un archivo permite que los datos sobrevivan al programa. Leer consiste en abrir, interpretar texto y convertirlo en datos. La mayor parte del trabajo está en las líneas que no llegan como esperabas.',
objetivos:['Abrir archivos con with, el modo correcto y la codificación indicada.','Procesar un archivo grande línea a línea.','Convertir líneas de texto en registros y tratar las que están mal.','Elegir entre texto plano, CSV y JSON.'],
requiere:['09.07','01.06','01.04'],
abre:['09.10','15.04','20.01'],
desarrollo:[
{t:'Abrir y cerrar',p:[
{codigo:'with open("ruta.txt", encoding="utf-8") as archivo:\n    for linea in archivo:\n        print(linea.strip())'},
'`open` pide al sistema operativo acceso al archivo. `with` garantiza que se cierre al salir del bloque, incluso si hay un error a mitad. Cerrar importa: hasta entonces, parte de lo escrito puede seguir en memoria y no en el disco.',
'Indica siempre `encoding="utf-8"`. Si no, Python puede usar la codificación del sistema, que cambia de un ordenador a otro. Es la causa habitual de ver «aÃ±o» en lugar de «año». Lo estudiaste en [[01.04]].']},
{t:'Modos',p:[
{tabla:{cab:['Modo','Qué hace','Si no existe','Si ya existe'],filas:[['"r"','Lee','Falla','Lo abre'],['"w"','Escribe','Lo crea','Borra su contenido'],['"a"','Añade al final','Lo crea','Conserva lo anterior'],['"x"','Escribe','Lo crea','Falla']],pie:'Añadiendo una b, como en "rb", se trabaja con bytes en lugar de texto.'}},
'El modo `"w"` vacía el archivo **al abrirlo**, antes de escribir nada. Es fácil perder datos así. Una costumbre segura es escribir en un archivo nuevo y sustituir el antiguo al terminar.']},
{t:'Entero o línea a línea',p:[
'`archivo.read()` carga todo en un solo texto. Es cómodo con archivos pequeños. Recorrer el archivo con `for` lee línea a línea y usa poca memoria aunque ocupe varios gigas.',
'Cada línea termina con un salto `\\n`. `strip()` lo quita, junto con los espacios de los extremos. Si los espacios iniciales significan algo, usa `rstrip("\\n")`.',
'Al escribir pasa lo contrario: `write` no añade el salto. Hay que ponerlo.']},
{t:'Del texto a los datos',p:[
'Un archivo de texto no tiene números ni fechas, solo caracteres. El proceso habitual tiene cuatro pasos: separar los campos, limpiar espacios, convertir tipos y comprobar que los valores tienen sentido.',
'Decide qué hacer con las líneas incorrectas **antes** de programar. Hay tres opciones razonables: detenerse, saltarlas y avisar, o guardarlas aparte. Saltarlas en silencio es la peor, porque nadie sabrá que faltan datos.']},
{t:'CSV y JSON',p:[
'Un **CSV** es una tabla en texto con un registro por línea. No basta con `split(",")`: un campo puede contener comas si va entre comillas. El módulo `csv` de Python lo resuelve. En España es frecuente encontrar punto y coma como separador y coma decimal.',
'**JSON** guarda estructuras anidadas de listas y diccionarios. `json.dump` y `json.load` convierten en los dos sentidos. Es el formato común para configuraciones y datos entre aplicaciones.',
'El editor de esta página no tiene acceso a archivos ni esos módulos. Los ejemplos usan un texto en memoria: lo que hagas con sus líneas es lo mismo que harías con las de un archivo.']}
],
formal:[
{n:'Archivo de texto',f:'secuencia de bytes + codificación = secuencia de caracteres',d:'Con la codificación equivocada, los bytes son los mismos y el texto cambia.'},
{n:'Contrato de with',f:'abrir → bloque → cerrar, también si hay una excepción',d:'Sirve para cualquier recurso que haya que liberar, como conexiones o bloqueos.'},
{n:'Lectura por líneas',f:'memoria ∝ línea más larga, no ∝ tamaño del archivo',d:'Permite procesar archivos mayores que la memoria disponible.'},
{n:'Ruta',f:'absoluta: /datos/ruta.txt      relativa: ruta.txt',d:'Una ruta relativa se busca a partir de la carpeta de trabajo, no de la carpeta del programa.'}],
ejemplo:{t:'Leer un registro de salidas con errores',p:['Cada línea debería tener fecha y kilómetros separados por punto y coma. Se ha decidido saltar las líneas vacías, avisar de las incorrectas y sumar el resto.'],
traza:{cab:['Línea','Campos','Decisión','Total'],filas:[['2026-05-01;12,5','2','12,5 se convierte en 12.5','12.5'],['(vacía)','','Se ignora','12.5'],['2026-05-03;ocho','2','«ocho» no es un número. Aviso en la línea 3','12.5'],['2026-05-04','1','Falta un campo. Aviso en la línea 4','12.5'],['2026-05-05; 7','2','Se quita el espacio','19.5']]},
fin:['El número de línea en el aviso permite encontrar el problema en el archivo original. Un «hay datos incorrectos» sin más no ayuda a nadie.','El programa debería terminar diciendo cuántas líneas ha usado y cuántas ha rechazado.']},
codigo:[{t:'El mismo proceso en código',p:['Con un archivo real cambiaría solo el origen de las líneas: `with open("salidas.csv", encoding="utf-8") as f:` y después `for n, linea in enumerate(f, 1):`.'],
src:String.raw`contenido = """2026-05-01;12,5

2026-05-03;ocho
2026-05-04
2026-05-05; 7"""

total = 0
usadas, avisos = 0, []
for n, linea in enumerate(contenido.splitlines(), 1):
    linea = linea.strip()
    if not linea:
        continue
    campos = linea.split(";")
    if len(campos) != 2:
        avisos.append(f"línea {n}: se esperaban 2 campos")
        continue
    try:
        km = float(campos[1].strip().replace(",", "."))
    except ValueError:
        avisos.append(f"línea {n}: kilómetros no válidos")
        continue
    total += km
    usadas += 1

print(f"Total {total} km en {usadas} salidas")
for a in avisos:
    print("Aviso,", a)`,
observa:['Añade una línea con un valor negativo, como `2026-05-06;-3`. El programa la acepta. Decide si debería y añade la comprobación.']}],
ejercicios:[
{p:'Un archivo contiene tres líneas. Lo abres en modo `"a"`, escribes `"uno\\n"` y `"dos\\n"`, y lo cierras. ¿Cuántas líneas tiene ahora, si la tercera acababa en salto de línea?',r:5,u:'líneas',pista:'El modo a conserva lo que había.',sol:'3 + 2 = 5. Con el modo `"w"` quedarían solo 2. Si la tercera línea no terminara en salto, «uno» se pegaría a ella y habría 4.',py:'import tempfile,os\np=tempfile.mktemp()\nopen(p,"w").write("a\\nb\\nc\\n")\nf=open(p,"a");f.write("uno\\n");f.write("dos\\n");f.close()\nprint(len(open(p).readlines()));os.remove(p)'},
{p:'¿Cuántos campos produce `"Ana;;38;"` al separar con `split(";")`?',r:4,u:'campos',pista:'Un campo puede estar vacío.',sol:'`["Ana", "", "38", ""]`. Dos separadores seguidos dejan un campo vacío en medio y uno al final deja otro.',py:'print(len("Ana;;38;".split(";")))'},
{p:'Un archivo de registro ocupa 6 GB y tiene 60 millones de líneas de longitud parecida. ¿Cuántos bytes ocupa de media cada línea? Toma 1 GB = 10^{9} bytes.',r:100,u:'bytes',pista:'Divide el tamaño entre las líneas.',sol:'6 × 10^{9} / 60 × 10^{6} = 100 bytes. Leyendo línea a línea se necesita memoria para unos cientos de bytes, no para 6 GB.',py:'print(6e9/60e6)'}],
reto:{t:'Un lector de configuración',p:['Muchos programas usan archivos con líneas `clave = valor`. Escribe `leer_config(texto)`, que devuelve un diccionario de textos. Ignora las líneas vacías, las que empiezan por `#` y las que no contienen `=`. Quita los espacios de los extremos. El valor puede contener otros signos `=`.','Pista: `linea.split("=", 1)` corta solo por el primero.'],
plantilla:String.raw`def leer_config(texto):
    config = {}
    for linea in texto.splitlines():
        pass
    return config`,
solucion:String.raw`def leer_config(texto):
    config = {}
    for linea in texto.splitlines():
        linea = linea.strip()
        if not linea or linea.startswith("#") or "=" not in linea:
            continue
        clave, valor = linea.split("=", 1)
        config[clave.strip()] = valor.strip()
    return config`,
casos:[['leer_config("puerto = 80\\nmodo=prueba")','{"puerto": "80", "modo": "prueba"}'],['leer_config("# nota\\n\\n  color = azul  ")','{"color": "azul"}'],['leer_config("")','{}'],['leer_config("formula = a=b+1")','{"formula": "a=b+1"}'],['leer_config("suelto\\nx = 1")','{"x": "1"}']],
comentario:'Todos los valores quedan como texto. Quien los use decidirá si `puerto` debe ser un entero. En un programa real convendría avisar de las líneas sin signo =.'},
practica:['Para archivos importantes, escribe primero en uno temporal y cámbiale el nombre al final. Si el programa se corta a mitad, el original sigue intacto.','No guardes contraseñas ni claves en un archivo que acabe en un repositorio. Se leen de variables de entorno o de un gestor de secretos.','`pathlib` facilita trabajar con rutas en cualquier sistema: `Path("datos") / "ruta.txt"` pone la barra que toca en Windows y en Linux.'],
errores:[
['Abrir con "w" para leer o añadir','El contenido anterior desaparece en ese momento.'],
['Olvidar el salto de línea al escribir','Todo queda en una sola línea. `write` no lo añade, a diferencia de `print`.'],
['Buscar el archivo en la carpeta equivocada','Las rutas relativas parten de donde se lanza el programa. `FileNotFoundError` suele significar eso.'],
['Separar un CSV con split','Falla cuando un campo entre comillas contiene el separador. Usa el módulo `csv`.']],
test:[
['¿Qué modo añade una línea conservando las anteriores?',['"w"','"a"','"r"'],1,'Escribe siempre al final.'],
['¿Qué aporta `with`?',['Cierra el archivo aunque haya un error','Lee más deprisa','Convierte el texto en números'],0,'Evita dejar archivos abiertos o datos sin escribir.'],
['Un archivo ocupa más que la memoria del equipo. ¿Cómo lo procesas?',['Con `read()`, y después `split()`','Con `readlines()` y un bucle','Recorriéndolo línea a línea'],2,'Solo hay una línea en memoria cada vez, si no guardas las demás.'],
['Aparece «aÃ±o» en vez de «año». ¿Qué ha pasado?',['El archivo se ha dañado al copiarlo a otro equipo','Se ha leído con otra codificación','La fuente no tiene la letra ñ'],1,'Los dos bytes de la ñ en UTF-8 se han interpretado como dos caracteres.'],
['¿Qué tipo tiene lo que se lee de un archivo de texto?',['Siempre str','El que tenga cada dato','float si hay números'],0,'Hay que convertirlo de forma explícita.']],
fuentes:[['Tutorial de Python · Entrada y salida (inglés en parte)','https://docs.python.org/es/3/tutorial/inputoutput.html']]
})

ampliar('09.10',{
minutos:60,
clave:'Un error es información. Las excepciones dicen qué ha fallado y dónde, y permiten decidir quién se ocupa. Depurar es formular una hipótesis, comprobarla y repetir, sin cambiar líneas al azar.',
objetivos:['Interpretar un traceback con varias funciones.','Capturar solo las excepciones que sabes tratar.','Lanzar tus propios errores con mensajes útiles.','Localizar un fallo reduciendo el problema paso a paso.'],
requiere:['09.06','09.09'],
abre:['17.07','17.09','10.03'],
desarrollo:[
{t:'Tres clases de error',p:[
'Los de **sintaxis** impiden empezar. Los de **ejecución** detienen el programa al llegar a una operación imposible. Los **lógicos** no avisan: el programa termina y el resultado está mal. Estos últimos son los más caros, porque alguien tiene que darse cuenta.',
{tabla:{cab:['Excepción','Causa habitual'],filas:[['NameError','Un nombre mal escrito o sin definir'],['TypeError','Una operación entre tipos que no la admiten'],['ValueError','Tipo correcto, valor no válido, como int("dos")'],['IndexError','Una posición que no existe en la lista'],['KeyError','Una clave que no está en el diccionario'],['AttributeError','Un método o atributo que el objeto no tiene'],['ZeroDivisionError','Dividir entre cero']]}}]},
{t:'Cómo viaja una excepción',p:[
'Cuando una función falla, se interrumpe y el error pasa a quien la llamó. Si ese tampoco lo trata, sigue subiendo. Si nadie lo hace, el programa termina y muestra el recorrido completo, el *traceback*.',
{figura:'<svg viewBox="0 0 560 206" role="img" aria-label="Un ValueError nace en convertir, sube por leer_tramo y lo captura el programa principal"><rect x="60" y="14" width="190" height="40" rx="7" fill="#b4edcf"/><text x="155" y="39" text-anchor="middle" fill="#10312b">programa</text><rect x="60" y="84" width="190" height="40" rx="7" fill="#b4edcf"/><text x="155" y="109" text-anchor="middle" fill="#10312b">leer_tramo()</text><rect x="60" y="154" width="190" height="40" rx="7" fill="#ffffff" stroke="#b4552d" stroke-width="2"/><text x="155" y="179" text-anchor="middle" fill="#10312b">convertir()</text><path d="M110 54L110 72" stroke="#8fa8a0" stroke-width="2"/><path d="M110 82L105 72L115 72Z" fill="#8fa8a0"/><path d="M110 124L110 142" stroke="#8fa8a0" stroke-width="2"/><path d="M110 152L105 142L115 142Z" fill="#8fa8a0"/><path d="M200 154L200 136" stroke="#b4552d" stroke-width="2"/><path d="M200 126L205 136L195 136Z" fill="#b4552d"/><path d="M200 84L200 66" stroke="#b4552d" stroke-width="2"/><path d="M200 56L205 66L195 66Z" fill="#b4552d"/><text x="98" y="73" text-anchor="end" fill="#49645f" font-size="13">llama a</text><text x="98" y="143" text-anchor="end" fill="#49645f" font-size="13">llama a</text><text x="268" y="39" fill="#0e6e62">tiene except: lo trata</text><text x="268" y="109" fill="#49645f">no lo trata: sigue subiendo</text><text x="268" y="179" fill="#b4552d">aquí nace el ValueError</text></svg>',pie:'El error recorre el camino de las llamadas al revés hasta que alguien lo captura.'},
'El recorrido va de fuera hacia dentro. Abajo está el punto exacto del fallo. Más arriba, cómo se llegó hasta allí. A menudo la causa real está en una función intermedia, que pasó un dato incorrecto.']},
{t:'Capturar con criterio',p:[
{codigo:'try:\n    km = float(texto)\nexcept ValueError:\n    print("Escribe un número")\nelse:\n    guardar(km)\nfinally:\n    print("Fin del intento")'},
'En `try` va solo lo que puede fallar. `except` indica qué error tratas. `else` se ejecuta si no hubo ninguno y `finally` siempre, haya pasado lo que haya pasado.',
'Captura una excepción cuando puedas hacer algo útil: pedir el dato otra vez, usar un valor alternativo, avisar con contexto. Si no, déjala subir. Un `except:` vacío seguido de `pass` esconde también los fallos que no esperabas, incluido el nombre mal escrito que tardarás una tarde en encontrar.']},
{t:'Lanzar tus propios errores',p:[
'Si una función recibe algo con lo que no puede trabajar, es mejor decirlo cuanto antes que devolver un resultado inventado: `raise ValueError(f"horas debe ser positivo y vale {horas}")`.',
'Incluye el valor recibido. Quien lea el mensaje podrá entender el problema sin abrir el código. Fallar pronto acerca el aviso al origen.']},
{t:'Depurar con método',p:[
{pasos:[
['Reproduce','Consigue que falle siempre con los mismos datos. Si no puedes repetirlo, no sabrás si lo has arreglado.'],
['Reduce','Quita datos y código hasta quedarte con el caso más pequeño que falla. Muchas veces la causa aparece aquí.'],
['Localiza','Comprueba los valores a mitad de camino. Si ahí son correctos, el fallo está después. Es una búsqueda binaria sobre el programa.'],
['Explica','Di en voz alta por qué falla. Si no puedes explicarlo, el cambio que hagas será una apuesta.'],
['Corrige y protege','Cambia una sola cosa, comprueba y añade una prueba con ese caso para que no vuelva.']]},
'Para mirar valores sirve un `print` con etiqueta o el depurador del editor. Con un punto de parada, el programa se detiene en una línea y puedes ver todas las variables.']}
],
formal:[
{n:'Propagación',f:'si f llama a g y g lanza E sin capturarla, E continúa en f en el punto de la llamada',d:'Las líneas de f que van después no se ejecutan.'},
{n:'Jerarquía',f:'except C captura E si E es de la clase C o de una derivada',d:'Se prueba en orden y se ejecuta el primer `except` que encaja. Los más concretos van antes.'},
{n:'Aserción',f:'assert condición, mensaje',d:'Lanza AssertionError si es falsa. Documenta lo que das por seguro. No sirve para validar datos de usuarios, porque Python puede ejecutarse con las aserciones desactivadas.'},
{n:'Bisección',f:'n puntos posibles → alrededor de log_{2} n comprobaciones',d:'Si puedes saber si el estado es correcto a mitad de camino, descartas la mitad cada vez.'}],
ejemplo:{t:'Una media que sale mal',p:['`media([10, 20, 30])` devuelve 15 en lugar de 20 y no hay ningún error. El código es este:',{codigo:'def media(datos):\n    total = 0\n    for i in range(len(datos) - 1):\n        total += datos[i]\n    return total / (len(datos) - 1)'},'Se aplica el método.'],
traza:{cab:['Paso','Qué se hace','Qué se descubre'],filas:[['Reproducir','media([10, 20, 30]) da 15','Falla siempre'],['Reducir','media([10, 20]) da 10','Parece ignorar el último dato'],['Localizar','Mostrar total antes de dividir: 30 con [10, 20, 30]','Falta sumar el 30'],['Explicar','range(len(datos) − 1) da 0 y 1, no llega a la posición 2','Causa del primer fallo'],['Revisar','Se divide entre len(datos) − 1','Hay un segundo fallo que disimula el primero'],['Corregir','Recorrer con for x in datos y dividir entre len(datos)','Da 20. Se añade el caso como prueba']]},
fin:['Los dos fallos juntos daban una media válida de los primeros elementos, y por eso el resultado parecía creíble. Corregir solo uno habría dado 10 o 30.','Con un único dato la función original divide entre cero. Probar casos pequeños lo habría mostrado antes.']},
codigo:[{t:'Quién captura y quién avisa',p:['`velocidad` detecta el problema y lo comunica. El bucle principal decide continuar con el siguiente dato.'],
src:String.raw`def velocidad(km, horas):
    if horas <= 0:
        raise ValueError(f"horas debe ser positivo y vale {horas}")
    return km / horas

def leer(linea):
    km, horas = linea.split(",")
    return float(km), float(horas)

entradas = ["30,1.5", "20,0", "doce,1", "45"]
for n, linea in enumerate(entradas, 1):
    try:
        km, horas = leer(linea)
        v = velocidad(km, horas)
    except ValueError:
        print(f"{n}. «{linea}» no se puede usar")
    else:
        print(f"{n}. {v:.1f} km/h")
    finally:
        print("   revisada")`,
observa:['Tres problemas distintos acaban en el mismo aviso. Cambia `except ValueError:` por `except ValueError as e:` y añade `e` al mensaje para distinguirlos.','Escribe mal un nombre dentro del `try`, por ejemplo `velocida`. Como `NameError` no se captura, el programa se detiene y te enteras.']}],
ejercicios:[
{p:'¿Cuántas líneas muestra este código? `try:` con `print("a")`, `x = int("dos")` y `print("b")`. Después `except ValueError: print("c")` y `finally: print("d")`.',r:3,u:'líneas',pista:'Tras el fallo, el resto del bloque try se abandona.',sol:'Muestra a, c y d. La línea de `print("b")` no llega a ejecutarse.',py:'n=0\ntry:\n    n+=1\n    x=int("dos")\n    n+=1\nexcept ValueError:\n    n+=1\nfinally:\n    n+=1\nprint(n)'},
{p:'Un fallo aparece en algún punto de un proceso de 64 pasos, y puedes comprobar si los datos son correctos después de cualquiera de ellos. ¿Cuántas comprobaciones bastan para localizar el paso culpable, partiendo por la mitad?',r:6,u:'comprobaciones',pista:'64, 32, 16…',sol:'log_{2} 64 = 6. Revisando paso a paso podrían hacer falta 63.',py:'import math\nprint(int(math.log2(64)))'},
{p:'La función `media` errónea del ejemplo recibe [4, 8, 12, 100]. ¿Qué devuelve?',r:8,pista:'Suma todos menos el último y divide entre tres.',sol:'(4 + 8 + 12) / 3 = 8. La media correcta es 31. El error sería evidente aquí, y por eso conviene probar con datos que no estén equilibrados.',py:'d=[4,8,12,100]\nprint(sum(d[:-1])/(len(d)-1))'}],
reto:{t:'Convertir sin romper el programa',p:['Escribe `convertir(textos)`. Recibe una lista de textos y devuelve una tupla con dos listas: los enteros que se han podido convertir y los textos rechazados, cada una en su orden. Captura solo `ValueError`.'],
plantilla:String.raw`def convertir(textos):
    buenos, malos = [], []
    for t in textos:
        buenos.append(int(t))
    return buenos, malos`,
solucion:String.raw`def convertir(textos):
    buenos, malos = [], []
    for t in textos:
        try:
            n = int(t)
        except ValueError:
            malos.append(t)
        else:
            buenos.append(n)
    return buenos, malos`,
casos:[['convertir(["3", "dos", "7"])','([3, 7], ["dos"])'],['convertir([])','([], [])'],['convertir(["", "-5", "2.5"])','([-5], ["", "2.5"])'],['convertir([" 8 "])','([8], [])']],
comentario:'El `try` rodea solo la conversión. Si abarcara también los `append`, un fallo en ellos se confundiría con un dato incorrecto. `int` acepta espacios alrededor del número.'},
practica:['En un servicio en marcha los errores se registran con fecha, contexto y traceback, y al usuario se le muestra un mensaje breve sin detalles internos. Esos detalles ayudan a quien ataca.','Los reintentos tienen sentido con fallos temporales, como una red que no responde. Con un dato incorrecto, repetir da el mismo error.','Cuando pidas ayuda, incluye qué esperabas, qué ocurre, el traceback completo y el ejemplo más pequeño que lo reproduce. Al prepararlo encontrarás muchas veces la solución.'],
errores:[
['Capturar todo','`except:` o `except Exception:` ocultan errores de programación. Nombra la excepción que esperas.'],
['Cambiar varias cosas a la vez','Si se arregla, no sabrás cuál era la causa. Si empeora, tampoco.'],
['Meter demasiado código en try','No se distingue qué instrucción falló. Deja dentro solo la que puede hacerlo.'],
['Dar por correcto lo que no falla','Que no haya excepciones no significa que el resultado sea bueno. Compara con un caso calculado a mano.']],
test:[
['¿Qué excepción produce `int("dos")`?',['TypeError','ValueError','NameError'],1,'El tipo es correcto, un texto, pero su contenido no representa un entero.'],
['¿Cuándo se ejecuta `finally`?',['Solo si hay error','Solo si no hay error','En los dos casos'],2,'Se usa para liberar recursos.'],
['¿Cuándo tiene sentido capturar una excepción?',['Siempre que sea posible','Cuando sabes qué hacer con ella','Nunca'],1,'Si no puedes resolverla ni añadir información, déjala subir.'],
['¿Cuál es el primer paso al depurar?',['Conseguir reproducir el fallo','Envolver el código en un `try`','Reescribir la función que falla'],0,'Sin repetirlo no puedes comprobar que lo has arreglado.'],
['Un programa termina sin avisos y da un resultado falso. ¿Qué tipo de error es?',['De sintaxis','De ejecución','Lógico'],2,'Solo se detecta comparando con lo que debería salir.']],
fuentes:[['Tutorial de Python · Errores y excepciones','https://docs.python.org/es/3/tutorial/errors.html']]
})
