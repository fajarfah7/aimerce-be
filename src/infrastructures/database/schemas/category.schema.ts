import { ColumnType } from 'kysely';

export interface CategoryTable {
    id: string;
    name: string;
    code: string;
    created_at: ColumnType<
        Date, // GET
        Date | never, // INSERT
        Date | never // UPDATE
    >;
    updated_at: ColumnType<
        Date, // GET
        Date | never, // INSERT
        Date | never // UPDATE
    >;
}
