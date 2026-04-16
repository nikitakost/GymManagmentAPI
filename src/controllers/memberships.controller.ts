import { Request, Response } from 'express';
import prisma from '../db/prisma';
import { issueMembershipSchema } from '../schemas/memberships.schema';

// ADMIN ONLY
export const issueMembership = async (req: Request, res: Response): Promise<void> => {
  try {
    const parsedData = issueMembershipSchema.safeParse(req.body);
    if (!parsedData.success) {
      res.status(400).json({ errors: parsedData.error.flatten().fieldErrors });
      return;
    }

    const { userId, durationDays } = parsedData.data;
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + durationDays);

    const membership = await prisma.membership.create({
      data: {
        userId,
        endDate,
        isActive: true
      }
    });

    res.status(201).json({ message: 'Абонемент успішно видано', membership });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при видачі абонемента' });
  }
};


export const getMyMembership = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    const activeMemberships = await prisma.membership.findMany({
      where: { 
        userId, 
        isActive: true,
        endDate: { gt: new Date() } 
      },
      orderBy: { endDate: 'desc' }
    });

    if (activeMemberships.length === 0) {
      res.json({ message: 'У вас немає активного абонемента', memberships: [] });
      return;
    }

    res.json({ message: 'Ваш поточний абонемент', memberships: activeMemberships });
  } catch (error) {
    res.status(500).json({ error: 'Помилка при отриманні абонемента' });
  }
};