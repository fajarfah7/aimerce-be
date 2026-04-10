import { S3Response } from '@/repositories/storage/dto';
import { UploadFileInput } from './dto';

export interface StorageService {
    uploadFile(file: UploadFileInput): Promise<S3Response>;
    getPresignedUrl(path: string): Promise<S3Response>;
}
