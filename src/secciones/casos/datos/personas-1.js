dato('therac-25',{
area:'personas',anio:1986,fecha:'De junio de 1985 a enero de 1987',
titulo:'Therac-25 y los ocho segundos',
pregunta:'¿Qué ocurre cuando el programa sustituye al seguro mecánico?',
resumen:'Therac-25 era una máquina de radioterapia. Seis pacientes recibieron dosis enormes por fallos del programa que la controlaba, y varios murieron. En los modelos anteriores, unos bloqueos físicos impedían el accidente aunque el programa se equivocara. En este se quitaron.',
datos:[['Accidentes conocidos','6'],['Máquinas instaladas','11, en EE. UU. y Canadá'],['Dosis habitual por sesión','Unos 200 rads'],['Dosis estimada en Tyler','16.500 a 25.000 rads']],
situacion:[
'Eres responsable de física en un hospital de Tyler, en Texas. En marzo de 1986 un paciente dice que ha sentido una descarga durante el tratamiento. La máquina marcó «Malfunction 54» y una dosis menor de la prevista. El manual no explica ese código.',
'El fabricante revisa la máquina, no consigue repetir el fallo y asegura que una sobredosis es imposible. Sugiere un problema eléctrico. No encontráis ninguno. Hay pacientes esperando y es la única máquina de ese tipo que tenéis.'],
decide:'¿Vuelves a poner la máquina en marcha? ¿Qué necesitarías para decidirlo?',
cronologia:{cab:['Fecha','Qué ocurre'],filas:[
['3 de junio de 1985','Marietta, Georgia. Una paciente recibe una sobredosis. No se reconoce como tal.'],
['26 de julio de 1985','Hamilton, Canadá. La operadora repite el tratamiento varias veces porque la máquina indica que no ha dado dosis.'],
['Después de Hamilton','El fabricante afirma haber mejorado la seguridad en cinco órdenes de magnitud.'],
['21 de marzo de 1986','Tyler, Texas. Primer accidente con «Malfunction 54».'],
['11 de abril de 1986','Tyler. Segundo accidente, con la misma operadora y el mismo código. Esta vez logran repetir el fallo.'],
['Enero de 1987','Yakima, Washington. Otro accidente, por un error de programa distinto.']]},
despues:['El hospital de Tyler descubrió la causa. La operadora recordó los pasos exactos y, junto al físico, practicó hasta escribir lo bastante rápido para que el error apareciera.'],
causa:[
{t:'Una corrección demasiado rápida',p:[
'La operadora escribía una «x» de rayos X, veía el error, subía con el cursor y ponía una «e» de electrones. En pantalla quedaba bien. Con rayos X, la máquina usa un haz mucho más intenso y coloca delante una pieza que lo reparte.',
'Al recibir los datos, el programa empezaba a ajustar unos imanes, una tarea de unos 8 segundos. Solo miraba si había cambios al principio. Una corrección hecha durante esos 8 segundos cambiaba la pantalla y la posición de las piezas, pero no la intensidad del haz. El paciente recibía un haz de rayos X sin nada delante.']},
{t:'Dos tareas y ninguna coordinación',p:[
'Una tarea leía el teclado y otra preparaba la máquina. Se comunicaban con variables compartidas, sin una forma segura de saber si los datos habían cambiado. Hoy lo llamamos condición de carrera, y se estudia en [[07.06]].']},
{t:'El contador que volvía a cero',p:[
'El accidente de Yakima tuvo otra causa. Una variable de un byte señalaba con un valor distinto de cero que había que comprobar la posición. En lugar de ponerla a 1, el programa le sumaba 1 en cada pasada. Cada 256 pasadas valía cero y la comprobación se saltaba.']},
{t:'Los seguros que se quitaron',p:[
'El Therac-20 compartía parte de esos errores. Tenía bloqueos físicos independientes, así que los fallos no hacían daño. En el Therac-25 el fabricante confió esa tarea al programa.']}],
codigo:{t:'La corrección que llega tarde',p:['El primer modelo solo mira los cambios en el segundo cero. El segundo vuelve a comprobar antes de disparar. Cambia el segundo en el que se corrige.'],
src:String.raw`AJUSTE_IMANES = 8

def preparar(segundo_correccion, revisa_al_final):
    pantalla = "rayos X"
    intensidad = "rayos X"            # se fija al empezar
    pieza = "rayos X"
    for s in range(AJUSTE_IMANES + 1):
        if s == segundo_correccion:
            pantalla = "electrones"
            pieza = "electrones"
            if s == 0:
                intensidad = "electrones"
    if segundo_correccion > AJUSTE_IMANES:
        # la máquina ya ha terminado y empieza de nuevo
        pantalla = pieza = intensidad = "electrones"
    if revisa_al_final and not (pantalla == pieza == intensidad):
        return "BLOQUEADO, los datos no coinciden"
    return "correcto" if intensidad == pieza else "SOBREDOSIS"

for s in [0, 3, 8, 12]:
    print("corrige en", str(s).rjust(2), "s |", preparar(s, False), "|", preparar(s, True))

clase3 = 0
saltadas = 0
for pasada in range(1, 1025):
    clase3 = (clase3 + 1) % 256       # un byte
    if clase3 == 0:
        saltadas += 1
print("Comprobaciones saltadas en 1024 pasadas:", saltadas)
`,
observa:['Quien escribe despacio no ve nunca el fallo. Por eso el fabricante no podía repetirlo y por eso apareció cuando la operadora ya tenía práctica. La comprobación final no arregla la carrera, pero impide que haga daño.']},
ejercicios:[
{p:'Una sesión normal son unos 200 rads. ¿Cuántas veces mayor es la estimación más baja de Tyler, 16.500 rads? Da un decimal.',r:82.5,u:'veces',pista:'Divide.',sol:['16.500 / 200 = 82,5 veces, en menos de un segundo.'],py:'print(16500/200)'},
{p:'Una variable de un byte suma 1 en cada pasada y empieza en 0. ¿Cuánto vale tras 1.000 pasadas?',r:232,pista:'Resto de dividir entre 256.',sol:['1.000 = 3 · 256 + 232. Vale 232.'],py:'print(1000%256)'},
{p:'Si se pulsa el botón en una pasada cualquiera, ¿qué porcentaje de las veces coincide con el cero de ese contador? Da dos decimales.',r:0.39,tol:0.005,u:'%',pista:'Es una pasada de cada 256.',sol:['1 / 256 = 0,39 %. Con miles de tratamientos, un caso así acaba ocurriendo.'],py:'print(100/256)'}],
informe:[
'La referencia es la investigación de Nancy Leveson y Clark Turner, publicada en 1993. Reconstruyen los accidentes con documentos del regulador, cartas y testimonios. Las dosis son estimaciones hechas después, con simulaciones, y varían bastante de unas a otras.',
'Los autores avisan contra la explicación fácil. Culpar al error concreto lleva a corregirlo y a creer que la máquina ya es segura, que es lo que sucedió varias veces entre 1985 y 1987.'],
cambios:[
['Defensas independientes','Un bloqueo físico o un segundo sistema que mida la dosis no debe compartir el programa que vigila.'],
['Mensajes que digan qué pasa','«Malfunction 54» no permitía decidir. Un mensaje útil dice qué se ha detectado, qué riesgo hay y qué no se debe hacer.'],
['Continuar no puede ser lo fácil','La operadora seguía con una sola tecla tras una pausa. Las pausas eran tan frecuentes que se habían vuelto normales.'],
['Creer a quien usa la máquina','Los avisos de pacientes y personal llegaron antes que las pruebas del fabricante.']],
respuesta:[
'No se vuelve a tratar a nadie hasta tener una explicación o una barrera independiente. «No hemos podido repetirlo» describe el esfuerzo del que prueba y no el estado de la máquina.',
'Las dos pruebas que más ayudan son repetir con la misma operadora los pasos exactos, incluida la velocidad, y medir la dosis con un aparato ajeno. También preguntar a otros hospitales: el fabricante conocía casos anteriores y no los comunicó con claridad.',
'La presión de la lista de espera es real. Se responde derivando pacientes, que cuesta tiempo, y no asumiendo un riesgo que ellos desconocen.'],
test:[
['¿Por qué el fallo aparecía con operadoras expertas?',['Corregían los datos en menos de 8 segundos','Usaban una versión distinta del programa','Se saltaban la calibración diaria'],0,'La rapidez permitía editar durante el ajuste de los imanes, cuando el programa ya no miraba.'],
['¿Por qué el Therac-20 no causaba estos accidentes?',['Tenía bloqueos físicos independientes del programa','Su programa no tenía errores','Solo usaba electrones'],0,'Los errores existían y quedaban ocultos. Al quitar los bloqueos se convirtieron en accidentes.'],
['¿Qué fallo tenía el contador de Yakima?',['Volvía a cero cada 256 pasadas y se saltaba una comprobación','Contaba dos veces la dosis','Se compartía entre dos hospitales'],0,'Bastaba con asignar un valor fijo distinto de cero en vez de sumar.'],
['¿Qué concluyes de «no hemos podido reproducirlo»?',['Que faltan datos sobre las condiciones del fallo','Que el fallo no existe','Que la culpa es de quien usa la máquina'],0,'En fallos que dependen del tiempo, las condiciones exactas son parte del problema.']],
fichas:['07.06','23.06','28.08','29.05','10.09'],
fuentes:[['Leveson y Turner, investigación de los accidentes, parte I (en inglés)','https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_1.html'],['Parte II, los accidentes de Tyler','https://web.mit.edu/6.033/2004/wwwdocs/papers/Therac_2.html'],['El error de Tyler, explicado paso a paso','https://computingcases.org/case_materials/therac/supporting_docs/levenson/Tyler%20Software%20Problem.html'],['El error de Yakima','https://computingcases.org/case_materials/therac/supporting_docs/levenson/Yakima%20Software%20Problem.html']]
})
