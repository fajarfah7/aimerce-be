import { Request, Response } from 'express';
import { LoginRequestSchema, RegisterRequestSchema } from './dto';
import {
    ResponseSuccess,
    ResponseError,
    formatResponseError,
    HTTPStatus,
    HTTPStatusMessage,
    formatResponseSuccess,
} from '@/controllers/response.controller';
import { AuthService } from '@/services/auth/contract';
import { LoginResponse } from '@/services/auth/dto';
import { AuthController } from './contract';
import { StringSchema } from '../zod.controller';

export function createAuthController(
    authService: AuthService,
): AuthController {
    return {
        async register(req: Request, res: Response) {
            try {
                RegisterRequestSchema.parse(req.body);

                await authService.register(req.body);

                const response: ResponseSuccess<null> =
                    formatResponseSuccess(HTTPStatus.CREATED, null);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
        async login(req: Request, res: Response) {
            try {
                LoginRequestSchema.parse(req.body);
                const tokens: LoginResponse = await authService.login(
                    req.body,
                );
                const response: ResponseSuccess<LoginResponse> = {
                    message: HTTPStatusMessage[HTTPStatus.OK],
                    data: tokens,
                    http_status: HTTPStatus.OK,
                };
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
        async refreshToken(req: Request, res: Response) {
            try {
                const token: string = StringSchema('token').parse(
                    req.body.token ? req.body.token : null,
                );
                const newToken: string = await authService.refreshToken({
                    token: token,
                });
                const response: ResponseSuccess<string> =
                    formatResponseSuccess(HTTPStatus.OK, newToken);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
    };
}
