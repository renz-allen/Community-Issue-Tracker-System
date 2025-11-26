const express = require('express');
const router = express.Router();

const issueController = require('../controllers/issueController');

// GET all issues
router.get('/', issueController.getAll);

// GET one issue
router.get('/:id', issueController.getOne);

// CREATE issue
router.post('/', issueController.create);

module.exports = router;
