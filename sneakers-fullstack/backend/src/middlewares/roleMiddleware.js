export const verificarAdmin = (req, res, next) => {
  const role = req.user?.app_metadata?.role || req.user?.user_metadata?.role || 'operador';

  if (role !== 'admin') {
    return res.status(403).json({
      error: 'Acceso prohibido (403). Solo los administradores pueden eliminar registros.'
    });
  }

  next();
};