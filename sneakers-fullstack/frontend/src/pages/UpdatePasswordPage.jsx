import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../config/supabaseClient';

export default function UpdatePasswordPage() {
  const [newPassword, setNewPassword] = useState('');
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setMensaje('Contraseña actualizada correctamente. Redirigiendo...');
      setTimeout(() => navigate('/disenos'), 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '420px' }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h4 className="mb-3">Nueva Contraseña</h4>
          {error && <div className="alert alert-danger">{error}</div>}
          {mensaje && <div className="alert alert-success">{mensaje}</div>}
          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label">Ingresa tu nueva contraseña</label>
              <input
                type="password"
                className="form-control"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>
            <button type="submit" className="btn btn-success w-100">Guardar Contraseña</button>
          </form>
        </div>
      </div>
    </div>
  );
}