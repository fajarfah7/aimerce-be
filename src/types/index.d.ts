import { JwtPayload } from 'jsonwebtoken';
import 'multer';

declare global {
    namespace Express {
        interface Request {
            credentials?: JwtPayload;
        }
    }
}
export {};
