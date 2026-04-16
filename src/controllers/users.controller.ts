import { Request, Response } from 'express';
import prisma from '../db/prisma';

export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { 
        id: true, 
        email: true, 
        name: true, 
        role: true, 
        createdAt: true 
      } 
    });

    if (!user) {
      res.status(404).json({ error: 'Користувача не знайдено' });
      return;
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Помилка сервера' });
  }
};