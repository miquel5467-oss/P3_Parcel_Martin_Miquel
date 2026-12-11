import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';

const capcalera = document.getElementById('site-header');

function actualitzarCapcalera() {
    capcalera.classList.toggle('is-scrolled', window.scrollY > 60);
}

window.addEventListener('scroll', actualitzarCapcalera);
actualitzarCapcalera();