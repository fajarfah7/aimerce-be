import { StorageRepository } from '@/repositories/storage/s3.storage';
import { S3Response } from '@/repositories/storage/dto';
import {
    GetObjectCommand,
    PutObjectCommand,
    PutObjectCommandInput,
    S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export function createStorageRepository(
    s3: S3Client,
    bucket: string,
): StorageRepository {
    return {
        async uploadFile(
            key: string,
            body: Buffer,
            contentType?: string,
        ): Promise<S3Response> {
            let cmdOptions: PutObjectCommandInput = {
                Bucket: bucket,
                Key: key,
                Body: body,
            };
            if (contentType) {
                cmdOptions.ContentType = contentType;
            }
            const cmd = new PutObjectCommand(cmdOptions);
            await s3.send(cmd);

            return {
                key: key,
                url: `http://localhost:9000${bucket}/${key}`,
            };
        },
        async getPresignedUrl(key: string): Promise<S3Response> {
            let cmdOptions = new GetObjectCommand({
                Bucket: bucket,
                Key: key,
            });

            const url = await getSignedUrl(s3, cmdOptions, {
                expiresIn: 60 * 60,
            });

            return {
                key: key,
                url: url,
            };
        },
    };
}
