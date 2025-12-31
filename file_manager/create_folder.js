const fs = require('fs/promises');

async function createFolder(folderPath) {
    await fs.mkdir(folderPath, { recursive: true });
}

module.exports.createFolder = createFolder;
