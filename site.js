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
