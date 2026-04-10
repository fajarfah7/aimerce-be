import { createClient } from 'redis';

export const newRedisClient = async (url: string) => {
    const client = createClient({ url });
    client.on('error', (err) => {
        console.error('Redis error:', err);
    });
    client.on('connect', () => {
        console.log('Redis connecting...');
    });
    client.on('ready', () => {
        console.log('Redis ready');
    });

    await client.connect();

    return client;
};

export type TRedisClient = Awaited<ReturnType<typeof newRedisClient>>;
