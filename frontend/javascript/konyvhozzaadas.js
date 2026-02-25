document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('submitBtn').addEventListener('click', formtovabbkuldes);
});

const formtovabbkuldes = () => {
    const formData = new FormData(document.getElementById('konyvform'));

    for (const [key, value] of formData) {
        console.log(key + ' ' + value);
    }
};
