import {
    RegisterRequest,
    LoginRequest,
    RefreshTokenRequest,
    LoginResponse,
} from './dto';
import { User } from '@/domains/user.domain';
import { comparePassword, hashPassword } from '@/util/password.pkg';
import { getUUIDV4 } from '@/util/uuid.pkg';
import { AuthService } from './contract';
import { DatabaseRepository } from '@/repositories/database/base.repository';
import {
    PayloadAccessToken,
    PayloadRefreshToken,
    signAccessToken,
    signRefreshToken,
    verifyRefreshToken,
} from '@/util/token.pkg';
import { JwtPayload } from 'jsonwebtoken';
import { ROLE_CODE } from '@/config/role.config';
import { AppError } from '@/domains/error.domain';
import {
    HTTPStatus,
    HTTPStatusMessage,
} from '@/controllers/response.controller';

export function createAuthService(db: DatabaseRepository): AuthService {
    return {
        async register(req: RegisterRequest): Promise<void> {
            await db.Trx.run(async (db) => {
                const isEmailExist = await db.UserRepository.findByEmail(
                    req.email,
                );
                if (isEmailExist)
                    throw new AppError(
                        'email already exist',
                        HTTPStatus.BAD_REQUEST,
                    );

                const isUsernameExist =
                    await db.UserRepository.findByUsername(req.username);
                if (isUsernameExist)
                    throw new AppError(
                        'username already exist',
                        HTTPStatus.BAD_REQUEST,
                    );

                const role = await db.RoleRepository.findByCode(
                    ROLE_CODE.USR,
                );
                if (!role)
                    throw new AppError(
                        'role not found',
                        HTTPStatus.NOT_FOUND,
                    );

                try {
                    const hashedPassword = await hashPassword(
                        req.password,
                    );
                    const id = await getUUIDV4();

                    const user: User = {
                        id: id,
                        name: req.name,
                        email: req.email,
                        phone_number: req.phone_number,
                        username: req.username,
                        photo_profile: null,
                        encrypted_password: hashedPassword,
                        token_version: 0,
                        role_id: role.id,
                        created_at: new Date(),
                        updated_at: new Date(),
                    };
                    await db.UserRepository.create(user);
                } catch (e: unknown) {
                    throw new AppError(
                        HTTPStatusMessage[
                            HTTPStatus.INTERNAL_SERVER_ERROR
                        ],
                        HTTPStatus.INTERNAL_SERVER_ERROR,
                        e,
                    );
                }
            });
        },

        async login(req: LoginRequest): Promise<LoginResponse> {
            const user = await db.UserRepository.findByUsername(
                req.username,
            );
            if (!user)
                throw new AppError(
                    'wrong username or password',
                    HTTPStatus.BAD_REQUEST,
                );

            if (
                !(await comparePassword(
                    req.password,
                    user.encrypted_password,
                ))
            )
                throw new AppError(
                    'wrong username or password!',
                    HTTPStatus.BAD_REQUEST,
                );

            try {
                // ACCESS TOKEN
                const payloadAccessToken: PayloadAccessToken = {
                    id: user.id,
                    role_id: user.role_id,
                    name: user.name,
                    email: user.email,
                    username: user.username,
                    token_version: user.token_version,
                };
                const accessToken = signAccessToken(payloadAccessToken);

                // REFRESH TOKEN
                const payloadRefreshToken: PayloadRefreshToken = {
                    id: user.id,
                    username: user.username,
                    role_id: user.role_id,
                    token_version: user.token_version,
                };
                const refreshToken = signRefreshToken(payloadRefreshToken);

                // RESPONSE
                return {
                    access_token: accessToken,
                    refresh_token: refreshToken,
                };
            } catch (e: unknown) {
                throw new AppError(
                    HTTPStatusMessage[HTTPStatus.INTERNAL_SERVER_ERROR],
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    e,
                );
            }
        },

        async refreshToken(req: RefreshTokenRequest): Promise<string> {
            const claims: JwtPayload = verifyRefreshToken(req.token);

            const exp: number = claims['exp'] ?? 0;
            const now: number = Math.floor(Date.now() / 1000);
            if (exp < now)
                throw new AppError('token expired', HTTPStatus.FORBIDDEN);

            const username: string = claims['username'];
            if (!username)
                throw new AppError(
                    'unknown error occured',
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                );

            const user = await db.UserRepository.findByUsername(username);
            if (!user)
                throw new AppError('user not found', HTTPStatus.NOT_FOUND);

            const payloadAccessToken: PayloadAccessToken = {
                id: user.id,
                role_id: user.role_id,
                name: user.name,
                email: user.email,
                username: user.username,
                token_version: user.token_version,
            };
            const accessToken = signAccessToken(payloadAccessToken);

            return accessToken;
        },
    };
}
