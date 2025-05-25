import HttpService from './http.service';
import { SendParams } from './types/http';
import { backAction } from '../constants/api.constant';
import { InitPaymentResponseType, InitPaymentStatusCheckResponseType, InitPaymentStatusCheckType, InitPaymentType } from "./types/payment";

export class PaymentService extends HttpService {
    constructor() {
        super();
    }

    initMobilePayment = async (
        paymentData: InitPaymentType
    ): Promise<{
        success: boolean;
        data: InitPaymentResponseType;
        message: string | undefined;
    }> => {
        try {
            const reqData: SendParams = {
                route: 'PAYMENTS',
                method: 'POST',
                data: paymentData,
                backAction: backAction.initMobilePayment,
            };

            console.log({ reqData });
            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return { success, data, message };
        } catch (error) {
            throw error;
        }
    };

    checkPaymentStatus = async (
        paymentData: InitPaymentStatusCheckType
    ): Promise<{
        success: boolean;
        data: InitPaymentStatusCheckResponseType;
        message: string | undefined;
    }> => {
        try {
            const reqData: SendParams = {
                route: 'PAYMENTS',
                method: 'POST',
                data: paymentData,
                backAction: backAction.checkPaymentStatus,
            };

            console.log({ reqData });
            const { success, data, message } = await super.send(reqData);
            console.log({ success, data, message });
            if (!success) throw new Error(message);
            return { success, data, message };
        } catch (error) {
            throw error;
        }
    };
}
