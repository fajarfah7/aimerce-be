import express from 'express';
import { getRouter } from '@/routes/main.route';
import env from './config/env.config';
import cors from 'cors';
import { bootstrap } from './bootstrap/app.bootstrap';

const startApp = async () => {
    const app = express();

    // 1. Wait for all infrastructure (Redis, DB, etc.)
    const controller = await bootstrap();

    // 2. Initialize Middleware
    app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // 3. Initialize Router with the injected controller
    const router = getRouter(controller);
    app.use(router);

    // 4. Start listening ONLY after everything above succeeded
    app.listen(env.APP_PORT, () => {
        console.log(
            `✅ Server running on http://${env.APP_HOST}:${env.APP_PORT}`,
        );
    });
};

// Catch errors during startup
startApp().catch((err) => {
    console.error('💥 Failed to start app:', err);
    process.exit(1);
});
