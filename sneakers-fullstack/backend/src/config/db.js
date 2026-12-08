import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import dotenv from 'dotenv';

dotenv.config();

let dbInstance = null;

export async function getDB() {
  if (dbInstance) return dbInstance;

  dbInstance = await open({
    filename: process.env.DB_PATH || './database.sqlite',
    driver: sqlite3.Database
  });

  // Activa las llaves foráneas en SQLite para garantizar integridad referencial
  await dbInstance.exec('PRAGMA foreign_keys = ON;');

  // Tabla Padre: Diseños de calzado
  await dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS disenos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      estilo TEXT NOT NULL,
      colores TEXT NOT NULL,
      precio_base REAL NOT NULL CHECK(precio_base > 0),
      estado TEXT NOT NULL DEFAULT 'activo' CHECK(estado IN ('activo', 'inactivo'))
    );
  `);

  // Tabla Hija: Pedidos de personalización
  await dbInstance.exec(`
    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cliente TEXT NOT NULL,
      diseno_id INTEGER NOT NULL,
      talla REAL NOT NULL CHECK(talla > 0),
      fecha TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'pendiente' CHECK(estado IN ('pendiente', 'en_proceso', 'entregado', 'cancelado')),
      FOREIGN KEY (diseno_id) REFERENCES disenos(id) ON DELETE RESTRICT
    );
  `);

  // Datos de prueba iniciales (solo si la tabla está vacía)
  const count = await dbInstance.get('SELECT COUNT(*) as total FROM disenos');
  if (count.total === 0) {
    await dbInstance.run(
      `INSERT INTO disenos (nombre, estilo, colores, precio_base, estado) VALUES 
      ('Air Retro Kintsugi', 'Urbano', 'Negro, Blanco, Dorado', 180.00, 'activo'),
      ('Runner Cyber Neon', 'Deportivo', 'Gris, Verde Neón', 150.50, 'activo'),
      ('Classic High Obsidian', 'Bota', 'Negro Mate', 210.00, 'inactivo')`
    );
    console.log('Datos semilla insertados en la base de datos.');
  }

  return dbInstance;
}