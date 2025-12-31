module.exports = async function fetchData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        result.data = await response.json();

    } catch (error) {
        result.error = error.message;
        console.error('Ошибка загрузки данных:', error.message);

    } finally {
        result.isLoading = false;
    }

    return result;
};