export type PLAN_STATUS = 'ACTIVE' | 'INACTIVE' | 'EXPIRED';
export type PAYMENT_STATUS = 'COMPLETE' | 'SUCCESS' | 'FAILED' | 'PROCESSING' | 'PENDING';

export interface MyPlanType {
    _id: string;
    planId: PlanType;
    plan_type: string;
    balance: number;
    conversations: number;
    price: number;
    status: PLAN_STATUS;
    start_date: Date;
    end_date?: Date;
    availability: boolean;
    last_charged?: Date;
    vendorId: string;
}

export interface VendorPlanType {
    _id: string;
    planId: string;
    plan_type: string;
    balance: number;
    conversations: number;
    price: number;
    status: PLAN_STATUS;
    start_date: Date;
    end_date?: Date;
    availability: boolean;
    last_charged?: Date;
}

export interface PlanType {
    _id: string;
    name: string;
    type: 'FIX' | 'AUTO';
    actual_price: number;
    promotion_price: number;
    promotion: boolean;
    duration: number;
    interaction: {
        [key: string]: number;
    };
    options: {
        [key: string]: number | boolean | string;
    };
    conversation_limit: number;
    features: string[];
    currency: string;
}

export interface PaymentInfo {
    planId: string;
    paymentType: 'MOMO' | 'OM' | 'MOBILE';
    paymentInfo: {
        amount: number;
        phone: string;
        name: string;
        currency?: string;
        reason?: string;
        email?: string;
    };
}

export interface PaymentInfoResType {
    amount: number;
    paymentMethod: 'MOMO' | 'OM' | 'MOBILE';
    transactionId: string;
    _id: string;
    status: string;
    gateway: 'MYCOOLPAY' | 'NOTCHPAY';
    orderId: string;
    ussdCode: string;
}

export interface PaymentStatusCheckType {
    paymentId: string;
    transaction_ref?: string;
}

export interface PaymentStatusCheckResType {
    paymentMethod: 'MOMO' | 'OM' | 'MOBILE';
    transactionId: string;
    _id: string;
    status: PAYMENT_STATUS;
    gateway: 'MYCOOLPAY' | 'NOTCHPAY';
}

export interface TransactionType {
    _id: string;
    payerId: string;
    typeId: string;
    amount: number;
    paymentMethod: 'MOMO' | 'OM' | 'MOBILE';
    status: PAYMENT_STATUS;
    gateway: 'MYCOOLPAY' | 'NOTCHPAY';
    transactionId: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserPlanLimitType {
    maxGalleryImages: number;
    maxFaqs: number;
    maxProducts: number;
}

export interface UserPlanState {
    userPlan: MyPlanType | null;
    isLoading: boolean;
    getPlan: () => Promise<{ error: boolean | string } | MyPlanType>;
    clearPlan: () => void;
}
