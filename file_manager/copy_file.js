const fs = require('fs/promises');

async function copyFile(src, dest) {
    await fs.copyFile(src, dest);
}

module.exports.copyFile = copyFile;
