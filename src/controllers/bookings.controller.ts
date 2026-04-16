import { Request, Response } from 'express';
import prisma from '../db/prisma';
import { createBookingSchema } from '../schemas/bookings.schema';

export const createBooking = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = createBookingSchema.safeParse(req.body);
    if (!parsedData.success) {
      res.status(400).json({ errors: parsedData.error.flatten().fieldErrors });
      return;
    }

    const { classId } = parsedData.data;
    const userId = req.user!.userId;

    const workoutClass = await prisma.workoutClass.findUnique({
      where: { id: classId },
      include: {
        _count: { select: { bookings: true } }
      }
    });

    if (!workoutClass) {
      res.status(404).json({ error: 'Тренування не знайдено' });
      return;
    }

    if (workoutClass._count.bookings >= workoutClass.capacity) {
      res.status(400).json({ error: 'На жаль, усі місця на це тренування вже зайняті' });
      return;
    }

    const existingBooking = await prisma.booking.findUnique({
      where: { userId_classId: { userId, classId } }
    });

    if (existingBooking) {
      res.status(400).json({ error: 'Ви вже записані на це тренування' });
      return;
    }

    const booking = await prisma.booking.create({
      data: { userId, classId }
    });

    res.status(201).json({ message: 'Ви успішно записалися на тренування', booking });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при створенні бронювання' });
  }
};

export const getMyBookings = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const bookings = await prisma.booking.findMany({
      where: { userId },
      include: {
        workoutClass: {
          select: { title: true, startTime: true, trainer: { select: { name: true } } }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Помилка при отриманні списку бронювань' });
  }
};

export const cancelBooking = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;
    const id = req.params.id as string;

    const booking = await prisma.booking.findUnique({ where: { id } });

    if (!booking || booking.userId !== userId) {
      res.status(404).json({ error: 'Бронювання не знайдено або воно вам не належить' });
      return;
    }

    await prisma.booking.delete({ where: { id } });

    res.json({ message: 'Бронювання успішно скасовано' });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при скасуванні бронювання' });
  }
};