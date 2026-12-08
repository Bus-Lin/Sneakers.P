import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../config/supabaseClient';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);
    setLoading(true);

    try {
      if (isRegister) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMensaje('Cuenta creada. Si Supabase pide confirmación revisa tu correo, o inicia sesión directamente.');
        setIsRegister(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/disenos');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!email) {
      setError('Escribe tu correo electrónico arriba primero para enviarte el enlace de recuperación.');
      return;
    }
    setError(null);
    setMensaje(null);
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/update-password`
      });
      if (error) throw error;
      setMensaje('Correo de recuperación enviado. Revisa tu bandeja de entrada y haz clic en el enlace.');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '420px' }}>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h3 className="text-center mb-4">
            {isRegister ? 'Crear Cuenta' : 'Iniciar Sesión'}
          </h3>

          {error && <div className="alert alert-danger">{error}</div>}
          {mensaje && <div className="alert alert-success">{mensaje}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Correo electrónico</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-2" disabled={loading}>
              {loading ? 'Procesando...' : isRegister ? 'Registrarse' : 'Entrar'}
            </button>
          </form>

          <div className="d-flex justify-content-between mt-3">
            <button
              type="button"
              className="btn btn-link btn-sm p-0"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? 'Ya tengo cuenta' : 'Crear usuario nuevo'}
            </button>

            <button
              type="button"
              className="btn btn-link btn-sm p-0 text-secondary"
              onClick={handleResetPassword}
            >
              Olvidé mi contraseña
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}