    planId: {
        _id,
        plan name,
        conversation limit,
        price,
    },
    plan_name: { type: String, required: true },
    balance: {
        type: Number,
        default: 0,
        validate: {
            validator: function (v) {
                return this.plan_name === 'Zenn-Auto' || v >= 0;
            },
            message: 'Balance cannot be negative for non-Zenn-Auto plans'
        }
    },
    conversations_consume: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        enum: Object.values(PLAN_STATUS),
        default: PLAN_STATUS.ACTIVE
    },
    start_date: {
        type: Date,
        default: Date.now,
        required: true
    },
    end_date: {
        type: Date,
        required: function () {
            return this.plan_name !== 'Zenn-Auto'; // Not needed for pay-as-you-go
        }
    },
    availability: {
        type: Boolean,
        default: true
    },
    last_charged: {
        type: Date
    }