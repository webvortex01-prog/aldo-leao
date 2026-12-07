export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
}

export interface CaseStudy {
  id: string;
  value: string;
  category: 'tributario' | 'patrimonial' | 'penal' | 'societario' | string;
  title: string;
  tribunal: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  keyPoints?: string[];
  casesSummary?: string;
  badge?: string;
  slug?: string;
  isHoldingLandingLink?: boolean;
}

export interface ExcellenceSolution {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  extendedText?: string;
  keyPoints?: string[];
  isLandingLink?: boolean;
}

export interface TimelineEvent {
  year: string;
  generation: string;
  title: string;
  description: string;
  badge?: string;
}

export interface Publication {
  id: string;
  type: 'artigo' | 'noticia';
  title: string;
  area: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  slug: string;
  image?: string;
  // Campos SEO Ocultos para indexação nos buscadores (Itens 17, 55 e 60)
  seoTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  // Agendamento / Programação de Publicação (Item 59)
  publishAt?: string;
  isScheduled?: boolean;
}

export interface ArticleSignatureConfig {
  enabled?: boolean;
  line1?: string;          // e.g. "Núcleo de Comunicação" (#FFFFFF)
  line1Color?: string;    // #FFFFFF
  line2?: string;          // e.g. "ALDO LEÃO ADVOCACIA ESTRATÉGICA" (#D4AF37)
  line2Color?: string;    // #D4AF37
  line3?: string;         // e.g. "Excelência Jurídica Desde 1908" (#F8F8F8)
  line3Color?: string;    // #F8F8F8
  buttonText?: string;     // e.g. "AGENDAR CONSULTA VIRTUAL"
  buttonTextColor?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
}

export interface DigitalBook {
  id: string;
  title: string;
  author: string;
  area: string;
  description: string;
  coverImage?: string;
  pages?: string;
  year?: string;
  publicationMonth?: number;
  publicationOrder?: number;
  isbn?: string;
  format?: string;
  downloadAvailable?: boolean;
  downloadCount?: string;
  badge?: string;
  summaryTitle?: string;
  chapters?: string[];
  summaryImage?: string;
  sampleExcerpt?: string;
  pdfUrl?: string;
  downloadUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type LeadUrgency = 'baixa' | 'media' | 'imediata';
export type LeadStatus = 'novo' | 'em_analise' | 'reuniao_agendada' | 'proposta' | 'contratado' | 'arquivado';

export interface ConsultationRequest {
  id?: string;
  fullName: string;
  company?: string;
  email: string;
  phone: string;
  area: string;
  urgency: LeadUrgency;
  estimatedValue?: string;
  summary: string;
  ndaAccepted: boolean;
  createdAt?: string;
  status?: LeadStatus;
  internalNotes?: string;
  source?: string;
}

export interface SiteConfig {
  navbar?: {
    logoTitle?: string;
    logoSubtitle?: string;
    logoImageUrl?: string;
    btnConsultation?: string;
    oabNumber?: string;
    menuItems?: { label: string; href: string }[];
    landingBackLabel?: string;
  };
  hero: {
    kicker: string;
    kickerSub?: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2?: string;
    description: string;
    tagline: string;
    heroImageUrl?: string;
    heroImageMobileUrl?: string;
    heroSlide2ImageUrl?: string;
    heroSlide2ImageMobileUrl?: string;
    foundingYear?: string;
    experienceYears?: string;
    oabNumber?: string;
    yearsExperience?: string;
    box2Kicker?: string; // Box 2 Kicker (Item 79: Excelência Jurídica Centenária)
    box2Title?: string;  // Box 2 Título (Item 79: ADVOCACIA ESTRATÉGICA)
    box2Text?: string;   // Box 2 Texto (Item 79: Um legado jurídico familiar construído desde 1908...)
    logoCardTitle?: string;    // Box sob a logo (Item 79: ALDO LEÃO ADVOCACIA ESTRATÉGICA)
    logoCardSubtitle?: string; // Box sob a logo (Item 79: Excelência Jurídica Desde 1908)
    slide1CardImageUrl?: string; // Imagem do box da logomarca do leão no Slide 1
    assetsPreserved?: string;
    cta1Text?: string;
    cta2Text?: string;
    badgeYear?: string;
    badgeText?: string;
    slide1Duration?: number; // Tempo de exibição em segundos (Item 61)
    slide2Duration?: number; // Tempo de exibição em segundos (Item 61)
    slide1Brightness?: number; // Brilho da imagem do slide 1 em % (padrão 85%)
    slide1OverlayOpacity?: number; // Película escura do slide 1 em % (padrão 45%)
    slide2Brightness?: number; // Brilho da imagem do slide 2 em % (padrão 90%)
    slide2OverlayOpacity?: number; // Película escura do slide 2 em % (padrão 35%)
  };
  contact: {
    sectionKicker?: string;
    sectionTitle?: string;
    introGold?: string;
    whatsappNumber: string; // 5551998088998
    phonePrimary: string;   // (51) 99808-8998
    phoneSecondary: string; // (51) 99807-8998
    emailPrimary: string;   // aldoleaoadvocacia@gmail.com
    emailSecondary: string; // advaldoleaobr@gmail.com
    emailHolding?: string;   // holdingfamiliarbr@gmail.com
    emailHolding1?: string;  // aldoleao.planejamento@gmail.com
    emailHolding2?: string;  // holdingfamiliarbr@gmail.com
    emailAcademia?: string;  // academialeaoferreira@gmail.com
    addressPortoAlegre: string;
    officeHours: string;
    boxVirtualTitle?: string;
    boxVirtualText?: string;
    boxOfficeTitle?: string;
    boxOfficeSubtitle?: string;
    boxOfficeFooter?: string;
    spAddress?: string;
    bsbAddress?: string;
    cwbAddress?: string;
    spPhone?: string;
    bsbPhone?: string;
    cwbPhone?: string;
    phoneSaoPaulo?: string;
    phoneBrasilia?: string;
    phoneCuritiba?: string;
    emailDrAldo?: string;
    email?: string;
    formPrompt?: string;
    formNamePlaceholder?: string;
    formConsultationLabel?: string;
    phonesBoxTitle?: string;
    phonesBoxSubtitle?: string;
    phonesCtaText?: string;
    emailsBoxTitle?: string;
    emailsBoxFooter?: string;
    footerParagraph1?: string;
    footerParagraph2?: string;
  };
  founder: {
    sectionKicker?: string;
    sectionSubtitle?: string;
    sectionTitle?: string;
    sectionHighlight?: string;
    name: string;
    fullName: string;
    title: string;
    credentials: string;
    photoUrl: string;
    bioParagraph1: string;
    bioParagraph2: string;
    bioParagraph3?: string;
    bioParagraph4?: string;
    bioParagraph5?: string;
    bioParagraph6?: string;
    content?: string; // Conteúdo rico total para página Dr. Aldo Leão (Item 81 e 86)
    initialGoldPhrase?: string; // Frase inicial em dourado (Item 86: ADVOCACIA ESTRATÉGICA DESDE 1986)
    differentialsTitle?: string; // Título diferenciais (Item 86: DIFERENCIAIS ESTRATÉGICOS)
    signatureSize?: number; // Tamanho em px ou percentual da assinatura (Item 86)
    counterGoldPhrase?: string; // Frase dourada do contador (Item 87: ADVOCACIA ESTRATÉGICA DE EXCELÊNCIA)
    counterWhitePhrase?: string; // Frase branca do contador (Item 87: DESDE 1986 NUM LEGADO JURÍDICO CENTENÁRIO)
    differentials?: string[];
    curriculumModalTitle?: string; // Título do Modal Saiba Mais (Padrão: Dr. ALDO LEÃO)
    curriculumModalSubtitle?: string; // Subtítulo em dourado (Padrão: ADVOCACIA ESTRATÉGICA DESDE 1986)
    curriculumTrajectoryTitle?: string; // Título do Box 1 (Padrão: TRAJETÓRIA PROFISSIONAL)
    curriculumTrajectoryP1?: string;
    curriculumTrajectoryP2?: string;
    curriculumTrajectoryP3?: string;
    curriculumTrajectoryP4?: string;
    curriculumTrajectoryP5?: string;
    curriculumLeadershipTitle?: string; // Título Box 2 (Padrão: ESPECIALIZAÇÃO E EXCELÊNCIA JURÍDICA)
    curriculumLeadershipItems?: string[];
    curriculumCargosTitle?: string; // Título Box 3 (Padrão: TRAJETÓRIA PROFISSIONAL)
    curriculumTrajectoryItems?: string[];
    curriculumLiteratureTitle?: string; // Título Box 4 (Padrão: LITERATURA JURÍDICA & PALESTRAS)
    curriculumArticlesHeader?: string; // Padrão: Autor de mais de uma centena de Artigos Jurídicos Publicados
    curriculumBooksHeader?: string; // Padrão: Autor de Livros Digitais Publicados:
    curriculumLiteratureTags?: string; // Padrão: Palestras · Cursos · Mentorias · Workshops
    curriculumLiteratureItems?: string[];
    curriculumBooksList?: string[];
    curriculumDocenciaTitle?: string; // Título Box 5 (Padrão: DOCÊNCIA)
    curriculumDocenciaItems?: string[];
    curriculumBtnBooksText?: string; // Texto do botão final (Padrão: Livros Digitais Publicados)
    specialties: string[];
    differences: string[];
    signatureImageUrl?: string;
    secondaryPhotoUrl?: string;
    saibaMaisBtn?: string;
    btnConsultation?: string;
    btnLivros?: string;
    counterTitle?: string;
    counterSub?: string;
    counterYears?: number;
    counterSuffix?: string;
    modalBio1?: string;
    modalBio2?: string;
    curriculumClosingP1?: string; // Síntese de Encerramento Parágrafo 1 (Item 64)
    curriculumClosingP2?: string; // Síntese de Encerramento Parágrafo 2 (Item 64)
  };
  practiceAreas: PracticeArea[];
  excellenceSolutions: ExcellenceSolution[];
  publications: Publication[];
  digitalBooks: DigitalBook[];
  caseStudies: CaseStudy[];
  slide2?: {
    eyebrow?: string;
    title?: string;
    titleHighlight?: string;
    titleWhite?: string; // Título branco (Item 80: PLANEJAMENTO )
    titleGold?: string;  // Título dourado (Item 80: PATRIMONIAL 4.0)
    paragraph1?: string;
    paragraph2?: string;
    paragraph3?: string;
    paragraph4?: string;
    callout1?: string;
    callout2?: string;
    buttonText?: string;
    boxTitle?: string;
    boxText?: string;
    costBoxTitle?: string; // Box comparativo custos (Item 80: COMPARATIVO DE CUSTOS: INVENTÁRIO X HOLDING FAMILIAR)
    costBoxText?: string;  // Texto comparativo custos (Item 80)
    photoCardTitle?: string;    // Box sob foto família (Item 80: O PLANEJAMENTO 4.0 EVITA A PERDA PATRIMONIAL...)
    photoCardSubtitle?: string; // Box sob foto família (Item 80: VOCÊ JÁ FEZ O SEU PLANEJAMENTO PATRIMONIAL 4.0?)
    photoCardImageUrl?: string; // Imagem do box acima de "O Planejamento 4.0 evita a perda patrimonial..." (Item 119)
    rightCardTitle?: string;
    rightCardSub?: string;
    rightCardText?: string;
    rightCardBtn?: string;
    badgeTitle?: string;
    badgeSubtitle?: string;
    badgeYears?: string;
    sampleAcquisition?: string;
    sampleMarket?: string;
    sampleCapitalGain?: string;
    inventoryTotal?: string;
    holdingTotal?: string;
    savingsAmount?: string;
    savingsPercentage?: string;
  };
  nationalPresence?: {
    kicker?: string;
    title?: string;
    titleHighlight?: string;
    content?: string; // Conteúdo rico total para página Presença Nacional Digital (Item 81 e 82)
    paragraph1?: string;
    paragraph2?: string;
    paragraph3?: string;
    quoteBox?: string;
    card1Text?: string;
    card2Text?: string;
    card3Text?: string;
    badgeStatus?: string;
    badgeStates?: string;
    mapImageUrl?: string;
  };
  centennialLegacy?: {
    goldKicker?: string;
    modalKicker?: string; // Frase dourada do modal Saiba Mais (Item 63: EXCELÊNCIA JURÍDICA DESDE 1908)
    title?: string;
    titleHighlight?: string;
    titleWhite?: string; // Título branco (Item 84: O LEGADO)
    titleGold?: string;  // Título dourado (Item 84: CENTENÁRIO)
    content?: string;    // Conteúdo rico total para página O Legado Centenário (Item 81 e 84)
    subtitle?: string;
    paragraph1?: string;
    paragraph2?: string;
    events?: {
      year: string;
      title: string;
      lawyers: string[];
      description: string;
    }[];
    signatureImageUrl?: string;
    sealImageUrl?: string;
    buttonText?: string;
    card40Title?: string;
    card40Kicker?: string;
    card40Text?: string;
    sealName?: string;
    sealSubtitle?: string;
    sub1908?: string;
    sub1935?: string;
    sub1951?: string;
    sub1915?: string;
    sub1986?: string;
    sub2026?: string;
  };
  holdingFamiliar?: {
    sectionKicker?: string;
    sectionTitle?: string;
    sectionHighlight?: string;
    paragraph1?: string;
    paragraph2?: string;
    paragraph3?: string;
    cardImageUrl?: string;
    cardTitle?: string;
    cardText?: string;
    cardBadge?: string;
    boxWhatIsTitle?: string;
    boxWhatIsHeading?: string;
    boxWhatIsText?: string;
    boxWhyTitle?: string;
    boxWhyText?: string;
    benefitsKicker?: string;
    benefitsTitle?: string;
    benefitsFooter?: string;
    benefits?: string[];
    tableTitle?: string;
    tableSubtitle?: string;
    savingsBoxTitle?: string;
    tableSavingsText?: string;
    content?: string;
    modalTitle?: string;
    modalIntro?: string;
    modalDifferenceTitle?: string;
    modalDifferenceText?: string;
  };
  practiceAreasHeader?: {
    kicker?: string;
    title?: string;
    titleWhite?: string;
    titleGold?: string;
    titleHighlight?: string;
    description?: string;
  };
  excellenceSolutionsHeader?: {
    kicker?: string;
    title?: string;
    titleHighlight?: string;
    description1?: string;
    description2?: string;
  };
  publicationsSection?: {
    kicker?: string;
    goldKicker?: string;
    subtitle?: string;
    titleWhite?: string;
    titleGold?: string;
    paragraph1?: string;
    paragraph2?: string;
    paragraph3?: string;
  };
  booksSection?: {
    goldKicker?: string;
    titleWhite?: string;
    titleGold?: string;
    paragraph1?: string;
    paragraph2?: string;
    paragraph3?: string;
  };
  digitalConsultation?: {
    sectionKicker?: string;
    sectionTitle?: string;
    sectionHighlight?: string;
    description?: string;
    point1?: string;
    point2?: string;
    btnSchedule?: string;
    btnWhatsApp?: string;
    bgImageUrl?: string;
    cardImageUrl?: string;
    cardBadge?: string;
    cardTitle?: string;
    cardSubtitle?: string;
  };
  footer?: {
    institutionalParagraph1?: string;
    institutionalParagraph2?: string;
    textCol1Paragraph1?: string;
    textCol1Paragraph2?: string;
    copyrightText?: string;
    oabComplianceText?: string;
    oabDisclaimer?: string;
  };
  urgentHotline?: {
    badge?: string;
    title?: string;
    phoneText?: string;
    oabText?: string;
  };
  academiaLeao?: {
    kicker?: string;
    title?: string;
    subtitle?: string;
    description1?: string;
    description2?: string;
    content?: string;
    paragraph1?: string;
    paragraph2?: string;
    paragraph3?: string;
    phraseGold?: string;
    speakerText?: string;
    btnWhatsApp?: string;
    lectureBoxTitle?: string;
    lecturePhotoUrl?: string;
    lectureCaption?: string;
    ctaPrompt?: string;
    ctaButtonText?: string;
  };
  articleSignature?: ArticleSignatureConfig;
  holdingLanding?: HoldingLandingConfig;
  gestaoJuridica?: GestaoJuridicaConfig;
}

export interface GestaoJuridicaConfig {
  kickerBadge?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  introParagraph1?: string;
  introParagraph2?: string;
  btnVoltarText?: string;
  btnCtaHeroText?: string;
  frentesSectionKicker?: string;
  frentesSectionTitle?: string;
  frentesSectionSubtitle?: string;
  frentesSectionDesc?: string;
  // Frente 1: Organizacional
  frente1Badge?: string;
  frente1Title?: string;
  frente1Subtitle?: string;
  frente1Desc?: string;
  frente1BoxTitle?: string;
  frente1Card1Title?: string;
  frente1Card1Desc?: string;
  frente1Card2Title?: string;
  frente1Card2Desc?: string;
  frente1Card3Title?: string;
  frente1Card3Desc?: string;
  frente1Card4Title?: string;
  frente1Card4Desc?: string;
  frente1Conclusion?: string;
  // Frente 2: Judicial
  frente2Badge?: string;
  frente2Title?: string;
  frente2Subtitle?: string;
  frente2Desc?: string;
  frente2Pilar1Title?: string;
  frente2Pilar1Desc?: string;
  frente2Pilar2Title?: string;
  frente2Pilar2Desc?: string;
  frente2Pilar3Title?: string;
  frente2Pilar3Desc?: string;
  frente2Impact?: string;
  // Seção de Conversão / Agendamento
  ctaKicker?: string;
  ctaTitle?: string;
  ctaDesc?: string;
  ctaHighlight1?: string;
  ctaHighlight2?: string;
  ctaHighlight3?: string;
  ctaButtonText?: string;
}

export interface HoldingLandingFaqItem {
  q: string;
  a: string;
}

export interface HoldingLandingConfig {
  heroEyebrow?: string;
  heroTitle?: string;
  heroTitleHighlight?: string;
  heroSubtitle?: string;
  heroParagraph1?: string;
  heroParagraph2?: string;
  heroParagraph3?: string;
  heroParagraph4?: string;
  heroParagraph5?: string;
  heroBtnViabilidade?: string;
  heroBtnCustos?: string;
  heroBgUrl?: string;
  showcaseTitle?: string;
  showcaseText?: string;
  showcaseBadge?: string;
  showcaseImageUrl?: string;
  problemsKicker?: string;
  problemsTitle?: string;
  problemsSubtitle?: string;
  problemsList?: string[];
  strategyKicker?: string;
  strategyTitle?: string;
  strategyParagraph1?: string;
  strategyParagraph2?: string;
  strategyParagraph3?: string;
  advantagesKicker?: string;
  advantagesTitle?: string;
  advantagesList?: string[];
  tableKicker?: string;
  tableTitle?: string;
  tableSubtitle?: string;
  aquisicaoValor?: string;
  mercadoValor?: string;
  itcmdInventario?: string;
  itcmdHolding?: string;
  honorariosInventario?: string;
  honorariosHolding?: string;
  custasInventario?: string;
  custasHolding?: string;
  certidoesInventario?: string;
  certidoesHolding?: string;
  ganhoCapitalInventario?: string;
  ganhoCapitalHolding?: string;
  registroInventario?: string;
  registroHolding?: string;
  totalInventario?: string;
  totalHolding?: string;
  economiaValor?: string;
  economiaPercentual?: string;
  ctaBoxTitle?: string;
  ctaBoxText?: string;
  ctaBoxBtnViabilidade?: string;
  ctaBoxBtnWhatsApp?: string;
  targetTitle?: string;
  targetSubtitle?: string;
  targetIntro?: string;
  targetList?: string[];
  drAldoKicker?: string;
  drAldoTitle?: string;
  drAldoPhotoUrl?: string;
  drAldoCaption?: string;
  drAldoBio1?: string;
  drAldoBio2?: string;
  drAldoBio3?: string;
  drAldoBio4?: string;
  faqKicker?: string;
  faqTitle?: string;
  faqs?: HoldingLandingFaqItem[];
  doubtTitle?: string;
  doubtText?: string;
  doubtBtnText?: string;
  footerCopyright?: string;
}
