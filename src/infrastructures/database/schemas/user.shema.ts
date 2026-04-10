import { ColumnType, Generated } from 'kysely';

export type UserTable = {
    id: string; // UUID stored as string in TS
    name: string;
    email: string;
    phone_number: string;
    username: string;
    photo_profile: string | null;
    encrypted_password: string;
    token_version: Generated<number>;
    role_id: string;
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
};
