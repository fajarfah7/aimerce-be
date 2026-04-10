import { CreateStoreRequest } from './dto';

export interface StoreService {
    createStore(
        ownerUserId: string,
        req: CreateStoreRequest,
    ): Promise<void>;
    updateStoreLogo(
        userId: string,
        storeId: string,
        logo: string | null,
    ): Promise<void>;
}

export interface AdminStoreService {
    adminUpdateStoreStatus(
        adminUserId: string,
        storeId: string,
        status: string,
    ): Promise<void>;
    adminUpdateStoreRating(
        adminUserId: string,
        storeId: string,
        rating: string,
    ): Promise<void>;
}
