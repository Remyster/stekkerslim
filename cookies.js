/* Cookiekeuze: Google Analytics laadt pas nadat de bezoeker op Accepteren klikt. */
(function () {
  var ID = 'G-RKF36BF7DB', SLEUTEL = 'cookiekeuze';

  function lees() { try { return localStorage.getItem(SLEUTEL); } catch (e) { return null; } }
  function bewaar(v) { try { localStorage.setItem(SLEUTEL, v); } catch (e) {} }

  function startAnalytics() {
    window['ga-disable-' + ID] = false;
    if (document.getElementById('ga-script')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID);
    var s = document.createElement('script');
    s.id = 'ga-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function stopAnalytics() {
    window['ga-disable-' + ID] = true;
    var hosts = ['', ';domain=' + location.hostname, ';domain=.' + location.hostname.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var naam = c.split('=')[0].trim();
      if (!/^_ga/.test(naam)) return;
      hosts.forEach(function (h) {
        document.cookie = naam + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + h;
      });
    });
  }

  function kies(v) {
    bewaar(v);
    if (v === 'ja') startAnalytics(); else stopAnalytics();
    var b = document.getElementById('cookiekeuze');
    if (b) b.remove();
  }

  function toon() {
    if (document.getElementById('cookiekeuze')) return;
    var b = document.createElement('div');
    b.id = 'cookiekeuze';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Cookiekeuze');
    b.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#0B1628;color:#fff;padding:16px 20px;z-index:10000;border-top:3px solid #00D17A;font-family:"DM Sans",sans-serif';
    var knop = 'flex:1 1 130px;background:#fff;color:#0B1628;border:2px solid #fff;padding:11px 20px;border-radius:8px;font:700 .92rem \'DM Sans\',sans-serif;cursor:pointer';
    b.innerHTML =
      '<div style="max-width:1100px;margin:0 auto;display:flex;align-items:center;gap:14px 24px;flex-wrap:wrap">' +
      '<p style="margin:0;font-size:.9rem;line-height:1.5;flex:1 1 320px">Mogen we met Google Analytics meten hoe de site wordt gebruikt? Google plaatst dan cookies. Weiger je, dan werkt de site gewoon. ' +
      '<a href="privacy.html" style="color:#00D17A;text-decoration:underline">Meer info</a></p>' +
      '<div style="display:flex;gap:10px;flex:1 1 280px;max-width:380px">' +
      '<button type="button" data-keuze="nee" style="' + knop + '">Weigeren</button>' +
      '<button type="button" data-keuze="ja" style="' + knop + '">Accepteren</button>' +
      '</div></div>';
    b.addEventListener('click', function (e) {
      var k = e.target.getAttribute('data-keuze');
      if (k) kies(k);
    });
    document.body.appendChild(b);
  }

  function klaar() {
    if (document.querySelector('meta[http-equiv="refresh"]')) return; /* doorverwijspagina */
    var links = document.querySelectorAll('footer a[href="privacy.html"]');
    var laatste = links[links.length - 1];
    if (laatste) {
      var k = document.createElement('button');
      k.type = 'button';
      k.textContent = 'Cookiekeuze';
      k.setAttribute('data-open-cookiekeuze', '');
      k.style.cssText = 'background:none;border:0;padding:0;margin-left:14px;font:inherit;color:inherit;text-decoration:underline;cursor:pointer';
      laatste.insertAdjacentElement('afterend', k);
    }
    document.querySelectorAll('[data-open-cookiekeuze]').forEach(function (el) {
      el.addEventListener('click', toon);
    });
    var v = lees();
    if (v !== 'ja' && v !== 'nee') toon();
  }

  if (lees() === 'ja') startAnalytics();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', klaar); else klaar();
})();
