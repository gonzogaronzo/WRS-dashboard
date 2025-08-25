// Tiny helper for active nav highlighting and local demo actions
(function() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href');
    if ((href === './' && path === 'index.html') || href === path) {
      a.classList.add('active');
    }
  });

  // Demo click handlers
  document.querySelectorAll('[data-demo]').forEach(btn => {
    btn.addEventListener('click', () => {
      const what = btn.dataset.demo;
      alert(what + " — placeholder action. Wire this to your Apps Script / API call.");
    });
  });
})();