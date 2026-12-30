// Bloque 03 · Matemática discreta
ampliar('03.01',{
minutos:55,
clave:'La lógica proposicional trabaja con frases que son verdaderas o falsas y con conectores que las combinan. Una tabla de verdad decide cualquier duda. Es la base de cada condición que escribes en un programa.',
objetivos:['Traducir una regla escrita en castellano a una fórmula.','Construir una tabla de verdad y leer sus conclusiones.','Negar correctamente condiciones compuestas con las leyes de De Morgan.','Distinguir una implicación de su recíproca.'],
requiere:['01.03'],
abre:['03.02','05.04','09.04'],
desarrollo:[
{t:'Frases que se pueden comprobar',p:[
'Una web de carreras dice: «Puedes inscribirte si eres mayor de edad o tienes autorización, y has pagado». ¿Puede inscribirse alguien de 30 años que no ha pagado? Depende de cómo se agrupe la frase. En castellano se intuye. Un programa necesita que no haya dudas.',
'Una **proposición** es una frase que es verdadera o falsa: «Ana ha pagado», «7 es par». No lo son «cierra la puerta» ni «x es mayor que 3» mientras no se sepa cuánto vale x.',
'A cada proposición simple se le pone una letra: M (mayor de edad), A (autorización), P (ha pagado). La regla queda (M ∨ A) ∧ P. Los paréntesis han eliminado la ambigüedad.']},
{t:'Los conectores',p:[
{tabla:{cab:['p','q','¬p','p ∧ q','p ∨ q','p → q'],filas:[['V','V','F','V','V','V'],['V','F','F','F','V','F'],['F','V','V','F','V','V'],['F','F','V','F','F','V']],pie:'¬ es «no», ∧ es «y», ∨ es «o» y → es «si… entonces».'}},
'La «o» lógica incluye el caso en que las dos son verdaderas. En un restaurante, «sopa o ensalada» suele significar solo una. Esa otra versión se llama **o exclusiva** (XOR) y es verdadera cuando los valores son distintos.',
'La **implicación** es la que más sorprende. «Si llueve, llevo paraguas» solo se incumple de una forma: llueve y no lo llevas. Si no llueve, hagas lo que hagas no has roto la promesa, y por eso las dos últimas filas son verdaderas.']},
{t:'Tablas de verdad',p:[
'Con n proposiciones hay 2^{n} combinaciones de valores. La tabla las recorre todas y no deja huecos, así que sirve como demostración.',
'Una fórmula que sale verdadera en todas las filas es una **tautología**, como p ∨ ¬p. Si sale falsa en todas, es una **contradicción**. Si hay de las dos, es una contingencia: depende de los hechos.',
'Dos fórmulas son **equivalentes** si sus columnas coinciden. Puedes cambiar una por otra en un programa sin alterar nada.']},
{t:'Negar bien: De Morgan',p:[
'¿Cuándo no se cumple «ha pagado y es mayor»? No hace falta que fallen las dos cosas, basta con una: no ha pagado **o** no es mayor. Al negar, la «y» se convierte en «o».',
'Con la «o» ocurre lo contrario. Lo opuesto de «es socio o tiene invitación» es «no es socio **y** no tiene invitación».',
'Son las **leyes de De Morgan**. Se aplican cada día al dar la vuelta a un `if`.']},
{t:'Implicación, recíproca y contrarrecíproca',p:[
'De «si es múltiplo de 4, es par» no se deduce «si es par, es múltiplo de 4». La segunda es la **recíproca** y aquí es falsa: el 6 lo demuestra.',
'La **contrarrecíproca**, «si no es par, no es múltiplo de 4», sí es equivalente a la original. A veces resulta más fácil de comprobar o de demostrar.',
'Confundir una implicación con su recíproca es uno de los errores de razonamiento más frecuentes. «Si hay un fallo en el servidor, la web va lenta» no permite concluir que hay un fallo cada vez que la web va lenta.']}
],
formal:[
{n:'Implicación',f:'p → q ≡ ¬p ∨ q',d:'Solo es falsa cuando p es verdadera y q falsa.'},
{n:'Leyes de De Morgan',f:'¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q',d:'La negación entra en el paréntesis y cambia el conector.'},
{n:'Contrarrecíproca',f:'p → q ≡ ¬q → ¬p',d:'La recíproca q → p, en cambio, no es equivalente a p → q.'},
{n:'Distributiva',f:'p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)',d:'También se cumple al intercambiar ∧ y ∨.'},
{n:'Modus ponens',f:'p, p → q ⊢ q',d:'Si p es verdadera y p implica q, entonces q es verdadera. Es la regla de razonamiento más usada.'}],
ejemplo:{t:'¿Son la misma regla?',p:[
'Un compañero cambia esta condición de bloqueo: «no (es socio y ha pagado)» por «no es socio y no ha pagado». ¿El programa hará lo mismo?',
'Sea S «es socio» y P «ha pagado». Se comparan ¬(S ∧ P) y ¬S ∧ ¬P en las cuatro combinaciones.'],
traza:{cab:['S','P','¬(S ∧ P)','¬S ∧ ¬P','¿Coinciden?'],filas:[['V','V','F','F','sí'],['V','F','V','F','no'],['F','V','V','F','no'],['F','F','V','V','sí']]},
fin:['No son equivalentes. La segunda fila cuenta el problema: un socio que no ha pagado quedaba bloqueado con la regla original y ahora pasa.','La versión correcta, según De Morgan, es ¬S ∨ ¬P: «no es socio o no ha pagado». Un único ejemplo basta para demostrar que dos fórmulas son distintas. Para demostrar que son iguales hay que revisar todas las filas.']},
codigo:[{t:'Una máquina de comparar fórmulas',p:['Cada fórmula es una función con parámetros verdadero o falso. El programa recorre todas las combinaciones y muestra la primera diferencia que encuentra.'],
src:String.raw`from itertools import product

def comparar(f, g, n):
    for valores in product([True, False], repeat=n):
        if f(*valores) != g(*valores):
            return "distintas, por ejemplo con " + " ".join("V" if v else "F" for v in valores)
    return "equivalentes"

def implica(p, q):
    return (not p) or q

pruebas = [
    ("no(p y q)  /  no p y no q", lambda p, q: not (p and q), lambda p, q: not p and not q, 2),
    ("no(p y q)  /  no p o no q", lambda p, q: not (p and q), lambda p, q: not p or not q, 2),
    ("p->q  /  q->p", implica, lambda p, q: implica(q, p), 2),
    ("p->q  /  no q -> no p", implica, lambda p, q: implica(not q, not p), 2),
    ("p y (q o r)  /  (p y q) o r", lambda p, q, r: p and (q or r), lambda p, q, r: (p and q) or r, 3),
]
for nombre, f, g, n in pruebas:
    print(f"{nombre:<30} {comparar(f, g, n)}")`,
observa:['La última prueba enseña por qué importan los paréntesis. Python evalúa `and` antes que `or`, así que `p and q or r` es la segunda fórmula y no la primera.']}],
ejercicios:[
{p:'¿Cuántas filas tiene la tabla de verdad de una fórmula con 5 proposiciones distintas?',r:32,u:'filas',pista:'Cada proposición nueva duplica las filas.',sol:'2^{5} = 32.',py:'print(2**5)'},
{p:'¿En cuántas de las 8 combinaciones de p, q y r es verdadera (p ∨ q) ∧ ¬r?',r:3,u:'combinaciones',pista:'r tiene que ser falsa. ¿Cuántas parejas (p, q) cumplen la «o»?',sol:'Con r falsa quedan 4 combinaciones de p y q, y en 3 de ellas la «o» es verdadera.',py:'from itertools import product\nprint(sum((p or q) and not r for p,q,r in product([0,1],repeat=3)))'},
{p:'«Si el semáforo está en rojo, el coche se para.» ¿En cuál de estos casos se incumple? A: rojo y se para. B: verde y se para. C: rojo y no se para. D: verde y no se para. Escribe la letra.',r:'C',u:'',pista:'Una implicación solo falla de una manera.',sol:'Solo se incumple cuando la condición es cierta y la consecuencia no: el caso C. Que el coche se pare en verde no contradice la frase.',py:'c={"A":(1,1),"B":(0,1),"C":(1,0),"D":(0,0)}\nprint([k for k,(p,q) in c.items() if p and not q][0])'}],
reto:{t:'¿Tautología, contradicción o depende?',p:['Escribe `clasificar(f, n)`. `f` es una función de n valores verdadero o falso. Devuelve `"tautología"`, `"contradicción"` o `"contingencia"`.'],
plantilla:String.raw`from itertools import product

def clasificar(f, n):
    # Reúne los resultados de todas las combinaciones
    pass`,
solucion:String.raw`from itertools import product

def clasificar(f, n):
    resultados = [bool(f(*v)) for v in product([True, False], repeat=n)]
    if all(resultados):
        return "tautología"
    if not any(resultados):
        return "contradicción"
    return "contingencia"`,
casos:[['clasificar(lambda p: p or not p, 1)','"tautología"'],['clasificar(lambda p: p and not p, 1)','"contradicción"'],['clasificar(lambda p, q: p and q, 2)','"contingencia"'],['clasificar(lambda p, q: not (p and (not p or q)) or q, 2)','"tautología"'],['clasificar(lambda p, q, r: (p or q) and not p and not q, 3)','"contradicción"']],
comentario:'El cuarto caso es el modus ponens escrito como fórmula: (p ∧ (p → q)) → q. Que sea una tautología demuestra que la regla es correcta. Con 30 proposiciones este método tendría que revisar más de mil millones de filas.'},
practica:['Simplificar condiciones evita errores. Una cadena como `if not (a == 0 or b == 0)` se lee mejor escrita como `if a != 0 and b != 0`. De Morgan garantiza que hacen lo mismo.','Python deja de evaluar en cuanto sabe el resultado. En `if lista and lista[0] > 3`, la segunda parte no se ejecuta si la lista está vacía. El orden, que en lógica da igual, en el programa evita un error.','Los filtros de búsqueda, las reglas de acceso y las alertas son fórmulas. Cuando una regla tenga más de tres condiciones, escribe la tabla con la persona que la pide. Casi siempre aparece un caso que nadie había pensado.'],
errores:[
['Negar una «y» con otra «y»','Lo contrario de «A y B» es «no A o no B». Mantener la «y» deja fuera los casos en que solo falla una.'],
['Dar por buena la recíproca','Que p implique q no dice nada de lo que pasa cuando q es cierta. Puede deberse a otra causa.'],
['Escribir `if x == 1 or 2`','Python lee `(x == 1) or 2`, y 2 cuenta como verdadero, así que se cumple siempre. Hay que poner `x == 1 or x == 2`, o bien `x in (1, 2)`.'],
['Creer que una implicación con hipótesis falsa es falsa','Es verdadera. No se ha dado la condición y la promesa no se ha roto.']],
test:[
['¿Qué es equivalente a ¬(p ∨ q)?',['¬p ∨ ¬q','¬p ∧ ¬q','p ∧ q'],1,'Para que no se cumpla ninguna de las dos, tienen que fallar ambas.'],
['p es falsa y q es verdadera. ¿Cuánto vale p → q?',['Verdadero','Falso','No se puede saber'],0,'Con p falsa, la implicación es siempre verdadera.'],
['«Si apruebas, te invito.» No has aprobado y te invitan. ¿Se ha incumplido la frase?',['Sí','No','Solo si lo prometieron por escrito'],1,'La frase no decía nada sobre lo que pasaría si no aprobabas.'],
['¿Cuál es la contrarrecíproca de «si es sábado, está cerrado»?',['Si está cerrado, es sábado','Si no es sábado, está abierto','Si está abierto, no es sábado'],2,'Se niegan las dos partes y se intercambian.'],
['¿Cómo demuestras que dos fórmulas no son equivalentes?',['Con una combinación en la que difieran','Revisando todas las filas','Viendo que tienen distinta longitud'],0,'Un solo contraejemplo basta. Todas las filas hacen falta para demostrar que sí lo son.']],
fuentes:[['Levin · Discrete Mathematics: An Open Introduction (inglés, libro abierto)','https://discrete.openmathbooks.org/'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/'],['Wikipedia · Lógica proposicional','https://es.wikipedia.org/wiki/L%C3%B3gica_proposicional']]
})

ampliar('03.02',{
minutos:55,
clave:'Un predicado es una frase con huecos que se vuelve verdadera o falsa al rellenarlos. Los cuantificadores dicen si se cumple para todos los elementos o para alguno. Cambiar su orden cambia el significado.',
objetivos:['Escribir una afirmación con «para todo» y «existe».','Negar frases con uno o varios cuantificadores.','Explicar la diferencia entre ∀x ∃y y ∃y ∀x.','Traducir cuantificadores a `all` y `any`.'],
requiere:['03.01'],
abre:['03.03','03.05','15.04'],
desarrollo:[
{t:'Frases con huecos',p:[
'«x ha pagado» no es verdadera ni falsa hasta que digas quién es x. Es un **predicado**, y lo escribimos P(x). Al poner a Ana en el hueco, P(Ana) ya es una proposición.',
'También hay predicados con dos huecos. S(x, y) puede significar «x sigue a y» en una red social. El orden cuenta: que Ana siga a Leo no implica que Leo siga a Ana.',
'Siempre hay que decir de qué conjunto salen los valores. Ese conjunto es el **dominio**. «Todos han pagado» es una cosa si hablamos de los inscritos y otra si hablamos de toda la ciudad.']},
{t:'Para todo y existe',p:[
'∀x P(x) se lee «para todo x se cumple P(x)». Es como una «y» larguísima: P(Ana) y P(Leo) y P(Eva)… Un solo caso que falle la hace falsa. Ese caso es un **contraejemplo**.',
'∃x P(x) se lee «existe algún x que cumple P(x)». Es como una «o» larguísima. Con un caso basta, y puede haber más de uno.',
'Cuando el dominio está vacío, ∀x P(x) es verdadera, porque no hay ningún contraejemplo. «Todos los unicornios de esta habitación son azules» no se puede desmentir. En cambio, ∃x P(x) es falsa.']},
{t:'Restringir: con «para todo» va la implicación',p:[
'«Todos los socios han pagado», con el dominio de todas las personas, es ∀x (S(x) → P(x)). Quien no es socio no afecta, porque la implicación sale verdadera.',
'Si escribieras ∀x (S(x) ∧ P(x)) estarías diciendo que todo el mundo es socio y ha pagado.',
'Con «existe» ocurre al revés. «Algún socio ha pagado» es ∃x (S(x) ∧ P(x)). Con una implicación bastaría una persona que no fuera socia para hacerla verdadera.']},
{t:'El orden de los cuantificadores',p:[
'Compara dos frases sobre personas y puertas de un edificio, donde A(x, y) es «la llave de x abre la puerta y».',
{lista:['∀x ∃y A(x, y): cada persona puede abrir alguna puerta. Pueden ser puertas distintas.','∃y ∀x A(x, y): hay una puerta que abren todas las personas. La misma para todas.']},
'La segunda implica la primera, pero no al revés. En una, y se elige **después** de conocer x y puede depender de ella. En la otra se elige antes. Es una diferencia real: una puerta común es un requisito mucho más fuerte.']},
{t:'Negar',p:[
'«No todos han pagado» no significa que nadie haya pagado. Significa que hay al menos uno que no lo ha hecho. La negación cruza el cuantificador y lo cambia.',
'Con varios, se repite el paso de izquierda a derecha. La negación de ∀x ∃y A(x, y) es ∃x ∀y ¬A(x, y): hay alguien que no abre ninguna puerta.',
{nota:'Un truco para comprobar una negación: la frase y su negación no pueden ser las dos verdaderas ni las dos falsas. «Todos han pagado» y «nadie ha pagado» son las dos falsas si ha pagado la mitad.'}]}
],
formal:[
{n:'Cuantificador universal',f:'∀x ∈ D, P(x)',d:'Verdadero si P se cumple en todos los elementos de D. Si D es vacío, es verdadero.'},
{n:'Cuantificador existencial',f:'∃x ∈ D, P(x)',d:'Verdadero si se cumple en al menos uno. Si D es vacío, es falso.'},
{n:'Negaciones',f:'¬∀x P(x) ≡ ∃x ¬P(x); ¬∃x P(x) ≡ ∀x ¬P(x)',d:'Son las leyes de De Morgan para una cantidad cualquiera de elementos.'},
{n:'Dominio restringido',f:'∀x ∈ S, P(x) ≡ ∀x (x ∈ S → P(x)); ∃x ∈ S, P(x) ≡ ∃x (x ∈ S ∧ P(x))',d:'Implicación con el universal, conjunción con el existencial.'},
{n:'Cambio de orden',f:'∃y ∀x P(x, y) ⇒ ∀x ∃y P(x, y)',d:'El recíproco no es cierto en general. Dos cuantificadores del mismo tipo sí se pueden intercambiar.'}],
ejemplo:{t:'Idiomas en un equipo',p:[
'Tres personas y los idiomas que habla cada una: Ana, inglés y francés. Leo, francés y alemán. Eva, inglés y alemán. H(x, i) es «x habla i».',
'Vamos a decidir si son verdaderas dos frases: ∀x ∃i H(x, i) y ∃i ∀x H(x, i).'],
traza:{cab:['Frase','Comprobación','Conclusión'],filas:[['∀x ∃i H(x, i)','Ana: inglés. Leo: francés. Eva: alemán.','Verdadera: cada una habla alguno.'],['∃i ∀x H(x, i), con inglés','Leo no lo habla.','El inglés no sirve.'],['∃i ∀x H(x, i), con francés','Eva no lo habla.','El francés no sirve.'],['∃i ∀x H(x, i), con alemán','Ana no lo habla.','Tampoco. La frase es falsa.']]},
fin:['Todas hablan algo y no hay un idioma común. Para una reunión, la frase que importa es la segunda.','Su negación es ∀i ∃x ¬H(x, i): para cada idioma hay alguien que no lo habla. Es justo lo que hemos comprobado fila por fila, y los tres nombres son los contraejemplos.','Aún se podría escribir otra frase cierta: cada pareja comparte un idioma, ∀x ∀y ∃i (H(x, i) ∧ H(y, i)).']},
codigo:[{t:'`all` y `any` son cuantificadores',p:['Python los tiene incorporados. Dos anidados reproducen los de la fórmula, en el mismo orden.'],
src:String.raw`habla = {
    "Ana": ["inglés", "francés"],
    "Leo": ["francés", "alemán"],
    "Eva": ["inglés", "alemán"],
}
idiomas = ["inglés", "francés", "alemán"]

cada_una_alguno = all(any(i in habla[x] for i in idiomas) for x in habla)
uno_comun = any(all(i in habla[x] for x in habla) for i in idiomas)
cada_pareja = all(any(i in habla[x] and i in habla[y] for i in idiomas)
                  for x in habla for y in habla)
print("cada una habla alguno:   ", cada_una_alguno)
print("hay uno común a todas:   ", uno_comun)
print("cada pareja comparte uno:", cada_pareja)

# La negación, con sus testigos
for i in idiomas:
    print(f"  {i}: no lo habla", [x for x in habla if i not in habla[x]][0])

print("sobre el vacío: all", all([]), " any", any([]))`,
observa:['Añade el inglés a Leo y vuelve a ejecutar: aparecerá un idioma común.','`all([])` es verdadero. Si compruebas «todas las pruebas han pasado» y la lista de pruebas está vacía por error, el programa dirá que todo va bien.']}],
ejercicios:[
{p:'Dominio: los enteros del 1 al 20. ¿Cuántos cumplen «si x es múltiplo de 3, entonces x es par»?',r:17,u:'enteros',pista:'Cuenta los que la incumplen: múltiplos de 3 que son impares.',sol:'La incumplen 3, 9 y 15. Los demás la cumplen, también los que no son múltiplos de 3: 20 − 3 = 17. Por tanto, ∀x (3 | x → x par) es falsa.',py:'print(sum((x%3!=0) or x%2==0 for x in range(1,21)))'},
{p:'Dominio: {1, 2, 3, 4}. ¿Para cuántos valores de x existe un y del dominio con x + y = 6?',r:3,u:'valores',pista:'Para cada x, mira si 6 − x está en el dominio.',sol:'x = 2 con y = 4, x = 3 con y = 3 y x = 4 con y = 2. Para x = 1 haría falta un 5. Por eso ∀x ∃y (x + y = 6) es falsa.',py:'D=range(1,5)\nprint(sum(any(x+y==6 for y in D) for x in D))'},
{p:'¿Cuál es la negación de «todos los servidores tienen copia»? A: ningún servidor tiene copia. B: algún servidor no tiene copia. C: algún servidor tiene copia. Escribe la letra.',r:'B',u:'',pista:'Piensa qué bastaría para desmentir la frase.',sol:'Basta un servidor sin copia. La A es una afirmación mucho más fuerte, y la C puede ser verdad a la vez que la frase original.',py:'print("B")'}],
reto:{t:'Busca el contraejemplo',p:['Escribe `contraejemplo(dominio, hipotesis, conclusion)`. Las dos últimas son funciones que devuelven verdadero o falso. Devuelve el primer elemento del dominio que cumple la hipótesis y no la conclusión. Si no hay ninguno, devuelve `None`: la frase «para todo x, si hipótesis, entonces conclusión» es verdadera en ese dominio.'],
plantilla:String.raw`def contraejemplo(dominio, hipotesis, conclusion):
    for x in dominio:
        # ¿Cuándo se incumple una implicación?
        pass
    return "sin hacer"`,
solucion:String.raw`def contraejemplo(dominio, hipotesis, conclusion):
    for x in dominio:
        if hipotesis(x) and not conclusion(x):
            return x
    return None`,
casos:[['contraejemplo(range(1, 50), lambda x: x % 4 == 0, lambda x: x % 2 == 0)','None'],['contraejemplo(range(1, 50), lambda x: x % 2 == 0, lambda x: x % 4 == 0)','2'],['contraejemplo([], lambda x: True, lambda x: False)','None'],['contraejemplo(range(100), lambda n: True, lambda n: all((n * n + n + 41) % d != 0 for d in range(2, n * n + n + 41)))','40'],['contraejemplo(["ana", "leo"], lambda s: len(s) == 4, lambda s: False)','None']],
comentario:'El cuarto caso es famoso: n^{2} + n + 41 da un número primo para n = 0, 1, 2… hasta 39. Falla en 40. Cuarenta aciertos seguidos no demuestran un «para todo».'},
practica:['En SQL, «clientes que han comprado todos los productos» es un ∀, y SQL no lo tiene directamente. Se escribe con su negación: clientes para los que no existe un producto que no hayan comprado, con dos `NOT EXISTS`.','Las pruebas basadas en propiedades buscan contraejemplos de forma automática. Escribes una frase con ∀, como «ordenar dos veces da lo mismo que una», y la herramienta genera miles de entradas intentando desmentirla.','Los contratos y requisitos están llenos de cuantificadores implícitos. «Cada usuario tiene un administrador» puede ser uno para todos o uno distinto para cada cual. Pregúntalo antes de diseñar la base de datos.'],
errores:[
['Negar «todos» con «ninguno»','La negación de «todos» es «no todos», es decir, «alguno no».'],
['Demostrar un «para todo» con ejemplos','Mil casos a favor no bastan si quedan más por comprobar. Uno en contra sí basta para refutarlo.'],
['Intercambiar ∀ y ∃','«Cada persona tiene una madre» y «hay una madre de todas las personas» se diferencian solo en el orden.'],
['Olvidar el dominio','«Todo número tiene un inverso» es falso en los enteros y también en los reales, por culpa del 0. Hay que decir de qué números se habla.']],
test:[
['¿Qué basta para demostrar que ∃x P(x) es verdadera?',['Revisar todo el dominio','Encontrar un elemento que lo cumpla','Ver que no hay contraejemplos'],1,'Un único testigo es suficiente.'],
['¿Cuál es la negación de ∃x P(x)?',['∀x ¬P(x)','∃x ¬P(x)','∀x P(x)'],0,'Si no hay ninguno que cumpla, todos incumplen.'],
['∀x ∃y (y es el jefe de x). ¿Qué dice?',['Hay un jefe de todos','Cada persona tiene un jefe','Todos son jefes de alguien'],1,'El jefe y puede ser distinto para cada x, porque se elige después.'],
['Una lista está vacía. ¿Qué devuelve `all(x > 0 for x in lista)`?',['Falso','Un error','Verdadero'],2,'No hay ningún elemento que incumpla la condición.'],
['¿Cómo escribes «todos los gatos duermen» con el dominio de todos los animales?',['∀x (G(x) → D(x))','∀x (G(x) ∧ D(x))','∃x (G(x) → D(x))'],0,'Con la conjunción afirmarías que todos los animales son gatos.']],
fuentes:[['Levin · Discrete Mathematics: An Open Introduction (inglés, libro abierto)','https://discrete.openmathbooks.org/'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/'],['Wikipedia · Cuantificador','https://es.wikipedia.org/wiki/Cuantificador']]
})

ampliar('03.03',{
minutos:50,
clave:'Un conjunto reúne elementos sin orden y sin repeticiones. La única pregunta que responde es si algo está dentro o no. Con unión, intersección y diferencia se expresan muchas búsquedas en una línea.',
objetivos:['Operar con conjuntos y leer sus símbolos.','Distinguir pertenencia de inclusión.','Contar elementos sin duplicar con el principio de inclusión y exclusión.','Reconocer cuándo un conjunto simplifica un programa.'],
requiere:['03.01','03.02'],
abre:['03.04','03.06','15.05'],
desarrollo:[
{t:'Dentro o fuera',p:[
'Tienes la lista de quienes se inscribieron en la carrera de marzo y la de quienes se inscribieron en la de abril. ¿Quién ha corrido las dos? ¿Quién dejó de venir? No importa el orden en que se apuntaron, solo si están o no.',
'Un **conjunto** es una colección de elementos distintos sin orden. {Ana, Leo} y {Leo, Ana, Ana} son el mismo conjunto. Se escribe Ana ∈ M para decir que Ana pertenece a M.',
'Puedes describirlo enumerando sus elementos o con una condición: {x ∈ ℕ : x es par y x < 10} es {0, 2, 4, 6, 8}. Esta segunda forma se parece mucho a una comprensión de Python.']},
{t:'Pertenecer y estar incluido',p:[
'A es **subconjunto** de B, A ⊆ B, si todo elemento de A está también en B. Es una frase con ∀, así que un único elemento fuera la hace falsa.',
'No es lo mismo ∈ que ⊆. El número 2 pertenece a {1, 2, 3}. El conjunto {2} está incluido en {1, 2, 3}. Uno es un elemento y el otro una caja que lo contiene.',
'El **conjunto vacío**, ∅, no tiene elementos y es subconjunto de cualquier otro. Una caja vacía no es lo mismo que nada: {∅} tiene un elemento.',
'Dos conjuntos son iguales cuando cada uno está incluido en el otro. Así se demuestra casi siempre la igualdad.']},
{t:'Las operaciones',p:[
{figura:`<svg viewBox="0 0 560 190" role="img" aria-label="Diagramas de unión, intersección y diferencia de dos conjuntos"><defs><clipPath id="cj1"><circle cx="265" cy="80" r="50"/></clipPath></defs><circle cx="75" cy="80" r="50" fill="#b4edcf"/><circle cx="125" cy="80" r="50" fill="#b4edcf"/><circle cx="315" cy="80" r="50" fill="#b4edcf" clip-path="url(#cj1)"/><circle cx="450" cy="80" r="50" fill="#b4edcf"/><circle cx="500" cy="80" r="50" fill="#ffffff"/>${[75,125,265,315,450,500].map(x=>`<circle cx="${x}" cy="80" r="50" fill="none" stroke="#0e6e62" stroke-width="3"/>`).join('')}${[['A ∪ B',100],['A ∩ B',290],['A − B',475]].map(([t,x])=>`<text x="${x}" y="165" text-anchor="middle" fill="#10312b">${t}</text>`).join('')}</svg>`,pie:'En cada dibujo, A es el círculo de la izquierda. La zona coloreada es el resultado.'},
{lista:['**Unión** A ∪ B: está en A o en B, o en los dos.','**Intersección** A ∩ B: está en los dos.','**Diferencia** A − B: está en A y no en B. El orden importa.','**Diferencia simétrica** A △ B: está en uno y solo en uno.']},
'Cada operación es un conector lógico aplicado a la pertenencia: la unión es «o», la intersección es «y». Por eso cumplen las mismas leyes, incluidas las de De Morgan.']},
{t:'Contar sin repetir',p:[
'En marzo corrieron 120 personas y en abril 90. ¿Cuántas distintas hubo? Sumar da 210, pero cuenta dos veces a quienes corrieron las dos. Si fueron 40, son 210 − 40 = 170.',
'Es el **principio de inclusión y exclusión**. Con tres conjuntos se suman los tres, se restan las tres intersecciones dobles y se vuelve a sumar la triple, que se había restado de más.']},
{t:'Conjuntos hechos con conjuntos',p:[
'El **conjunto potencia** de A reúne todos sus subconjuntos. Si A tiene n elementos, tiene 2^{n}: por cada elemento decides si entra o no. Con 3 ingredientes hay 8 pizzas posibles, incluida la que no lleva ninguno.',
'El **producto cartesiano** A × B es el conjunto de todas las parejas ordenadas con el primero de A y el segundo de B. Con 4 tallas y 3 colores salen 12 combinaciones. Es la base de las relaciones de [[03.04]] y de las tablas de una base de datos.']}
],
formal:[
{n:'Subconjunto',f:'A ⊆ B ⇔ ∀x (x ∈ A → x ∈ B)',d:'Se cumple siempre que ∅ ⊆ A y que A ⊆ A.'},
{n:'Operaciones',f:'A ∪ B = {x : x ∈ A ∨ x ∈ B}; A ∩ B = {x : x ∈ A ∧ x ∈ B}; A − B = {x : x ∈ A ∧ x ∉ B}',d:'Las dos primeras no dependen del orden. La diferencia sí.'},
{n:'Inclusión y exclusión',f:'|A ∪ B| = |A| + |B| − |A ∩ B|',d:'Las barras indican el número de elementos. Vale para conjuntos finitos.'},
{n:'Con tres conjuntos',f:'|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|',d:'Los signos se alternan según cuántos conjuntos se cruzan.'},
{n:'Tamaños',f:'|𝒫(A)| = 2^{|A|}; |A × B| = |A| · |B|',d:'𝒫(A) es el conjunto potencia. A × B es el producto cartesiano.'}],
ejemplo:{t:'Idiomas en una empresa',p:[
'De 60 personas, 35 hablan inglés, 20 francés y 15 alemán. Hablan inglés y francés 10, inglés y alemán 7, francés y alemán 5. Los tres idiomas, 3. ¿Cuántas no hablan ninguno?',
'Se aplica la fórmula y se comprueba rellenando un diagrama desde el centro hacia fuera.'],
traza:{cab:['Zona','Cuenta','Personas'],filas:[['Los tres','dato','3'],['Solo inglés y francés','10 − 3','7'],['Solo inglés y alemán','7 − 3','4'],['Solo francés y alemán','5 − 3','2'],['Solo inglés','35 − 7 − 4 − 3','21'],['Solo francés','20 − 7 − 2 − 3','8'],['Solo alemán','15 − 4 − 2 − 3','6'],['Total','3 + 7 + 4 + 2 + 21 + 8 + 6','51']]},
fin:['Con la fórmula: 35 + 20 + 15 − 10 − 7 − 5 + 3 = 51. Coincide. No hablan ninguno 60 − 51 = 9.','El error típico es tomar «10 hablan inglés y francés» como «solo inglés y francés». Ese dato incluye a los 3 que hablan también alemán.']},
codigo:[{t:'Preguntas de una línea',p:['Los conjuntos de Python usan `|`, `&`, `-` y `^`. Se imprimen ordenados porque un conjunto no garantiza ningún orden.'],
src:String.raw`marzo = {"Ana", "Leo", "Eva", "Iris", "Hugo"}
abril = {"Eva", "Hugo", "Nora", "Ana"}

def ver(texto, c):
    print(f"{texto:<22} {len(c)}  {sorted(c)}")

ver("alguna de las dos", marzo | abril)
ver("las dos", marzo & abril)
ver("solo marzo", marzo - abril)
ver("solo una", marzo ^ abril)
print("recuento:", len(marzo) + len(abril) - len(marzo & abril))

print("Ana está:", "Ana" in marzo, "  {Ana} incluido:", {"Ana"} <= marzo)

# De Morgan, con un universo de referencia
todos = marzo | abril | {"Raúl"}
print("De Morgan:", todos - (marzo | abril) == (todos - marzo) & (todos - abril))

def potencia(elementos):
    partes = [[]]
    for e in elementos:
        partes = partes + [p + [e] for p in partes]
    return partes

print(len(potencia(["queso", "maíz", "piña"])), potencia(["queso", "maíz"]))`,
observa:['La función `potencia` recorre los elementos y, por cada uno, duplica lo que tenía: una copia sin él y otra con él. Ahí ves el 2^{n}.']}],
ejercicios:[
{p:'|A| = 28, |B| = 19 y |A ∪ B| = 40. ¿Cuánto vale |A ∩ B|?',r:7,u:'elementos',pista:'Despeja en la fórmula de inclusión y exclusión.',sol:'28 + 19 − 40 = 7.',py:'print(28+19-40)'},
{p:'¿Cuántos enteros del 1 al 100 son múltiplos de 2 o de 5?',r:60,u:'enteros',pista:'Los múltiplos de 10 están en los dos grupos.',sol:'50 + 20 − 10 = 60.',py:'print(sum(n%2==0 or n%5==0 for n in range(1,101)))'},
{p:'¿Cuántos subconjuntos no vacíos tiene un conjunto de 6 elementos?',r:63,u:'subconjuntos',pista:'Resta uno al total.',sol:'2^{6} − 1 = 63. El que sobra es el vacío.',py:'print(2**6-1)'}],
reto:{t:'Permisos que faltan y permisos que sobran',p:['Escribe `auditar(tiene, necesita)`. Los dos parámetros son diccionarios de persona a conjunto de permisos. Devuelve un diccionario de persona a la pareja `(faltan, sobran)`, dos conjuntos. Incluye solo a quien tenga alguna diferencia, aunque aparezca en uno solo de los diccionarios.'],
plantilla:String.raw`def auditar(tiene, necesita):
    informe = {}
    # Recorre todas las personas de los dos diccionarios
    return None`,
solucion:String.raw`def auditar(tiene, necesita):
    informe = {}
    for persona in set(tiene) | set(necesita):
        a = tiene.get(persona, set())
        b = necesita.get(persona, set())
        if a != b:
            informe[persona] = (b - a, a - b)
    return informe`,
casos:[['auditar({"ana": {"leer", "borrar"}}, {"ana": {"leer", "crear"}})','{"ana": ({"crear"}, {"borrar"})}'],['auditar({"ana": {"leer"}}, {"ana": {"leer"}})','{}'],['auditar({"ex": {"leer"}}, {})','{"ex": (set(), {"leer"})}'],['auditar({}, {"nuevo": {"leer"}})','{"nuevo": ({"leer"}, set())}'],['auditar({}, {})','{}']],
comentario:'El tercer caso es el que más importa en seguridad: alguien que ya no debería estar y conserva el acceso. Si solo recorrieras `necesita`, no aparecería.'},
practica:['Cuando veas dos bucles anidados que comparan listas, piensa en conjuntos. Buscar qué clientes de una lista de 10.000 están en otra de 10.000 pasa de cien millones de comparaciones a unas veinte mil operaciones.','Los conjuntos de Python solo admiten elementos que no cambian. Puedes meter tuplas y textos, y no listas ni diccionarios.','En SQL, `UNION`, `INTERSECT` y `EXCEPT` son estas mismas operaciones con filas. Ten en cuenta que las tablas sí admiten filas repetidas: `UNION ALL` las conserva y `UNION` las elimina.'],
errores:[
['Confundir ∈ con ⊆','1 ∈ {1, 2} es cierto. 1 ⊆ {1, 2} no tiene sentido, porque 1 no es un conjunto de esa colección.'],
['Escribir `{}` para el conjunto vacío en Python','Eso crea un diccionario. El conjunto vacío es `set()`.'],
['Sumar tamaños sin restar lo común','Solo es correcto si los conjuntos no comparten ningún elemento.'],
['Contar con el orden de un conjunto','Si necesitas un orden, ordena al final o usa una lista. El que veas hoy puede cambiar mañana.']],
test:[
['¿Cuántos elementos tiene {3, 1, 3, 2, 1}?',['5','3','2'],1,'Las repeticiones no cuentan. Es {1, 2, 3}.'],
['A = {1, 2, 3} y B = {3, 4}. ¿Cuál es A − B?',['{4}','{1, 2}','{1, 2, 4}'],1,'Se quitan de A los que están en B. El 4 no estaba en A.'],
['¿Qué relación es siempre verdadera?',['∅ ∈ A','∅ ⊆ A','A ∈ A'],1,'El vacío no tiene elementos que puedan incumplir la inclusión. Pertenecer a A es otra cosa.'],
['Si A ⊆ B, ¿cuánto vale A ∩ B?',['A','B','∅'],0,'Todos los de A están en B, así que lo común es A completo.'],
['Tienes 5 camisetas y 4 pantalones. ¿Qué representa el producto cartesiano?',['Las 9 prendas que hay sumando los dos grupos','Los 20 conjuntos posibles de camiseta y pantalón','Las 4 parejas sin repetir prenda'],1,'Cada elemento es una pareja (camiseta, pantalón) y hay 5 · 4.']],
fuentes:[['Levin · Discrete Mathematics: An Open Introduction (inglés, libro abierto)','https://discrete.openmathbooks.org/'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/'],['Wikipedia · Conjunto','https://es.wikipedia.org/wiki/Conjunto']]
})

ampliar('03.04',{
minutos:55,
clave:'Una relación es un conjunto de parejas: quién está conectado con quién. Según las propiedades que cumpla, sirve para agrupar elementos equivalentes o para ordenarlos.',
objetivos:['Representar una relación como parejas, tabla o grafo.','Comprobar si es reflexiva, simétrica, antisimétrica y transitiva.','Obtener las clases de una relación de equivalencia.','Distinguir un orden parcial de uno total.'],
requiere:['03.03'],
abre:['03.08','03.10','15.01'],
desarrollo:[
{t:'Conexiones como datos',p:[
'En una red social, Ana sigue a Leo, Leo sigue a Eva y Eva sigue a Leo. Toda esa información cabe en un conjunto de parejas: {(Ana, Leo), (Leo, Eva), (Eva, Leo)}.',
'Eso es una **relación**: un subconjunto del producto cartesiano. Se escribe a R b cuando la pareja (a, b) está en ella. Las parejas tienen orden, así que (Ana, Leo) no dice nada de (Leo, Ana).',
'Puede relacionar cosas distintas, como personas con cursos. Una **función** es un caso particular, en el que cada elemento de partida aparece exactamente una vez.']},
{t:'Cuatro propiedades',p:[
{lista:['**Reflexiva**: todo elemento está relacionado consigo mismo. «Tener la misma edad que» lo es. «Ser más alto que», no.','**Simétrica**: si a R b, entonces b R a. «Ser hermano o hermana de» lo es. «Seguir a», no.','**Antisimétrica**: si a R b y b R a, es que a y b son el mismo. «Ser menor o igual que» lo es.','**Transitiva**: si a R b y b R c, entonces a R c. «Ser antepasado de» lo es. «Ser amigo de», no.']},
'Antisimétrica no significa «no simétrica». La relación de igualdad es las dos cosas a la vez. Y seguir a alguien no es ninguna: hay parejas mutuas y parejas que no lo son.']},
{t:'Agrupar: relaciones de equivalencia',p:[
'Si una relación es reflexiva, simétrica y transitiva, es una **equivalencia**. Expresa que dos cosas son iguales en algún aspecto: tener el mismo cumpleaños, estar en el mismo equipo, dar el mismo resto al dividir entre 3.',
'Siempre reparte los elementos en grupos sin solaparse, las **clases de equivalencia**. Con el resto entre 3, los enteros se dividen en tres clases: los que dan 0, los que dan 1 y los que dan 2.',
'También funciona al revés. Cualquier reparto en grupos define una equivalencia: «estar en el mismo grupo que».']},
{t:'Ordenar: relaciones de orden',p:[
'Si es reflexiva, antisimétrica y transitiva, es un **orden**. El de los números, ≤, además permite comparar cualquier pareja, y por eso se dice que es **total**.',
'Otros son **parciales**: hay parejas que no se pueden comparar. Con «divide a», 3 y 5 no se relacionan en ningún sentido. Con las tareas de un proyecto, «debe hacerse antes que» deja tareas independientes.',
{figura:faGrafo({titulo:'Orden de divisibilidad entre los divisores de 12',dirigido:true,alto:270,nodos:{'1':[280,240],'2':[180,170],'3':[380,170],'4':[180,95],'6':[380,95],'12':[280,30]},aristas:[['1','2'],['1','3'],['2','4'],['2','6'],['3','6'],['4','12'],['6','12']]}),pie:'Divisores de 12 con «divide a». Solo se dibujan los pasos inmediatos. 4 y 6 no son comparables.'}]},
{t:'Completar una relación',p:[
'Si sabes qué ciudades tienen vuelo directo y quieres saber adónde se puede llegar con escalas, buscas la relación transitiva más pequeña que contiene a la que tienes. Es su **cierre transitivo**.',
'Se consigue añadiendo (a, c) cada vez que aparecen (a, b) y (b, c), hasta que no haya nada nuevo. Es el mismo problema que recorrer un grafo, como verás en [[12.06]].']}
],
formal:[
{n:'Relación',f:'R ⊆ A × B; a R b ⇔ (a, b) ∈ R',d:'Si A = B se dice que es una relación en A.'},
{n:'Equivalencia',f:'reflexiva + simétrica + transitiva',d:'La clase de a es [a] = {x : x R a}. Dos clases o son iguales o no comparten nada.'},
{n:'Orden parcial',f:'reflexiva + antisimétrica + transitiva',d:'Es total si para cada a y b se cumple a R b o b R a.'},
{n:'Composición',f:'S ∘ R = {(a, c) : existe b con a R b y b S c}',d:'«Madre de» compuesta consigo misma da «abuela materna de».'},
{n:'Número de relaciones',f:'en un conjunto de n elementos hay 2^{n²}',d:'Hay n² parejas posibles y cada una puede estar o no.'}],
ejemplo:{t:'Examinar una relación',p:[
'En A = {1, 2, 3, 4} se define a R b cuando a + b es par. ¿Qué propiedades tiene y qué clases forma?',
'Primero se escriben las parejas: (1,1), (1,3), (3,1), (3,3), (2,2), (2,4), (4,2), (4,4).'],
traza:{cab:['Propiedad','Razonamiento','¿La cumple?'],filas:[['Reflexiva','a + a = 2a, que siempre es par','Sí'],['Simétrica','a + b y b + a son el mismo número','Sí'],['Transitiva','Si a + b y b + c son pares, su suma a + 2b + c también lo es. Al quitar 2b, a + c es par','Sí'],['Antisimétrica','(1,3) y (3,1) están, y 1 no es igual a 3','No']]},
fin:['Es una relación de equivalencia. Las clases son [1] = {1, 3} y [2] = {2, 4}: los impares y los pares.','Para demostrar una propiedad hay que razonar con elementos cualesquiera, como en la transitiva. Para negarla basta una pareja concreta, como en la antisimétrica.']},
codigo:[{t:'Comprobador de propiedades',p:['Una relación se guarda como conjunto de tuplas. Antes de ejecutar, decide qué propiedades tiene cada ejemplo.'],
src:String.raw`def propiedades(A, R):
    p = []
    if all((a, a) in R for a in A):
        p.append("reflexiva")
    if all((b, a) in R for (a, b) in R):
        p.append("simétrica")
    if all(a == b or (b, a) not in R for (a, b) in R):
        p.append("antisimétrica")
    if all((a, d) in R for (a, b) in R for (c, d) in R if b == c):
        p.append("transitiva")
    return p

def relacion(A, condicion):
    return {(a, b) for a in A for b in A if condicion(a, b)}

A = [1, 2, 3, 4, 5, 6]
ejemplos = {
    "a divide a b": lambda a, b: b % a == 0,
    "mismo resto entre 3": lambda a, b: a % 3 == b % 3,
    "a menor que b": lambda a, b: a < b,
    "distan como mucho 1": lambda a, b: abs(a - b) <= 1,
}
for nombre, cond in ejemplos.items():
    R = relacion(A, cond)
    print(f"{nombre:<20} {len(R):>2} parejas: {', '.join(propiedades(A, R))}")

clases = {}
for a in A:
    clases.setdefault(a % 3, []).append(a)
print("clases según el resto:", clases)`,
observa:['«Distar como mucho 1» es reflexiva y simétrica, pero no transitiva: 1 está cerca de 2 y 2 de 3, y 1 no está cerca de 3. Por eso «parecerse mucho» no sirve para formar grupos sin más.']}],
ejercicios:[
{p:'¿Cuántas parejas tiene la relación «a divide a b» en {1, 2, 3, 4, 6}?',r:12,u:'parejas',pista:'Cuenta, para cada a, cuántos múltiplos suyos hay, incluido él.',sol:'1 divide a los 5, 2 a tres (2, 4, 6), 3 a dos (3, 6), 4 a uno y 6 a uno. 5 + 3 + 2 + 1 + 1 = 12.',py:'A=[1,2,3,4,6]\nprint(sum(b%a==0 for a in A for b in A))'},
{p:'Los números del 1 al 20 se agrupan según el resto de dividir entre 6. ¿Cuántos elementos tiene la clase del 2?',r:4,u:'elementos',pista:'Son los que dan resto 2.',sol:'2, 8, 14 y 20. Cuatro.',py:'print(sum(n%6==2 for n in range(1,21)))'},
{p:'R = {(1,2), (2,3), (3,4)}. ¿Cuántas parejas tiene su cierre transitivo?',r:6,u:'parejas',pista:'Añade las que se alcanzan con dos y con tres pasos.',sol:'Las 3 originales, (1,3) y (2,4) con dos pasos, y (1,4) con tres. Total: 6.',py:'print(sum(a<b for a in range(1,5) for b in range(1,5)))'}],
reto:{t:'Cierre transitivo',p:['Escribe `cierre(R)`. Recibe un conjunto de parejas y devuelve el menor conjunto transitivo que lo contiene. No modifiques el original.'],
plantilla:String.raw`def cierre(R):
    C = set(R)
    # Añade (a, d) cuando haya (a, b) y (b, d), hasta que nada cambie
    return C`,
solucion:String.raw`def cierre(R):
    C = set(R)
    while True:
        nuevas = {(a, d) for (a, b) in C for (c, d) in C if b == c}
        if nuevas <= C:
            return C
        C = C | nuevas`,
casos:[['cierre({(1, 2), (2, 3), (3, 4)})','{(1, 2), (2, 3), (3, 4), (1, 3), (2, 4), (1, 4)}'],['cierre(set())','set()'],['cierre({(1, 2), (2, 1)})','{(1, 2), (2, 1), (1, 1), (2, 2)}'],['cierre({(1, 2), (3, 4)})','{(1, 2), (3, 4)}'],['cierre({("a", "a")})','{("a", "a")}']],
comentario:'Termina siempre, porque solo hay un número finito de parejas posibles y cada vuelta añade alguna. En el tercer caso, un ciclo obliga a que cada elemento quede relacionado consigo mismo.'},
practica:['Una tabla de una base de datos relacional es una relación en este sentido: un conjunto de tuplas. De ahí viene el nombre, y no de que las tablas estén relacionadas entre sí.','Al eliminar duplicados defines una equivalencia: ¿dos clientes son el mismo si coincide el correo, o también el teléfono? Si la regla no es transitiva, A se junta con B y B con C, y tendrás que decidir qué hacer con A y C.','Las funciones de comparación para ordenar deben ser un orden coherente. Si dices que A va antes que B, B antes que C y C antes que A, el resultado depende del algoritmo y puede ser distinto cada vez.'],
errores:[
['Creer que toda relación simétrica y transitiva es reflexiva','La relación vacía en un conjunto no vacío es simétrica y transitiva, y no es reflexiva. La reflexiva exige que estén todas las parejas (a, a).'],
['Tomar antisimétrica como lo contrario de simétrica','La igualdad cumple las dos. «Seguir a» puede no cumplir ninguna.'],
['Comprobar la transitividad con un ejemplo','Tienes que revisar todas las cadenas a R b, b R c, incluidas aquellas en las que a y c coinciden.'],
['Suponer que en un orden todo se compara','En un orden parcial hay elementos incomparables. No significa que sean iguales.']],
test:[
['¿Qué propiedad falla en «a es más alto que b»?',['La transitiva','La reflexiva','Ninguna'],1,'Nadie es más alto que sí mismo. La transitiva sí se cumple.'],
['¿Cuál es una relación de equivalencia entre personas?',['Tener el mismo grupo sanguíneo','Vivir a menos de 10 km una de otra','Ser amigo de la otra persona'],0,'Es reflexiva, simétrica y transitiva. Las otras dos fallan en la transitividad.'],
['Las clases de equivalencia de un conjunto…',['Pueden compartir algún elemento entre ellas','Cubren todos los elementos y no se solapan','Tienen siempre el mismo tamaño'],1,'Cada elemento está en su clase y solo en una. Los tamaños pueden variar.'],
['En el orden «divide a», ¿cómo son 6 y 10?',['6 va antes que 10','Son iguales','No son comparables'],2,'Ni 6 divide a 10 ni 10 divide a 6.'],
['R contiene (1, 2) y (2, 1), pero no (1, 1). ¿Qué propiedad falla seguro?',['La transitiva','La simétrica','La antisimétrica y nada más'],0,'Con (1, 2) y (2, 1), la transitividad obliga a incluir (1, 1). La simetría sí se cumple.']],
fuentes:[['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/'],['Wikipedia · Relación de equivalencia','https://es.wikipedia.org/wiki/Relaci%C3%B3n_de_equivalencia'],['Levin · Discrete Mathematics: An Open Introduction (inglés, libro abierto)','https://discrete.openmathbooks.org/']]
})

ampliar('03.05',{
minutos:65,
clave:'Probar muchos casos da confianza y demostrar da certeza. La inducción permite cubrir infinitos casos con dos pasos: comprobar el primero y ver que cada uno arrastra al siguiente, como fichas de dominó.',
objetivos:['Elegir entre demostración directa, por contrarrecíproca, por contradicción o por inducción.','Escribir una inducción completa con base, hipótesis y paso.','Encontrar el fallo en una demostración falsa.','Relacionar la inducción con la recursión y con los bucles.'],
requiere:['03.02'],
abre:['03.07','09.08','12.05'],
desarrollo:[
{t:'Por qué no bastan los ejemplos',p:[
'La fórmula n^{2} + n + 41 da un número primo para n = 0, 1, 2 y así hasta 39. Cuarenta aciertos seguidos. En n = 40 sale 1.681 = 41 · 41. Quien se hubiera fiado de los ejemplos se habría equivocado.',
'Una **demostración** es una cadena de pasos en la que cada uno se deduce de los anteriores, de definiciones o de resultados ya demostrados. Si los pasos son correctos, no queda ningún caso por revisar.',
'Para refutar, en cambio, basta un contraejemplo. Por eso conviene probar casos pequeños antes de ponerse a demostrar.']},
{t:'Tres estrategias directas',p:[
'**Directa**: se parte de la hipótesis y se llega a la conclusión. Para probar que la suma de dos pares es par, escribe a = 2k y b = 2m. Entonces a + b = 2(k + m), que es par.',
'**Contrarrecíproca**: en lugar de «si p, entonces q» se demuestra «si no q, entonces no p». «Si n^{2} es par, n es par» es incómodo de atacar de frente. Al revés sale solo: si n es impar, n = 2k + 1 y n^{2} = 2(2k^{2} + 2k) + 1, que es impar.',
'**Contradicción**: se supone que la afirmación es falsa y se llega a un imposible. Si hubiera un entero mayor que todos, al sumarle 1 saldría otro mayor. Luego no lo hay.']},
{t:'Inducción: el dominó',p:[
'Quieres demostrar algo para todos los naturales. No puedes comprobarlos uno a uno, pero sí asegurar dos cosas:',
{pasos:[['Caso base','La afirmación se cumple para el primer valor, por ejemplo n = 1. Cae la primera ficha.'],['Paso inductivo','Si se cumple para un n cualquiera, también se cumple para n + 1. Cada ficha tira la siguiente.']]},
'Con las dos, caen todas. En el paso inductivo **supones** que se cumple para n. Eso es la **hipótesis de inducción**. No es hacer trampas: no estás suponiendo lo que quieres demostrar, sino comprobando que el eslabón de n a n + 1 aguanta.']},
{t:'Inducción fuerte',p:[
'A veces el caso n + 1 no depende del inmediato anterior, sino de otro más pequeño. En la **inducción fuerte** se supone que se cumplen todos los casos hasta n.',
'Ejemplo: todo entero mayor que 1 es primo o producto de primos. Si n + 1 es primo, ya está. Si no, es a · b con los dos menores, y ambos cumplen la afirmación por hipótesis. Saber solo lo que pasa con n no habría servido de nada.']},
{t:'Lo mismo con otro nombre: recursión y bucles',p:[
'Una función recursiva tiene un caso base y una llamada con un problema menor. Demostrar que es correcta es hacer inducción: el caso base está bien y, si las llamadas menores dan el resultado correcto, la combinación también.',
'Con un bucle se demuestra un **invariante**, como en [[01.09]]. Es cierto antes de empezar, que es la base, y cada vuelta lo conserva, que es el paso.',
{nota:'La inducción demuestra una fórmula que ya tienes. No te dice cómo encontrarla. Para eso están los casos pequeños, los dibujos y las recurrencias de [[03.07]].'}]}
],
formal:[
{n:'Principio de inducción',f:'P(1) ∧ ∀n ≥ 1 (P(n) → P(n + 1)) ⇒ ∀n ≥ 1, P(n)',d:'La base puede ser otro entero. Entonces la conclusión vale a partir de él.'},
{n:'Inducción fuerte',f:'P(1) ∧ ∀n ≥ 1 ((P(1) ∧ … ∧ P(n)) → P(n + 1)) ⇒ ∀n ≥ 1, P(n)',d:'Permite usar cualquier caso anterior. Es equivalente a la normal.'},
{n:'Contradicción',f:'si ¬p lleva a un imposible, entonces p',d:'El imposible suele tener la forma r ∧ ¬r.'},
{n:'Suma de los primeros n',f:'1 + 2 + … + n = n(n + 1)/2',d:'El ejemplo clásico de inducción. Aparece al contar parejas y vueltas de bucles.'},
{n:'Suma de potencias de 2',f:'1 + 2 + 4 + … + 2^{n} = 2^{n+1} − 1',d:'Explica por qué el máximo con n + 1 bits es 2^{n+1} − 1.'}],
ejemplo:{t:'Una inducción escrita entera',p:[
'Demuestra que la suma de los n primeros impares es n^{2}: 1 + 3 + 5 + … + (2n − 1) = n^{2}.',
'Antes, los casos pequeños: 1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9. Parece cierto.',
{figura:`<svg viewBox="0 0 560 190" role="img" aria-label="Cuadrado de cuatro por cuatro dividido en capas de uno, tres, cinco y siete celdas">${Array.from({length:16},(_,k)=>{const i=k%4,j=k>>2,c=Math.max(i,j);return `<rect x="${200+i*40}" y="${135-j*40}" width="38" height="38" rx="4" fill="${['#103b34','#0e6e62','#7ccfa8','#d7f3e4'][c]}"/>`}).join('')}</svg>`,pie:'Cada capa nueva en forma de L añade el siguiente impar: 1, 3, 5 y 7 completan un cuadrado de 4 × 4.'}],
traza:{cab:['Parte','Qué se escribe'],filas:[['Afirmación P(n)','1 + 3 + … + (2n − 1) = n^{2}'],['Caso base','Para n = 1, la suma es 1 y 1^{2} = 1. Se cumple.'],['Hipótesis','Supongamos P(n) para un n ≥ 1 cualquiera.'],['Paso','La suma hasta n + 1 añade el término 2(n + 1) − 1 = 2n + 1. Por la hipótesis, queda n^{2} + 2n + 1.'],['Cierre','n^{2} + 2n + 1 = (n + 1)^{2}, que es P(n + 1).']]},
fin:['Por inducción, la igualdad vale para todo n ≥ 1.','Localiza siempre el momento en que usas la hipótesis. Si no aparece en ninguna parte, o la afirmación era más sencilla de lo que parecía o hay un error.']},
codigo:[{t:'Probar casos antes de demostrar',p:['El programa busca el primer fallo de varias afirmaciones. Sirve para descartar las falsas. Las que sobreviven siguen necesitando una demostración.'],
src:String.raw`def primo(n):
    return n > 1 and all(n % d != 0 for d in range(2, int(n ** 0.5) + 1))

def primer_fallo(P, desde, hasta):
    for n in range(desde, hasta + 1):
        if not P(n):
            return n
    return None

afirmaciones = [
    ("impares suman n^2", lambda n: sum(range(1, 2 * n, 2)) == n * n, 1),
    ("1+2+..+n = n(n+1)/2", lambda n: sum(range(n + 1)) == n * (n + 1) // 2, 1),
    ("n^2+n+41 es primo", lambda n: primo(n * n + n + 41), 0),
    ("2^n > n^2", lambda n: 2 ** n > n * n, 1),
    ("2^n > n^2 desde 5", lambda n: 2 ** n > n * n, 5),
    ("3 divide a n^3 - n", lambda n: (n ** 3 - n) % 3 == 0, 1),
]
for texto, P, desde in afirmaciones:
    f = primer_fallo(P, desde, 60)
    print(f"{texto:<22}", "sin fallos hasta 60" if f is None else f"falla en n = {f}")`,
observa:['2^{n} > n^{2} se cumple para n = 1, falla en 2, 3 y 4, y se cumple desde 5. La inducción puede empezar en 5, y hay que decirlo.']}],
ejercicios:[
{p:'¿Cuánto vale 1 + 3 + 5 + … + 99?',r:2500,u:'',pista:'¿Cuántos impares hay hasta 99?',sol:'99 = 2 · 50 − 1, así que son los 50 primeros impares, y suman 50^{2} = 2.500.',py:'print(sum(range(1,100,2)))'},
{p:'¿Cuál es el menor n ≥ 1 para el que falla «n^{2} − n + 11 es primo»?',r:11,u:'',pista:'Piensa en un valor de n que haga que todos los términos tengan un factor común.',sol:'Con n = 11 sale 121 − 11 + 11 = 121 = 11 · 11. Para los diez anteriores salen primos: 11, 13, 17, 23, 31, 41, 53, 67, 83 y 101.',py:'p=lambda m:all(m%d for d in range(2,m))\nn=1\nwhile p(n*n-n+11):n+=1\nprint(n)'},
{p:'En una inducción sobre la suma 1 + 2 + … + n, la hipótesis da n(n + 1)/2. ¿Qué número sumas a la hipótesis para pasar de n = 20 a n = 21?',r:21,u:'',pista:'¿Qué término nuevo aparece?',sol:'Se añade n + 1 = 21. 210 + 21 = 231 = 21 · 22/2.',py:'print(21*22//2-20*21//2)'}],
reto:{t:'Sellos de 3 y de 5',p:['Con sellos de 3 y de 5 céntimos se puede formar cualquier importe a partir de 8. La demostración por inducción fuerte dice cómo: 8 = 3 + 5, 9 = 3 + 3 + 3, 10 = 5 + 5 y, para n ≥ 11, se forma n − 3 y se añade un sello de 3.','Escribe `sellos(n)` siguiendo ese razonamiento. Devuelve la pareja `(treses, cincos)`. Si n es menor que 8, devuelve `None`.'],
plantilla:String.raw`def sellos(n):
    # Casos base: 8, 9 y 10. Paso: a partir de n - 3
    pass`,
solucion:String.raw`def sellos(n):
    if n < 8:
        return None
    base = {8: (1, 1), 9: (3, 0), 10: (0, 2)}
    if n in base:
        return base[n]
    treses, cincos = sellos(n - 3)
    return treses + 1, cincos`,
casos:[['sellos(8)','(1, 1)'],['sellos(10)','(0, 2)'],['sellos(11)','(2, 1)'],['sellos(7)','None'],['sellos(100)','(30, 2)'],['all(3 * sellos(n)[0] + 5 * sellos(n)[1] == n for n in range(8, 120))','True']],
comentario:'Hacen falta tres casos base porque el paso retrocede 3. Con solo el 8, la llamada de 9 bajaría a 6, que no tiene solución. La estructura de la demostración y la del programa son la misma.'},
practica:['En el trabajo diario casi nunca escribirás una demostración formal, pero usarás su estructura. Al revisar una función recursiva, pregunta: ¿el caso base es correcto?, ¿la llamada se acerca siempre a él?, ¿la combinación es correcta si las llamadas lo son?','Las pruebas de un programa son ejemplos. Encuentran errores y no garantizan que no queden. Para software crítico, como el de un tren o un procesador, se usan herramientas que comprueban demostraciones paso a paso.','Un buen argumento corto en un comentario ayuda a quien mantiene el código: «en cada vuelta, todo lo que hay a la izquierda de i está ordenado». Es un invariante y ocupa una línea.'],
errores:[
['Olvidar el caso base','«n = n + 1» supera el paso inductivo: si n = n + 1, sumando 1 sale n + 1 = n + 2. Como no hay base, no demuestra nada.'],
['Suponer lo que hay que demostrar','La hipótesis es P(n) para un n fijo. Escribir P(n + 1) y operar hasta llegar a 1 = 1 no prueba nada si los pasos no se pueden recorrer al revés.'],
['Un paso que no vale para todos los n','La falsa demostración de que todos los caballos son del mismo color usa que dos grupos de n caballos comparten alguno. Con n = 1 no comparten ninguno y la cadena se rompe en el primer eslabón.'],
['Usar pocos casos base','Si el paso retrocede dos posiciones, hacen falta dos bases. Es el mismo fallo que una recursión que se salta su final.']],
test:[
['¿Qué demuestran mil ejemplos favorables?',['Que la afirmación es cierta','Que no ha fallado en esos mil','Que es cierta con probabilidad alta en todos los casos'],1,'Los casos no revisados pueden fallar, y a menudo lo hacen lejos.'],
['¿Qué se supone en el paso inductivo?',['Que se cumple para un n cualquiera','Que se cumple para todos los n','Que se cumple para n + 1'],0,'A partir de ahí hay que deducir que se cumple para n + 1.'],
['¿Cuál es la contrarrecíproca de «si n^{2} es par, n es par»?',['Si n es par, n^{2} es par','Si n es impar, n^{2} es impar','Si n^{2} es impar, n es impar'],1,'Se niegan las dos partes y se cambia el orden.'],
['¿Cuándo conviene la inducción fuerte?',['Cuando el caso n + 1 depende de casos anteriores que no son n','Cuando el caso base no se puede comprobar y se supone','Cuando n es demasiado grande para ir paso a paso'],0,'Un ejemplo es la factorización en primos.'],
['¿Con qué se corresponde el caso base en una función recursiva?',['Con la llamada a sí misma con un dato menor','Con la condición que devuelve sin volver a llamar','Con el número de parámetros que recibe'],1,'Es el punto en el que la cadena se detiene.']],
fuentes:[['Levin · Discrete Mathematics: An Open Introduction (inglés, libro abierto)','https://discrete.openmathbooks.org/'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/'],['Wikipedia · Inducción matemática','https://es.wikipedia.org/wiki/Inducci%C3%B3n_matem%C3%A1tica']]
})

ampliar('03.06',{
minutos:60,
clave:'Contar bien es responder a dos preguntas antes de calcular: si importa el orden y si se puede repetir. Casi todos los errores de combinatoria son contar algo dos veces o dejarlo fuera.',
objetivos:['Aplicar las reglas de la suma y del producto.','Elegir entre permutaciones, variaciones y combinaciones.','Contar por el complementario cuando sale más corto.','Estimar si un programa puede probar todas las posibilidades.'],
requiere:['03.03'],
abre:['03.10','04.02','12.10'],
desarrollo:[
{t:'Dos reglas para empezar',p:[
'Un menú tiene 3 primeros, 4 segundos y 2 postres. ¿Cuántas comidas distintas hay? Por cada primero puedes elegir 4 segundos, y por cada pareja, 2 postres: 3 · 4 · 2 = 24. Es la **regla del producto**: decisiones seguidas se multiplican.',
'Si solo vas a tomar un plato, puedes elegir entre 3 primeros o 4 segundos: 3 + 4 = 7. Es la **regla de la suma**: alternativas que se excluyen se suman.',
'Una pista útil: cuando la descripción lleva «y después», multiplica. Cuando lleva «o bien», suma.']},
{t:'Ordenar: permutaciones y variaciones',p:[
'¿De cuántas formas pueden llegar 5 corredores a la meta, sin empates? Para el primer puesto hay 5 opciones, para el segundo 4, y así: 5 · 4 · 3 · 2 · 1 = 120. Se escribe 5! y se lee **factorial** de 5.',
'Si solo interesa el podio de una carrera con 8 corredores, se para en el tercero: 8 · 7 · 6 = 336. Son **variaciones** sin repetición.',
'Si se puede repetir, cada posición tiene todas las opciones. Un PIN de 4 cifras son 10 · 10 · 10 · 10 = 10.000.']},
{t:'Elegir sin orden: combinaciones',p:[
'De 8 personas salen 3 para un equipo, sin cargos. Si cuentas 8 · 7 · 6 = 336, el grupo Ana, Leo, Eva aparece 6 veces, una por cada orden posible. Como cada grupo se ha contado 3! = 6 veces, hay 336/6 = 56.',
'Es el **número combinatorio** C(8, 3). La idea vale siempre: cuenta con orden y divide entre las veces que has repetido cada cosa.',
'Elegir 3 para que vayan es lo mismo que elegir 5 para que se queden, así que C(8, 3) = C(8, 5).',
{tabla:{cab:['','Sin repetir','Con repetición'],filas:[['Importa el orden','n!/(n − k)!','n^{k}'],['No importa el orden','C(n, k)','C(n + k − 1, k)']],pie:'Elegir k elementos entre n. La última celda cuenta, por ejemplo, cuántos helados de k bolas se pueden hacer con n sabores.'}}]},
{t:'Contar lo contrario',p:[
'¿Cuántas contraseñas de 4 letras minúsculas (26 posibles) tienen alguna repetida? Contarlas directamente obliga a distinguir una pareja, dos parejas, tres iguales… Al revés es rápido: todas menos las que no repiten. 26^{4} − 26 · 25 · 24 · 23 = 456.976 − 358.800 = 98.176.',
'Busca el complementario cuando la pregunta diga «al menos uno» o «alguno».']},
{t:'El principio del palomar',p:[
'Si metes 13 calcetines en 12 cajones, algún cajón tendrá al menos dos. Parece una obviedad y demuestra cosas interesantes: entre 367 personas hay dos que cumplen años el mismo día. Una función que resume cualquier archivo en 256 bits tiene por fuerza archivos distintos con el mismo resumen.',
'Dice que existe la coincidencia. No dice cuál es ni cómo encontrarla.']},
{t:'Cuando probar todo no es posible',p:[
'Los factoriales crecen a una velocidad enorme. 10! son 3,6 millones y se recorren en segundos. 20! son 2,4 · 10^{18}: a mil millones por segundo, 77 años. Antes de escribir un programa que pruebe todas las ordenaciones, calcula cuántas hay.']}
],
formal:[
{n:'Permutaciones',f:'P(n) = n! = n · (n − 1) · … · 2 · 1, con 0! = 1',d:'Ordenaciones de n elementos distintos. Hay una única forma de ordenar cero cosas.'},
{n:'Variaciones',f:'V(n, k) = n! / (n − k)!',d:'Listas ordenadas de k elementos distintos elegidos entre n.'},
{n:'Combinaciones',f:'C(n, k) = n! / (k! · (n − k)!)',d:'Subconjuntos de k elementos. Vale 0 si k > n.'},
{n:'Regla de Pascal',f:'C(n, k) = C(n − 1, k − 1) + C(n − 1, k)',d:'Fíjate en un elemento concreto: o está en el grupo o no está.'},
{n:'Palomar',f:'con n objetos en m cajas, alguna tiene al menos ⌈n/m⌉',d:'Los símbolos ⌈ ⌉ indican redondear hacia arriba.'}],
ejemplo:{t:'Un comité con condiciones',p:[
'De 6 programadores y 4 diseñadoras se forma un comité de 4 personas. ¿Cuántos hay con al menos una diseñadora?',
{pasos:[['Total','C(10, 4) = (10 · 9 · 8 · 7)/(4 · 3 · 2 · 1) = 210.'],['Lo contrario','Sin ninguna diseñadora: C(6, 4) = 15.'],['Resta','210 − 15 = 195.']]},
'Se comprueba contando por casos según cuántas diseñadoras haya.'],
traza:{cab:['Diseñadoras','Cuenta','Comités'],filas:[['1','C(4, 1) · C(6, 3) = 4 · 20','80'],['2','C(4, 2) · C(6, 2) = 6 · 15','90'],['3','C(4, 3) · C(6, 1) = 4 · 6','24'],['4','C(4, 4) · C(6, 0) = 1 · 1','1'],['Total','','195']]},
fin:['Coinciden. El error clásico es elegir primero una diseñadora y luego a 3 personas cualesquiera entre las 9 que quedan: 4 · C(9, 3) = 336. Sale más que el total de comités posibles, 210, y eso delata que algo se ha contado varias veces.','Un comité con Eva y Nora se ha contado dos veces: una con Eva como «la elegida primero» y otra con Nora.']},
codigo:[{t:'Fórmula contra enumeración',p:['Con números pequeños, un programa puede escribir todos los casos y contarlos. Es la mejor manera de comprobar un razonamiento.'],
src:String.raw`from itertools import permutations, combinations, product

def fact(n):
    r = 1
    for i in range(2, n + 1):
        r *= i
    return r

def C(n, k):
    return 0 if k > n else fact(n) // (fact(k) * fact(n - k))

print("podios de 8:   ", fact(8) // fact(5), len(list(permutations(range(8), 3))))
print("equipos de 3:  ", C(8, 3), len(list(combinations(range(8), 3))))
print("PIN de 3 cifras:", 10 ** 3, len(list(product(range(10), repeat=3))))

gente = ["P"] * 6 + ["D"] * 4
comites = [c for c in combinations(range(10), 4) if any(gente[i] == "D" for i in c)]
print("comités:       ", C(10, 4) - C(6, 4), len(comites))

print("Triángulo de Pascal")
for n in range(6):
    print("  " + " ".join(str(C(n, k)) for k in range(n + 1)))

for n in [10, 15, 20]:
    print(f"{n}! = {fact(n):,} -> {fact(n) / 1e9 / 86400:.1f} días a mil millones por segundo".replace(",", " "))`,
observa:['La enumeración y la fórmula deben dar lo mismo. Si no coinciden, desconfía primero del razonamiento sobre el orden y las repeticiones.','Cada número del triángulo es la suma de los dos que tiene encima.']}],
ejercicios:[
{p:'Una matrícula tiene 4 cifras y después 3 letras elegidas entre 20 permitidas. Se puede repetir. ¿Cuántas hay?',r:80000000,u:'matrículas',pista:'Siete decisiones seguidas.',sol:'10^{4} · 20^{3} = 10.000 · 8.000 = 80.000.000.',py:'print(10**4*20**3)'},
{p:'En una liga de 12 equipos, cada pareja juega un partido. ¿Cuántos partidos hay?',r:66,u:'partidos',pista:'Un partido es una pareja sin orden.',sol:'C(12, 2) = 12 · 11/2 = 66. Con ida y vuelta importaría quién juega en casa y serían 132.',py:'from math import comb\nprint(comb(12,2))'},
{p:'¿Cuántas ordenaciones distintas tienen las letras de CASA?',r:12,u:'ordenaciones',pista:'Las dos A son iguales. ¿Cuántas veces cuentas cada palabra si las tratas como distintas?',sol:'4! = 24 y cada palabra sale 2! = 2 veces al intercambiar las A. 24/2 = 12.',py:'from itertools import permutations\nprint(len(set(permutations("CASA"))))'},
{p:'¿Cuántas cadenas de 8 bits tienen al menos un 1?',r:255,u:'cadenas',pista:'Cuenta lo contrario.',sol:'Hay 2^{8} = 256 cadenas y solo una no tiene ningún 1. Quedan 255.',py:'print(sum(bin(n).count("1")>=1 for n in range(256)))'}],
reto:{t:'Combinaciones sin factoriales',p:['Escribe `combinaciones(n, k)` usando solo la regla de Pascal, es decir, sumas. Construye las filas del triángulo una a una. Devuelve 0 si k es negativo o mayor que n. No uses `math` ni factoriales.'],
plantilla:String.raw`def combinaciones(n, k):
    fila = [1]
    # Cada fila nueva se obtiene sumando vecinos de la anterior
    return None`,
solucion:String.raw`def combinaciones(n, k):
    if k < 0 or k > n:
        return 0
    fila = [1]
    for _ in range(n):
        medio = [fila[i] + fila[i + 1] for i in range(len(fila) - 1)]
        fila = [1] + medio + [1]
    return fila[k]`,
casos:[['combinaciones(5, 2)','10'],['combinaciones(8, 3)','56'],['combinaciones(0, 0)','1'],['combinaciones(4, 7)','0'],['combinaciones(10, 10)','1'],['combinaciones(40, 20)','137846528820']],
comentario:'Una versión recursiva directa repetiría los mismos cálculos millones de veces con (40, 20). Guardar la fila anterior los hace una sola vez. Es programación dinámica, que verás en [[12.09]].'},
practica:['Calcula el tamaño antes de programar una búsqueda exhaustiva. Elegir los mejores 5 parámetros entre 10 valores cada uno son 100.000 pruebas. Si cada una tarda un minuto, son 69 días.','En pruebas de software, 10 opciones de sí o no dan 1.024 configuraciones. En lugar de probarlas todas, se eligen unas pocas que cubran todas las parejas de valores, y así se detectan muchos de los fallos.','La seguridad de una contraseña empieza por contar. Cada carácter añadido multiplica por el tamaño del alfabeto, así que alargar suele ayudar más que añadir símbolos. Eso solo vale si se elige al azar: «Madrid2024» tiene muchos caracteres y se adivina pronto.'],
errores:[
['No decidir si importa el orden','Pregúntate si intercambiar dos elementos da un resultado distinto. En un podio sí. En un equipo sin cargos, no.'],
['Contar «al menos uno» fijando uno','Reservar un elemento y completar con cualquiera cuenta varias veces los casos con más de uno. Usa el complementario.'],
['Olvidar los elementos iguales','Las ordenaciones de una palabra con letras repetidas se dividen entre las de cada letra repetida.'],
['Sumar donde había que multiplicar','Tres camisas y dos pantalones son 6 conjuntos. Serían 5 si solo te pusieras una prenda.']],
test:[
['Eliges presidenta y secretaria entre 10 personas. ¿Cuántas formas hay?',['45','90','100'],1,'Los cargos son distintos, así que importa el orden: 10 · 9.'],
['¿Cuánto vale C(20, 18)?',['190','380','18'],0,'Es igual que C(20, 2) = 20 · 19/2.'],
['¿Cuántos códigos de 3 letras hay con 26 letras si no se pueden repetir?',['26^{3}','26 · 25 · 24','C(26, 3)'],1,'Importa el orden y cada letra usada deja de estar disponible.'],
['En un grupo de 25 personas, ¿qué es seguro según el palomar?',['Que al menos 3 nacieron en el mismo mes','Que al menos 2 cumplen años el mismo día','Que en cada mes nació alguien'],0,'25/12 redondeado hacia arriba es 3. Para la coincidencia de día harían falta 367 personas.'],
['¿Cuántos subconjuntos tiene un conjunto de 5 elementos sumando los de todos los tamaños?',['25','120','32'],2,'C(5,0) + C(5,1) + … + C(5,5) = 2^{5}.']],
fuentes:[['Levin · Discrete Mathematics: An Open Introduction (inglés, libro abierto)','https://discrete.openmathbooks.org/'],['Wikipedia · Combinatoria','https://es.wikipedia.org/wiki/Combinatoria'],['Python · Módulo itertools (inglés)','https://docs.python.org/3/library/itertools.html']]
})

ampliar('03.07',{
minutos:65,
clave:'Una recurrencia define cada valor a partir de los anteriores. Es la forma natural de describir procesos que se repiten y algoritmos que se llaman a sí mismos. Resolverla es encontrar una fórmula directa.',
objetivos:['Traducir un proceso repetitivo a una recurrencia con sus casos base.','Resolver recurrencias sencillas desplegándolas.','Leer el coste de un algoritmo recursivo como una recurrencia.','Aplicar el teorema maestro en sus tres casos.'],
requiere:['03.05','02.01'],
abre:['12.02','12.05','12.09'],
desarrollo:[
{t:'Definir por el paso anterior',p:[
'Metes 1.000 euros en una cuenta. Cada año el banco añade un 5 % y tú ingresas otros 100. ¿Cuánto hay dentro de 20 años? Escribir la cantidad final no es inmediato. Describir un año, sí: lo de este año es 1,05 veces lo del anterior más 100.',
'Eso es una **recurrencia**: a_{n} = 1,05 · a_{n−1} + 100. Le falta un punto de partida, a_{0} = 1.000. Sin **caso base** no determina nada, porque muchas sucesiones distintas cumplen la misma regla.',
'Si la regla usa los dos valores anteriores, hacen falta dos bases. Fibonacci, F_{n} = F_{n−1} + F_{n−2}, empieza con F_{0} = 0 y F_{1} = 1.']},
{t:'Construir recurrencias para contar',p:[
'¿De cuántas formas puedes subir una escalera de n peldaños si en cada paso subes 1 o 2? Piensa en el **último** paso. Si fue de 1, antes estabas en n − 1. Si fue de 2, en n − 2. Las dos opciones se excluyen, así que E(n) = E(n − 1) + E(n − 2).',
'Con E(1) = 1 y E(2) = 2 salen 1, 2, 3, 5, 8, 13. Es Fibonacci desplazada. No hizo falta enumerar nada.',
'El truco se repite en muchos problemas: fijarse en la última decisión y expresar el resto como un caso menor del mismo problema.']},
{t:'Desplegar hasta ver el patrón',p:[
'Para obtener una fórmula directa, sustituye la recurrencia en sí misma unas cuantas veces. Con T(n) = T(n − 1) + n y T(0) = 0:',
{codigo:`T(n) = T(n − 1) + n
     = T(n − 2) + (n − 1) + n
     = T(n − 3) + (n − 2) + (n − 1) + n
     …
     = 0 + 1 + 2 + … + n = n(n + 1)/2`},
'Lo que se ve al desplegar es una conjetura. Para asegurarla se demuestra por inducción, como en [[03.05]].']},
{t:'El coste de un algoritmo recursivo',p:[
'Un algoritmo que parte los datos por la mitad, resuelve las dos mitades y las combina en tiempo proporcional a n tiene coste T(n) = 2T(n/2) + n.',
'Dibuja las llamadas como un árbol. El primer nivel hace n operaciones. El segundo, dos trozos de n/2, otra vez n. Todos los niveles suman n y hay log_{2} n. Total: n log_{2} n.',
{figura:faNiveles({titulo:'Árbol de llamadas de T(n) igual a dos veces T de n medios más n, con n igual a 16',niveles:[['16'],['8','8'],['4','4','4','4'],['2','2','2','2','2','2','2','2']],notas:['16','8 + 8 = 16','4 · 4 = 16','8 · 2 = 16']}),pie:'Trabajo de combinar en cada nivel cuando n = 16. Son 4 niveles con 16 operaciones cada uno, sin contar los casos base.'},
'Compara con T(n) = T(n/2) + 1, la búsqueda binaria: un solo trozo por nivel y una operación, total log_{2} n.']},
{t:'El teorema maestro',p:[
'Muchas recurrencias tienen la forma T(n) = a · T(n/b) + n^{d}: se hacen a llamadas con datos b veces menores y n^{d} de trabajo propio. El resultado depende de quién gana.',
{tabla:{cab:['Comparación','Quién domina','Coste'],filas:[['a < b^{d}','El trabajo de la raíz','n^{d}'],['a = b^{d}','Todos los niveles por igual','n^{d} log n'],['a > b^{d}','Las hojas del árbol','n^{log_b a}']]}},
'Con a = 2, b = 2 y d = 1, los dos lados valen 2 y el coste es n log n. Con a = 4 y lo demás igual, dominan las hojas: n^{2}. No sirve para recurrencias que restan, como T(n − 1).']}
],
formal:[
{n:'Progresión aritmética',f:'a_{n} = a_{n−1} + d ⇒ a_{n} = a_{0} + n · d',d:'Cada paso suma lo mismo. Crecimiento lineal.'},
{n:'Progresión geométrica',f:'a_{n} = r · a_{n−1} ⇒ a_{n} = a_{0} · r^{n}',d:'Cada paso multiplica por lo mismo. Crecimiento exponencial si r > 1.'},
{n:'Lineal con término constante',f:'a_{n} = r · a_{n−1} + c ⇒ a_{n} = r^{n} · (a_{0} − p) + p, con p = c/(1 − r)',d:'Para r ≠ 1. El número p es el valor que se queda fijo: si empiezas en él, no te mueves.'},
{n:'Fibonacci',f:'F_{n} = F_{n−1} + F_{n−2}, F_{0} = 0, F_{1} = 1',d:'Crece aproximadamente como 1,618^{n}/√5.'},
{n:'Teorema maestro',f:'T(n) = a · T(n/b) + Θ(n^{d}), con a ≥ 1, b > 1 y d ≥ 0',d:'Se compara a con b^{d}. Da el orden de crecimiento, no el número exacto de operaciones.'}],
ejemplo:{t:'Las torres de Hanói',p:[
'Hay que mover n discos de una varilla a otra, de uno en uno, usando una tercera y sin poner nunca uno grande sobre uno pequeño. ¿Cuántos movimientos hacen falta?',
'Para mover el disco mayor, los otros n − 1 tienen que estar en la varilla auxiliar. Se mueven esos, se mueve el grande y se vuelven a mover los n − 1 encima. H(n) = 2 · H(n − 1) + 1, con H(0) = 0.'],
traza:{cab:['n','2 · H(n − 1) + 1','H(n)','2^{n}'],filas:[['0','caso base','0','1'],['1','2 · 0 + 1','1','2'],['2','2 · 1 + 1','3','4'],['3','2 · 3 + 1','7','8'],['4','2 · 7 + 1','15','16'],['5','2 · 15 + 1','31','32']]},
fin:['Siempre falta uno para la potencia de dos: H(n) = 2^{n} − 1. Con la fórmula general, r = 2 y c = 1 dan p = −1, y sale 2^{n} · (0 + 1) − 1. Coincide.','La inducción lo confirma: 2 · (2^{n−1} − 1) + 1 = 2^{n} − 1.','Con 64 discos y un movimiento por segundo se tardarían unos 585.000 millones de años. La recurrencia es de una línea y el crecimiento, exponencial.']},
codigo:[{t:'Comparar la recurrencia con la fórmula',p:['El programa calcula varias recurrencias paso a paso y las compara con su solución directa. Al final cuenta operaciones de dos algoritmos.'],
src:String.raw`def hanoi(n):
    return 0 if n == 0 else 2 * hanoi(n - 1) + 1

def cuenta(n):
    a = 1000.0
    for _ in range(n):
        a = 1.05 * a + 100
    return a

def cuenta_directa(n):
    p = 100 / (1 - 1.05)
    return 1.05 ** n * (1000 - p) + p

print("hanoi:", [hanoi(n) for n in range(8)], all(hanoi(n) == 2 ** n - 1 for n in range(12)))
print(f"cuenta a 20 años: {cuenta(20):.2f} y {cuenta_directa(20):.2f}")

def T(n, a, d):
    # a llamadas con la mitad de datos y n^d de trabajo propio
    return 1 if n <= 1 else a * T(n // 2, a, d) + n ** d

print("     n  T(n/2)+1  2T(n/2)+n  4T(n/2)+n")
for n in [16, 64, 256]:
    print(f"{n:>6} {T(n, 1, 0):>9} {T(n, 2, 1):>10} {T(n, 4, 1):>10}")`,
observa:['Al multiplicar n por 4, la primera columna suma 2, la segunda se multiplica por entre 5 y 6 y la tercera por unas 16. Son los tres casos del teorema maestro.']}],
ejercicios:[
{p:'a_{0} = 5 y a_{n} = 3 · a_{n−1} − 4. ¿Cuánto vale a_{3}?',r:83,u:'',pista:'Aplica la regla tres veces.',sol:'a_{1} = 11, a_{2} = 29 y a_{3} = 83. Con la fórmula: p = −4/(1 − 3) = 2 y 27 · 3 + 2 = 83.',py:'a=5\nfor _ in range(3):a=3*a-4\nprint(a)'},
{p:'¿De cuántas formas puedes subir 8 peldaños con pasos de 1 o 2?',r:34,u:'formas',pista:'Continúa la sucesión 1, 2, 3, 5…',sol:'1, 2, 3, 5, 8, 13, 21, 34.',py:'a,b=1,2\nfor _ in range(6):a,b=b,a+b\nprint(b)'},
{p:'T(n) = 8T(n/2) + n^{2}. El coste es del orden de n^{k}. ¿Cuánto vale k?',r:3,u:'',pista:'Compara a = 8 con b^{d} = 2^{2}.',sol:'8 > 4, así que dominan las hojas: n^{log_2 8} = n^{3}. Es el coste de multiplicar matrices partiéndolas en cuatro bloques.',py:'import math\nprint(round(math.log2(8)))'}],
reto:{t:'Cadenas sin dos unos seguidos',p:['Escribe `sin_unos(n)`: cuántas cadenas de n bits no tienen dos unos seguidos. Para n = 2 son 3: 00, 01 y 10.','Piensa en cómo acaba la cadena. Si termina en 0, lo anterior puede ser cualquier cadena válida. Si termina en 1, el bit anterior tiene que ser 0. La respuesta debe ser rápida incluso con n = 90. Para n = 0 hay una cadena, la vacía.'],
plantilla:String.raw`def sin_unos(n):
    # Plantea la recurrencia y calcula de abajo arriba
    pass`,
solucion:String.raw`def sin_unos(n):
    a, b = 1, 2      # valores para 0 y 1 bits
    for _ in range(n):
        a, b = b, a + b
    return a`,
casos:[['sin_unos(0)','1'],['sin_unos(1)','2'],['sin_unos(2)','3'],['sin_unos(5)','13'],['sin_unos(10)','144'],['sin_unos(90)','7540113804746346429']],
comentario:'Si acaba en 0, quedan n − 1 bits libres. Si acaba en 01, quedan n − 2. Es la recurrencia de Fibonacci con otras bases. Escribirla con dos llamadas recursivas sería correcto y con n = 90 no terminaría nunca.'},
practica:['Cuando escribas una función recursiva, escribe al lado su recurrencia de coste. Si aparece 2T(n − 1), será exponencial y conviene guardar resultados o cambiar el enfoque.','Las amortizaciones de un préstamo son una recurrencia lineal: deuda nueva = deuda · (1 + interés) − cuota. El valor fijo p tiene lectura práctica: si la cuota es igual a los intereses, la deuda no baja nunca.','Los generadores de números pseudoaleatorios sencillos también son recurrencias, con un resto al final. Con el mismo valor inicial, la **semilla**, producen siempre la misma secuencia. Eso permite repetir un experimento.'],
errores:[
['Olvidar un caso base','Con dos términos anteriores hacen falta dos valores iniciales. Con uno solo, la función acaba pidiendo índices negativos.'],
['Aplicar el teorema maestro a T(n − 1)','El teorema pide que los datos se dividan. Si se restan, despliega.'],
['Dar por buena la conjetura','Tres valores que encajan pueden encajar con muchas fórmulas. Demuéstrala por inducción o al menos pruébala con valores más grandes.'],
['Calcular Fibonacci con la definición directa','F(40) hace más de trescientos millones de llamadas, porque repite los mismos subproblemas. Con dos variables bastan 40 sumas.']],
test:[
['a_{n} = a_{n−1} + 7 y a_{0} = 2. ¿Cuánto vale a_{10}?',['72','79','70'],0,'Suma 7 diez veces: 2 + 70.'],
['¿Qué recurrencia describe la búsqueda binaria?',['T(n) = 2T(n/2) + n','T(n) = T(n/2) + 1','T(n) = T(n − 1) + 1'],1,'Hace una comparación y sigue con una sola mitad.'],
['T(n) = T(n − 1) + 1, con T(0) = 0. ¿Qué crecimiento tiene?',['Logarítmico','Lineal','Exponencial'],1,'Se hace una operación por cada unidad: T(n) = n.'],
['En T(n) = 3T(n/2) + n, ¿qué parte domina?',['El trabajo de la raíz','Todos los niveles por igual','Las hojas'],2,'a = 3 es mayor que b^{d} = 2. El coste es n^{log_2 3}, aproximadamente n^{1,585}.'],
['¿Para qué sirve la inducción al resolver una recurrencia?',['Para encontrar la fórmula desplegando los términos','Para confirmar una fórmula ya propuesta','Para elegir los casos base'],1,'La fórmula se intuye desplegando y se demuestra por inducción.']],
fuentes:[['Levin · Discrete Mathematics: sucesiones, definiciones (inglés)','https://discrete.openmathbooks.org/dmoi2/sec_seq_intro.html'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/'],['Wikipedia · Relación de recurrencia','https://es.wikipedia.org/wiki/Relaci%C3%B3n_de_recurrencia']]
})

ampliar('03.08',{
minutos:60,
clave:'Un grafo son puntos y conexiones. Quita todo lo demás y verás que una red de metro, unas amistades y las dependencias de un programa son el mismo tipo de objeto, así que se estudian con las mismas herramientas.',
objetivos:['Modelar una situación con vértices y aristas, dirigidas o no.','Usar grados, caminos, ciclos y componentes conexas.','Decidir si un recorrido puede pasar una vez por cada arista.','Reconocer si un grafo es bipartito coloreándolo.'],
requiere:['03.04'],
abre:['03.09','11.10','12.06'],
desarrollo:[
{t:'Dibujar solo lo que conecta',p:[
'En el siglo XVIII, los habitantes de Königsberg se preguntaban si se podía dar un paseo cruzando una vez cada uno de sus siete puentes. En 1736 Euler se dio cuenta de que el tamaño de las islas y la forma de las calles no importaban. Solo contaba qué zonas unía cada puente.',
'Un **grafo** tiene **vértices** (los puntos) y **aristas** (las conexiones). El dibujo es una ayuda: puedes mover los puntos por el papel y el grafo sigue siendo el mismo.',
'Si la conexión tiene sentido único, como «Ana sigue a Leo», el grafo es **dirigido**. Si cada arista lleva un número, como kilómetros o minutos, es **ponderado**.']},
{t:'El grado de un vértice',p:[
'El **grado** es el número de aristas que tocan un vértice. Al sumar todos los grados, cada arista se cuenta dos veces, una por extremo. Por tanto, la suma es siempre el doble de las aristas.',
'Consecuencia: no puede haber un número impar de vértices con grado impar. En una fiesta de 5 personas es imposible que cada una dé la mano exactamente a 3.',
'En un grafo dirigido se distingue el grado de entrada del de salida.']},
{t:'Caminos, ciclos y piezas sueltas',p:[
'Un **camino** es una secuencia de vértices unidos por aristas. Si vuelve al punto de partida sin repetir aristas ni otros vértices, es un **ciclo**.',
'Un grafo es **conexo** si hay camino entre cualquier par de vértices. Si no, se divide en **componentes conexas**: islas sin comunicación entre ellas.',
{figura:faGrafo({titulo:'Grafo con dos componentes conexas',alto:190,nodos:{A:[60,55],B:[180,40],C:[70,145],D:[200,140],E:[380,50],F:[500,70],G:[430,150]},aristas:[['A','B'],['A','C'],['B','D'],['C','D'],['A','D'],['E','F'],['F','G']]}),pie:'Dos componentes: {A, B, C, D}, que tiene ciclos, y {E, F, G}, que no tiene ninguno. Los grados son 3, 2, 2, 3, 1, 2 y 1: suman 14, el doble de las 7 aristas.'}]},
{t:'La respuesta de Euler',p:[
'Piensa en un vértice por el que pasas durante el paseo. Cada visita usa una arista para entrar y otra para salir, así que las aristas se gastan de dos en dos. Solo el inicio y el final pueden tener grado impar.',
'Por eso, un grafo conexo tiene un recorrido que usa cada arista una vez exactamente cuando tiene 0 o 2 vértices de grado impar. Con 0, se acaba donde se empezó. Con 2, se empieza en uno y se termina en el otro.',
'En Königsberg las cuatro zonas tenían grado impar. El paseo era imposible, y se demostró sin probar ni una ruta.']},
{t:'Grafos con nombre',p:[
{lista:['**Completo**: todos los vértices están unidos entre sí. Con n vértices tiene n(n − 1)/2 aristas.','**Árbol**: conexo y sin ciclos. Es el tema de [[03.09]].','**Bipartito**: los vértices se reparten en dos grupos y las aristas solo van de uno a otro, como personas y tareas.','**Dirigido acíclico**: con flechas y sin forma de volver al punto de partida. Representa dependencias.']},
'Para saber si un grafo es bipartito, colorea un vértice, pinta a sus vecinos del otro color y continúa. Si alguna vez dos vecinos acaban con el mismo color, no lo es. Eso ocurre exactamente cuando hay un ciclo de longitud impar.']}
],
formal:[
{n:'Grafo',f:'G = (V, E), con E ⊆ { {u, v} : u, v ∈ V, u ≠ v }',d:'Versión simple y no dirigida: sin lazos ni aristas repetidas. En uno dirigido, E contiene parejas ordenadas (u, v).'},
{n:'Suma de grados',f:'Σ_{v ∈ V} grado(v) = 2 · |E|',d:'Cada arista aporta 1 a cada uno de sus dos extremos.'},
{n:'Máximo de aristas',f:'|E| ≤ n(n − 1)/2',d:'Para un grafo simple no dirigido con n vértices. Si es dirigido, n(n − 1).'},
{n:'Recorrido euleriano',f:'existe ⇔ el grafo es conexo y tiene 0 o 2 vértices de grado impar',d:'Se pueden ignorar los vértices sin aristas.'},
{n:'Bipartito',f:'no hay ciclos de longitud impar',d:'Es una condición necesaria y suficiente.'}],
ejemplo:{t:'¿Se puede dibujar sin levantar el lápiz?',p:[
'El dibujo de la casita es un cuadrado A, B, C, D con sus dos diagonales y un tejado con la punta en E. ¿Se puede trazar pasando una vez por cada línea?',
{figura:faGrafo({titulo:'Casita: cuadrado con diagonales y tejado',alto:270,nodos:{A:[190,235],B:[370,235],C:[370,110],D:[190,110],E:[280,30]},aristas:[['A','B'],['B','C'],['C','D'],['D','A'],['A','C'],['B','D'],['C','E'],['D','E']]}),pie:'Las diagonales se cruzan en el centro, pero ahí no hay ningún vértice.'}],
traza:{cab:['Vértice','Vecinos','Grado'],filas:[['A','B, C, D','3 (impar)'],['B','A, C, D','3 (impar)'],['C','A, B, D, E','4'],['D','A, B, C, E','4'],['E','C, D','2']]},
fin:['Hay dos vértices impares, A y B, así que sí se puede, pero solo empezando en uno de ellos y terminando en el otro. Por ejemplo: A, B, C, D, A, C, E, D, B.','Comprueba la suma: 3 + 3 + 4 + 4 + 2 = 16, y hay 8 líneas. Si empiezas por el tejado, fallarás siempre, y ahora sabes por qué.']},
codigo:[{t:'Grados, componentes y paseos',p:['El grafo se guarda como un diccionario de vecinos. El programa responde a las preguntas de la ficha para tres grafos.'],
src:String.raw`def grafo(aristas):
    g = {}
    for a, b in aristas:
        g.setdefault(a, []).append(b)
        g.setdefault(b, []).append(a)
    return g

def componentes(g):
    vistos, salida = set(), []
    for inicio in g:
        if inicio in vistos:
            continue
        pendientes, grupo = [inicio], []
        vistos.add(inicio)
        while pendientes:
            v = pendientes.pop()
            grupo.append(v)
            for w in g[v]:
                if w not in vistos:
                    vistos.add(w)
                    pendientes.append(w)
        salida.append(sorted(grupo))
    return salida

def paseo(g):
    impares = sorted(v for v in g if len(g[v]) % 2 == 1)
    if len(componentes(g)) > 1:
        return "no, está partido"
    if len(impares) == 0:
        return "sí, y vuelve al inicio"
    if len(impares) == 2:
        return "sí, entre " + " y ".join(impares)
    return "no, impares: " + " ".join(impares)

ejemplos = {
    "casita": ["AB", "BC", "CD", "DA", "AC", "BD", "CE", "DE"],
    "Königsberg": ["AB", "AB", "AC", "AC", "AD", "BD", "CD"],
    "dos islas": ["AB", "BC", "CA", "DE"],
}
for nombre, aristas in ejemplos.items():
    g = grafo(aristas)
    print(f"{nombre:<11} grados {sum(len(x) for x in g.values()):>2} = 2 x {len(aristas)}",
          componentes(g), "paseo:", paseo(g))`,
observa:['En Königsberg hay aristas repetidas, porque dos puentes unían las mismas zonas. La lista de vecinos las guarda dos veces y el grado sale bien.','Añade un puente entre dos zonas cualesquiera y el paseo será posible.']}],
ejercicios:[
{p:'Un grafo tiene 6 vértices con grados 3, 3, 2, 2, 2 y 4. ¿Cuántas aristas tiene?',r:8,u:'aristas',pista:'La suma de grados cuenta cada arista dos veces.',sol:'La suma es 16, así que hay 8 aristas.',py:'print(sum([3,3,2,2,2,4])//2)'},
{p:'¿Cuántas aristas hay que añadir a un grafo simple de 7 vértices y 12 aristas para que sea completo?',r:9,u:'aristas',pista:'Calcula primero las del grafo completo.',sol:'7 · 6/2 = 21. Faltan 21 − 12 = 9.',py:'print(7*6//2-12)'},
{p:'Un grafo de 10 vértices tiene las aristas 1-2, 2-3, 4-5, 6-7, 7-8 y 8-6. ¿Cuántas componentes conexas tiene? Cuenta también los vértices sueltos.',r:5,u:'componentes',pista:'Los vértices 9 y 10 no tienen aristas.',sol:'{1, 2, 3}, {4, 5}, {6, 7, 8}, {9} y {10}: cinco.',py:'p=list(range(11))\nf=lambda x:x if p[x]==x else f(p[x])\nfor a,b in [(1,2),(2,3),(4,5),(6,7),(7,8),(8,6)]:p[f(a)]=f(b)\nprint(len({f(x) for x in range(1,11)}))'}],
reto:{t:'¿Se puede repartir en dos equipos?',p:['Escribe `bipartito(g)`. `g` es un diccionario de vértice a lista de vecinos, no dirigido. Devuelve `True` si se puede pintar con dos colores sin que dos vecinos compartan color. El grafo puede tener varias componentes.'],
plantilla:String.raw`def bipartito(g):
    color = {}
    # Pinta cada componente alternando 0 y 1
    return None`,
solucion:String.raw`def bipartito(g):
    color = {}
    for inicio in g:
        if inicio in color:
            continue
        color[inicio] = 0
        pendientes = [inicio]
        while pendientes:
            v = pendientes.pop()
            for w in g[v]:
                if w not in color:
                    color[w] = 1 - color[v]
                    pendientes.append(w)
                elif color[w] == color[v]:
                    return False
    return True`,
casos:[['bipartito({"a": ["b", "d"], "b": ["a", "c"], "c": ["b", "d"], "d": ["c", "a"]})','True'],['bipartito({1: [2, 3], 2: [1, 3], 3: [1, 2]})','False'],['bipartito({})','True'],['bipartito({1: [2], 2: [1], 3: [4, 5], 4: [3, 5], 5: [3, 4]})','False'],['bipartito({1: [], 2: []})','True']],
comentario:'El cuarto caso tiene una componente que sí se puede pintar y otra, un triángulo, que no. Si solo revisaras la que contiene el primer vértice, darías una respuesta equivocada.'},
practica:['Antes de buscar un algoritmo, decide qué son los vértices, qué son las aristas y si tienen dirección o peso. Un horario de exámenes es un grafo en el que cada examen es un vértice y una arista significa «alguien tiene los dos». Asignar días es colorearlo.','Los gestores de paquetes y las hojas de cálculo guardan dependencias en un grafo dirigido. Si aparece un ciclo, no hay ningún orden válido, y por eso ves el aviso de «referencia circular».','Pregunta por el tamaño y por la densidad. Una red social tiene muchísimos vértices y muy pocas aristas en comparación con las posibles. Eso determina cómo se guarda, como verás en [[11.10]].'],
errores:[
['Fiarse del dibujo','Dos dibujos distintos pueden ser el mismo grafo, y un cruce de líneas no es un vértice.'],
['Ignorar la dirección','Si A depende de B, no significa que B dependa de A. Pintarlo sin flechas pierde la información que importa.'],
['Suponer que el grafo es conexo','Un recorrido desde un único vértice no ve las otras componentes. Los datos reales suelen tener piezas sueltas.'],
['Confundir recorrido por aristas y por vértices','Pasar una vez por cada arista se decide mirando grados. Pasar una vez por cada vértice es un problema mucho más difícil, sin una regla sencilla conocida.']],
test:[
['¿Puede existir un grafo con exactamente tres vértices de grado impar?',['Sí','No','Solo si es dirigido'],1,'La suma de grados sería impar, y siempre es el doble del número de aristas.'],
['¿Cuántas aristas tiene el grafo completo de 5 vértices?',['5','20','10'],2,'5 · 4/2 = 10.'],
['Un grafo conexo tiene todos los grados pares. ¿Qué se puede asegurar?',['Que hay un recorrido que usa cada arista una vez y vuelve al inicio','Que se puede pintar con dos colores sin que choquen vecinos','Que es un árbol, porque no puede tener ciclos'],0,'Es la condición de Euler con cero vértices impares.'],
['¿Cuál de estos grafos no es bipartito?',['Un cuadrado','Un triángulo','Un camino de 4 vértices'],1,'Un ciclo de longitud 3 no se puede pintar con dos colores.'],
['Quieres modelar «el curso A es requisito del curso B». ¿Qué usas?',['Un grafo dirigido','Un grafo no dirigido','Un grafo completo'],0,'El requisito tiene un sentido y no se puede invertir.']],
fuentes:[['Levin · Discrete Mathematics: An Open Introduction (inglés, libro abierto)','https://discrete.openmathbooks.org/'],['Wikipedia · Teoría de grafos','https://es.wikipedia.org/wiki/Teor%C3%ADa_de_grafos'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/']]
})

ampliar('03.09',{
minutos:55,
clave:'Un árbol es un grafo conexo sin ciclos: entre dos puntos hay un único camino. Esa sencillez lo hace perfecto para jerarquías, y su altura decide lo rápido que se llega a cualquier dato.',
objetivos:['Reconocer un árbol por varias propiedades equivalentes.','Usar el vocabulario de raíz, hijos, hojas, profundidad y altura.','Relacionar la altura con el número de nodos.','Recorrer un árbol en los tres órdenes básicos.'],
requiere:['03.08','03.05'],
abre:['11.07','14.04'],
desarrollo:[
{t:'Lo justo para estar conectado',p:[
'Hay que unir 6 pueblos con fibra gastando el menor número de tramos. Con 5 tramos basta. Si pones 6, algún camino sobra, porque aparece un ciclo. Si pones 4, algún pueblo queda aislado.',
'Un **árbol** es ese punto exacto: un grafo conexo y sin ciclos. Con n vértices tiene siempre n − 1 aristas.',
'Tiene una consecuencia cómoda: entre dos vértices cualesquiera hay **un solo camino**. Y otra incómoda: si se corta una arista, la red se parte en dos. Un árbol no tiene repuesto.']},
{t:'Con raíz: una jerarquía',p:[
'Si eliges un vértice como **raíz** y cuelgas los demás de él, aparece una jerarquía. Es como las carpetas de un ordenador, el organigrama de una empresa o las etiquetas de una página web.',
{figura:faNiveles({titulo:'Árbol binario de siete nodos con sus profundidades',niveles:[['A'],['B','C'],['D','E','F','G']],notas:['profundidad 0','profundidad 1','profundidad 2']}),pie:'A es la raíz. B y C son sus hijos. D, E, F y G son hojas. La altura del árbol es 2.'},
{lista:['Cada nodo salvo la raíz tiene un único **padre**.','Una **hoja** es un nodo sin hijos.','La **profundidad** de un nodo es el número de aristas hasta la raíz.','La **altura** del árbol es la mayor profundidad.','Cada nodo, con todo lo que cuelga de él, forma un **subárbol**.']}]},
{t:'La altura lo decide todo',p:[
'En un árbol **binario** cada nodo tiene como mucho dos hijos, llamados izquierdo y derecho. En la profundidad d caben 2^{d} nodos. Con altura h caben como mucho 1 + 2 + 4 + … + 2^{h} = 2^{h+1} − 1.',
'Al revés: para guardar n nodos hace falta una altura de al menos log_{2}(n + 1) − 1. Un millón de nodos caben con altura 19. Si para buscar solo bajas por una rama, son 20 comparaciones como mucho.',
'Ese es el caso bueno. Si cada nodo tiene un solo hijo, el árbol es una lista disfrazada y la altura es n − 1. Los árboles equilibrados de [[11.08]] existen para evitarlo.']},
{t:'Definirlo a partir de sí mismo',p:[
'Un árbol binario es una de dos cosas: vacío, o un nodo con un subárbol izquierdo y otro derecho. La definición se usa a sí misma con piezas más pequeñas.',
'Por eso casi todo se resuelve con una función recursiva muy corta. El número de nodos es 0 si está vacío, y si no, 1 más los nodos de la izquierda más los de la derecha. Para demostrar que es correcta se hace inducción sobre el tamaño.']},
{t:'Tres maneras de recorrerlo',p:[
{lista:['**Preorden**: primero el nodo, después la izquierda y la derecha. Sirve para copiar un árbol o mostrar un índice.','**Inorden**: izquierda, nodo, derecha. En un árbol de búsqueda da los valores ordenados.','**Postorden**: izquierda, derecha y al final el nodo. Sirve cuando un nodo necesita los resultados de sus hijos, como al calcular el tamaño de una carpeta.']},
'La diferencia está solo en el momento en que se visita el nodo. En la figura salen A B D E C F G, D B E A F C G y D E B F G C A.']}
],
formal:[
{n:'Definiciones equivalentes',f:'conexo y sin ciclos ⇔ conexo con n − 1 aristas ⇔ un único camino entre cada par',d:'Para un grafo con n ≥ 1 vértices. Basta comprobar una para tener las demás.'},
{n:'Nodos por profundidad',f:'en la profundidad d hay como mucho 2^{d} nodos',d:'Para árboles binarios. Con hasta k hijos por nodo, k^{d}.'},
{n:'Nodos y altura',f:'h + 1 ≤ n ≤ 2^{h+1} − 1',d:'El mínimo es una cadena y el máximo un árbol lleno. La altura de un árbol con un solo nodo es 0.'},
{n:'Altura mínima',f:'h ≥ ⌈log_{2}(n + 1)⌉ − 1',d:'Se despeja de la desigualdad anterior.'},
{n:'Hojas en un árbol binario completo',f:'hojas = nodos internos + 1',d:'Si cada nodo interno tiene exactamente dos hijos. Es el caso de un torneo por eliminación: con n equipos hay n − 1 partidos.'}],
ejemplo:{t:'Una expresión es un árbol',p:[
'La operación (3 + 5) × 2 − 4 tiene estructura de árbol. Los números son hojas y cada operador es un nodo con dos hijos.',
{figura:faGrafo({titulo:'Árbol de la expresión tres más cinco, por dos, menos cuatro',alto:270,nodos:{'−':[330,30],'×':[230,100],'4':[430,100],'+':[150,170],'2':[310,170],'3':[80,240],'5':[220,240]},aristas:[['−','×'],['−','4'],['×','+'],['×','2'],['+','3'],['+','5']]}),pie:'La última operación en hacerse está en la raíz.'},
'Para evaluarla se recorre en postorden: cada operador espera a que sus dos hijos tengan valor.'],
traza:{cab:['Nodo visitado','Valor de sus hijos','Resultado'],filas:[['3','es hoja','3'],['5','es hoja','5'],['+','3 y 5','8'],['2','es hoja','2'],['×','8 y 2','16'],['4','es hoja','4'],['−','16 y 4','12']]},
fin:['El postorden escribe 3 5 + 2 × 4 −, una notación que no necesita paréntesis. Muchas máquinas virtuales ejecutan las operaciones en ese orden, con una pila.','Los paréntesis del texto original no aparecen en el árbol: la forma ya dice qué se hace antes. Lo retomarás en [[14.04]].']},
codigo:[{t:'Medir y recorrer',p:['Cada árbol es `None` o una tupla `(valor, izquierda, derecha)`. Observa que todas las funciones tienen la misma estructura.'],
src:String.raw`def hoja(v):
    return (v, None, None)

def nodos(t):
    return 0 if t is None else 1 + nodos(t[1]) + nodos(t[2])

def altura(t):
    return -1 if t is None else 1 + max(altura(t[1]), altura(t[2]))

def recorrido(t, orden):
    if t is None:
        return []
    izq, der = recorrido(t[1], orden), recorrido(t[2], orden)
    if orden == "pre":
        return [t[0]] + izq + der
    if orden == "in":
        return izq + [t[0]] + der
    return izq + der + [t[0]]

lleno = ("A", ("B", hoja("D"), hoja("E")), ("C", hoja("F"), hoja("G")))
cadena = ("A", None, ("B", None, ("C", None, hoja("D"))))

for nombre, t in [("lleno", lleno), ("cadena", cadena)]:
    h, n = altura(t), nodos(t)
    print(f"{nombre}: {n} nodos, altura {h}, caben hasta {2 ** (h + 1) - 1}")
for orden in ["pre", "in", "post"]:
    print(f"{orden:<5}", " ".join(recorrido(lleno, orden)))

def evaluar(t):
    v, a, b = t
    if a is None:
        return v
    x, y = evaluar(a), evaluar(b)
    return x + y if v == "+" else x - y if v == "-" else x * y

print("(3+5)*2-4 =", evaluar(("-", ("*", ("+", hoja(3), hoja(5)), hoja(2)), hoja(4))))`,
observa:['La altura del árbol vacío se define como −1 para que un nodo solo tenga altura 0. Es un convenio. Otros textos cuentan niveles en lugar de aristas y obtienen uno más.']}],
ejercicios:[
{p:'Una red conexa de 40 equipos tiene 47 cables. ¿Cuántos puedes quitar como máximo sin que ningún equipo quede incomunicado?',r:8,u:'cables',pista:'Quédate con un árbol.',sol:'Un árbol con 40 vértices tiene 39 aristas. 47 − 39 = 8. La red quedaría conectada y sin ninguna ruta alternativa.',py:'print(47-39)'},
{p:'¿Cuál es la altura mínima de un árbol binario con 100 nodos? Cuenta aristas.',r:6,u:'',pista:'Con altura 5 caben 63 nodos.',sol:'Con altura 6 caben 2^{7} − 1 = 127, suficiente. Con 5 solo 63.',py:'h=0\nwhile 2**(h+1)-1<100:h+=1\nprint(h)'},
{p:'Un torneo por eliminación directa tiene 64 participantes. ¿Cuántos partidos se juegan en total?',r:63,u:'partidos',pista:'Cada partido elimina a una persona.',sol:'Hay que eliminar a 63. En el árbol, los participantes son hojas y los partidos nodos internos: hojas − 1.',py:'n=64;t=0\nwhile n>1:\n    n//=2;t+=n\nprint(t)'}],
reto:{t:'¿Es un árbol?',p:['Escribe `es_arbol(n, aristas)` para un grafo no dirigido con vértices de 0 a n − 1, con n ≥ 1. `aristas` es una lista de parejas. Devuelve verdadero o falso. Usa las definiciones equivalentes para comprobar lo mínimo.'],
plantilla:String.raw`def es_arbol(n, aristas):
    # Cuenta las aristas y después comprueba si se llega a todos desde el 0
    pass`,
solucion:String.raw`def es_arbol(n, aristas):
    if len(aristas) != n - 1:
        return False
    vecinos = [[] for _ in range(n)]
    for a, b in aristas:
        vecinos[a].append(b)
        vecinos[b].append(a)
    vistos, pendientes = {0}, [0]
    while pendientes:
        v = pendientes.pop()
        for w in vecinos[v]:
            if w not in vistos:
                vistos.add(w)
                pendientes.append(w)
    return len(vistos) == n`,
casos:[['es_arbol(4, [(0, 1), (0, 2), (2, 3)])','True'],['es_arbol(4, [(0, 1), (1, 2), (2, 0)])','False'],['es_arbol(3, [(0, 1), (1, 2), (2, 0)])','False'],['es_arbol(1, [])','True'],['es_arbol(2, [])','False'],['es_arbol(5, [(0, 1), (1, 2), (3, 4), (4, 0)])','True']],
comentario:'El segundo caso tiene 4 vértices y 3 aristas, el número correcto, y no es un árbol: hay un triángulo y el vértice 3 está suelto. Contar aristas no basta si no compruebas que es conexo.'},
practica:['El DOM de una página web, un documento JSON, las carpetas y el código fuente analizado son árboles. Si sabes escribir una función recursiva para uno, sabes hacerlo para todos.','Las redes de datos rara vez son un árbol puro, porque un fallo dejaría gente aislada. Se añaden enlaces de repuesto y los conmutadores calculan un árbol de expansión que usan mientras todo va bien.','Al guardar una jerarquía en una base de datos, lo habitual es una columna con el identificador del padre. Comprueba que nadie pueda colgar un nodo de uno de sus descendientes: aparecería un ciclo y un recorrido no terminaría.'],
errores:[
['Contar solo las aristas','n − 1 aristas no garantizan un árbol. Puede haber un ciclo en un lado y un vértice suelto en otro.'],
['Confundir altura y profundidad','La profundidad se mide desde la raíz hasta un nodo. La altura del árbol es la mayor de las profundidades.'],
['Dar por hecho que está equilibrado','Un árbol con un millón de nodos puede tener altura 20 o 999.999. Depende de cómo se haya construido.'],
['Olvidar el árbol vacío','Es el caso base de la recursión. Sin él, el programa falla en cuanto a un nodo le falte un hijo.']],
test:[
['¿Cuántas aristas tiene un árbol de 25 vértices?',['25','24','26'],1,'Siempre una menos que vértices.'],
['¿Qué pasa si añades una arista entre dos vértices de un árbol que no estaban unidos?',['Aparece exactamente un ciclo','Deja de ser conexo','Sigue siendo un árbol'],0,'Ya había un camino entre ellos, y la nueva arista lo cierra.'],
['¿Cuántos nodos caben como mucho en un árbol binario de altura 3?',['8','16','15'],2,'1 + 2 + 4 + 8 = 15.'],
['¿Qué recorrido usarías para sumar el tamaño de cada carpeta con sus subcarpetas?',['Preorden','Postorden','Inorden'],1,'Hay que conocer el tamaño de los hijos antes de calcular el de la carpeta.'],
['Un árbol binario con 7 nodos tiene altura 6. ¿Qué forma tiene?',['Lleno','Una cadena','Es imposible'],1,'Un nodo por nivel: cumple n = h + 1, el mínimo posible.']],
fuentes:[['Levin · Discrete Mathematics: Trees (inglés)','https://discrete.openmathbooks.org/dmoi4/sec_trees.html?embed='],['Wikipedia · Árbol (teoría de grafos)','https://es.wikipedia.org/wiki/%C3%81rbol_(teor%C3%ADa_de_grafos)'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/']]
})

ampliar('03.10',{
minutos:60,
clave:'La aritmética modular es la del reloj: al llegar al final se vuelve a empezar. Solo importa el resto. Con esa idea funcionan los calendarios, las tablas hash, los dígitos de control y buena parte de la criptografía.',
objetivos:['Operar con restos y simplificar antes de multiplicar.','Calcular el máximo común divisor con el algoritmo de Euclides.','Decidir cuándo existe un inverso y encontrarlo.','Calcular potencias enormes módulo n en pocos pasos.'],
requiere:['03.04','03.05'],
abre:['11.06','19.05','19.06'],
desarrollo:[
{t:'La cuenta del reloj',p:[
'Son las 10 y tu copia de seguridad tarda 5 horas. Terminará a las 3, no a las 15 del reloj de agujas. Has sumado y has quitado 12. Lo que queda es el **resto** de dividir 15 entre 12.',
'Dos números son **congruentes** módulo n si dan el mismo resto al dividirlos entre n o, dicho de otra forma, si su diferencia es múltiplo de n. Se escribe 15 ≡ 3 (mód 12).',
'Es una relación de equivalencia, como las de [[03.04]]. Reparte todos los enteros en n clases, y trabajar módulo n es trabajar con esas clases.']},
{t:'Operar con restos',p:[
'Puedes sustituir cualquier número por su resto en sumas, restas y productos, en el momento que quieras. ¿Qué resto da 1.234 · 567 entre 10? Basta con multiplicar 4 · 7 = 28 y quedarse con 8.',
'Eso evita números gigantes. Un programa que multiplica muchos valores módulo n puede reducir tras cada paso y no pasar nunca de n^{2}.',
'Con los negativos hay que tener cuidado. Matemáticamente, −3 módulo 12 es 9. Python da 9. En C, Java o JavaScript, `-3 % 12` da −3 y hay que sumar 12.']},
{t:'El algoritmo de Euclides',p:[
'El **máximo común divisor** de 252 y 198 se podría buscar probando divisores. Euclides describió hace más de dos mil años algo mucho mejor: mcd(a, b) = mcd(b, a mód b).',
'Funciona porque todo número que divide a los dos divide también al resto. Se repite hasta que el resto es 0, y el último número distinto de cero es la respuesta.',
'Es rapidísimo. Cada dos pasos, los números se reducen al menos a la mitad, así que con números de cien cifras bastan unos cientos de pasos.',
'Dos números cuyo mcd es 1 son **primos entre sí**, aunque ninguno sea primo: 8 y 15, por ejemplo.']},
{t:'Dividir es multiplicar por el inverso',p:[
'En los números normales, dividir entre 3 es multiplicar por 1/3. Módulo 7 no hay fracciones, pero existe un número que hace lo mismo: 3 · 5 = 15 ≡ 1, así que 5 es el **inverso** de 3.',
'No siempre existe. Módulo 6, los múltiplos de 2 dan 0, 2, 4, 0, 2, 4: nunca aparece un 1. La regla es que a tiene inverso módulo n exactamente cuando mcd(a, n) = 1.',
'Tampoco se puede simplificar a la ligera. 2 · 1 ≡ 2 · 4 (mód 6), y sin embargo 1 y 4 no son congruentes.']},
{t:'Potencias gigantes en pocos pasos',p:[
'¿Qué resto da 3^{200} entre 7? No hace falta calcular un número de 96 cifras. Se eleva al cuadrado una y otra vez: 3^{2}, 3^{4}, 3^{8}… reduciendo en cada paso, y se multiplican las potencias que correspondan a los unos del exponente en binario.',
'Con un exponente de 2.048 bits son unos pocos miles de multiplicaciones en lugar de más de 10^{600}. Esta operación es el corazón de RSA.',
{nota:'Elevar módulo n es rápido. Recuperar el exponente a partir del resultado no tiene ningún método rápido conocido para los tamaños que se usan en un ordenador normal. Sobre esa diferencia se apoya parte de la criptografía de [[19.06]].'}]}
],
formal:[
{n:'División entera',f:'a = q · n + r, con 0 ≤ r < n',d:'q y r existen y son únicos para cada a y cada n > 0. El resto r se escribe a mód n.'},
{n:'Congruencia',f:'a ≡ b (mód n) ⇔ n divide a (a − b)',d:'Si a ≡ b y c ≡ d, entonces a + c ≡ b + d y a · c ≡ b · d.'},
{n:'Euclides',f:'mcd(a, b) = mcd(b, a mód b); mcd(a, 0) = a',d:'La segunda igualdad es el caso base.'},
{n:'Bézout',f:'existen x, y enteros con a · x + b · y = mcd(a, b)',d:'Si mcd(a, n) = 1, entonces a · x + n · y = 1, y x es el inverso de a módulo n.'},
{n:'Pequeño teorema de Fermat',f:'a^{p−1} ≡ 1 (mód p)',d:'Si p es primo y no divide a a. De aquí sale que el inverso de a es a^{p−2}.'}],
ejemplo:{t:'El inverso de 17 módulo 60',p:[
'Buscas x con 17 · x ≡ 1 (mód 60). Se aplica Euclides a 60 y 17 anotando, en cada resto, cuántas veces 17 lo forma. Es el algoritmo **extendido**.',
'Se empieza con dos filas conocidas: 60 es 0 veces 17 (más un múltiplo de 60) y 17 es 1 vez 17. Cada fila nueva es la de dos antes menos el cociente por la anterior.'],
traza:{cab:['Resto','Cociente','Coeficiente de 17','Comprobación'],filas:[['60','','0','0 · 17 ≡ 60 ≡ 0'],['17','','1','1 · 17 = 17'],['9','60 = 3 · 17 + 9','0 − 3 · 1 = −3','−51 ≡ 9'],['8','17 = 1 · 9 + 8','1 − 1 · (−3) = 4','68 ≡ 8'],['1','9 = 1 · 8 + 1','−3 − 1 · 4 = −7','−119 ≡ 1']]},
fin:['El inverso es −7, es decir, 60 − 7 = 53. Comprobación: 17 · 53 = 901 = 15 · 60 + 1.','Como el último resto distinto de cero es 1, el mcd es 1 y el inverso existe. Con 18 en lugar de 17 habrías terminado en 6 y no habría ninguno.','En RSA, la clave privada se obtiene de la pública con esta misma cuenta, pero con números de cientos de cifras.']},
codigo:[{t:'Euclides, potencias y un dígito de control',p:['El programa calcula un mcd contando pasos, compara dos maneras de elevar y valida la letra de un DNI español, que depende del resto entre 23.'],
src:String.raw`def mcd(a, b):
    pasos = 0
    while b:
        a, b = b, a % b
        pasos += 1
    return a, pasos

print("mcd(252, 198):", mcd(252, 198))
print("mcd de dos números de 21 cifras:", mcd(123456789012345678901, 987654321098765432109))

def potencia(a, e, n):
    r, mult = 1, 0
    a %= n
    while e > 0:
        if e % 2 == 1:
            r = r * a % n
            mult += 1
        a = a * a % n
        mult += 1
        e //= 2
    return r, mult

print("3^200 mód 7:", potencia(3, 200, 7), " directo:", 3 ** 200 % 7)
print("5^(10^18) mód 1000007:", potencia(5, 10 ** 18, 1000007))

def letra_dni(numero):
    return "TRWAGMYFPDXBNJZSQVHLCKE"[numero % 23]

print("12345678 ->", letra_dni(12345678))
print("una cifra mal ->", letra_dni(12345679))
print("dos cambiadas ->", letra_dni(12345687))`,
observa:['Un exponente de un millón de billones se resuelve con menos de cien multiplicaciones.','La letra detecta cualquier cambio de una sola cifra, porque 23 es primo y no divide a ninguna diferencia de la forma d · 10^{k} con d entre 1 y 9.']}],
ejercicios:[
{p:'Hoy es martes. ¿Qué día será dentro de 100 días? Escribe el nombre en minúsculas.',r:'jueves',u:'',pista:'Las semanas completas no cambian el día.',sol:'100 = 14 · 7 + 2. Dos días después del martes es jueves.',py:'d=["lunes","martes","miercoles","jueves","viernes","sabado","domingo"]\nprint(d[(1+100)%7])'},
{p:'¿Cuál es el mcd de 1.071 y 462?',r:21,u:'',pista:'1.071 = 2 · 462 + 147.',sol:'mcd(462, 147) = mcd(147, 21) = mcd(21, 0) = 21.',py:'from math import gcd\nprint(gcd(1071,462))'},
{p:'¿Cuál es el inverso de 7 módulo 26, entre 0 y 25?',r:15,u:'',pista:'Busca un múltiplo de 7 que sea uno más que un múltiplo de 26.',sol:'7 · 15 = 105 = 4 · 26 + 1.',py:'print(pow(7,-1,26))'},
{p:'¿Cuáles son las dos últimas cifras de 7^{100}? Escribe el número que forman.',r:1,u:'',pista:'Trabaja módulo 100. Calcula 7^{4}.',sol:'7^{4} = 2.401 ≡ 1 (mód 100), y 7^{100} = (7^{4})^{25} ≡ 1. Las dos últimas cifras son 01.',py:'print(pow(7,100,100))'}],
reto:{t:'Inverso modular',p:['Escribe `inverso(a, n)`. Devuelve el número entre 0 y n − 1 que multiplicado por a da 1 módulo n, o `None` si no existe. Suponemos n ≥ 2. Usa el algoritmo extendido: probar todos los valores sería demasiado lento con números grandes. No uses `pow` con exponente −1.'],
plantilla:String.raw`def inverso(a, n):
    r0, r1 = n, a % n
    c0, c1 = 0, 1
    # Mientras r1 no sea 0, avanza los restos y los coeficientes a la vez
    pass`,
solucion:String.raw`def inverso(a, n):
    r0, r1 = n, a % n
    c0, c1 = 0, 1
    while r1 != 0:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        c0, c1 = c1, c0 - q * c1
    if r0 != 1:
        return None
    return c0 % n`,
casos:[['inverso(17, 60)','53'],['inverso(3, 7)','5'],['inverso(2, 6)','None'],['inverso(-1, 10)','9'],['inverso(0, 5)','None'],['inverso(123456789, 1000000007) * 123456789 % 1000000007','1']],
comentario:'Restos y coeficientes siguen la misma regla, y por eso caben en dos asignaciones paralelas. El último `% n` convierte un coeficiente negativo en el representante entre 0 y n − 1.'},
practica:['Repartir trabajo entre 8 servidores con `clave % 8` es sencillo y equilibrado. Tiene un defecto: si pasas a 9, casi todas las claves cambian de sitio. Para eso se inventó el hash consistente.','Los códigos de barras, las cuentas bancarias y las tarjetas llevan dígitos de control basados en restos. Detectan errores al teclear. No protegen contra quien quiera falsificarlos, porque la regla es pública.','Para criptografía real, no programes estas operaciones tú. Además de ser correctas, deben tardar lo mismo con cualquier dato, para no revelar la clave por el tiempo. Usa una biblioteca revisada.'],
errores:[
['Dividir los dos lados sin comprobar','De 2x ≡ 2y (mód 6) no se deduce x ≡ y. Solo se puede si el número que quitas es primo con el módulo.'],
['Fiarse de `%` con negativos en cualquier lenguaje','En muchos da un resultado negativo. Usa `((a % n) + n) % n` si no estás en Python.'],
['Reducir el exponente módulo n','La base se puede reducir. El exponente no: 2^{5} = 32 ≡ 2 (mód 3), y 2^{5 mód 3} = 2^{2} = 4 ≡ 1.'],
['Calcular la potencia entera y luego el resto','Con exponentes grandes, el número no cabe en ninguna memoria. Reduce en cada paso.']],
test:[
['¿Cuánto es 47 mód 9?',['5','2','7'],1,'47 = 5 · 9 + 2. El 5 es el cociente.'],
['¿Cuál es congruente con −4 módulo 10?',['4','6','14'],1,'−4 + 10 = 6. La diferencia es múltiplo de 10.'],
['¿Qué número no tiene inverso módulo 15?',['4','7','9'],2,'mcd(9, 15) = 3. Los otros son primos con 15.'],
['¿Por qué es rápido el algoritmo de Euclides?',['Porque los números se reducen al menos a la mitad cada dos pasos','Porque solo prueba divisores primos hasta la raíz','Porque divide con decimales y evita los restos'],0,'El número de pasos es proporcional al número de cifras.'],
['¿Cuántos cuadrados sucesivos hacen falta más o menos para una potencia con exponente de 1.000 bits?',['Unos 1.000','2^{1.000}','500.000'],0,'Uno por cada bit del exponente, más algún producto adicional.']],
fuentes:[['Wikipedia · Aritmética modular','https://es.wikipedia.org/wiki/Aritm%C3%A9tica_modular'],['Wikipedia · Algoritmo de Euclides','https://es.wikipedia.org/wiki/Algoritmo_de_Euclides'],['MIT 6.042J · Lecturas de Mathematics for Computer Science (inglés)','https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/']]
})
