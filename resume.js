const themeToggle = document.getElementById('themeToggle');
const printResume = document.getElementById('printResume');
const root = document.documentElement;

function setTheme(isDark) {
  if (isDark) {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = 'Light Mode';
    localStorage.setItem('resumeTheme', 'dark');
  } else {
    document.body.classList.remove('dark-theme');
    themeToggle.textContent = 'Dark Mode';
    localStorage.setItem('resumeTheme', 'light');
  }
}

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.contains('dark-theme');
  setTheme(!isDark);
});

printResume.addEventListener('click', () => {
  window.print();
});

window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('resumeTheme');
  setTheme(savedTheme === 'dark');
});

const navLinks = document.querySelectorAll('.nav-bar a');
const sections = document.querySelectorAll('main section');

window.addEventListener('scroll', () => {
  const scrollPosition = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPosition >= top && scrollPosition < bottom) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
});
