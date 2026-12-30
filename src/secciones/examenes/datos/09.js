dato('09',{
test:[
['09.01','Un programa funciona en tu ordenador y en otro da `ModuleNotFoundError`. ¿Qué es lo más probable?',['Allí no está instalada una biblioteca en ese entorno','El código tiene un error de sintaxis','El archivo está guardado en otra carpeta','La versión de Python es demasiado nueva'],'El error habla de un módulo que no se encuentra. Una lista de dependencias en el proyecto evita la sorpresa.'],
['09.01','El error dice `line 12` y la línea 12 parece correcta. ¿Dónde miras después?',['En la línea anterior, por si falta cerrar algo','En la primera línea del archivo','En la última línea del archivo','En la instalación de Python'],'Un paréntesis o unas comillas sin cerrar se detectan más tarde de donde están.'],
['09.02',['¿Qué muestra este programa?',{codigo:'a = [1, 2]\nb = a\nb = b + [3]\nprint(len(a), len(b))'}],['2 3','3 3','2 2','3 2'],'`b + [3]` crea una lista nueva y `b` pasa a nombrarla. La original no cambia. Con `b.append(3)` habría sido 3 3.'],
['09.02','¿Qué vale `int(3.9) + round(3.9)`?',['7','8','6','7.8'],'`int` corta los decimales y da 3. `round` redondea y da 4.'],
['09.03','¿Cuánto vale `17 // 5 * 5 + 17 % 5`?',['17','15','20','3'],'El cociente por el divisor más el resto da siempre el número original: 3 · 5 + 2.'],
['09.03','¿Qué vale `2 ** 3 ** 2`?',['512','64','36','12'],'La potencia se agrupa por la derecha: 3 ** 2 es 9 y 2 ** 9 es 512.'],
['09.04',['¿Qué muestra con `nota = 9`?',{codigo:'if nota >= 5:\n    print("aprobado")\nelif nota >= 9:\n    print("sobresaliente")'}],['aprobado','sobresaliente','aprobado y sobresaliente','nada'],'Solo se ejecuta la primera rama cierta. La condición más exigente tiene que ir antes.'],
['09.04','¿Qué condición equivale a `if x == 1 or 2:`?',['Una que siempre se cumple','`if x == 1 or x == 2:`','`if x in (1, 2):`','Una que nunca se cumple'],'Se lee como `(x == 1) or 2`, y 2 cuenta como verdadero. Es un error muy habitual.'],
['09.05',['¿Qué vale `s` al final?',{codigo:'s = 0\nfor i in range(2, 11, 3):\n    s += i'}],['15','30','10','26'],'Los valores son 2, 5 y 8. El 11 queda fuera.'],
['09.05',['¿Cuántas veces se ejecuta `print` si `n` es 6?',{codigo:'for i in range(n):\n    for j in range(i):\n        print(i, j)'}],['15','36','30','21'],'El bucle interior da 0, 1, 2, 3, 4 y 5 vueltas, que suman 15.'],
['09.06',['¿Qué muestra?',{codigo:'def f(x):\n    x = x * 2\n    print(x)\n\ny = f(5)\nprint(y)'}],['10 y None','10 y 10','10 y 5','None y 10'],'La función muestra 10 y no devuelve nada, así que `y` es None.'],
['09.06',['¿Qué muestra la segunda llamada?',{codigo:'def anotar(x, lista=[]):\n    lista.append(x)\n    return lista\n\nanotar(1)\nprint(anotar(2))'}],['[1, 2]','[2]','[1]','[2, 1]'],'La lista por defecto se crea una sola vez, al definir la función. Se evita con `lista=None` y creándola dentro.'],
['09.07','¿Qué vale `[1, 2, 3, 4, 5][-2:]`?',['[4, 5]','[4]','[1, 2, 3]','[5, 4]'],'Empieza en la penúltima posición y llega hasta el final.'],
['09.07','Tienes una lista de compras y quieres el total por cliente. ¿Qué estructura acumula mejor?',['Un diccionario de cliente a total','Una lista de totales ordenada','Un conjunto de clientes','Una tupla por cada compra'],'Con el cliente como clave, cada compra se suma en su sitio sin recorrer nada.'],
['09.08',['¿Qué devuelve `f(5)`?',{codigo:'def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 2)'}],['15','120','No termina','8'],'5 · f(3) = 5 · 3 · f(1) = 15.'],
['09.08','Una función recursiva para la sucesión de Fibonacci tarda muchísimo con n = 40. ¿Qué la arregla con pocos cambios?',['Guardar los resultados ya calculados','Aumentar el límite de recursión','Cambiar el orden de las dos llamadas','Empezar por el caso base'],'Recalcula los mismos valores millones de veces. Con una memoria, cada n se calcula una vez.'],
['09.09',['El archivo tiene dos líneas, «10» y «20». ¿Qué muestra?',{codigo:'total = ""\nfor linea in archivo:\n    total += linea.strip()\nprint(total)'}],['1020','30','10 20','10\\n20'],'Las líneas son texto y `+` las une. Para sumar hace falta `int(linea)`.'],
['09.09','Un programa borra un archivo de datos y escribe el nuevo. Se va la luz a la mitad. ¿Cómo se evita perderlo todo?',['Escribir en otro archivo y renombrarlo al final','Abrirlo en modo añadir','Leerlo entero antes de borrarlo','Usar un búfer más grande'],'Hasta que el nuevo está completo, el viejo sigue en su sitio. El cambio de nombre es un paso único.'],
['09.10',['¿Qué problema tiene este código?',{codigo:'try:\n    guardar(datos)\nexcept:\n    pass'}],['Esconde cualquier fallo, incluso los de programación','Se ejecuta dos veces si hay un error','Solo captura errores de archivos','Detiene el programa sin avisar'],'Los datos pueden perderse sin que nadie lo sepa. Se captura el error concreto y se hace algo con él.'],
['09.10','Un fallo aparece con un archivo de 10.000 líneas. ¿Qué paso acorta más la búsqueda?',['Partir el archivo por la mitad hasta aislar la línea','Leer el código entero desde el principio','Cambiar varias cosas a la vez y probar','Ejecutarlo otra vez por si desaparece'],'Unas 14 divisiones bastan para llegar a una línea. Es una búsqueda binaria del fallo.']
],
problemas:[
{f:'09.05',p:['¿Qué número muestra?',{codigo:'n = 0\nx = 100\nwhile x > 1:\n    x = x // 3\n    n += 1\nprint(n)'}],r:4,sol:'x pasa por 33, 11, 3 y 1. Son 4 vueltas.',py:'n=0;x=100\nwhile x>1:\n    x//=3;n+=1\nprint(n)'},
{f:'09.07',p:['¿Qué número muestra?',{codigo:'d = {}\nfor c in "banana":\n    d[c] = d.get(c, 0) + 1\nprint(d["a"] * 10 + len(d))'}],r:33,sol:'Hay 3 letras a y 3 letras distintas: 3 · 10 + 3.',py:'s="banana"\nprint(s.count("a")*10+len(set(s)))'},
{f:'09.08',p:['¿Qué devuelve `g(6)`?',{codigo:'def g(n):\n    if n < 2:\n        return n\n    return g(n - 1) + g(n - 2)'}],r:8,sol:'Es la sucesión 0, 1, 1, 2, 3, 5, 8.',py:'g=lambda n:n if n<2 else g(n-1)+g(n-2)\nprint(g(6))'},
{f:'09.03',p:'¿Cuánto vale en Python `-7 % 3 + -7 // 3`?',r:-1,sol:'La división entera redondea hacia abajo: −7 // 3 es −3 y el resto es 2. 2 − 3 = −1.',py:'print(-7%3 + -7//3)'},
{f:'09.06',p:['¿Qué número muestra?',{codigo:'x = 1\ndef f(a, b=2):\n    x = a * b\n    return x + 1\nprint(f(3) + f(2, 5) + x)'}],r:19,sol:'f(3) = 7, f(2, 5) = 11 y la x de fuera sigue valiendo 1.',py:'print((3*2+1)+(2*5+1)+1)'},
{f:'09.07',p:['¿Qué texto muestra?',{codigo:'t = "programa"\nprint(t[0] + t[3:6] + t[-1])'}],r:'pgraa',sol:'`t[0]` es p, `t[3:6]` es gra y `t[-1]` es a.',py:'t="programa"\nprint(t[0]+t[3:6]+t[-1])'}
],
programas:[
{ficha:'09.07',t:'Resumen de ventas',p:['Cada venta es un texto con la forma `"producto;unidades;precio"`, con números enteros.','Escribe `resumen(lineas)`, que devuelve un diccionario con el importe total de cada producto. Las líneas que no tengan tres campos o cuyos números no sean válidos se ignoran.'],plantilla:String.raw`def resumen(lineas):
    return {}
`,solucion:String.raw`def resumen(lineas):
    total = {}
    for linea in lineas:
        campos = linea.split(";")
        if len(campos) != 3:
            continue
        try:
            importe = int(campos[1]) * int(campos[2])
        except ValueError:
            continue
        total[campos[0]] = total.get(campos[0], 0) + importe
    return total
`,casos:[['resumen(["pan;2;1", "leche;3;2", "pan;1;1"])','{"pan": 3, "leche": 6}'],['resumen(["pan;dos;1", "pan;4;1"])','{"pan": 4}'],['resumen([])','{}'],['resumen(["", "a;b", "x;1;2;3"])','{}'],['resumen(["te;0;5"])','{"te": 0}']],comentario:'El bloque `try` cubre solo la conversión. Así un error en otra parte no quedaría escondido.'},
{ficha:'09.05',t:'Validar una contraseña',p:['Escribe `problemas(clave)`, que devuelve una lista con los fallos de una contraseña, en este orden: `"corta"` si tiene menos de 8 caracteres, `"sin cifra"` si no contiene ninguna y `"repetida"` si algún carácter aparece tres veces seguidas o más.'],plantilla:String.raw`def problemas(clave):
    return []
`,solucion:String.raw`def problemas(clave):
    fallos = []
    if len(clave) < 8:
        fallos.append("corta")
    hay = False
    for c in clave:
        if c in "0123456789":
            hay = True
    if not hay:
        fallos.append("sin cifra")
    for i in range(len(clave) - 2):
        if clave[i] == clave[i + 1] == clave[i + 2]:
            fallos.append("repetida")
            break
    return fallos
`,casos:[['problemas("abc")','["corta", "sin cifra"]'],['problemas("camino42verde")','[]'],['problemas("aaab1234")','["repetida"]'],['problemas("")','["corta", "sin cifra"]'],['problemas("1112223334")','["repetida"]'],['problemas("aabbaabb1")','[]']],comentario:'El `break` evita anotar el mismo fallo varias veces. El rango termina dos posiciones antes del final para no salirse.'}
]})
