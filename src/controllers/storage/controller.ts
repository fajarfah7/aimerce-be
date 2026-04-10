import { StorageService } from '@/services/storage/contract';
import { Request, Response } from 'express';
import { StorageController } from './contract';
import {
    formatResponseError,
    formatResponseSuccess,
    HTTPStatus,
    HTTPStatusMessage,
    ResponseError,
    ResponseSuccess,
} from '../response.controller';
import { S3Response } from '@/repositories/storage/dto';
import { StringSchema } from '../zod.controller';

export function createStorageController(
    storageService: StorageService,
): StorageController {
    return {
        async uploadFile(req: Request, res: Response) {
            try {
                // VALIDATE USER
                const userId: string = StringSchema('id').parse(
                    req.credentials?.id,
                );
                if (!userId) {
                    const error: ResponseError = {
                        message: HTTPStatusMessage[HTTPStatus.FORBIDDEN],
                        http_status: HTTPStatus.FORBIDDEN,
                    };
                    return res.status(error.http_status).json(error);
                }

                // VALIDATE FILE
                const file = req.file;
                if (!file) {
                    const error: ResponseError = {
                        message: 'file is required',
                        http_status: HTTPStatus.BAD_REQUEST,
                    };
                    return res.status(error.http_status).json(error);
                }

                // VALIDATE FILE PATH
                const path: string = StringSchema('path').parse(
                    req.body.path ? req.body.path : null,
                );

                // PROCESS FILE
                const result = await storageService.uploadFile({
                    path: path,
                    buffer: file.buffer,
                    mimetype: file.mimetype,
                    originalname: file.originalname,
                });

                const response: ResponseSuccess<S3Response> =
                    formatResponseSuccess(HTTPStatus.OK, result);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
        async getPresignedUrl(req: Request, res: Response) {
            try {
                const key: string = StringSchema('key').parse(
                    req.query.path ? req.query.path : null,
                );
                if (!key) {
                    const error: ResponseError = {
                        message: 'key is required',
                        http_status: HTTPStatus.BAD_REQUEST,
                    };
                    return res.status(error.http_status).json(error);
                }

                const result = await storageService.getPresignedUrl(key);

                const response: ResponseSuccess<S3Response> =
                    formatResponseSuccess(HTTPStatus.OK, result);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
    };
}
