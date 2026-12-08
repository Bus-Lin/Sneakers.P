import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export const verificarToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    //Verificar que exista el header con formato "Bearer <token>"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Acceso denegado. Token de autenticación no proporcionado o formato inválido.'
      });
    }

    const token = authHeader.split(' ')[1];

    // 2. Validar el token directamente con Supabase Auth
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      return res.status(401).json({
        error: 'Token inválido o expirado. Inicie sesión nuevamente.'
      });
    }

    // 3. Adjuntar los datos del usuario autenticado a la petición y continuar
    req.user = data.user;
    next();
  } catch (err) {
    return res.status(500).json({ error: 'Error interno al validar credenciales', detalle: err.message });
  }
};