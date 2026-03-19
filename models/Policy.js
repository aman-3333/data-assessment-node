const mongoose = require('mongoose');

const PolicySchema = new mongoose.Schema({
    policyNumber: {
        type: String,
        required: true,
        trim: true
    },
    policyMode: {
        type: String
    },
    policyType: {
        type: String
    },
    policyStartDate: {
        type: Date
    },
    policyEndDate: {
        type: Date
    },
    premiumAmount: {
        type: Number
    },
    premiumAmountWritten: {
        type: Number
    },
    agentRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agent'
    },
    userRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    accountRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account'
    },
    lobRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LOB'
    },
    carrierRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Carrier'
    }
}, { timestamps: true });

module.exports = mongoose.model('Policy', PolicySchema);
