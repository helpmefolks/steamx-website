(() => {
  const config = window.SITE_CONFIG || {};
  const lmsUrl = typeof config.lmsUrl === 'string' ? config.lmsUrl : '';
  const contactEmail =
    typeof config.contactEmail === 'string' ? config.contactEmail.trim() : '';

  document.querySelectorAll('[data-lms-link]').forEach((link) => {
    if (lmsUrl) link.href = lmsUrl;
  });

  document.querySelectorAll('[data-contact-email]').forEach((link) => {
    if (contactEmail) {
      link.href = `mailto:${contactEmail}`;
      link.textContent = `Send us an email (${contactEmail})`;
    }
  });
})();

// Reveal sections as they scroll into view. Content stays visible without JS
// or when the visitor prefers reduced motion.
(() => {
  const targets = document.querySelectorAll('[data-reveal], [data-reveal-group]');
  if (
    !targets.length ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    [...group.children].forEach((child, index) => child.style.setProperty('--i', index));
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );

  document.documentElement.classList.add('reveal-on');
  targets.forEach((target) => observer.observe(target));
})();

