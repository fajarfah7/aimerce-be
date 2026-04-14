import { DatabaseRepository } from '@/repositories/database/base.repository';
import { ProductService } from './contract';
import { Product } from '@/domains/product.domain';
import { ProcessProduct, ProductCardResult } from './dto';
import { getUUIDV4 } from '@/util/uuid.pkg';
import { generateSlug } from '@/util/slug.pkg';
import { AppError } from '@/domains/error.domain';
import {
    HTTPStatus,
    HTTPStatusMessage,
} from '@/controllers/response.controller';
import { PaginationRequest } from '@/repositories/database/base.repository';
import { StorageRepository } from '@/repositories/storage/s3.storage';
import { CacheChatRepository } from '@/repositories/cache/chat';
import { createChatKey } from '@/util/redis.pkg';
import { ChatMessage } from '@/domains/chat.domain';
import { LLMRepository } from '@/repositories/llm/llm.repository';

export function createProductService(
    db: DatabaseRepository,
    storage: StorageRepository,
    cacheChat: CacheChatRepository,
    llm: LLMRepository,
): ProductService {
    return {
        async getProductByStoreSlugAndProductSlug(
            storeSlug: string,
            productSlug: string,
        ): Promise<Product> {
            let product =
                await db.ProductRepository.findByStoreSlugAnProductSlug(
                    storeSlug,
                    productSlug,
                );
            if (!product)
                throw new AppError(
                    'product not found',
                    HTTPStatus.NOT_FOUND,
                );
            if (product.image) {
                const tmpUrl = await storage.getPresignedUrl(
                    product.image,
                );
                product.image = tmpUrl.url;
            }
            return product;
        },
        async *askProduct(
            userId: string,
            storeSlug: string,
            productSlug: string,
            message: string,
        ): AsyncGenerator<string> {
            let product =
                await db.ProductRepository.findByStoreSlugAnProductSlug(
                    storeSlug,
                    productSlug,
                );
            if (!product)
                throw new AppError(
                    'product not found',
                    HTTPStatus.NOT_FOUND,
                );

            const chatKey: string = createChatKey(userId, product.id);

            let chatMessages: ChatMessage[] = [];
            let userMessage: ChatMessage = {
                role: 'user',
                content: message,
            };
            const cacheMessages = await cacheChat.getMessages(chatKey);

            if (cacheMessages.length > 0) {
                cacheMessages.push(userMessage);
                chatMessages = cacheMessages;
            } else {
                let systemMessage: ChatMessage = {
                    role: 'system',
                    content: `You are a helpful Sales Assistant. Your goal is to help customers understand our product.
                Product Name: ${product.name}
                Description: ${product.description}
                ${product.additional_information ? 'Additional Info: ' + JSON.stringify(product.additional_information) : ''}
                
                RULES:
                - Use a professional and persuasive sales tone.
                - Only answer based on the product info provided.
                - If you don't know the answer, say you will check with the team.`,
                };
                // let context: string = '';

                // const content = ;
                chatMessages.push(systemMessage);
                chatMessages.push(userMessage);
            }
            try {
                let fullResponse = '';

                // const words = 'hello world';
                // for (const word of words) {
                //     // Menambahkan jeda waktu (simulasi latensi jaringan)
                //     await new Promise((resolve) =>
                //         setTimeout(resolve, 50),
                //     );
                //     // Menghasilkan (yield) chunk data
                //     yield word + ' ';
                // }

                const stream = llm.chat(chatMessages);
                for await (const chunk of stream) {
                    fullResponse += chunk;
                    yield chunk;
                }

                cacheChat.addMessage(chatKey, userMessage);

                cacheChat.addMessage(chatKey, {
                    role: 'assistant',
                    content: fullResponse,
                });
            } catch (e: unknown) {
                throw new AppError(
                    HTTPStatusMessage[HTTPStatus.INTERNAL_SERVER_ERROR],
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    e,
                );
            }
        },
        async getProductChats(
            userId: string,
            storeSlug: string,
            productSlug: string,
        ): Promise<ChatMessage[] | null> {
            let product =
                await db.ProductRepository.findByStoreSlugAnProductSlug(
                    storeSlug,
                    productSlug,
                );
            if (!product)
                throw new AppError(
                    'product not found',
                    HTTPStatus.NOT_FOUND,
                );

            const chatKey: string = createChatKey(userId, product.id);

            return await cacheChat.getMessages(chatKey);
        },
        async getProductCards(
            q: PaginationRequest,
            categoryCode?: string,
            storeSlug?: string,
            exceptProductSlug?: string,
        ): Promise<ProductCardResult> {
            try {
                let data = await db.ProductRepository.findProductCards(
                    q,
                    categoryCode,
                    storeSlug,
                    exceptProductSlug,
                );
                if (data && data.length > 0) {
                    data = await Promise.all(
                        data.map(async (item) => {
                            if (item.image) {
                                const tmpUrl =
                                    await storage.getPresignedUrl(
                                        item.image,
                                    );
                                return {
                                    ...item,
                                    image: tmpUrl.url,
                                };
                            }

                            return item;
                        }),
                    );
                }
                const totalData =
                    await db.ProductRepository.countProductCards(q);
                let totalPage: number | null = null;
                if (totalData && q.per_page) {
                    totalPage = Math.ceil(totalData / q.per_page);
                }
                const result: ProductCardResult = {
                    data: data,
                    total_data: totalData,
                    total_page: totalPage,
                };
                return result;
            } catch (e: unknown) {
                throw new AppError(
                    HTTPStatusMessage[HTTPStatus.INTERNAL_SERVER_ERROR],
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    e,
                );
            }
        },
        async createProduct(
            userId: string,
            req: ProcessProduct,
        ): Promise<void> {
            // CHECK CATEGORY
            const category = await db.CategoryRepository.findByCode(
                req.category_code,
            );
            if (!category)
                throw new AppError(
                    'category not found',
                    HTTPStatus.NOT_FOUND,
                );

            // CHECK STORE
            const store = await db.StoreRepository.findByUserId(userId);
            if (!store)
                throw new AppError(
                    'store not found',
                    HTTPStatus.NOT_FOUND,
                );
            if (store.user_id !== userId)
                throw new AppError('forbidden', HTTPStatus.FORBIDDEN);

            // CHECK SKU
            const productSku =
                await db.ProductRepository.findByStoreIdAndSku(
                    store.id,
                    req.sku,
                );
            if (productSku)
                throw new AppError(
                    'sku already exist',
                    HTTPStatus.BAD_REQUEST,
                );

            const slug = generateSlug(req.name);

            try {
                await db.Trx.run(async (db) => {
                    const id = await getUUIDV4();
                    const product: Product = {
                        id: id,
                        store_id: store.id,
                        category_id: category.id,
                        slug: slug,
                        sku: req.sku,
                        name: req.name,
                        image: req.image,
                        description: req.description,
                        additional_information: req.additional_information,
                        uom: req.uom,
                        price: req.price,
                        expired_at: req.expired_at,
                        status: '',
                        quantity_available: req.quantity,
                        created_at: new Date(),
                        updated_at: new Date(),
                    };

                    await db.ProductRepository.create(product);
                });
            } catch (e: unknown) {
                throw new AppError(
                    HTTPStatusMessage[HTTPStatus.INTERNAL_SERVER_ERROR],
                    HTTPStatus.INTERNAL_SERVER_ERROR,
                    e,
                );
            }
        },
    };
}
