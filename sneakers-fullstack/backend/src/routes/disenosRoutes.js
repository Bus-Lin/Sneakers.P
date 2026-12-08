import { Router } from 'express';
import {
  getDisenos,
  getDisenoById,
  createDiseno,
  updateDiseno,
  deleteDiseno
} from '../controllers/disenosController.js';

const router = Router();

router.get('/', getDisenos);
router.get('/:id', getDisenoById);
router.post('/', createDiseno);
router.put('/:id', updateDiseno);
import { verificarAdmin } from '../middlewares/roleMiddleware.js';
router.delete('/:id', verificarAdmin, deleteDiseno); 

export default router;