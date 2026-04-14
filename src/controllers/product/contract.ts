import { Request, Response } from 'express';

export interface ProductController {
    getProductByStoreSlugAndProductSlug(req: Request, res: Response): void;
    askProduct(req: Request, res: Response): void;
    getProductChat(req: Request, res: Response): void;
    getProductCards(req: Request, res: Response): void;
    createProduct(req: Request, res: Response): void;
}
