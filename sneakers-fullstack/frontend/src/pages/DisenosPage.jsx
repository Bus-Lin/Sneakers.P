import { useEffect, useState } from 'react';
import { apiService } from '../services/apiService';
import Navbar from '../components/Navbar';

export default function DisenosPage() {
  const [disenos, setDisenos] = useState([]);
  const [form, setForm] = useState({ nombre: '', estilo: '', colores: '', precio_base: '', estado: 'activo' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const cargarDisenos = async () => {
    try {
      const data = await apiService.getDisenos();
      setDisenos(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    cargarDisenos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);

    const payload = {
      ...form,
      precio_base: parseFloat(form.precio_base)
    };

    try {
      if (editId) {
        await apiService.updateDiseno(editId, payload);
        setMensaje('Diseño actualizado correctamente.');
      } else {
        await apiService.createDiseno(payload);
        setMensaje('Diseño creado correctamente.');
      }
      setForm({ nombre: '', estilo: '', colores: '', precio_base: '', estado: 'activo' });
      setEditId(null);
      cargarDisenos();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (diseno) => {
    setEditId(diseno.id);
    setForm({
      nombre: diseno.nombre,
      estilo: diseno.estilo,
      colores: diseno.colores,
      precio_base: diseno.precio_base,
      estado: diseno.estado
    });
  };

  const handleDelete = async (id) => {
    setError(null);
    setMensaje(null);
    try {
      await apiService.deleteDiseno(id);
      setMensaje('Diseño eliminado.');
      cargarDisenos();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2 className="mb-3">Catálogo de Diseños</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {mensaje && <div className="alert alert-success">{mensaje}</div>}

        <div className="card mb-4">
          <div className="card-body">
            <h5>{editId ? 'Editar Diseño' : 'Nuevo Diseño'}</h5>
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nombre (ej. Air Kintsugi)"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Estilo"
                  value={form.estilo}
                  onChange={(e) => setForm({ ...form, estilo: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Colores"
                  value={form.colores}
                  onChange={(e) => setForm({ ...form, colores: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  type="number"
                  step="0.01"
                  className="form-control"
                  placeholder="Precio base"
                  value={form.precio_base}
                  onChange={(e) => setForm({ ...form, precio_base: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={form.estado}
                  onChange={(e) => setForm({ ...form, estado: e.target.value })}
                >
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                </select>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary me-2">
                  {editId ? 'Guardar Cambios' : 'Agregar Diseño'}
                </button>
                {editId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setEditId(null);
                      setForm({ nombre: '', estilo: '', colores: '', precio_base: '', estado: 'activo' });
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
              <th>Nombre</th>
              <th>Estilo</th>
              <th>Colores</th>
              <th>Precio Base</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {disenos.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.nombre}</td>
                <td>{d.estilo}</td>
                <td>{d.colores}</td>
                <td>${d.precio_base.toFixed(2)}</td>
                <td>
                  <span className={`badge ${d.estado === 'activo' ? 'bg-success' : 'bg-secondary'}`}>
                    {d.estado}
                  </span>
                </td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(d)}>Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(d.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}