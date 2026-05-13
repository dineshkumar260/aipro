const express = require('express');
const { generateInterview, getInterviewHistory, getInterviewDetails, submitAnswer } = require('../controllers/interviewController');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.post('/generate', protect, generateInterview);
router.get('/history', protect, getInterviewHistory);
router.get('/:id', protect, getInterviewDetails);
router.post('/:id/submit', protect, submitAnswer);

module.exports = router;
