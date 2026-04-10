import { createDatabaseRepository } from '@/infrastructures/database/impl.base.repository';

export interface Trx {
    run<T>(
        fn: (
            dbRepository: ReturnType<typeof createDatabaseRepository>,
        ) => Promise<T>,
    ): Promise<T>;
}
