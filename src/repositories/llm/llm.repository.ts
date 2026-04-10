import { ChatMessage } from '@/domains/chat.domain';

export interface LLMRepository {
    chat(messages: ChatMessage[]): AsyncGenerator<string>;
}
