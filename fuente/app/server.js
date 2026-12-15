const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3000;

const dbConfig = {
  host: process.env.DB_HOST || 'bd',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'operador',
  password: process.env.DB_PASSWORD || 'op2026',
  database: process.env.DB_NAME || 'inventario_db'
};

app.get('/health', (req, res) => {
  res.status(200).json({
    estado: 'OK',
    servicio: 'web-node',
    fecha: new Date().toISOString()
  });
});

app.get('/', async (req, res) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute('SELECT id, nombre, estado FROM equipos');
    await conn.end();
    res.status(200).json({
      titulo: 'Examen Nube - Martinez & Campos (Node.js)',
      total: rows.length,
      equipos: rows
    });
  } catch (err) {
    res.status(500).json({ error: 'Error de conexion a BD', detalle: err.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
