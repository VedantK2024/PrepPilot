
const express = require('express');
const router = express.Router();

const {
  createApplication,
  getApplications,
  getApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

// GET all applications
router.get('/', getApplications);

// GET single application
router.get('/:id', getApplication);

// POST create application
router.post('/', createApplication);

// PUT update application
router.put('/:id', updateApplication);

// DELETE application
router.delete('/:id', deleteApplication);

module.exports = router;
