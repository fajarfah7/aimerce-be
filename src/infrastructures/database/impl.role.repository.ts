import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from './schemas/schema';
import { RoleRepository } from '@/repositories/database/role.repository';
import { Role } from '@/domains/role.domain';

export function createRoleRepository(
    db: Kysely<KyselyDatabaseSchema>,
): RoleRepository {
    const _roles = 'roles';
    return {
        async findById(id: string): Promise<Role | null> {
            const row = await db
                .selectFrom(_roles)
                .selectAll()
                .where('id', '=', id)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                name: row.name,
                code: row.code,
                created_at: row.created_at,
            };
        },
        async findByCode(code: string): Promise<Role | null> {
            const row = await db
                .selectFrom(_roles)
                .selectAll()
                .where('code', '=', code)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                name: row.name,
                code: row.code,
                created_at: row.created_at,
            };
        },
    };
}
