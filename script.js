const navLinks = document.querySelector('.nav-links');
const burger = document.createElement('div');
burger.classList.add('burger');
burger.innerHTML = `
    <div class="line1"></div>
    <div class="line2"></div>
    <div class="line3"></div>
`;
document.querySelector('nav').appendChild(burger);

burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
});