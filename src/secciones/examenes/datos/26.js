dato('26',{
test:[
['26.01','Una moneda trucada sale cara el 90 % de las veces. ¿Cuánta entropía tiene un lanzamiento?',['Unos 0,47 bits','1 bit','0,9 bits','Unos 3,3 bits'],'−0,9 · log_{2} 0,9 − 0,1 · log_{2} 0,1 = 0,137 + 0,332. Es menos que una moneda justa porque casi se adivina.'],
['26.01','Lees las letras de un texto español una a una. ¿Por qué la entropía por letra es menor que la que dan las frecuencias sueltas?',['Las letras anteriores ayudan a adivinar la siguiente','El alfabeto español tiene más de 26 letras','Los espacios no cuentan como símbolos','Las frecuencias cambian al ordenar las letras del texto'],'Tras una q viene casi siempre una u. El contexto reduce la sorpresa, y los buenos compresores lo aprovechan.'],
['26.02','Los códigos A = 0, B = 10, C = 110 y D = 111 reciben 0110100. ¿Qué mensaje es?',['ACBA','ABCA','ACAB','ADBA'],'0 | 110 | 10 | 0. Al no haber códigos que empiecen por otro, solo hay una lectura.'],
['26.02','Todos los símbolos de una fuente de 8 tienen la misma frecuencia. ¿Qué gana Huffman frente a 3 bits fijos?',['Nada','Un bit por símbolo','La mitad del tamaño','Depende del orden en que aparezcan'],'La entropía es de 3 bits y el código fijo ya la alcanza.'],
['26.03','Un compresor con ventana de 32 KB procesa un archivo con dos copias idénticas separadas por 1 MB. ¿Qué pasa?',['No puede aprovechar la repetición lejana','Comprime la segunda copia a unos pocos bytes','Falla al llegar a la segunda copia','Guarda la primera copia en la cabecera del archivo'],'Las referencias solo alcanzan hasta 32 KB atrás. Zstandard o LZMA admiten ventanas mucho mayores.'],
['26.03','¿Qué texto genera la secuencia: a, b, (2, 5)?',['abababa','ababab','ab25','abbbbbb'],'Se retrocede 2 y se copian 5, usando también lo recién escrito: a, b, a, b, a.'],
['26.04','Un canal binario simétrico invierte el 11 % de los bits y su capacidad es de unos 0,5. ¿Qué significa?',['Hacen falta al menos unos 2 bits enviados por bit útil','Se pierde la mitad de los mensajes','Solo se puede usar la mitad del tiempo','El 50 % de los bits llega con error'],'Con códigos buenos y mensajes largos se puede acercar a ese límite con el error que se quiera.'],
['26.04','Repites cada bit 3 veces y decides por mayoría, con error 0,1 por bit. ¿Qué error queda?',['Alrededor de 0,028','Alrededor de 0,001','Alrededor de 0,033','Alrededor de 0,3'],'Falla si se invierten 2 o 3: 3 · 0,01 · 0,9 + 0,001 = 0,028. A cambio se envía el triple.'],
['26.05','¿Cuál es la distancia de Hamming entre 1011001 y 1001101?',['2','3','1','5'],'Difieren en las posiciones tercera y quinta.'],
['26.05','Un código QR se lee aunque tenga un logotipo encima. ¿Por qué?',['Sus datos llevan redundancia de Reed-Solomon','El lector adivina la dirección por el dibujo','El logotipo ocupa una zona siempre vacía','Cada cuadro se repite en las cuatro esquinas del código'],'Según el nivel elegido, se recupera entre un 7 % y un 30 % de los datos.'],
['26.06','Cambias un bit del mensaje y con AES cambia cerca de la mitad del bloque cifrado. ¿Cómo se llama?',['Efecto avalancha','Relleno','Secreto hacia delante','Colisión'],'Es resultado de la confusión y la difusión acumuladas en varias rondas.'],
['26.06','AES-128 tiene 2^{128} claves. ¿Cuánto tarda en recorrerlas una máquina que prueba un billón (10^{12}) por segundo?',['Unos 10^{19} años','Unos 10^{6} años','Unos mil años','Unos 10^{12} segundos'],'2^{128} es 3,4 · 10^{38}. Entre 10^{12} son 3,4 · 10^{26} segundos, unos 10^{19} años.'],
['26.07','Dos mensajes se cifran con CTR, la misma clave y el mismo nonce. ¿Qué obtiene quien hace XOR de los dos cifrados?',['El XOR de los dos mensajes','La clave','Ceros en todas las posiciones','Un tercer mensaje válido y autenticado'],'La secuencia que los ocultaba se cancela. Con algo de texto conocido se recuperan los dos.'],
['26.07','Generas tokens de recuperación de contraseña con `random` de Python. ¿Qué riesgo hay?',['Que se puedan predecir tras observar varios','Que sean demasiado largos para una dirección','Que se repitan siempre al reiniciar','Que contengan caracteres no válidos en una web'],'Ese generador no está pensado para seguridad y su estado se reconstruye con suficientes salidas. Para eso está `secrets`.'],
['26.08','Alguien publica un archivo y su SHA-256 en la misma página. Un atacante controla la página. ¿Protege la huella?',['No, puede cambiar las dos cosas','Sí, porque SHA-256 no se puede invertir','Sí, si la huella se muestra en mayúsculas','No, porque SHA-256 tiene colisiones conocidas'],'La huella detecta errores de descarga. Contra un atacante hace falta una firma o publicarla en otro sitio.'],
['26.08','Una web tarda 250 ms en comprobar cada contraseña a propósito. ¿Para qué?',['Para que probar millones de contraseñas robadas salga caro','Para que el usuario tenga tiempo de cancelar','Para evitar que dos huellas coincidan','Para que la sal se pueda leer con calma'],'Quien inicia sesión apenas lo nota. A quien prueba miles de millones le cuesta muchísimo.'],
['26.09','En RSA con p = 3 y q = 11 se elige e = 3. ¿Cuál es d?',['7','3','11','13'],'φ = 2 · 10 = 20, y 3 · 7 = 21, que deja resto 1.'],
['26.09','Un atacante se coloca entre Ana y Beto y hace un Diffie-Hellman con cada uno. ¿Qué lo impide?',['Firmar los valores que se intercambian','Usar números primos más grandes','Repetir el intercambio dos veces','Cifrar los valores públicos con AES'],'Diffie-Hellman no dice con quién hablas. TLS lo resuelve con certificados.'],
['26.10','Un ordenador cuántico grande aparece mañana. ¿Qué aguanta mejor?',['AES-256','RSA-4096','X25519','ECDSA con P-256'],'Shor rompe los tres últimos. Contra AES solo se conoce Grover, que deja una seguridad de unos 128 bits.'],
['26.10','¿Por qué una clave de curva elíptica es mucho más corta que una de RSA con la misma seguridad?',['Los ataques conocidos contra ella son más lentos','Sus números se guardan comprimidos','La curva se usa dos veces en cada cifrado','RSA guarda también el mensaje dentro de la clave'],'Para factorizar hay métodos mejores que la fuerza bruta. En una buena curva, lo mejor conocido cuesta la raíz del tamaño del grupo.']
],
problemas:[
{f:'26.01',p:'Una fuente tiene cuatro símbolos con probabilidades 1/2, 1/4, 1/8 y 1/8. ¿Cuál es su entropía en bits?',r:1.75,tol:0.001,u:'bits',sol:'0,5 · 1 + 0,25 · 2 + 2 · 0,125 · 3 = 1,75.',py:'print(.5+.5+.75)'},
{f:'26.02',p:'Frecuencias a: 45, b: 13, c: 12, d: 16, e: 9 y f: 5. ¿Cuántos bits ocupa el texto de 100 letras con Huffman?',r:224,u:'bits',sol:'Las uniones suman 14, 25, 30, 55 y 100, en total 224.',py:'import heapq\nh=[45,13,12,16,9,5];heapq.heapify(h);t=0\nwhile len(h)>1:\n    s=heapq.heappop(h)+heapq.heappop(h);t+=s;heapq.heappush(h,s)\nprint(t)'},
{f:'26.05',p:'Un código tiene distancia mínima 7. ¿Cuántos errores por palabra puede corregir siempre?',r:3,u:'errores',sol:'(7 − 1) / 2 = 3.',py:'print((7-1)//2)'},
{f:'26.09',p:'Con RSA, n = 33 y e = 3, ¿en qué número se cifra el mensaje 5 (sin relleno)?',r:26,sol:'5^{3} = 125, y 125 mód 33 = 26.',py:'print(pow(5,3,33))'},
{f:'26.08',p:'Una función hash da 40 bits. ¿Cuántos intentos hacen falta, en orden de magnitud 2^{n}, para esperar una colisión? Escribe n.',r:20,sol:'Por la paradoja del cumpleaños basta la raíz: 2^{20}, alrededor de un millón.',py:'print(40//2)'},
{f:'26.04',p:'Un canal pierde el 15 % de los símbolos y se sabe cuáles. Si cada símbolo lleva 1 bit, ¿cuántos bits por símbolo tiene de capacidad?',r:0.85,tol:0.001,sol:'En un canal con borrados la capacidad es 1 − 0,15.',py:'print(1-.15)'}
],
programas:[
{ficha:'26.05',t:'Hamming (7,4)',p:['Las posiciones van de 1 a 7. Las de paridad son la 1, la 2 y la 4, y los cuatro datos van en 3, 5, 6 y 7. La paridad p cubre las posiciones cuyo número tiene encendido el bit de valor p, y el total de unos cubierto debe ser par.','Escribe `codificar(datos)`, que da los 7 bits, y `corregir(bits)`, que devuelve los 4 datos arreglando un posible error de un bit.'],plantilla:String.raw`def codificar(datos):
    return [0, 0, datos[0], 0, datos[1], datos[2], datos[3]]

def corregir(bits):
    return [bits[2], bits[4], bits[5], bits[6]]

def con_error(datos, posicion):
    b = codificar(datos)
    b[posicion - 1] = 1 - b[posicion - 1]
    return corregir(b)
`,solucion:String.raw`def sindrome(bits):
    s = 0
    for i in range(7):
        if bits[i]:
            s = s ^ (i + 1)
    return s

def codificar(datos):
    b = [0, 0, datos[0], 0, datos[1], datos[2], datos[3]]
    s = sindrome(b)
    for p in [1, 2, 4]:
        if s & p:
            b[p - 1] = 1
    return b

def corregir(bits):
    b = list(bits)
    s = sindrome(b)
    if s:
        b[s - 1] = 1 - b[s - 1]
    return [b[2], b[4], b[5], b[6]]

def con_error(datos, posicion):
    b = codificar(datos)
    b[posicion - 1] = 1 - b[posicion - 1]
    return corregir(b)
`,casos:[['codificar([1, 0, 1, 1])','[0, 1, 1, 0, 0, 1, 1]'],['con_error([1, 0, 1, 1], 6)','[1, 0, 1, 1]'],['con_error([0, 0, 0, 0], 3)','[0, 0, 0, 0]'],['con_error([1, 1, 1, 1], 1)','[1, 1, 1, 1]'],['corregir([0, 1, 1, 0, 0, 1, 1])','[1, 0, 1, 1]'],['[con_error([0, 1, 1, 0], p) for p in range(1, 8)] == [[0, 1, 1, 0]] * 7','True']],comentario:'El XOR de las posiciones que valen 1 da 0 en una palabra correcta. Si un bit cambia, ese mismo cálculo da su posición.'},
{ficha:'26.03',t:'Descomprimir referencias',p:['Un texto comprimido es una lista con letras sueltas y pares (distancia, longitud). Escribe `descomprimir(piezas)`, que devuelve el texto. Una referencia puede solaparse con lo que ella misma escribe.','Si una distancia es 0 o menor, o llega antes del principio, devuelve `None`.'],plantilla:String.raw`def descomprimir(piezas):
    return ""
`,solucion:String.raw`def descomprimir(piezas):
    salida = []
    for p in piezas:
        if isinstance(p, tuple):
            distancia, longitud = p
            if distancia <= 0 or distancia > len(salida):
                return None
            for _ in range(longitud):
                salida.append(salida[-distancia])
        else:
            salida.append(p)
    return "".join(salida)
`,casos:[['descomprimir(["a", "b", (2, 5)])','"abababa"'],['descomprimir(["a", (3, 2)])','None'],['descomprimir(["x", (1, 9)])','"xxxxxxxxxx"'],['descomprimir([])','""'],['descomprimir(["c", "a", "s", "a", " ", (5, 3), "o"])','"casa caso"'],['descomprimir(["a", (0, 1)])','None']],comentario:'Copiar letra a letra hace que el solape funcione solo. Comprobar la distancia es obligatorio: un archivo manipulado podría leer memoria ajena en un lenguaje como C.'}
]})
