import { ProductService } from '@/services/product/contract';
import { ProductController } from './contract';
import {
    ResponseSuccess,
    ResponseError,
    formatResponseError,
    HTTPStatus,
    HTTPStatusMessage,
    formatResponseSuccess,
    PaginationResponse,
} from '@/controllers/response.controller';
import { getUrlParams } from '@/util/url-params.pkg';
import { Request, Response } from 'express';
import { Product, ProductCard } from '@/domains/product.domain';
import { AskProductSchema, ProcessProductSchema } from './dto';
import { StringSchema } from '../zod.controller';
import {
    getOffset,
    PaginationRequest,
} from '@/repositories/database/base.repository';
import { ProductCardResult } from '@/services/product/dto';
import { ChatMessage } from '@/domains/chat.domain';

export function createProductController(
    productService: ProductService,
): ProductController {
    return {
        async getProductByStoreSlugAndProductSlug(
            req: Request,
            res: Response,
        ) {
            try {
                const storeSlug: string = StringSchema('store_slug').parse(
                    getUrlParams(req.params.store_slug),
                );

                const productSlug: string = StringSchema(
                    'product_slug',
                ).parse(getUrlParams(req.params.product_slug));

                const product =
                    await productService.getProductByStoreSlugAndProductSlug(
                        storeSlug,
                        productSlug,
                    );
                if (!product) {
                    const error: ResponseError = {
                        message: HTTPStatusMessage[HTTPStatus.NOT_FOUND],
                        http_status: HTTPStatus.NOT_FOUND,
                    };
                    return res.status(error.http_status).json(error);
                }
                const response: ResponseSuccess<Product> =
                    formatResponseSuccess(HTTPStatus.OK, product);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
        async askProduct(req: Request, res: Response) {
            try {
                const userId: string = StringSchema('id').parse(
                    req.credentials?.id,
                );

                const storeSlug: string = StringSchema('store_slug').parse(
                    getUrlParams(req.params.store_slug),
                );

                const productSlug: string = StringSchema(
                    'product_slug',
                ).parse(getUrlParams(req.params.product_slug));

                const parsed = AskProductSchema.parse(req.body);

                res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                res.setHeader('Transfer-Encoding', 'chunked');

                const stream = productService.askProduct(
                    userId,
                    storeSlug,
                    productSlug,
                    parsed.message,
                );

                for await (const chunk of stream) {
                    res.write(chunk);
                }
                res.end();
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                if (!res.headersSent) {
                    res.status(error.http_status).json(error);
                } else {
                    res.end();
                }
            }
        },
        async getProductChat(req: Request, res: Response) {
            try {
                const userId: string = StringSchema('id').parse(
                    req.credentials?.id,
                );
                const storeSlug: string = StringSchema('store_slug').parse(
                    getUrlParams(req.params.store_slug),
                );
                const productSlug: string = StringSchema(
                    'product_slug',
                ).parse(getUrlParams(req.params.product_slug));

                const chats: ChatMessage[] | null =
                    await productService.getProductChats(
                        userId,
                        storeSlug,
                        productSlug,
                    );

                const response: ResponseSuccess<ChatMessage[] | null> =
                    formatResponseSuccess(HTTPStatus.OK, chats);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                console.log('error ==>', e);
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
        async getProductCards(req: Request, res: Response) {
            try {
                // PAGE
                const pageStr = req.query.page as string | undefined;
                const page: number | null = pageStr
                    ? parseInt(pageStr)
                    : null;

                // PER_PAGE
                const perPageStr = req.query.per_page as
                    | string
                    | undefined;
                const perPage: number | null = perPageStr
                    ? parseInt(perPageStr)
                    : null;

                // SEARCH
                const searchRaw = req.query.search as string | undefined;
                let search: string | null = null;
                if (searchRaw !== undefined) search = searchRaw;

                const categoryCode = req.query.category_code as
                    | string
                    | undefined;
                const storeSlug = req.query.store_slug as
                    | string
                    | undefined;
                const exceptProductSlug = req.query.except_product_slug as
                    | string
                    | undefined;

                // CREATE PAYLOAD
                let q: PaginationRequest = {
                    page: page || null,
                    per_page: perPage || null,
                    search: search,
                    getOffset: getOffset,
                };

                // GETTING DATA
                const productCards: ProductCardResult =
                    await productService.getProductCards(
                        q,
                        categoryCode,
                        storeSlug,
                        exceptProductSlug,
                    );
                const data = productCards.data;

                // FORMATTING RESULT
                let lastPage: number | null = null;
                if (Number(productCards.total_data))
                    lastPage = productCards.total_data;
                const paginationMeta: PaginationResponse = {
                    page: page,
                    per_page: perPage,
                    last_page: lastPage,
                };

                // RESPONSE
                const response: ResponseSuccess<ProductCard[] | null> =
                    formatResponseSuccess(
                        HTTPStatus.OK,
                        data,
                        paginationMeta,
                    );
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
        async createProduct(req: Request, res: Response) {
            try {
                const userId: string = StringSchema('id').parse(
                    req.credentials?.id,
                );

                const parsed = ProcessProductSchema.parse(req.body);

                await productService.createProduct(userId, parsed);
                const response: ResponseSuccess<null> =
                    formatResponseSuccess(HTTPStatus.OK, null);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
    };
}
