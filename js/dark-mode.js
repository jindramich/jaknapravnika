// Dark mode has been removed from JakNaPravnika.cz; the site is light only.
// This file stays only so browsers holding an old cached page that still
// loads it get switched back to light and forget any saved dark choice.
(function () {
  document.documentElement.classList.remove('dark');
  try { localStorage.removeItem('theme'); localStorage.removeItem('jnp-theme'); } catch (e) {}
})();
function toggleDarkMode() {}
