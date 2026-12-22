import { Request, Response, NextFunction } from 'express';

export const protect = (_req: Request, _res: Response, next: NextFunction) => {
  next();
};
