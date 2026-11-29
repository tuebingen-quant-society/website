import type { Locale } from "@/i18n";

export type AlumniProfile = {
  name: string;
  role: Record<Locale, string>;
  background: Record<Locale, string>;
  sources: { label: string | Record<Locale, string>; href: string }[];
};

export const alumniCopy = {
  de: {
    title: "Tübinger Alumni",
    quantTitle: "Quantitative Finance",
    quantIntro: "Von Tübingen zu systematischer Anlage, quantitativer Forschung und Energiehandel. Sieben Karrierewege aus Physik, Informatik und Wirtschaftswissenschaft.",
    machineLearningTitle: "Maschinelles Lernen",
    article: "Was Tübingen für Quant-Karrieren stark macht",
    articleSlug: "warum-tuebingen-fuer-quant-karrieren",
  },
  en: {
    title: "Tübingen alumni",
    quantTitle: "Quantitative finance",
    quantIntro: "From Tübingen to systematic investing, quantitative research and energy trading. Seven career paths across physics, computer science and economics.",
    machineLearningTitle: "Machine learning",
    article: "Why Tübingen is competitive for quant careers",
    articleSlug: "from-tuebingen-to-quantitative-finance",
  },
};

export const quantAlumniProfiles: AlumniProfile[] = [
  {
    name: "Max Amir Dieringer",
    role: { de: "Energiehandel · Citadel FlexPower", en: "Power trading · Citadel FlexPower" },
    background: {
      de: "Studierte Wirtschaftswissenschaft in Tübingen und gründete den Stromhändler FlexPower mit, den Citadel übernommen hat.",
      en: "Studied economics in Tübingen and co-founded power trader FlexPower, which Citadel acquired.",
    },
    sources: [
      { label: "LinkedIn", href: "https://de.linkedin.com/in/max-amir-dieringer-183059256" },
      { label: "Citadel", href: "https://www.citadel.com/news/citadel-to-acquire-leading-german-power-trader-flexpower/" },
    ],
  },
  {
    name: "Mario Schröck",
    role: { de: "Quantitative Forschung · Squarepoint", en: "Quantitative research · Squarepoint" },
    background: {
      de: "Schrieb seine Physik-Diplomarbeit in Tübingen über Gitterquantenchromodynamik. Arbeitet heute in der quantitativen Forschung bei Squarepoint.",
      en: "Wrote his physics diploma thesis in Tübingen on lattice quantum chromodynamics. He now works in quantitative research at Squarepoint.",
    },
    sources: [
      { label: { de: "Diplomarbeit", en: "Diploma thesis" }, href: "https://mario-schroeck.com/other/schroeck-dipl.pdf" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mario-schroeck/" },
    ],
  },
  {
    name: "Felix Leibfried",
    role: { de: "KI für Anleihen und Rohstoffe · Millennium", en: "AI for fixed income and commodities · Millennium" },
    background: {
      de: "Promovierte in Tübingen in KI. Auf quantitative Forschung bei Eisler Capital und Entwicklung bei iSAM Funds folgte KI-Entwicklung bei Millennium.",
      en: "Completed his doctorate in AI in Tübingen. He worked in quantitative research at Eisler Capital and development at iSAM Funds before joining Millennium as an AI engineer.",
    },
    sources: [
      { label: { de: "Dissertation", en: "Doctoral thesis" }, href: "https://d-nb.info/1144306558" },
      { label: { de: "Eigene Website", en: "Personal website" }, href: "https://www.felixleibfried.com/" },
    ],
  },
  {
    name: "Steffen Natter",
    role: { de: "Derivate und Unternehmensgründung · vDEX", en: "Derivatives and entrepreneurship · vDEX" },
    background: {
      de: "Machte seinen Abschluss als Diplom-Kaufmann in Tübingen, arbeitete im Derivatehandel und gründete die Handelsplattform vDEX mit.",
      en: "Earned his business diploma in Tübingen, worked in derivatives trading and co-founded the vDEX trading platform.",
    },
    sources: [
      { label: "vDEX", href: "https://dev.vdex.ai/vDEX_Litepaper.pdf" },
      { label: "LinkedIn", href: "https://hk.linkedin.com/in/steffen-natter" },
    ],
  },
  {
    name: "Patrick Voßkamp",
    role: { de: "Co-CIO Systematic Equity · Allianz Global Investors", en: "Co-CIO of Systematic Equity · Allianz Global Investors" },
    background: {
      de: "Studierte Economics and Finance in Tübingen. Seine Masterarbeit über Faktoranlagen erhielt einen Wissenschaftspreis. Heute leitet er bei Allianz Global Investors die systematische Aktienanlage mit.",
      en: "Studied Economics and Finance in Tübingen and received a research prize for his thesis on factor investing. He now co-leads systematic equity investing at Allianz Global Investors.",
    },
    sources: [
      { label: { de: "Universität Tübingen", en: "University of Tübingen" }, href: "https://uni-tuebingen.de/universitaet/aktuelles-und-publikationen/artikel/wissenschaftspreis-fuer-masterarbeit-optimal-factor-investments/" },
      { label: "Allianz Global Investors", href: "https://www.allianzgi.com/en/press-centre/media/press-releases/20261119-allianzgi-strengthens-equity-platform" },
    ],
  },
  {
    name: "Patrick Walker",
    role: { de: "Head of Investment Solutions und Partner · OLZ", en: "Head of Investment Solutions and Partner · OLZ" },
    background: {
      de: "Studierte Mathematik und Wirtschaftswissenschaft in Tübingen. Bei OLZ verbindet er Finanzökonometrie mit Portfolio- und Risikomanagement.",
      en: "Studied mathematics and economics in Tübingen. At OLZ, his work spans financial econometrics, portfolio management and risk management.",
    },
    sources: [{ label: "OLZ", href: "https://olz.ch/en/about-us/team/patrick-walker" }],
  },
  {
    name: "Marco Bischoff, CFA",
    role: { de: "Quantitative Analyst · UBS Asset Management", en: "Quantitative Analyst · UBS Asset Management" },
    background: {
      de: "Studierte Wirtschaftswissenschaft mit Schwerpunkt Banking & Finance in Tübingen. Heute arbeitet er bei UBS Asset Management im Team Quant Analytics & Research.",
      en: "Studied economics and business administration in Tübingen, focusing on banking and finance. He now works in Quant Analytics & Research at UBS Asset Management.",
    },
    sources: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/marco-bischoff/" },
      { label: { de: "Zur aktuellen Rolle", en: "Role announcement" }, href: "https://www.linkedin.com/feed/update/urn:li:activity:7469080740719210496/" },
    ],
  },
];

export const machineLearningAlumniProfiles: AlumniProfile[] = [
  {
    name: "Bernhard Schölkopf",
    role: {
      de: "Direktor · Max-Planck-Institut für Intelligente Systeme",
      en: "Director · Max Planck Institute for Intelligent Systems",
    },
    background: {
      de: "Machte sein Physikdiplom in Tübingen. Für seine Beiträge zu Kernelmethoden und kausalem Lernen erhielt er den ACM–AAAI Allen Newell Award.",
      en: "Earned a physics diploma in Tübingen. He received the ACM–AAAI Allen Newell Award for work that includes contributions to kernel methods and causal learning.",
    },
    sources: [
      { label: { de: "Lebenslauf", en: "CV" }, href: "https://people.tuebingen.mpg.de/bs/cv_bs_Jul2023.pdf" },
      { label: "Max Planck", href: "https://www.mpg.de/390909/intelligent-systems-tuebingen-schoelkopf" },
      { label: "AAAI", href: "https://aaai.org/2022-acm-aaai-allen-newell-award/" },
    ],
  },
  {
    name: "Stefanie Jegelka",
    role: {
      de: "Humboldt-Professorin · TU München",
      en: "Humboldt Professor · Technical University of Munich",
    },
    background: {
      de: "Schloss ihr Bioinformatikstudium in Tübingen mit einem Diplom ab. Sie erforscht die Grundlagen und die Optimierung neuronaler Netze für Graphen.",
      en: "Earned a diploma in bioinformatics in Tübingen. Her research advances the theory and optimization of graph neural networks.",
    },
    sources: [
      { label: { de: "Humboldt-Stiftung", en: "Humboldt Foundation" }, href: "https://www.humboldt-foundation.de/en/explore/newsroom/dossier-alexander-von-humboldt-professorship/stefanie-jegelka" },
      { label: "TUM", href: "https://www.professoren.tum.de/jegelka-stefanie" },
    ],
  },
  {
    name: "Robert Geirhos",
    role: { de: "Staff Research Scientist · Google DeepMind", en: "Staff Research Scientist · Google DeepMind" },
    background: {
      de: "Promovierte in Tübingen über visuelle Wahrnehmung in neuronalen Netzen. Für seine Forschung dazu, wann und warum diese Modelle scheitern, erhielt er den ELLIS PhD Award.",
      en: "Completed his PhD in Tübingen on visual perception in neural networks. His research into when and why these models fail earned him the ELLIS PhD Award.",
    },
    sources: [
      { label: { de: "Universität Tübingen", en: "University of Tübingen" }, href: "https://uni-tuebingen.de/en/university/news-and-publications/news/tuebingen-alumnus-robert-geirhos-receives-2023-ellis-phd-award/" },
      { label: { de: "Eigene Website", en: "Personal website" }, href: "https://robertgeirhos.com/" },
    ],
  },
];
