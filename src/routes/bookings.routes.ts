import { Router } from 'express';
import { createBooking, getMyBookings, cancelBooking } from '../controllers/bookings.controller';
import { isAuth } from '../middleware/auth.middleware';

const router = Router();

router.use(isAuth); 

router.post('/', createBooking);
router.get('/me', getMyBookings);
router.delete('/:id', cancelBooking);

export default router;