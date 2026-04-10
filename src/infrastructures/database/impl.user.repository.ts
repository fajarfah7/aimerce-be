import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from './schemas/schema';
import { UserRepository } from '@/repositories/database/user.repository';
import { User } from '@/domains/user.domain';

export function createUserRepository(
    db: Kysely<KyselyDatabaseSchema>,
): UserRepository {
    const _users = 'users';
    return {
        async findById(id: string): Promise<User | null> {
            const row = await db
                .selectFrom(_users)
                .selectAll()
                .where('id', '=', id)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                name: row.name,
                email: row.email,
                phone_number: row.phone_number,
                username: row.username,
                photo_profile: row.photo_profile,
                encrypted_password: row.encrypted_password,
                token_version: row.token_version,
                role_id: row.role_id,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async findByEmail(email: string): Promise<User | null> {
            const row = await db
                .selectFrom(_users)
                .selectAll()
                .where('email', '=', email)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                name: row.name,
                email: row.email,
                phone_number: row.phone_number,
                username: row.username,
                photo_profile: row.photo_profile,
                encrypted_password: row.encrypted_password,
                token_version: row.token_version,
                role_id: row.role_id,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async findByUsername(username: string): Promise<User | null> {
            const row = await db
                .selectFrom(_users)
                .selectAll()
                .where('username', '=', username)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                name: row.name,
                email: row.email,
                phone_number: row.phone_number,
                username: row.username,
                photo_profile: row.photo_profile,
                encrypted_password: row.encrypted_password,
                token_version: row.token_version,
                role_id: row.role_id,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async create(user: User): Promise<User> {
            const result = await db
                .insertInto(_users)
                .values(user)
                .returningAll()
                .executeTakeFirstOrThrow();
            return result;
        },

        async update(user: User): Promise<User> {
            const result = await db
                .updateTable(_users)
                .set({
                    name: user.name,
                    email: user.email,
                    phone_number: user.phone_number,
                    username: user.username,
                    photo_profile: user.photo_profile,
                    encrypted_password: user.encrypted_password,
                    token_version: user.token_version,
                    updated_at: user.updated_at,
                })
                .where('id', '=', user.id)
                .returningAll()
                .executeTakeFirstOrThrow();
            return result;
        },

        async deleteById(id: string): Promise<boolean> {
            const result = await db
                .deleteFrom(_users)
                .where('id', '=', id)
                .executeTakeFirst();

            if (!result) return false;

            return true;
        },
    };
}
