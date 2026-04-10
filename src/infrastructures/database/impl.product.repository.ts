import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from './schemas/schema';
import { ProductRepository } from '@/repositories/database/product.repository';
import { Product, ProductCard } from '@/domains/product.domain';
import { sql } from 'kysely';
import { PaginationRequest } from '@/repositories/database/base.repository';

export function createProductRepository(
    db: Kysely<KyselyDatabaseSchema>,
): ProductRepository {
    const _product = 'products';
    return {
        async countProductCards(
            q: PaginationRequest,
            categoryCode?: string,
            storeSlug?: string,
            exceptProductSlug?: string,
        ): Promise<number | null> {
            let stmt = db
                .selectFrom(_product)
                .leftJoin('stores', 'stores.id', 'products.store_id')
                .leftJoin(
                    'categories',
                    'products.category_id',
                    'categories.id',
                )
                .select(({ fn }) => [
                    fn.count('stores.id').$castTo<number>().as('total'),
                ]);

            if (categoryCode) {
                stmt = stmt.where('categories.code', '=', categoryCode);
            }

            if (storeSlug) {
                stmt = stmt.where('stores.slug', '=', storeSlug);
            }

            if (exceptProductSlug) {
                stmt = stmt.where(
                    'products.slug',
                    '!=',
                    exceptProductSlug,
                );
            }

            if (q.search) {
                const search = `%${q.search}%`;
                stmt = stmt.where((eb) =>
                    eb.or([
                        eb('products.name', 'ilike', search),
                        eb('products.description', 'ilike', search),
                    ]),
                );
            }
            let result = await stmt.executeTakeFirst();
            if (!result) return null;
            return result.total;
        },
        async findProductCards(
            q: PaginationRequest,
            categoryCode?: string,
            storeSlug?: string,
            exceptProductSlug?: string,
        ): Promise<ProductCard[] | null> {
            let stmt = db
                .selectFrom(_product)
                .leftJoin('stores', 'stores.id', 'products.store_id')
                .leftJoin(
                    'categories',
                    'products.category_id',
                    'categories.id',
                )
                .select((eb) => [
                    'products.slug',
                    'products.name',
                    'products.description',
                    eb.ref('stores.slug').as('store_slug'),
                    eb.ref('stores.name').as('store_name'),
                    'products.image',
                    'products.price',
                    'products.quantity_available',
                    'products.expired_at',
                ]);

            if (categoryCode) {
                stmt = stmt.where('categories.code', '=', categoryCode);
            }

            if (storeSlug) {
                stmt = stmt.where('stores.slug', '=', storeSlug);
            }

            if (exceptProductSlug) {
                stmt = stmt.where(
                    'products.slug',
                    '!=',
                    exceptProductSlug,
                );
            }

            if (q.search) {
                const search = `%${q.search}%`;
                stmt = stmt.where((eb) =>
                    eb.or([
                        eb('products.name', 'ilike', search),
                        eb('products.description', 'ilike', search),
                    ]),
                );
            }
            const offset = q.getOffset(q.page, q.per_page);
            if (offset > 0) {
                stmt = stmt.offset(offset);
                stmt = stmt.limit(q.per_page);
            }

            const result = (await stmt.execute()) as ProductCard[];

            if (!result) return null;

            return result;
        },

        async findByStoreIdAndSku(
            storeId: string,
            sku: string,
        ): Promise<Product | null> {
            const row = await db
                .selectFrom(_product)
                .selectAll()
                .where('store_id', '=', storeId)
                .where('sku', '=', sku)
                .executeTakeFirst();
            if (!row) return null;

            return {
                id: row.id,
                store_id: row.store_id,
                category_id: row.category_id,
                slug: row.slug,
                sku: row.sku,
                name: row.name,
                image: row.image,
                description: row.description,
                additional_information: row.additional_information,
                uom: row.uom,
                price: row.price,
                expired_at: row.expired_at,
                status: row.status,
                quantity_available: row.quantity_available,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async findByStoreSlugAnProductSlug(
            storeSlug: string,
            productSlug: string,
        ): Promise<Product | null> {
            const row = await db
                .selectFrom(_product)
                .leftJoin('stores', 'stores.id', 'products.store_id')
                .select([
                    'products.id',
                    'products.store_id',
                    'products.category_id',
                    'products.slug',
                    'products.sku',
                    'products.name',
                    'products.image',
                    'products.description',
                    'products.additional_information',
                    'products.uom',
                    'products.price',
                    'products.expired_at',
                    'products.status',
                    'products.quantity_available',
                    'products.created_at',
                    'products.updated_at',
                ])
                .where('stores.slug', '=', storeSlug)
                .where('products.slug', '=', productSlug)
                .executeTakeFirst();
            if (!row) return null;

            return {
                id: row.id,
                store_id: row.store_id,
                category_id: row.category_id,
                slug: row.slug,
                sku: row.sku,
                name: row.name,
                image: row.image,
                description: row.description,
                additional_information: row.additional_information,
                uom: row.uom,
                price: row.price,
                expired_at: row.expired_at,
                status: row.status,
                quantity_available: row.quantity_available,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async findById(id: string): Promise<Product | null> {
            const row = await db
                .selectFrom(_product)
                .selectAll()
                .where('id', '=', id)
                .executeTakeFirst();
            if (!row) return null;

            return {
                id: row.id,
                store_id: row.store_id,
                category_id: row.category_id,
                slug: row.slug,
                sku: row.sku,
                name: row.name,
                image: row.image,
                description: row.description,
                additional_information: row.additional_information,
                uom: row.uom,
                price: row.price,
                expired_at: row.expired_at,
                status: row.status,
                quantity_available: row.quantity_available,
                created_at: row.created_at,
                updated_at: row.updated_at,
            };
        },

        async create(product: Product): Promise<Product> {
            const result = await db
                .insertInto(_product)
                .values({
                    id: product.id,
                    store_id: product.store_id,
                    category_id: product.category_id,
                    slug: product.slug,
                    sku: product.sku,
                    name: product.name,
                    image: product.image,
                    description: product.description,

                    additional_information: product.additional_information
                        ? sql`${JSON.stringify(product.additional_information)}::jsonb`
                        : null,

                    uom: product.uom,
                    price: product.price,
                    expired_at: product.expired_at,
                    status: product.status,
                    quantity_available: product.quantity_available,
                    created_at: product.created_at,
                    updated_at: product.updated_at,
                })
                .returningAll()
                .executeTakeFirstOrThrow();

            return result;
        },
    };
}
