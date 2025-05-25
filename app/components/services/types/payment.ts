import { PaymentMethod, PaymentStatus } from './products';

type GATEWAY = 'MYCOOLPAY' | 'NOTCHPAY';

export interface InitPaymentType {
    orderId: string;
    paymentInfo: {
        amount: number;
        phone: string;
        name: string;
        currency?: string;
        reason?: string;
        email?: string;
    };
    paymentType: PaymentMethod;
}

export interface InitPaymentResponseType {
    amount: number;
    paymentMethod: PaymentMethod;
    transactionId: string;
    _id: string;
    status: string;
    gateway: GATEWAY;
    orderId: string;
    ussdCode: string;
}

export interface InitPaymentStatusCheckType {
    paymentId: string;
    transaction_ref?: string;
}

export interface InitPaymentStatusCheckResponseType {
    paymentMethod: PaymentMethod;
    transactionId: string;
    _id: string;
    status: PaymentStatus;
    gateway: GATEWAY;
}
