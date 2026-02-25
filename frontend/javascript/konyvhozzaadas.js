document.addEventListener('DOMContentLoaded', () => {
    const submitBtn = document.getElementById('submitBtn');
    const konyvform = document.getElementById('konyvform');

    submitBtn.addEventListener('click', async () => {
        const formData = new FormData(konyvform);
        try {
            const result = await postMethodFetch('http://127.0.0.1:3000/api/konyvek', formData);
            console.log(result);
        } catch (error) {
            console.error('Hiba:', error.message);
        }
    });
});

const postMethodFetch = async (url, data) => {
    try {
        const response = await fetch(url, { method: 'POST', body: data });
        if (!response.ok) {
            throw new Error(`POST hiba: ${response.status} ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        throw new Error(`Hiba történt: ${error.message}`);
    }
};
