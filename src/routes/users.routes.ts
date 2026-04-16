import { Router } from 'express';
import { getMe, getAllUsers, changeUserRole } from '../controllers/users.controller';
import { isAuth } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

router.get('/me', isAuth, getMe);
// ADMIN ONLY
router.get('/', isAuth, requireRole(['ADMIN']), getAllUsers);
router.put('/:id/role', isAuth, requireRole(['ADMIN']), changeUserRole);

export default router;