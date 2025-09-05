const navbar = document.querySelector('.navbar');
const humburger = document.querySelector('.humburger');
const bars = document.querySelector('.fa-bars');
const xmark = document.querySelector('.fa-xmark');
humburger.addEventListener('click', () => {
    navbar.classList.toggle('active');
    bars.classList.toggle('active');
    xmark.classList.toggle('active');
});