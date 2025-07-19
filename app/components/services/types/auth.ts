export type User = Vendor | DeliveryAgent;
export type RegisterUser = RegisterVendor | DeliveryAgent;
export type UpdateUser = Partial<RegisterUser> | UpdatePassword;
export type RoleType = 'DELIVERY_AGENT' | 'VENDOR';

export interface UpdatePassword {
    password: string;
    newPassword: string;
    confirmPassword?: string;
}

export interface DeliveryFeeType {
    standard: number;
    express: number;
}

export interface DeliveryAgent {
    _id: string;
    name: string;
    shopName?: string;
    whatsapp: string;
    primaryPhone: string;
    role: RoleType;
    email?: string;
    language: 'en' | 'fr';
    agent_code: string;
    address: string;
    isActive: boolean;
    isVerify: boolean;
    isPublic: boolean;
    delivery_fee: DeliveryFeeType;
    logo?: string[];
    region: string[];
    bio?: string;
}

export interface Vendor {
    _id: string;
    name: string;
    shopName: string;
    whatsapp: string;
    primaryPhone: string;
    role: RoleType;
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
    role: RoleType | null;
    resetToken: string | null;
    login: (
        whatsapp: string,
        password: string,
        role: RoleType
    ) => Promise<{ error: boolean | string }>;
    resetPassword: (
        whatsapp: string,
        role: RoleType
    ) => Promise<{ error: boolean | string }>;
    register: (data: RegisterUser) => Promise<{ error: boolean | string }>;
    update: (data: UpdateUser) => Promise<{ error: boolean | string }>;
    updatePassword: (data: UpdatePassword) => Promise<{ error: boolean | string }>;
    logout: () => Promise<{ error: boolean | string }>;
    setRedirectPath: (path: string | null) => void;
    setRole: (role: RoleType | null) => void;
    // checkAuth: () => void;
    authUser: () => Promise<{ error: boolean | string }>;
}

export interface RegisterDeliveryAgent {
    name: string;
    shopName: string;
    whatsapp: string;
    primaryPhone: string;
    email?: string;
    language: 'en' | 'fr';
    role: RoleType;
    address: string;
    password: string;
    agreeToTerms: boolean;
    region: string[];
    delivery_fee: DeliveryFeeType;
}

export interface RegisterVendor {
    name: string;
    shopName: string;
    primaryPhone: string;
    whatsapp: string;
    email?: string;
    language: 'en' | 'fr';
    role: RoleType;
    address: string;
    password: string;
    agreeToTerms: boolean;
}

export interface AgentType {
    _id: string;
    name: string;
    shopName?: string;
    language: 'en' | 'fr';
    region: string[];
    isVerify: boolean;
    delivery_fee: DeliveryFeeType;
    logo?: string[];
    isActive: boolean;
}
