import { S3Response } from './dto';

export interface StorageRepository {
    uploadFile(
        key: string,
        body: Buffer,
        contentType?: string,
    ): Promise<S3Response>;
    getPresignedUrl(path: string): Promise<S3Response>;
}
