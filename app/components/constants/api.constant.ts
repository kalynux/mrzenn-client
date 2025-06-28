export const backAction = {
    // plans
    getPlans: 'getPlans',
    getMyPlans: 'getMyPlans',
    startFreeTrial: 'startFreeTrial',
    changePlanStatus: 'changePlanStatus',
    getPlanTransactions: 'getPlanTransactions',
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
    updateProductState: 'updateProductState',
    getProductById: 'getProductById',
    deleteProductById: 'deleteProductById',
    getMyProduct: 'getMyProduct',
    // user
    updateMyProfile: 'updateMyProfile',
    getMyProfile: 'getMyProfile',
    resetPassword: 'resetPassword',
    getAgents: 'getAgents',
    getAgentByCode: 'getAgentByCode',
    // auth
    login: 'login',
    register: 'register',
    authUser: 'authUser',
    logout: 'logout',
};

export const endPoint = {
    AUTH: {
        register: '/register',
        login: '/login',
        authUser: '/auth-user',
        logout: '/logout',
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
        resetPassword: '/user/reset-password',
        getAgents: '/agents/list',
        getAgentByCode: '/agents/search',
    },
    PRODUCTS: {
        addProduct: '/product/new',
        updateProduct: '/product/update',
        updateProductState: '/product/update',
        getProductById: '/product/id',
        deleteProductById: '/product/id',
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
    PLANS: {
        getPlans: '/plans',
        getMyPlans: '/my/plans',
        startFreeTrial: '/plan/start-free-trial',
        changePlanStatus: '/my/plans/status',
        getPlanTransactions: '/my/plans/transactions',
    },
};
