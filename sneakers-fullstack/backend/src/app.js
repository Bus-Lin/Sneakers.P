import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';
import { getDB } from './config/db.js';
import disenosRoutes from './routes/disenosRoutes.js';
import pedidosRoutes from './routes/pedidosRoutes.js';
import { verificarToken } from './middlewares/authMiddleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));
app.use(express.json());

// Documentación interactiva Swagger/OpenAPI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Ruta pública de estado
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', mensaje: 'API Sneakers operativa' });
});

// Rutas protegidas: exigen token Bearer válido
app.use('/api/disenos', verificarToken, disenosRoutes);
app.use('/api/pedidos', verificarToken, pedidosRoutes);

getDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
      console.log(`Documentación Swagger en http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('Error al iniciar la base de datos:', err);
  });