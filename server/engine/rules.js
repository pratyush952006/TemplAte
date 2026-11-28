const { LANGUAGES, FRAMEWORKS, COMPONENTS, DATABASES } = require('./catalog');

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Natural language intent parser for Phase 1 (deterministic rule-based, no external AI required)
 * Analyzes requirement text and extracts best-matching language, framework, database, and components.
 */
function parseRequirements(queryText = '') {
  const text = queryText.toLowerCase().trim();

  let detectedLanguage = 'javascript';
  let detectedFramework = 'express';
  let detectedDatabase = 'mongodb';
  let detectedArchitecture = 'MVC';
  const detectedComponents = new Set();
  const matchedRules = [];

  // Helper for whole-word matching
  const hasWord = (word) => {
    if (word === 'c++') return text.includes('c++');
    return new RegExp(`\\b${escapeRegExp(word)}\\b`, 'i').test(text);
  };

  // 1. Language & Framework Detection
  if (hasWord('flask') || (hasWord('python') && !hasWord('fastapi'))) {
    detectedLanguage = 'python';
    detectedFramework = 'flask';
    detectedArchitecture = 'REST API';
    matchedRules.push('Detected Python with Flask REST API architecture');
  } else if (hasWord('fastapi')) {
    detectedLanguage = 'python';
    detectedFramework = 'fastapi';
    detectedArchitecture = 'REST API';
    matchedRules.push('Detected Python with FastAPI framework');
  } else if (hasWord('react') || hasWord('vite') || hasWord('frontend') || (hasWord('ui') && !hasWord('node'))) {
    detectedLanguage = 'javascript';
    detectedFramework = 'react-vite';
    detectedArchitecture = 'SPA';
    matchedRules.push('Detected React + Vite modern frontend');
  } else if (hasWord('spring') || hasWord('java')) {
    detectedLanguage = 'java';
    detectedFramework = 'spring-boot';
    detectedArchitecture = 'Layered Architecture';
    matchedRules.push('Detected Java Spring Boot 3 enterprise API');
  } else if (text.includes('c++') || hasWord('cpp') || text.includes('competitive programming')) {
    detectedLanguage = 'cpp';
    detectedFramework = 'cpp-cp';
    detectedArchitecture = 'Modular C++';
    matchedRules.push('Detected Modern C++ / CP Setup');
  } else if (hasWord('go') || hasWord('golang') || hasWord('gin')) {
    detectedLanguage = 'go';
    detectedFramework = 'gin';
    detectedArchitecture = 'Microservice';
    matchedRules.push('Detected Go with Gin framework');
  } else if (hasWord('typescript') || hasWord('ts')) {
    detectedLanguage = 'typescript';
    detectedFramework = 'express';
    matchedRules.push('Detected TypeScript with Express');
  } else {
    // Default or explicitly Node / Express
    detectedLanguage = 'javascript';
    detectedFramework = 'express';
    detectedArchitecture = hasWord('rest') ? 'REST API' : 'MVC';
    matchedRules.push('Detected Node.js Express MVC architecture');
  }

  // 2. Database Detection
  if (hasWord('postgres') || hasWord('postgresql') || hasWord('psql')) {
    detectedDatabase = 'postgresql';
    matchedRules.push('Configured PostgreSQL database');
  } else if (hasWord('mysql')) {
    detectedDatabase = 'mysql';
    matchedRules.push('Configured MySQL database');
  } else if (hasWord('sqlite')) {
    detectedDatabase = 'sqlite';
    matchedRules.push('Configured SQLite database');
  } else if (hasWord('firebase') || hasWord('firestore')) {
    detectedDatabase = 'firebase';
    matchedRules.push('Configured Firebase');
  } else if (hasWord('none') || text.includes('in-memory') || detectedFramework === 'cpp-cp' || detectedFramework === 'react-vite') {
    detectedDatabase = 'none';
  } else {
    detectedDatabase = 'mongodb';
  }

  // 3. Component Detection
  if (detectedFramework === 'react-vite') {
    detectedComponents.add('fe-auth-pages');
    detectedComponents.add('fe-navbar');
    detectedComponents.add('fe-dashboard');
    detectedComponents.add('fe-api-client');
    detectedComponents.add('fe-protected-route');
  } else if (detectedFramework === 'cpp-cp') {
    detectedComponents.add('docker-setup');
  } else {
    // Standard backend components
    detectedComponents.add('user-model');
    detectedComponents.add('auth-controller');
    detectedComponents.add('jwt-middleware');
    detectedComponents.add('user-controller');
    detectedComponents.add('error-handler');
    detectedComponents.add('database-connection');
    detectedComponents.add('api-routes');
    detectedComponents.add('security-headers');
    detectedComponents.add('docker-setup');

    // Specific requested services
    if (text.includes('cloudinary') || text.includes('image') || text.includes('photo')) {
      detectedComponents.add('cloudinary-service');
      matchedRules.push('Added Cloudinary image upload service');
    }
    if (text.includes('email') || text.includes('mail') || text.includes('smtp')) {
      detectedComponents.add('email-service');
      matchedRules.push('Added Email delivery service');
    }
    if (text.includes('stripe') || text.includes('payment') || text.includes('checkout')) {
      detectedComponents.add('payment-service');
      matchedRules.push('Added Stripe Payment service');
    }
    if (text.includes('file') || text.includes('upload') || text.includes('multer')) {
      detectedComponents.add('file-upload');
      matchedRules.push('Added Multipart File upload handler');
    }
    if (text.includes('notification')) {
      detectedComponents.add('notification-service');
      matchedRules.push('Added Notification service');
    }
  }

  // Always ensure Cloudinary is included when requested or in Node/Flask demos
  if (text.includes('cloudinary') || text.includes('node') || text.includes('flask')) {
    if (['express', 'flask', 'fastapi'].includes(detectedFramework)) {
      detectedComponents.add('cloudinary-service');
    }
  }

  return {
    rawQuery: queryText,
    language: detectedLanguage,
    framework: detectedFramework,
    database: detectedDatabase,
    architecture: detectedArchitecture,
    components: Array.from(detectedComponents),
    matchedRules
  };
}

/**
 * Validates selected components against the target framework
 */
function validateCompatibility(frameworkId, selectedComponentIds = []) {
  const framework = FRAMEWORKS.find(f => f.id === frameworkId);
  if (!framework) {
    return {
      isValid: false,
      errors: [`Unsupported framework ID: "${frameworkId}".`],
      warnings: [],
      compatibleComponents: []
    };
  }

  const errors = [];
  const warnings = [];
  const compatibleComponents = [];

  for (const compId of selectedComponentIds) {
    const comp = COMPONENTS.find(c => c.id === compId);
    if (!comp) {
      warnings.push(`Unknown component ID: "${compId}". Skipped.`);
      continue;
    }

    if (!comp.supportedFrameworks.includes(frameworkId)) {
      errors.push(
        `Incompatibility: Component "${comp.name}" is not compatible with "${framework.name}". Supported in: ${comp.supportedFrameworks.join(', ')}.`
      );
    } else {
      compatibleComponents.push(compId);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    compatibleComponents
  };
}

module.exports = {
  parseRequirements,
  validateCompatibility
};
