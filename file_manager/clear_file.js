const fs = require('fs/promises');

async function clearFile(filePath) {
    await fs.writeFile(filePath, '');
}

module.exports.clearFile = clearFile;
