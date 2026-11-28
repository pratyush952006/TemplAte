const express = require('express');
const router = express.Router();
const templateController = require('../controllers/templateController');
const { requireAuth, optionalAuth } = require('../middleware/auth');

// Public or optional auth routes
router.get('/catalog', templateController.getCatalog);
router.post('/parse-requirements', templateController.parseRequirements);
router.post('/validate', templateController.validate);
router.post('/generate', optionalAuth, templateController.generate);
router.post('/download-zip', templateController.downloadZip);

// Protected routes (user-specific saved templates)
router.post('/saved', requireAuth, templateController.saveTemplate);
router.get('/saved', requireAuth, templateController.getSavedTemplates);
router.delete('/saved/:id', requireAuth, templateController.deleteSavedTemplate);

module.exports = router;
