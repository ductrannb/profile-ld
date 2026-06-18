// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const icon = themeToggle.querySelector('.material-symbols-outlined');
themeToggle.addEventListener('click', () => {
  const light = document.body.classList.toggle('light');
  icon.innerText = light ? 'dark_mode' : 'light_mode';
});

// Scroll progress indicator
const progress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(window.scrollY / h) * 100}%`;
});
