const express = require('express');
const { createRecord, getRecords } = require('../controllers/recordController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

// Only ADMINs can create records
router.post('/', verifyToken, requireRole(['ADMIN']), createRecord);

// ADMINs and ANALYSTs can view records
router.get('/', verifyToken, requireRole(['ADMIN', 'ANALYST']), getRecords);

module.exports = router;