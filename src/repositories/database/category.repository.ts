import { Category } from '@/domains/category.domain';

export interface CategoryRepository {
    findByCode(code: string): Promise<Category | null>;
    findCategories(): Promise<Category[]>;
}
