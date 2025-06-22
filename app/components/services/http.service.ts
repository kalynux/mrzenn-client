import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { StorageService } from './storage.service';
// import errors from '@/constants/response.contant';
import { SendParams, SendResponse } from './types/http';
import { endPoint, backAction as reqActions } from '../constants/api.constant';
import errors from '../constants/response.contant';
import { appInfo } from '@/app/data/appInfo';

class HttpService {
    private axiosInstance: AxiosInstance;
    private readonly apiUrl: string;
    private endPoint: typeof endPoint;
    private contentType: 'json' | 'form';
    private timeout: number;

    constructor(timeout: number = 60000, contentType: 'json' | 'form' = 'json') {
        this.contentType = contentType;
        this.timeout = timeout;
        this.apiUrl =
            process.env.NODE_ENV === 'production'
                ? process.env.NEXT_PUBLIC_PROD_SERVER_URL || ''
                : process.env.NEXT_PUBLIC_SERVER_URL || '';
        this.axiosInstance = axios.create({
            baseURL: this.apiUrl,
            timeout: this.timeout,
        });

        this.endPoint = endPoint;

        this.initializeInterceptors();
    }

    // get axiosInstance(): AxiosInstance {
    //     return axios.create({
    //         baseURL: this.apiUrl,
    //         timeout: this.timeout, // Always reflects current value
    //     });
    // }

    set requestDuration(num: number) {
        this.timeout = num;
        this.axiosInstance.defaults.timeout = num;
    }
    set bodyType(type: 'json' | 'form') {
        this.contentType = type;
    }

    public async getHeaders(): Promise<Record<string, string>> {
        const token = StorageService.getToken();
        const headers = {
            'Content-Type':
                this.contentType === 'json' ? 'application/json' : 'multipart/form-data',
            Authorization: `Bearer ${token || ' '}`,
        };
        return headers;
    }

    private initializeInterceptors() {
        // Request Interceptor
        this.axiosInstance.interceptors.request.use(
            async (config) => {
                // Dynamically fetch headers
                const headers = await this.getHeaders();
                if (config.headers && typeof config.headers === 'object') {
                    // Use Axios's header handling methods
                    Object.entries(headers).forEach(([key, value]) => {
                        config.headers[key] = value;
                    });
                }

                config.withCredentials = true; // Include credentials in requests
                console.log('Request send:', config);
                return config;
            },
            (error) => {
                console.error('Request error:', error);
                return Promise.reject(error);
            }
        );

        // Response Interceptor
        this.axiosInstance.interceptors.response.use(
            (response: AxiosResponse) => {
                console.log('Response received:', response);
                return response;
            },
            (error) => {
                if (error.code === 'ECONNABORTED') {
                    console.error('Request timeout:', error);
                } else if (!navigator.onLine) {
                    console.error('Device is offline');
                } else {
                    console.error('Response error:', error);
                }
                return Promise.reject(error);
            }
        );
    }

    send({ route, method = 'POST', data = {}, backAction }: SendParams): Promise<SendResponse> {
        console.log({ route, method, data, backAction });
        return new Promise(async (resolve, reject) => {
            const url = (this.endPoint[route] as Record<string, string>)[backAction];
            console.log({ APIRUL: this.apiUrl, endpoint: url });
            if (!!url) {
                try {
                    const response = await this.axiosInstance.request({
                        url,
                        method,
                        ...(this.contentType === 'json'
                            ? {
                                  data: {
                                      params: data,
                                      ...(backAction ? { backAction } : {}),
                                  },
                              }
                            : { data }),
                    });
                    const resData = response.data;
                    const hasError = await this.responseHasError(resData);
                    let message: string | undefined = resData?.info;
                    let responseData: any = resData?.message;

                    if (resData?.message && typeof resData.message === 'string' && !resData?.info) {
                        message = resData.message;
                        responseData = undefined;
                    }

                    if (
                        !hasError &&
                        response.headers?.token &&
                        (backAction === reqActions.login || backAction === reqActions.register)
                    ) {
                        StorageService.setToken(response.headers.token);
                    }

                    resolve({
                        success: !hasError,
                        data: responseData,
                        message,
                        ...(resData?.code ? { code: resData.code } : {}),
                    });
                } catch (e) {
                    reject(this.handleError(e));
                }
            } else {
                reject(new Error('Endpoint is required'));
            }
        });
    }

    private async responseHasError(data: {
        res: string;
        code?: string;
        status?: string;
    }): Promise<boolean> {
        if (data?.res === 'OK' && !data?.code) {
            return false;
        }
        // must be here as to delete eth token when it expires, requesting the user to login again
        if (
            (data?.code && data.code === errors.auth.expiredToken.code) ||
            (data?.code && data.code === errors.auth.invalidToken.code)
        ) {
            StorageService.remove('token');
            StorageService.remove('user');
            // const { logout } = useUser();
            // logout();
            // Add this: Notify the AuthContext to update user state
            console.log('IN HERE')
            if (typeof window !== 'undefined') {
                const currentPath = window.location.pathname;

                console.log('IN XINDOW')
                if (!currentPath.includes('/connect')) {
                    console.log('IN CONNECT')
                    window.location.replace(appInfo.appLink + '/connect');
                }
            }
            return true;
        }
        if (data?.code || data?.status) {
            return true;
        }
        if (data?.res !== 'OK') {
            return true;
        }
        return false;
    }

    private handleError(error: any): Error {
        console.log({ IAMONLINE: navigator.onLine });
        if (!navigator.onLine) {
            return new Error('Network error: Please check your internet and try again.');
        }
        if (error.code === 'ECONNABORTED') {
            return new Error('Network error: System is busy. Please try again later.');
        }
        return new Error(
            'An unknown error occurred. Please try again later, if it persist contact our support team.'
        );
    }
}

export default HttpService;

// Usage Example:
// const networkService = new NetworkService('https://api.example.com');
// networkService.get('/endpoint').then(data => console.log(data)).catch(err => console.error(err));
