dato('15',{
test:[
['15.01','Un club guarda en la tabla `socio` las columnas `telefono1`, `telefono2` y `telefono3`. ¿Qué diseño es mejor?',['Una tabla `telefono` con una fila por número','Una columna con los números separados por comas','Añadir `telefono4` para el futuro','Una tabla `socio` por cada teléfono'],'Un socio tiene varios teléfonos: es una relación 1:N. Así no hay un límite fijo y se puede buscar por número.'],
['15.01','Cada empleado tiene un jefe, que también es empleado. ¿Cómo se representa?',['Una clave ajena de `empleado` a la propia `empleado`','Una tabla `jefe` con copia de sus datos','Una tabla intermedia obligatoria','Una columna con el nombre del jefe'],'Es una relación de una entidad consigo misma. La clave ajena admite nulos para quien no tiene jefe.'],
['15.02','Una tabla tiene `ON DELETE CASCADE` de `pedido` a `cliente`. ¿Qué ocurre al borrar un cliente?',['Se borran también sus pedidos','Los pedidos quedan con cliente nulo','El gestor impide el borrado','Se borran todos los pedidos de la tabla'],'Es cómodo y peligroso. Para datos que hay que conservar, como facturas, conviene impedir el borrado.'],
['15.02','`UNIQUE (email)` en una columna que admite nulos. ¿Cuántas filas con email nulo admite por defecto PostgreSQL?',['Las que quieras','Una','Ninguna','Dos'],'Un nulo no se considera igual a otro. Desde PostgreSQL 15 se puede cambiar con `NULLS NOT DISTINCT`.'],
['15.03','Tabla con clave (curso, alumno) y columnas nota, aula y profesor, donde curso determina aula y profesor. ¿Cómo la partes?',['curso(curso, aula, profesor) y nota(curso, alumno, nota)','alumno(alumno, nota) y curso(curso, aula, profesor)','nota(curso, nota) y aula(aula, profesor, alumno)','Tres tablas con la clave completa en cada una'],'Aula y profesor dependen solo de una parte de la clave. La nota depende de las dos y se queda con ellas.'],
['15.03','A → B y B → C. ¿Qué dependencia se deduce?',['A → C','C → A','B → A','C → B'],'Es la transitividad. Las inversas no se deducen: varios valores de A pueden compartir el mismo B.'],
['15.04','`SELECT * FROM t WHERE ciudad NOT IN (SELECT ciudad FROM u)` no devuelve nada, aunque debería. ¿Qué causa es típica?',['Hay un nulo en `u.ciudad`','La tabla `u` está vacía','Falta un índice en `ciudad`','`NOT IN` no admite subconsultas'],'Comparar con un nulo da un resultado desconocido y ninguna fila cumple la condición. `NOT EXISTS` se comporta como se espera.'],
['15.04','¿Qué consulta busca los tres precios más altos distintos?',['`SELECT DISTINCT precio FROM p ORDER BY precio DESC LIMIT 3`','`SELECT precio FROM p LIMIT 3 ORDER BY precio`','`SELECT MAX(precio) FROM p LIMIT 3`','`SELECT TOP(precio) FROM p WHERE precio < 3`'],'Primero se quitan repetidos, después se ordena y al final se corta. En la segunda el orden de las cláusulas es incorrecto.'],
['15.05',['`cliente` tiene 5 filas y 2 de ellas no tienen pedidos. Los otros suman 9. ¿Cuántas filas da la consulta?',{codigo:'SELECT * FROM cliente c\nLEFT JOIN pedido p ON p.cliente_id = c.id'}],['11','9','14','5'],'Las 9 parejas y además una fila con nulos por cada cliente sin pedidos.'],
['15.05','Quieres los clientes que no tienen ningún pedido. ¿Qué añades a `cliente LEFT JOIN pedido`?',['`WHERE pedido.id IS NULL`','`WHERE pedido.id = 0`','`HAVING COUNT(*) = 0`','`AND pedido.id IS NULL` dentro del `ON`'],'La unión deja nulos donde no hubo pareja. `COUNT(*)` contaría 1 en esos clientes por la fila de nulos.'],
['15.06',['`venta` tiene varias filas por tienda. ¿Qué añade esta columna a cada fila?',{codigo:'importe * 100.0 / SUM(importe) OVER (PARTITION BY tienda)'}],['El porcentaje de la venta sobre el total de su tienda','El porcentaje de la tienda sobre el total de la empresa','El total acumulado de la tienda hasta esa venta','Una sola fila por tienda con su porcentaje'],'Sin ORDER BY dentro de OVER, la suma abarca toda la partición. Cada venta conserva su fila.'],
['15.06','Quieres las dos ventas más altas de cada tienda. ¿Por qué hace falta una subconsulta o un `WITH`?',['Porque WHERE se evalúa antes que las funciones de ventana','Porque `ROW_NUMBER` solo funciona en tablas temporales','Porque `PARTITION BY` no admite más de un grupo por consulta','Porque LIMIT no se puede usar con ORDER BY'],'Primero se numera dentro y después se filtra fuera con `WHERE n <= 2`.'],
['15.07','Una transferencia resta en una cuenta, se corta la luz y al volver la resta no aparece. ¿Qué propiedad ha actuado?',['Atomicidad','Aislamiento','Durabilidad','Disponibilidad'],'La transacción no llegó a confirmarse y se deshace entera. La durabilidad protege lo que sí se confirmó.'],
['15.07','Una transacción lee un saldo, otra lo cambia y confirma, y la primera lo vuelve a leer y ve otro valor. ¿Qué ha ocurrido?',['Una lectura no repetible','Una lectura sucia','Una actualización perdida','Un interbloqueo'],'El valor nuevo estaba confirmado, así que no es sucia. En lectura repetible, la primera vería siempre el mismo saldo.'],
['15.08','Una tabla de eventos recibe 10.000 inserciones por segundo y tiene 9 índices, de los que se usan 2. ¿Qué mejora más las inserciones?',['Quitar los índices que no se usan','Añadir uno que cubra todas las columnas','Convertir los índices en únicos','Ordenar la tabla cada hora'],'Cada inserción actualiza todos los índices. Los que nadie consulta solo cuestan.'],
['15.08','Hay un índice sobre (apellido, nombre). ¿Qué consulta lo aprovecha peor?',['`WHERE nombre = \'Ana\'`','`WHERE apellido = \'Gil\'`','`WHERE apellido = \'Gil\' AND nombre = \'Ana\'`','`WHERE apellido LIKE \'Gi%\'`'],'Está ordenado por apellido, como una guía telefónica. Buscar solo por el segundo campo obliga a recorrerlo entero.'],
['15.09','Una tabla con pocas filas ocupa 40 GB tras meses de actualizaciones constantes. ¿Qué explica el tamaño?',['Versiones muertas que VACUUM no ha podido limpiar','Copias de seguridad guardadas dentro de la tabla','Permisos repetidos en cada fila','Los registros de WAL mezclados con los datos'],'Una transacción abierta durante horas impide limpiar las versiones que aún podría ver. Conviene vigilar las transacciones largas.'],
['15.09','PostgreSQL usa un proceso por conexión y tu servicio abre 3.000. ¿Qué se coloca delante?',['Un agrupador de conexiones como PgBouncer','Una réplica para cada conexión','Un índice por cada servicio','Un rol distinto por conexión'],'Reparte unas pocas conexiones reales entre muchos clientes, que casi siempre están esperando.'],
['15.10','Una tienda guarda cada pedido con sus líneas en un documento. ¿Qué consulta se vuelve incómoda?',['Unidades vendidas de un producto en todos los pedidos','Mostrar un pedido completo','Guardar un pedido nuevo','Leer las líneas de un pedido'],'El documento agrupa lo que se lee junto. Mirar a través de todos los documentos va contra ese diseño.'],
['15.10','¿Qué dato encaja mejor en un almacén clave-valor como Redis?',['Sesiones de usuario que caducan','Facturas con sus relaciones','Amigos de amigos a tres saltos','Informes con filtros variables'],'Se busca siempre por una clave conocida y la caducidad viene incluida.']
],
problemas:[
{f:'15.05',p:'La tabla `venta` tiene los importes 10, 20, nulo, 30 y nulo. ¿Cuánto da `AVG(importe)`?',r:20,sol:'Las funciones de agregado ignoran los nulos: 60 / 3 = 20.',py:'import sqlite3\nc=sqlite3.connect(":memory:")\nc.execute("create table v(i)")\nc.executemany("insert into v values(?)",[(10,),(20,),(None,),(30,),(None,)])\nprint(c.execute("select avg(i) from v").fetchone()[0])'},
{f:'15.05',p:['Un producto aparece en `linea` con unidades 2, 3 y 5, y en `foto` con 4 filas. ¿Qué suma da esta consulta para ese producto?',{codigo:'SELECT SUM(l.unidades) FROM linea l\nJOIN foto f ON f.producto_id = l.producto_id'}],r:40,sol:'Cada línea se repite 4 veces, una por foto: 10 · 4 = 40.',py:'print((2+3+5)*4)'},
{f:'15.08',p:'Un árbol B guarda 200 claves por página. ¿Cuántos niveles hacen falta como mínimo para llegar a 5 millones de filas, si cada nivel multiplica por 200?',r:3,u:'niveles',sol:'200^{2} = 40.000 no llega y 200^{3} = 8 millones sí.',py:'n=1\nwhile 200**n<5e6:n+=1\nprint(n)'},
{f:'15.04',p:['La tabla `t` tiene en la columna `n` los valores 1, 2, 3, nulo, 5. ¿Cuántas filas devuelve?',{codigo:'SELECT * FROM t WHERE n <> 3'}],r:3,u:'filas',sol:'1, 2 y 5. La comparación con el nulo no es verdadera y esa fila se queda fuera.',py:'import sqlite3\nc=sqlite3.connect(":memory:")\nc.execute("create table t(n)")\nc.executemany("insert into t values(?)",[(1,),(2,),(3,),(None,),(5,)])\nprint(len(c.execute("select * from t where n<>3").fetchall()))'},
{f:'15.08',p:'Un plan une por bucle anidado 5.000 filas con una tabla en la que cada búsqueda por índice lee 4 páginas. ¿Cuántas páginas lee en la tabla interior?',r:20000,u:'páginas',sol:'5.000 · 4 = 20.000.',py:'print(5000*4)'},
{f:'15.06',p:['La tabla tiene días 1 a 5 con importes 10, 20, 60, 40 y 50. ¿Qué valor da la media móvil el día 4?',{codigo:'AVG(importe) OVER (ORDER BY dia\n  ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)'}],r:40,sol:'Entran los días 2, 3 y 4: (20 + 60 + 40) / 3 = 40.',py:'print((20+60+40)/3)'}
],
programas:[
{ficha:'15.05',t:'Una unión por tabla hash',p:['Las tablas son listas de diccionarios. Escribe `unir(a, b, clave, izquierda=False)`, que devuelve las filas combinadas de `a` y `b` que coinciden en `clave`, en el orden de `a` y después en el de `b`.','Si `izquierda` es verdadero, las filas de `a` sin pareja también salen, tal como están.'],plantilla:String.raw`def unir(a, b, clave, izquierda=False):
    return a

C = [{"id": 1, "nombre": "Ana"}, {"id": 2, "nombre": "Leo"}]
P = [{"id": 1, "km": 5}, {"id": 1, "km": 8}, {"id": 3, "km": 9}]
`,solucion:String.raw`def unir(a, b, clave, izquierda=False):
    indice = {}
    for fila in b:
        indice.setdefault(fila[clave], []).append(fila)
    salida = []
    for fila in a:
        parejas = indice.get(fila[clave], [])
        for otra in parejas:
            nueva = dict(fila)
            nueva.update(otra)
            salida.append(nueva)
        if izquierda and not parejas:
            salida.append(dict(fila))
    return salida

C = [{"id": 1, "nombre": "Ana"}, {"id": 2, "nombre": "Leo"}]
P = [{"id": 1, "km": 5}, {"id": 1, "km": 8}, {"id": 3, "km": 9}]
`,casos:[['[f["km"] for f in unir(C, P, "id")]','[5, 8]'],['len(unir(C, P, "id", True))','3'],['unir(C, P, "id")[0]','{"id": 1, "nombre": "Ana", "km": 5}'],['unir(C, [], "id")','[]'],['unir([], P, "id", True)','[]'],['unir(C, P, "id", True)[2]','{"id": 2, "nombre": "Leo"}']],comentario:'El índice se construye una vez y cada fila de `a` encuentra sus parejas sin recorrer `b`. El coste es la suma de los tamaños, y no su producto.'},
{ficha:'15.07',t:'Transacciones con vuelta atrás',p:['Escribe `transferir(cuentas, movimientos)`. `cuentas` es un diccionario de saldos y `movimientos` una lista de tuplas (origen, destino, importe).','Se aplican todos o ninguno. Si una cuenta no existe, el importe no es positivo o un saldo queda negativo en algún momento, devuelve las cuentas originales. No modifiques nunca el diccionario recibido.'],plantilla:String.raw`def transferir(cuentas, movimientos):
    return {}

B = {"a": 100, "b": 50}
`,solucion:String.raw`def transferir(cuentas, movimientos):
    copia = dict(cuentas)
    for origen, destino, importe in movimientos:
        if origen not in copia or destino not in copia or importe <= 0:
            return cuentas
        if copia[origen] < importe:
            return cuentas
        copia[origen] -= importe
        copia[destino] += importe
    return copia

B = {"a": 100, "b": 50}
`,casos:[['transferir(B, [("a", "b", 30)])','{"a": 70, "b": 80}'],['transferir(B, [("a", "b", 30), ("b", "a", 500)])','{"a": 100, "b": 50}'],['transferir(B, [("a", "z", 10)])','{"a": 100, "b": 50}'],['transferir(B, [("b", "a", 50), ("a", "b", 150)])','{"a": 0, "b": 150}'],['transferir(B, [])','{"a": 100, "b": 50}'],['transferir(B, [("a", "b", -5)])','{"a": 100, "b": 50}']],comentario:'Se trabaja sobre una copia y solo se entrega si todo ha ido bien. Una base de datos consigue lo mismo con un diario de cambios.'}
]})
