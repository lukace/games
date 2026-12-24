// Added to each game's first page when the site is built: a round button, under the sound button, back to the picker,
// and a small signature that's only there on the title screen.
{
  const b = document.createElement('button'); b.id = 'home'; b.className = 'round small'; b.setAttribute('aria-label', 'All games');
  b.style.cssText = 'position:fixed;right:max(16px,env(safe-area-inset-right));top:88px;z-index:6';
  b.innerHTML = '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/></svg>';
  b.addEventListener('click', () => { location.href = '../'; });
  document.body.append(b);
  const by = document.createElement('div'); by.id = 'by'; by.textContent = 'Created by Ava';
  const style = document.createElement('style');
  style.textContent = '#by{position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:6;font-size:19px;line-height:1;white-space:nowrap;pointer-events:none}body:not(.titled) #by{display:none}';
  document.head.append(style); document.body.append(by);
}
