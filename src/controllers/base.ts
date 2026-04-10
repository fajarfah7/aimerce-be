import { AuthController } from './auth/contract';
import { ProductController } from './product/contract';
import { StorageController } from './storage/contract';
import { StoreController } from './store/contract';

export interface Controller {
    Auth: AuthController;
    Store: StoreController;
    Product: ProductController;
    Storage: StorageController;
}
