import { HTTPStatus } from '@/controllers/response.controller';
import { AppError } from '@/domains/error.domain';
import dotenv from 'dotenv';

dotenv.config();

export type EnvConfig = {
    APP_HOST: string;
    APP_PORT: number;
    APP_SAID: string;
    DB_HOST: string;
    DB_PORT: number;
    DB: string;
    DB_USERNAME: string;
    DB_PASSWORD: string;
    JWT_ACCESS_SECRET: string;
    JWT_ACCESS_EXPIRES_IN: string;
    JWT_REFRESH_SECRET: string;
    JWT_REFRESH_EXPIRES_IN: string;
    S3_BUCKET: string;
    S3_ENDPOINT: string;
    S3_ACCESS_KEY: string;
    S3_SECRET_KEY: string;
    REDIS_URL: string;
    LLM_URL: string;
};

function requireEnv(key: string, value?: string): string {
    if (!value)
        throw new AppError(
            `missing ${key}`,
            HTTPStatus.INTERNAL_SERVER_ERROR,
        );
    return value;
}

const env: EnvConfig = {
    // APP
    APP_HOST: requireEnv('APP_HOST', process.env.APP_HOST),
    APP_PORT: Number(process.env.APP_PORT ?? 8080),
    APP_SAID: requireEnv('APP_SAID', process.env.APP_SAID),

    // DB
    DB_HOST: requireEnv('DB_HOST', process.env.DB_HOST),
    DB_PORT: Number(process.env.DB_PORT ?? 5432),
    DB: requireEnv('DB', process.env.DB),
    DB_USERNAME: requireEnv('DB_USERNAME', process.env.DB_USERNAME),
    DB_PASSWORD: requireEnv('DB_PASSWORD', process.env.DB_PASSWORD),

    // JWT
    JWT_ACCESS_SECRET: requireEnv(
        'JWT_ACCESS_SECRET',
        process.env.JWT_ACCESS_SECRET,
    ),
    JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN ?? '3600',
    JWT_REFRESH_SECRET: requireEnv(
        'JWT_REFRESH_SECRET',
        process.env.JWT_REFRESH_SECRET,
    ),
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN ?? '3600',

    // S3
    S3_BUCKET: requireEnv('S3_BUCKET', process.env.S3_BUCKET),
    S3_ENDPOINT: requireEnv('S3_ENDPOINT', process.env.S3_ENDPOINT),
    S3_ACCESS_KEY: requireEnv('S3_ACCESS_KEY', process.env.S3_ACCESS_KEY),
    S3_SECRET_KEY: requireEnv('S3_SECRET_KEY', process.env.S3_SECRET_KEY),

    // REDIS
    REDIS_URL: requireEnv('REDIS_URL', process.env.REDIS_URL),

    // LLM
    LLM_URL: requireEnv('LLM_URL', process.env.LLM_URL),
};

export default env;
