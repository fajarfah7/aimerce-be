import { AppError } from '@/domains/error.domain';
import { extractZodError } from './zod.controller';
import { z } from 'zod';

export type HTTPStatuses = 200 | 201 | 400 | 404 | 403 | 500;

export const HTTPStatus = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
} as const;

export const HTTPStatusMessage: Record<HTTPStatuses, string> = {
    200: 'OK',
    201: 'CREATED',
    400: 'BAD REQUEST',
    403: 'FORBIDDEN',
    404: 'NOT FOUND',
    500: 'INTERNAL SERVER ERROR',
} as const;

export type ResponseSuccess<T> = {
    message: string;
    data: T;
    http_status: HTTPStatuses;
    pagination_meta?: PaginationResponse;
};

export type PaginationResponse = {
    page: number | null;
    per_page: number | null;
    last_page: number | null;
};

export function formatResponseSuccess<T>(
    httpStatus: HTTPStatuses,
    data: T,
    pagination_meta?: PaginationResponse,
): ResponseSuccess<T> {
    let response: ResponseSuccess<T> = {
        message: HTTPStatusMessage[httpStatus],
        data: data,
        http_status: httpStatus,
    };
    if (pagination_meta) response.pagination_meta = pagination_meta;
    return response;
}

export type ResponseError = {
    message: string;
    detail?: Record<string, string[]>;
    http_status: HTTPStatuses;
};

export function formatResponseError(e: unknown): ResponseError {
    let error: ResponseError = {
        message: HTTPStatusMessage[HTTPStatus.BAD_REQUEST],
        http_status: HTTPStatus.BAD_REQUEST,
    };

    if (e instanceof z.ZodError) {
        error.detail = extractZodError(e);
    } else if (e instanceof AppError) {
        error.message = e.message;
        error.http_status = e.http_status;
    }

    return error;
}
