const express = require('express');
const router = express.Router();
const { submitFeedback, getFeedback } = require('../controllers/feedbackController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// Only students can submit
router.post('/submit', verifyToken, authorizeRoles('student'), submitFeedback);

// Faculty and Admin can view
router.get('/view', verifyToken, authorizeRoles('faculty', 'admin'), getFeedback);

module.exports = router;