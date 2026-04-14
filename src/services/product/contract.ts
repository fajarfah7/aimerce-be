import { Product } from '@/domains/product.domain';
import { ProcessProduct, ProductCardResult } from './dto';
import { PaginationRequest } from '@/repositories/database/base.repository';
import { ChatMessage } from '@/domains/chat.domain';

export interface ProductService {
    getProductByStoreSlugAndProductSlug(
        storeId: string,
        slug: string,
    ): Promise<Product>;
    askProduct(
        userId: string,
        storeSlug: string,
        productSlug: string,
        message: string,
    ): AsyncGenerator<string>;
    getProductChats(
        userId: string,
        storeSlug: string,
        productSlug: string,
    ): Promise<ChatMessage[] | null>;
    getProductCards(
        q: PaginationRequest,
        categoryCode?: string,
        storeSlug?: string,
        exceptProductSlug?: string,
    ): Promise<ProductCardResult>;
    createProduct(userId: string, req: ProcessProduct): Promise<void>;
}
