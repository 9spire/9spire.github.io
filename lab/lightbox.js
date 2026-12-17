(() => {
  if (window.__labLightboxInit) return;
  window.__labLightboxInit = true;

  let dialog = null;

  function ensureDialog() {
    if (dialog && dialog.isConnected) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'lab-lightbox';
    dialog.setAttribute('aria-label', 'Expanded project screenshot');
    dialog.innerHTML =
      '<div class="lab-lightbox-frame">' +
        '<div class="lab-lightbox-bar">' +
          '<span class="lab-lightbox-title"></span>' +
          '<button type="button" class="lab-lightbox-close" aria-label="Close expanded screenshot">Close \u00d7</button>' +
        '</div>' +
        '<div class="lab-lightbox-body">' +
          '<img class="lab-lightbox-img" alt="" />' +
        '</div>' +
      '</div>';

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog || e.target.closest('.lab-lightbox-close')) {
        dialog.close();
      }
    });

    document.body.appendChild(dialog);
    return dialog;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dialog && dialog.open) dialog.close();
  });

  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('.lab-shot-btn[data-lab-lightbox]') : null;
    if (!btn) return;
    const src = btn.getAttribute('data-lab-lightbox');
    if (!src) return;
    const imgEl = btn.querySelector('img');
    const title = btn.getAttribute('data-lab-title') || '';
    const alt = imgEl ? imgEl.getAttribute('alt') || title : title;

    const d = ensureDialog();
    const outImg = d.querySelector('.lab-lightbox-img');
    const outTitle = d.querySelector('.lab-lightbox-title');
    outImg.src = src;
    outImg.alt = alt;
    outTitle.textContent = title;
    d.setAttribute('aria-label', title ? title + ' screenshot' : 'Expanded project screenshot');
    if (!d.open) d.showModal();
  });
})();
