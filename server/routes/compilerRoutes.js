const express = require('express');
const router = express.Router();
const compilerController = require('../controllers/compilerController');

// POST /api/compiler/execute
router.post('/execute', compilerController.executeCode);

module.exports = router;
