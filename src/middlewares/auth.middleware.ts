import {
    formatResponseError,
    HTTPStatus,
    ResponseError,
} from '@/controllers/response.controller';
import { verifyAccessToken } from '@/util/token.pkg';
import { NextFunction, Request, Response } from 'express';

// authMiddleware ON HERE NEED USER SERVICE
export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
        const error: ResponseError = {
            message: 'missing authorization token',
            http_status: HTTPStatus.FORBIDDEN,
        };
        return res.status(error.http_status).json(error);
    }

    const token: string | undefined = header.split(' ')[1];
    if (!token) {
        const error: ResponseError = {
            message: 'missing bearer token',
            http_status: HTTPStatus.FORBIDDEN,
        };
        return res.status(error.http_status).json(error);
    }

    try {
        const payload = verifyAccessToken(token);
        req.credentials = payload;
        next();
    } catch (e: unknown) {
        const error = formatResponseError(e);
        return res.status(error.http_status).json(error);
    }
}
