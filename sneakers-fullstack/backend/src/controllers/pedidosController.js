import { getDB } from '../config/db.js';

export const getPedidos = async (req, res) => {
  try {
    const db = await getDB();
    // JOIN para incluir los datos del diseño relacionado en cada pedido
    const pedidos = await db.all(`
      SELECT 
        p.id, p.cliente, p.diseno_id, p.talla, p.fecha, p.estado,
        d.nombre AS diseno_nombre, d.precio_base AS diseno_precio
      FROM pedidos p
      INNER JOIN disenos d ON p.diseno_id = d.id
      ORDER BY p.id DESC
    `);
    res.status(200).json(pedidos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los pedidos', detalle: error.message });
  }
};

export const getPedidoById = async (req, res) => {
  try {
    const db = await getDB();
    const pedido = await db.get(`
      SELECT 
        p.id, p.cliente, p.diseno_id, p.talla, p.fecha, p.estado,
        d.nombre AS diseno_nombre, d.precio_base AS diseno_precio
      FROM pedidos p
      INNER JOIN disenos d ON p.diseno_id = d.id
      WHERE p.id = ?
    `, [req.params.id]);

    if (!pedido) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    res.status(200).json(pedido);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar el pedido', detalle: error.message });
  }
};

export const createPedido = async (req, res) => {
  try {
    const { cliente, diseno_id, talla, fecha, estado = 'pendiente' } = req.body;

    if (!cliente || !diseno_id || !talla || !fecha) {
      return res.status(400).json({ error: 'Los campos cliente, diseno_id, talla y fecha son obligatorios' });
    }

    if (typeof talla !== 'number' || talla <= 0) {
      return res.status(400).json({ error: 'La talla debe ser un número válido mayor a 0' });
    }

    const estadosValidos = ['pendiente', 'en_proceso', 'entregado', 'cancelado'];
    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({ error: `Estado inválido. Valores permitidos: ${estadosValidos.join(', ')}` });
    }

    const db = await getDB();

    // Regla de negocio: Verificar que el diseño exista y esté ACTIVO
    const diseno = await db.get('SELECT * FROM disenos WHERE id = ?', [diseno_id]);
    if (!diseno) {
      return res.status(404).json({ error: 'El diseño seleccionado no existe' });
    }
    if (diseno.estado !== 'activo') {
      return res.status(400).json({ error: 'No se pueden registrar pedidos asociados a un diseño inactivo' });
    }

    const result = await db.run(
      'INSERT INTO pedidos (cliente, diseno_id, talla, fecha, estado) VALUES (?, ?, ?, ?, ?)',
      [cliente.trim(), diseno_id, talla, fecha, estado]
    );

    const nuevoPedido = await db.get('SELECT * FROM pedidos WHERE id = ?', [result.lastID]);
    res.status(201).json(nuevoPedido);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el pedido', detalle: error.message });
  }
};

export const updatePedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { cliente, diseno_id, talla, fecha, estado } = req.body;
    const db = await getDB();

    const existente = await db.get('SELECT * FROM pedidos WHERE id = ?', [id]);
    if (!existente) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    // Si intentan cambiar el diseño del pedido, volver a validar que el nuevo diseño esté activo
    if (diseno_id !== undefined && diseno_id !== existente.diseno_id) {
      const diseno = await db.get('SELECT * FROM disenos WHERE id = ?', [diseno_id]);
      if (!diseno) {
        return res.status(404).json({ error: 'El nuevo diseño seleccionado no existe' });
      }
      if (diseno.estado !== 'activo') {
        return res.status(400).json({ error: 'No se puede asignar un diseño inactivo al pedido' });
      }
    }

    if (talla !== undefined && (typeof talla !== 'number' || talla <= 0)) {
      return res.status(400).json({ error: 'La talla debe ser un número válido mayor a 0' });
    }

    const estadosValidos = ['pendiente', 'en_proceso', 'entregado', 'cancelado'];
    if (estado !== undefined && !estadosValidos.includes(estado)) {
      return res.status(400).json({ error: `Estado inválido. Valores permitidos: ${estadosValidos.join(', ')}` });
    }

    await db.run(
      `UPDATE pedidos 
       SET cliente = ?, diseno_id = ?, talla = ?, fecha = ?, estado = ? 
       WHERE id = ?`,
      [
        cliente ? cliente.trim() : existente.cliente,
        diseno_id !== undefined ? diseno_id : existente.diseno_id,
        talla !== undefined ? talla : existente.talla,
        fecha || existente.fecha,
        estado || existente.estado,
        id
      ]
    );

    const actualizado = await db.get('SELECT * FROM pedidos WHERE id = ?', [id]);
    res.status(200).json(actualizado);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el pedido', detalle: error.message });
  }
};

export const deletePedido = async (req, res) => {
  try {
    const { id } = req.params;
    const db = await getDB();

    const existente = await db.get('SELECT * FROM pedidos WHERE id = ?', [id]);
    if (!existente) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }

    await db.run('DELETE FROM pedidos WHERE id = ?', [id]);
    res.status(200).json({ mensaje: 'Pedido eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el pedido', detalle: error.message });
  }
};