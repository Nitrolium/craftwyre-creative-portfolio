/**
 * Craftwyre Creative — Contact Choice Modal (Email or WhatsApp)
 * Attaches to any element with [data-contact-trigger].
 */
(function () {
  const EMAIL_ADDRESS = 'craftwyre@gmail.com';
  const GMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&to=' + encodeURIComponent(EMAIL_ADDRESS);
  const WHATSAPP_URL = 'https://wa.me/message/PM3SUSFVOYWGO1';

  const backdrop = document.createElement('div');
  backdrop.className = 'contact-modal-backdrop';
  backdrop.id = 'contact-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-labelledby', 'contact-modal-title');

  backdrop.innerHTML =
    '<div class="contact-modal">' +
      '<button type="button" class="contact-modal-close" aria-label="Close contact options">✕</button>' +
      '<span class="contact-modal-eyebrow">Get in Touch</span>' +
      '<h3 class="contact-modal-title" id="contact-modal-title">How would you like to reach Anvar?</h3>' +
      '<p class="contact-modal-sub">Choose your preferred channel and we’ll get straight to your brand.</p>' +
      '<div class="contact-modal-options">' +
        '<div class="contact-option-group">' +
          '<a class="contact-option" id="email-option-link" href="mailto:' + EMAIL_ADDRESS + '">' +
            '<div>' +
              '<span class="contact-option-title">Email</span>' +
              '<span class="contact-option-sub" id="email-option-sub">' + EMAIL_ADDRESS + '</span>' +
            '</div>' +
            '<span class="contact-option-arrow" aria-hidden="true">→</span>' +
          '</a>' +
          '<div class="contact-option-utils">' +
            '<button type="button" class="contact-util-btn" id="copy-email-btn">Copy address</button>' +
            '<a class="contact-util-btn" href="' + GMAIL_COMPOSE_URL + '" target="_blank" rel="noopener noreferrer">Open in Gmail ↗</a>' +
          '</div>' +
        '</div>' +
        '<a class="contact-option" href="' + WHATSAPP_URL + '" target="_blank" rel="noopener noreferrer">' +
          '<div>' +
            '<span class="contact-option-title">WhatsApp</span>' +
            '<span class="contact-option-sub">Chat directly on WhatsApp</span>' +
          '</div>' +
          '<span class="contact-option-arrow" aria-hidden="true">↗</span>' +
        '</a>' +
      '</div>' +
    '</div>';

  document.body.appendChild(backdrop);

  const closeBtn = backdrop.querySelector('.contact-modal-close');
  const emailLink = document.getElementById('email-option-link');
  const emailSub = document.getElementById('email-option-sub');
  const copyBtn = document.getElementById('copy-email-btn');

  function copyEmail(showFeedback) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL_ADDRESS).catch(function () {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = EMAIL_ADDRESS;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
    }

    if (showFeedback) {
      emailSub.textContent = 'Copied ' + EMAIL_ADDRESS + ' ✓';
      copyBtn.textContent = 'Copied ✓';
      setTimeout(function () {
        emailSub.textContent = EMAIL_ADDRESS;
        copyBtn.textContent = 'Copy address';
      }, 2400);
    }
  }

  emailLink.addEventListener('click', function () {
    copyEmail(true);
  });

  copyBtn.addEventListener('click', function () {
    copyEmail(true);
  });

  function openModal() {
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    const trigger = e.target.closest('[data-contact-trigger]');
    if (trigger) {
      e.preventDefault();
      openModal();
    }
  });

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
})();
