const fs = require('fs/promises');
const path = require('path');

async function getProjectFiles(dir) {
    let results = [];
    const list = await fs.readdir(dir, { withFileTypes: true });
    for (const file of list) {
        const fullPath = path.join(dir, file.name);
        if (fullPath.includes('node_modules') || fullPath.includes('.git')) continue;
        if (file.isDirectory()) {
            results = results.concat(await getProjectFiles(fullPath));
        } else {
            results.push(fullPath);
        }
    }
    return results;
}

module.exports.getProjectFiles = getProjectFiles;
