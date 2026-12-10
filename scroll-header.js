'use strict';
(() => {
  const header = document.querySelector('header.top');
  if (!header) return;
  const mobile = matchMedia('(max-width: 650px)');
  const root = document.documentElement;
  let previous = 0, distance = 0, pending = false;
  let touch = null, revealedAt = -Infinity;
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
    touch = null;
    revealedAt = -Infinity;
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
    if (distance <= -3) header.removeAttribute('data-header-hidden');
    else if (distance >= 18 && current > 48 && performance.now() - revealedAt > 180) {
      header.setAttribute('data-header-hidden', '');
    }
  }
  addEventListener('scroll', () => {
    if (mobile.matches && !pending) {
      pending = true;
      requestAnimationFrame(update);
    }
  }, {passive: true});
  // A short reverse swipe can be consumed by the browser toolbar,
  // or first stop fling inertia, without moving the document.
  addEventListener('touchstart', event => {
    const point = event.touches[0];
    touch = mobile.matches && event.touches.length === 1 && !event.target.closest('dialog')
      ? {id: point.identifier, x: point.clientX, y: point.clientY}
      : null;
  }, {passive: true});
  function revealOnTouch(event) {
    if (!touch) return;
    if (event.touches.length > 1) { touch = null; return; }
    const point = [...event.changedTouches].find(item => item.identifier === touch.id);
    if (!point) return;
    const dx = point.clientX - touch.x, dy = point.clientY - touch.y;
    if (Math.abs(dx) >= 9 && Math.abs(dx) >= Math.abs(dy)) { touch = null; return; }
    if (dy >= 8 && dy > Math.abs(dx)) {
      revealedAt = performance.now();
      previous = position();
      distance = 0;
      header.removeAttribute('data-header-hidden');
      touch = null;
    }
  }
  addEventListener('touchmove', revealOnTouch, {passive: true});
  addEventListener('touchend', event => { revealOnTouch(event); touch = null; }, {passive: true});
  addEventListener('touchcancel', () => { touch = null; }, {passive: true});
  mobile.addEventListener('change', reset);
  addEventListener('pageshow', reset);
  new ResizeObserver(size).observe(header);
  reset();
})();
