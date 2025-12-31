const fs = require('fs/promises');

async function writeToFile(filePath, data) {
    await fs.writeFile(filePath, data);
}

module.exports.writeToFile = writeToFile;