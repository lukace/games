// Added to each game's first page when the site is built: a round button, under the sound button, back to the picker.
{
  const b = document.createElement('button'); b.id = 'home'; b.className = 'round small'; b.setAttribute('aria-label', 'All games');
  b.style.cssText = 'position:fixed;right:max(16px,env(safe-area-inset-right));top:88px;z-index:6';
  b.innerHTML = '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/></svg>';
  b.addEventListener('click', () => { location.href = '../'; });
  document.body.append(b);
}
