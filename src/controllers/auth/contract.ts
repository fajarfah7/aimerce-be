import { Request, Response } from 'express';

export interface AuthController {
    register(req: Request, res: Response): void;
    login(req: Request, res: Response): void;
    refreshToken(req: Request, res: Response): void;
}
