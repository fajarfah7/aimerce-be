type AdditionalInformation = {
    name: string;
    value: string;
};

export type Product = {
    id: string; // UUID
    store_id: string; // UUID (FK)
    category_id: string;
    slug: string; // varchar(255)
    sku: string; // varchar(255)
    name: string; // varchar(255)
    image: string;
    description: string; // text
    additional_information: AdditionalInformation[] | null; // jsonb nullable
    uom: string; // varchar(20)
    // Decimal(12,2) → use string (avoid JS float precision bug)
    price: string;
    expired_at: Date | null; // timestamptz
    status: string; // varchar(30)
    quantity_available: number; // integer
    created_at: Date;
    updated_at: Date;
};

export type ProductCard = {
    slug: string;
    name: string;
    description: string;
    store_slug: string;
    store_name: string;
    image: string;
    price: string;
    quantity_available: number;
    expired_at: Date | null;
};
