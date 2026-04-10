import {
    LoginRequest,
    RegisterRequest,
    RefreshTokenRequest,
    LoginResponse,
} from './dto';

export interface AuthService {
    register(req: RegisterRequest): Promise<void>;
    login(req: LoginRequest): Promise<LoginResponse>;
    refreshToken(req: RefreshTokenRequest): Promise<string>;
}
