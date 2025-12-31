const clearFile = require('./clear_file');
const copyFile = require('./copy_file');
const deleteFile = require('./delete_file');
const getProjectFiles = require('./get_project_files');
const readFromFile = require('./read_file');
const removeNoise = require('./remove_noise');
const updateFile = require('./update_file');
const writeToFile = require('./write_file');

const createFolder = require('./create_folder');
const deleteFolder = require('./delete_folder');

module.exports = {
    clearFile,
    copyFile,
    deleteFile,
    getProjectFiles,
    readFromFile,
    removeNoise,
    updateFile,
    writeToFile,
    createFolder,
    deleteFolder,
};