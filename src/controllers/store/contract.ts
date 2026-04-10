import { Request, Response } from 'express';

export interface StoreController {
    createStore(req: Request, res: Response): void;
    updateStoreLogo(req: Request, res: Response): void;
}
