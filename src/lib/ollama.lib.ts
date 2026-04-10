import { Ollama } from 'ollama';

export const newOllama = (endpoint: string): Ollama => {
    return new Ollama({ host: endpoint });
};
