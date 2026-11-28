const { validateCompatibility } = require('./rules');
const { FRAMEWORKS, LANGUAGES, COMPONENTS } = require('./catalog');
const { generateNodeExpressProject } = require('./templates/nodeExpress');
const { generatePythonFlaskProject } = require('./templates/pythonFlask');
const { generateReactViteProject } = require('./templates/reactVite');
const {
  generateGoGinProject,
  generateCppProject,
  generateSpringBootProject
} = require('./templates/generalStarters');

/**
 * Builds nested tree representation for the File Explorer UI
 */
function buildFileTree(files = []) {
  const root = { name: 'root', type: 'folder', children: [] };

  for (const file of files) {
    const parts = file.path.split('/');
    let current = root;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isFile = i === parts.length - 1;

      if (isFile) {
        current.children.push({
          name: part,
          path: file.path,
          type: 'file',
          language: file.language,
          size: file.content ? file.content.length : 0
        });
      } else {
        let folder = current.children.find(c => c.type === 'folder' && c.name === part);
        if (!folder) {
          folder = {
            name: part,
            path: parts.slice(0, i + 1).join('/'),
            type: 'folder',
            children: []
          };
          current.children.push(folder);
        }
        current = folder;
      }
    }
  }

  // Sort: folders first, then alphabetically
  function sortNodes(node) {
    if (node.children) {
      node.children.sort((a, b) => {
        if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
      node.children.forEach(sortNodes);
    }
  }

  sortNodes(root);
  return root.children;
}

/**
 * Main Code Generation Engine (Phase 1: Deterministic Rule-Based)
 */
function generateProject(options = {}) {
  const {
    projectName = 'my-template-project',
    language = 'javascript',
    framework = 'express',
    database = 'mongodb',
    components = [],
    requirements = ''
  } = options;

  // 1. Validate compatibility
  const compat = validateCompatibility(framework, components);
  if (!compat.isValid) {
    return {
      success: false,
      error: compat.errors.join(' '),
      errors: compat.errors,
      warnings: compat.warnings
    };
  }

  // 2. Select generator based on framework
  let files = [];
  switch (framework) {
    case 'express':
      files = generateNodeExpressProject({
        projectName,
        database,
        components: compat.compatibleComponents
      });
      break;

    case 'flask':
      files = generatePythonFlaskProject({
        projectName,
        database,
        components: compat.compatibleComponents
      });
      break;

    case 'react-vite':
      files = generateReactViteProject({
        projectName,
        database,
        components: compat.compatibleComponents
      });
      break;

    case 'gin':
      files = generateGoGinProject({
        projectName,
        database,
        components: compat.compatibleComponents
      });
      break;

    case 'cpp-cp':
      files = generateCppProject({
        projectName,
        database,
        components: compat.compatibleComponents
      });
      break;

    case 'spring-boot':
      files = generateSpringBootProject({
        projectName,
        database,
        components: compat.compatibleComponents
      });
      break;

    default:
      // Fallback to Express if unknown
      files = generateNodeExpressProject({
        projectName,
        database,
        components: compat.compatibleComponents
      });
      break;
  }

  // 3. Compute statistics
  let totalLines = 0;
  let totalBytes = 0;
  files.forEach(f => {
    totalBytes += (f.content || '').length;
    totalLines += (f.content || '').split('\n').length;
  });

  const fileTree = buildFileTree(files);
  const frameworkMeta = FRAMEWORKS.find(f => f.id === framework) || { name: framework };
  const languageMeta = LANGUAGES.find(l => l.id === language) || { name: language };

  return {
    success: true,
    metadata: {
      projectName,
      language: languageMeta.name,
      languageId: language,
      framework: frameworkMeta.name,
      frameworkId: framework,
      database,
      components: compat.compatibleComponents,
      warnings: compat.warnings,
      fileCount: files.length,
      totalLines,
      totalBytes,
      generatedAt: new Date().toISOString()
    },
    files,
    fileTree
  };
}

module.exports = {
  generateProject,
  buildFileTree
};
