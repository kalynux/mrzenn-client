// import { getOrderById } from './order.service';
import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { SendParams } from './types/http';
import { Product } from './types/products';

export class ProductService extends HttpService {
    constructor() {
        super();
    }

    getProductById = async (productId: string): Promise<Product> => {
        try {
            const reqData: SendParams = {
                route: 'PRODUCTS',
                method: 'POST',
                data: { productId },
                backAction: backAction.getProductById,
            };

            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data[0];
        } catch (error) {
            throw error;
        }
    };
}
