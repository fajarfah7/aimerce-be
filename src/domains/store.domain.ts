export type Store = {
    id: string;
    user_id: string;
    slug: string;
    name: string;
    email: string;
    phone_number: string;
    logo?: string | null;
    status: string;
    ratting: string; // decimal(3,2)
    address: string;
    description: string;
    created_at: Date;
    updated_at: Date;
};
