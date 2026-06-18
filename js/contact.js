// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  const light = document.body.classList.toggle('light');
  themeToggle.querySelector('.material-symbols-outlined').innerText = light ? 'light_mode' : 'dark_mode';
});

// Highlight label colour on focus
document.querySelectorAll('.field__input, .field__textarea').forEach(input => {
  const label = input.parentElement.querySelector('.field__label');
  input.addEventListener('focus', () => { label.style.color = 'var(--primary)'; });
  input.addEventListener('blur', () => { label.style.color = 'var(--on-surface-variant)'; });
});

// Prevent actual submission (demo only)
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Cảm ơn! Tin nhắn của bạn đã được ghi nhận (demo).');
});
