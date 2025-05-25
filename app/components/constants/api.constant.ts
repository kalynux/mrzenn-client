export const backAction = {
    // activity
    getMyUsersMessages: 'getMyUsersMessages',
    getAllUsersMessages: 'getAllUsersMessages',
    // payments
    initMobilePayment: 'initMobilePayment',
    checkPaymentStatus: 'checkPaymentStatus',
    // delivery
    addDeliveryInfo: 'addDeliveryInfo',
    // products
    addProduct: 'addProduct',
    updateProduct: 'updateProduct',
    getProductById: 'getProductById',
    getMyProduct: 'getMyProduct',
    // user
    updateMyProfile: 'updateMyProfile',
    getMyProfile: 'getMyProfile',
    resetPassword: 'resetPassword',
    // auth
    login: 'login',
    register: 'register',
};

export const endPoint = {
    AUTH: {
        register: '/register',
        login: '/login',
        social: {
            google: '/social/google',
            facebook: '/social/facebook',
        },
        socialCallback: {
            google: '/google/callback',
            facebook: '/facebook/callback',
        },
    },
    USER: {
        getMyProfile: '/my/profile',
        updateMyProfile: '/user/update',
        resetPassword: '/my/reset-password',
    },
    PRODUCTS: {
        addProduct: '/product/new',
        updateProduct: '/product/update',
        getProductById: '/product/id',
        getMyProduct: '/my/products',
    },
    DELIVERY: {
        addDeliveryInfo: '/delivery/new',
    },
    PAYMENTS: {
        initMobilePayment: '/payment/mobile',
        checkPaymentStatus: '/payment/checkstatus',
    },
    ACTIVITY: {
        getMyUsersMessages: '/whatsapp/messages',
        getAllUsersMessages: '/all/whatsapp/messages',
    },
};
