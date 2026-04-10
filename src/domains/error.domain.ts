import { type HTTPStatuses } from '@/controllers/response.controller';

export class AppError extends Error {
    orig: unknown;
    http_status: HTTPStatuses;
    constructor(
        message: string,
        httpStatus: HTTPStatuses,
        orig?: unknown,
    ) {
        super(message);
        this.http_status = httpStatus;
        this.orig = orig;
    }
}
