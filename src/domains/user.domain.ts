export type User = {
    id: string;
    name: string;
    email: string;
    phone_number: string;
    username: string;
    photo_profile: string | null;
    encrypted_password: string;
    token_version: number;
    role_id: string;
    created_at: Date;
    updated_at: Date;
};
