import { Router } from 'express';
import {
  getPedidos,
  getPedidoById,
  createPedido,
  updatePedido,
  deletePedido
} from '../controllers/pedidosController.js';

const router = Router();

router.get('/', getPedidos);
router.get('/:id', getPedidoById);
router.post('/', createPedido);
router.put('/:id', updatePedido);
import { verificarAdmin } from '../middlewares/roleMiddleware.js';
router.delete('/:id', verificarAdmin, deletePedido);

export default router;