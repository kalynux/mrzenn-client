export interface OpeningHours {
    day: string;
    open: string;
    close: string;
    _id?: string;
}

export interface StoreMinInfo {
    _id: string;
    name: string;
    logo?: string[];
    address: string;
    serviceFee: number;
    rating?: number;
}

export interface Store {
    _id: string;
    name: string;
    logo?: string[];
    address: string;
    openingHours: OpeningHours[];
    serviceFee: number;
    rating?: number;
    status: string; // "Open", "Closed", "Closing soon", etc.
}

export interface GasBottle {
    id: string;
    type: string;
    brand: string;
    size: string;
    price: number;
    image: string;
}

// Extended store interface with additional details
export interface StoreDetails extends Store {
    banner: string;
    description: string;
    location: {
        longitude: number;
        latitude: number;
    };
    contactNumber: string[];
    servicesOffered: string[];
    paymentMethods: string[];
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
}
