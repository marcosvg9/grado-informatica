dato('20',{
test:[
['20.01','Un CSV español usa coma decimal y punto y coma como separador. Lo lees con la configuración habitual de pandas. ¿Qué obtienes?',['Columnas partidas por las comas decimales','Los números correctos, guardados como texto','Un archivo vacío','Las fechas cambiadas de orden'],'El lector espera comas como separador. Hay que indicar `sep=";"` y `decimal=","`.'],
['20.01','Lees 3 columnas de una tabla de 100. Con filas en CSV y con columnas en Parquet, ¿qué parte de los datos se lee, más o menos?',['Todo en CSV y un 3 % en Parquet','Un 3 % en los dos','Todo en los dos','Un 3 % en CSV y todo en Parquet'],'En CSV hay que recorrer cada línea. En Parquet cada columna está junta y las demás se saltan. Se supone que ocupan parecido.'],
['20.02','Una API devuelve 100 elementos por página y pides hasta recibir una página vacía. El proceso se corta en la página 40. ¿Qué te ahorra repetir todo?',['Haber guardado la última página completada','Pedir páginas más pequeñas','Cambiar de clave de acceso','Lanzar las peticiones de todas las páginas a la vez'],'Un punto de control permite continuar. También hay que poder repetir una página sin duplicar datos.'],
['20.02','Unos datos vienen de una web que prohíbe su recogida automática en las condiciones. ¿Qué haces?',['Buscar una API o pedir permiso','Hacerlo despacio para que no se note','Cambiar la dirección IP cada hora','Copiarlos a mano y publicarlos'],'Que se pueda acceder a algo no significa que se pueda usar. También cuentan los derechos de autor y los datos personales.'],
['20.03',['¿Cuántas filas tiene el resultado si `a` tiene 3 filas con id 1, 2 y 2, y `b` tiene 3 con id 2, 2 y 3?',{codigo:'a.merge(b, on="id", how="inner")'}],['4','2','3','1'],'El 2 aparece dos veces en cada tabla y da 2 · 2 parejas. El 1 y el 3 no tienen pareja.'],
['20.03','Una columna de ciudad tiene «Madrid», «madrid », «MADRID» y «Mádrid». ¿Qué paso va antes de agrupar?',['Normalizar mayúsculas, espacios y tildes','Eliminar las filas repetidas','Convertir la columna a número','Rellenar los huecos con la ciudad más frecuente'],'Para el programa son cuatro ciudades. Conviene revisar a mano los valores raros que queden.'],
['20.04','Una variable va de 1 a 1.000.000 y el histograma es una sola barra a la izquierda. ¿Qué pruebas?',['Una escala logarítmica','Más colores','Quitar los valores altos','Un gráfico de sectores'],'Con datos que cubren varios órdenes de magnitud, la escala lineal aplasta casi todo.'],
['20.04','La correlación entre dos variables es 0. ¿Qué puedes afirmar?',['Que no hay relación lineal','Que son independientes','Que los datos están mal','Que una no influye en la otra'],'Una parábola perfecta y simétrica también da 0. Hay que ver el diagrama de dispersión.'],
['20.05','Comparas la evolución de 15 países con 15 líneas de colores y no se entiende nada. ¿Qué mejora más?',['Destacar uno o dos y dejar el resto en gris','Añadir una leyenda más grande','Usar líneas más gruesas y colores más vivos para todos','Pasar a un gráfico de tarta'],'Otra opción es un gráfico pequeño por país con los mismos ejes.'],
['20.05','Un gráfico con dos ejes verticales hace que ventas y temperatura «se muevan juntas». ¿Qué debes sospechar?',['Que la coincidencia depende de las escalas elegidas','Que las ventas dependen de la temperatura del día anterior','Que falta un tercer eje','Que los datos son diarios'],'Cambiando el rango de un eje, las curvas se acercan o se separan. Es mejor mostrar una frente a otra.'],
['20.06','Unas ventas crecen un 10 % cada año y el pico de diciembre también crece un 10 %. ¿Qué modelo encaja?',['Multiplicativo','Aditivo','Sin tendencia','De ruido blanco'],'La estacionalidad es proporcional al nivel. En el aditivo, el pico tendría siempre el mismo tamaño.'],
['20.06','Una serie de sensores tiene un salto brusco el 3 de mayo y sigue en el nuevo nivel. ¿Qué investigas antes de modelar?',['Si cambió el aparato o su calibración','Si mayo tiene 31 días','Si la media móvil es corta','Si hay una estacionalidad anual que lo explique'],'Un cambio de nivel suele venir de la forma de medir. El modelo no puede distinguirlo de un hecho real.'],
['20.07','Una carga diaria empieza por `DELETE FROM ventas WHERE dia = :hoy` y después inserta las de ese día en la misma transacción. ¿Para qué sirve el borrado?',['Para poder repetirla sin duplicar','Para ahorrar espacio','Para acelerar la inserción','Para que nadie lea ventas viejas'],'Si se ejecuta dos veces, el resultado es el mismo. Es una forma sencilla de idempotencia.'],
['20.07','Una columna del origen cambia de nombre y el proceso la carga como nula durante un mes. ¿Qué lo habría evitado?',['Comprobar el esquema antes de cargar','Ejecutar la carga cada hora','Guardar los datos en más tablas','Un disco más rápido'],'El proceso debe fallar pronto y avisar cuando los datos no cumplen lo acordado.'],
['20.08','Una tabla de hechos tiene una fila por línea de pedido y alguien suma `gastos_envio`, que es del pedido. ¿Qué pasa?',['Se cuenta varias veces en pedidos con varias líneas','Da el total correcto','Solo se cuentan los gastos del primer pedido de cada cliente','Da siempre cero'],'La medida no corresponde al grano. Se reparte entre las líneas o va a otra tabla de hechos.'],
['20.08','¿Por qué hay una tabla de fechas en un almacén, si la fecha ya está en los hechos?',['Para agrupar por festivos, trimestres o temporadas','Porque SQL no sabe comparar fechas','Para guardar la hora de carga','Porque ocupa menos que una fecha'],'Los atributos del calendario se calculan una vez y todos los informes usan los mismos.'],
['20.09','Quieres la mediana exacta de mil millones de valores repartidos en 100 máquinas. ¿Por qué no basta con la mediana de las medianas?',['Porque la mediana no se obtiene de las de cada parte','Porque cada máquina ordena sus valores de una forma distinta','Porque la red pierde valores','Porque la mediana exige números pares'],'Sumas, recuentos y máximos sí se combinan. Para la mediana se reordena todo o se usa un resumen aproximado.'],
['20.09','Un trabajo de Spark filtra 2 TB, une y vuelve a filtrar. ¿Qué cambio ahorra más?',['Filtrar todo lo posible antes de unir','Repartir los datos entre más máquinas antes de leer','Escribir los resultados en CSV','Unir antes de filtrar nada'],'La unión mueve datos por la red. Cuantas menos filas y columnas lleguen a ella, mejor.'],
['20.10','La media de una tabla no cambia y la mitad de los identificadores están repetidos. ¿Qué regla lo detecta?',['Unicidad de la clave','Rango de valores','Frescura de los datos','Formato de fecha'],'Duplicar cada fila conserva la media. Hace falta comprobar que la clave no se repite.'],
['20.10','Un análisis usa una muestra aleatoria y cada ejecución da cifras algo distintas. ¿Qué anotas para que otra persona obtenga las tuyas?',['La semilla y las versiones usadas','Solo el resultado final','El nombre del ordenador','La hora de ejecución'],'También hace falta la versión de los datos. Si la conclusión depende de la semilla, es que no es sólida.']
],
problemas:[
{f:'20.04',p:'Los cuartiles de una variable son 20 y 32. Con la regla de 1,5 veces el rango intercuartílico, ¿a partir de qué valor se marca un dato como alto?',r:50,sol:'El rango es 12 y 32 + 1,5 · 12 = 50.',py:'print(32+1.5*12)'},
{f:'20.06',p:'Una serie tiene los valores 10, 14, 12, 18, 16. ¿Cuánto vale la media móvil de 3 en la última posición, usando los tres últimos? Redondea a dos decimales.',r:15.33,tol:0.006,sol:'(12 + 18 + 16) / 3 = 15,33.',py:'print(round((12+18+16)/3,2))'},
{f:'20.06',p:'Las ventas reales son 100, 120 y 80, y las previstas 110, 110 y 90. ¿Cuál es el error absoluto medio?',r:10,sol:'Los errores son 10, 10 y 10.',py:'print((10+10+10)/3)'},
{f:'20.07',p:'Tareas de un proceso: A (10 min), B (25, tras A), C (15, tras A) y D (5, tras B y C). ¿Cuántos minutos dura en total con recursos de sobra?',r:40,u:'min',sol:'El camino crítico es A, B, D: 10 + 25 + 5.',py:'print(10+max(25,15)+5)'},
{f:'20.03',p:'Un club tiene una media de 40 minutos con 30 corredores y otro de 50 con 10. ¿Cuál es la media conjunta?',r:42.5,tol:0.001,u:'min',sol:'(40 · 30 + 50 · 10) / 40 = 42,5. La media de las medias daría 45.',py:'print((40*30+50*10)/40)'},
{f:'20.01',p:'Una columna tiene 1.000.000 de filas con un texto de 12 bytes que solo toma 200 valores. Con un diccionario y códigos de 1 byte, ¿cuántos bytes ocupa en total?',r:1002400,u:'bytes',sol:'1.000.000 de códigos y un diccionario de 200 · 12 = 2.400 bytes. Eran 12.000.000.',py:'print(10**6+200*12)'}
],
programas:[
{ficha:'20.03',t:'Tabla dinámica',p:['Escribe `pivotar(filas, fila, columna, valor)`, donde `filas` es una lista de diccionarios. Devuelve un diccionario con la forma {valor de fila: {valor de columna: suma}}.','Los valores que falten o sean `None` no se suman, y no crean ninguna entrada.'],plantilla:String.raw`def pivotar(filas, fila, columna, valor):
    return {}

V = [
    {"club": "Sur", "mes": 1, "km": 10},
    {"club": "Sur", "mes": 2, "km": 5},
    {"club": "Norte", "mes": 1, "km": 7},
    {"club": "Sur", "mes": 1, "km": 3},
    {"club": "Este", "mes": 1, "km": None},
]
`,solucion:String.raw`def pivotar(filas, fila, columna, valor):
    tabla = {}
    for r in filas:
        v = r.get(valor)
        if v is None:
            continue
        grupo = tabla.setdefault(r[fila], {})
        grupo[r[columna]] = grupo.get(r[columna], 0) + v
    return tabla

V = [
    {"club": "Sur", "mes": 1, "km": 10},
    {"club": "Sur", "mes": 2, "km": 5},
    {"club": "Norte", "mes": 1, "km": 7},
    {"club": "Sur", "mes": 1, "km": 3},
    {"club": "Este", "mes": 1, "km": None},
]
`,casos:[['pivotar(V, "club", "mes", "km")','{"Sur": {1: 13, 2: 5}, "Norte": {1: 7}}'],['pivotar(V, "mes", "club", "km")','{1: {"Sur": 13, "Norte": 7}, 2: {"Sur": 5}}'],['pivotar([], "a", "b", "c")','{}'],['pivotar([{"a": 1, "b": 2}], "a", "b", "c")','{}'],['pivotar([{"a": 1, "b": 2, "c": 0}], "a", "b", "c")','{1: {2: 0}}']],comentario:'El cero es un dato y el nulo no, por eso la condición es `is None` y no `if not v`.'},
{ficha:'20.10',t:'Un informe de calidad',p:['Escribe `revisar(filas, clave, limites)`. `limites` asocia columnas con pares (mínimo, máximo). Devuelve un diccionario con tres recuentos: `"repetidas"` (filas cuya clave ya había salido antes), `"nulos"` (valores `None` en las columnas con límites) y `"fuera"` (valores que no son nulos y se salen de su rango, que incluye los extremos).'],plantilla:String.raw`def revisar(filas, clave, limites):
    return {"repetidas": 0, "nulos": 0, "fuera": 0}

F = [
    {"id": 1, "edad": 30, "km": 10},
    {"id": 2, "edad": None, "km": 500},
    {"id": 1, "edad": 999, "km": 42},
    {"id": 1, "edad": 18, "km": None},
]
L = {"edad": (18, 99), "km": (1, 100)}
`,solucion:String.raw`def revisar(filas, clave, limites):
    vistas = set()
    r = {"repetidas": 0, "nulos": 0, "fuera": 0}
    for f in filas:
        if f[clave] in vistas:
            r["repetidas"] += 1
        vistas.add(f[clave])
        for col, (a, b) in limites.items():
            if f[col] is None:
                r["nulos"] += 1
            elif not a <= f[col] <= b:
                r["fuera"] += 1
    return r

F = [
    {"id": 1, "edad": 30, "km": 10},
    {"id": 2, "edad": None, "km": 500},
    {"id": 1, "edad": 999, "km": 42},
    {"id": 1, "edad": 18, "km": None},
]
L = {"edad": (18, 99), "km": (1, 100)}
`,casos:[['revisar(F, "id", L)','{"repetidas": 2, "nulos": 2, "fuera": 2}'],['revisar(F[:1], "id", L)','{"repetidas": 0, "nulos": 0, "fuera": 0}'],['revisar([], "id", L)','{"repetidas": 0, "nulos": 0, "fuera": 0}'],['revisar(F, "id", {})','{"repetidas": 2, "nulos": 0, "fuera": 0}'],['revisar([{"id": 1, "km": 0}, {"id": 2, "km": 100}], "id", {"km": (1, 100)})','{"repetidas": 0, "nulos": 0, "fuera": 1}']],comentario:'Los tres recuentos miden cosas distintas y se suman por separado. Con un umbral para cada uno, el proceso puede avisar o detenerse.'}
]})
