/* =============================================================
   WOODS HUNTER — Catalogo prodotti
   -------------------------------------------------------------
   UNICA FONTE DEI DATI. Per aggiornare prezzi, taglie,
   disponibilità o periodi modificare SOLO questo file.

   cat      : 'freschi' | 'gourmet' | 'strumenti'
   varianti : [{ t: taglia, p: prezzo in euro, d: disponibile }]
   raccolta : periodo legale di raccolta — [mese, giorno]
              Fonte: Regione Siciliana, L.R. 29/12/2020 n. 35
              (calendario di raccolta del tartufo in Sicilia)
   desc     : SOLO testo presente sullo shop del cliente.
              null = nessuna descrizione fornita dal cliente.
   ============================================================= */

const PRODOTTI = [

  /* ---------------- TARTUFI FRESCHI ----------------
     Periodi da calendario regionale siciliano (L.R. 35/2020) */
  {
    id: 'aestivum',
    cat: 'freschi',
    nome: 'Tuber Aestivum',
    sotto: 'Scorzone',
    img: 'assets/img/products/tartufo-scorzone.png',
    raccolta: { da: [5, 15], a: [8, 15] },
    desc: null,
    varianti: [
      { t: '100 gr', p: 45, d: true },
      { t: '250 gr', p: 107, d: true },
      { t: '1 kg', p: 400, d: true }
    ]
  },
  {
    id: 'borchii',
    cat: 'freschi',
    nome: 'Tuber Borchii',
    sotto: 'Bianchetto',
    img: 'assets/img/products/tartufo-bianchetto.jpg',
    raccolta: { da: [12, 15], a: [4, 15] },
    desc: null,
    varianti: [
      { t: '100 gr', p: 65, d: true },
      { t: '250 gr', p: 140, d: true },
      { t: '1 kg', p: 510, d: true }
    ]
  },
  {
    id: 'uncinatum',
    cat: 'freschi',
    nome: 'Tuber Uncinatum',
    sotto: 'Uncinato',
    img: 'assets/img/products/tartufo-uncinatum.png',
    raccolta: { da: [10, 1], a: [1, 31] },
    desc: null,
    varianti: [
      { t: '100 gr', p: 80, d: true },
      { t: '250 gr', p: 175, d: false },
      { t: '1 kg', p: null, d: false }
    ]
  },
  {
    id: 'mesentericum',
    cat: 'freschi',
    nome: 'Tuber Mesentericum',
    sotto: 'Nero di Bagnoli',
    img: 'assets/img/products/tartufo-mesentericum.png',
    raccolta: { da: [11, 1], a: [3, 31] },
    desc: null,
    varianti: [
      { t: '100 gr', p: 80, d: true },
      { t: '250 gr', p: null, d: false },
      { t: '1 kg', p: null, d: false }
    ]
  },
  {
    id: 'brumale',
    cat: 'freschi',
    nome: 'Tuber Brumale',
    sotto: 'Nero d\'Inverno',
    img: 'assets/img/products/tartufo-brumale.png',
    raccolta: { da: [11, 1], a: [4, 15] },
    desc: null,
    varianti: [
      { t: '100 gr', p: 80, d: false },
      { t: '250 gr', p: null, d: false },
      { t: '1 kg', p: null, d: false }
    ]
  },
  {
    id: 'melanosporum',
    cat: 'freschi',
    nome: 'Tuber Melanosporum',
    sotto: 'Nero Pregiato',
    img: null,
    raccolta: { da: [11, 1], a: [3, 31] },
    nota: 'Il prezzo può variare in base alla borsa del tartufo.',
    desc: null,
    varianti: [
      { t: '100 gr', p: null, d: false },
      { t: '250 gr', p: null, d: false },
      { t: '1 kg', p: null, d: false }
    ]
  },
  {
    id: 'magnatum',
    cat: 'freschi',
    nome: 'Tuber Magnatum Pico',
    sotto: 'Bianco Pregiato',
    img: null,
    raccolta: { da: [10, 1], a: [1, 20] },
    nota: 'Il prezzo può variare in base alla borsa del tartufo.',
    desc: null,
    varianti: [
      { t: '100 gr', p: null, d: false },
      { t: '250 gr', p: null, d: false },
      { t: '1 kg', p: null, d: false }
    ]
  },

  /* ---------------- GOURMET ----------------
     descrizioni testuali dallo shop; null dove il cliente non ne ha */
  {
    id: 'miele',
    cat: 'gourmet',
    nome: 'Miele al Tartufo',
    sotto: 'di Ape Nera Sicula',
    img: 'assets/img/products/miele-tartufo.png',
    badge: 'Presidio Slow Food',
    desc: 'Un incontro armonico tra la dolcezza del miele e l\'intensità aromatica del tartufo nero. Perfetto in abbinamento a formaggi stagionati, carni arrosto o preparazioni gourmet, questo miele al tartufo è pensato per chi ama sperimentare, senza rinunciare all\'equilibrio tra gusto e raffinatezza. Ogni vasetto racchiude un profumo unico, capace di sorprendere al primo assaggio.',
    varianti: [{ t: '20 gr', p: 8, d: true }]
  },
  {
    id: 'olio',
    cat: 'gourmet',
    nome: 'Olio al Tartufo',
    sotto: 'Condimento aromatico',
    img: 'assets/img/products/olio-tartufo.png',
    desc: 'Condimento aromatico a base di olio e tartufo nero siciliano, pensato per esaltare i piatti con un tocco deciso ma equilibrato. Perfetto a crudo su pasta, risotti, uova o carni, conferisce un profumo intenso e persistente, tipico del tartufo fresco. Un ingrediente versatile, ideale per impreziosire ogni preparazione con eleganza e semplicità.',
    varianti: [
      { t: '100 ml', p: 15, d: true },
      { t: '250 ml', p: 30, d: true }
    ]
  },
  {
    id: 'affettato',
    cat: 'gourmet',
    nome: 'Affettato di Tartufo',
    sotto: 'Lamelle in olio',
    img: 'assets/img/products/affettato-tartufo.png',
    desc: 'Solo tartufo nero siciliano, affettato finemente e conservato in olio per mantenerne intatte le qualità aromatiche. Pronto all\'uso, è la scelta ideale per arricchire carpacci, primi piatti, uova o formaggi con un tocco elegante e naturale. Un prodotto essenziale per valorizzare ogni preparazione con il profumo autentico del bosco.',
    varianti: [
      { t: '40 gr', p: 20, d: true },
      { t: '80 gr', p: 35, d: true }
    ]
  },
  {
    id: 'trito',
    cat: 'gourmet',
    nome: 'Trito di Tartufo',
    sotto: 'Macinatura fine',
    img: 'assets/img/products/trito-tartufo.png',
    desc: 'Il nostro trito è ottenuto dalla macinatura fine del tartufo fresco, lavorato artigianalmente con olio di qualità per preservarne l\'aroma e la struttura. Ideale su uova, risotti, carni e bruschette, è pensato per chi cerca un gusto deciso e autentico, senza compromessi.',
    varianti: [
      { t: '40 gr', p: 20, d: true },
      { t: '80 gr', p: 35, d: true }
    ]
  },
  {
    id: 'salsa',
    cat: 'gourmet',
    nome: 'Salsa Tartufata',
    sotto: 'Conserva',
    img: null,
    desc: null,
    varianti: [
      { t: '180 gr', p: 15, d: true },
      { t: '500 gr', p: 30, d: true }
    ]
  },
  {
    id: 'salsa-premium',
    cat: 'gourmet',
    nome: 'Salsa Tartufata Premium',
    sotto: 'Conserva',
    img: null,
    desc: null,
    varianti: [{ t: '90 gr', p: 25, d: true }]
  },
  {
    id: 'burro',
    cat: 'gourmet',
    nome: 'Condimento a base di Burro e Tartufo',
    sotto: 'Conserva',
    img: null,
    desc: null,
    varianti: [
      { t: '75 gr', p: 10, d: true },
      { t: '150 gr', p: 25, d: true }
    ]
  },
  {
    id: 'cond-bianco',
    cat: 'gourmet',
    nome: 'Condimento a base di Tartufo Bianco pregiato e olio EVO',
    sotto: 'Condimento',
    img: null,
    desc: null,
    varianti: [{ t: '100 ml', p: 25, d: true }]
  },
  {
    id: 'cond-nero',
    cat: 'gourmet',
    nome: 'Condimento a base di Tartufo Nero',
    sotto: 'Condimento',
    img: null,
    desc: null,
    varianti: [{ t: '250 ml', p: 15, d: true }]
  },

  /* ---------------- STRUMENTI ---------------- */
  {
    id: 'affetta-legno',
    cat: 'strumenti',
    nome: 'Affetta tartufi in legno',
    sotto: 'Lama regolabile in acciaio',
    img: 'assets/img/products/affetta-legno.png',
    desc: 'Eleganza e funzionalità in un unico strumento. Realizzato in legno naturale con lama in acciaio inox regolabile, questo affetta tartufi coniuga precisione di taglio e calore materico. Pensato per chi apprezza l\'estetica artigianale senza rinunciare alla praticità, è ideale per ottenere lamelle sottili e valorizzare ogni varietà di tartufo.',
    varianti: [{ t: 'Legno', p: 30, d: true }]
  },
  {
    id: 'affetta-alluminio',
    cat: 'strumenti',
    nome: 'Affetta tartufi in alluminio',
    sotto: 'Alluminio alimentare',
    img: 'assets/img/products/affetta-alluminio.png',
    desc: 'Strumento indispensabile per valorizzare al meglio ogni tartufo. Realizzato in alluminio alimentare, resistente e leggero, permette un taglio preciso e regolabile, per ottenere lamelle sottili e uniformi. Ideale per un uso domestico o professionale, garantisce un\'esperienza d\'uso sicura e funzionale, nel rispetto della materia prima.',
    varianti: [{ t: 'Alluminio', p: 20, d: true }]
  },
  {
    id: 'grattugia',
    cat: 'strumenti',
    nome: 'Grattugia tartufi',
    sotto: 'Manico in legno naturale',
    img: 'assets/img/products/grattugia.png',
    desc: 'Pensata per chi preferisce il tartufo in scaglie sottili, questa grattugia unisce precisione e comfort. La lama in acciaio inox garantisce un taglio efficace, mentre il manico in legno naturale offre una presa solida ed ergonomica. Ideale per un utilizzo domestico o professionale, è lo strumento perfetto per esaltare il profumo del tartufo direttamente sul piatto.',
    varianti: [{ t: 'Legno', p: 30, d: true }]
  },
  {
    id: 'spazzola',
    cat: 'strumenti',
    nome: 'Spazzola',
    sotto: 'Setole rigide',
    img: 'assets/img/products/spazzola.png',
    desc: 'Uno strumento semplice ma indispensabile per la pulizia del tartufo fresco. Le setole rigide permettono di rimuovere delicatamente residui di terra senza danneggiare la superficie del prodotto. Ideale per chi desidera trattare il tartufo con cura, rispettandone la consistenza e preservandone l\'aroma naturale.',
    varianti: [{ t: 'Marrone', p: 8, d: true }]
  }
];

/* Ordine delle specie nel calendario stagionale */
const SPECIE_CALENDARIO = [
  'aestivum', 'magnatum', 'uncinatum', 'mesentericum', 'melanosporum', 'brumale', 'borchii'
];

const MESI = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];

const MESI_ESTESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
                     'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

const GIORNI_MESE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
