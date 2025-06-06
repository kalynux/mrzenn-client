import { backAction, endPoint } from "../../constants/api.constant";

export interface SendParams {
    route: keyof typeof endPoint;
    method?: 'POST' | 'PATCH' | 'GET' | 'DELETE' | 'PUT';
    data?: Record<string, any>;
    backAction: (typeof backAction)[keyof typeof backAction];
}

export interface SendResponse {
    success: boolean;
    data?: any;
    message?: string;
    code?: string;
}
