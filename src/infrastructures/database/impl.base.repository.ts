import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from './schemas/schema';
import { DatabaseRepository } from '@/repositories/database/base.repository';
import { createTrxRepository } from './impl.trx.repository';
import { createUserRepository } from './impl.user.repository';
import { createRoleRepository } from './impl.role.repository';
import { createStoreRepository } from './impl.store.repository';
import { createCategoryRepository } from './impl.category.repository';
import { createProductRepository } from './impl.product.repository';

export function createDatabaseRepository(
    conn: Kysely<KyselyDatabaseSchema>,
): DatabaseRepository {
    return {
        Trx: createTrxRepository(conn),
        RoleRepository: createRoleRepository(conn),
        UserRepository: createUserRepository(conn),
        StoreRepository: createStoreRepository(conn),
        CategoryRepository: createCategoryRepository(conn),
        ProductRepository: createProductRepository(conn),
    };
}
