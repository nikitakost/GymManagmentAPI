import { Router } from 'express';
import { getMe } from '../controllers/users.controller';
import { isAuth } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', isAuth, getMe);

export default router;