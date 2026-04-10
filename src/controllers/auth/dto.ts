import { z } from 'zod';

export const RegisterRequestSchema = z.object({
    name: z.string().min(1, 'name is required'),
    email: z.string().min(1, 'email is required'),
    username: z.string().min(1, 'username is required'),
    phone_number: z.string().min(1, 'phone_number is required'),
    password: z.string().min(1, 'password is required'),
    re_password: z.string().min(1, 're_password is required'),
});

export const LoginRequestSchema = z.object({
    username: z.string().min(1, 'username is required'),
    password: z.string().min(1, 'password is required'),
});
