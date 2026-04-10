import { createDatabaseRepository } from '@/infrastructures/database/impl.base.repository';
import { KyselyDatabaseSchema } from '@/infrastructures/database/schemas/schema';
import { Kysely } from 'kysely';
import { DatabaseRepository } from '@/repositories/database/base.repository';

export function newDBRepository(
    db: Kysely<KyselyDatabaseSchema>,
): DatabaseRepository {
    return createDatabaseRepository(db);
}
