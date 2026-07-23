// Centralized bilingual content + image placeholders.
// Replace any image URL below with your own photography later.

export const IMAGES = {
  hero: "https://images.pexels.com/photos/17846380/pexels-photo-17846380.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1600",
  soilHands: "https://images.pexels.com/photos/20960018/pexels-photo-20960018.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
  soilHands2: "https://images.pexels.com/photos/31374933/pexels-photo-31374933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
  foodForest: "https://images.pexels.com/photos/17846380/pexels-photo-17846380.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  field: "https://images.pexels.com/photos/6474843/pexels-photo-6474843.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=1400",
  tentForest: "https://images.unsplash.com/photo-1642776475450-6f5cb5ff6c8c?auto=format&fit=crop&w=1200&q=80",
  tent2: "https://images.unsplash.com/photo-1597420238523-6e8ee1fa2951?auto=format&fit=crop&w=900&q=80",
  beekeepers: "https://images.pexels.com/photos/2260932/pexels-photo-2260932.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=800",
  honeyJar: "https://images.pexels.com/photos/4921856/pexels-photo-4921856.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=800",
  honeycomb: "https://images.pexels.com/photos/28124217/pexels-photo-28124217.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  liguria: "https://images.pexels.com/photos/34503994/pexels-photo-34503994.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1800",
  liguria2: "https://images.pexels.com/photos/34503985/pexels-photo-34503985.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1400",
  community: "https://images.pexels.com/photos/31374933/pexels-photo-31374933.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=800",
};

export const CONTACT = {
  address: "Loc. Baresi 15 · 16030 Castiglione Chiavarese (GE)",
  email: "hs.az.agri@gmail.com",
  phone: "+39 327 8160257",
  phoneRaw: "+393278160257",
  region: "Alta Val Petronio · Liguria",
};

export const NAV = {
  it: [
    { id: "chi-siamo", label: "Chi Siamo" },
    { id: "agricampeggio", label: "Agricampeggio" },
    { id: "bee-humus", label: "Bee Humus" },
    { id: "raccolti", label: "R'Accolti" },
    { id: "il-luogo", label: "Il Luogo" },
    { id: "contatti", label: "Contatti" },
  ],
  en: [
    { id: "chi-siamo", label: "About" },
    { id: "agricampeggio", label: "Regen Camp" },
    { id: "bee-humus", label: "Bee Humus" },
    { id: "raccolti", label: "R'Accolti" },
    { id: "il-luogo", label: "The Place" },
    { id: "contatti", label: "Contact" },
  ],
};

export const CONTENT = {
  it: {
    hero: {
      kicker: "Azienda Agricola · Alta Val Petronio",
      line1: "Humus",
      line2: "Sapiens",
      tagline: "Non coltiviamo la terra. Abitiamo un sistema vivo.",
      intro:
        "Agricoltura rigenerativa, permacultura e cura della persona sulle alture di Castiglione Chiavarese, dove suolo, bosco e comunità crescono insieme.",
      scroll: "Scorri",
      cta: "Scopri il progetto",
    },
    marquee: ["Rigenerativo non decorativo", "Natura", "Permacultura", "Benessere", "Comunità", "Suolo Vivo"],
    chiSiamo: {
      label: "Chi Siamo",
      heading: "La terra come",
      headingEm: "sistema da abitare",
      lead:
        "Humus Sapiens è un'azienda agricola a conduzione familiare, immersa nell'Alta Val Petronio. Un luogo dove terra, cura e relazione si intrecciano per generare autonomia, fiducia e crescita.",
      chapters: [
        {
          n: "01",
          title: "Le Radici",
          body:
            "Oltre quindici anni di esperienza nei servizi alla persona e un lungo cammino di affidamento familiare, avviato nel 2008 tra Piemonte e Liguria. Da qui nasce tutto.",
        },
        {
          n: "02",
          title: "Il Metodo",
          body:
            "Ci ispiriamo alla permacultura e alla progettazione ecosistemica: osservare, progettare, agire con cura. Ogni scelta risponde a una logica di sistema, non di consumo.",
        },
        {
          n: "03",
          title: "La Misura",
          body:
            "Numeri volutamente contenuti. Non gestiamo grandi volumi: lavoriamo bene su pochi casi, con continuità. La qualità nasce dalla presenza, non dalla scala.",
        },
        {
          n: "04",
          title: "La Rigenerazione",
          body:
            "Un terreno rigenerato produce di più, trattiene più acqua, ospita più vita. Un essere umano rigenerato funziona meglio. La logica è la stessa.",
        },
      ],
    },
    agricampeggio: {
      label: "Agricampeggio Rigenerativo",
      heading: "Un campo",
      headingEm: "che rigenera",
      lead:
        "A 675 metri sul livello del mare, tra boschi di latifoglie e terrazzamenti, otto piazzole immerse in una food forest in sviluppo. Non un campeggio: un'area agricola in attiva rigenerazione, dove soggiornare significa entrare in contatto con i processi che tengono in vita il suolo.",
      stats: [
        { v: "675 m", k: "sul livello del mare" },
        { v: "8", k: "piazzole tra i terrazzamenti" },
        { v: "L.R. 37/2007", k: "progetto autorizzato" },
      ],
      quote:
        "La terra non è una risorsa da consumare. È un sistema da abitare — e abitarla bene è già, di per sé, una forma di cura.",
    },
    beeHumus: {
      label: "Bee Humus · Apicoltura Rigenerativa",
      heading: "Sessanta colonie",
      headingEm: "che cuciono un territorio",
      lead:
        "L'apicoltura non è un'attività separata: è il tessuto connettivo del sistema agricolo. Sessanta colonie come nodi di una rete ecologica che restituisce coerenza a un paesaggio frammentato.",
      points: [
        {
          t: "Selezione naturale",
          d: "Regine selezionate per resistenza alla varroa, senza trattamenti chimici ripetuti. Ogni regina porta con sé l'informazione adattativa del territorio.",
        },
        {
          t: "Calendario trofico",
          d: "Alberi da frutto, siepi mellifere e prati polifiti compongono fioriture continue. L'apiario diventa strumento diagnostico della biodiversità.",
        },
        {
          t: "Tempo non estrattivo",
          d: "La produzione segue i ritmi della colonia, non quelli del mercato. L'alveare mantiene la propria autonomia energetica.",
        },
      ],
      quote:
        "L'alveare non è una macchina da miele. È un organismo che pensa, decide, si adatta.",
    },
    raccolti: {
      label: "R'Accolti · Agricoltura Sociale",
      heading: "La terra è uno degli ambienti",
      headingEm: "più onesti in cui trovarsi",
      lead:
        "R'Accolti accoglie persone in situazioni di fragilità — mamme con bambini, giovani e adulti in percorsi di reinserimento. Il lavoro con la terra non è terapia: è un contesto reale, con responsabilità concrete e risultati visibili.",
      pillars: [
        "Relazione educativa continuativa",
        "Progettazione personalizzata",
        "Educazione attraverso la quotidianità",
        "Apprendimento esperienziale",
        "Natura e processi rigenerativi",
        "Accompagnamento all'autonomia",
      ],
      note: "Piccoli numeri, presa in carico reale, nessun modello standardizzato.",
    },
    ilLuogo: {
      label: "Il Luogo",
      heading: "Alta Val Petronio",
      headingEm: "Castiglione Chiavarese",
      lead:
        "Una valle stretta e boscosa dell'entroterra ligure, a poca distanza dalla costa ma già immersa in un paesaggio silenzioso, fresco, ricco di acqua e vegetazione. Il terreno confina con zone boscate di latifoglie miste.",
      coords: "44.32° N · 9.42° E — 672-676 m s.l.m.",
    },
    contatti: {
      label: "Contatti",
      heading: "Vieni a",
      headingEm: "trovarci",
      lead: "Per informazioni su soggiorni, miele, percorsi di agricoltura sociale o collaborazioni.",
      addressLabel: "Dove siamo",
      emailLabel: "Scrivici",
      phoneLabel: "Chiamaci",
    },
    footer: {
      tagline: "Azienda Agricola Sociale",
      rights: "Tutti i diritti riservati.",
      back: "Torna su",
    },
  },
  en: {
    hero: {
      kicker: "Farm · Alta Val Petronio",
      line1: "Humus",
      line2: "Sapiens",
      tagline: "We don't farm the land. We inhabit a living system.",
      intro:
        "Regenerative agriculture, permaculture and human care on the heights of Castiglione Chiavarese, where soil, forest and community grow together.",
      scroll: "Scroll",
      cta: "Discover the project",
    },
    marquee: ["Regenerative, not decorative", "Nature", "Permaculture", "Wellbeing", "Community", "Living Soil"],
    chiSiamo: {
      label: "About Us",
      heading: "The land as a",
      headingEm: "system to inhabit",
      lead:
        "Humus Sapiens is a family-run farm nestled in the Alta Val Petronio. A place where land, care and relationship intertwine to generate autonomy, trust and growth.",
      chapters: [
        {
          n: "01",
          title: "The Roots",
          body:
            "Over fifteen years of experience in human services and a long journey of family fostering, begun in 2008 between Piedmont and Liguria. Everything grows from here.",
        },
        {
          n: "02",
          title: "The Method",
          body:
            "We draw on permaculture and ecosystem design: observe, design, act with care. Every choice follows a logic of system, not of consumption.",
        },
        {
          n: "03",
          title: "The Scale",
          body:
            "Deliberately small numbers. We don't manage large volumes: we work well on few cases, with continuity. Quality comes from presence, not scale.",
        },
        {
          n: "04",
          title: "Regeneration",
          body:
            "Regenerated soil produces more, holds more water, hosts more life. A regenerated human being functions better. The logic is the same.",
        },
      ],
    },
    agricampeggio: {
      label: "Regenerative Camp",
      heading: "A field",
      headingEm: "that regenerates",
      lead:
        "At 675 metres above sea level, among broadleaf woods and terraces, eight pitches immersed in a developing food forest. Not a campsite: a farmland in active regeneration, where staying means connecting with the processes that keep the soil alive.",
      stats: [
        { v: "675 m", k: "above sea level" },
        { v: "8", k: "pitches among terraces" },
        { v: "L.R. 37/2007", k: "authorised project" },
      ],
      quote:
        "The land is not a resource to consume. It is a system to inhabit — and inhabiting it well is, in itself, a form of care.",
    },
    beeHumus: {
      label: "Bee Humus · Regenerative Beekeeping",
      heading: "Sixty colonies",
      headingEm: "stitching a territory together",
      lead:
        "Beekeeping is not a separate activity: it is the connective tissue of the farming system. Sixty colonies as nodes of an ecological network that restores coherence to a fragmented landscape.",
      points: [
        {
          t: "Natural selection",
          d: "Queens selected for varroa resistance, without repeated chemical treatments. Each queen carries the adaptive information of the territory.",
        },
        {
          t: "Trophic calendar",
          d: "Fruit trees, melliferous hedges and polyphytic meadows compose continuous blooms. The apiary becomes a diagnostic tool for biodiversity.",
        },
        {
          t: "Non-extractive time",
          d: "Production follows the rhythms of the colony, not the market. The hive keeps its own energetic autonomy.",
        },
      ],
      quote: "The hive is not a honey machine. It is an organism that thinks, decides, adapts.",
    },
    raccolti: {
      label: "R'Accolti · Social Farming",
      heading: "The land is one of the most",
      headingEm: "honest places to be",
      lead:
        "R'Accolti welcomes people facing fragility — mothers with children, young people and adults in reintegration paths. Working the land is not therapy: it is a real context, with concrete responsibilities and visible results.",
      pillars: [
        "Continuous educational relationship",
        "Personalised design",
        "Education through daily life",
        "Experiential learning",
        "Nature and regenerative processes",
        "Guidance towards autonomy",
      ],
      note: "Small numbers, real care, no standardised model.",
    },
    ilLuogo: {
      label: "The Place",
      heading: "Alta Val Petronio",
      headingEm: "Castiglione Chiavarese",
      lead:
        "A narrow, wooded valley of the Ligurian hinterland, a short distance from the coast yet immersed in a silent, cool landscape, rich in water and vegetation. The land borders mixed broadleaf woodland.",
      coords: "44.32° N · 9.42° E — 672-676 m a.s.l.",
    },
    contatti: {
      label: "Contact",
      heading: "Come",
      headingEm: "visit us",
      lead: "For information about stays, honey, social farming paths or collaborations.",
      addressLabel: "Where we are",
      emailLabel: "Write us",
      phoneLabel: "Call us",
    },
    footer: {
      tagline: "Social Farm",
      rights: "All rights reserved.",
      back: "Back to top",
    },
  },
};
