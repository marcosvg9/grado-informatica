dato('10',{
test:[
['10.01','Un bucle busca el máximo de una lista. ¿Qué frase es su invariante?',['`m` es el mayor de los elementos ya vistos','`m` es el mayor elemento de la lista','`m` crece en cada vuelta','`m` es el último elemento visto'],'Vale antes de empezar, si `m` es el primero, y tras cada vuelta. Solo al final, cuando se han visto todos, coincide con el máximo de la lista.'],
['10.01',['¿Qué muestra este programa?',{codigo:'x, y = 1, 2\nx = y\ny = x\nprint(x, y)'}],['2 2','2 1','1 2','1 1'],'Al ejecutar `x = y` se pierde el 1. El intercambio necesita una variable auxiliar o `x, y = y, x`.'],
['10.02',['¿Qué muestra?',{codigo:'class Equipo:\n    socios = []\n    def alta(self, n):\n        self.socios.append(n)\n\na, b = Equipo(), Equipo()\na.alta("Ana")\nprint(b.socios)'}],["`['Ana']`",'`[]`','Un error','`None`'],'`socios` está en la clase y la comparten todos los objetos. Se arregla creando la lista en `__init__`.'],
['10.02','Dos objetos `Punto(1, 2)` deben contar como uno solo dentro de un conjunto. ¿Qué define la clase?',['`__eq__` y `__hash__`','Solo `__eq__`','`__init__` y `__repr__`','`__lt__`'],'El conjunto busca por hash y confirma con la igualdad. Si defines solo `__eq__`, Python deja el objeto sin hash.'],
['10.03','Una clase `Agenda` devuelve su lista interna con `return self._citas`. ¿Qué riesgo hay?',['Quien la recibe puede modificar la agenda sin control','La lista se vacía al leerla','El guion bajo provoca un error','Cada lectura crea una copia grande'],'Devuelve la misma lista y no una copia. Se puede devolver una tupla o una copia para proteger el invariante.'],
['10.03','Un termostato guardaba grados Celsius y pasa a guardar Kelvin por dentro. ¿Qué permite no cambiar el código que usa `t.celsius`?',['Una propiedad que convierte al leer','Una variable global con la unidad','Un atributo privado llamado `celsius`','Heredar de la clase antigua'],'`@property` mantiene la forma de uso y cambia lo que ocurre detrás.'],
['10.04','`Cuadrado` hereda de `Rectangulo`, y cambiar el ancho cambia también el alto. ¿Qué se rompe?',['El código que espera cambiar solo el ancho','El cálculo del área del cuadrado','La creación de rectángulos normales','La llamada a `super`'],'Quien usa un rectángulo cuenta con lados independientes. La subclase no puede ocupar su lugar, aunque en geometría un cuadrado sea un rectángulo.'],
['10.04','Un juego tiene personajes que vuelan, nadan o disparan en cualquier combinación. ¿Qué diseño crece mejor?',['Un personaje con una lista de habilidades','Una subclase por cada combinación','Una clase con todos los métodos y muchos `if`','Una cadena de herencia de tres niveles'],'Con 3 habilidades ya hay 8 combinaciones y cada una nueva las duplica. Al componer, se añade una pieza.'],
['10.05',['¿Qué muestra?',{codigo:'class A:\n    def hola(self): return "A"\n    def saluda(self): return self.hola()\n\nclass B(A):\n    def hola(self): return "B"\n\nprint(B().saluda())'}],['B','A','AB','Un error, porque B no tiene `saluda`'],'`saluda` se hereda, y dentro `self` es un objeto B. El método se busca empezando por su clase.'],
['10.05','Tienes 5 tipos de figura y vas a añadir muchas operaciones nuevas, sin más tipos. ¿Qué coste tiene repartir cada operación en métodos?',['Cada operación nueva obliga a tocar las 5 clases','Cada operación nueva crea un tipo nuevo','No se pueden añadir operaciones','Las figuras dejan de ser polimórficas'],'Con métodos es barato añadir tipos y caro añadir operaciones. Con funciones que distinguen el tipo ocurre lo contrario.'],
['10.06','¿Qué función es pura?',['`def f(v): return sorted(v)[0]`','`def f(v): v.sort(); return v[0]`','`def f(v): print(v); return v[0]`','`def f(v): return v[0] + tasa_global`'],'`sorted` crea otra lista. La segunda modifica el argumento, la tercera escribe y la cuarta depende de algo que puede cambiar.'],
['10.06','Una prueba falla solo los fines de semana. La función calcula un descuento. ¿Qué sospechas?',['Que lee la fecha del sistema por dentro','Que usa números decimales','Que devuelve una lista en vez de un número','Que es demasiado lenta'],'Hay una entrada oculta. Si la fecha llega como argumento, la prueba fija el valor que quiera.'],
['10.07',['¿Qué muestra?',{codigo:'def sumador(n):\n    return lambda x: x + n\n\nf = sumador(3)\ng = sumador(10)\nprint(f(1) + g(1))'}],['15','8','22','14'],'Cada función recuerda su propia `n`: 4 + 11 = 15.'],
['10.07','¿Qué hace `sorted(personas, key=lambda p: (-p.edad, p.nombre))`?',['Ordena de mayor a menor edad y, en empates, por nombre','Ordena por nombre y, en empates, por edad','Quita las personas con la misma edad','Ordena de menor a mayor edad y por nombre al revés'],'Las tuplas se comparan campo a campo. El signo menos invierte el orden de la edad.'],
['10.08','Pasas de un bucle que filtra ventas a `SELECT … WHERE importe > 100`. La tabla crece mil veces y alguien crea un índice. ¿Qué cambias en la consulta?',['Nada','La condición, para nombrar el índice','El orden de las columnas','Hay que volver al bucle'],'La consulta dice qué quieres. El motor elige otro plan cuando le conviene.'],
['10.08','¿Qué herramienta describe un estado final y calcula sola los pasos para llegar?',['Un archivo de Terraform o de Kubernetes','Un guion de shell con órdenes `cp`','Un programa en C con bucles','Un depurador paso a paso'],'En la infraestructura declarativa se escribe el resultado deseado. El guion enumera pasos y puede fallar si se ejecuta dos veces.'],
['10.09',['Dos hilos ejecutan 1.000 veces `contador += 1` sin cerrojo. ¿Qué valores finales son posibles, si leer y escribir son pasos separados?'],['Cualquiera entre 2 y 2.000','Solo 2.000','1.000 o 2.000','Entre 1.000 y 2.000'],'En el peor intercalado un hilo guarda un valor muy viejo casi al final. Puede quedar 2, aunque lo normal es algo cercano a 2.000.'],
['10.09','Varios hilos envían resultados a un único hilo que los escribe en un archivo a través de una cola. ¿Qué se consigue?',['Que solo uno toque el archivo, sin cerrojos propios','Que el archivo se escriba en paralelo','Que los resultados salgan en orden alfabético','Que cada hilo tenga su copia del archivo'],'La cola ya está sincronizada por dentro. Pasar mensajes sustituye a compartir datos.'],
['10.10','Lanzas 100 peticiones asíncronas a la vez y el servidor remoto te bloquea. ¿Qué añades?',['Un semáforo que limite las simultáneas','Un hilo por petición','Un `await` más dentro de cada una','Una pausa larga al final'],'El semáforo deja pasar, por ejemplo, 10 a la vez. Las demás esperan su permiso sin bloquear el bucle.'],
['10.10',['¿Cuánto tarda este código, aproximadamente?',{codigo:'await dormir(2)\nawait dormir(2)\nawait juntar(dormir(3), dormir(1))'}],['7 segundos','8 segundos','3 segundos','5 segundos'],'Los dos primeros van uno detrás de otro, 4 segundos. Los dos últimos se solapan y mandan los 3.']
],
problemas:[
{f:'10.07',p:['¿Qué número muestra?',{codigo:'from functools import reduce\nv = [3, 1, 4, 1, 5]\nr = reduce(lambda a, x: a * 2 + x, filter(lambda x: x > 1, v), 0)\nprint(r)'}],r:25,sol:'El filtro deja 3, 4 y 5. El acumulador pasa por 3, 10 y 25.',py:'a=0\nfor x in [3,4,5]:a=a*2+x\nprint(a)'},
{f:'10.02',p:['¿Qué número muestra?',{codigo:'class C:\n    n = 0\n    def __init__(self):\n        C.n += 1\n        self.id = C.n\n\na, b, c = C(), C(), C()\nprint(b.id * 10 + a.n)'}],r:23,sol:'`b.id` vale 2. `a.n` lee el atributo de la clase, que ya vale 3.',py:'class C:\n    n=0\n    def __init__(self):\n        C.n+=1;self.id=C.n\na,b,c=C(),C(),C()\nprint(b.id*10+a.n)'},
{f:'10.10',p:'Hay que hacer 12 descargas de 2 segundos con un máximo de 5 a la vez. ¿Cuántos segundos tarda el conjunto, si solo cuenta la espera?',r:6,u:'segundos',sol:'Van en tandas de 5, 5 y 2. Son 3 tandas de 2 segundos.',py:'from math import ceil\nprint(ceil(12/5)*2)'},
{f:'10.09',p:'Un trabajo de 100 segundos tiene 10 que no se pueden repartir. ¿Cuántos segundos tarda con 6 procesos en el caso ideal?',r:25,u:'segundos',sol:'10 + 90 / 6 = 25.',py:'print(10+90/6)'},
{f:'10.05',p:['¿Qué número muestra?',{codigo:'class Base:\n    def valor(self): return 2\n    def doble(self): return 2 * self.valor()\n\nclass Hija(Base):\n    def valor(self): return super().valor() + 3\n\nprint(Hija().doble() + Base().doble())'}],r:14,sol:'En la hija, `valor` da 5 y `doble` 10. En la base, `doble` da 4.',py:'print(2*(2+3)+2*2)'},
{f:'10.01',p:['¿Qué número muestra?',{codigo:'a, b = 1, 1\nwhile a < 50:\n    a, b = a + b, a\nprint(a)'}],r:55,sol:'La a recorre 1, 2, 3, 5, 8, 13, 21, 34 y 55. Con 55 la condición deja de cumplirse.',py:'a,b=1,1\nwhile a<50:a,b=a+b,a\nprint(a)'}
],
programas:[
{ficha:'10.03',t:'Una reserva de plazas',p:['Escribe la clase `Sala(aforo)`. Su método `reservar(nombre, n)` apunta `n` plazas y devuelve `True`, o devuelve `False` sin cambiar nada si no caben o si `n` no es positivo.','`cancelar(nombre)` libera todas las plazas de ese nombre y devuelve cuántas eran. La propiedad `libres` dice cuántas quedan.'],plantilla:String.raw`class Sala:
    def __init__(self, aforo):
        self.libres = aforo

    def reservar(self, nombre, n):
        return True

    def cancelar(self, nombre):
        return 0

def probar(aforo, ordenes):
    s = Sala(aforo)
    return [s.reservar(*o) if len(o) == 2 else s.cancelar(*o) for o in ordenes] + [s.libres]
`,solucion:String.raw`class Sala:
    def __init__(self, aforo):
        self._aforo = aforo
        self._plazas = {}

    @property
    def libres(self):
        return self._aforo - sum(self._plazas.values())

    def reservar(self, nombre, n):
        if n <= 0 or n > self.libres:
            return False
        self._plazas[nombre] = self._plazas.get(nombre, 0) + n
        return True

    def cancelar(self, nombre):
        return self._plazas.pop(nombre, 0)

def probar(aforo, ordenes):
    s = Sala(aforo)
    return [s.reservar(*o) if len(o) == 2 else s.cancelar(*o) for o in ordenes] + [s.libres]
`,casos:[['probar(10, [("Ana", 4), ("Luis", 7), ("Luis", 6)])','[True, False, True, 0]'],['probar(10, [("Ana", 4), ("Ana", 2), ("Ana",)])','[True, True, 6, 10]'],['probar(5, [("Ana", 0), ("Ana", -3)])','[False, False, 5]'],['probar(5, [("Eva",)])','[0, 5]'],['probar(3, [("A", 3), ("B", 1), ("A",), ("B", 1)])','[True, False, 3, True, 2]']],comentario:'Las plazas libres se calculan a partir de las reservas. Al no guardarse dos veces el mismo dato, no puede haber contradicciones.'},
{ficha:'10.07',t:'Agrupar con una función',p:['Escribe `agrupar(v, clave)`, que reparte los elementos de `v` en un diccionario según el resultado de la función `clave`. Dentro de cada grupo se conserva el orden.','Escribe también `componer(*fs)`, que devuelve una función que aplica todas las recibidas de izquierda a derecha.'],plantilla:String.raw`def agrupar(v, clave):
    return {}

def componer(*fs):
    return lambda x: x
`,solucion:String.raw`def agrupar(v, clave):
    grupos = {}
    for x in v:
        grupos.setdefault(clave(x), []).append(x)
    return grupos

def componer(*fs):
    def aplicada(x):
        for f in fs:
            x = f(x)
        return x
    return aplicada
`,casos:[['agrupar([1, 2, 3, 4], lambda x: x % 2)','{1: [1, 3], 0: [2, 4]}'],['componer(lambda x: x + 1, lambda x: x * 10)(2)','30'],['agrupar(["sol", "mar", "luna"], len)','{3: ["sol", "mar"], 4: ["luna"]}'],['agrupar([], len)','{}'],['componer()(7)','7'],['componer(str, len)(12345)','5']],comentario:'`componer` devuelve una clausura que recuerda la lista de funciones. Sin ninguna función se comporta como la identidad.'}
]})
