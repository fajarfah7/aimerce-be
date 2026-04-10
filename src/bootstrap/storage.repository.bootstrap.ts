import { createStorageRepository } from '@/infrastructures/storage/impl.s3.storage';
import { StorageRepository } from '@/repositories/storage/s3.storage';
import { S3Client } from '@aws-sdk/client-s3';

export function newStorageRepository(
    s3: S3Client,
    bucket: string,
): StorageRepository {
    return createStorageRepository(s3, bucket);
}
