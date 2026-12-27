// Banner pop-up: 15% off furniture repair, January 1 to 31, 2027 (Mountain Time).
// Shows only on the restoration page and turns itself off after January 31.
// To preview outside those dates, add ?preview-offer=1 to the page address.
// To retire it, delete this file, its script tag in restoration.html, and the dadoOfferActive check in menu.js.
(function () {
  var START = Date.parse('2027-01-01T00:00:00-07:00');
  var END = Date.parse('2027-02-01T00:00:00-07:00');
  var KEY = 'dado-repair-offer-2027-01-closed';
  var preview = /[?&]preview-offer=1(&|$)/.test(location.search);
  var now = Date.now();
  if (!preview && (now < START || now >= END)) return;

  // menu.js reads this so the lumber pop-up doesn't appear on top of the offer.
  window.dadoOfferActive = true;
  // Closing the banner hides it for this visit only.
  try { if (!preview && sessionStorage.getItem(KEY)) return; } catch (e) {}

  var css = '' +
    '.offer-pop{position:fixed;left:0;right:0;bottom:0;z-index:60;background:#14100c;color:#e8dfce;' +
    'border-top:2px solid #c8894a;box-shadow:0 -12px 36px rgba(15,8,4,.4);font-family:Inter,system-ui,sans-serif;' +
    'transform:translateY(100%);transition:transform .4s ease}' +
    '.offer-pop.is-in{transform:none}' +
    '.offer-pop__inner{max-width:1360px;margin:0 auto;padding:20px 72px 20px clamp(24px,5vw,72px);display:flex;align-items:center;gap:20px 40px}' +
    '.offer-pop__text{flex:1;min-width:0}' +
    '.offer-pop__title{font-family:Fraunces,Georgia,serif;font-weight:400;font-size:26px;line-height:1.15;color:#f4ede1;margin:0 0 6px}' +
    '.offer-pop__body{font-size:15px;line-height:1.5;margin:0;color:#e8dfce}' +
    '.offer-pop__terms{font-size:13px;line-height:1.45;margin:6px 0 0;color:#c9bda8}' +
    '.offer-pop__actions{display:flex;align-items:center;gap:18px;flex:none}' +
    '.offer-pop__cta{background:#c8894a;color:#14100c;text-decoration:none;font-weight:600;font-size:15px;padding:12px 18px;border-radius:3px;white-space:nowrap}' +
    '.offer-pop__cta:hover,.offer-pop__cta:focus-visible{background:#d99757}' +
    '.offer-pop__mail{color:#f4ede1;font-size:14.5px;text-underline-offset:3px;white-space:nowrap;padding:12px 0}' +
    '.offer-pop__mail:hover{color:#d99757}' +
    '.offer-pop__x{position:absolute;top:8px;right:10px;width:44px;height:44px;border:0;background:none;color:#e8dfce;font-size:26px;line-height:1;cursor:pointer;border-radius:3px}' +
    '.offer-pop__x:hover{color:#d99757}' +
    '.offer-pop :focus-visible{outline:2px solid #d99757;outline-offset:2px}' +
    '@media (max-width:900px){.offer-pop__inner{flex-direction:column;align-items:flex-start;gap:14px;padding:18px 20px}.offer-pop__title{font-size:22px;padding-right:44px}.offer-pop__body{font-size:14.5px}}' +
    '@media (prefers-reduced-motion:reduce){.offer-pop{transition:none}}' +
    'html.menu-open .offer-pop{display:none}';

  function show() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var box = document.createElement('aside');
    box.className = 'offer-pop';
    box.setAttribute('aria-labelledby', 'offer-pop-title');
    box.innerHTML =
      '<div class="offer-pop__inner">' +
        '<div class="offer-pop__text">' +
          '<h2 class="offer-pop__title" id="offer-pop-title">15% off furniture repair this January</h2>' +
          '<p class="offer-pop__body">Book your repair by January 31, 2027, and I\u2019ll take 15% off the price.</p>' +
          '<p class="offer-pop__terms">Repair and restoration booked January 1 to 31, 2027. Not valid on new commissions, picture framing, or work already booked.</p>' +
        '</div>' +
        '<div class="offer-pop__actions">' +
          '<a class="offer-pop__cta" href="tel:+15756407463">Call (575) 640-7463</a>' +
          '<a class="offer-pop__mail" href="mailto:dblutz@gmail.com?subject=15%25%20January%20repair%20offer">Email photos</a>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="offer-pop__x" aria-label="Close offer">&times;</button>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-in'); }); });

    function close() {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      box.classList.remove('is-in');
      setTimeout(function () { box.remove(); }, 450);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Escape' && !document.documentElement.classList.contains('menu-open')) close(); }
    box.querySelector('.offer-pop__x').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
  }

  function start() { setTimeout(show, 1000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
