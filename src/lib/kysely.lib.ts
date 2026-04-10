import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import { type KyselyDatabaseSchema } from '@/infrastructures/database/schemas/schema';

export const newKysely = (
    host: string,
    port: number,
    db: string,
    user: string,
    pswd: string,
): Kysely<KyselyDatabaseSchema> => {
    return new Kysely<KyselyDatabaseSchema>({
        dialect: new PostgresDialect({
            pool: new Pool({
                host: host,
                port: port,
                database: db,
                user: user,
                password: pswd,
            }),
        }),
    });
};
