(() => {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const selector = 'a[href="/contato.html"],a.request[href^="mailto:"]';
  const dialog = document.createElement('dialog');
  dialog.className = 'ra-contact';
  dialog.setAttribute('aria-labelledby','ra-title');
  dialog.innerHTML = `
  <div class="ra-box">
    <div class="ra-head">
      <h2 id="ra-title">Contato e perfis</h2>
      <button type="button" aria-label="Fechar contato" autofocus><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M6 18 18 6" stroke-width="2.6"/></svg></button>
    </div>
    <div class="ra-channels">
      <div class="ra-row" role="group" aria-labelledby="ra-direct">
        <div id="ra-direct" class="ra-kind">Contato</div>
        <div class="ra-options">
          <a data-wa href="https://wa.me/5541987233333" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3.5 17a10 10 0 1 1 3.6 3.7L2 22Z"/><path stroke="none" fill="currentColor" d="M8 6.6c.6-.2 1.1-.1 1.3.4l1.1 2.5c.3.7-.5 1.2-1 1.8.7 1.6 2.2 3 3.9 3.6l1.1-1.3c.3-.4.5-.4.9-.2l2.5 1.2c.4.2.3 1.1 0 1.8-.6 1.2-2.1 1.8-3.5 1.4-3.6-1-7.2-4.3-8-7.5-.4-1.6.5-3.3 1.7-3.7Z"/></svg>WhatsApp
          </a>
          <a data-mail href="mailto:ricardoaldana.info@gmail.com">
            <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/></svg>E-mail
          </a>
        </div>
      </div>
      <div class="ra-row" role="group" aria-labelledby="ra-social">
        <div id="ra-social" class="ra-kind">Redes sociais</div>
        <div class="ra-options">
          <a href="https://www.linkedin.com/in/ricardoaldanapro" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4"/><circle fill="currentColor" stroke="none" cx="7" cy="7" r="1.4"/><path stroke-width="2.4" d="M7 11v6m4-6v6m0-3.5c0-3.8 6-4.1 6 0V17"/></svg>LinkedIn
          </a>
          <a href="https://www.instagram.com/ricardoaldana.info/" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.6"/><circle cx="17.7" cy="6.4" r="1.3" fill="currentColor" stroke="none"/></svg>Instagram
          </a>
          <a href="https://x.com/ricardoaldanax" target="_blank" rel="noopener noreferrer" aria-label="X" title="X">
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 2h6l14 20h-6zM21 2l-7.65 8.7M10.65 13.3 3 22" stroke-linejoin="miter" stroke-linecap="butt"/></svg>
          </a>
        </div>
      </div>
    </div>
  </div>`;
  const mail = dialog.querySelector('[data-mail]');
  const wa = dialog.querySelector('[data-wa]');
  const email = mail.href, phone = wa.href;
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
  document.querySelectorAll(selector).forEach(a => a.setAttribute('aria-haspopup','dialog'));
  document.addEventListener('click', e => {
    const link = e.target.closest(selector);
    if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    e.stopPropagation();
    const demo = link.classList.contains('request');
    mail.href = demo ? link.href : email;
    const body = demo ? new URL(link.href).searchParams.get('body') : '';
    wa.href = body ? phone+'?text='+encodeURIComponent(body) : phone;
    if (!dialog.isConnected) document.body.append(dialog);
    if (!dialog.open) dialog.showModal();
  },true);
})();