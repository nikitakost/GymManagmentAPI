import { Router } from 'express';
import { createClass, getClasses } from '../controllers/classes.controller';
import { isAuth } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

router.get('/', isAuth, getClasses);
// ADMIN OR TRAINER ONLY
router.post('/', isAuth, requireRole(['ADMIN', 'TRAINER']), createClass);

export default router;