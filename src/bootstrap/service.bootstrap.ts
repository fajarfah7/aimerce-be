import { CacheChatRepository } from '@/repositories/cache/chat';
import { DatabaseRepository } from '@/repositories/database/base.repository';
import { LLMRepository } from '@/repositories/llm/llm.repository';
import { StorageRepository } from '@/repositories/storage/s3.storage';
import { createAuthService } from '@/services/auth/service';
import { Service } from '@/services/base';
import { createProductService } from '@/services/product/service';
import { createStorageService } from '@/services/storage/service';
import { createStoreService } from '@/services/store/service';

export function newService(
    dbRepository: DatabaseRepository,
    storageRepository: StorageRepository,
    cacheChatRepository: CacheChatRepository,
    llmRepository: LLMRepository,
): Service {
    return {
        Auth: createAuthService(dbRepository),
        Store: createStoreService(dbRepository),
        Product: createProductService(
            dbRepository,
            storageRepository,
            cacheChatRepository,
            llmRepository,
        ),
        Storage: createStorageService(storageRepository),
    };
}
