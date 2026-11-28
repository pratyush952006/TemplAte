const { LANGUAGES, FRAMEWORKS, DATABASES, COMPONENTS, DEMO_PRESETS } = require('../engine/catalog');
const { parseRequirements, validateCompatibility } = require('../engine/rules');
const { generateProject } = require('../engine/generator');
const { createProjectZip } = require('../engine/zipGenerator');
const { db } = require('../config/db');

exports.getCatalog = (req, res) => {
  res.status(200).json({
    success: true,
    languages: LANGUAGES,
    frameworks: FRAMEWORKS,
    databases: DATABASES,
    components: COMPONENTS,
    presets: DEMO_PRESETS
  });
};

exports.parseRequirements = (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== 'string') {
    return res.status(400).json({
      success: false,
      error: 'Query text is required'
    });
  }

  const result = parseRequirements(query);
  res.status(200).json({
    success: true,
    data: result
  });
};

exports.validate = (req, res) => {
  const { framework, components } = req.body;
  if (!framework) {
    return res.status(400).json({ success: false, error: 'Framework is required' });
  }

  const result = validateCompatibility(framework, components || []);
  res.status(200).json({
    success: true,
    ...result
  });
};

exports.generate = async (req, res) => {
  try {
    const {
      projectName,
      language,
      framework,
      database,
      components,
      requirements
    } = req.body;

    const generation = generateProject({
      projectName: projectName || 'my-app',
      language: language || 'javascript',
      framework: framework || 'express',
      database: database || 'mongodb',
      components: components || [],
      requirements
    });

    if (!generation.success) {
      return res.status(400).json(generation);
    }

    // Save to history if user is authenticated
    if (req.user) {
      await db.history.create({
        userId: req.user.id || req.user._id,
        projectName: generation.metadata.projectName,
        language: generation.metadata.language,
        framework: generation.metadata.framework,
        database: generation.metadata.database,
        components: generation.metadata.components,
        fileCount: generation.metadata.fileCount,
        totalLines: generation.metadata.totalLines,
        summary: requirements || `${generation.metadata.framework} with ${generation.metadata.components.length} components`
      });
    }

    res.status(200).json(generation);
  } catch (error) {
    console.error('Generation Error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate codebase template: ' + error.message
    });
  }
};

exports.downloadZip = async (req, res) => {
  try {
    const { files, projectName = 'template-project' } = req.body;
    if (!files || !Array.isArray(files) || files.length === 0) {
      return res.status(400).json({ success: false, error: 'Files array is required' });
    }

    const zipBuffer = await createProjectZip(files);
    const sanitizedName = projectName.toLowerCase().replace(/[^a-z0-9-_]/g, '-');

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${sanitizedName}.zip"`);
    res.setHeader('Content-Length', zipBuffer.length);
    res.send(zipBuffer);
  } catch (error) {
    console.error('ZIP generation error:', error);
    res.status(500).json({ success: false, error: 'Could not generate zip: ' + error.message });
  }
};

exports.saveTemplate = async (req, res) => {
  try {
    const { name, language, framework, database, components, description } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, error: 'Template name is required' });
    }

    const saved = await db.savedTemplates.create({
      userId: req.user.id || req.user._id,
      name,
      description: description || '',
      language,
      framework,
      database,
      components
    });

    res.status(201).json({
      success: true,
      message: 'Template saved to favorites',
      data: saved
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getSavedTemplates = async (req, res) => {
  try {
    const templates = await db.savedTemplates.findByUser(req.user.id || req.user._id);
    res.status(200).json({
      success: true,
      data: templates
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteSavedTemplate = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await db.savedTemplates.delete(id, req.user.id || req.user._id);
    res.status(200).json({
      success: true,
      deleted
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
