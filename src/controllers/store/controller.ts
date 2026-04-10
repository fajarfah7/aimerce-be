import { StoreService } from '@/services/store/contract';
import { StoreController } from './contract';
import { Request, Response } from 'express';
import {
    formatResponseError,
    formatResponseSuccess,
    HTTPStatus,
    ResponseError,
    ResponseSuccess,
} from '../response.controller';
import { CreateStoreRequestSchema } from './dto';
import { getUrlParams } from '@/util/url-params.pkg';
import { StringSchema } from '../zod.controller';

export function createStoreController(
    storeService: StoreService,
): StoreController {
    return {
        async createStore(req: Request, res: Response) {
            // return res.status(200).json({
            //     message: 'success',
            //     data: null,
            //     http_status: 200,
            // });
            try {
                const userId: string = StringSchema('id').parse(
                    req.credentials?.id,
                );
                const payload = CreateStoreRequestSchema.parse(req.body);

                await storeService.createStore(userId, payload);

                const response: ResponseSuccess<null> =
                    formatResponseSuccess(HTTPStatus.CREATED, null);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
        async updateStoreLogo(req: Request, res: Response) {
            try {
                const userId: string = StringSchema('user_id').parse(
                    req.credentials?.user_id,
                );
                const storeId: string = StringSchema('store_id').parse(
                    getUrlParams(req.params.store_id),
                );
                const logo: string = StringSchema('logo').parse(req.body);

                await storeService.updateStoreLogo(userId, storeId, logo);
                const response: ResponseSuccess<null> =
                    formatResponseSuccess(HTTPStatus.OK, null);
                return res.status(response.http_status).json(response);
            } catch (e: unknown) {
                const error: ResponseError = formatResponseError(e);
                return res.status(error.http_status).json(error);
            }
        },
    };
}
