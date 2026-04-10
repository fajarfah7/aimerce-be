import { CategoryTable } from './category.schema';
import { ProductTable } from './product.schema';
import { RoleTable } from './role.schema';
import { StoreTable } from './store.schema';
import { UserTable } from './user.shema';

export type KyselyDatabaseSchema = {
    roles: RoleTable;
    users: UserTable;
    stores: StoreTable;
    categories: CategoryTable;
    products: ProductTable;
};
