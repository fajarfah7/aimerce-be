import { StorageRepository } from '@/repositories/storage/s3.storage';
import { StorageService } from './contract';
import { UploadFileInput } from './dto';
import { S3Response } from '@/repositories/storage/dto';
import { AppError } from '@/domains/error.domain';
import {
    HTTPStatus,
    HTTPStatusMessage,
} from '@/controllers/response.controller';
import { randomUUID } from 'crypto';

export function createStorageService(
    storage: StorageRepository,
): StorageService {
    return {
        async uploadFile(file: UploadFileInput): Promise<S3Response> {
            const {
                path,
                buffer: buff,
                mimetype: mime,
                originalname: name,
            } = file;

            if (!buff || !mime || !name)
                throw new AppError('invalid file', HTTPStatus.BAD_REQUEST);

            if (!mime.startsWith('image/'))
                throw new AppError(
                    'allowed file type is image',
                    HTTPStatus.BAD_REQUEST,
                );

            const ext = name.split('.').pop();

            const key = `${path}/${randomUUID()}.${ext}`;

            try {
                const result = await storage.uploadFile(key, buff, mime);

                return result;
            } catch (e: unknown) {
                throw new AppError(
                    HTTPStatusMessage[HTTPStatus.INTERNAL_SERVER_ERROR],
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    e,
                );
            }
        },
        async getPresignedUrl(key: string): Promise<S3Response> {
            try {
                const result = await storage.getPresignedUrl(key);
                return result;
            } catch (e: unknown) {
                throw new AppError(
                    HTTPStatusMessage[HTTPStatus.INTERNAL_SERVER_ERROR],
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    e,
                );
            }
        },
    };
}
