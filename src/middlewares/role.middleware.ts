import {
    HTTPStatus,
    HTTPStatusMessage,
    ResponseError,
} from '@/controllers/response.controller';
import { NextFunction, Request, Response } from 'express';

export function roleMiddleware(
    roles: string[], // ON HERE NEED ROLE SERVICE TO GET ROLE DATA.
): (req: Request, res: Response, next: NextFunction) => void {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.credentials) {
            const error: ResponseError = {
                message: 'missing credentials',
                http_status: HTTPStatus.FORBIDDEN,
            };
            return res.status(error.http_status).json(error);
        }

        if (!roles.includes((req.credentials?.role as any).role)) {
            const error: ResponseError = {
                message: HTTPStatusMessage[HTTPStatus.FORBIDDEN],
                http_status: HTTPStatus.FORBIDDEN,
            };
            return res.status(error.http_status).json(error);
        }

        next();
    };
}
