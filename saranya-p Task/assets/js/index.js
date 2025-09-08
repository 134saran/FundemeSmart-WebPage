document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('menu');
    const navMenu = document.getElementById('navbar');
    const closeBtn = document.getElementById('close');

    menuToggle.addEventListener('click', function () {
        navMenu.classList.toggle('open');
        overlay.classList.toggle('show');
    });

    closeBtn.addEventListener('click', function () {
        navMenu.classList.remove('open');
        overlay.classList.remove('show');
    });

});