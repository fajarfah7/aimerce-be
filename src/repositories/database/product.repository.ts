import { Product, ProductCard } from '@/domains/product.domain';
import { PaginationRequest } from '@/repositories/database/base.repository';

export interface ProductRepository {
    // findAll(storeId: string): Promise<Product[] | null>;
    // findAllByStoreId(storeId: string): Promise<Product[] | null>;
    countProductCards(
        q: PaginationRequest,
        categoryCode?: string,
        storeSlug?: string,
        exceptProductSlug?: string,
    ): Promise<number | null>;
    findProductCards(
        q: PaginationRequest,
        categoryCode?: string,
        storeSlug?: string,
        exceptProductSlug?: string,
    ): Promise<ProductCard[] | null>;
    findByStoreIdAndSku(
        storeId: string,
        sku: string,
    ): Promise<Product | null>;
    findByStoreSlugAnProductSlug(
        storeSlug: string,
        productSlug: string,
    ): Promise<Product | null>;
    findById(id: string): Promise<Product | null>;
    create(product: Product): Promise<Product>;
    // update(product: Product): Promise<Product>;
}
