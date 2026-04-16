import { Request, Response } from 'express';
import prisma from '../db/prisma';
import { updateRoleSchema } from '../schemas/users.schema';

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

// Отримання списку всіх клієнтів (для Адміна)
export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, role: true, createdAt: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Помилка при отриманні користувачів' });
  }
};

// Зміна ролі користувача
export const changeUserRole = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = updateRoleSchema.safeParse(req.body);
    if (!parsedData.success) {
      res.status(400).json({ errors: parsedData.error.flatten().fieldErrors });
      return;
    }
    
    const id = req.params.id as string;
    const { role } = parsedData.data;

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, email: true, name: true, role: true }
    });

    res.json({ message: 'Роль успішно оновлено', user: updatedUser });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при оновленні ролі' });
  }
};