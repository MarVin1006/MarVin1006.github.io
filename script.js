document.addEventListener('DOMContentLoaded', () => {

    // Header scroll transparency
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(13, 17, 23, 0.1)';
            header.style.padding = '15px 0';
        } else {
            header.style.backgroundColor = 'rgba(13, 17, 23, 0.1)';
            header.style.padding = '20px 0';
        }
    });
});