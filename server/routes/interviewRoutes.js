
const express = require('express');
const router = express.Router();

const {
  createInterview,
  getInterviews,
  getInterview,
  updateInterview,
  deleteInterview,
} = require('../controllers/interviewController');

// Get all interviews
router.get('/', getInterviews);

// Get single interview
router.get('/:id', getInterview);

// Create interview
router.post('/', createInterview);

// Update interview
router.put('/:id', updateInterview);

// Delete interview
router.delete('/:id', deleteInterview);

module.exports = router;
