import { Request, Response } from 'express';
import prisma from '../db/prisma';
import { createClassSchema } from '../schemas/classes.schema';

export const createClass = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = createClassSchema.safeParse(req.body);
    if (!parsedData.success) {
      res.status(400).json({ errors: parsedData.error.flatten().fieldErrors });
      return;
    }

    const { title, description, startTime, capacity } = parsedData.data;
    const trainerId = req.user!.userId; 

    const workoutClass = await prisma.workoutClass.create({
      data: {
        title,
        description,
        startTime,
        capacity,
        trainerId
      }
    });

    res.status(201).json({ message: 'Тренування успішно створено', workoutClass });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при створенні тренування' });
  }
};

export const getClasses = async (req: Request, res: Response): Promise<void> => {
  try {
    const classes = await prisma.workoutClass.findMany({
      include: { 
        trainer: { select: { name: true } } 
      },
      orderBy: { startTime: 'asc' }
    });

    res.json(classes);
  } catch (error) {
    res.status(500).json({ error: 'Помилка при отриманні розкладу' });
  }
};

export const deleteClass = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = req.params.id as string;
    await prisma.workoutClass.delete({ where: { id } });
    res.json({ message: 'Тренування успішно скасовано та видалено' });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при видаленні тренування' });
  }
};