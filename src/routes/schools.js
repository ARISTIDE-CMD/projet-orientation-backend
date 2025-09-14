const express = require('express');
const router = express.Router();
const {
  getAllSchools,
  getSchoolById,
  createSchool
} = require('../controllers/schoolController');

// GET /api/schools
router.get('/', getAllSchools);

// GET /api/schools/:id
router.get('/:id', getSchoolById);

// POST /api/schools
router.post('/', createSchool);

module.exports = router;