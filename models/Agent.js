const mongoose = require('mongoose');

const AgentSchema = new mongoose.Schema({
    agentName: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Agent', AgentSchema);
