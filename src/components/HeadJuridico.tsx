import React, { useState, useEffect, useRef } from 'react';
import { Scale, CheckCircle2, X, PhoneCall, BookOpen, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { RichTextRenderer, isRichContentEmpty } from '../utils/richTextUtils';

interface HeadJuridicoProps {
  onOpenConsultation: () => void;
  onGoToLandingPage?: () => void;
}

export const HeadJuridico: React.FC<HeadJuridicoProps> = ({
  onOpenConsultation
}) => {
  const { siteConfig } = useSite();
  const [curriculumModalOpen, setCurriculumModalOpen] = useState(false);

  // Contador de 40 anos animado (Item 21)
  const currentYear = 2026;
  const targetYears = currentYear - 1986; // 40
  const [count, setCount] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.15 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let start = 0;
    const duration = 2800; // Item 8: velocidade reduzida do contador para leitura suave
    const stepTime = Math.max(30, Math.floor(duration / targetYears));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= targetYears) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, targetYears]);

  const scrollToLivros = () => {
    setCurriculumModalOpen(false);
    const el = document.getElementById('livros');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppConsultation = () => {
    const rawPhone = siteConfig.contact?.whatsappNumber || '5551998088998';
    const cleanPhone = rawPhone.replace(/\D/g, '') || '5551998088998';
    const message = encodeURIComponent(
      'Olá ALDO LEÃO ADVOCACIA ESTRATÉGICA, gostaria de falar com um Advogado especialista e agendar uma Consulta Virtual.'
    );
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const f = siteConfig.founder;

  return (
    <section id="head-juridico" className="py-20 md:py-28 bg-[#060D1A] relative border-t border-[#D4AF37]/20 overflow-hidden w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header da Seção: ADVOCACIA ESTRATÉGICA DESDE 1986, Dr. ALDO LEÃO e LIDERANÇA JURÍDICA E TRADIÇÃO DE VANGUARDA (Item 86) */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-fade-up">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#E5C158] font-bold mb-2">
            <span>{f?.initialGoldPhrase || f?.sectionKicker || 'ADVOCACIA ESTRATÉGICA DESDE 1986'}</span>
          </div>

          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-3">
            <span className="text-white">Dr. ALDO</span> <span className="gold-text-gradient">LEÃO</span>
          </h2>

          <p className="font-cinzel text-xs sm:text-sm md:text-base font-bold text-[#E5C158] tracking-[0.2em] uppercase mt-2">
            {f?.sectionSubtitle || 'LIDERANÇA JURÍDICA E TRADIÇÃO DE VANGUARDA'}
          </p>
        </div>

        {/* Main Grid: Foto do escritório e Bio oficial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Coluna Esquerda: Imagem no escritório sem miniaturas, sem badge sobreposta, limpa e elegante (Item 35) */}
          <div className="lg:col-span-5 relative flex justify-center reveal-fade-right">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#D4AF37]/35 via-[#F6E27A]/20 to-transparent rounded-3xl blur-lg opacity-80" />

              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#D4AF37]/60 shadow-2xl bg-[#071122] photo-luxury-frame">
                <div className="aspect-[3/4] relative overflow-hidden bg-[#0A1424] p-2.5 sm:p-3">
                  <img
                    src={f?.photoUrl || '/img/dr-aldo-reuniao.jpg'}
                    alt={`${f?.name || 'Dr. Aldo Leão'} no Escritório`}
                    className="w-full h-full object-cover object-top rounded-xl sm:rounded-2xl animate-photo-soft-zoom hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/img/dr-aldo-foco.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/20 to-transparent opacity-80 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Conteúdo Oficial (Item 86) */}
          <div className="lg:col-span-7 text-left reveal-fade-left">
            <div className="mb-4">
              <p className="font-cinzel text-sm sm:text-base font-bold text-[#E5C158] tracking-widest uppercase">
                {f?.title && f.title !== 'ADVOCACIA ESTRATÉGICA' ? f.title : 'EXCELÊNCIA JURÍDICA CENTENÁRIA'}
              </p>
            </div>

            {/* Texto oficial da página Dr. ALDO LEÃO (Item 81, 86 e 122) */}
            {!isRichContentEmpty(f?.content) ? (
              <RichTextRenderer
                content={f!.content!}
                className="space-y-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans-body mb-4 font-light"
              />
            ) : (
              <div className="space-y-3.5 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans-body mb-4 font-light">
                {f?.bioParagraph1 !== '' && (
                  <RichTextRenderer
                    content={
                      f?.bioParagraph1 ??
                      'Desde 1986, o Dr. Aldo Leão conduz a terceira geração de um legado jurídico familiar iniciado em 1908 pelo Prof. Dr. Arnaldo da Silva Ferreira.'
                    }
                  />
                )}
                {f?.bioParagraph2 !== '' && (
                  <RichTextRenderer
                    content={
                      f?.bioParagraph2 ??
                      'A ALDO LEÃO ADVOCACIA ESTRATÉGICA representa a convergência perfeita entre a tradição institucional centenária e a inovação tecnológica da advocacia avançada.'
                    }
                  />
                )}
                {f?.bioParagraph3 !== '' && (
                  <RichTextRenderer
                    content={
                      f?.bioParagraph3 ??
                      'Com uma trajetória de mais de quatro décadas dedicada à Excelência Jurídica, o Dr. Aldo Leão une o rigor técnico do Direito à inteligência estratégica na gestão patrimonial e empresarial, estruturando soluções voltadas à segurança, à proteção e à perpetuação de ativos familiares e corporativos.'
                    }
                  />
                )}
                {f?.bioParagraph4 !== '' && (
                  <RichTextRenderer
                    content={
                      f?.bioParagraph4 ??
                      'Sua sólida atuação profissional é marcada por uma expressiva contribuição acadêmica e intelectual.'
                    }
                  />
                )}
                {f?.bioParagraph5 !== '' && (
                  <RichTextRenderer
                    content={
                      f?.bioParagraph5 ??
                      'O Dr. Aldo Leão possui extensa produção jurídica, com mais de uma centena de artigos e livros digitais publicados, além de reconhecida experiência em docência superior e palestras sobre temas fundamentais do Direito.'
                    }
                  />
                )}
                {f?.bioParagraph6 !== '' && (
                  <RichTextRenderer
                    content={
                      f?.bioParagraph6 ??
                      'Sob sua liderança, o escritório consolida um modelo de atendimento de altíssimo padrão, unindo a sabedoria de um histórico centenário à agilidade da Gestão Jurídica 4.0. no Planejamento Patrimonial avançado.'
                    }
                  />
                )}
              </div>
            )}

            {/* Assinatura Oficial posicionada IMEDIATAMENTE ABAIXO do texto da página com tamanho configurável (Item 86) */}
            <div className="my-5 flex items-center justify-start">
              <img
                src={f?.signatureImageUrl || '/img/assinatura-gold.png'}
                alt="Assinatura Dr. Aldo Leão"
                style={{
                  height: `${f?.signatureSize || 64}px`,
                  maxHeight: '140px',
                  minHeight: '40px'
                }}
                className="w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(212,175,55,0.5)] opacity-95 animate-signature-glow"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/img/assinatura.png';
                }}
              />
            </div>

            {/* Diferenciais Estratégicos Conforme Item 86 */}
            <div className="space-y-2 mb-6">
              <h4 className="font-cinzel text-xs font-bold text-white uppercase tracking-wider mb-2">
                {f?.differentialsTitle || 'Diferenciais Estratégicos:'}
              </h4>
              <div className="space-y-2 text-xs text-slate-200">
                {(f?.differentials && f.differentials.length > 0 ? f.differentials : [
                  '40 + Anos de Advocacia Estratégica num legado jurídico centenário',
                  'Autor de Livros e Artigos Jurídicos Publicados',
                  'Referência nacional em Planejamento Patrimonial via Holding Familiar',
                  'Atendimento e processos 100% digitais no Brasil'
                ]).map((diff, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
                    <RichTextRenderer as="span" content={diff} />
                  </div>
                ))}
              </div>
            </div>

            {/* Botões: SAIBA MAIS, AGENDAR CONSULTA VIRTUAL (WhatsApp) e LIVROS DIGITAIS */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setCurriculumModalOpen(true)}
                className="px-6 py-3 rounded text-xs font-bold uppercase tracking-wider bg-[#060D1A] border-2 border-[#D4AF37] text-[#F6E27A] hover:bg-[#0E1F3D] hover:text-white transition-all cursor-pointer shadow-md flex items-center gap-2"
              >
                <span>{f?.saibaMaisBtn || 'SAIBA MAIS'}</span>
              </button>

              <button
                onClick={handleWhatsAppConsultation}
                className="px-6 py-3 rounded text-xs font-bold uppercase tracking-wider text-[#050B14] bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.35)] flex items-center gap-2 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{f?.btnConsultation && f.btnConsultation !== 'AGENDAR CONSULTA DIGITAL' ? f.btnConsultation : 'AGENDAR CONSULTA VIRTUAL'}</span>
              </button>

              <button
                onClick={scrollToLivros}
                className="px-6 py-3 rounded text-xs font-semibold uppercase tracking-wider text-slate-200 border border-[#D4AF37]/40 bg-[#0A1730] hover:bg-[#0E1F3D] hover:text-[#F6E27A] hover:border-[#D4AF37] transition-all flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#E5C158]" />
                <span>{f?.btnLivros || 'LIVROS DIGITAIS'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Item 87: Contador com frases editáveis dourada e branca */}
        <div ref={counterRef} className="pt-8 border-t border-[#D4AF37]/25 reveal-scale">
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#071122] via-[#0E1F3D] to-[#071122] border border-[#D4AF37]/35 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#E5C158] flex items-center justify-center text-[#071122] shadow-[0_0_15px_rgba(212,175,55,0.4)] shrink-0">
                <Scale className="w-7 h-7 text-[#071122]" />
              </div>
              <div>
                <p className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] uppercase tracking-wider">
                  {f?.counterGoldPhrase || 'ADVOCACIA ESTRATÉGICA DE EXCELÊNCIA'}
                </p>
                <p className="text-xs text-white font-medium">
                  {f?.counterWhitePhrase || 'DESDE 1986 NUM LEGADO JURÍDICO CENTENÁRIO'}
                </p>
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="font-cinzel text-4xl sm:text-5xl font-black text-[#F6E27A] tabular-nums">
                {count}
              </span>
              <span className="font-cinzel text-xl sm:text-2xl font-bold text-white uppercase">
                {f?.counterSuffix || 'Anos+'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Currículo Completo do Dr. Aldo Leão (Item 20) */}
      {curriculumModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-[#071122] rounded-2xl border-2 border-[#D4AF37]/60 shadow-2xl p-6 sm:p-10 max-h-[90vh] overflow-y-auto text-slate-100 text-left">
            <button
              onClick={() => setCurriculumModalOpen(false)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Cabeçalho do Modal (Item 20: Título Dr. ALDO LEÃO em branco e Frase dourada ADVOCACIA ESTRATÉGICA DESDE 1986) */}
            <div className="border-b border-[#D4AF37]/30 pb-5 mb-6">
              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white uppercase">
                {f?.curriculumModalTitle || 'Dr. ALDO LEÃO'}
              </h3>
              <p className="font-cinzel text-xs sm:text-sm text-[#E5C158] uppercase font-bold tracking-widest mt-1">
                {f?.curriculumModalSubtitle || 'ADVOCACIA ESTRATÉGICA DESDE 1986'}
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans-body">
              {/* Box/Card: TRAJETÓRIA PROFISSIONAL (Texto 1) */}
              <div className="p-5 sm:p-6 rounded-xl bg-[#050B14] border border-[#D4AF37]/35 space-y-3">
                <h4 className="font-cinzel text-sm sm:text-base font-bold text-[#F6E27A] uppercase tracking-wider">
                  {f?.curriculumTrajectoryTitle || 'TRAJETÓRIA PROFISSIONAL'}
                </h4>
                <div className="space-y-3 text-slate-200 font-light">
                  {f?.curriculumTrajectoryP1 !== '' && (
                    <RichTextRenderer
                      content={
                        f?.curriculumTrajectoryP1 ??
                        'A ALDO LEÃO ADVOCACIA ESTRATÉGICA representa a convergência entre a tradição jurídica centenária de três gerações e a inovação da Advocacia Estratégica.'
                      }
                    />
                  )}
                  {f?.curriculumTrajectoryP2 !== '' && (
                    <RichTextRenderer
                      content={
                        f?.curriculumTrajectoryP2 ??
                        'Desde 1986, o Dr. Aldo Leão dá continuidade a um legado jurídico familiar iniciado em 1908 por seu avô paterno, o Prof. Dr. Arnaldo da Silva Ferreira, construindo uma trajetória de mais de quatro décadas de reconhecida relevância jurídica nacional.'
                      }
                    />
                  )}
                  {f?.curriculumTrajectoryP3 !== '' && (
                    <RichTextRenderer
                      content={
                        f?.curriculumTrajectoryP3 ??
                        'Com rigor técnico, excelência e inteligência jurídica, o escritório atua na estruturação de soluções jurídicas estratégicas e personalizadas, especialmente voltadas à proteção e gestão do patrimônio e da empresa, com visão de longo prazo e foco na perpetuação de legados.'
                      }
                    />
                  )}
                  {f?.curriculumTrajectoryP4 !== '' && (
                    <RichTextRenderer
                      content={
                        f?.curriculumTrajectoryP4 ??
                        'A trajetória do Dr. Aldo Leão reúne ainda extensa produção jurídica, com mais de uma centena de artigos publicados, além de livros digitais publicados, docência superior e destacada atuação em palestras, congressos, seminários, mentorias e workshops, além do exercício de funções de relevância jurídica, acadêmica e institucional.'
                      }
                    />
                  )}
                  {f?.curriculumTrajectoryP5 !== '' && (
                    <RichTextRenderer
                      content={
                        f?.curriculumTrajectoryP5 ??
                        'Tradição, inteligência jurídica e estratégia para proteger e perpetuar o seu patrimônio e empresa para as futuras gerações.'
                      }
                      className="text-[#F6E27A] font-semibold"
                    />
                  )}
                </div>
              </div>

              {/* Grid: Especialização & Cargos e Funções */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Box/Card ESPECIALIZAÇÃO E EXCELÊNCIA JURÍDICA */}
                <div className="p-5 rounded-xl bg-[#0A1424] border border-[#D4AF37]/25 space-y-3">
                  <h4 className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] uppercase tracking-wider">
                    {f?.curriculumLeadershipTitle || 'ESPECIALIZAÇÃO E EXCELÊNCIA JURÍDICA'}
                  </h4>
                  <ul className="space-y-2 text-slate-300">
                    {(f?.curriculumLeadershipItems && f.curriculumLeadershipItems.length > 0 ? f.curriculumLeadershipItems : [
                      '40 + Anos de Advocacia Estratégica (1986)',
                      'Escritório de Advocacia mais antigo do Brasil (3ª Geração)',
                      'Referência em Planejamento Patrimonial e Empresarial 4.0 (Holding Familiar)',
                      'Proteção Jurídica Patrimonial',
                      'Direito Imobiliário & Ativos',
                      'Direito Empresarial & Sucessão Corporativa',
                      'Direito Civil',
                      'Relações de Consumo'
                    ]).map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#D4AF37] font-bold">◙</span>
                        <RichTextRenderer as="span" content={item} />
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Box/Card TRAJETÓRIA PROFISSIONAL (Item 57) */}
                <div className="p-5 rounded-xl bg-[#0A1424] border border-[#D4AF37]/25 space-y-3">
                  <h4 className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] uppercase tracking-wider">
                    {f?.curriculumCargosTitle || 'TRAJETÓRIA PROFISSIONAL'}
                  </h4>
                  <ul className="space-y-1.5 text-slate-300 text-xs">
                    {(f?.curriculumTrajectoryItems && f.curriculumTrajectoryItems.length > 0 ? f.curriculumTrajectoryItems : [
                      'Advogado Estratégico',
                      'Gestor Jurídico Patrimonial',
                      'Gestor Jurídico Empresarial',
                      'Palestrante e Coach Jurídico',
                      'Procurador Municipal (20 Municípios no RS)',
                      'Procurador do Banco do Brasil S/A',
                      'Membro da Associação Nacional dos Gestores Ambientais',
                      'Membro do Instituto dos Advogados do RS',
                      'Presidente da Associação Brasileira do Meio Ambiente',
                      'Assessor Jurídico da Assembleia Legislativa do RS',
                      'Conselheiro do DMAE (Águas e Esgotos de POA)',
                      'Diretor do Depto. de Direito Empresarial do IARGS',
                      'Conselheiro do CONDECON POA (Defesa do Consumidor)',
                      'Membro da 3ª Comissão de Ética e Disciplina da OABRS'
                    ]).map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#D4AF37]">◙</span>
                        <RichTextRenderer as="span" content={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Grid: Literatura Jurídica & Docência */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Box/Card LITERATURA JURÍDICA & PALESTRAS */}
                <div className="p-5 rounded-xl bg-[#0A1424] border border-[#D4AF37]/25 space-y-3">
                  <h4 className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] uppercase tracking-wider">
                    {f?.curriculumLiteratureTitle || 'LITERATURA JURÍDICA & PALESTRAS'}
                  </h4>
                  <p className="text-slate-200 font-medium">
                    ◙ <RichTextRenderer as="span" content={f?.curriculumArticlesHeader || 'Autor de mais de uma centena de Artigos Jurídicos Publicados'} />
                  </p>
                  <p className="text-[#F6E27A] font-semibold mt-1">
                    ◙ <RichTextRenderer as="span" content={f?.curriculumBooksHeader || 'Autor de Livros Digitais Publicados:'} />
                  </p>
                  <ul className="space-y-1 text-slate-300 text-xs pl-2">
                    {(f?.curriculumBooksList && f.curriculumBooksList.length > 0 ? f.curriculumBooksList : [
                      'Planejamento Patrimonial 4.0 & o Alto Risco da Omissão',
                      'Holding Familiar e Imobiliária',
                      'Você tem Patrimônio e deseja protegê-lo juridicamente?',
                      'Os Sete Cuidados na Compra do Imóvel',
                      'Síndico Próspero: Administrando o Condomínio em Alta Performance',
                      'Mercado de Carbono: Construindo um Futuro Sustentável',
                      'LGPD: A Primeira Condenação no Brasil por Compartilhamento Ilegal de Dados',
                      'Como Resolver as Dívidas Bancárias em Tempos de COVID-19?'
                    ]).map((book, i) => (
                      <li key={i}>► <RichTextRenderer as="span" content={book} /></li>
                    ))}
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-2 text-xs text-[#E5C158] font-bold">
                    <span>◙ <RichTextRenderer as="span" content={f?.curriculumLiteratureTags || 'Palestras · Cursos · Mentorias · Workshops'} /></span>
                  </div>
                </div>

                {/* Box/Card DOCÊNCIA (Item 58) */}
                <div className="p-5 rounded-xl bg-[#0A1424] border border-[#D4AF37]/25 space-y-3">
                  <h4 className="font-cinzel text-xs sm:text-sm font-bold text-[#F6E27A] uppercase tracking-wider">
                    {f?.curriculumDocenciaTitle || 'DOCÊNCIA'}
                  </h4>
                  <ul className="space-y-2 text-slate-300">
                    {(f?.curriculumDocenciaItems && f.curriculumDocenciaItems.length > 0 ? f.curriculumDocenciaItems : [
                      'Prof. da Faculdade de Direito da UNISINOS',
                      'Prof. da Escola Superior de Estudos Jurídicos do IARGS',
                      'Prof. da Escola Superior de Advocacia da OABRS',
                      'Prof. do Centro de Estudos do Trabalho – CETRA',
                      'Prof. da Faculdade de Direito das Faculdades Reunidas São Judas Tadeu',
                      'Prof. da Academia Leão Ferreira'
                    ]).map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#D4AF37]">◙</span>
                        <RichTextRenderer as="span" content={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Texto 2: Síntese de Encerramento Oficial (Item 64 e 93) */}
              {!(f?.curriculumClosingP1 === '' && f?.curriculumClosingP2 === '') && (
                <div className="p-4 rounded-xl bg-[#050B14] border border-[#D4AF37]/30 text-slate-300 text-xs sm:text-sm space-y-2.5">
                  {f?.curriculumClosingP1 !== '' && (
                    <RichTextRenderer
                      content={
                        f?.curriculumClosingP1 ??
                        'Desde 1986, o Dr. Aldo Leão conduz a terceira geração do legado jurídico familiar centenário, que teve início em 1908 com o seu Avô Paterno o Prof. Dr. Arnaldo da Silva Ferreira, no Escritório de Advocacia mais antigo do Brasil, consolidando a convergência entre a tradição jurídica centenária de três gerações, a inteligência jurídica e a inovação da Advocacia Estratégica.'
                      }
                    />
                  )}
                  {f?.curriculumClosingP2 !== '' && (
                    <RichTextRenderer
                      content={
                        f?.curriculumClosingP2 ??
                        'Atuando na Advocacia Estratégica desde 1986, com uma trajetória profissional de relevância jurídica nacional, pautada pelo rigor técnico, excelência e especialização na estruturação de soluções jurídicas avançadas, estratégicas e protetivas do patrimônio e da empresa para perpetuar o seu legado.'
                      }
                    />
                  )}
                </div>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={scrollToLivros}
                className="btn-gold-luxury px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#F6E27A] via-[#E5C158] to-[#D4AF37] text-[#050B14] text-xs font-bold uppercase tracking-wider hover:brightness-110 cursor-pointer shadow-md"
              >
                {f?.curriculumBtnBooksText || 'Livros Digitais Publicados'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
