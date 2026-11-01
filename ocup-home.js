/* ocup-home.js — modals for the OCUP.ai homepage (Phase I claims boundary,
   Independence & attribution). Self-contained; does not touch main.js. */
(function () {
  var lastFocus = null;

  function openModal(id, trigger) {
    var m = document.getElementById(id);
    if (!m) return;
    lastFocus = trigger || document.activeElement;
    m.hidden = false;
    document.body.classList.add('oh-modal-open');
    var panel = m.querySelector('.oh-modal__panel');
    if (panel) panel.focus();
    if (typeof gtag === 'function') gtag('event', 'modal_open', { modal_id: id });
  }

  function closeModal(m) {
    m.hidden = true;
    if (!document.querySelector('.oh-modal:not([hidden])')) {
      document.body.classList.remove('oh-modal-open');
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-modal-open]');
    if (opener) { e.preventDefault(); openModal(opener.getAttribute('data-modal-open'), opener); return; }
    var closer = e.target.closest('[data-modal-close]');
    if (closer) { var m = closer.closest('.oh-modal'); if (m) closeModal(m); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelectorAll('.oh-modal:not([hidden])');
    if (open.length) closeModal(open[open.length - 1]);
  });

  // Deep links: ocup.ai/#phase1 opens the Phase I modal directly.
  if (location.hash === '#phase1') openModal('phase1Modal');
})();
