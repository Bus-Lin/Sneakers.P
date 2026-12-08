import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import UpdatePasswordPage from './pages/UpdatePasswordPage';
import DisenosPage from './pages/DisenosPage';
import PedidosPage from './pages/PedidosPage';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/update-password" element={<UpdatePasswordPage />} />
        <Route
          path="/disenos"
          element={
            <ProtectedRoute>
              <DisenosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pedidos"
          element={
            <ProtectedRoute>
              <PedidosPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/disenos" replace />} />
      </Routes>
    </BrowserRouter>
  );
}