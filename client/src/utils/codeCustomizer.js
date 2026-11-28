/**
 * Client-side File Tree builder & Rule-Based Code Customizer Engine (Phase 1)
 * Enhanced with 1,000 Production Developer Cases Knowledge & Generator Matrix.
 */

import {
  CASES,
  CATEGORIES,
  searchCases,
  getCaseByNumber,
  generateFilesForCase,
  formatCaseId
} from './casesDatabase';

export function rebuildFileTree(files) {
  const root = {
    name: 'root',
    type: 'folder',
    path: '',
    children: []
  };

  for (const file of files) {
    const parts = file.path.split('/').filter(Boolean);
    let current = root;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isFile = i === parts.length - 1;
      const currentPath = parts.slice(0, i + 1).join('/');

      if (isFile) {
        current.children.push({
          name: part,
          type: 'file',
          path: file.path,
          language: file.language || 'text',
          size: (file.content || '').length
        });
      } else {
        let folder = current.children.find(c => c.type === 'folder' && c.name === part);
        if (!folder) {
          folder = {
            name: part,
            type: 'folder',
            path: currentPath,
            children: []
          };
          current.children.push(folder);
        }
        current = folder;
      }
    }
  }

  const sortNodes = (nodes) => {
    nodes.sort((a, b) => {
      if (a.type === b.type) return a.name.localeCompare(b.name);
      return a.type === 'folder' ? -1 : 1;
    });
    for (const n of nodes) {
      if (n.type === 'folder' && n.children) sortNodes(n.children);
    }
  };
  sortNodes(root.children);

  return root.children;
}

export function recalculateMetadata(project, files) {
  const totalLines = files.reduce((acc, f) => acc + (f.content || '').split('\n').length, 0);
  const totalBytes = files.reduce((acc, f) => acc + (f.content || '').length, 0);
  return {
    ...(project.metadata || {}),
    fileCount: files.length,
    totalLines,
    totalBytes
  };
}

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function detectStack(project) {
  const fw = (project?.metadata?.frameworkId || project?.metadata?.framework || '').toLowerCase();
  const lang = (project?.metadata?.languageId || project?.metadata?.language || '').toLowerCase();
  return {
    isExpress: fw.includes('express') || fw.includes('node') || lang.includes('javascript'),
    isFlask: fw.includes('flask') || lang.includes('python'),
    isReact: fw.includes('react'),
    isGo: fw.includes('gin') || lang === 'go',
    isJava: fw.includes('spring') || lang === 'java',
    isCpp: fw.includes('cpp') || lang === 'cpp' || lang === 'c++'
  };
}

/**
 * Applies a natural-language customization command or any of the 1,000 indexed cases to `project`.
 * Returns { handled, reply, updatedProject, changedFiles, openFile }
 */
export function applyCustomizationCommand(input, project, activeFilePath) {
  const text = (input || '').trim();
  const lower = text.toLowerCase();

  // If no project is currently loaded
  if (!project || !project.files || project.files.length === 0) {
    const directCase = text.match(/(?:apply\s+|add\s+)?(?:case[-_\s]*|#\s*)(\d{1,4})\b/i);
    if (directCase) {
      const c = getCaseByNumber(parseInt(directCase[1], 10));
      if (c) {
        return {
          handled: true,
          reply: `✨ **Case #${c.num}: ${c.title}**\n*Category: ${c.category} • ID: ${c.id}*\n\n${c.desc}\n\n💡 *To apply this case to your project, first generate a starter template by saying **"Create Node.js MVC backend"** or **"Generate Python Flask REST API"**, then I will inject Case #${c.num} right into it!*`,
          changedFiles: []
        };
      }
    }

    // Check if the user is asking about or searching the 1,000 cases
    if (lower.includes('case') || lower.includes('search') || lower.includes('1000')) {
      const matched = searchCases(text, 5);
      if (matched.length > 0) {
        const list = matched.map(m => `• **[Case #${m.num}: ${m.title}]** (${m.category}) - ${m.desc}`).join('\n');
        return {
          handled: true,
          reply: `✨ **Harshu Knowledge Base (1,000 Cases Ready):**\nFound relevant cases:\n\n${list}\n\n*To apply these directly to your code, first generate a template by saying **"Create Node.js MVC backend"** or **"Generate Python Flask REST API"**!*`,
          changedFiles: []
        };
      }
    }

    return {
      handled: false,
      reply:
        'No project is currently loaded in the Code Explorer. Try saying **"Create Node.js MVC backend"** or **"Generate Python Flask REST API"** to generate one right away, or click **Launch Template** in the 3D Carousel!',
      changedFiles: []
    };
  }

  // Deep clone files so we never mutate state directly
  let files = project.files.map(f => ({ ...f }));
  let metadata = { ...(project.metadata || {}) };
  const changedFiles = [];
  let openFile = null;
  const stack = detectStack(project);

  const upsertFile = (path, content, language = 'text') => {
    const idx = files.findIndex(f => f.path === path);
    if (idx >= 0) {
      files[idx] = { ...files[idx], content };
    } else {
      files.push({ path, content, language });
    }
    if (!changedFiles.includes(path)) changedFiles.push(path);
    if (!openFile) openFile = path;
  };

  // 1. HELP / COMMANDS & 1000 CASES SUMMARY
  if (lower === 'help' || lower === '/help' || lower.includes('what can you do') || lower.includes('commands')) {
    return {
      handled: true,
      reply: [
        '✨ **Hi, I am Harshu! Here is what I can customize in your project:**',
        '⚡ **1,000 Pre-Engineered Cases Built-in:**',
        '• Ask by Case Number: `"Apply Case 451"` (Redis Cache), `"Case 1"` (JWT Tokens), `"Case 601"` (Stripe), `"Case 751"` (Docker)',
        '• Search Cases: `"Search cases auth"`, `"Search cases cache"`, `"Search cases security"`',
        '• Natural Intents: `"Add Redis cache"`, `"Add rate limit"`, `"Add Swagger docs"`, `"Add Zod validation"`',
        '',
        '🛠️ **Direct Project Modifications:**',
        '• Port: `"Change port to 8080"`',
        '• Rename: `"Rename project to my-api"`',
        '• Dynamic Route: `"Add /api/products route"` or `"Add orders controller"`',
        '• Inspect: `"Explain this file"`, `"Search jwt"`, `"List files"`',
        '• Direct Editing: Click **Edit Code** in the Code Explorer toolbar anytime!'
      ].join('\n'),
      changedFiles: []
    };
  }

  // 2. LIST CASES / BROWSE CATEGORIES
  if (
    lower === 'cases' ||
    lower === 'list cases' ||
    lower === '1000 cases' ||
    lower === 'show cases' ||
    lower.includes('what cases') ||
    lower.includes('browse cases')
  ) {
    const catList = CATEGORIES.map(c => `• **${c.name}** (Cases #${c.start}–#${c.end})`).join('\n');
    return {
      handled: true,
      reply: [
        `✨ **Harshu Knowledge Matrix - 1,000 Production Cases:**`,
        `I am equipped with **1,000 deterministic, production-ready developer cases** across 20 categories:`,
        '',
        catList,
        '',
        `💡 *Try saying: \`"Apply Case 1"\`, \`"Apply Case 451"\`, or \`"Search cases payment"\` to explore!*`
      ].join('\n'),
      changedFiles: []
    };
  }

  // 3. SEARCH CASES MATRIX
  const searchCaseQueryMatch = text.match(/^(?:search\s+cases?|find\s+cases?)\s+(.+)$/i);
  if (searchCaseQueryMatch) {
    const term = searchCaseQueryMatch[1].trim();
    const hits = searchCases(term, 8);
    if (hits.length === 0) {
      return {
        handled: true,
        reply: `No cases found matching \`${term}\`. Try \`"search cases auth"\`, \`"search cases docker"\`, or \`"search cases stripe"\`.`,
        changedFiles: []
      };
    }
    const hitsText = hits.map(h => `• **[Case #${h.num}: ${h.title}]** (*${h.category}*)\n  ${h.desc}`).join('\n\n');
    return {
      handled: true,
      reply: `🔍 **Found ${hits.length} Cases for "${term}":**\n\n${hitsText}\n\n*Say \`"Apply Case ${hits[0].num}"\` to inject this right into your code!*`,
      changedFiles: []
    };
  }

  // 4. EXPLAIN ACTIVE FILE
  if (lower.includes('explain') || lower.includes('what does this file')) {
    const active = files.find(f => f.path === activeFilePath) || files[0];
    const lines = (active.content || '').split('\n');
    const imports = lines.filter(l => /^\s*(import |const .*require\(|from .* import )/.test(l)).slice(0, 6);
    const symbols = lines.filter(l => /^\s*(export |async function |function |def |class |router\.|app\.(get|post|put|delete|use)|@app\.route|@bp\.route)/.test(l)).slice(0, 8);

    const parts = [
      `📄 **${active.path}** (${active.language || 'text'}, ${lines.length} lines)`
    ];
    if (imports.length > 0) {
      parts.push(`**Dependencies / Imports (${imports.length}):**\n${imports.map(i => `\`${i.trim()}\``).join('\n')}`);
    }
    if (symbols.length > 0) {
      parts.push(`**Key Definitions / Routes:**\n${symbols.map(s => `\`${s.trim()}\``).join('\n')}`);
    }
    if (imports.length === 0 && symbols.length === 0) {
      parts.push(`This is a configuration or documentation file. You can edit it directly using the **Edit Code** button.`);
    }
    return { handled: true, reply: parts.join('\n\n'), changedFiles: [] };
  }

  // 5. LIST FILES
  if (lower === 'list files' || lower === 'show files' || lower.includes('file structure')) {
    const list = files.map(f => `• \`${f.path}\` (${(f.content || '').split('\n').length} lines)`).join('\n');
    return {
      handled: true,
      reply: `Project **${metadata.projectName || 'app'}** contains **${files.length} files**:\n${list}`,
      changedFiles: []
    };
  }

  // 6. SEARCH IN PROJECT CODE
  const searchMatch = text.match(/^(?:search|find)\s+(?:in\s+code\s+)?(?:for\s+)?["']?(.+?)["']?$/i);
  if (searchMatch && !lower.includes('case')) {
    const term = searchMatch[1].trim();
    const hits = [];
    for (const f of files) {
      const fLines = (f.content || '').split('\n');
      fLines.forEach((line, idx) => {
        if (line.toLowerCase().includes(term.toLowerCase())) {
          hits.push({ path: f.path, line: idx + 1, snippet: line.trim().slice(0, 70) });
        }
      });
    }
    if (hits.length > 0) {
      const topHits = hits.slice(0, 8).map(h => `• \`${h.path}:${h.line}\` — \`${h.snippet}\``).join('\n');
      const uniqueFiles = [...new Set(hits.map(h => h.path))];
      return {
        handled: true,
        reply: `Found **${hits.length}** match(es) for \`${term}\` in project files:\n${topHits}`,
        changedFiles: uniqueFiles,
        openFile: uniqueFiles[0]
      };
    }
  }

  // 7. CHANGE PORT
  const portMatch = lower.match(/(?:port|listen)\s*(?:to|=|:|\s)\s*(\d{2,5})/);
  if (portMatch) {
    const newPort = portMatch[1];
    files = files.map(f => {
      let updated = f.content;
      if (f.path.endsWith('.env.example') || f.path.endsWith('.env')) {
        updated = /PORT\s*=/.test(updated)
          ? updated.replace(/PORT\s*=\s*\d+/g, `PORT=${newPort}`)
          : `${updated.trim()}\nPORT=${newPort}\n`;
      } else if (f.path.includes('server') || f.path.includes('app') || f.path.includes('main') || f.path.includes('config')) {
        updated = updated
          .replace(/(process\.env\.PORT\s*\|\|\s*)\d+/g, `$1${newPort}`)
          .replace(/(PORT\s*=\s*int\(os\.getenv\(["']PORT["'],\s*)\d+(\)\))/g, `$1${newPort}$2`)
          .replace(/(port\s*=\s*)\d+/gi, `$1${newPort}`)
          .replace(/(:)\d{4}(\b)/g, `$1${newPort}$2`);
      }
      if (updated !== f.content) {
        changedFiles.push(f.path);
        if (!openFile) openFile = f.path;
        return { ...f, content: updated };
      }
      return f;
    });

    if (changedFiles.length === 0) {
      upsertFile('.env.example', `PORT=${newPort}\n`, 'env');
    }

    const updatedProject = {
      ...project,
      files,
      fileTree: rebuildFileTree(files),
      metadata: recalculateMetadata({ ...project, metadata }, files)
    };
    return {
      handled: true,
      reply: `Updated server port to **${newPort}** across ${changedFiles.length} file(s).`,
      updatedProject,
      changedFiles,
      openFile
    };
  }

  // 8. RENAME PROJECT
  const renameMatch = text.match(/(?:rename|change)\s+(?:project\s+)?name\s+(?:to\s+)?["']?([a-zA-Z0-9_-]+)["']?/i);
  if (renameMatch) {
    const newName = renameMatch[1].trim();
    const oldName = metadata.projectName || 'template-app';
    metadata.projectName = newName;

    files = files.map(f => {
      let updated = f.content;
      if (f.path === 'package.json') {
        updated = updated.replace(/"name"\s*:\s*"[^"]*"/, `"name": "${newName.toLowerCase()}"`);
      } else if (f.path === 'README.md' && oldName) {
        updated = updated.split(oldName).join(newName);
      }
      if (updated !== f.content) {
        changedFiles.push(f.path);
        if (!openFile) openFile = f.path;
        return { ...f, content: updated };
      }
      return f;
    });

    const updatedProject = {
      ...project,
      files,
      fileTree: rebuildFileTree(files),
      metadata: recalculateMetadata({ ...project, metadata }, files)
    };
    return {
      handled: true,
      reply: `Renamed project to **${newName}** and updated configuration files.`,
      updatedProject,
      changedFiles,
      openFile: openFile || files[0].path
    };
  }

  // 9. CHECK FOR DIRECT CASE NUMBER (e.g. "case 451", "apply case 1", "#1000", "case-0601")
  const directCaseMatch = text.match(/(?:apply\s+|add\s+)?(?:case[-_\s]*|#\s*)(\d{1,4})\b/i);
  let matchedCase = null;
  if (directCaseMatch) {
    const num = parseInt(directCaseMatch[1], 10);
    matchedCase = getCaseByNumber(num);
  }

  // 10. IF NO DIRECT NUMBER, SEARCH INTENT IN 1,000 CASES DATABASE
  if (!matchedCase) {
    const caseSearchResults = searchCases(text, 3);
    if (caseSearchResults.length > 0) {
      const top = caseSearchResults[0];
      // Check if text strongly relates to the case
      const topTitle = top.title.toLowerCase();
      const topWords = top.title.toLowerCase().split(/\s+/);
      const isStrongMatch =
        top.keywords.some(k => lower.includes(k.toLowerCase()) && k.length > 3) ||
        lower.includes(top.title.toLowerCase()) ||
        topWords.filter(w => w.length > 3 && lower.includes(w)).length >= 2;

      if (isStrongMatch) {
        matchedCase = top;
      }
    }
  }

  // 11. EXECUTE CASE INJECTION IF MATCHED
  if (matchedCase) {
    const generated = generateFilesForCase(matchedCase, project, stack);
    for (const gf of generated) {
      upsertFile(gf.path, gf.content, gf.language);
    }

    const updatedProject = {
      ...project,
      files,
      fileTree: rebuildFileTree(files),
      metadata: recalculateMetadata({ ...project, metadata }, files)
    };

    const filesList = changedFiles.map(f => `• \`${f}\``).join('\n');

    return {
      handled: true,
      reply: [
        `✨ **Applied Case #${matchedCase.num}: ${matchedCase.title}**`,
        `*Category: ${matchedCase.category} • Identifier: ${matchedCase.id}*`,
        '',
        matchedCase.desc,
        '',
        `📁 **Generated & Configured Files (${changedFiles.length}):**`,
        filesList,
        '',
        `🚀 Selected \`${openFile || changedFiles[0]}\` in the Code Explorer. You can review or edit it directly!`
      ].join('\n'),
      updatedProject,
      changedFiles,
      openFile: openFile || changedFiles[0]
    };
  }

  // 12. ADD NEW CUSTOM ROUTE / RESOURCE / CONTROLLER
  const resourceMatch = text.match(/add\s+(?:a\s+|an\s+)?(?:\/api\/)?([a-zA-Z][a-zA-Z0-9_-]{1,24})\s*(?:route|routes|endpoint|endpoints|api|controller|model|resource|component)?/i);
  if (resourceMatch && !lower.includes('comment') && !lower.includes('header')) {
    const rawName = resourceMatch[1].toLowerCase().replace(/[^a-z0-9]/g, '');
    if (rawName && !['new', 'file', 'line', 'code'].includes(rawName)) {
      const Cap = capitalize(rawName);

      if (stack.isFlask) {
        upsertFile(
          `app/routes/${rawName}_routes.py`,
          `from flask import Blueprint, jsonify, request\n\n${rawName}_bp = Blueprint('${rawName}', __name__, url_prefix='/api/${rawName}')\n\n@${rawName}_bp.route('/', methods=['GET'])\ndef list_${rawName}():\n    return jsonify({'success': True, 'data': []}), 200\n\n@${rawName}_bp.route('/', methods=['POST'])\ndef create_${rawName}():\n    payload = request.get_json() or {}\n    return jsonify({'success': True, 'data': payload}), 201\n`,
          'python'
        );
      } else if (stack.isReact) {
        upsertFile(
          `src/components/${Cap}.jsx`,
          `import React from 'react';\n\nexport default function ${Cap}() {\n  return (\n    <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 text-slate-100">\n      <h2 className="text-lg font-bold">${Cap}</h2>\n      <p className="text-sm text-slate-400 mt-1">Generated ${Cap} component ready for customization.</p>\n    </div>\n  );\n}\n`,
          'jsx'
        );
      } else {
        upsertFile(
          `src/controllers/${rawName}Controller.js`,
          `/**\n * ${Cap} Controller\n */\nexports.getAll${Cap} = async (req, res, next) => {\n  try {\n    res.status(200).json({ success: true, data: [] });\n  } catch (err) {\n    next(err);\n  }\n};\n\nexports.create${Cap} = async (req, res, next) => {\n  try {\n    res.status(201).json({ success: true, data: req.body });\n  } catch (err) {\n    next(err);\n  }\n};\n`,
          'javascript'
        );
        upsertFile(
          `src/routes/${rawName}Routes.js`,
          `const express = require('express');\nconst router = express.Router();\nconst ${rawName}Controller = require('../controllers/${rawName}Controller');\n\nrouter.get('/', ${rawName}Controller.getAll${Cap});\nrouter.post('/', ${rawName}Controller.create${Cap});\n\nmodule.exports = router;\n`,
          'javascript'
        );
      }

      const updatedProject = {
        ...project,
        files,
        fileTree: rebuildFileTree(files),
        metadata: recalculateMetadata({ ...project, metadata }, files)
      };
      return {
        handled: true,
        reply: `Scaffolded **${Cap}** module (${changedFiles.length} file(s) created).`,
        updatedProject,
        changedFiles,
        openFile
      };
    }
  }

  // 13. ADD HEADER COMMENT TO ACTIVE FILE
  if (lower.includes('header comment') || lower.includes('add comment')) {
    const active = files.find(f => f.path === activeFilePath) || files[0];
    const isPy = active.path.endsWith('.py');
    const header = isPy
      ? `"""\nFile: ${active.path}\nProject: ${metadata.projectName || 'templAte'}\nCustomized via Harshu Assistant\n"""\n`
      : `/**\n * File: ${active.path}\n * Project: ${metadata.projectName || 'templAte'}\n * Customized via Harshu Assistant\n */\n`;
    upsertFile(active.path, `${header}${active.content}`, active.language || 'text');

    const updatedProject = {
      ...project,
      files,
      fileTree: rebuildFileTree(files),
      metadata: recalculateMetadata({ ...project, metadata }, files)
    };
    return {
      handled: true,
      reply: `Added a documentation header comment to **${active.path}**.`,
      updatedProject,
      changedFiles,
      openFile: active.path
    };
  }

  // 14. REPLACE TEXT IN ACTIVE FILE OR ALL FILES
  const replaceMatch = text.match(/^replace\s+(?:all\s+)?["'](.+?)["']\s+with\s+["'](.*?)["']$/i);
  if (replaceMatch) {
    const searchStr = replaceMatch[1];
    const replaceStr = replaceMatch[2];
    const replaceAllFiles = lower.startsWith('replace all');

    files = files.map(f => {
      if (!replaceAllFiles && f.path !== activeFilePath) return f;
      if ((f.content || '').includes(searchStr)) {
        changedFiles.push(f.path);
        if (!openFile) openFile = f.path;
        return { ...f, content: f.content.split(searchStr).join(replaceStr) };
      }
      return f;
    });

    if (changedFiles.length === 0) {
      return {
        handled: true,
        reply: `Could not find \`${searchStr}\` ${replaceAllFiles ? 'in any file' : `in \`${activeFilePath}\``}.`,
        changedFiles: []
      };
    }

    const updatedProject = {
      ...project,
      files,
      fileTree: rebuildFileTree(files),
      metadata: recalculateMetadata({ ...project, metadata }, files)
    };
    return {
      handled: true,
      reply: `Replaced \`${searchStr}\` with \`${replaceStr}\` in **${changedFiles.length}** file(s).`,
      updatedProject,
      changedFiles,
      openFile
    };
  }

  // Fallback with smart recommendation from the 1000 cases database
  const suggestions = searchCases(text, 3);
  let suggestionSnippet = '';
  if (suggestions.length > 0) {
    suggestionSnippet = `\n\nDid you mean one of these 1,000 cases?\n${suggestions.map(s => `• **Apply Case ${s.num}**: ${s.title}`).join('\n')}`;
  }

  return {
    handled: false,
    reply: `I can help with that! You can ask for any of our **1,000 developer cases** (e.g. \`"Apply Case 451"\`, \`"Add Redis cache"\`, \`"Add Zod validation"\`, \`"Add Docker compose"\`, \`"Add Stripe checkout"\`)${suggestionSnippet}\n\nOr click **Edit Code** in the Code Explorer toolbar to edit any file directly!`,
    changedFiles: []
  };
}
