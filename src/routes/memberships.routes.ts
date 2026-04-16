import { Router } from 'express';
import { issueMembership, getMyMembership } from '../controllers/memberships.controller';
import { isAuth } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

router.use(isAuth); 

router.get('/me', getMyMembership);
// ADMIN ONLY
router.post('/', requireRole(['ADMIN']), issueMembership);

export default router;