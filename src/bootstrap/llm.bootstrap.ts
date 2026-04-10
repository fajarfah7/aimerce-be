import { createLLMRepository } from '@/infrastructures/ollama/impl.llm';
import { LLMRepository } from '@/repositories/llm/llm.repository';
import { Ollama } from 'ollama';

export const newLLMRepository = (ollama: Ollama): LLMRepository => {
    return createLLMRepository(ollama);
};
