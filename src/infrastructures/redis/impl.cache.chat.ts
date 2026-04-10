import { CacheChatRepository } from '@/repositories/cache/chat';
import { ChatMessage } from '@/domains/chat.domain';
import { TRedisClient } from '@/lib/redist.lib';

export function createCacheChatRepository(
    client: TRedisClient,
): CacheChatRepository {
    return {
        async addMessage(key: string, msg: ChatMessage): Promise<void> {
            await client
                .multi()
                .rPush(key, JSON.stringify(msg))
                .lTrim(key, -20, -1)
                .expire(key, 4320)
                .exec();
        },
        async getMessages(key: string): Promise<ChatMessage[]> {
            const raw = await client.lRange(key, 0, -1);
            const msgs = raw.map((msg) => {
                return JSON.parse(msg) as ChatMessage;
            });
            return msgs;
        },
        async delMessages(key: string): Promise<void> {
            await client.del(key);
            return;
        },
    };
}
