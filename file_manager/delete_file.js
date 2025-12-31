const fs = require('fs/promises');

async function deleteFile(filePath) {
    try {
        await fs.unlink(filePath);
    } catch (err) {
    }
}

module.exports.deleteFile = deleteFile;
