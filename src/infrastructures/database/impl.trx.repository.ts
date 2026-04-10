import { Trx } from '@/repositories/database/trx.repository';
import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from './schemas/schema';
import { createDatabaseRepository } from './impl.base.repository';

export function createTrxRepository(
    db: Kysely<KyselyDatabaseSchema>,
): Trx {
    return {
        async run<T>(
            fn: (
                dbRepository: ReturnType<typeof createDatabaseRepository>,
            ) => Promise<T>,
        ): Promise<T> {
            return db.transaction().execute(async (trx) => {
                const trxDBRepository = createDatabaseRepository(trx);
                return fn(trxDBRepository);
            });
        },
    };
}
