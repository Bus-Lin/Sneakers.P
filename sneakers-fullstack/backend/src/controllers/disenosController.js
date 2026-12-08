import { getDB } from '../config/db.js';

export const getDisenos = async (req, res) => {
  try {
    const db = await getDB();
    const disenos = await db.all('SELECT * FROM disenos ORDER BY id DESC');
    res.status(200).json(disenos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los diseños', detalle: error.message });
  }
};

export const getDisenoById = async (req, res) => {
  try {
    const db = await getDB();
    const diseno = await db.get('SELECT * FROM disenos WHERE id = ?', [req.params.id]);
    if (!diseno) {
      return res.status(404).json({ error: 'Diseño no encontrado' });
    }
    res.status(200).json(diseno);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar el diseño', detalle: error.message });
  }
};

export const createDiseno = async (req, res) => {
  try {
    const { nombre, estilo, colores, precio_base, estado = 'activo' } = req.body;

    // Validación de campos obligatorios
    if (!nombre || !estilo || !colores || precio_base === undefined) {
      return res.status(400).json({ error: 'Todos los campos (nombre, estilo, colores, precio_base) son obligatorios' });
    }

    // Regla de negocio: precio positivo
    if (typeof precio_base !== 'number' || precio_base <= 0) {
      return res.status(400).json({ error: 'El precio_base debe ser un número positivo mayor a 0' });
    }

    // Validación de estado permitido
    if (!['activo', 'inactivo'].includes(estado)) {
      return res.status(400).json({ error: "El estado debe ser 'activo' o 'inactivo'" });
    }

    const db = await getDB();
    const result = await db.run(
      'INSERT INTO disenos (nombre, estilo, colores, precio_base, estado) VALUES (?, ?, ?, ?, ?)',
      [nombre.trim(), estilo.trim(), colores.trim(), precio_base, estado]
    );

    const nuevoDiseno = await db.get('SELECT * FROM disenos WHERE id = ?', [result.lastID]);
    res.status(201).json(nuevoDiseno);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el diseño', detalle: error.message });
  }
};

export const updateDiseno = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, estilo, colores, precio_base, estado } = req.body;
    const db = await getDB();

    const existente = await db.get('SELECT * FROM disenos WHERE id = ?', [id]);
    if (!existente) {
      return res.status(404).json({ error: 'Diseño no encontrado' });
    }

    if (precio_base !== undefined && (typeof precio_base !== 'number' || precio_base <= 0)) {
      return res.status(400).json({ error: 'El precio_base debe ser un número positivo mayor a 0' });
    }

    if (estado !== undefined && !['activo', 'inactivo'].includes(estado)) {
      return res.status(400).json({ error: "El estado debe ser 'activo' o 'inactivo'" });
    }

    await db.run(
      `UPDATE disenos 
       SET nombre = ?, estilo = ?, colores = ?, precio_base = ?, estado = ? 
       WHERE id = ?`,
      [
        nombre ? nombre.trim() : existente.nombre,
        estilo ? estilo.trim() : existente.estilo,
        colores ? colores.trim() : existente.colores,
        precio_base !== undefined ? precio_base : existente.precio_base,
        estado || existente.estado,
        id
      ]
    );

    const actualizado = await db.get('SELECT * FROM disenos WHERE id = ?', [id]);
    res.status(200).json(actualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el diseño', detalle: error.message });
  }
};

export const deleteDiseno = async (req, res) => {
  try {
    const { id } = req.params;
    const db = await getDB();

    const existente = await db.get('SELECT * FROM disenos WHERE id = ?', [id]);
    if (!existente) {
      return res.status(404).json({ error: 'Diseño no encontrado' });
    }

    await db.run('DELETE FROM disenos WHERE id = ?', [id]);
    res.status(200).json({ mensaje: 'Diseño eliminado correctamente' });
  } catch (error) {
    // Si tiene pedidos asociados, SQLite bloquea el borrado por ON DELETE RESTRICT
    if (error.message.includes('FOREIGN KEY constraint failed')) {
      return res.status(409).json({
        error: 'No se puede eliminar el diseño porque tiene pedidos asociados. Cámbielo a estado inactivo.'
      });
    }
    res.status(500).json({ error: 'Error al eliminar el diseño', detalle: error.message });
  }
};