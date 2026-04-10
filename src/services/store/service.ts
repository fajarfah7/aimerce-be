import { DatabaseRepository } from '@/repositories/database/base.repository';
import { AdminStoreService, StoreService } from './contract';
import { CreateStoreRequest } from './dto';
import { Store } from '@/domains/store.domain';
import { getUUIDV4 } from '@/util/uuid.pkg';
import { STORE_STATUS } from '@/config/store.config';
import { EnvConfig } from '@/config/env.config';
import { AppError } from '@/domains/error.domain';
import {
    HTTPStatus,
    HTTPStatusMessage,
} from '@/controllers/response.controller';

export function createStoreService(db: DatabaseRepository): StoreService {
    return {
        async createStore(
            userId: string,
            req: CreateStoreRequest,
        ): Promise<void> {
            const user = await db.UserRepository.findById(userId);
            if (!user)
                throw new AppError('forbidden', HTTPStatus.FORBIDDEN);

            const existingStore = await db.StoreRepository.findBySlug(
                req.slug,
            );
            if (existingStore)
                throw new AppError(
                    'slug already exist',
                    HTTPStatus.BAD_REQUEST,
                );

            const id = await getUUIDV4();

            await db.Trx.run(async (db) => {
                try {
                    const store: Store = {
                        id: id,
                        user_id: user.id,
                        slug: req.slug,
                        name: req.name,
                        email: req.email,
                        phone_number: req.phone_number,
                        logo: null,
                        status: STORE_STATUS.VERIFYING,
                        ratting: '0.0',
                        address: req.address,
                        description: req.description,
                        created_at: new Date(),
                        updated_at: new Date(),
                    };
                    await db.StoreRepository.create(store);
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

        async updateStoreLogo(
            userId: string,
            storeId: string,
            logo: string | null,
        ): Promise<void> {
            const user = await db.UserRepository.findById(userId);
            if (!user)
                throw new AppError('forbidden', HTTPStatus.FORBIDDEN);

            const store = await db.StoreRepository.findById(storeId);
            if (!store)
                throw new AppError(
                    'store not found',
                    HTTPStatus.NOT_FOUND,
                );

            await db.Trx.run(async (db) => {
                try {
                    store.logo = logo;
                    await db.StoreRepository.update(store);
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
    };
}

export function createAdminStoreService(
    db: DatabaseRepository,
    cfg: EnvConfig,
): AdminStoreService {
    return {
        async adminUpdateStoreStatus(
            adminUserId: string,
            storeId: string,
            status: string,
        ): Promise<void> {
            const user = await db.UserRepository.findById(adminUserId);
            if (!user)
                throw new AppError('forbidden', HTTPStatus.FORBIDDEN);
            if (user.id !== cfg.APP_SAID)
                throw new AppError('forbidden', HTTPStatus.FORBIDDEN);

            const store = await db.StoreRepository.findById(storeId);
            if (!store)
                throw new AppError(
                    'store not found',
                    HTTPStatus.NOT_FOUND,
                );

            db.Trx.run(async (db) => {
                try {
                    store.status = status;
                    await db.StoreRepository.update(store);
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

        async adminUpdateStoreRating(
            adminUserId: string,
            storeId: string,
            rating: string,
        ): Promise<void> {
            const user = await db.UserRepository.findById(adminUserId);
            if (!user)
                throw new AppError('forbidden', HTTPStatus.FORBIDDEN);
            if (user.id !== cfg.APP_SAID)
                throw new AppError('forbidden', HTTPStatus.FORBIDDEN);

            const store = await db.StoreRepository.findById(storeId);
            if (!store)
                throw new AppError(
                    'store not found',
                    HTTPStatus.NOT_FOUND,
                );

            db.Trx.run(async (db) => {
                try {
                    store.ratting = rating;
                    await db.StoreRepository.update(store);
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
    };
}
