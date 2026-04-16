import express, { Request, Response } from 'express';
import 'dotenv/config';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/users.routes';
import logsRoutes from './routes/logs.routes';
import classesRoutes from './routes/classes.routes';
import bookingsRoutes from './routes/bookings.routes';
import membershipsRoutes from './routes/memberships.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/auth', authRoutes); 
app.use('/users', userRoutes);
app.use('/logs', logsRoutes);
app.use('/classes', classesRoutes);
app.use('/bookings', bookingsRoutes);
app.use('/memberships', membershipsRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});