import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Scale } from 'lucide-react';
import heroNovoFundoImg from '../assets/images/novofundohero.jpg';
import heroNovoFundoMobileImg from '../assets/images/novofundohero_mobile.jpg';
import holdingFamilyHeroBg from '../assets/images/holding_family_hero_bg.jpg';
import holdingFamilyMobileBg from '../assets/images/holding_family_mobile.jpg';
import { useSite } from '../context/SiteContext';
import { RichTextRenderer } from '../utils/richTextUtils';

interface HeroSliderProps {
  onOpenConsultation: () => void;
  onGoToLandingPage: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onOpenConsultation,
  onGoToLandingPage
}) => {
  const { siteConfig } = useSite();
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isCostModalOpen, setIsCostModalOpen] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const hl = siteConfig.holdingLanding;
  const hf = siteConfig.holdingFamiliar;

  // Pausa o avanço automático do slide quando o usuário rolar para fora do Hero ou abrir o modal (Item 133: zero movimento involuntário)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Auto advance slide com tempo customizado por slide (Item 61) — apenas enquanto o Hero está visível e o modal fechado
  useEffect(() => {
    if (!isHeroVisible || isCostModalOpen) return;
    const s1Duration = Math.max(3, (siteConfig.hero?.slide1Duration || 18)) * 1000;
    const s2Duration = Math.max(3, (siteConfig.hero?.slide2Duration || 18)) * 1000;
    const currentDuration = currentSlide === 0 ? s1Duration : s2Duration;

    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, currentDuration);

    return () => clearTimeout(timer);
  }, [currentSlide, isHeroVisible, isCostModalOpen, siteConfig.hero?.slide1Duration, siteConfig.hero?.slide2Duration]);

  const handleWhatsAppSlide1 = () => {
    const phone = siteConfig.contact.whatsappNumber || '5551998088998';
    const text = encodeURIComponent(
      'Olá ALDO LEÃO ADVOCACIA ESTRATÉGICA, gostaria de agendar uma Consulta Jurídica Digital.'
    );
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  };

  return (
    <section ref={sectionRef} id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 sm:pt-24 md:pt-28 pb-8 md:pb-14 bg-[#050B14]">
      {/* Background Images ajustadas com versões dedicadas para Mobile (9:16) e Desktop (16:9) e Animação Flutuante Ken Burns (Decision) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Slide 1: Imagem da Justiça e Balança equilibrada com contraste escuro para máxima legibilidade do texto */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === 0 ? 'opacity-85 sm:opacity-80 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <picture className="w-full h-full block overflow-hidden">
            <source media="(max-width: 768px)" srcSet={siteConfig.hero?.heroImageMobileUrl || '/img/novofundohero_mobile.jpg'} />
            <img
              src={siteConfig.hero?.heroImageUrl || '/img/novofundohero.jpg'}
              alt="Ambiente Jurídico Centenário - Tradição e Justiça"
              loading="eager"
              fetchPriority="high"
              style={{
                filter: `brightness(${(siteConfig.hero?.slide1Brightness ?? 85) / 100}) contrast(1.08)`
              }}
              className={`w-full h-[125%] object-cover object-top md:object-[72%_top] scale-110 lg:scale-[1.22] origin-[70%_top] transform-gpu ${
                currentSlide === 0 ? 'animate-hero-panzoom-1' : ''
              }`}
            />
          </picture>
          {/* Película escura configurável no CMS para legibilidade nobre */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              backgroundColor: '#050B14',
              opacity: (siteConfig.hero?.slide1OverlayOpacity ?? 45) / 100
            }}
          />
        </div>

        {/* Slide 2: Imagem da Família Multigeracional com Pan-Zoom Flutuante e fundo equilibrado */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            currentSlide === 1 ? 'opacity-80 sm:opacity-75 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <picture className="w-full h-full block overflow-hidden">
            <source media="(max-width: 768px)" srcSet={siteConfig.hero?.heroSlide2ImageMobileUrl || holdingFamilyMobileBg} />
            <img
              src={siteConfig.hero?.heroSlide2ImageUrl || holdingFamilyHeroBg}
              alt="Holding Familiar - Perpetuação do Patrimônio Familiar"
              style={{
                filter: `brightness(${(siteConfig.hero?.slide2Brightness ?? 90) / 100}) contrast(1.05)`
              }}
              className={`w-full h-full object-cover object-top md:object-[center_20%] transform-gpu origin-[50%_25%] ${
                currentSlide === 1 ? 'animate-hero-panzoom-2' : ''
              }`}
            />
          </picture>
          {/* Película escura configurável */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              backgroundColor: '#050B14',
              opacity: (siteConfig.hero?.slide2OverlayOpacity ?? 35) / 100
            }}
          />
        </div>

        {/* Overlays cinematográficos suaves: gradiente lateral para texto à esquerda mantendo a base totalmente nítida */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050B14]/60 via-transparent to-[#050B14]/40 md:bg-gradient-to-r md:from-[#050B14]/95 md:via-[#050B14]/75 md:to-transparent pointer-events-none" />
      </div>

      {/* Background ambient luxury lighting suave sem clarear o fundo */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-20 left-10 w-[500px] h-[500px] bg-[#0E1F3D]/40 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Slider Controls */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentSlide(0)}
              className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                currentSlide === 0
                  ? 'w-12 bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)]'
                  : 'w-3 bg-slate-700/80 hover:bg-slate-500'
              }`}
              aria-label="Slide 1 - Tradição Jurídica Desde 1908"
            />
            <button
              onClick={() => setCurrentSlide(1)}
              className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                currentSlide === 1
                  ? 'w-12 bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.6)]'
                  : 'w-3 bg-slate-700/80 hover:bg-slate-500'
              }`}
              aria-label="Slide 2 - Planejamento Patrimonial 4.0"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentSlide((prev) => (prev === 0 ? 1 : 0))}
              className="p-2.5 rounded-full bg-[#0A1730] border border-[#D4AF37]/40 text-slate-300 hover:text-[#F6E27A] hover:border-[#D4AF37] hover:scale-110 active:scale-95 transition-all duration-300 shadow-md cursor-pointer group"
              aria-label="Slide anterior"
            >
              <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev === 0 ? 1 : 0))}
              className="p-2.5 rounded-full bg-[#0A1730] border border-[#D4AF37]/40 text-slate-300 hover:text-[#F6E27A] hover:border-[#D4AF37] hover:scale-110 active:scale-95 transition-all duration-300 shadow-md cursor-pointer group"
              aria-label="Próximo slide"
            >
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Animated Slides Container com Grid Sobreposto para Zero Layout Shift (Item 90 e 103) */}
        <div className="relative min-h-0 lg:min-h-[460px] grid grid-cols-1 grid-rows-1">
          {/* SLIDE 1: Tradição Jurídica Desde 1908 */}
          <div
            className={`col-start-1 row-start-1 w-full grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 items-start lg:items-center content-start transition-opacity duration-700 ease-in-out ${
              currentSlide === 0
                ? 'grid opacity-100 visible z-10 pointer-events-auto'
                : 'grid opacity-0 invisible z-0 pointer-events-none'
            }`}
          >
            <div className="lg:col-span-7 flex flex-col justify-center text-left">
              {/* Item 2, 46 e 115: Kicker editável ("ALDO LEÃO ADVOCACIA ESTRATÉGICA") */}
              <div className="mb-3">
                <span className="inline-block font-cinzel text-xs sm:text-sm font-bold tracking-[0.16em] sm:tracking-[0.24em] text-[#E5C158] uppercase">
                  {siteConfig.hero.kicker ?? 'ALDO LEÃO'}{' '}
                  <strong className="font-black text-white">{siteConfig.hero.kickerSub ?? 'ADVOCACIA ESTRATÉGICA'}</strong>
                </span>
              </div>

              {/* Título: TRADIÇÃO JURÍDICA DESDE 1908 (Item 3) */}
              <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12] mb-3.5 [text-wrap:balance]">
                {siteConfig.hero.titlePart1 || 'TRADIÇÃO JURÍDICA'}{' '}
                <span className="gold-text-gradient">{siteConfig.hero.titleHighlight || 'DESDE 1908'}</span>
              </h1>

              {/* Descrição com fundo sutilmente escurecido e suporte total a múltiplos parágrafos (Itens 91, 92, 95) */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-[#040914]/40 border border-[#D4AF37]/20 backdrop-blur-[3px] shadow-lg mb-3.5">
                <RichTextRenderer
                  content={
                    siteConfig.hero.description ||
                    'Desde 1908, o escritório de advocacia mais antigo do Brasil une tradição jurídica, experiência e inovação na proteção e perpetuação de legados familiares. Com sede em Porto Alegre e atuação digital em todo o território nacional, o Dr. Aldo Leão representa a terceira geração da família na Advocacia Estratégica (1986), sendo referência em Planejamento Patrimonial 4.0 via Holding Familiar, Proteção Patrimonial e Sucessão Empresarial.'
                  }
                  className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans-body font-light"
                />
              </div>

              {/* Box: EXCELÊNCIA JURÍDICA CENTENÁRIA EM TRÊS GERAÇÕES (Item 3 e 79) */}
              <div className="p-3 rounded-lg bg-[#0E1F3D]/80 border border-[#D4AF37]/40 mb-3.5 shadow-md card-hover-interactive">
                <RichTextRenderer
                  content={siteConfig.hero.tagline || 'EXCELÊNCIA JURÍDICA CENTENÁRIA EM TRÊS GERAÇÕES'}
                  className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] tracking-wider uppercase"
                />
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-3.5">
                <button
                  onClick={handleWhatsAppSlide1}
                  className="btn-gold-luxury group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded text-xs font-bold uppercase tracking-wider text-[#050B14] bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] cursor-pointer shadow-[0_0_25px_rgba(212,175,55,0.35)]"
                >
                  <span>{siteConfig.hero.cta1Text || 'AGENDAR CONSULTA DIGITAL'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

                <button
                  onClick={onGoToLandingPage}
                  className="btn-secondary-luxury inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded text-xs font-semibold tracking-wider text-slate-200 border border-[#D4AF37]/40 bg-[#0A1730] cursor-pointer"
                >
                  <span>{siteConfig.hero.cta2Text || 'CONHEÇA O PLANEJAMENTO 4.0'}</span>
                </button>
              </div>

              {/* Box 2: ADVOCACIA ESTRATÉGICA (Item 79 e 103: Totalmente Editável e sem espaço excessivo para o box da Logo) */}
              <div className="w-full">
                <div className="p-3.5 rounded-xl bg-[#071122] border border-[#D4AF37]/35 text-left card-hover-interactive">
                  <span className="text-[10px] uppercase tracking-wider text-[#E5C158] font-bold block mb-0.5">
                    {siteConfig.hero.box2Kicker || 'Excelência Jurídica Centenária'}
                  </span>
                  <h4 className="font-cinzel text-xs sm:text-sm font-bold text-white mb-1 uppercase">
                    {siteConfig.hero.box2Title || 'ADVOCACIA ESTRATÉGICA'}
                  </h4>
                  <RichTextRenderer
                    content={
                      siteConfig.hero.box2Text ||
                      'Um legado jurídico familiar construído desde 1908, que atravessa três gerações e se traduz em uma Advocacia Estratégica que integra conhecimentos multidisciplinares, planejamento e inteligência jurídica.'
                    }
                    className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-sans-body"
                  />
                </div>
              </div>
            </div>

            {/* Right Column Visual (Logomarca Oficial do Leão - Box Estático sem espaço excessivo - Itens 95 e 103) */}
            <div className="lg:col-span-5 relative flex flex-col justify-start lg:justify-center mt-1 lg:mt-0">
              <div className="relative w-full max-w-md lg:max-w-none mx-auto">
                <div className="absolute -inset-2 bg-gradient-to-tr from-[#D4AF37]/60 via-[#F6E27A]/30 to-[#D4AF37]/15 rounded-2xl blur-xl opacity-85" />
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#D4AF37]/50 bg-[#0A1424] shadow-2xl photo-luxury-frame">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0A1424] relative flex items-center justify-center p-3.5 sm:p-4">
                    <img
                      src={siteConfig.hero?.slide1CardImageUrl || '/img/logo.jpg'}
                      alt="Aldo Leão Advocacia Estratégica"
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-contain rounded-xl sm:rounded-2xl filter drop-shadow-[0_2px_14px_rgba(212,175,55,0.4)] animate-lion-breath"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/img/logo.png';
                      }}
                    />
                  </div>
                </div>

                {/* Card logo abaixo do box da logomarca (Item 79 e 103: Totalmente Editável e perfeitamente ajustado) */}
                <div className="relative mt-2 p-3 rounded-2xl bg-[#0A1424] border border-[#D4AF37]/50 flex items-center justify-between shadow-2xl">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37]/25 border border-[#D4AF37]/70 flex items-center justify-center text-[#F6E27A] shrink-0">
                      <Scale className="w-4 h-4 text-[#E5C158]" />
                    </div>
                    <div>
                      <p className="font-cinzel text-xs font-bold text-white uppercase tracking-wider">
                        {siteConfig.hero.logoCardTitle || 'ALDO LEÃO ADVOCACIA ESTRATÉGICA'}
                      </p>
                      <p className="text-[10px] text-[#E5C158] font-bold">
                        {siteConfig.hero.logoCardSubtitle || 'Excelência Jurídica Desde 1908'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 2: Planejamento Patrimonial 4.0 */}
          <div
            className={`col-start-1 row-start-1 w-full grid-cols-1 lg:grid-cols-12 gap-3.5 lg:gap-8 items-start lg:items-center content-start transition-opacity duration-700 ease-in-out ${
              currentSlide === 1
                ? 'grid opacity-100 visible z-10 pointer-events-auto'
                : 'grid opacity-0 invisible z-0 pointer-events-none'
            }`}
          >
            <div className="lg:col-span-7 flex flex-col justify-center text-left">
              {/* Texto acima do título: HOLDING FAMILIAR em dourado sem a letra 'A' */}
              <div className="text-xs uppercase tracking-[0.24em] font-bold mb-3 text-[#E5C158]">
                {siteConfig.slide2?.eyebrow || 'HOLDING FAMILIAR'}
              </div>

              {/* Título: PLANEJAMENTO em branco e PATRIMONIAL 4.0 em dourado na linha abaixo (Itens 124 e 135) */}
              <h1 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] mb-3.5">
                <span className="block text-white">{(siteConfig.slide2?.titleWhite ?? 'PLANEJAMENTO').trim()}</span>
                <span className="block gold-text-gradient">{(siteConfig.slide2?.titleGold ?? 'PATRIMONIAL 4.0').trim()}</span>
              </h1>

              {/* Texto principal do Slide 2 com suporte completo a formatação visual, múltiplos parágrafos e sem duplicação (Itens 80, 91, 92, 96, 112) */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-[#040914]/40 border border-[#D4AF37]/20 backdrop-blur-[3px] shadow-lg mb-3.5">
                <RichTextRenderer
                  content={
                    siteConfig.slide2?.paragraph1 ||
                    'Proteja, organize e perpetue o seu legado com a inteligência jurídica e a segurança estratégica de nossos especialistas.\n\nA Holding Familiar é a solução jurídica de vanguarda para a proteção do patrimônio e da/s empresa/s, com vistas à sua perpetuação.\n\nCom expertise centenária, a ALDO LEÃO ADVOCACIA ESTRATÉGICA desenvolve avançadas modelagens empresariais e patrimoniais personalizadas para você e sua família.\n\nAgende hoje, o seu Diagnóstico de Viabilidade e saiba porque o Planejamento Patrimonial 4.0 via Holding Familiar é a solução jurídica inteligente e eficaz para a perpetuação do seu legado.'
                  }
                  className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans-body font-light"
                />
              </div>

              {/* Box do Slide 2 conforme Item 3 e 27 */}
              <div className="p-3 rounded-lg bg-[#0E1F3D]/80 border border-[#D4AF37]/40 mb-4 shadow-md card-hover-interactive">
                <RichTextRenderer
                  content={
                    siteConfig.slide2?.callout1 ||
                    'QUE LEGADO VOCÊ VAI DEIXAR AOS SEUS HERDEIROS? A Alta Perda Patrimonial do Inventário ou o Planejamento Patrimonial 4.0 que evita o Inventário?'
                  }
                  className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] tracking-wider uppercase"
                />
              </div>

              {/* Botão "Planejamento Patrimonial 4.0" que abre a landing page */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-4">
                <button
                  onClick={onGoToLandingPage}
                  className="btn-gold-luxury group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded text-xs sm:text-sm font-bold uppercase tracking-wider text-[#050B14] bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] cursor-pointer shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                >
                  <span>{siteConfig.slide2?.buttonText || 'Planejamento Patrimonial 4.0'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>

            {/* Right Column Slide 2: Card de Custos e Foto Holding Familiar com Card abaixo (Item 80: Totalmente Editável) */}
            <div
              className={`lg:col-span-5 relative flex flex-col gap-4 justify-center transition-all duration-500 ease-out transform ${
                currentSlide === 1 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-6'
              }`}
            >
              <div className="flex flex-col gap-4">
                {/* Card Comparativo de Custos (Item 80: Editável) */}
                <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#0B1A35] to-[#071122] border-2 border-[#D4AF37]/60 shadow-2xl text-left card-hover-interactive">
                  <div className="border-b border-[#D4AF37]/30 pb-3 mb-3">
                    <h3 className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] uppercase tracking-wider leading-snug">
                      {siteConfig.slide2?.costBoxTitle || 'COMPARATIVO DE CUSTOS: INVENTÁRIO X HOLDING FAMILIAR'}
                    </h3>
                  </div>

                  <RichTextRenderer
                    content={
                      siteConfig.slide2?.costBoxText ||
                      'Você sabia que o processo de Inventário acarreta aos seus herdeiros uma Alta Perda Patrimonial e Financeira que é evitada pelo PLANEJAMENTO PATRIMONIAL 4.0?'
                    }
                    className="text-xs text-slate-200 leading-relaxed mb-4 font-normal"
                  />

                  <button
                    onClick={() => setIsCostModalOpen(true)}
                    className="btn-gold-luxury w-full py-3 px-4 rounded-lg text-xs font-bold uppercase tracking-wider text-[#050B14] bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] text-center cursor-pointer shadow-lg"
                  >
                    VER OS CUSTOS
                  </button>
                </div>

                {/* Foto Holding Familiar (Item 119: Imagem do box acima de "O Planejamento 4.0 evita a perda patrimonial..." totalmente editável) */}
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#D4AF37]/60 bg-[#070F1E] shadow-2xl card-hover-interactive group photo-luxury-frame">
                  <div className="aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden bg-[#0A1424] relative flex items-center justify-center p-2.5 sm:p-3">
                    <img
                      src={siteConfig.slide2?.photoCardImageUrl || '/img/holding-familiar-1.jpg'}
                      alt="Holding Familiar - Planejamento Patrimonial 4.0"
                      className="w-full h-full object-contain rounded-xl sm:rounded-2xl animate-section-photo-float group-hover:scale-105 transition-transform duration-700 ease-out"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/img/holding-familiar-1.jpg';
                      }}
                    />
                  </div>
                </div>

                {/* Card com a balança e os textos logo abaixo do box da foto (Item 80: Editável) */}
                <div className="p-3.5 rounded-2xl bg-[#070F1E] border border-[#D4AF37]/50 flex items-center gap-3 text-left shadow-xl">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 flex items-center justify-center text-[#F6E27A] shrink-0">
                    <Scale className="w-4 h-4 text-[#E5C158]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-cinzel text-[11px] sm:text-xs font-bold text-white uppercase leading-snug">
                      {siteConfig.slide2?.photoCardTitle || 'O PLANEJAMENTO 4.0 EVITA A PERDA PATRIMONIAL DOS HERDEIROS NO INVENTÁRIO'}
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#E5C158] font-bold mt-0.5">
                      {siteConfig.slide2?.photoCardSubtitle || 'VOCÊ JÁ FEZ O SEU PLANEJAMENTO PATRIMONIAL 4.0?'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Tabela Comparativa de Custos Completa (Inventário x Holding Familiar) */}
      {isCostModalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setIsCostModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#071122] border border-[#D4AF37]/60 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-[#D4AF37]/30 flex items-center justify-between bg-gradient-to-r from-[#0E1F3D] to-[#071122]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#F6E27A]">
                  <Scale className="w-5 h-5 text-[#E5C158]" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white font-cinzel">
                    INVENTÁRIO x HOLDING FAMILIAR
                  </h3>
                  <p className="text-[11px] text-[#E5C158]">
                    Tabela Comparativa de Custos Patrimoniais
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCostModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#050B14] border border-[#D4AF37]/40 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
                aria-label="Fechar"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-left">
              <RichTextRenderer
                content={
                  siteConfig.holdingFamiliar?.tableSubtitle ||
                  siteConfig.holdingLanding?.tableSubtitle ||
                  `A título de exemplo, consideramos um patrimônio adquirido por <strong>${siteConfig.slide2?.sampleAcquisition || 'R$ 1.000.000,00'}</strong>, com valor de mercado atual de <strong>${siteConfig.slide2?.sampleMarket || 'R$ 1.500.000,00'}</strong>, tem um ganho de capital de <strong>${siteConfig.slide2?.sampleCapitalGain || 'R$ 500.000,00'}</strong>:`
                }
                className="text-xs text-slate-300 leading-relaxed font-sans-body"
              />

              <div className="overflow-x-auto rounded-lg border border-[#D4AF37]/35">
                <table className="w-full text-xs sm:text-sm text-left border-collapse">
                  <thead className="bg-[#0E1F3D] text-white font-cinzel border-b border-[#D4AF37]/30">
                    <tr>
                      <th className="py-3 px-4 uppercase tracking-wider text-slate-300">DESPESA</th>
                      <th className="py-3 px-4 text-center bg-red-950/40 border-x border-[#D4AF37]/20 uppercase tracking-wider text-red-300">
                        Processo de Inventário
                      </th>
                      <th className="py-3 px-4 text-center bg-[#D4AF37]/20 uppercase tracking-wider text-[#F6E27A] font-bold">
                        Holding Familiar
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 font-sans-body bg-[#050B14]">
                    <tr>
                      <td className="py-3 px-4 text-slate-200">ITCD / ITCMD</td>
                      <td className="py-3 px-4 text-center tabular-nums text-slate-300 bg-red-950/20 border-x border-[#D4AF37]/15">
                        {hl?.itcmdInventario || 'R$ 75.000,00 (5%)'}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums font-semibold text-white bg-[#D4AF37]/10">
                        {hl?.itcmdHolding || 'R$ 60.000,00 (4%)'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-slate-200">Honorários Advocatícios</td>
                      <td className="py-3 px-4 text-center tabular-nums text-slate-300 bg-red-950/20 border-x border-[#D4AF37]/15">
                        {hl?.honorariosInventario || 'R$ 120.000,00 (8%)'}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums font-semibold text-white bg-[#D4AF37]/10">
                        {hl?.honorariosHolding || 'R$ 70.000,00'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-slate-200">Custas de Cartório</td>
                      <td className="py-3 px-4 text-center tabular-nums text-slate-300 bg-red-950/20 border-x border-[#D4AF37]/15">
                        {hl?.custasInventario || 'R$ 12.000,00'}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums font-semibold text-[#25D366] bg-[#D4AF37]/10">
                        {hl?.custasHolding || 'R$ 0,00'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-slate-200">Certidões</td>
                      <td className="py-3 px-4 text-center tabular-nums text-slate-300 bg-red-950/20 border-x border-[#D4AF37]/15">
                        {hl?.certidoesInventario || 'R$ 3.000,00'}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums font-semibold text-[#25D366] bg-[#D4AF37]/10">
                        {hl?.certidoesHolding || 'R$ 0,00'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-slate-200">I.R. Ganho de Capital</td>
                      <td className="py-3 px-4 text-center tabular-nums text-slate-300 bg-red-950/20 border-x border-[#D4AF37]/15">
                        {hl?.ganhoCapitalInventario || 'R$ 75.000,00'}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums font-semibold text-[#25D366] bg-[#D4AF37]/10">
                        {hl?.ganhoCapitalHolding || 'R$ 0,00'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-slate-200">Registro de Imóveis</td>
                      <td className="py-3 px-4 text-center tabular-nums text-slate-300 bg-red-950/20 border-x border-[#D4AF37]/15">
                        {hl?.registroInventario || 'R$ 12.000,00'}
                      </td>
                      <td className="py-3 px-4 text-center tabular-nums font-semibold text-white bg-[#D4AF37]/10">
                        {hl?.registroHolding || 'R$ 3.000,00'}
                      </td>
                    </tr>
                    <tr className="border-t-2 border-[#D4AF37]/50 font-bold text-sm bg-[#0E1F3D]/70">
                      <td className="py-3.5 px-4 text-white uppercase font-cinzel text-sm">Custo Total</td>
                      <td className="py-3.5 px-4 text-center tabular-nums text-red-400 bg-red-950/40 border-x border-[#D4AF37]/20 text-sm sm:text-base">
                        {hl?.totalInventario || 'R$ 297.000,00'}
                      </td>
                      <td className="py-3.5 px-4 text-center tabular-nums text-[#F6E27A] bg-[#D4AF37]/25 text-base sm:text-lg">
                        {hl?.totalHolding || 'R$ 133.000,00'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-[#0E1F3D] to-[#071122] border border-[#D4AF37]/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#E5C158] font-bold block">
                    {hf?.savingsBoxTitle || 'Economia com a Holding Familiar'}
                  </span>
                  <RichTextRenderer
                    content={hf?.tableSavingsText || 'Preservação patrimonial e liquidez garantida'}
                    className="text-[11px] text-slate-300"
                  />
                </div>
                <div className="text-right">
                  <span className="font-cinzel text-xl sm:text-2xl font-black text-[#25D366] block tabular-nums">
                    {hl?.economiaValor || siteConfig.slide2?.savingsAmount || 'R$ 164.000,00'}
                  </span>
                  <span className="text-xs text-white font-semibold block">
                    correspondente a {hl?.economiaPercentual || siteConfig.slide2?.savingsPercentage || '55,21%'}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#050B14] border-t border-[#D4AF37]/30 flex justify-end gap-3">
              <button
                onClick={() => setIsCostModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 cursor-pointer"
              >
                Fechar
              </button>
              <button
                onClick={() => {
                  setIsCostModalOpen(false);
                  onGoToLandingPage();
                }}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] text-[#050B14] text-xs font-bold uppercase tracking-wider hover:brightness-110 cursor-pointer shadow-md"
              >
                SAIBA MAIS
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
