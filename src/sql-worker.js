self.onmessage=async({data})=>{
  let db
  try{
    const SQL=await initSqlJs()
    db=new SQL.Database()
    db.run(`PRAGMA foreign_keys=ON;
      CREATE TABLE ciclistas(id INTEGER PRIMARY KEY, nombre TEXT NOT NULL);
      CREATE TABLE rutas(id INTEGER PRIMARY KEY, ciclista_id INTEGER NOT NULL REFERENCES ciclistas(id), km INTEGER NOT NULL CHECK(km>=0));
      INSERT INTO ciclistas VALUES(1,'Ana'),(2,'Leo'),(3,'Sol');
      INSERT INTO rutas VALUES(1,1,20),(2,2,30),(3,1,35),(4,2,42);`)
    const lines=[]
    let count=0
    for(const stmt of db.iterateStatements(data)){
      const names=stmt.getColumnNames()
      if(names.length)lines.push(names.join(' | '))
      let rows=0
      while(stmt.step()){
        if(++count>100)throw Error('Máximo de 100 filas. Añade LIMIT a la consulta.')
        const row=stmt.get().map(v=>v===null?'NULL':String(v).slice(0,200)).join(' | ')
        lines.push(row)
        rows++
      }
      if(names.length)lines.push(rows+(rows===1?' fila\n':' filas\n'))
    }
    postMessage({text:lines.join('\n')||'Sentencia ejecutada sin filas de salida.'})
  }catch(e){postMessage({text:'Error SQL · '+e.message})}
  finally{db?.close()}
}
