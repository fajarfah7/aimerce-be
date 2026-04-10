import { createCacheChatRepository } from '@/infrastructures/redis/impl.cache.chat';
import { TRedisClient } from '@/lib/redist.lib';
import { CacheChatRepository } from '@/repositories/cache/chat';

export function newCacheChatRepository(
    client: TRedisClient,
): CacheChatRepository {
    return createCacheChatRepository(client);
}
