import env from '@/config/env.config';
import jwt, { JwtPayload } from 'jsonwebtoken';

export type PayloadAccessToken = {
    id: string;
    role_id: string;
    name: string;
    email: string;
    username: string;
    token_version: number;
};

export type PayloadRefreshToken = {
    id: string;
    role_id: string;
    username: string;
    token_version: number;
};

export function signAccessToken(payload: PayloadAccessToken): string {
    return jwt.sign(payload, env.JWT_ACCESS_SECRET, {
        expiresIn: Number(env.JWT_ACCESS_EXPIRES_IN),
    });
}
export function signRefreshToken(payload: PayloadRefreshToken): string {
    return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
        expiresIn: Number(env.JWT_REFRESH_EXPIRES_IN),
    });
}
export function verifyAccessToken(token: string): JwtPayload {
    return jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
}
export function verifyRefreshToken(token: string): JwtPayload {
    return jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtPayload;
}
