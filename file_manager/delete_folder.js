const fs = require('fs/promises');

async function deleteFolder(folderPath) {
    await fs.rm(folderPath, { recursive: true, force: true });
}

module.exports.deleteFolder = deleteFolder;
