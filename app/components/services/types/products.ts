import { StoreMinInfo } from './store';

export type PaidStatus = true | false | 'paid' | 'partially_paid' | 'unpaid' | 'refunded';
export type PaymentStatus = 'COMPLETE' | 'SUCCESS' | 'FAILED' | 'PROCESSING' | 'PENDING';
export type PaymentMethod = 'MOBILE' | 'MOMO' | 'CASH' | 'OM';

export type OrderStatus = 'PENDING' | 'READ' | 'ON_THE_WAY' | 'DELIVERED' | 'CANCELLED' | 'ON_HOLD';

export type FeeType = 'standard' | 'express';

export interface OrderedBottle {
    _id: string;
    brand: string;
    type: string;
    size: string;
    sizeUnit?: {
        symbol: string;
        label: string;
        _id: string;
    };
    images: string;
}


// Interface for creating a new order
export interface CreateOrderData {
    agencyId: string;
    items: {
        bottleId: string;
        quantity: number;
        unitPrice: number;
    }[];
    payment: {
        method: string;
        payerName: string;
        payerEmail: string;
        payerPhone: string;
    };
    deliveryAddress: {
        address: string;
        description?: string;
    };
}

export interface PaymentTransaction {
    _id: string;
    payerInfo: {
        name?: string;
        firstName?: string;
        lastName?: string;
        role?: string;
    };
    receiverInfo: {
        name?: string;
        firstName?: string;
        lastName?: string;
        role?: string;
    };
    middleManInfo?: {
        name?: string;
        firstName?: string;
        lastName?: string;
        role?: string;
    }; // Only provided for cash payments
    amount: number;
    paymentMethod: PaymentMethod;
    status: PaymentStatus;
    gateway?: string;
    transactionId?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Ordering {
    storeId: string;
    agentId?: string;
    orderItems: { gasBottleId: string; quantity: number }[];
    paymentInfo: {
        paymentMethod: PaymentMethod;
    };
    feeType: FeeType;
    deliveryAddress: string;
}

export interface Ordered {
    _id: string;
    storeId: string;
    orderCode: string;
    totalFee: number;
    totalAmount: number;
    status: OrderStatus;
    paymentInfo: {
        paymentMethod: PaymentMethod;
        paidStatus: PaidStatus;
        amountPaid: number;
        amountLeft: number;
    };
    deliveryAddress: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface FAQ {
    question: string;
    answer: string;
    _id: string;
}

export interface DeliveryFee {
    standard: number;
    express: number;
}

export interface DeliveryAgent {
    _id: string;
    name: string;
    region: string[];
    whatsapp: string;
    delivery_fee: DeliveryFee;
}

export interface Vendor {
    _id: string;
    name: string;
    logo: string[];
    whatsapp: string;
}

export interface Product {
    _id: string;
    product_code: string;
    name: string;
    price: string;
    image: string[];
    gallery: string[];
    description: string;
    isActive: boolean;
    isAvailable: boolean;
    hasDeliveryFee: boolean;
    deliveryMethods: Array<'pickup' | 'home_delivery'>;
    paymentOptions: Array<'mobile_payment' | 'cash_payment'>;
    country: string;
    region: string[];
    pickupAddress?: string;
    faqs: FAQ[];
    vendorId: Vendor;
    deliveryAgentId?: DeliveryAgent;
    createdAt: string;
    updatedAt: string;
    __v: number;
}
