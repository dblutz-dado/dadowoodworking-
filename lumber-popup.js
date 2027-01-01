// Pop-up announcement: new Wisconsin lumber delivery (cherry, white oak, walnut).
// Turns itself off after January 31, 2027 (Mountain Time).
// To retire it, delete this file and the loader line at the end of menu.js.
(function () {
  if (Date.now() >= Date.parse('2027-02-01T00:00:00-07:00')) return;
  var KEY = 'dado-lumber-wi-2026-12-dismissed';
  try { if (localStorage.getItem(KEY)) return; } catch (e) {}
  var onCommission = false;

  var css = '' +
    '.lumber-pop{position:fixed;right:24px;bottom:24px;z-index:60;max-width:360px;width:calc(100% - 32px);' +
    'background:#14100c;color:#e8dfce;border:1px solid rgba(217,151,87,.35);border-radius:6px;' +
    'box-shadow:0 18px 40px rgba(15,8,4,.45);padding:22px 22px 20px;font-family:Inter,system-ui,sans-serif;' +
    'opacity:0;transform:translateY(16px);transition:opacity .35s ease,transform .35s ease}' +
    '.lumber-pop.is-in{opacity:1;transform:none}' +
    '.lumber-pop__eyebrow{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#d99757;margin:0 0 8px}' +
    '.lumber-pop__title{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:24px;line-height:1.15;color:#f4ede1;margin:0 0 10px;padding-right:24px}' +
    '.lumber-pop__body{font-size:14.5px;line-height:1.55;margin:0 0 16px;color:#e8dfce}' +
    '.lumber-pop__woods{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 18px;padding:0;list-style:none}' +
    '.lumber-pop__woods li{font-size:12px;padding:4px 10px;border-radius:999px;border:1px solid rgba(244,237,225,.18);color:#f4ede1}' +
    '.lumber-pop__actions{display:flex;gap:14px;align-items:center;flex-wrap:wrap}' +
    '.lumber-pop__cta{display:inline-block;background:#c8894a;color:#14100c;text-decoration:none;font-weight:600;font-size:14px;padding:10px 16px;border-radius:3px}' +
    '.lumber-pop__cta:hover,.lumber-pop__cta:focus-visible{background:#d99757}' +
    '.lumber-pop__later{background:none;border:0;color:#e8dfce;font:inherit;font-size:13.5px;cursor:pointer;text-decoration:underline;text-underline-offset:3px;padding:6px 0}' +
    '.lumber-pop__x{position:absolute;top:10px;right:10px;width:32px;height:32px;border:0;background:none;color:#e8dfce;font-size:22px;line-height:1;cursor:pointer;border-radius:3px}' +
    '.lumber-pop__x:hover,.lumber-pop__x:focus-visible,.lumber-pop__later:hover{color:#d99757}' +
    '.lumber-pop :focus-visible{outline:2px solid #d99757;outline-offset:2px}' +
    '@media (max-width:520px){.lumber-pop{right:16px;left:16px;bottom:16px;width:auto;max-width:none;padding:18px 18px 16px}.lumber-pop__title{font-size:21px}}' +
    '@media (prefers-reduced-motion:reduce){.lumber-pop{transition:none}}' +
    'html.menu-open .lumber-pop{display:none}';

  function show() {
    onCommission = /^\/commission(\.html)?\/?$/.test(location.pathname) && !!document.getElementById('commission-form');
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement('aside');
    box.className = 'lumber-pop';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-labelledby', 'lumber-pop-title');
    box.innerHTML =
      '<button type="button" class="lumber-pop__x" aria-label="Close announcement">&times;</button>' +
      '<p class="lumber-pop__eyebrow">Fresh from Wisconsin</p>' +
      '<h2 class="lumber-pop__title" id="lumber-pop-title">New lumber just arrived</h2>' +
      '<p class="lumber-pop__body">A new delivery of cherry, white oak, and walnut from Wisconsin is in the shop, ready for your next piece.</p>' +
      '<ul class="lumber-pop__woods" aria-label="Woods in this delivery"><li>Cherry</li><li>White oak</li><li>Walnut</li></ul>' +
      '<div class="lumber-pop__actions">' +
        (onCommission ? '<a class="lumber-pop__cta" href="#commission-form">Start your request</a>' : '<a class="lumber-pop__cta" href="/commission">Start a commission</a>') +
        '<button type="button" class="lumber-pop__later">Maybe later</button>' +
      '</div>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-in'); }); });

    function dismiss() {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      box.classList.remove('is-in');
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 400);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape') dismiss(); }
    box.querySelector('.lumber-pop__x').addEventListener('click', dismiss);
    box.querySelector('.lumber-pop__later').addEventListener('click', dismiss);
    box.querySelector('.lumber-pop__cta').addEventListener('click', function () { if (onCommission) { dismiss(); } else { try { localStorage.setItem(KEY, '1'); } catch (e) {} } });
    document.addEventListener('keydown', onKey);
  }

  function start() { setTimeout(show, 2500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
