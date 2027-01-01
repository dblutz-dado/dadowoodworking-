// Email links: shows a small window of choices when someone taps an email address.
// Plain email links do nothing on devices without an email app set up, so visitors
// can also use Gmail, copy the address, or go to the message form.
(function () {
  var dlg, ADDRESS = 'dblutz@gmail.com';

  var css = '' +
    '.mail-pop{border:1px solid rgba(217,151,87,.35);border-radius:6px;background:#14100c;color:#e8dfce;padding:24px 22px 20px;' +
    'width:calc(100% - 32px);max-width:380px;box-sizing:border-box;margin:auto;font-family:Inter,system-ui,sans-serif;box-shadow:0 18px 40px rgba(15,8,4,.45)}' +
    '.mail-pop::backdrop{background:rgba(15,8,4,.6)}' +
    '.mail-pop h2{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:26px;line-height:1.15;color:#f4ede1;margin:0 0 6px;padding-right:36px}' +
    '.mail-pop__addr{font-size:17px;color:#f4ede1;margin:0 0 18px;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere}' +
    '.mail-pop__opt{display:block;box-sizing:border-box;width:100%;min-height:48px;margin:0 0 10px;padding:13px 16px;border:1px solid rgba(244,237,225,.3);border-radius:3px;' +
    'background:none;color:#f4ede1;font:600 15px/1.35 Inter,system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer}' +
    '.mail-pop__opt:hover{border-color:#d99757;color:#d99757}' +
    '.mail-pop__opt--main{background:#c8894a;border-color:#c8894a;color:#14100c}' +
    '.mail-pop__opt--main:hover{background:#d99757;color:#14100c}' +
    '.mail-pop__opt[hidden]{display:none}' +
    '.mail-pop__call{font-size:14.5px;line-height:1.5;margin:14px 0 0;text-align:center;color:#e8dfce}' +
    '.mail-pop__call a{color:#f4ede1;white-space:nowrap}' +
    '.mail-pop__x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;background:none;color:#e8dfce;font-size:26px;line-height:1;cursor:pointer}' +
    '.mail-pop :focus-visible{outline:2px solid #d99757;outline-offset:2px}';

  function build() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    dlg = document.createElement('dialog');
    dlg.className = 'mail-pop';
    dlg.setAttribute('aria-labelledby', 'mail-pop-title');
    dlg.innerHTML =
      '<button type="button" class="mail-pop__x" aria-label="Close">&times;</button>' +
      '<h2 id="mail-pop-title">Email Doug</h2>' +
      '<p class="mail-pop__addr">' + ADDRESS + '</p>' +
      '<button type="button" class="mail-pop__opt mail-pop__opt--main" data-copy>Copy email address</button>' +
      '<a class="mail-pop__opt" data-app>Open my email app</a>' +
      '<a class="mail-pop__opt" data-gmail target="_blank" rel="noopener">Open Gmail in a new tab</a>' +
      '<a class="mail-pop__opt" data-form href="/contact#contact-form">Use the message form</a>' +
      '<p class="mail-pop__call">Or call <a href="tel:+15756407463">(575) 640-7463</a></p>';
    document.body.appendChild(dlg);
    dlg.querySelector('.mail-pop__x').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('[data-form]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    // Escape closes this window only, not the offer behind it.
    dlg.addEventListener('keydown', function (e) { if (e.key === 'Escape') e.stopPropagation(); });
    dlg.querySelector('[data-copy]').addEventListener('click', copy);
  }

  function copy() {
    var btn = dlg.querySelector('[data-copy]');
    function done(ok) { btn.textContent = ok ? 'Address copied' : 'Press and hold the address to copy it'; }
    function old() {
      var t = document.createElement('textarea'), ok = false;
      t.value = ADDRESS; t.style.cssText = 'position:fixed;opacity:0';
      dlg.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove(); btn.focus(); done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ADDRESS).then(function () { done(true); }, old);
    else old();
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (!a || a.closest('.mail-pop') || typeof HTMLDialogElement !== 'function') return;
    e.preventDefault();
    if (!dlg) build();
    var href = a.getAttribute('href');
    var q = new URLSearchParams(href.split('?')[1] || '');
    dlg.querySelector('[data-app]').href = href;
    var g = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(ADDRESS);
    if (q.get('subject')) g += '&su=' + encodeURIComponent(q.get('subject'));
    if (q.get('body')) g += '&body=' + encodeURIComponent(q.get('body'));
    dlg.querySelector('[data-gmail]').href = g;
    // Gmail's prefilled web page is for computers; phones use the email app.
    dlg.querySelector('[data-gmail]').hidden = !window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    // The form already failed if this link came from its error message.
    dlg.querySelector('[data-form]').hidden = a.classList.contains('mailto-fallback');
    dlg.querySelector('[data-copy]').textContent = 'Copy email address';
    dlg.showModal();
  });
})();
