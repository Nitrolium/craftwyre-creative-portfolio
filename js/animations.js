/**
 * Craftwyre Creative — Studio Scroll, Curtain Reveal & Cursor Pill Animations
 */
(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll progress bar + subtle showreel scroll-scale
  const progressBar = document.querySelector('.scroll-progress');
  const promoCard = document.querySelector('.promo-card');

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar) {
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = pct + '%';
      }

      if (promoCard && !prefersReduced) {
        const rect = promoCard.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
          const scale = 0.97 + Math.sin(progress * Math.PI) * 0.03;
          promoCard.style.transform = 'scale(' + scale.toFixed(4) + ')';
        }
      }

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Scroll reveal & curtain clip-path observer
  const animatedEls = document.querySelectorAll('[data-reveal], [data-curtain]');
  if (animatedEls.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      animatedEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const delay = entry.target.getAttribute('data-delay');
              if (delay) {
                entry.target.style.transitionDelay = delay + 'ms';
              }
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
      );

      animatedEls.forEach(function (el) { observer.observe(el); });
    }
  }

  // 3. Floating cursor pill on desktop cover hover
  const cursorPill = document.getElementById('cursor-pill');
  if (cursorPill && !prefersReduced && window.matchMedia('(hover: hover)').matches) {
    let targetX = 0, targetY = 0, curX = 0, curY = 0, active = false, rafId = null;

    function lerpLoop() {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      cursorPill.style.left = curX + 'px';
      cursorPill.style.top = curY + 'px';
      if (active) {
        rafId = requestAnimationFrame(lerpLoop);
      } else {
        rafId = null;
      }
    }

    document.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      const cover = e.target.closest('.project-cover-wrap');
      if (cover) {
        if (!active) {
          curX = targetX;
          curY = targetY;
          active = true;
          cursorPill.classList.add('is-active');
          if (!rafId) rafId = requestAnimationFrame(lerpLoop);
        }
      } else if (active) {
        active = false;
        cursorPill.classList.remove('is-active');
      }
    });
  }
})();
