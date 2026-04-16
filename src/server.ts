import express, { Request, Response } from 'express';
import 'dotenv/config';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/users.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/auth', authRoutes); 
app.use('/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});