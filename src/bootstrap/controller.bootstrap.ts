import { createAuthController } from '@/controllers/auth/controller';
import { Controller } from '@/controllers/base';
import { createProductController } from '@/controllers/product/controller';
import { createStorageController } from '@/controllers/storage/controller';
import { createStoreController } from '@/controllers/store/controller';
import { Service } from '@/services/base';

export function newController(srv: Service): Controller {
    return {
        Auth: createAuthController(srv.Auth),
        Store: createStoreController(srv.Store),
        Product: createProductController(srv.Product),
        Storage: createStorageController(srv.Storage),
    };
}
