export interface Message {
    user: string;
    bot: string;
    type: string | null;
    _id: string;
    createdAt: string;
}

interface Product {
    _id: string;
    product_code?: string;
    name: string;
    price?: string;
    image?: string[];
}

export interface Conversation {
    _id: string;
    productId: Product | null;
    vendorId: string;
    user: {
        name: string;
        whatsapp: string;
    };
    createdAt: string;
    updatedAt: string;
    messages: Message[];
}

export interface MessageProduct {
    product: Product;
    messages: Message[];
}

export interface GroupedConversations {
    lastConversationId: string;
    user: {
        name: string;
        whatsapp: string;
    };
    products: MessageProduct[];
    timestamp: string;
}
