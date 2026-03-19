const xlsx = require('xlsx');
const csv = require('csv-parser');
const stream = require('stream');
const Agent = require('../models/Agent');
const User = require('../models/User');
const Account = require('../models/Account');
const LOB = require('../models/LOB');
const Carrier = require('../models/Carrier');
const Policy = require('../models/Policy');

exports.uploadData = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Please upload a CSV or XLSX file.' });
        }

        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { raw: false });

        console.log(`Processing ${rows.length} records...`);

        // We use a for loop with awaits because creating entities concurrently might trigger duplicate key errors
        // for fields that are created in parallel for the first time.
        // For production with large files, bulk operations or caching the lookups is recommended.
        let addedPolicies = 0;

        for (let row of rows) {
            if (!row.policy_number) continue;

            // 1. Agent
            let agent = await Agent.findOne({ agentName: row.agent || 'Unknown Agent' });
            if (!agent) {
                agent = await Agent.create({ agentName: row.agent || 'Unknown Agent' });
            }

            // 2. User
            // Identify user mostly by email or firstname if no email
            const identifier = row.email ? { email: row.email } : { firstname: row.firstname };
            let user = await User.findOne(identifier);
            if (!user) {
                user = await User.create({
                    firstname: row.firstname,
                    dob: row.dob,
                    address: row.address,
                    phone: row.phone,
                    state: row.state,
                    zip: row.zip,
                    email: row.email,
                    gender: row.gender,
                    userType: row.userType
                });
            }

            // 3. Account
            let account = await Account.findOne({ accountName: row.account_name || 'Unknown Account' });
            if (!account) {
                account = await Account.create({
                    accountName: row.account_name || 'Unknown Account',
                    accountType: row.account_type
                });
            }

            // 4. LOB
            let lob = await LOB.findOne({ categoryName: row.category_name || 'Unknown Category' });
            if (!lob) {
                lob = await LOB.create({ categoryName: row.category_name || 'Unknown Category' });
            }

            // 5. Carrier
            let carrier = await Carrier.findOne({ companyName: row.company_name || 'Unknown Carrier' });
            if (!carrier) {
                carrier = await Carrier.create({ companyName: row.company_name || 'Unknown Carrier' });
            }

            // 6. Policy
            let policy = await Policy.findOne({ policyNumber: row.policy_number });
            if (!policy) {
                await Policy.create({
                    policyNumber: row.policy_number,
                    policyMode: row.policy_mode,
                    policyType: row.policy_type,
                    policyStartDate: row.policy_start_date ? new Date(row.policy_start_date) : null,
                    policyEndDate: row.policy_end_date ? new Date(row.policy_end_date) : null,
                    premiumAmount: parseFloat(row.premium_amount) || 0,
                    premiumAmountWritten: parseFloat(row.premium_amount_written) || 0,
                    agentRef: agent._id,
                    userRef: user._id,
                    accountRef: account._id,
                    lobRef: lob._id,
                    carrierRef: carrier._id
                });
                addedPolicies++;
            }
        }

        res.status(200).json({ message: 'Data uploaded successfully', processed: rows.length, addedPolicies });
    } catch (error) {
        console.error('Error during upload:', error);
        res.status(500).json({ error: error.message });
    }
};

exports.uploadCSVData = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Please upload a CSV file.' });
        }

        const results = [];
        const bufferStream = new stream.PassThrough();
        bufferStream.end(req.file.buffer);

        bufferStream
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', async () => {
                console.log(`CSV Processing ${results.length} records...`);
                let addedPolicies = 0;

                try {
                    for (let row of results) {
                        if (!row.policy_number) continue;

                        let agent = await Agent.findOne({ agentName: row.agent || 'Unknown Agent' });
                        if (!agent) {
                            agent = await Agent.create({ agentName: row.agent || 'Unknown Agent' });
                        }

                        const identifier = row.email ? { email: row.email } : { firstname: row.firstname };
                        let user = await User.findOne(identifier);
                        if (!user) {
                            user = await User.create({
                                firstname: row.firstname,
                                dob: row.dob,
                                address: row.address,
                                phone: row.phone,
                                state: row.state,
                                zip: row.zip,
                                email: row.email,
                                gender: row.gender,
                                userType: row.userType
                            });
                        }

                        let account = await Account.findOne({ accountName: row.account_name || 'Unknown Account' });
                        if (!account) {
                            account = await Account.create({
                                accountName: row.account_name || 'Unknown Account',
                                accountType: row.account_type
                            });
                        }

                        let lob = await LOB.findOne({ categoryName: row.category_name || 'Unknown Category' });
                        if (!lob) {
                            lob = await LOB.create({ categoryName: row.category_name || 'Unknown Category' });
                        }

                        let carrier = await Carrier.findOne({ companyName: row.company_name || 'Unknown Carrier' });
                        if (!carrier) {
                            carrier = await Carrier.create({ companyName: row.company_name || 'Unknown Carrier' });
                        }

                        let policy = await Policy.findOne({ policyNumber: row.policy_number });
                        if (!policy) {
                            await Policy.create({
                                policyNumber: row.policy_number,
                                policyMode: row.policy_mode,
                                policyType: row.policy_type,
                                policyStartDate: row.policy_start_date ? new Date(row.policy_start_date) : null,
                                policyEndDate: row.policy_end_date ? new Date(row.policy_end_date) : null,
                                premiumAmount: parseFloat(row.premium_amount) || 0,
                                premiumAmountWritten: parseFloat(row.premium_amount_written) || 0,
                                agentRef: agent._id,
                                userRef: user._id,
                                accountRef: account._id,
                                lobRef: lob._id,
                                carrierRef: carrier._id
                            });
                            addedPolicies++;
                        }
                    }
                    res.status(200).json({ message: 'CSV Data uploaded successfully', processed: results.length, addedPolicies });
                } catch (dbError) {
                    console.error('Database Error during CSV processing:', dbError);
                    res.status(500).json({ error: dbError.message });
                }
            });
    } catch (error) {
        console.error('Error during CSV upload setup:', error);
        res.status(500).json({ error: error.message });
    }
};
