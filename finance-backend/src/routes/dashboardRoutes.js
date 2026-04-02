const express = require('express');
const { getSummary } = require('../controllers/dashboardController');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

// Only ADMINs and ANALYSTs can view the dashboard
router.get('/summary', verifyToken, requireRole(['ADMIN', 'ANALYST']), getSummary);

module.exports = router;