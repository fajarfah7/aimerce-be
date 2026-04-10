import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from './schemas/schema';
import { StoreRepository } from '@/repositories/database/store.repository';
import { Store } from '@/domains/store.domain';

export function createStoreRepository(
    db: Kysely<KyselyDatabaseSchema>,
): StoreRepository {
    const _store = 'stores';
    return {
        async findBySlug(slug: string): Promise<Store | null> {
            const row = await db
                .selectFrom(_store)
                .selectAll()
                .where('slug', '=', slug)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                user_id: row.user_id,
                slug: row.slug,
                name: row.name,
                email: row.email,
                phone_number: row.phone_number,
                logo: row.logo,
                status: row.status,
                ratting: row.ratting,
                address: row.address,
                description: row.description,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async findById(id: string): Promise<Store | null> {
            const row = await db
                .selectFrom(_store)
                .selectAll()
                .where('id', '=', id)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                user_id: row.user_id,
                slug: row.slug,
                name: row.name,
                email: row.email,
                phone_number: row.phone_number,
                logo: row.logo,
                status: row.status,
                ratting: row.ratting,
                address: row.address,
                description: row.description,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async findByUserId(userId: string): Promise<Store | null> {
            const row = await db
                .selectFrom(_store)
                .selectAll()
                .where('user_id', '=', userId)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                user_id: row.user_id,
                slug: row.slug,
                name: row.name,
                email: row.email,
                phone_number: row.phone_number,
                logo: row.logo,
                status: row.status,
                ratting: row.ratting,
                address: row.address,
                description: row.description,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async create(store: Store): Promise<Store> {
            const result = await db
                .insertInto(_store)
                .values(store)
                .returningAll()
                .executeTakeFirstOrThrow();

            return result;
        },
        async update(store: Store): Promise<Store> {
            const result = await db
                .updateTable(_store)
                .set({
                    slug: store.slug,
                    name: store.name,
                    email: store.email,
                    phone_number: store.phone_number,
                    logo: store.logo,
                    status: store.status,
                    ratting: store.ratting,
                    address: store.address,
                    description: store.description,
                })
                .where('id', '=', store.id)
                .returningAll()
                .executeTakeFirstOrThrow();

            return result;
        },
    };
}
