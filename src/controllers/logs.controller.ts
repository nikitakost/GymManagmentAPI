import { Request, Response } from 'express';
import prisma from '../db/prisma';
import { createLogSchema } from '../schemas/logs.schema';


export const addLog = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = createLogSchema.safeParse(req.body);
    if (!parsedData.success) {
      res.status(400).json({ errors: parsedData.error.flatten().fieldErrors });
      return;
    }

    const { weight, height } = parsedData.data;
    const userId = req.user!.userId;

    const log = await prisma.physicalLog.create({
      data: {
        userId,
        weight,
        height
      }
    });

    res.status(201).json({ message: 'Показники успішно збережено', log });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при збереженні показників' });
  }
};


export const getMyLogs = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const logs = await prisma.physicalLog.findMany({
      where: { userId },
      orderBy: { date: 'desc' } 
    });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Помилка при отриманні історії' });
  }
};

export const deleteLog = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    const userId = req.user!.userId;

    const log = await prisma.physicalLog.findUnique({ where: { id } });

    if (!log || log.userId !== userId) {
      res.status(404).json({ error: 'Запис не знайдено або він вам не належить' });
      return;
    }

    await prisma.physicalLog.delete({ where: { id } });
    res.json({ message: 'Фізичний показник успішно видалено' });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при видаленні запису' });
  }
};