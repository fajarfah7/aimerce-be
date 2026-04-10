import { Request, Response } from 'express';

export interface StorageController {
    uploadFile(req: Request, res: Response): void;
    getPresignedUrl(req: Request, res: Response): void;
}
