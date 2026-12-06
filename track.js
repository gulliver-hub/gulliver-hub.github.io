// Microsoft Clarity (heatmaps): where visitors read and click. Inputs are masked by Clarity.
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zoq7ihlvtj");

// Count clicks on contact links (mail, X DM) and the Apps referral link in Google Analytics.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || typeof gtag !== 'function') return;
  var href = a.getAttribute('href') || '';
  var name = null, method = null;
  if (href.indexOf('mailto:') === 0) { name = 'contact_click'; method = 'email'; }
  else if (/^https:\/\/(x|twitter)\.com\/gulliver_hub/.test(href)) { name = 'contact_click'; method = 'x'; }
  else if (href.indexOf('discord.gg/FJBrazDP6e') !== -1) { name = 'contact_click'; method = 'discord'; }
  else if (href.indexOf('page.theapps.jp/signup') !== -1) { name = 'apps_referral_click'; method = 'apps'; }
  else if (href.indexOf('https://gdots.jp') === 0) { name = 'gdots_click'; method = 'gdots'; }
  if (!name) return;
  gtag('event', name, {
    method: method,
    link_text: (a.textContent || '').trim().slice(0, 60),
    page_path: location.pathname
  });
});

// Header: add the service page links under "サービス" on every page.
(function () {
  var link = document.querySelector('.menu a[href="/#service"]');
  if (!link) return;
  var items = [
    ['/discord-server-build/', '構築代行'],
    ['/discord-community-management/', '運営代行'],
    ['/discord-server-maintenance/', 'サーバー保守']
  ];
  var wrap = document.createElement('div');
  wrap.className = 'menu-dd';
  link.parentNode.insertBefore(wrap, link);
  wrap.appendChild(link);
  var sub = document.createElement('div');
  sub.className = 'menu-sub';
  items.forEach(function (it) {
    var a = document.createElement('a');
    a.href = it[0];
    a.textContent = it[1];
    if (location.pathname === it[0]) a.setAttribute('aria-current', 'page');
    sub.appendChild(a);
  });
  wrap.appendChild(sub);
})();

// Footer: link the commerce disclosure page on every page that has a footer.
(function () {
  var wrap = document.querySelector('footer .wrap');
  if (!wrap || wrap.querySelector('a[href*="tokushoho"]')) return;
  var a = document.createElement('a');
  a.href = '/tokushoho/';
  a.textContent = '特定商取引法に基づく表記';
  wrap.insertBefore(document.createTextNode(' ／ '), wrap.firstChild);
  wrap.insertBefore(a, wrap.firstChild);
})();

// Mobile menu: open/close the nav with the hamburger button.
(function () {
  var btn = document.querySelector('.menu-toggle');
  if (!btn) return;
  var bar = btn.closest('.topbar');
  function set(open) {
    bar.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  btn.addEventListener('click', function () { set(!bar.classList.contains('open')); });
  bar.querySelectorAll('.menu a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();

// Look: light that follows the pointer along card borders, and the looping tile wall on the top page.
(function () {
  if (matchMedia('(hover: hover)').matches) {
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.card, .price-card, .stat, .flow li, .recipe, .faq details, .price-overview section');
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }
  var wall = document.querySelector('.wall');
  if (!wall) return;
  wall.querySelectorAll('.wall-col').forEach(function (col) {
    Array.prototype.slice.call(col.children).forEach(function (t) { col.appendChild(t.cloneNode(true)); });
  });
  wall.classList.add('ready');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { wall.classList.toggle('off', !en[0].isIntersecting); }).observe(wall);
  }
})();

// Phones: hide the floating "無料で相談する" button while another contact button or the form is on screen.
(function () {
  var f = document.querySelector('.float-cta');
  if (!f || !('IntersectionObserver' in window)) return;
  var seen = new Set();
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); });
    f.classList.toggle('hide', seen.size > 0);
  });
  document.querySelectorAll('.hero-cta, #contact, #cform, main .links .btn.primary').forEach(function (el) { io.observe(el); });
})();
