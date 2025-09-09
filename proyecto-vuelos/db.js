// db.js
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("vuelos.db");

db.serialize(() => {
  // Crear tabla de vuelos
  db.run(`CREATE TABLE IF NOT EXISTS vuelos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tipo TEXT NOT NULL,              -- 'drone' | 'avion'
    numero INTEGER NOT NULL,
    estado TEXT NOT NULL,            -- completo | incompleto | cancelado | procesando
    proyecto TEXT NOT NULL,
    fecha DATE NOT NULL,
    plataforma TEXT NOT NULL,        -- Ej: WingtraOne GEN II, eBee X, DJI
    altura REAL,
    gsd REAL,
    superficie REAL,
    superposicion_frontal REAL,
    superposicion_lateral REAL,
    cantidad_imagenes INTEGER,
    tiempos_proceso TEXT,
    notas TEXT
  )`);

  // Crear tabla de archivos
  db.run(`CREATE TABLE IF NOT EXISTS archivos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vuelo_id INTEGER NOT NULL,
    tipo TEXT NOT NULL,              -- 'pdf' | 'imagen' | 'kml' | 'kmz' | 'otro'
    nombre TEXT NOT NULL,
    ruta TEXT NOT NULL,
    FOREIGN KEY (vuelo_id) REFERENCES vuelos(id) ON DELETE CASCADE
  )`);

  // Verificar si hay datos
  db.get("SELECT COUNT(*) as count FROM vuelos", (err, row) => {
    if (err) {
      console.error("Error al verificar datos:", err.message);
      db.close();
      return;
    }

    if (row.count === 0) {
      console.log("Base vacía, insertando datos de ejemplo...");

      db.run(
        `INSERT INTO vuelos 
        (tipo, numero, estado, proyecto, fecha, plataforma, altura, gsd, superficie, superposicion_frontal, superposicion_lateral, cantidad_imagenes, tiempos_proceso, notas)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          "drone",
          101,
          "completo",
          "Cartografía Urbana",
          "2023-08-15",
          "WingtraOne GEN II",
          120,
          3.2,
          120,
          75,
          65,
          250,
          "4h fotogrametría, 1h mosaico",
          "Sin observaciones",
        ],
        function (err) {
          if (err) {
            console.error("Error al insertar vuelo:", err.message);
          } else {
            const vueloId = this.lastID;

            db.run(
              `INSERT INTO archivos (vuelo_id, tipo, nombre, ruta) VALUES (?, ?, ?, ?)`,
              [vueloId, "pdf", "Reporte Pix4D", "archivos/reporte_pix4d.pdf"]
            );
            db.run(
              `INSERT INTO archivos (vuelo_id, tipo, nombre, ruta) VALUES (?, ?, ?, ?)`,
              [vueloId, "imagen", "Mosaico", "archivos/mosaico.jpg"]
            );
            db.run(
              `INSERT INTO archivos (vuelo_id, tipo, nombre, ruta) VALUES (?, ?, ?, ?)`,
              [vueloId, "kml", "Área de vuelo", "archivos/area.kml"],
              () => {
                console.log("Datos de ejemplo insertados correctamente ✅");
                db.close();
              }
            );
          }
        }
      );
    } else {
      console.log("La base ya tiene datos, no se insertó nada.");
      db.close();
    }
  });
});
