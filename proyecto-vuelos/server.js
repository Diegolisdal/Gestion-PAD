// server.js
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// Conexión SQLite
const db = new sqlite3.Database("vuelos.db");

// Crear tabla si no existe
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS vuelos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    proyecto TEXT,
    numero_proyecto TEXT,
    operadores TEXT,
    fecha_vuelo TEXT,
    mes_procesamiento TEXT,
    zona TEXT,
    sensor TEXT,
    focal_mm REAL,
    gsd REAL,
    altura_ft REAL,
    altura_m REAL,
    escala_foto TEXT,
    superposicion_long REAL,
    superposicion_lat REAL,
    fotos INTEGER,
    corridas INTEGER,
    superficie_ha REAL,
    superficie_km2 REAL,
    cota_promedio REAL,
    paf INTEGER,
    sistema_coord TEXT,
    epsg TEXT,
    aeronave TEXT,
    rumbo TEXT,
    software TEXT,
    observaciones TEXT,
    reporte0 TEXT,
    reporte2 TEXT,
    aerotriangulacion TEXT,
    procesos TEXT,
    kmz TEXT,
    mosaico TEXT,
    estado TEXT
  )`);
});

// =======================
// API ENDPOINTS
// =======================

// Obtener todos los vuelos
app.get("/api/vuelos", (req, res) => {
  db.all("SELECT * FROM vuelos", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Obtener un vuelo por ID
app.get("/api/vuelos/:id", (req, res) => {
  db.get("SELECT * FROM vuelos WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// Crear un vuelo
app.post("/api/vuelos", (req, res) => {
  const v = req.body;
  const sql = `INSERT INTO vuelos (
    proyecto, numero_proyecto, operadores, fecha_vuelo, mes_procesamiento, zona, sensor, focal_mm, gsd,
    altura_ft, altura_m, escala_foto, superposicion_long, superposicion_lat, fotos, corridas,
    superficie_ha, superficie_km2, cota_promedio, paf, sistema_coord, epsg, aeronave, rumbo, software,
    observaciones, reporte0, reporte2, aerotriangulacion, procesos, kmz, mosaico, estado
  ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;

  const params = [
    v.proyecto, v.numero_proyecto, v.operadores, v.fecha_vuelo, v.mes_procesamiento, v.zona, v.sensor,
    v.focal_mm, v.gsd, v.altura_ft, v.altura_m, v.escala_foto, v.superposicion_long, v.superposicion_lat,
    v.fotos, v.corridas, v.superficie_ha, v.superficie_km2, v.cota_promedio, v.paf, v.sistema_coord,
    v.epsg, v.aeronave, v.rumbo, v.software, v.observaciones, v.reporte0, v.reporte2, v.aerotriangulacion,
    v.procesos, v.kmz, v.mosaico, v.estado
  ];

  db.run(sql, params, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// Actualizar vuelo
app.put("/api/vuelos/:id", (req, res) => {
  const v = req.body;
  const sql = `UPDATE vuelos SET
    proyecto=?, numero_proyecto=?, operadores=?, fecha_vuelo=?, mes_procesamiento=?, zona=?, sensor=?, focal_mm=?, gsd=?,
    altura_ft=?, altura_m=?, escala_foto=?, superposicion_long=?, superposicion_lat=?, fotos=?, corridas=?,
    superficie_ha=?, superficie_km2=?, cota_promedio=?, paf=?, sistema_coord=?, epsg=?, aeronave=?, rumbo=?, software=?,
    observaciones=?, reporte0=?, reporte2=?, aerotriangulacion=?, procesos=?, kmz=?, mosaico=?, estado=?
    WHERE id=?`;

  const params = [
    v.proyecto, v.numero_proyecto, v.operadores, v.fecha_vuelo, v.mes_procesamiento, v.zona, v.sensor,
    v.focal_mm, v.gsd, v.altura_ft, v.altura_m, v.escala_foto, v.superposicion_long, v.superposicion_lat,
    v.fotos, v.corridas, v.superficie_ha, v.superficie_km2, v.cota_promedio, v.paf, v.sistema_coord,
    v.epsg, v.aeronave, v.rumbo, v.software, v.observaciones, v.reporte0, v.reporte2, v.aerotriangulacion,
    v.procesos, v.kmz, v.mosaico, v.estado, req.params.id
  ];

  db.run(sql, params, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// Eliminar vuelo
app.delete("/api/vuelos/:id", (req, res) => {
  db.run("DELETE FROM vuelos WHERE id=?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

// =======================
// Iniciar servidor
// =======================
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
