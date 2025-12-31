const fs = require('fs/promises');

async function readFromFile(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return data;
    } catch (err) {
        console.error('Ошибка чтения:', err.message);
        return null;
    }
}

module.exports.readFromFile = readFromFile;
