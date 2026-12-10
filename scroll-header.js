'use strict';
(() => {
  const header = document.querySelector('header.top');
  if (!header) return;
  const mobile = matchMedia('(max-width: 650px)');
  const root = document.documentElement;
  let previous = 0, distance = 0, pending = false;
  function position() {
    return Math.max(0, Math.min(scrollY, root.scrollHeight - root.clientHeight));
  }
  function size() {
    if (mobile.matches) root.style.setProperty('--mobile-header-height', header.offsetHeight + 'px');
    else root.style.removeProperty('--mobile-header-height');
  }
  function reset() {
    previous = position();
    distance = 0;
    header.toggleAttribute('data-scroll-header', mobile.matches);
    header.toggleAttribute('data-scrolled', mobile.matches && previous > 2);
    header.removeAttribute('data-header-hidden');
    size();
  }
  function update() {
    pending = false;
    if (!mobile.matches) return;
    const current = position(), delta = current - previous;
    previous = current;
    header.toggleAttribute('data-scrolled', current > 2);
    if (current < 20) {
      distance = 0;
      header.removeAttribute('data-header-hidden');
      return;
    }
    if (!delta) return;
    if (Math.sign(distance) !== Math.sign(delta)) distance = 0;
    distance += delta;
    if (distance >= 14 && current > 48) header.setAttribute('data-header-hidden', '');
    else if (distance <= -14) header.removeAttribute('data-header-hidden');
  }
  addEventListener('scroll', () => {
    if (mobile.matches && !pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }, {passive: true});
  mobile.addEventListener('change', reset);
  addEventListener('pageshow', reset);
  new ResizeObserver(size).observe(header);
  reset();
})();
