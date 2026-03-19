const express = require('express');
const router = express.Router();
const { getPolicies, getPolicy, createPolicy, updatePolicy, deletePolicy } = require('../controllers/policyController');

router.route('/')
    .get(getPolicies)
    .post(createPolicy);

router.route('/:id')
    .get(getPolicy)
    .put(updatePolicy)
    .delete(deletePolicy);

module.exports = router;
