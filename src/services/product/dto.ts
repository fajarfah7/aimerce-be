import { ProductCard } from '@/domains/product.domain';

export type AdditionalInformation = {
    name: string;
    value: string;
};

export type ProcessProduct = {
    category_code: string;
    sku: string; // varchar(255)
    name: string; // varchar(255)
    image: string;
    description: string; // text
    additional_information: AdditionalInformation[] | null; // jsonb nullable
    uom: string; // varchar(20)
    quantity: number;
    price: string;
    expired_at: Date | null; // timestamptz
};

export type ProductCardResult = {
    data: ProductCard[] | null;
    total_data: number | null;
    total_page: number | null;
};

export type AskProductRequest = {
    user_id: string;
    store_id: string;
    product_id: string;
    message: string;
};
