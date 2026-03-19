const Policy = require('../models/Policy');

exports.getPolicies = async (req, res) => {
    try {
        const policies = await Policy.find()
            .populate('agentRef')
            .populate('userRef')
            .populate('accountRef')
            .populate('lobRef')
            .populate('carrierRef');
        res.status(200).json(policies);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getPolicy = async (req, res) => {
    try {
        const policy = await Policy.findById(req.params.id)
            .populate('agentRef')
            .populate('userRef')
            .populate('accountRef')
            .populate('lobRef')
            .populate('carrierRef');
        if (!policy) return res.status(404).json({ error: 'Policy not found' });
        res.status(200).json(policy);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createPolicy = async (req, res) => {
    try {
        const policy = await Policy.create(req.body);
        res.status(201).json(policy);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.updatePolicy = async (req, res) => {
    try {
        const policy = await Policy.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!policy) return res.status(404).json({ error: 'Policy not found' });
        res.status(200).json(policy);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deletePolicy = async (req, res) => {
    try {
        const policy = await Policy.findByIdAndDelete(req.params.id);
        if (!policy) return res.status(404).json({ error: 'Policy not found' });
        res.status(200).json({ message: 'Policy deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
