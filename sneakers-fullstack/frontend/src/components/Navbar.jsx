import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../config/supabaseClient';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/disenos">Sneakers Custom</Link>
        <div className="navbar-nav me-auto">
          <Link className="nav-link" to="/disenos">Diseños</Link>
          <Link className="nav-link" to="/pedidos">Pedidos</Link>
        </div>
        <button onClick={handleLogout} className="btn btn-outline-light btn-sm">
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
}