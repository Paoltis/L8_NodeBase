module.exports = function sortStrings(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('Входной параметр должен быть массивом');
    }

    return [...arr].sort((a, b) => {
        const cleanA = a.replace(/\s+/g, '').toLowerCase();
        const cleanB = b.replace(/\s+/g, '').toLowerCase();

        return cleanA.localeCompare(cleanB);
    });
};