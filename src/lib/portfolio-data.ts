import type { Discipline, Locale, StyleId } from "@/i18n/config";

export interface PortfolioProject {
  id: string;
  title: string;
  type: Discipline;
  style: StyleId;
  location: string;
  sqm: number | null;
  colors: [string, string, string];
  timeline: Record<Locale, string>;
  deliverables: Record<Locale, string>;
  transformation: Record<Locale, string>;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "casa-soler",
    title: "Casa Soler",
    type: "interior",
    style: "warm_med",
    location: "Barcelona",
    sqm: 185,
    colors: ["#E6DCD1", "#A88B73", "#3D352E"],
    timeline: {
      en: "14 weeks", es: "14 semanas", fr: "14 semaines", de: "14 Wochen", ru: "14 недель", zh: "14 周",
    },
    deliverables: {
      en: "Spatial layout, custom lime plaster, millwork & lighting",
      es: "Distribución espacial, estuco de cal, carpintería e iluminación",
      fr: "Agencement, enduit à la chaux, menuiserie & éclairage",
      de: "Raumplanung, Kalkputz, Tischlerarbeit & Lichtkonzept",
      ru: "Планировка, известковая штукатурка, мебель и свет",
      zh: "空间动线规划、天然石灰抹灰、定制木作与灯光系统",
    },
    transformation: {
      en: "Converted a compartmentalized 1920s flat into an open sunlit limestone residence.",
      es: "Transformación de un piso compartimentado de 1920 en una vivienda abierta de piedra caliza.",
      fr: "Transformation d'un appartement cloisonné de 1920 en résidence lumineuse en pierre calcaire.",
      de: "Umbau einer verwinkelten 1920er-Wohnung in eine lichtdurchflutete Kalkstein-Residenz.",
      ru: "Преобразование тёмной квартиры 1920-х годов в светлую резиденцию с тёплым известняком.",
      zh: "将 1920 年代封闭老宅改造为通透采光的地中海石灰岩私宅。",
    },
  },
  {
    id: "klangwerk",
    title: "Klangwerk Identity",
    type: "graphic",
    style: "swiss",
    location: "Berlin",
    sqm: null,
    colors: ["#F4F4F2", "#1A1A1A", "#D9381E"],
    timeline: {
      en: "8 weeks", es: "8 semanas", fr: "8 semaines", de: "8 Wochen", ru: "8 недель", zh: "8 周",
    },
    deliverables: {
      en: "Brand identity, modular grid system, vinyl packaging & web",
      es: "Identidad visual, sistema reticular, packaging de vinilos y web",
      fr: "Identité visuelle, système de grille, packaging vinyle & web",
      de: "Markenidentität, Rastersystem, Vinyl-Packaging & Web",
      ru: "Айдентика, модульная сетка, упаковка винила и сайт",
      zh: "品牌视觉识别、模块化网格系统、黑胶唱片包装与官网",
    },
    transformation: {
      en: "Unified 12 fragmented sub-labels under one strict typographic architecture.",
      es: "Unificación de 12 subsellos dispersos bajo una arquitectura tipográfica estricta.",
      fr: "Unification de 12 sous-labels sous une architecture typographique rigoureuse.",
      de: "Vereinheitlichung von 12 Sub-Labels unter einer klaren typografischen Architektur.",
      ru: "Объединение 12 разрозненных саб-лейблов в единую строгую типографическую систему.",
      zh: "将 12 个分散的子厂牌统一于严谨的瑞士网格排版体系之下。",
    },
  },
  {
    id: "maison-verre",
    title: "Maison Verre",
    type: "integrated",
    style: "luxury",
    location: "Paris",
    sqm: 240,
    colors: ["#DFD9CE", "#8C7A5B", "#1E1D1B"],
    timeline: {
      en: "18 weeks", es: "18 semanas", fr: "18 semaines", de: "18 Wochen", ru: "18 недель", zh: "18 周",
    },
    deliverables: {
      en: "Flagship interior, brass signage, monogram & tactile packaging",
      es: "Interior de tienda insignia, señalética en latón, monograma y packaging",
      fr: "Architecture boutique, signalétique laiton, monogramme & packaging",
      de: "Flagship-Interieur, Messingsignaletik, Monogramm & Packaging",
      ru: "Интерьер бутика, латунная навигация, монограмма и упаковка",
      zh: "旗舰店空间设计、做旧黄铜导视、品牌徽标与礼盒包装",
    },
    transformation: {
      en: "Cohesive 360° launch connecting travertine display plinths with blind-debossed stationery.",
      es: "Lanzamiento 360° conectando plintos de travertino con papelería en golpe seco.",
      fr: "Lancement 360° reliant socles en travertin et papeterie embossée.",
      de: "360°-Launch von Travertin-Podesten bis zur blindgeprägten Papeterie.",
      ru: "Комплексный запуск 360°: от подиумов из травертина до слепого тиснения на упаковке.",
      zh: "实现从洞石展台到无墨压纹纸品的 360° 空间与品牌一体化落地。",
    },
  },
  {
    id: "kanso-tea",
    title: "Kanso Tea House",
    type: "integrated",
    style: "japandi",
    location: "Shanghai",
    sqm: 140,
    colors: ["#ECEAE4", "#7C8071", "#2B2D2A"],
    timeline: {
      en: "12 weeks", es: "12 semanas", fr: "12 semaines", de: "12 Wochen", ru: "12 недель", zh: "12 周",
    },
    deliverables: {
      en: "Tea bar architecture, ceramic vessels, kanji wordmark & tins",
      es: "Arquitectura de tetería, cerámica artesanal, logotipo y latas de té",
      fr: "Architecture du salon de thé, céramiques, logotype & boîtes",
      de: "Teebar-Architektur, Keramikgefäße, Wortmarke & Teedosen",
      ru: "Архитектура чайной, керамика, логотип и баночки для чая",
      zh: "茶室空间建筑、手作陶器、品牌字标与茶叶罐包装",
    },
    transformation: {
      en: "Replaced a generic streetfront café with a serene charred-cedar tasting room.",
      es: "Sustitución de un local genérico por una sala de cata serena en cedro carbonizado.",
      fr: "Remplacement d'un café banal par un salon de dégustation en cèdre brûlé.",
      de: "Umgestaltung eines Standard-Cafés in einen ruhigen Verkostungsraum.",
      ru: "Превращение обычного кафе в тихую дегустационную из обожжённого кедра.",
      zh: "将街边普通咖啡铺重塑为宁静的烧杉木茶饮品鉴空间。",
    },
  },
  {
    id: "forma-loft",
    title: "Forma Concrete Loft",
    type: "interior",
    style: "brutalist",
    location: "New York",
    sqm: 310,
    colors: ["#D6D6D4", "#555759", "#111111"],
    timeline: {
      en: "16 weeks", es: "16 semanas", fr: "16 semaines", de: "16 Wochen", ru: "16 недель", zh: "16 周",
    },
    deliverables: {
      en: "Acoustic concrete restoration, steel mezzanine & gallery lighting",
      es: "Restauración de hormigón acústico, altillo de acero e iluminación",
      fr: "Restauration béton acoustique, mezzanine acier & éclairage galerie",
      de: "Akustikbeton-Sanierung, Stahl-Mezzanin & Galerielicht",
      ru: "Акустический бетон, стальной мезонин и галерейный свет",
      zh: "声学清水混凝土修复、钢结构夹层与美术馆级照明",
    },
    transformation: {
      en: "Opened a former printing warehouse into a live-work creative studio.",
      es: "Apertura de un antiguo almacén de imprenta como estudio-vivienda creativo.",
      fr: "Transformation d'un ancien entrepôt d'imprimerie en studio-loft.",
      de: "Umwandlung einer ehemaligen Druckerei in ein Wohn- und Arbeitsatelier.",
      ru: "Реконструкция бывшего склада типографии в жилой лофт-студию.",
      zh: "将旧印刷厂仓库改造为兼具居住与创作功能的开放式工作室。",
    },
  },
  {
    id: "bauhaus-archive",
    title: "Bauhaus Archive 26",
    type: "graphic",
    style: "bauhaus",
    location: "Munich",
    sqm: null,
    colors: ["#F2EFE9", "#24478F", "#E0A82E"],
    timeline: {
      en: "10 weeks", es: "10 semanas", fr: "10 semaines", de: "10 Wochen", ru: "10 недель", zh: "10 周",
    },
    deliverables: {
      en: "Exhibition catalog, environmental wayfinding & bilingual microsite",
      es: "Catálogo de exposición, señalética espacial y microsite bilingüe",
      fr: "Catalogue d'exposition, signalétique muséale & microsite",
      de: "Ausstellungskatalog, Leitsystem & zweisprachige Microsite",
      ru: "Каталог выставки, музейная навигация и двуязычный сайт",
      zh: "展览画册设计、展厅导视系统与双语专题网站",
    },
    transformation: {
      en: "Translated archival blueprints into a contemporary exhibition identity.",
      es: "Traducción de planos de archivo a una identidad expositiva contemporánea.",
      fr: "Traduction de plans d'archives en identité d'exposition contemporaine.",
      de: "Übersetzung historischer Pläne in eine zeitgemäße Ausstellungsidentität.",
      ru: "Переосмысление архивных чертежей в современную айдентику выставки.",
      zh: "将历史建筑蓝图转化为当代感十足的展览视觉识别系统。",
    },
  },
];
