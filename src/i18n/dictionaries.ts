import type { ChannelId, Discipline, Locale, StyleId } from "./config";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  contextBar: {
    badge: string;
    lblLang: string;
    lblGeo: string;
    lblChannel: string;
    vpnHint: string;
  };
  nav: {
    tagline: string;
    disciplines: string;
    portfolio: string;
    brief: string;
    cta: string;
  };
  hero: {
    tailoredFor: string;
    title: string;
    subtitle: string;
    graphicTag: string;
    graphicTitle: string;
    graphicDesc: string;
    graphicCta: string;
    interiorTag: string;
    interiorTitle: string;
    interiorDesc: string;
    interiorCta: string;
  };
  portfolio: {
    title: string;
    subtitle: string;
    filters: Record<"all" | Discipline, string>;
    recommendedBadge: string;
    viewCase: string;
    modal: {
      close: string;
      location: string;
      timeline: string;
      deliverables: string;
      beforeAfter: string;
      requestSimilar: string;
    };
  };
  brief: {
    title: string;
    subtitle: string;
    step1: string;
    autoPreselected: string;
    disciplines: Record<Discipline, string>;
    step2: string;
    step3: string;
    lblScope: string;
    lblBudget: string;
    lblUpload: string;
    uploadHint: string;
    uploadMax: string;
    lblNotes: string;
    phNotes: string;
    phName: string;
    phEmail: string;
    gdprConsent: string;
    gdprRequired: string;
    btnSubmit: string;
    submitting: string;
    submitSuccess: string;
  };
  intel: {
    badge: string;
    subtitle: string;
    confidenceLabel: Record<"low" | "medium" | "high", string>;
    kLang: string;
    kGeo: string;
    kChannel: string;
    kDisc: string;
    kVisualRefs: string;
    profileLabel: string;
    noSignalNote: string;
  };
  styles: Record<StyleId, { name: string; tags: [string, string, string] }>;
  channels: Record<ChannelId, string>;
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    meta: {
      title: "STUDIO FORMA — Graphic Design & Interior Architecture",
      description: "Multilingual graphic design and interior architecture studio adapting spaces and visual identities to your cultural and regional context.",
    },
    contextBar: {
      badge: "CONTEXT ENGINE",
      lblLang: "Language:",
      lblGeo: "Region:",
      lblChannel: "Source:",
      vpnHint: "Using a VPN? Adjust region anytime",
    },
    nav: {
      tagline: "Graphic & Interior Architecture",
      disciplines: "Disciplines",
      portfolio: "Selected Work",
      brief: "Style & Brief",
      cta: "Start a Project",
    },
    hero: {
      tailoredFor: "Adapted for",
      title: "Spaces & visual identities shaped by where you are.",
      subtitle: "We unite graphic design and interior architecture into cohesive brand worlds—calibrating materials, typography, and spatial rhythm to your cultural context.",
      graphicTag: "01 / Brand & Print",
      graphicTitle: "Graphic Design",
      graphicDesc: "Visual identity systems, editorial layouts, bespoke packaging, wayfinding, and digital experiences built for clarity.",
      graphicCta: "Explore Graphic Work & Brief →",
      interiorTag: "02 / Space & Material",
      interiorTitle: "Interior Design",
      interiorDesc: "Residential sanctuaries, retail flagships, hospitality concepts, and spatial storytelling calibrated to local light and craft.",
      interiorCta: "Explore Interior Work & Brief →",
    },
    portfolio: {
      title: "Selected Work",
      subtitle: "Prioritized as a soft suggestion for your region and source—never locked.",
      filters: { all: "All", graphic: "Graphic", interior: "Interior", integrated: "Integrated 360°" },
      recommendedBadge: "Suggested for region",
      viewCase: "View Case Study →",
      modal: {
        close: "Close",
        location: "Location",
        timeline: "Timeline",
        deliverables: "Deliverables",
        beforeAfter: "Transformation",
        requestSimilar: "Use this style in my brief →",
      },
    },
    brief: {
      title: "Guided Style & Project Brief",
      subtitle: "Pick your preferred aesthetics and optionally upload inspiration images. Our engine combines your input with origin signals.",
      step1: "1. What do you need?",
      autoPreselected: "Suggested from source",
      disciplines: { graphic: "Graphic", interior: "Interior", integrated: "Both (360°)" },
      step2: "2. Pick up to 3 visual directions",
      step3: "3. Scope, References & Details",
      lblScope: "Space / Brand Scope",
      lblBudget: "Estimated Budget",
      lblUpload: "Inspiration Images (optional, up to 3)",
      uploadHint: "Click to upload moodboard photos (JPG, PNG, WebP)",
      uploadMax: "images attached",
      lblNotes: "Moodboard link or brief note (optional)",
      phNotes: "e.g. Boutique café in central district, warm limestone, editorial serif typography...",
      phName: "Your name",
      phEmail: "Email address",
      gdprConsent: "I consent to processing my project brief, origin context, and uploaded references to prepare a tailored studio proposal (GDPR).",
      gdprRequired: "Please accept the privacy consent before sending.",
      btnSubmit: "Send Smart Request",
      submitting: "Analyzing & Routing...",
      submitSuccess: "Smart brief received! A localized confirmation and 2 matching case studies are ready for your inbox.",
    },
    intel: {
      badge: "Origin & Style Engine",
      subtitle: "Structured brief preview sent to studio CRM",
      confidenceLabel: { low: "Low Confidence", medium: "Medium Confidence", high: "High Confidence" },
      kLang: "Language & Locale",
      kGeo: "Geographic Context",
      kChannel: "Acquisition Source",
      kDisc: "Inferred Discipline",
      kVisualRefs: "Uploaded References",
      profileLabel: "Inferred Style Profile",
      noSignalNote: "Direct visit with minimal signals — relying primarily on your manual style selection.",
    },
    styles: {
      warm_med: { name: "Warm Minimalism", tags: ["Limestone", "Natural Linen", "Organic Serif"] },
      swiss: { name: "Swiss Editorial", tags: ["Grid Systems", "Grotesque Type", "High Contrast"] },
      japandi: { name: "Japandi / Zen", tags: ["Raw Timber", "Wabi-Sabi", "Quiet Craft"] },
      bauhaus: { name: "Bauhaus Modern", tags: ["Pure Geometry", "Brushed Steel", "Functional"] },
      luxury: { name: "Quiet Luxury", tags: ["Travertine", "Aged Brass", "Monogram"] },
      brutalist: { name: "Neo-Brutalist", tags: ["Cast Concrete", "Monospace", "Raw Edge"] },
    },
    channels: {
      pinterest: "Pinterest (Spatial Mood)",
      instagram: "Instagram (Visual Reel)",
      linkedin: "LinkedIn (B2B)",
      google: "Google Search",
      direct: "Direct Visit",
    },
  },
  es: {
    meta: {
      title: "STUDIO FORMA — Diseño Gráfico y Arquitectura de Interiores",
      description: "Estudio multilingüe de diseño gráfico e interiorismo que adapta espacios e identidades visuales a tu contexto cultural y regional.",
    },
    contextBar: {
      badge: "MOTOR DE CONTEXTO",
      lblLang: "Idioma:",
      lblGeo: "Región:",
      lblChannel: "Origen:",
      vpnHint: "¿Usas VPN? Cambia la región en 1 clic",
    },
    nav: {
      tagline: "Diseño Gráfico y Arquitectura de Interiores",
      disciplines: "Disciplinas",
      portfolio: "Proyectos",
      brief: "Estilo y Brief",
      cta: "Iniciar Proyecto",
    },
    hero: {
      tailoredFor: "Adaptado para",
      title: "Espacios e identidades visuales moldeados por tu origen.",
      subtitle: "Unimos diseño gráfico e interiorismo en universos de marca coherentes, calibrando materiales, tipografía y ritmo espacial a tu contexto cultural.",
      graphicTag: "01 / Marca e Impresión",
      graphicTitle: "Diseño Gráfico",
      graphicDesc: "Sistemas de identidad visual, diseño editorial, packaging a medida, señalética y experiencias digitales claras.",
      graphicCta: "Explorar Diseño Gráfico y Brief →",
      interiorTag: "02 / Espacio y Material",
      interiorTitle: "Diseño de Interiores",
      interiorDesc: "Viviendas, tiendas insignia, hostelería y narrativa espacial calibrada a la luz y artesanía local.",
      interiorCta: "Explorar Interiorismo y Brief →",
    },
    portfolio: {
      title: "Proyectos Seleccionados",
      subtitle: "Priorizados como sugerencia según tu región y canal de llegada — siempre modificable.",
      filters: { all: "Todos", graphic: "Gráfico", interior: "Interiores", integrated: "Integrado 360°" },
      recommendedBadge: "Sugerido por región",
      viewCase: "Ver Caso de Estudio →",
      modal: {
        close: "Cerrar",
        location: "Ubicación",
        timeline: "Plazo",
        deliverables: "Entregables",
        beforeAfter: "Transformación",
        requestSimilar: "Usar este estilo en mi brief →",
      },
    },
    brief: {
      title: "Selector de Estilo y Brief Guiado",
      subtitle: "Elige tus estéticas preferidas y sube imágenes de inspiración si lo deseas. Nuestro motor cruza tus elecciones con el contexto de origen.",
      step1: "1. ¿Qué necesitas?",
      autoPreselected: "Sugerido por canal",
      disciplines: { graphic: "Gráfico", interior: "Interiores", integrated: "Ambos (360°)" },
      step2: "2. Elige hasta 3 direcciones visuales",
      step3: "3. Alcance, Referencias y Detalles",
      lblScope: "Superficie / Alcance de marca",
      lblBudget: "Presupuesto estimado",
      lblUpload: "Imágenes de inspiración (opcional, máx. 3)",
      uploadHint: "Haz clic para subir fotos de moodboard (JPG, PNG, WebP)",
      uploadMax: "imágenes adjuntas",
      lblNotes: "Enlace a moodboard o nota breve (opcional)",
      phNotes: "Ej. Cafetería boutique en el centro, piedra caliza cálida, tipografía serif editorial...",
      phName: "Tu nombre",
      phEmail: "Correo electrónico",
      gdprConsent: "Acepto el tratamiento de mi brief, contexto de origen y referencias subidas para preparar una propuesta personalizada (RGPD).",
      gdprRequired: "Por favor, acepta el consentimiento de privacidad antes de enviar.",
      btnSubmit: "Enviar Solicitud Inteligente",
      submitting: "Analizando y enrutando...",
      submitSuccess: "¡Solicitud inteligente recibida! Confirmación localizada y 2 casos de estudio afines listos para tu correo.",
    },
    intel: {
      badge: "Motor de Origen y Estilo",
      subtitle: "Vista previa estructurada que recibe el CRM",
      confidenceLabel: { low: "Confianza Baja", medium: "Confianza Media", high: "Confianza Alta" },
      kLang: "Idioma y Región",
      kGeo: "Contexto Geográfico",
      kChannel: "Canal de Captación",
      kDisc: "Disciplina Inferida",
      kVisualRefs: "Referencias Subidas",
      profileLabel: "Perfil de Estilo Inferido",
      noSignalNote: "Visita directa con pocas señales previas — se prioriza tu selección manual.",
    },
    styles: {
      warm_med: { name: "Minimalismo Cálido", tags: ["Piedra Caliza", "Lino Natural", "Serif Orgánica"] },
      swiss: { name: "Editorial Suizo", tags: ["Retículas", "Tipografía Grotesca", "Alto Contraste"] },
      japandi: { name: "Japandi / Zen", tags: ["Madera Cruda", "Wabi-Sabi", "Artesanía Serena"] },
      bauhaus: { name: "Bauhaus Moderno", tags: ["Geometría Pura", "Acero Cepillado", "Funcional"] },
      luxury: { name: "Lujo Silencioso", tags: ["Travertino", "Latón Envejecido", "Monograma"] },
      brutalist: { name: "Neo-Brutalista", tags: ["Hormigón Visto", "Monoespaciada", "Carácter Crudo"] },
    },
    channels: {
      pinterest: "Pinterest (Inspiración Espacial)",
      instagram: "Instagram (Reel Visual)",
      linkedin: "LinkedIn (B2B)",
      google: "Búsqueda Google",
      direct: "Visita Directa",
    },
  },
  fr: {
    meta: {
      title: "STUDIO FORMA — Design Graphique & Architecture d'Intérieur",
      description: "Studio multilingue de design graphique et d'architecture d'intérieur adaptant espaces et identités visuelles à votre contexte culturel.",
    },
    contextBar: {
      badge: "MOTEUR DE CONTEXTE",
      lblLang: "Langue :",
      lblGeo: "Région :",
      lblChannel: "Source :",
      vpnHint: "VPN actif ? Ajustez la région en 1 clic",
    },
    nav: {
      tagline: "Design Graphique & Architecture d'Intérieur",
      disciplines: "Disciplines",
      portfolio: "Réalisations",
      brief: "Style & Brief",
      cta: "Démarrer un Projet",
    },
    hero: {
      tailoredFor: "Adapté pour",
      title: "Des espaces et identités façonnés selon votre origine.",
      subtitle: "Nous unissons design graphique et architecture d'intérieur en univers cohérents, calibrés aux matériaux, à la typographie et au rythme de votre région.",
      graphicTag: "01 / Marque & Édition",
      graphicTitle: "Design Graphique",
      graphicDesc: "Identités visuelles, mise en page éditoriale, packaging sur mesure, signalétique et expériences numériques épurées.",
      graphicCta: "Explorer le Design Graphique →",
      interiorTag: "02 / Espace & Matière",
      interiorTitle: "Architecture d'Intérieur",
      interiorDesc: "Résidences, boutiques phares, hôtellerie et scénographie spatiale accordées à la lumière et au savoir-faire local.",
      interiorCta: "Explorer l'Architecture d'Intérieur →",
    },
    portfolio: {
      title: "Projets Sélectionnés",
      subtitle: "Classés comme suggestion selon votre région et source — toujours ajustable.",
      filters: { all: "Tous", graphic: "Graphisme", interior: "Intérieur", integrated: "Intégré 360°" },
      recommendedBadge: "Suggéré pour la région",
      viewCase: "Voir l'Étude de Cas →",
      modal: {
        close: "Fermer",
        location: "Lieu",
        timeline: "Durée",
        deliverables: "Livrables",
        beforeAfter: "Transformation",
        requestSimilar: "Utiliser ce style dans mon brief →",
      },
    },
    brief: {
      title: "Sélecteur de Style & Brief Guidé",
      subtitle: "Choisissez vos esthétiques et ajoutez des images d'inspiration. Notre moteur croise vos choix avec votre provenance.",
      step1: "1. Quel est votre besoin ?",
      autoPreselected: "Suggéré via la source",
      disciplines: { graphic: "Graphisme", interior: "Intérieur", integrated: "Les deux (360°)" },
      step2: "2. Choisissez jusqu'à 3 directions visuelles",
      step3: "3. Envergure, Références & Détails",
      lblScope: "Surface / Portée de marque",
      lblBudget: "Budget estimé",
      lblUpload: "Images d'inspiration (optionnel, max. 3)",
      uploadHint: "Cliquez pour importer des photos (JPG, PNG, WebP)",
      uploadMax: "images jointes",
      lblNotes: "Lien moodboard ou note (optionnel)",
      phNotes: "Ex. Café boutique, pierre calcaire chaude, typographie éditoriale...",
      phName: "Votre nom",
      phEmail: "Adresse e-mail",
      gdprConsent: "J'accepte le traitement de mon brief, contexte d'origine et références pour préparer une proposition sur mesure (RGPD).",
      gdprRequired: "Veuillez accepter le consentement de confidentialité avant d'envoyer.",
      btnSubmit: "Envoyer la Demande",
      submitting: "Analyse et routage...",
      submitSuccess: "Brief intelligent reçu ! Une confirmation localisée et 2 études de cas similaires sont prêtes.",
    },
    intel: {
      badge: "Moteur d'Origine & Style",
      subtitle: "Aperçu structuré reçu par le CRM du studio",
      confidenceLabel: { low: "Confiance Faible", medium: "Confiance Moyenne", high: "Confiance Élevée" },
      kLang: "Langue & Locale",
      kGeo: "Contexte Géographique",
      kChannel: "Canal d'Acquisition",
      kDisc: "Discipline Inférée",
      kVisualRefs: "Références Importées",
      profileLabel: "Profil Stylistique Inféré",
      noSignalNote: "Visite directe avec peu de signaux — priorité donnée à votre sélection manuelle.",
    },
    styles: {
      warm_med: { name: "Minimalisme Chaleureux", tags: ["Pierre Calcaire", "Lin Naturel", "Serif Organique"] },
      swiss: { name: "Éditorial Suisse", tags: ["Grilles", "Typo Grotesque", "Fort Contraste"] },
      japandi: { name: "Japandi / Zen", tags: ["Bois Brut", "Wabi-Sabi", "Artisanat Calme"] },
      bauhaus: { name: "Bauhaus Moderne", tags: ["Géométrie Pure", "Acier Brossé", "Fonctionnel"] },
      luxury: { name: "Luxe Discret", tags: ["Travertin", "Laiton Vieilli", "Monogramme"] },
      brutalist: { name: "Néo-Brutaliste", tags: ["Béton Brut", "Chasse Fixe", "Esprit Brut"] },
    },
    channels: {
      pinterest: "Pinterest (Inspiration Spatiale)",
      instagram: "Instagram (Reel Visuel)",
      linkedin: "LinkedIn (B2B)",
      google: "Recherche Google",
      direct: "Visite Directe",
    },
  },
  de: {
    meta: {
      title: "STUDIO FORMA — Grafikdesign & Innenarchitektur",
      description: "Mehrsprachiges Studio für Grafikdesign und Innenarchitektur mit kontextbezogener Stil- und Herkunftsanalyse.",
    },
    contextBar: {
      badge: "KONTEXT-ENGINE",
      lblLang: "Sprache:",
      lblGeo: "Region:",
      lblChannel: "Quelle:",
      vpnHint: "VPN aktiv? Region jederzeit anpassen",
    },
    nav: {
      tagline: "Grafikdesign & Innenarchitektur",
      disciplines: "Disziplinen",
      portfolio: "Projekte",
      brief: "Stil & Briefing",
      cta: "Projekt starten",
    },
    hero: {
      tailoredFor: "Abgestimmt auf",
      title: "Räume & visuelle Identitäten, geprägt von Ihrer Herkunft.",
      subtitle: "Wir verbinden Grafikdesign und Innenarchitektur zu stimmigen Markenwelten – abgestimmt auf Materialität, Typografie und Ihren kulturellen Kontext.",
      graphicTag: "01 / Marke & Print",
      graphicTitle: "Grafikdesign",
      graphicDesc: "Visuelle Identitäten, Editorial Design, maßgeschneiderte Verpackungen, Signaletik und klare digitale Erlebnisse.",
      graphicCta: "Grafikprojekte & Briefing →",
      interiorTag: "02 / Raum & Material",
      interiorTitle: "Innenarchitektur",
      interiorDesc: "Wohnräume, Flagship-Stores, Gastronomie und Raumkonzepte im Einklang mit lokalem Licht und Handwerk.",
      interiorCta: "Raumprojekte & Briefing →",
    },
    portfolio: {
      title: "Ausgewählte Arbeiten",
      subtitle: "Als unverbindliche Empfehlung nach Region und Zugangskanal sortiert.",
      filters: { all: "Alle", graphic: "Grafik", interior: "Interieur", integrated: "Integriert 360°" },
      recommendedBadge: "Für Region empfohlen",
      viewCase: "Fallstudie ansehen →",
      modal: {
        close: "Schließen",
        location: "Standort",
        timeline: "Zeitraum",
        deliverables: "Leistungen",
        beforeAfter: "Transformation",
        requestSimilar: "Diesen Stil im Briefing nutzen →",
      },
    },
    brief: {
      title: "Geführter Stil- & Projekt-Brief",
      subtitle: "Wählen Sie Ihre bevorzugten Ästhetiken und laden Sie optional Referenzbilder hoch.",
      step1: "1. Was benötigen Sie?",
      autoPreselected: "Durch Quelle vorgeschlagen",
      disciplines: { graphic: "Grafik", interior: "Interieur", integrated: "Beides (360°)" },
      step2: "2. Wählen Sie bis zu 3 Stilrichtungen",
      step3: "3. Umfang, Referenzen & Details",
      lblScope: "Fläche / Projektumfang",
      lblBudget: "Geschätztes Budget",
      lblUpload: "Inspirationsbilder (optional, max. 3)",
      uploadHint: "Klicken zum Hochladen (JPG, PNG, WebP)",
      uploadMax: "Bilder angehängt",
      lblNotes: "Moodboard-Link oder kurze Notiz (optional)",
      phNotes: "z.B. Boutique-Café im Zentrum, warmer Kalkstein, klare Schweizer Typografie...",
      phName: "Ihr Name",
      phEmail: "E-Mail-Adresse",
      gdprConsent: "Ich stimme der Verarbeitung meines Briefings, Herkunftskontexts und hochgeladener Referenzen zur Angebotserstellung zu (DSGVO).",
      gdprRequired: "Bitte bestätigen Sie vor dem Absenden die Datenschutzerklärung.",
      btnSubmit: "Intelligente Anfrage senden",
      submitting: "Analyse & Weiterleitung...",
      submitSuccess: "Briefing erfolgreich übermittelt! Eine lokalisierte Bestätigung und 2 passende Fallstudien sind bereit.",
    },
    intel: {
      badge: "Herkunfts- & Stil-Engine",
      subtitle: "Strukturierte Vorschau für das Studio-CRM",
      confidenceLabel: { low: "Geringe Sicherheit", medium: "Mittlere Sicherheit", high: "Hohe Sicherheit" },
      kLang: "Sprache & Region",
      kGeo: "Geografische Herkunft",
      kChannel: "Zugangskanal",
      kDisc: "Erkannte Disziplin",
      kVisualRefs: "Hochgeladene Referenzen",
      profileLabel: "Abgeleitetes Stilprofil",
      noSignalNote: "Direktzugriff mit wenigen Signalen — manuelle Stilwahl hat Vorrang.",
    },
    styles: {
      warm_med: { name: "Warmer Minimalismus", tags: ["Kalkstein", "Naturleinen", "Organische Serif"] },
      swiss: { name: "Schweizer Editorial", tags: ["Rastersysteme", "Grotesk-Schrift", "Hoher Kontrast"] },
      japandi: { name: "Japandi / Zen", tags: ["Rohholz", "Wabi-Sabi", "Ruhiges Handwerk"] },
      bauhaus: { name: "Bauhaus Moderne", tags: ["Reine Geometrie", "Gebürsteter Stahl", "Funktional"] },
      luxury: { name: "Quiet Luxury", tags: ["Travertin", "Antikmessing", "Monogramm"] },
      brutalist: { name: "Neo-Brutalistisch", tags: ["Sichtbeton", "Monospace", "Rohbau-Ästhetik"] },
    },
    channels: {
      pinterest: "Pinterest (Raum-Inspiration)",
      instagram: "Instagram (Visueller Reel)",
      linkedin: "LinkedIn (B2B)",
      google: "Google-Suche",
      direct: "Direktaufruf",
    },
  },
  ru: {
    meta: {
      title: "STUDIO FORMA — Графический дизайн и архитектура интерьеров",
      description: "Многоязычная студия графического дизайна и интерьеров, адаптирующая пространства и бренды под ваш культурный контекст.",
    },
    contextBar: {
      badge: "ДВИЖОК КОНТЕКСТА",
      lblLang: "Язык:",
      lblGeo: "Регион:",
      lblChannel: "Источник:",
      vpnHint: "Используете VPN? Измените регион в 1 клик",
    },
    nav: {
      tagline: "Графический дизайн и интерьеры",
      disciplines: "Направления",
      portfolio: "Проекты",
      brief: "Стиль и бриф",
      cta: "Начать проект",
    },
    hero: {
      tailoredFor: "Адаптировано для",
      title: "Пространства и бренды, созданные с учётом вашего контекста.",
      subtitle: "Мы объединяем графический дизайн и архитектуру интерьеров в цельные миры брендов, подбирая материалы, типографику и ритм под ваш регион.",
      graphicTag: "01 / Бренд и печать",
      graphicTitle: "Графический дизайн",
      graphicDesc: "Системы айдентики, редакционный дизайн, упаковка, навигация и выразительные цифровые интерфейсы.",
      graphicCta: "Смотреть графику и бриф →",
      interiorTag: "02 / Пространство и форма",
      interiorTitle: "Дизайн интерьеров",
      interiorDesc: "Частные резиденции, флагманские бутики, рестораны и пространственная архитектура с учётом локального света.",
      interiorCta: "Смотреть интерьеры и бриф →",
    },
    portfolio: {
      title: "Избранные проекты",
      subtitle: "Отсортированы как рекомендация по вашему региону и источнику перехода.",
      filters: { all: "Все", graphic: "Графика", interior: "Интерьер", integrated: "Комплекс 360°" },
      recommendedBadge: "Рекомендовано для региона",
      viewCase: "Открыть кейс →",
      modal: {
        close: "Закрыть",
        location: "Локация",
        timeline: "Срок",
        deliverables: "Состав работ",
        beforeAfter: "Трансформация",
        requestSimilar: "Использовать стиль в брифе →",
      },
    },
    brief: {
      title: "Умный подбор стиля и бриф",
      subtitle: "Выберите эстетические ориентиры и при желании загрузите референсы. Система объединит их с данными об источнике.",
      step1: "1. Что вам необходимо?",
      autoPreselected: "Предложено по источнику",
      disciplines: { graphic: "Графика", interior: "Интерьер", integrated: "Оба (360°)" },
      step2: "2. Выберите до 3 стилевых направлений",
      step3: "3. Масштаб, референсы и детали",
      lblScope: "Площадь / Масштаб бренда",
      lblBudget: "Ориентировочный бюджет",
      lblUpload: "Изображения для вдохновения (до 3)",
      uploadHint: "Нажмите для загрузки фото мудборда (JPG, PNG, WebP)",
      uploadMax: "изобр. прикреплено",
      lblNotes: "Ссылка на мудборд или комментарий",
      phNotes: "Например: бутик-кофейня, тёплый известняк, журнальная антиква...",
      phName: "Ваше имя",
      phEmail: "Электронная почта",
      gdprConsent: "Я согласен на обработку брифа, контекста запроса и загруженных референсов для подготовки предложения (GDPR).",
      gdprRequired: "Пожалуйста, подтвердите согласие на обработку данных перед отправкой.",
      btnSubmit: "Отправить умный запрос",
      submitting: "Анализ и маршрутизация...",
      submitSuccess: "Умный бриф получен! Подтверждение на вашем языке и 2 подходящих кейса уже готовы.",
    },
    intel: {
      badge: "Движок стиля и источника",
      subtitle: "Структурированная сводка для CRM студии",
      confidenceLabel: { low: "Низкая точность", medium: "Средняя точность", high: "Высокая точность" },
      kLang: "Язык и локаль",
      kGeo: "География запроса",
      kChannel: "Канал привлечения",
      kDisc: "Определённый профиль",
      kVisualRefs: "Загруженные референсы",
      profileLabel: "Определённый стиль клиента",
      noSignalNote: "Прямой заход с минимумом сигналов — приоритет отдан вашему ручному выбору.",
    },
    styles: {
      warm_med: { name: "Тёплый минимализм", tags: ["Известняк", "Натуральный лён", "Мягкая антиква"] },
      swiss: { name: "Швейцарская сетка", tags: ["Модульные сетки", "Гротеск", "Высокий контраст"] },
      japandi: { name: "Джапанди / Дзен", tags: ["Натуральное дерево", "Ваби-саби", "Тихое ремесло"] },
      bauhaus: { name: "Баухаус Модерн", tags: ["Чистая геометрия", "Матовая сталь", "Функциональность"] },
      luxury: { name: "Тихая роскошь", tags: ["Травертин", "Состаренная латунь", "Монограмма"] },
      brutalist: { name: "Нео-брутализм", tags: ["Открытый бетон", "Моноширинный шрифт", "Фактурность"] },
    },
    channels: {
      pinterest: "Pinterest (Идеи интерьера)",
      instagram: "Instagram (Визуальный ролик)",
      linkedin: "LinkedIn (B2B)",
      google: "Поиск Google",
      direct: "Прямой переход",
    },
  },
  zh: {
    meta: {
      title: "STUDIO FORMA — 平面设计与室内空间建筑",
      description: "多语言平面设计与室内建筑工作室，根据您的地域文化与来源背景定制空间与品牌视觉。",
    },
    contextBar: {
      badge: "智能语境引擎",
      lblLang: "语言:",
      lblGeo: "地区:",
      lblChannel: "来源:",
      vpnHint: "使用 VPN？可随时一键切换地区",
    },
    nav: {
      tagline: "平面设计与室内空间建筑",
      disciplines: "专业领域",
      portfolio: "精选作品",
      brief: "风格与简报",
      cta: "开启项目",
    },
    hero: {
      tailoredFor: "智能适配：",
      title: "因地制宜的空间美学与品牌视觉系统。",
      subtitle: "我们将平面设计与室内建筑融为一体，依据您所在地区的文化语境、自然光线与工艺传统，精准校准材质与排版节奏。",
      graphicTag: "01 / 品牌与印刷",
      graphicTitle: "平面设计",
      graphicDesc: "品牌视觉识别系统、画册排版、定制包装、空间导视与极简数字体验。",
      graphicCta: "探索平面作品与需求简报 →",
      interiorTag: "02 / 空间与材质",
      interiorTitle: "室内设计",
      interiorDesc: "私宅空间、品牌旗舰店、精品餐饮及契合当地光影与手工质感的空间叙事。",
      interiorCta: "探索室内作品与需求简报 →",
    },
    portfolio: {
      title: "精选作品",
      subtitle: "根据您的地区与访问渠道智能排序（仅供参考，可随时自由筛选）。",
      filters: { all: "全部", graphic: "平面设计", interior: "室内设计", integrated: "全案整合 360°" },
      recommendedBadge: "地区偏好推荐",
      viewCase: "查看完整案例 →",
      modal: {
        close: "关闭",
        location: "项目地点",
        timeline: "周期",
        deliverables: "交付内容",
        beforeAfter: "空间与品牌蜕变",
        requestSimilar: "在简报中采用此风格 →",
      },
    },
    brief: {
      title: "智能风格匹配与项目简报",
      subtitle: "选择您偏好的视觉方向，并可上传参考图。系统将结合您的来源背景自动生成定制创意简报。",
      step1: "1. 您需要哪类服务？",
      autoPreselected: "已根据来源预设",
      disciplines: { graphic: "平面设计", interior: "室内设计", integrated: "全案整合 (360°)" },
      step2: "2. 请选择最多 3 种视觉风格",
      step3: "3. 项目规模、参考图与详情",
      lblScope: "空间面积 / 品牌范围",
      lblBudget: "预期预算",
      lblUpload: "灵感参考图（选填，最多 3 张）",
      uploadHint: "点击上传灵感图片（支持 JPG, PNG, WebP）",
      uploadMax: "张图片已附加",
      lblNotes: "灵感链接或补充说明（选填）",
      phNotes: "例如：市中心精品咖啡馆，暖色调石灰岩，杂志感衬线字体...",
      phName: "您的称呼",
      phEmail: "电子邮箱",
      gdprConsent: "我同意工作室处理我的项目简报、来源语境及上传的参考图，用于制作定制提案（GDPR）。",
      gdprRequired: "请先勾选隐私同意条款后再提交。",
      btnSubmit: "发送智能需求",
      submitting: "正在智能分析与分配...",
      submitSuccess: "智能简报已接收！系统已为您准备好中文确认函及 2 个高度匹配的精选案例。",
    },
    intel: {
      badge: "来源与风格识别引擎",
      subtitle: "工作室 CRM 自动接收的结构化简报预览",
      confidenceLabel: { low: "低置信度", medium: "中置信度", high: "高置信度" },
      kLang: "语言与区域",
      kGeo: "地理位置语境",
      kChannel: "访问来源渠道",
      kDisc: "推断服务类别",
      kVisualRefs: "已上传参考图",
      profileLabel: "推断客户风格画像",
      noSignalNote: "直接访问且信号较少 — 系统主要依据您的手动风格选择。",
    },
    styles: {
      warm_med: { name: "温暖极简主义", tags: ["石灰岩", "天然亚麻", "有机衬线体"] },
      swiss: { name: "瑞士编辑风", tags: ["网格系统", "无衬线体", "高对比度"] },
      japandi: { name: "侘寂 / 日式禅意", tags: ["原木质感", "侘寂美学", "静谧工艺"] },
      bauhaus: { name: "包豪斯现代", tags: ["纯粹几何", "拉丝钢材", "功能主义"] },
      luxury: { name: "静奢美学", tags: ["洞石肌理", "做旧黄铜", "定制徽标"] },
      brutalist: { name: "新粗野主义", tags: ["清水混凝土", "等宽字体", "原始张力"] },
    },
    channels: {
      pinterest: "Pinterest (空间灵感)",
      instagram: "Instagram (视觉短片)",
      linkedin: "LinkedIn (企业 B2B)",
      google: "Google 搜索",
      direct: "直接访问",
    },
  },
};
