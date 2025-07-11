// import { getOrderById } from './order.service';
import { backAction } from '../constants/api.constant';
import HttpService from './http.service';
import { SendParams } from './types/http';
import {
    MyPlanType,
    PaymentInfo,
    PaymentInfoResType,
    PaymentStatusCheckResType,
    PaymentStatusCheckType,
    PLAN_STATUS,
    PlanType,
    TransactionType,
    VendorPlanType,
} from './types/plans';

export class PlanService extends HttpService {
    constructor() {
        super();
    }

    getPlans = async (): Promise<PlanType[]> => {
        try {
            const reqData: SendParams = {
                route: 'PLANS',
                method: 'GET',
                backAction: backAction.getPlans,
            };

            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    getMyPlans = async (): Promise<MyPlanType> => {
        try {
            const reqData: SendParams = {
                route: 'PLANS',
                method: 'POST',
                backAction: backAction.getMyPlans,
            };

            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data[0];
        } catch (error) {
            throw error;
        }
    };

    startFreeTrial = async (userPlanId: string): Promise<MyPlanType> => {
        try {
            const reqData: SendParams = {
                route: 'PLANS',
                method: 'POST',
                data: { userPlanId },
                backAction: backAction.startFreeTrial,
            };

            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    changePlanStatus = async (
        userPlanId: string,
        newStatus: PLAN_STATUS
    ): Promise<VendorPlanType> => {
        try {
            const reqData: SendParams = {
                route: 'PLANS',
                method: 'POST',
                data: { userPlanId, newStatus },
                backAction: backAction.changePlanStatus,
            };

            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    initMobilePayment = async (paymentData: PaymentInfo): Promise<PaymentInfoResType> => {
        try {
            const reqData: SendParams = {
                route: 'PAYMENTS',
                method: 'POST',
                data: paymentData,
                backAction: backAction.initMobilePayment,
            };

            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return data;
        } catch (error) {
            throw error;
        }
    };

    checkPaymentStatus = async (
        paymentData: PaymentStatusCheckType
    ): Promise<{ data: PaymentStatusCheckResType; message: string | undefined }> => {
        try {
            const reqData: SendParams = {
                route: 'PAYMENTS',
                method: 'POST',
                data: paymentData,
                backAction: backAction.checkPaymentStatus,
            };

            const { success, data, message } = await super.send(reqData);
            if (!this.isProd) console.log({ success, data, message });
            if (!success) throw new Error(message);
            return { data, message };
        } catch (error) {
            throw error;
        }
    };

    getPlanTransactions = async (userPlanId: string): Promise<TransactionType[]> => {
        try {
            const reqData: SendParams = {
                route: 'PLANS',
                method: 'POST',
                data: { userPlanId },
                backAction: backAction.getPlanTransactions,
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
