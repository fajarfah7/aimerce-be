import { Request, Response, Router } from 'express';
// import { bootstrap } from '@/bootstrap/app.bootstrap';
import { authMiddleware } from '@/middlewares/auth.middleware';
import multer from 'multer';
import { Controller } from '@/controllers/base';

const upload = multer({ storage: multer.memoryStorage() });

export const getRouter = (controller: Controller): Router => {
    const router = Router();

    // CHECK HEALTH
    router.get('/healthz', (_: Request, res: Response) => {
        res.json({ message: 'server is ok' });
    });

    // AUTH
    router.post('/register', controller.Auth.register);
    router.post('/login', controller.Auth.login);
    router.post('/refresh-token', controller.Auth.refreshToken);

    // PRODUCT
    router.get('/products', controller.Product.getProductCards);
    router.get(
        '/product/:store_slug/:product_slug',
        controller.Product.getProductByStoreSlugAndProductSlug,
    );

    // --- GUARDED ROUTES ---

    // STORE
    router.post(
        '/account/store/create',
        authMiddleware,
        controller.Store.createStore,
    );

    // PRODUCT
    router.get(
        '/product/chat/:store_slug/:product_slug',
        authMiddleware,
        controller.Product.getProductChat,
    );
    router.post(
        '/product/chat/:store_slug/:product_slug',
        authMiddleware,
        controller.Product.askProduct,
    );
    router.post(
        '/account/product/add',
        authMiddleware,
        controller.Product.createProduct,
    );

    // FILE
    router.post(
        '/storage/upload',
        authMiddleware,
        upload.single('file'),
        controller.Storage.uploadFile,
    );
    router.get(
        '/storage/get-presigned-url',
        authMiddleware,
        controller.Storage.getPresignedUrl,
    );

    return router;
};
