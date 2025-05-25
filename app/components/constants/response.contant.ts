const errors = {
    auth: {
        emptyData: { code: 'AU400' },
        invalidData: { code: 'AU401' },
        notFound: {
            code: 'AU404',
        },
        wrongPassword: { code: 'AU405' },
        password: { code: 'AU411' },
        alreadyExist: { code: 'AU413' },
        expiredToken: { code: 'AU406' },
        invalidToken: { code: 'AU403' },
        accessRefuse: { code: 'AU407' },
        accountLocked: {
            code: 'AU408',
        },
        accountInactive: {
            code: 'AU409',
        },
        permissionLevel: {
            code: 'AU410',
        },
        system: {
            code: 'AU500',
        },
        terms: { code: 'AU412' },
    },
    common: {
        validation: { code: 'VAL400' },
        fileUpload: {
            code: 'FILE400',
        },
        session: { code: 'SES401' },
        rateLimiting: {
            code: 'RATE429',
        },
        thirdPartyIntegration: { code: 'INT503' },
        concurrency: { code: 'CONFLICT409' },
        inputParsing: { code: 'PARSE400' },
        permission: {
            code: 'PERM403',
        },
    },
    request: {
        badRequest: {
            code: 'REQ400',
        },
        unauthorized: {
            code: 'REQ401',
        },
        forbidden: {
            code: 'REQ403',
        },
        notFound: {
            code: 'REQ404',
        },
        noDataFound: { code: 'REQ404' },
        methodNotAllowed: {
            code: 'REQ405',
        },
        conflict: {
            code: 'REQ409',
        },
        tooManyRequests: {
            code: 'REQ429',
        },
        internalServerError: {
            code: 'REQ500',
        },
        noData: { code: 'REQ410' },
        noProvider: { code: 'REQ411' },
    },
    db: {
        connection: { code: 'DB500' },
        queryExecution: {
            code: 'DB501',
        },
        databaseTimeout: { code: 'DB502' },
        constraintViolation: {
            code: 'DB503',
        },
        dataIntegrityViolation: {
            code: 'DB504',
        },
        duplicateEntry: { code: 'DB505' },
        databaseUnavailable: { code: 'DB506' },
        databaseConfiguration: {
            code: 'DB507',
        },
        databaseMigration: {
            code: 'DB508',
        },
        databaseLockTimeout: { code: 'DB509' },
        noCollection: { code: 'DB510' },
    },
    file: {
        fileNotFound: { code: 'FNF404' },
        fileAccessDenied: { code: 'FAD403' },
        fileTooLarge: { code: 'FTL413' },
        unsupportedFileType: { code: 'UFT415' },
        fileUploadFailed: { code: 'FUF500' },
    },
    unknown: {
        unknown: {
            code: 'UNKNOWN500',
        },
    },
    userDetails: {
        agentInfo: { code: 'UD409' },
        hotelInfo: { code: 'UD410' },
        email: { code: 'UD400' },
        invalidEmail: {
            code: 'UD401',
        },
        phone: { code: 'UD402' },
        invalidPhone: { code: 'UD403' },
        nickname: { code: 'UD404' },
        whatsapp: { code: 'UD405' },
        invalidWhatsapp: {
            code: 'UD406',
        },
        facebook: { code: 'UD407' },
        invalidFacebook: {
            code: 'UD408',
        },
        register: { code: 'UD412' },
        invalidAddress: {
            code: 'UD413',
        },
        invalidLink: { code: 'UD414' },
        invalidUsername: { code: 'UD415' },
        agentName: { code: 'UD416' },
        hotelName: { code: 'UD417' },
    },
    permission: {
        addResidence: {
            code: 'PERM100',
        },
        hotel_plan_not_active: { code: 'PERM102' },
        lackCredits: { code: 'PERM101' },
        unknownUser: { code: 'PERM103' },
        unknownAction: { code: 'PERM104' },
        badAction: { code: 'PERM105' },
        updateResidenceState: { code: 'PERM106' },
    },
};

export default errors;
