document.querySelector(".cta-btn").addEventListener("click", () => {
  alert("Thank you for trying our product!");
});

// Theme toggle logic
const toggleBtn = document.getElementById('theme-toggle');
if (toggleBtn) {
  const icon = toggleBtn.querySelector('i');
  function setTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    icon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  // Load theme from localStorage
  const darkPref = localStorage.getItem('theme') === 'dark';
  setTheme(darkPref);
  toggleBtn.onclick = () => {
    const isDark = !document.body.classList.contains('dark-mode');
    setTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  };
}
