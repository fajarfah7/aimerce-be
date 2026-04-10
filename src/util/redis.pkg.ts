export const createChatKey = (
    userId: string,
    productId: string,
): string => {
    return `chat:v1:${userId}:${productId}`;
};
