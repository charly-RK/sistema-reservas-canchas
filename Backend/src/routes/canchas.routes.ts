import { Router } from 'express';
import { CanchasController } from '../controllers/canchas.controller';
import { authMiddleware, requireRole } from '../middleware/auth.middleware';

const router = Router();
const canchasController = new CanchasController();

router.get('/', (req, res) => canchasController.getAll(req, res));
router.get('/:id', (req, res) => canchasController.getById(req, res));

// Protected routes (Admin only for court modification)
router.post('/', authMiddleware, requireRole(['ADMIN']), (req, res) => canchasController.create(req, res));
router.put('/:id', authMiddleware, requireRole(['ADMIN']), (req, res) => canchasController.update(req, res));
router.delete('/:id', authMiddleware, requireRole(['ADMIN']), (req, res) => canchasController.delete(req, res));

export default router;
