(() => {
  const section = document.querySelector('#milestones');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motionOff = () => reduced.matches || document.documentElement.classList.contains('motion-paused');
  let entered = false;
  const format = value => value.toLocaleString('en-US') + '+';
  function display(el, value) {
    if (!Number.isSafeInteger(value) || value < 0) return;
    el.dataset.total = value;
    el.setAttribute('aria-label', format(value));
    el.textContent = format(value);
  }
  function animate(el, index) {
    const value = Number(el.dataset.total);
    if (!Number.isSafeInteger(value) || motionOff()) return;
    const start = performance.now() + index * 100;
    function frame(now) {
      const progress = Math.max(0, Math.min(1, (now - start) / 1250));
      el.textContent = format(Math.round(Number(el.dataset.total) * (1 - Math.pow(1 - progress, 3))));
      if (motionOff()) { el.textContent = format(value); return; }
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function enter() {
    if (entered) return;
    entered = true;
    section.classList.add('stats-entered');
    section.querySelectorAll('[data-total]').forEach(animate);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { enter(); observer.disconnect(); }
    }, { threshold: 0.15 });
    observer.observe(section);
  } else enter();
  fetch('stats.json', { cache: 'no-cache' }).then(response => {
    if (!response.ok) throw Error('Snapshot unavailable');
    return response.json();
  }).then(data => {
    ['repositories', 'contributions', 'leetcode'].forEach(key => {
      const item = data[key], el = section.querySelector(`[data-stat="${key}"]`);
      if (!item || !Number.isSafeInteger(item.value) || item.value < 0) return;
      if(item.value > Number(el.dataset.total)) display(el,item.value);
    });
  }).catch(() => {});
})();
