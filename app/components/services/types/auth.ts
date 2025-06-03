export type User = Vendor | DeliveryAgent;
export type RegisterUser = RegisterVendor | RegisterDeliveryAgent;
export type UpdateUser = Partial<RegisterUser> | UpdatePassword;

export interface UpdatePassword {
    password: string;
    newPassword: string;
    confirmPassword?: string;
}

export interface DeliveryAgent {
    _id: string;
    name: string;
    whatsapp: string;
    primaryPhone: string;
    role: 'DELIVERY_AGENT';
    email?: string;
    language: 'en' | 'fr';
    address: string;
    isActive: boolean;
    logo?: string[];
}

export interface Vendor {
    _id: string;
    name: string;
    whatsapp: string;
    primaryPhone: string;
    role: 'VENDOR';
    email?: string;
    language: 'en' | 'fr';
    address: string;
    isActive: boolean;
    logo?: string[];
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    redirectPath: string | null;
    login: (whatsapp: string, password: string) => Promise<{ error: boolean | string } | void>;
    register: (data: RegisterUser) => Promise<{ error: boolean | string } | void>;
    update: (data: UpdateUser) => Promise<{ error: boolean | string } | void>;
    updatePassword: (data: UpdatePassword) => Promise<{ error: boolean | string } | void>;
    logout: () => void;
    setRedirectPath: (path: string | null) => void;
    // checkAuth: () => void;
    authUser: () => void;
}

export interface RegisterDeliveryAgent {
    name: string;
    primaryPhone: string;
    whatsapp: string;
    email?: string;
    language: 'en' | 'fr';
    address: string;
    password: string;
    agreeToTerms: boolean;
}

export interface RegisterVendor {
    name: string;
    primaryPhone: string;
    whatsapp: string;
    email?: string;
    language: 'en' | 'fr';
    address: string;
    password: string;
    agreeToTerms: boolean;
}

export interface AgentType {
    _id: string;
    name: string;
    language: 'en' | 'fr';
    region: string[];
    isVerify: boolean;
    delivery_fee: {
        standard: number;
        express: number;
    };
    logo?: string[];
    isActive: boolean;
}
