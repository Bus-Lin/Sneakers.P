import { useEffect, useState } from 'react';
import { apiService } from '../services/apiService';
import Navbar from '../components/Navbar';

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState([]);
  const [disenos, setDisenos] = useState([]);
  const [form, setForm] = useState({ cliente: '', diseno_id: '', talla: '', fecha: '', estado: 'pendiente' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const cargarDatos = async () => {
    try {
      const [pedidosData, disenosData] = await Promise.all([
        apiService.getPedidos(),
        apiService.getDisenos()
      ]);
      setPedidos(pedidosData);
      setDisenos(disenosData);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);

    const payload = {
      ...form,
      diseno_id: parseInt(form.diseno_id, 10),
      talla: parseFloat(form.talla)
    };

    try {
      if (editId) {
        await apiService.updatePedido(editId, payload);
        setMensaje('Pedido actualizado correctamente.');
      } else {
        await apiService.createPedido(payload);
        setMensaje('Pedido registrado correctamente.');
      }
      setForm({ cliente: '', diseno_id: '', talla: '', fecha: '', estado: 'pendiente' });
      setEditId(null);
      cargarDatos();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (p) => {
    setEditId(p.id);
    setForm({
      cliente: p.cliente,
      diseno_id: p.diseno_id,
      talla: p.talla,
      fecha: p.fecha,
      estado: p.estado
    });
  };

  const handleDelete = async (id) => {
    setError(null);
    setMensaje(null);
    try {
      await apiService.deletePedido(id);
      setMensaje('Pedido eliminado.');
      cargarDatos();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2 className="mb-3">Gestión de Pedidos Personalizados</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {mensaje && <div className="alert alert-success">{mensaje}</div>}

        <div className="card mb-4">
          <div className="card-body">
            <h5>{editId ? 'Editar Pedido' : 'Nuevo Pedido'}</h5>
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nombre del cliente"
                  value={form.cliente}
                  onChange={(e) => setForm({ ...form, cliente: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3">
                <select
                  className="form-select"
                  value={form.diseno_id}
                  onChange={(e) => setForm({ ...form, diseno_id: e.target.value })}
                  required
                >
                  <option value="">Seleccione un diseño...</option>
                  {disenos.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nombre} ({d.estado}) - ${d.precio_base}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-2">
                <input
                  type="number"
                  step="0.5"
                  className="form-control"
                  placeholder="Talla (ej. 41)"
                  value={form.talla}
                  onChange={(e) => setForm({ ...form, talla: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  type="date"
                  className="form-control"
                  value={form.fecha}
                  onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={form.estado}
                  onChange={(e) => setForm({ ...form, estado: e.target.value })}
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="en_proceso">En proceso</option>
                  <option value="entregado">Entregado</option>
                  <option value="cancelado">Cancelado</option>
                </select>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary me-2">
                  {editId ? 'Guardar Cambios' : 'Registrar Pedido'}
                </button>
                {editId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditId(null);
                      setForm({ cliente: '', diseno_id: '', talla: '', fecha: '', estado: 'pendiente' });
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Diseño</th>
              <th>Talla</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.cliente}</td>
                <td>{p.diseno_nombre} (${p.diseno_precio})</td>
                <td>{p.talla}</td>
                <td>{p.fecha}</td>
                <td><span className="badge bg-info text-dark">{p.estado}</span></td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(p)}>Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}