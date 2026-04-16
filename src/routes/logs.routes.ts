import { Router } from 'express';
import { addLog, getMyLogs, deleteLog } from '../controllers/logs.controller';
import { isAuth } from '../middleware/auth.middleware';

const router = Router();

router.use(isAuth); 

router.post('/', addLog);
router.get('/', getMyLogs);
router.delete('/:id', deleteLog);

export default router;