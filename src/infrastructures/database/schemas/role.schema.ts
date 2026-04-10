import { ColumnType } from 'kysely';

export interface RoleTable {
    id: string;
    name: string;
    code: string;
    created_at: ColumnType<
        Date, // SELECT type
        never, // INSERT type (DB default)
        never // UPDATE type
    >;
}
