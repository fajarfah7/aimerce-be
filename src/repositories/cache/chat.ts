import { ChatMessage } from '@/domains/chat.domain';

export interface CacheChatRepository {
    addMessage(key: string, msg: ChatMessage): Promise<void>;
    getMessages(key: string): Promise<ChatMessage[]>;
    delMessages(key: string): Promise<void>;
}
