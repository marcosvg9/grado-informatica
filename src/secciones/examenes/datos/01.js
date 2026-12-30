dato('01',{
test:[
['01.01','Un telar lee una tira de cartones y cambia de dibujo al cambiar la tira. ¿Qué idea de la informática anticipa?',['Separar la máquina de las órdenes que sigue','Guardar los resultados en una memoria interna','Representar cantidades con dos símbolos','Repetir una orden mientras se cumpla una condición'],'La máquina es siempre la misma y lo que cambia es la descripción del trabajo. El telar no calcula, no guarda resultados y no decide.'],
['01.01','Un circuito integrado duplica sus transistores cada 2 años y hoy tiene mil millones. Con ese ritmo, ¿cuándo pasará de treinta mil millones?',['En unos 10 años','En unos 5 años','En unos 30 años','En unos 60 años'],'Hace falta multiplicar por algo más de 30 y 2^{5} = 32. Son 5 duplicaciones de 2 años cada una.'],
['01.02','Un ordenador va lento con muchas pestañas abiertas y la luz del disco no se apaga. Tiene un procesador casi parado. ¿Qué ampliación ayuda más?',['Más memoria RAM','Un procesador con más núcleos','Un disco de mayor capacidad','Una tarjeta gráfica mejor'],'El procesador espera y el disco trabaja porque el sistema mueve a disco lo que no cabe en RAM. Con más memoria deja de hacerlo.'],
['01.02','Copias un archivo de 6 GB por una conexión de 100 Mbit/s que se aprovecha entera. ¿Cuánto tarda más o menos?',['8 minutos','1 minuto','48 segundos','80 minutos'],'6 GB son 48.000 Mbit. A 100 Mbit/s salen 480 segundos, que son 8 minutos. Olvidar que un byte tiene 8 bits lleva a 1 minuto.'],
['01.03','Hay que numerar 5.000 socios con un código binario de longitud fija. ¿Cuántos bits hacen falta como mínimo?',['13','12','14','5.000'],'Con 12 bits hay 4.096 códigos y no llegan. Con 13 hay 8.192.'],
['01.03','Un fabricante vende un disco de 1 TB y el sistema muestra unos 931. ¿Qué ha pasado?',['El sistema divide entre potencias de 1.024','El disco reserva un 7 % para copias de seguridad','El formato del disco ocupa los 69 que faltan','El fabricante cuenta en bits y el sistema en bytes'],'10^{12} bytes divididos entre 1.024^{3} dan 931 GiB. El disco tiene los bytes prometidos y solo cambia la unidad.'],
['01.04','Un campo de base de datos admite 10 bytes en UTF-8. ¿Cuál de estos textos no cabe?',['«niño añejo»','«abcdefghij»','«año 2030»','«sí, vale»'],'«niño añejo» tiene 10 caracteres y las dos ñ ocupan 2 bytes cada una, así que son 12. Los otros tres ocupan 10, 9 y 9.'],
['01.04','¿Qué ventaja tiene que UTF-8 represente los 128 primeros caracteres igual que ASCII?',['Un archivo ASCII antiguo ya es UTF-8 válido','Todos los caracteres ocupan lo mismo','El carácter número n empieza en el byte n','Los textos en japonés ocupan menos que en UTF-16'],'La compatibilidad permitió adoptarlo sin convertir los archivos existentes. A cambio, la longitud es variable y no se puede saltar al carácter n directamente.'],
['01.05','Una foto pasa de 24 bits por píxel a una paleta de 256 colores, sin comprimir. ¿Qué le ocurre al tamaño de los píxeles?',['Queda en la tercera parte','Queda en la mitad','Queda en la octava parte','No cambia'],'Para elegir entre 256 colores bastan 8 bits por píxel, y 8 es la tercera parte de 24. Hay que añadir la paleta, que ocupa muy poco.'],
['01.05','Editas y guardas un JPEG veinte veces seguidas. ¿Por qué se ve cada vez peor?',['Cada guardado vuelve a descartar información','El archivo acumula una copia por versión','El número de píxeles baja en cada guardado','La cabecera crece y desplaza los colores'],'JPEG comprime con pérdida y al guardar repite el proceso sobre una imagen que ya tenía errores. Conviene editar un original sin pérdida.'],
['01.06','Un programa rechaza una foto llamada `playa.jpg`. Sus primeros bytes son 89 50 4E 47. ¿Qué ocurre?',['Es un PNG con la extensión cambiada','Es un JPEG con la cabecera dañada','Es un archivo de texto con acentos','Es un JPEG guardado con los bytes al revés'],'Esos bytes son la firma de PNG, en la que 50 4E 47 son las letras PNG. El nombre no cambia el contenido.'],
['01.06','Comprimes en ZIP una carpeta de fotos JPEG y casi no baja el tamaño. ¿Por qué?',['Los JPEG ya casi no tienen redundancia','ZIP solo sabe comprimir archivos de texto','ZIP guarda las fotos sin leerlas','Las fotos se convierten antes a mapa de bits'],'Un buen compresor deja datos que parecen azar. El segundo compresor no encuentra repeticiones que aprovechar.'],
['01.07','Una función `guardar(pedido)` escribía en un archivo y ahora escribe en una base de datos. Quienes la llaman no han cambiado nada. ¿Qué lo ha hecho posible?',['Dependían de lo que promete y no de cómo lo hace','La base de datos usa los mismos archivos por debajo','La función nueva es más rápida que la anterior','El lenguaje convierte los tipos al llamar'],'La interfaz se ha conservado. Por eso se puede sustituir la implementación.'],
['01.07','Un programa recorre un millón de elementos con `lista[i]` y en una lista enlazada tarda una eternidad. La operación es la misma. ¿Qué ilustra?',['Una abstracción que deja ver su coste','Un error en la interfaz de la lista','Un fallo de memoria del ordenador','Un contrato que no define el resultado'],'El resultado es correcto y aun así se nota la implementación. El rendimiento es la fuga más habitual.'],
['01.08','Una función descarga un archivo, calcula totales y dibuja un gráfico. ¿Qué división facilita más las pruebas?',['Separar el cálculo de la descarga y del dibujo','Partirla en tres trozos con el mismo número de líneas','Dejarla entera y probarla con más archivos','Separar las líneas con bucles de las líneas sin ellos'],'El cálculo recibe datos y devuelve datos, así que se prueba sin red ni pantalla. Cada parte cambia además por motivos distintos.'],
['01.08','Las tareas A (3 días) y B (2) pueden empezar ya. C (4) necesita A y B. D (1) necesita B. Con gente de sobra, ¿qué tarea retrasa el final si se alarga un día?',['A','B','D','Cualquiera de ellas'],'El camino más largo es A y C, con 7 días. B puede retrasarse un día sin efecto y D termina el día 3.'],
['01.09',['¿Qué calcula este pseudocódigo para una lista L que no está vacía?',{codigo:'r ← L[0]\nPARA CADA x EN L\n  SI x < r ENTONCES r ← x\nDEVOLVER r'}],['El menor elemento','El mayor elemento','El primer elemento','La posición del menor'],'Tras cada vuelta, r es el menor de los elementos vistos. Ese es el invariante, y al terminar se han visto todos.'],
['01.09',['La lista L tiene n elementos y sus posiciones van de 0 a n − 1. ¿Qué falla aquí?',{codigo:'i ← 0\nMIENTRAS i ≤ n\n  MOSTRAR L[i]\n  i ← i + 1'}],['En la última vuelta lee una posición que no existe','Nunca muestra el primer elemento','No termina si la lista está vacía','Muestra dos veces el último elemento'],'Cuando i vale n la condición todavía se cumple. La comparación correcta es i < n.'],
['01.10','Un sistema acierta el 95 % en total. En un grupo pequeño acierta el 60 %. ¿Qué conclusión es válida?',['La cifra total esconde un fallo grave en ese grupo','El 95 % demuestra que el sistema es justo','El grupo es pequeño y se puede descartar','La media de ambos grupos debe ser 77,5 %'],'La cifra global la domina el grupo grande. Para ver el reparto de errores hay que medir por separado.'],
['01.10','Un formulario marca los campos con error solo poniéndolos en rojo. ¿A quién deja fuera con seguridad?',['A quien no distingue el color o usa lector de pantalla','A quien navega desde un móvil','A quien tiene una conexión lenta','A quien usa un navegador en otro idioma'],'La información no puede depender solo del color. Hace falta un texto que diga qué falla y en qué campo.']
],
problemas:[
{f:'01.03',p:'¿Qué número decimal es el binario 1011 0110?',r:182,sol:'128 + 32 + 16 + 4 + 2 = 182.',py:'print(0b10110110)'},
{f:'01.05',p:'Una grabación estéreo usa 48.000 muestras por segundo y 16 bits por muestra en cada canal. ¿Cuántos MB (de un millón de bytes) ocupa un minuto sin comprimir?',r:11.52,tol:0.01,u:'MB',sol:'48.000 · 2 bytes · 2 canales · 60 segundos = 11.520.000 bytes.',py:'print(48000*2*2*60/1e6)'},
{f:'01.02',p:'Un proceso tarda 80 segundos: 60 leyendo del disco y 20 calculando. Cambias el disco por otro 5 veces más rápido. ¿Cuántos segundos tarda ahora?',r:32,u:'segundos',sol:'La lectura baja a 60 / 5 = 12 y el cálculo sigue en 20. El total mejora 2,5 veces y no 5.',py:'print(60/5+20)'},
{f:'01.04',p:'¿Cuántos bytes ocupa en UTF-8 el texto «Señal: 5 €»? El símbolo del euro usa 3 bytes. Cuenta los espacios y no las comillas.',r:13,u:'bytes',sol:'Son 10 caracteres. La ñ añade 1 byte y el euro añade 2, así que 10 + 1 + 2 = 13.',py:'print(len("Señal: 5 €".encode()))'},
{f:'01.09',p:['¿Qué valor devuelve este pseudocódigo con n = 20?',{codigo:'c ← 0\nMIENTRAS n > 1\n  SI n es par ENTONCES n ← n / 2\n  SI NO n ← 3·n + 1\n  c ← c + 1\nDEVOLVER c'}],r:7,sol:'La n recorre 20, 10, 5, 16, 8, 4, 2 y 1. Son 7 pasos.',py:'n=20;c=0\nwhile n>1:\n    n=n//2 if n%2==0 else 3*n+1\n    c+=1\nprint(c)'},
{f:'01.06',p:'Un archivo guarda un entero de 2 bytes con el byte menos significativo delante. Los bytes son 2C 01 en hexadecimal. ¿Qué número es en decimal?',r:300,sol:'Al ordenarlos queda 01 2C, que es 256 + 44 = 300.',py:'print(int.from_bytes(bytes([0x2c,1]),"little"))'}
],
programas:[
{ficha:'01.05',t:'Comprimir repeticiones',p:['La compresión por repeticiones cambia cada tramo de caracteres iguales por el número de veces y el carácter. `"aaab"` pasa a ser `"3a1b"`.','Escribe `comprimir(texto)`. Un texto vacío da un texto vacío.'],plantilla:String.raw`def comprimir(texto):
    return texto
`,solucion:String.raw`def comprimir(texto):
    salida = ""
    i = 0
    while i < len(texto):
        j = i
        while j < len(texto) and texto[j] == texto[i]:
            j += 1
        salida += str(j - i) + texto[i]
        i = j
    return salida
`,casos:[['comprimir("aaab")','"3a1b"'],['comprimir("abc")','"1a1b1c"'],['comprimir("")','""'],['comprimir("zzzzzzzzzzzz")','"12z"'],['comprimir("aabaa")','"2a1b2a"']],comentario:'El segundo bucle avanza hasta que cambia el carácter. Con datos sin repeticiones el resultado ocupa el doble, y por eso este método solo sirve para ciertos archivos.'},
{ficha:'01.03',t:'De binario a decimal a mano',p:['Escribe `decimal(bits)`, que recibe un texto de ceros y unos y devuelve el número que representa. No uses `int(bits, 2)`.','Si el texto está vacío o contiene otro carácter, devuelve `None`.'],plantilla:String.raw`def decimal(bits):
    return 0
`,solucion:String.raw`def decimal(bits):
    if bits == "":
        return None
    n = 0
    for b in bits:
        if b not in "01":
            return None
        n = 2 * n + (b == "1")
    return n
`,casos:[['decimal("1011")','11'],['decimal("102")','None'],['decimal("00001")','1'],['decimal("")','None'],['decimal("1" * 16)','65535'],['decimal("0")','0']],comentario:'Cada cifra nueva desplaza las anteriores una posición, que es multiplicar por 2. Así no hace falta calcular potencias.'}
]})
