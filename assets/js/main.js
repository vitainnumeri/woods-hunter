/* =============================================================
   WOODS HUNTER — interazioni
   ============================================================= */
(function () {
  'use strict';

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const SHOP = 'https://p5xpfr-ew.myshopify.com/';
  const IG   = 'https://www.instagram.com/woods_hunter_sicily';
  const ETICHETTE = { freschi: 'Tartufo fresco', gourmet: 'Gourmet', strumenti: 'Strumento' };

  /* ---------- utilità prezzi ---------- */
  const euro = n => '€' + n.toFixed(2).replace('.', ',');

  function prezzoDa(p) {
    const attivi = p.varianti.filter(v => v.d && v.p != null).map(v => v.p);
    if (!attivi.length) return null;
    return { min: Math.min(...attivi), multi: p.varianti.filter(v => v.p != null).length > 1 };
  }
  const disponibile = p => p.varianti.some(v => v.d && v.p != null);

  /**
   * Un tartufo FRESCO fuori dal proprio periodo di raccolta non può essere
   * commercializzato: "È comunque vietata ogni forma di commercio delle varie
   * specie di tartufo fresco nei periodi in cui non è consentita la raccolta"
   * (L. 752/1985, art. 6). Il calendario applicato è quello della Regione
   * Siciliana — L.R. 35/2020, tabella in GURS del 31/12/2020.
   * Il sito quindi non propone mai l'acquisto fuori stagione, a prescindere
   * dal flag di disponibilità presente nei dati.
   */
  const fuoriPeriodo = p => p.cat === 'freschi' && !!p.raccolta && !inStagioneOggi(p);

  /** acquistabile adesso: c'è giacenza ED è nel periodo consentito */
  const vendibile = p => disponibile(p) && !fuoriPeriodo(p);

  /* ---------- periodo di raccolta ---------- */

  /** "15 maggio — 15 agosto" */
  function periodoTesto(r) {
    if (!r) return '';
    return `${r.da[1]} ${MESI_ESTESI[r.da[0] - 1]} — ${r.a[1]} ${MESI_ESTESI[r.a[0] - 1]}`;
  }

  /** confronta due date [mese, giorno] */
  const cmp = (a, b) => (a[0] - b[0]) || (a[1] - b[1]);

  /** una data [m,d] cade nel periodo? (gestisce i periodi a cavallo dell'anno) */
  function inPeriodo(r, m, d) {
    const oggi = [m, d];
    const wrap = cmp(r.da, r.a) > 0;
    return wrap
      ? (cmp(oggi, r.da) >= 0 || cmp(oggi, r.a) <= 0)
      : (cmp(oggi, r.da) >= 0 && cmp(oggi, r.a) <= 0);
  }

  /**
   * Copertura del mese `m` (1-12): { da, a } in percentuale 0-100.
   * null se il mese è interamente fuori stagione.
   */
  function coperturaMese(r, m) {
    const gg = GIORNI_MESE[m - 1];
    let primo = null, ultimo = null;
    for (let d = 1; d <= gg; d++) {
      if (inPeriodo(r, m, d)) { if (primo === null) primo = d; ultimo = d; }
    }
    if (primo === null) return null;
    return {
      da: (primo - 1) / gg * 100,
      a: ultimo / gg * 100,
      pieno: primo === 1 && ultimo === gg
    };
  }

  /** il prodotto è nel suo periodo di raccolta oggi? */
  function inStagioneOggi(p) {
    if (!p.raccolta) return null;
    const n = new Date();
    return inPeriodo(p.raccolta, n.getMonth() + 1, n.getDate());
  }

  /* ---------- 1. PRELOADER ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => {
      $('#preloader').classList.add('is-done');
      $('.hero').classList.add('in');
    }, 900);
  });

  /* ---------- 2. NAV ---------- */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const burger = $('#burger');
  const links  = $('#navLinks');
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  });
  $$('#navLinks a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
  }));

  /* ---------- 3. CATALOGO ---------- */
  const grid = $('#grid');

  function cardHTML(p, i) {
    const pr   = prezzoDa(p);
    const off  = !vendibile(p);
    const fuori = fuoriPeriodo(p);

    const media = p.img
      ? `<img src="${p.img}" alt="${p.nome} — Woods Hunter" loading="lazy">`
      : `<div class="card__ph">
           <svg viewBox="${VB_DOG}" class="dog" aria-hidden="true"><use href="#dog"/></svg>
         </div>`;

    const badge = p.badge ? `<span class="card__badge">${p.badge}</span>` : '';

    const soon = off
      ? `<div class="card__soon">
           <b>${fuori ? 'Fuori periodo' : 'Non disponibile'}</b>
           ${p.raccolta ? `<span>Raccolta ${periodoTesto(p.raccolta)}</span>` : ''}
         </div>`
      : '';

    /* il periodo di raccolta è richiesto su ogni tartufo fresco */
    const periodo = p.raccolta
      ? `<p class="card__periodo${inStagioneOggi(p) ? ' is-now' : ''}">
           <span class="card__periodo-lab">Raccolta</span>
           ${periodoTesto(p.raccolta)}
         </p>`
      : '';

    const prezzo = pr
      ? `<span class="card__price">${pr.multi ? '<small>da </small>' : ''}${euro(pr.min)}</span>`
      : `<span class="card__price"><small>prezzo su richiesta</small></span>`;

    return `
      <button class="card${off ? ' is-off' : ''}" data-id="${p.id}" data-cat="${p.cat}"
              style="animation-delay:${Math.min(i * 45, 500)}ms"
              aria-label="Dettagli su ${p.nome}">
        <div class="card__media">${media}${badge}${soon}</div>
        <div class="card__body">
          <span class="card__cat">${ETICHETTE[p.cat]}</span>
          <h3 class="card__name">${p.nome}</h3>
          <span class="card__sub">${p.sotto}</span>
          ${periodo}
          <div class="card__foot">
            ${prezzo}
            <span class="card__more">Dettagli →</span>
          </div>
        </div>
      </button>`;
  }

  /* viewBox del marchio, ricavato dal <symbol> per non duplicarlo.
     Attenzione: il symbol ha origine non nulla (es. "96.1 78.7 84.6 91.6"),
     ma <use> rimappa il contenuto a partire da 0,0. L'<svg> che lo ospita
     deve quindi partire da "0 0", altrimenti la finestra visibile si sposta
     fuori dal disegno e il marchio viene ritagliato via. */
  const VB_DOG = (function () {
    const v = $('#dog').getAttribute('viewBox').trim().split(/\s+/);
    return '0 0 ' + v[2] + ' ' + v[3];
  })();

  function render(filtro = 'tutti') {
    const lista = filtro === 'tutti' ? PRODOTTI : PRODOTTI.filter(p => p.cat === filtro);
    grid.innerHTML = lista.map(cardHTML).join('');
  }
  render();

  $$('.filter').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.filter').forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      render(btn.dataset.f);
    });
  });

  /* ---------- 4. MODALE PRODOTTO ---------- */
  const modal = $('#modal');
  let ultimoFocus = null;

  function apri(id) {
    const p = PRODOTTI.find(x => x.id === id);
    if (!p) return;
    ultimoFocus = document.activeElement;

    $('#mCat').innerHTML = ETICHETTE[p.cat]
      + (p.badge ? ` <span class="modal__badge">${p.badge}</span>` : '');
    $('#mTitle').textContent = p.nome;
    $('#mSub').textContent   = p.sotto;
    $('#mDesc').textContent  = p.desc || '';

    const note = [];
    if (p.nota) note.push(p.nota);
    if (fuoriPeriodo(p)) {
      note.push('Il tartufo fresco può essere commercializzato solo durante il '
              + 'periodo di raccolta consentito. Tornerà disponibile dal '
              + p.raccolta.da[1] + ' ' + MESI_ESTESI[p.raccolta.da[0] - 1] + '.');
    }
    $('#mNota').textContent = note.join(' ');

    $('#mPeriodo').innerHTML = p.raccolta
      ? `<span>Periodo di raccolta</span><b>${periodoTesto(p.raccolta)}</b>` : '';

    $('#mMedia').innerHTML = p.img
      ? `<img src="${p.img}" alt="${p.nome}">`
      : `<div class="card__ph">
           <svg viewBox="${VB_DOG}" class="dog" aria-hidden="true"><use href="#dog"/></svg>
         </div>`;

    $('#mVars').innerHTML = p.varianti.map(v => `
      <div class="var${v.d && v.p != null ? '' : ' off'}">
        <b>${v.d && v.p != null ? euro(v.p) : 'non disp.'}</b>
        <span>${v.t}</span>
      </div>`).join('');

    const buy = $('#mBuy');
    if (vendibile(p)) {
      buy.textContent = 'Acquista sullo shop';
      buy.href = SHOP;
    } else if (fuoriPeriodo(p)) {
      buy.textContent = 'Avvisami a inizio stagione';
      buy.href = 'mailto:woodshuntersicily@gmail.com?subject=' +
                 encodeURIComponent('Avvisatemi a inizio stagione — ' + p.nome);
    } else {
      buy.textContent = 'Richiedi disponibilità';
      buy.href = 'mailto:woodshuntersicily@gmail.com?subject=' +
                 encodeURIComponent('Richiesta disponibilità — ' + p.nome);
    }

    modal.hidden = false;
    document.body.classList.add('no-scroll');
    $('.modal__x').focus();
  }

  function chiudi() {
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (ultimoFocus) ultimoFocus.focus();
  }

  grid.addEventListener('click', e => {
    const card = e.target.closest('.card');
    if (card) apri(card.dataset.id);
  });

  $$('[data-open]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); apri(el.dataset.open); });
  });

  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) chiudi(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) chiudi(); });

  /* ---------- 5. CALENDARIO STAGIONALE ---------- */
  const cal = $('#cal');
  const meseOggi = new Date().getMonth() + 1;

  let html = `
    <div class="cal__row cal__row--head">
      <div class="cal__name"><b>Varietà</b></div>
      <div class="cal__months">${MESI.map(m => `<span class="cal__m">${m}</span>`).join('')}</div>
    </div>`;

  SPECIE_CALENDARIO.forEach(id => {
    const p = PRODOTTI.find(x => x.id === id);
    if (!p || !p.raccolta) return;

    const mesi = MESI.map((etichetta, i) => {
      const m = i + 1;
      const c = coperturaMese(p.raccolta, m);
      const now = m === meseOggi ? ' now' : '';
      if (!c) return `<span class="cal__m${now}" title="${etichetta}: fuori periodo"></span>`;
      /* barra proporzionale ai giorni effettivi del periodo */
      const stile = `--a:${c.da.toFixed(1)}%;--b:${c.a.toFixed(1)}%`;
      return `<span class="cal__m on${c.pieno ? '' : ' part'}${now}"
                    style="${stile}" title="${etichetta}"></span>`;
    }).join('');

    html += `
      <div class="cal__row">
        <div class="cal__name">
          <b>${p.sotto}</b>
          <span>${p.nome}</span>
          <i>${periodoTesto(p.raccolta)}</i>
        </div>
        <div class="cal__months">${mesi}</div>
      </div>`;
  });
  cal.innerHTML = html;

  /* ---------- 6. REVEAL AL SCROLL ---------- */
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      obs.unobserve(en.target);
      if (en.target.classList.contains('stats')) contatori(en.target);
    });
  }, { threshold: .14, rootMargin: '0px 0px -60px 0px' });

  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- 7. CONTATORI ---------- */
  function contatori(scope) {
    $$('[data-count]', scope).forEach(el => {
      const fine = +el.dataset.count;
      const t0 = performance.now();
      (function tick(t) {
        const k = Math.min((t - t0) / 1500, 1);
        el.textContent = Math.round(fine * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }

  /* ---------- 8. ANNO FOOTER ---------- */
  $('#yr').textContent = new Date().getFullYear();

})();
