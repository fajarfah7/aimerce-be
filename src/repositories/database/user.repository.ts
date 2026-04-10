import { User } from '@/domains/user.domain';

export interface UserRepository {
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findByUsername(username: string): Promise<User | null>;
    create(user: User): Promise<User>;
    update(user: User): Promise<User>;
    deleteById(id: string): Promise<boolean>;
}
