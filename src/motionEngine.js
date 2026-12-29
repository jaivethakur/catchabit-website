import { animate, hover, inView, press, scroll, stagger } from 'motion';

export const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ENTERPRISE_SPRING = { type: 'spring', visualDuration: 0.34, bounce: 0.1 };
const HERO_SPRING = { type: 'spring', visualDuration: 0.4, bounce: 0.08 };
const INTERACTION_SPRING = { type: 'spring', visualDuration: 0.28, bounce: 0.1 };
const INTERACTION_SETTLE_SPRING = { type: 'spring', visualDuration: 0.28, bounce: 0.08 };

const counterAnimations = new WeakMap();
const counterValues = new WeakMap();

export function initMotionSystem() {
  const progressBar = document.getElementById('scrollProgressBar');
  const heroItems = Array.from(document.querySelectorAll('.hero-copy-col > *'));
  const groups = Array.from(document.querySelectorAll('[data-motion-group]'));

  if (REDUCED_MOTION) {
    if (progressBar) {
      progressBar.style.transform = 'scaleX(1)';
    }
    for (let i = 0; i < heroItems.length; i++) {
      heroItems[i].style.opacity = '1';
      heroItems[i].style.transform = 'none';
    }
    for (let g = 0; g < groups.length; g++) {
      const items = groups[g].querySelectorAll('[data-motion-item]');
      for (let i = 0; i < items.length; i++) {
        items[i].style.opacity = '1';
        items[i].style.transform = 'none';
      }
    }
    return;
  }

  if (progressBar) {
    scroll(animate(progressBar, { transform: ['scaleX(0)', 'scaleX(1)'] }));
  }

  // Hero load choreography
  if (heroItems.length > 0) {
    animate(
      heroItems,
      { y: [12, 0], opacity: [0, 1] },
      {
        delay: stagger(0.055),
        ...HERO_SPRING,
      }
    );
  }

  // Tactile press & subtle hover lift aligned with live DOM contract
  const pressTargets = Array.from(
    document.querySelectorAll(
      '.btn, .btn-nav, .lab-tab-btn, .hero-stage-pill, .service-select-btn, .filter-pill-btn, .preset-chip, .readiness-btn, .placement-btn, .terminal-tab, .roi-preset-chip, .diag-intent-chip'
    )
  );
  if (pressTargets.length > 0) {
    press(pressTargets, (el) => {
      animate(el, { scale: 0.98 }, { duration: 0.08, ease: 'easeOut' });
      return () => animate(el, { scale: 1 }, INTERACTION_SPRING);
    });
  }

  const hoverTargets = Array.from(
    document.querySelectorAll('.leak-ledger-row, .service-card, .case-card, .pricing-card, .subpage-card, .fit-card')
  );
  if (hoverTargets.length > 0) {
    hover(hoverTargets, (el) => {
      animate(el, { y: -3 }, INTERACTION_SPRING);
      return () => animate(el, { y: 0 }, INTERACTION_SETTLE_SPRING);
    });
  }

  // Choreographed stagger entrances — above-fold + inView + scroll/hashchange safety net
  for (let g = 0; g < groups.length; g++) {
    const group = groups[g];
    const items = Array.from(group.querySelectorAll('[data-motion-item]'));
    if (items.length === 0) continue;

    let revealed = false;
    let stopInView = null;

    const cleanupListeners = () => {
      window.removeEventListener('scroll', fallbackCheck);
      window.removeEventListener('hashchange', onHashChange);
      if (stopInView) {
        stopInView();
        stopInView = null;
      }
    };

    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      cleanupListeners();
      animate(
        items,
        { opacity: [0, 1], y: [14, 0] },
        {
          delay: stagger(0.05),
          type: 'spring',
          visualDuration: 0.36,
          bounce: 0.1,
        }
      );
    };

    const fallbackCheck = () => {
      if (revealed) return;
      const rect = group.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 180) {
        triggerReveal();
      }
    };

    const onHashChange = () => {
      setTimeout(fallbackCheck, 60);
    };

    const initialRect = group.getBoundingClientRect();
    if (initialRect.top <= window.innerHeight + 140) {
      triggerReveal();
    } else {
      stopInView = inView(
        group,
        () => {
          triggerReveal();
        },
        { amount: 0.05, margin: '120px 0px 120px 0px' }
      );
      window.addEventListener('scroll', fallbackCheck, { passive: true });
      window.addEventListener('hashchange', onHashChange);
    }
  }
}

export function animatePanelSwitch(panelEl) {
  if (!panelEl) return;
  if (REDUCED_MOTION) {
    panelEl.style.opacity = '1';
    panelEl.style.transform = 'none';
    return;
  }
  animate(panelEl, { opacity: [0, 1], y: [10, 0] }, ENTERPRISE_SPRING);
}

export function animateMetricPulse(el) {
  if (!el || REDUCED_MOTION) return;
  animate(el, { scale: [0.98, 1.02, 1] }, { duration: 0.24, ease: 'easeOut' });
}

export function animateCounter(el, targetValue, formatter) {
  if (!el) return;
  const target = Number(targetValue);
  if (Number.isNaN(target)) return;

  const format =
    typeof formatter === 'function'
      ? formatter
      : (val) => Math.round(val).toLocaleString('en-IN');

  const prevControls = counterAnimations.get(el);
  if (prevControls && typeof prevControls.stop === 'function') {
    prevControls.stop();
  }

  if (REDUCED_MOTION) {
    counterValues.set(el, target);
    el.textContent = format(target);
    return;
  }

  const from = counterValues.has(el) ? counterValues.get(el) : 0;
  const controls = animate(from, target, {
    duration: 0.55,
    ease: 'easeOut',
    onUpdate(latest) {
      counterValues.set(el, latest);
      el.textContent = format(latest);
    },
    onComplete() {
      counterValues.set(el, target);
      el.textContent = format(target);
    },
  });
  counterAnimations.set(el, controls);
}
