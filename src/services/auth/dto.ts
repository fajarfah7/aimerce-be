export type RegisterRequest = {
    name: string;
    email: string;
    username: string;
    phone_number: string;
    password: string;
};

export type LoginRequest = {
    username: string;
    password: string;
};

export type RefreshTokenRequest = {
    token: string;
};

export type LoginResponse = {
    access_token: string;
    refresh_token: string;
};
