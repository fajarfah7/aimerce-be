import { CategoryRepository } from './category.repository';
import { ProductRepository } from './product.repository';
import { RoleRepository } from './role.repository';
import { StoreRepository } from './store.repository';
import { Trx } from './trx.repository';
import { UserRepository } from './user.repository';

export type PaginationRequest = {
    page: number | null;
    per_page: number | null;
    search: string | null;
    getOffset: (page: number | null, perPage: number | null) => number;
};

export function getOffset(
    page: number | null,
    perPage: number | null,
): number {
    if (page && perPage) return (page - 1) * perPage;
    return 0;
}

export interface DatabaseRepository {
    Trx: Trx;
    RoleRepository: RoleRepository;
    UserRepository: UserRepository;
    StoreRepository: StoreRepository;
    CategoryRepository: CategoryRepository;
    ProductRepository: ProductRepository;
}
