import React from 'react';

/**
 * Normaliza e formata qualquer texto (simples, digitado com Enter ou com tags HTML do editor rico)
 * garantindo que:
 * 1. Códigos HTML escapados (&lt;span...&gt;) sejam convertidos em elementos HTML reais estilizados,
 *    eliminando de vez a exibição feia de códigos na tela do cliente.
 * 2. Múltiplos parágrafos (Enter duplo ou tags <p>) tenham espaçamento nítido e elegante entre si.
 * 3. Novas linhas simples (Enter único ou <br>) quebrem a linha perfeitamente sem unir todo o texto
 *    num parágrafo único.
 * 4. Alinhamentos (justificado, esquerda, centro, direita), cores e negritos sejam mantidos.
 */
export function isRichContentEmpty(raw?: string | null): boolean {
  if (!raw) return true;
  const plain = String(raw)
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .trim();
  return plain.length === 0;
}

/**
 * Converte qualquer formato de data brasileiro ou ISO (DD/MM/YYYY, DD/MM/YY, DD.MM.YYYY, DD-MM-YYYY, YYYY-MM-DD, ou data por extenso)
 * em timestamp numérico para ordenação cronológica rigorosa (da mais atual para a mais antiga - Itens 120 e 123).
 */
export function parsePublicationDate(dateStr?: string | null, fallbackId?: string): number {
  let baseTs = 0;
  if (dateStr && typeof dateStr === 'string') {
    const clean = dateStr.trim();

    // 1. Formato brasileiro DD/MM/YYYY ou DD/MM/YY (aceita /, . ou - em qualquer posição da string)
    const brMatch = clean.match(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{2,4})/);
    if (brMatch) {
      const first = parseInt(brMatch[1], 10);
      const second = parseInt(brMatch[2], 10);
      let third = parseInt(brMatch[3], 10);

      // Verifica se o primeiro número é ano de 4 dígitos (YYYY-MM-DD)
      if (brMatch[1].length === 4) {
        const year = first;
        const month = second - 1;
        const day = third;
        baseTs = new Date(year, month, day, 12, 0, 0).getTime();
      } else {
        const day = first;
        const month = second - 1;
        if (third < 100) {
          third += 2000;
        }
        baseTs = new Date(third, month, day, 12, 0, 0).getTime();
      }
    }

    // 2. Datas por extenso em português (ex: "18 de novembro de 2026")
    if (!baseTs || isNaN(baseTs)) {
      const monthsPt: Record<string, number> = {
        jan: 0, fev: 1, mar: 2, abr: 3, mai: 4, jun: 5,
        jul: 6, ago: 7, set: 8, out: 9, nov: 10, dez: 11
      };
      const extMatch = clean
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .match(/(\d{1,2})?\s*(?:de\s+)?(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-z]*\s*(?:de\s+)?(\d{2,4})/);
      if (extMatch) {
        const day = extMatch[1] ? parseInt(extMatch[1], 10) : 1;
        const month = monthsPt[extMatch[2]] ?? 0;
        let year = parseInt(extMatch[3], 10);
        if (year < 100) year += 2000;
        baseTs = new Date(year, month, day, 12, 0, 0).getTime();
      }
    }

    // 3. Fallback Date.parse
    if (!baseTs || isNaN(baseTs)) {
      const parsed = Date.parse(clean);
      if (!isNaN(parsed)) {
        baseTs = parsed;
      }
    }
  }

  // Tie-breaker: se duas publicações tiverem exatamente o mesmo dia, a mais recente criada (id pub-<timestamp>) vem primeiro
  let tieBreaker = 0;
  if (fallbackId) {
    const idMatch = String(fallbackId).match(/(\d{10,13})/);
    if (idMatch) {
      tieBreaker = (parseInt(idMatch[1], 10) % 86400000) / 100000;
    }
  }

  return (isNaN(baseTs) ? 0 : baseTs) + tieBreaker;
}

export function formatRichHtml(raw?: string | null): string {
  if (!raw) return '';
  let text = String(raw)
    .replace(/&amp;nbsp;/gi, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\u00A0/g, ' ')
    .trim();
  if (!text) return '';

  // 0. Desescapa entidades HTML (inclusive duplo escape &amp;lt; e &nbsp;)
  for (let i = 0; i < 2; i++) {
    if (/&(amp;)?(lt|gt|quot|#39|nbsp);/i.test(text)) {
      text = text
        .replace(/&amp;nbsp;/gi, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;lt;/gi, '<')
        .replace(/&amp;gt;/gi, '>')
        .replace(/&amp;quot;/gi, '"')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/&amp;/gi, '&');
    }
  }

  // 0.1 Repara tags HTML corrompidas onde '<' foi digitado como '>' (ex: "Nosso >span style="color:#..." ou ">/span>")
  text = text
    .replace(/>(span|strong|b|i|em|u|font|mark|p|div)\s+((?:style|class|color|data-color)\s*=\s*[^<>]+>)/gi, '<$1 $2')
    .replace(/>(span|strong|b|i|em|u|font|mark|p|div)>/gi, '<$1>')
    .replace(/>\/(span|strong|b|i|em|u|font|mark|p|div)>/gi, '</$1>');

  // 1.1 Converte tags legadas <font color="..."> para <span style="color: ... !important;">
  text = text.replace(/<font\s+color=["']?([^"'>]+)["']?>([\s\S]*?)<\/font>/gi, (_match, colorVal, content) => {
    return `<span style="color: ${colorVal} !important;" data-color="${colorVal}">${content}</span>`;
  });

  // 1.2 Garante que qualquer propriedade color em style inline tenha !important para sobrepor classes Tailwind como text-slate-200 ou text-white
  text = text.replace(/color:\s*([^;!"]+)(?:!important)?/gi, (_match, colorVal) => {
    return `color: ${colorVal.trim()} !important`;
  });

  // 1.3 Garante que tags <b> e <strong> sempre forcem font-weight: 700 !important mesmo dentro de containers font-light ou spans coloridos
  text = text.replace(/<(b|strong)\b([^>]*)>/gi, (_match, tag, attrs) => {
    if (/style\s*=\s*["']/i.test(attrs)) {
      const updatedAttrs = attrs.replace(/style\s*=\s*(["'])([\s\S]*?)\1/i, (_sm: string, q: string, sVal: string) => {
        const cleanStyle = sVal.replace(/font-weight\s*:[^;]+;?/gi, '').trim();
        const sep = cleanStyle && !cleanStyle.endsWith(';') ? '; ' : ' ';
        return `style=${q}${cleanStyle}${sep}font-weight: 700 !important;${q}`;
      });
      return `<${tag}${updatedAttrs}>`;
    }
    return `<${tag}${attrs} style="font-weight: 700 !important;">`;
  });

  // 2. Se o texto não possui tags de bloco HTML (<p>, <div>, <h1>-<h6>, <table>, <ul>, <ol>)
  const hasBlockTags = /<(?:p|div|h[1-6]|table|ul|ol|blockquote)\b/i.test(text);

  if (!hasBlockTags) {
    // Normaliza quebras de linha Windows/Mac/Linux
    const normalized = text.replace(/\r\n|\r/g, '\n');

    // Divide em blocos por dois ou mais enters (parágrafos distintos)
    const blocks = normalized.split(/\n{2,}/);

    if (blocks.length > 1) {
      return blocks
        .map((block) => {
          const cleanBlock = block.trim();
          if (!cleanBlock) return '';
          // Converte enter simples dentro do bloco em <br />
          const withLineBreaks = cleanBlock.replace(/\n/g, '<br />');
          return `<p class="rich-paragraph mb-3.5 leading-relaxed">${withLineBreaks}</p>`;
        })
        .filter(Boolean)
        .join('');
    }

    // Apenas uma quebra simples de linha
    return text.replace(/\n/g, '<br />');
  }

  // 3. Caso possua tags HTML estruturais (geradas pelo contentEditable no desktop ou celular):
  // Protege tabelas e listas
  const protectedBlocks: string[] = [];
  text = text.replace(/<(table|ul|ol)\b[\s\S]*?<\/\1>/gi, (match) => {
    const cleanedBlock = match
      .replace(/>\s+\n\s*</g, '><')
      .replace(/\r\n|\r|\n/g, ' ');
    protectedBlocks.push(cleanedBlock);
    return `__PROTECTED_BLOCK_${protectedBlocks.length - 1}__`;
  });

  // 3.1 Se o contentEditable deixou o primeiro parágrafo como texto solto antes do primeiro <div> ou <p>,
  // envolve-o em <p class="rich-paragraph"> para que tenha espaçamento de parágrafo real no celular e no desktop
  const firstBlockIdx = text.search(/<(?:p|div|h[1-6]|blockquote|figure|hr|__PROTECTED_BLOCK_)\b/i);
  if (firstBlockIdx > 0) {
    const leadingText = text.slice(0, firstBlockIdx).trim();
    const restText = text.slice(firstBlockIdx);
    if (leadingText) {
      text = `<p class="rich-paragraph">${leadingText}</p>${restText}`;
    }
  }

  // 3.2 Converte blocos <div><br></div>, <p><br></p>, <div></div> ou <p></p> (linhas em branco criadas com Enter)
  // em um espaçador de linha visível que nunca colapsa no celular
  text = text.replace(/<(p|div)(?:\s+[^>]*)?>\s*(?:<br\s*\/?>|&nbsp;|\u00A0)?\s*<\/\1>/gi, '<p class="rich-empty-line"><br /></p>');

  // 3.3 Converte <div> simples geradas pelo Enter do contentEditable (que não sejam cards/boxes estilizados)
  // em tags <p class="rich-paragraph"> para garantir espaçamento vertical entre parágrafos no celular e dentro de blocos justificados
  text = text.replace(/<div(\s+[^>]*)?>([\s\S]*?)<\/div>/gi, (fullMatch, attrs = '', inner = '') => {
    // Se tiver outra <div ou <p ou tabela lá dentro, é um container (ex: <div class="text-justify">)
    if (/<(?:div|p|table|ul|ol|blockquote|h[1-6])\b/i.test(inner)) {
      return fullMatch;
    }
    // Se tiver classes de layout/box (p-, my-, rounded, border, bg-, flex, grid, overflow), preserva a div
    if (/(?:p-\d|my-\d|rounded|border|bg-|flex|grid|overflow|aspect|rich-spacer)/i.test(attrs)) {
      return fullMatch;
    }
    if (/class\s*=\s*["']/i.test(attrs)) {
      const updatedAttrs = attrs.replace(/class\s*=\s*(["'])([\s\S]*?)\1/i, (_m: string, q: string, cVal: string) => {
        return `class=${q}${cVal} rich-paragraph${q}`;
      });
      return `<p${updatedAttrs}>${inner}</p>`;
    }
    return `<p class="rich-paragraph"${attrs}>${inner}</p>`;
  });

  // 3.4 Trata quebras de linha (\n) entre ou dentro de tags HTML sem jamais engolir novas linhas ou parágrafos
  // Se houver 2+ quebras de linha entre tags de fechamento e abertura, insere linha em branco visível
  text = text.replace(/(<\/p>|<\/div>|<\/h[1-6]>)[ \t]*\r?\n(?:[ \t]*\r?\n)+[ \t]*/gi, '$1<p class="rich-empty-line"><br /></p>');
  // Se houver apenas 1 quebra de linha de formatação HTML exatamente entre um fechamento de bloco e abertura de outro bloco, junta sem <br> extra
  text = text.replace(/(<\/p>|<\/div>|<\/h[1-6]>)[ \t]*\r?\n[ \t]*(?=<(?:p|div|h[1-6]|blockquote|ul|ol|table|figure|hr|__PROTECTED_BLOCK_)\b)/gi, '$1');
  // Qualquer outra quebra dupla ou simples vira espaçador / <br />
  text = text.replace(/\r?\n\s*\r?\n+/g, '<p class="rich-empty-line"><br /></p>');
  text = text.replace(/\r\n|\r|\n/g, '<br />');

  // Restaura blocos protegidos (tabelas, listas)
  text = text.replace(/__PROTECTED_BLOCK_(\d+)__/g, (_, idx) => protectedBlocks[Number(idx)] || '');

  return text;
}

/**
 * Componente oficial para renderizar texto rico com suporte total a HTML,
 * parágrafos semânticos, quebras de linha nítidas e alinhamentos.
 */
export const RichTextRenderer: React.FC<{
  content?: string | null;
  className?: string;
  as?: 'div' | 'span' | 'p';
}> = ({ content, className = '', as: Tag = 'div' }) => {
  if (!content) return null;
  let html = formatRichHtml(content);
  if (Tag === 'span') {
    const singleP = html.match(/^<p[^>]*>([\s\S]*?)<\/p>$/i);
    if (singleP && !/<p\b/i.test(singleP[1])) {
      html = singleP[1];
    }
  }
  return React.createElement(Tag, {
    className: `publication-rich-content ${className}`,
    dangerouslySetInnerHTML: { __html: html },
  });
};
