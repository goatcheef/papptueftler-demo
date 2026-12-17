(function () {
  'use strict';
  var SHOP = window.SHOP;
  var seite = document.body.dataset.seite;

  function euro(n) {
    if (typeof n !== 'number') return '[PREIS] €';
    return n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  }
  function lesen(key) {
    try { return JSON.parse(sessionStorage.getItem(key)) || []; } catch (e) { return []; }
  }
  function speichern(key, wert) {
    try { sessionStorage.setItem(key, JSON.stringify(wert)); } catch (e) { /* privater Modus */ }
  }
  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  // Paketpreis überall eintragen
  document.querySelectorAll('[data-preis="paket"]').forEach(function (n) { n.textContent = euro(SHOP.paket); });

  /* ---------- Kasse ---------- */
  if (seite === 'kasse') {
    var liste = document.getElementById('bumps');
    var posten = document.getElementById('posten');
    var summe = document.getElementById('summe');
    var gewaehlt = lesen('pt_bumps');

    SHOP.bumps.forEach(function (b) {
      var node = el(
        '<label class="bump"><input type="checkbox" value="' + b.id + '">' +
        '<img src="img/cover-' + b.id + '.jpg" alt="" width="76" height="107">' +
        '<span class="bump-text"><strong>' + esc(b.titel) + '</strong><span>' + esc(b.text) + '</span><b>+ ' + euro(b.preis) + '</b></span></label>'
      );
      var box = node.querySelector('input');
      box.checked = gewaehlt.indexOf(b.id) !== -1;
      box.addEventListener('change', rechnen);
      liste.appendChild(node);
    });

    function rechnen() {
      var ids = Array.prototype.map.call(liste.querySelectorAll('input:checked'), function (i) { return i.value; });
      speichern('pt_bumps', ids);
      var bekannt = typeof SHOP.paket === 'number';
      var total = bekannt ? SHOP.paket : 0;
      posten.innerHTML = '';
      SHOP.bumps.forEach(function (b) {
        if (ids.indexOf(b.id) === -1) return;
        posten.appendChild(el('<div class="posten"><span>' + esc(b.titel) + '</span><b>' + euro(b.preis) + '</b></div>'));
        if (typeof b.preis === 'number') total += b.preis; else bekannt = false;
      });
      summe.textContent = bekannt ? euro(total) : '[SUMME] €';
    }
    rechnen();

    document.getElementById('kasse-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var fehler = document.getElementById('fehler');
      if (!document.getElementById('zustimmung').checked) {
        fehler.hidden = false;
        document.getElementById('zustimmung').focus();
        return;
      }
      fehler.hidden = true;
      speichern('pt_extras', []);
      window.location.href = 'angebot.html';
    });
  }

  /* ---------- Angebote nach dem Kauf ---------- */
  if (seite === 'angebot') {
    var buehne = document.getElementById('buehne');
    var schritt = 0;
    var down = false;
    var extras = [];

    function weiter() { schritt += 1; down = false; zeigen(); }

    function zeigen() {
      window.scrollTo(0, 0);
      if (schritt >= SHOP.upsells.length) return fertig();
      var o = SHOP.upsells[schritt];
      var preis = down ? o.preisDown : o.preis;
      var node = el(
        '<main class="wrap offer einblenden">' +
        '<figure><img src="img/cover-' + o.id + '.jpg" alt="Titelseite ' + esc(o.titel) + '" width="628" height="889" style="--schatten:' + o.farbe + '"></figure>' +
        '<div class="offer-text">' +
        '<span class="pill">' + (down ? 'LETZTE CHANCE · GLEICHES BUCH, KLEINERER PREIS' : 'NUR JETZT ZUR BESTELLUNG DAZU') + '</span>' +
        '<h1>' + esc(down ? 'Doch lieber für ' + euro(o.preisDown) + '? ' + o.titel : o.headline) + '</h1>' +
        '<p class="lead">' + esc(o.text) + '</p>' +
        '<ul class="haken dunkel">' + o.punkte.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
        '<div class="offer-preis"><b>' + euro(preis) + '</b>' + (down ? '<s>' + euro(o.preis) + '</s>' : '') + '<span>einmalig, inkl. MwSt.</span></div>' +
        '<div class="offer-btns"><button class="btn btn-gelb" data-ja>Ja, für ' + euro(preis) + ' hinzufügen</button>' +
        '<button class="btn-text" data-nein>' + (down ? 'Nein danke, weiter' : 'Nein danke, das brauche ich nicht') + '</button></div>' +
        '<p class="klein">Angebot ' + (schritt + 1) + ' von ' + SHOP.upsells.length + ' · Abbildung computergeneriert</p>' +
        '</div></main>'
      );
      node.querySelector('[data-ja]').addEventListener('click', function () {
        extras.push({ id: o.id, titel: o.titel, preis: preis });
        speichern('pt_extras', extras);
        weiter();
      });
      node.querySelector('[data-nein]').addEventListener('click', function () {
        if (down) return weiter();
        down = true;
        zeigen();
      });
      buehne.replaceChildren(node);
      node.querySelector('h1').setAttribute('tabindex', '-1');
      node.querySelector('h1').focus({ preventScroll: true });
    }

    function fertig() {
      var zeilen = extras.map(function (x) {
        return '<div class="extra-zeile"><span>' + esc(x.titel) + '</span><span>' + euro(x.preis) + '</span></div>';
      }).join('');
      buehne.replaceChildren(el(
        '<main class="wrap fertig einblenden"><h1>Alles klar. Jetzt wird gebaut.</h1>' +
        '<p class="lead">' + (extras.length ? 'Diese Extras liegen jetzt mit in deinem Download-Bereich:' : 'Du hast kein Extra dazugenommen. Dein Papptüftler-Paket wartet im Download-Bereich.') + '</p>' +
        zeilen + '<a class="btn btn-navy" href="danke.html">Weiter zu deinen Downloads</a></main>'
      ));
    }
    zeigen();
  }

  /* ---------- Download-Bereich ---------- */
  if (seite === 'danke') {
    var ziel = document.getElementById('extras');
    var gekauft = [];
    lesen('pt_bumps').forEach(function (id) {
      var b = SHOP.bumps.filter(function (x) { return x.id === id; })[0];
      if (b) gekauft.push({ id: b.id, titel: b.titel });
    });
    lesen('pt_extras').forEach(function (x) { gekauft.push({ id: x.id, titel: x.titel }); });

    if (gekauft.length) {
      ziel.innerHTML = '';
      gekauft.forEach(function (g) {
        ziel.appendChild(el(
          '<div class="datei"><img src="img/cover-' + g.id + '.jpg" alt="" width="56" height="79">' +
          '<div><strong>' + esc(g.titel) + '</strong><span>PDF · Extra aus deiner Bestellung</span></div>' +
          '<button class="laden" aria-label="' + esc(g.titel) + ' als PDF laden">PDF laden</button></div>'
        ));
      });
    }

    var toast;
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.laden')) return;
      if (toast) toast.remove();
      toast = el('<div class="toast" role="status">Demo: Die PDF-Dateien sind hier noch nicht hinterlegt.</div>');
      document.body.appendChild(toast);
      setTimeout(function () { if (toast) toast.remove(); }, 3500);
    });
  }
})();
