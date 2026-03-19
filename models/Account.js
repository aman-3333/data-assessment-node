const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema({
    accountName: {
        type: String,
        required: true,
        trim: true
    },
    accountType: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Account', AccountSchema);
