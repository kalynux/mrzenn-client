// import { getOrderById } from './order.service';
import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { DeliveryInfo } from './types/delivery';
import { SendParams } from './types/http';
import { ProductType } from './types/products';

export class DeliveryService extends HttpService {
    constructor() {
        super();
    }

    addDeliveryInfo = async (deliveryData: DeliveryInfo): Promise<any> => {
        try {
            const reqData: SendParams = {
                route: 'DELIVERY',
                method: 'POST',
                data: deliveryData,
                backAction: backAction.addDeliveryInfo,
            };

            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };
}
