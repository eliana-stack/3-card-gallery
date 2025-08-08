// Grab the toggle button and the body element
const toggleBtn = document.getElementById('themeToggle');
const body = document.body;

// On page load, apply saved theme if any
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
}

// Listen for clicks on the toggle button
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');

  // Save the preference in localStorage
  const theme = body.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('theme', theme);
});
