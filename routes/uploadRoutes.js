const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadData, uploadCSVData } = require('../controllers/uploadController');

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/', upload.single('file'), uploadData);
router.post('/csv', upload.single('file'), uploadCSVData);

module.exports = router;
