import { z } from 'zod';

const AdditionalInformationItem = z.object({
    name: z
        .string()
        .trim()
        .min(1, 'name is required')
        .max(100, 'max name is 100 chars'),
    value: z
        .string()
        .trim()
        .min(1, 'value is required')
        .max(255, 'max value is 255 chars'),
});

export const ProcessProductSchema = z.object({
    category_code: z.string().trim().min(1, 'category_code is required'),
    sku: z
        .string()
        .trim()
        .min(1, 'sku is required')
        .max(255, 'max sku is 255 chars'),
    name: z
        .string()
        .trim()
        .min(1, 'name is required')
        .max(255, 'max name is 255 chars'),
    image: z.string().min(1, 'image must be valid url'),
    description: z
        .string()
        .trim()
        .min(1, 'description is required')
        .max(500, 'max description is 500 chars'),
    additional_information: z
        .array(AdditionalInformationItem)
        .max(20)
        .optional()
        .transform((val) => val ?? null),
    uom: z
        .string()
        .trim()
        .min(1, 'uom is required')
        .max(50, 'max uom is 50 chars'),
    quantity: z.coerce.number().int().min(0, 'quantity must be >= 0'),
    price: z
        .string()
        .trim()
        .regex(/^\d{1,10}(\.\d{1,2})?$/, 'price must be decimal(12,2)')
        .refine((val) => Number(val) > 0, 'price must be greater than 0'),
    expired_at: z
        .string()
        .optional()
        .transform((val) => {
            if (!val || val === '') return null;

            const date = new Date(val);
            return isNaN(date.getTime()) ? null : date;
        }),
});

export const AskProductSchema = z.object({
    message: z.string().min(1, 'message is required'),
});
