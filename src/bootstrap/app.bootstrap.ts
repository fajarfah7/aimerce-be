import { Kysely } from 'kysely';
import { KyselyDatabaseSchema } from '@/infrastructures/database/schemas/schema';
import { newKysely } from '@/lib/kysely.lib';
import env from '@/config/env.config';
import { DatabaseRepository } from '@/repositories/database/base.repository';
import { newDBRepository } from './db.repository.bootstrap';
import { Service } from '@/services/base';
import { newService } from './service.bootstrap';
import { Controller } from '@/controllers/base';
import { newController } from './controller.bootstrap';
import { S3Client } from '@aws-sdk/client-s3';
import { newStorageRepository } from './storage.repository.bootstrap';
import { newS3 } from '@/lib/s3.lib';
import { StorageRepository } from '@/repositories/storage/s3.storage';
import { newRedisClient, TRedisClient } from '@/lib/redist.lib';
import { CacheChatRepository } from '@/repositories/cache/chat';
import { newCacheChatRepository } from './cache.chat.bootstrap';
import { Ollama } from 'ollama';
import { newOllama } from '@/lib/ollama.lib';
import { LLMRepository } from '@/repositories/llm/llm.repository';
import { newLLMRepository } from './llm.bootstrap';

export const bootstrap = async (): Promise<Controller> => {
    // 1. Sync initializations (if they aren't async)
    const kyselyConn: Kysely<KyselyDatabaseSchema> = newKysely(
        env.DB_HOST,
        env.DB_PORT,
        env.DB,
        env.DB_USERNAME,
        env.DB_PASSWORD,
    );

    const s3: S3Client = newS3(
        env.S3_ENDPOINT,
        env.S3_ACCESS_KEY,
        env.S3_SECRET_KEY,
    );

    const ollama: Ollama = newOllama(env.LLM_URL);

    // 2. Async initializations (Crucial FIX)
    // You MUST await the client so 'redis' is TRedisClient, not Promise<TRedisClient>
    const redis: TRedisClient = await newRedisClient(env.REDIS_URL);

    // 3. Dependency Injection
    const cacheChat: CacheChatRepository = newCacheChatRepository(redis);
    const llm: LLMRepository = newLLMRepository(ollama);
    const storage: StorageRepository = newStorageRepository(
        s3,
        env.S3_BUCKET,
    );
    const db: DatabaseRepository = newDBRepository(kyselyConn);

    const srv: Service = newService(db, storage, cacheChat, llm);

    // 4. Return the final controller
    return newController(srv);
};
