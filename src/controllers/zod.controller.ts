import { ZodError, z } from 'zod';

export type ZodErrorDetails = Record<string, string[]>;

export function extractZodError(error: ZodError): ZodErrorDetails {
    const details: ZodErrorDetails = {};

    for (const issue of error.issues) {
        const field = issue.path.join('.') || 'root';

        // keep first error per field
        details[field] ??= [];
        details[field].push(issue.message);
    }

    return details;
}

export function StringSchema(field: string): z.ZodString {
    return z.string().trim().min(1, `${field} is required`);
}
