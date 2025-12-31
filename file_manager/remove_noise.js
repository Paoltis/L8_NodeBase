const fs = require('fs/promises');

async function removeNoise(filePath) {
    const content = await readFromFile(filePath);
    if (!content) return;
    let newContent = content.replace(/[0-9]/g, '').toLowerCase();
    await writeToFile(filePath, newContent);
    console.log('Шум удален');
}

module.exports.removeNoise = removeNoise;
