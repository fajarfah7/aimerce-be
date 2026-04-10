import { LLMRepository } from '@/repositories/llm/llm.repository';
import { Ollama } from 'ollama';

export function createLLMRepository(ollama: Ollama): LLMRepository {
    return {
        async *chat(
            messages: { role: string; content: string }[],
        ): AsyncGenerator<string> {
            const stream = await ollama.chat({
                model: 'llama3-local:latest',
                messages: messages,
                stream: true,
            });

            for await (const chunk of stream) {
                yield chunk.message.content;
            }
        },
    };
}
