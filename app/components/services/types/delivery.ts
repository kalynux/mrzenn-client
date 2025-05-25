export interface DeliveryInfo {
    productId: string;
    vendorId: string;
    deliveryAgentId: string;
    userInfo: DeliveryFormData;
    whatsapp: string;
}

export interface DeliveryFormData {
    name: string;
    whatsapp: string;
    phone?: string;
    address: string;
    quantity: number;
    deliveryType: 'standard' | 'express';
    notes: string;
    lang?: 'en' | 'fr';
}
