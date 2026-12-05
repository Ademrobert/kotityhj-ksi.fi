import { trackClickToCall, trackLanguageSwitch } from './ga4Events.js';

function componentName(element) {
  if (element.closest('header')) return 'header';
  if (element.closest('footer')) return 'footer';
  if (element.closest('.sticky-call')) return 'sticky-call-button';
  return 'page-content';
}

export function initGA4Listeners() {
  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target.closest('a[href^="tel:"]') : null;
    if (target) trackClickToCall(componentName(target));
  });

  document.querySelectorAll('[data-set-lang]').forEach((link) => {
    link.addEventListener('click', () => {
      const currentLang = document.documentElement.lang || 'fi';
      const targetLang = link.getAttribute('data-set-lang');
      if (targetLang && targetLang !== currentLang) {
        trackLanguageSwitch(currentLang, targetLang);
      }
    });
  });
}
