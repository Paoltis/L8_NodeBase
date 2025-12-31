const fs = require('fs/promises');

async function updateFile(filePath, newData) {
    await writeToFile(filePath, newData);
}

module.exports.updateFile = updateFile;
