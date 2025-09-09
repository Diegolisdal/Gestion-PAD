// db.js
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("vuelos.db");

// Crear tablas
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS vuelos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tipo TEXT NOT NULL,
    numero INTEGER NOT NULL,
    estado TEXT NOT NULL,
    proyecto TEXT NOT NULL,
    fecha DATE NOT NULL,
    plataforma TEXT NOT NULL,
    altura REAL,
    gsd REAL,
    superficie REAL,
    superposicion_frontal REAL,
    superposicion_lateral REAL,
    cantidad_imagenes INTEGER,
    tiempos_proceso TEXT,
    notas TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS archivos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vuelo_id INTEGER NOT NULL,
    tipo TEXT NOT NULL,
    nombre TEXT NOT NULL,
    ruta TEXT NOT NULL,
    FOREIGN KEY (vuelo_id) REFERENCES vuelos(id) ON DELETE CASCADE
  )`);

  // Insertar ejemplo si está vacío
  db.get("SELECT COUNT(*) as count FROM vuelos", (err, row) => {
    if (row.count === 0) {
      db.run(`INSERT INTO vuelos 
        (tipo, numero, estado, proyecto, fecha, plataforma, altura, gsd, superficie, superposicion_frontal, superposicion_lateral, cantidad_imagenes, tiempos_proceso, notas)
        VALUES 
        ('drone', 101, 'completo', 'Cartografía Urbana', '2023-08-15', 'WingtraOne GEN II', 120, 3.2, 120, 75, 65, 250, '4h fotogrametría, 1h mosaico', 'Sin observaciones')`);

      db.run(`INSERT INTO archivos (vuelo_id, tipo, nombre, ruta)
        VALUES 
        (1, 'pdf', 'Reporte Pix4D', 'archivos/reporte_pix4d.pdf'),
        (1, 'imagen', 'Mosaico', 'archivos/mosaico.jpg'),
        (1, 'kml', 'Área de vuelo', 'archivos/area.kml')`);
    }
  });
});

db.close();
