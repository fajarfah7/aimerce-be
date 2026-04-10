import { AuthService } from './auth/contract';
import { ProductService } from './product/contract';
import { StorageService } from './storage/contract';
import { StoreService } from './store/contract';

export interface Service {
    Auth: AuthService;
    Store: StoreService;
    Product: ProductService;
    Storage: StorageService;
}
