import { Role } from '@/domains/role.domain';

export interface RoleRepository {
    findById(id: string): Promise<Role | null>;
    findByCode(code: string): Promise<Role | null>;
}
