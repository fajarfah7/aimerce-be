import { Store } from '@/domains/store.domain';

export interface StoreRepository {
    findBySlug(slug: string): Promise<Store | null>;
    findById(id: string): Promise<Store | null>;
    findByUserId(userId: string): Promise<Store | null>;
    create(store: Store): Promise<Store>;
    update(store: Store): Promise<Store>;
}
