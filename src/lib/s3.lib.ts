import { S3Client } from '@aws-sdk/client-s3';

export const newS3 = (
    endpoint: string,
    accessKey: string,
    secretKey: string,
): S3Client => {
    return new S3Client({
        endpoint: endpoint,
        region: 'us-east-1',
        credentials: {
            accessKeyId: accessKey,
            secretAccessKey: secretKey,
        },
        forcePathStyle: true,
    });
};
