const JSZip = require('jszip');

/**
 * Creates a downloadable zip buffer from an array of files { path, content }
 */
async function createProjectZip(files = []) {
  const zip = new JSZip();

  for (const file of files) {
    zip.file(file.path, file.content || '');
  }

  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 }
  });

  return buffer;
}

module.exports = { createProjectZip };
