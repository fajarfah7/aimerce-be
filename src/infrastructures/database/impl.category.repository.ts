import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from './schemas/schema';
import { CategoryRepository } from '@/repositories/database/category.repository';
import { Category } from '@/domains/category.domain';

export function createCategoryRepository(
    db: Kysely<KyselyDatabaseSchema>,
): CategoryRepository {
    const _category = 'categories';
    return {
        async findByCode(code: string): Promise<Category | null> {
            const row = await db
                .selectFrom(_category)
                .selectAll()
                .where('code', '=', code)
                .executeTakeFirst();

            if (!row) return null;

            return {
                id: row.id,
                name: row.name,
                code: row.code,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },
        async findCategories(): Promise<Category[]> {
            return await db.selectFrom(_category).selectAll().execute();
        },
    };
}
