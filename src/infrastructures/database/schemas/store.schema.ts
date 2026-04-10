import { ColumnType } from 'kysely';

export interface StoreTable {
    id: string; // UUID
    user_id: string; // UUID (FK)
    slug: string; // varchar(255) UNIQUE
    name: string; // varchar(255) UNIQUE
    email: string; // varchar(100) UNIQUE
    phone_number: string; // varchar(30) UNIQUE
    logo: string | null; // nullable varchar(255)
    status: string; // varchar(50)
    // Decimal(3,2) -> use string to avoid JS floating precision issue
    ratting: string;
    address: string; // text
    description: string; // text
    created_at: ColumnType<
        Date, // SELECT
        Date | undefined, // CREATE
        never // UPDATE
    >;
    updated_at: ColumnType<
        Date, // SELECT
        Date | undefined, // CREATE
        Date | undefined // UPDATE
    >;
}
