import { StoreMinInfo } from './store';

export type PaidStatus = true | false | 'paid' | 'partially_paid' | 'unpaid' | 'refunded';
export type PaymentStatus = 'COMPLETE' | 'SUCCESS' | 'FAILED' | 'PROCESSING' | 'PENDING';
export type PaymentMethod = 'MOBILE' | 'MOMO' | 'CASH' | 'OM';

export type OrderStatus = 'PENDING' | 'READ' | 'ON_THE_WAY' | 'DELIVERED' | 'CANCELLED' | 'ON_HOLD';

interface FAQ {
    question: string;
    answer: string;
    _id?: string;
}

interface DeliveryFee {
    standard: number;
    express: number;
}

interface ImageToReplace {
    index: string;
    url: string;
}

export interface DeliveryAgent {
    _id: string;
    shopName?: string;
    name: string;
    region: string[];
    whatsapp: string;
    delivery_fee: DeliveryFee;
}

interface Vendor {
    _id: string;
    name: string;
    logo: string[];
    whatsapp: string;
}

export interface ProductType {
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
    vendorId: Vendor | string;
    deliveryAgentId?: DeliveryAgent | string;
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export interface UpdateProductType {
    productId: string;
    category?: string;
    name?: string;
    price?: string;
    image?: File | null;
    imagePreview?: string;
    gallery?: File[];
    galleryPreviews?: string[];
    description?: string;
    isAvailable?: boolean;
    hasDeliveryFee?: boolean;
    deliveryMethods?: Array<'pickup' | 'home_delivery'>;
    paymentOptions?: Array<'mobile_payment' | 'cash_payment'>;
    country?: string;
    region?: string[];
    pickupAddress?: string;
    faqs?: FAQ[];
    deliveryAgentId?: DeliveryAgent | string;
    deliveryAgentName?: string;
    deliveryAgentRegion?: string[];
    imagesToRemove?: string[];
}

export interface ProductFormDataType {
    name: string;
    price: number;
    image: File | null;
    imagePreview: string;
    gallery: File[];
    galleryPreviews: string[];
    description: string;
    category: string;
    isAvailable: boolean;
    hasDeliveryFee: boolean;
    deliveryMethods: string[];
    paymentOptions: string[];
    country: string;
    region: string[];
    pickupAddress: string;
    deliveryAgentId: string;
    deliveryAgentName: string;
    deliveryAgentRegion: string[];
    faqs: FAQ[];
}

export interface UpdateProductFormDataType {
    productId: string;
    name?: string;
    price?: number;
    image?: File | null;
    // currentImage?: string;
    imagePreview?: string;
    // currentGallery?: string[];
    gallery?: File[];
    galleryPreviews?: string[];
    description?: string;
    category?: string;
    isAvailable?: boolean;
    hasDeliveryFee?: boolean;
    deliveryMethods?: string[];
    paymentOptions?: string[];
    country?: string;
    region?: string[];
    pickupAddress?: string;
    deliveryAgentId?: string;
    deliveryAgentName?: string;
    deliveryAgentRegion?: string[];
    faqs?: FAQ[];
    imagesToRemove?: string[];
}
