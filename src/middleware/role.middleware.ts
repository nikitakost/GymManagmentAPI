import { Request, Response, NextFunction } from 'express';


export const requireRole = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const userRole = req.user?.role;

    if (!userRole || !allowedRoles.includes(userRole)) {
      res.status(403).json({ error: 'Недостатньо прав для виконання цієї дії' });
      return;
    }
    next();
  };
};