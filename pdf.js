/* Escreve um PDF de texto, sem bibliotecas: funciona sem internet e com o index.html aberto do disco.
   Usa as letras que todos os leitores de PDF já têm (Helvetica e Courier), por isso só aceita os caracteres do
   Windows-1252, que chegam para português. Um carácter fora dessa lista sai como "?".

   criarPdf({ titulo, rodape, blocos }) devolve o conteúdo do ficheiro. Cada bloco é uma lista de elementos que se tenta
   manter na mesma página. Elementos:
     { texto, tam, negrito, margem, prefixo, antes }   texto corrido; aceita `código` e **negrito**
     { codigo, margem, prefixo, fundo, antes }         código, com as mudanças de linha e os espaços tal e qual */
(() => {
  const LARGURAS = {
    // larguras de cada carácter, do 32 ao 255, em milésimos do tamanho da letra
    N: '278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584 761 556 278 222 556 333 1000 556 556 333 1000 667 333 1000 278 611 278 278 222 222 333 333 350 556 1000 333 1000 500 333 944 278 500 667 278 333 556 556 556 556 260 556 333 737 370 556 584 333 737 333 400 584 333 333 333 556 537 278 333 333 365 556 834 834 834 611 667 667 667 667 667 667 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 500 556 556 556 556 278 278 278 278 556 556 556 556 556 556 556 584 611 556 556 556 556 500 556 500'.split(' ').map(Number),
    B: '278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584 761 556 278 278 556 500 1000 556 556 333 1000 667 333 1000 278 611 278 278 278 278 500 500 350 556 1000 333 1000 556 333 944 278 500 667 278 333 556 556 556 556 280 556 333 737 370 556 584 333 737 333 400 584 333 333 333 611 556 278 333 333 365 556 834 834 834 611 722 722 722 722 722 722 1000 722 667 667 667 667 278 278 278 278 722 722 778 778 778 778 778 584 778 722 722 722 722 667 667 611 556 556 556 556 556 556 889 556 556 556 556 556 278 278 278 278 611 611 611 611 611 611 611 584 611 611 611 611 611 556 611 556'.split(' ').map(Number)
  };
  const EXTRA = '€\u0081‚ƒ„…†‡ˆ‰Š‹Œ\u008dŽ\u008f\u0090‘’“”•–—˜™š›œ\u009džŸ';
  const PAGINA = { largura: 595, altura: 842, margem: 56 };
  const UTIL = PAGINA.largura - 2 * PAGINA.margem, FUNDO = PAGINA.margem + 16;

  const codificar = c => {
    const n = c.codePointAt(0);
    if((n >= 32 && n < 127) || (n >= 160 && n < 256)) return n;
    return EXTRA.includes(c) ? 128 + EXTRA.indexOf(c) : 63;
  };
  const literal = t => '(' + [...t].map(c => {
    const n = codificar(c);
    return n > 126 ? '\\' + n.toString(8).padStart(3, '0') : '()\\'.includes(c) ? '\\' + c : String.fromCharCode(n);
  }).join('') + ')';
  const medir = (t, fonte, tam) => fonte === 'C' ? [...t].length * .6 * tam
    : [...t].reduce((s, c) => s + LARGURAS[fonte][codificar(c) - 32], 0) * tam / 1000;

  // parte o texto em pedaços { t, fonte, tam }: palavras e espaços, cada um com a sua letra
  function pedacos(texto, tam, negrito){
    return texto.split(/(`[^`]+`|\*\*[^*]+\*\*)/).flatMap(p => {
      const cod = /^`[^`]+`$/.test(p), neg = /^\*\*[^*]+\*\*$/.test(p);
      const limpo = cod ? p.slice(1, -1) : neg ? p.slice(2, -2) : p;
      return (limpo.match(/\s+|\S+/g) || []).map(t => ({ t: t.replace(/\s/g, ' '), fonte: cod ? 'C' : neg || negrito ? 'B' : 'N', tam: cod ? tam * .95 : tam }));
    });
  }
  const larguraDe = p => medir(p.t, p.fonte, p.tam);

  function quebrar(lista, maximo){
    const linhas = [[]];
    let usado = 0;
    const nova = () => { linhas.push([]); usado = 0; };
    // uma palavra são todos os pedaços seguidos sem espaço, para a pontuação não se separar do código
    const palavras = [];
    for(const p of lista){
      const espaco = p.t[0] === ' ', ultima = palavras.at(-1);
      if(ultima && !espaco && !ultima.espaco) ultima.partes.push(p);
      else palavras.push({ espaco, partes: [p] });
    }
    for(const { espaco, partes } of palavras){
      const largura = partes.reduce((s, p) => s + larguraDe(p), 0);
      if(espaco && !usado) continue;
      if(usado + largura > maximo && usado) nova();
      if(espaco && !usado) continue;
      if(largura <= maximo){ linhas.at(-1).push(...partes); usado += largura; continue; }
      for(const p of partes) for(const c of p.t){
        const letra = { ...p, t: c }, l = larguraDe(letra);
        if(usado + l > maximo) nova();
        linhas.at(-1).push(letra); usado += l;
      }
    }
    return linhas;
  }

  // transforma um elemento em linhas { altura, x, pedacos, fundo }
  function linhasDe(e){
    const tam = e.codigo !== undefined ? 9 : e.tam || 10.5, x = e.margem || 0;
    const recuo = e.prefixo ? 18 : 0;
    let linhas;
    if(e.codigo !== undefined){
      const cabem = Math.floor((UTIL - x - recuo - (e.fundo ? 16 : 0)) / (.6 * tam));
      linhas = e.codigo.replace(/\s+$/, '').replace(/\t/g, '    ').split('\n').flatMap(l => {
        const partes = [];
        do { partes.push([...l].slice(0, cabem).join('')); l = [...l].slice(cabem).join(''); } while(l);
        return partes;
      }).map(t => [{ t, fonte: 'C', tam }]);
    } else linhas = quebrar(pedacos(e.texto, tam, e.negrito), UTIL - x - recuo);
    return linhas.map((pedacos, i) => ({
      altura: tam * (e.codigo !== undefined ? 1.35 : 1.4), tam, x: x + recuo + (e.fundo ? 8 : 0), pedacos, fundo: !!e.fundo,
      prefixo: i === 0 && e.prefixo, xPrefixo: x, antes: i === 0 ? e.antes || 0 : 0
    }));
  }

  window.criarPdf = ({ titulo, rodape, blocos }) => {
    const paginas = [[]];
    let y = PAGINA.altura - PAGINA.margem;
    const novaPagina = () => { paginas.push([]); y = PAGINA.altura - PAGINA.margem; };
    const n = v => String(Math.round(v * 100) / 100);
    for(const bloco of blocos){
      const linhas = bloco.flatMap(linhasDe), total = linhas.reduce((s, l) => s + l.altura + l.antes, 0);
      if(y - total < FUNDO && total <= PAGINA.altura - PAGINA.margem - FUNDO && paginas.at(-1).length) novaPagina();
      for(const l of linhas){
        if(y - l.altura < FUNDO) novaPagina();
        else if(paginas.at(-1).length) y -= l.antes;
        const ops = paginas.at(-1), base = y - l.tam;
        if(l.fundo) ops.push(`0.95 g ${PAGINA.margem} ${n(y - l.altura)} ${UTIL} ${n(l.altura + .3)} re f 0 g`);
        const escrever = (t, fonte, tam, x) => t.trim() && ops.push(`BT /${fonte} ${n(tam)} Tf ${n(PAGINA.margem + x)} ${n(base)} Td ${literal(t)} Tj ET`);
        if(l.prefixo) escrever(l.prefixo, 'B', 10.5, l.xPrefixo);
        let x = l.x;
        // junta os pedaços seguidos com a mesma letra, para o texto se poder copiar do PDF
        for(let i = 0; i < l.pedacos.length;){
          const { fonte, tam } = l.pedacos[i];
          let t = '';
          while(i < l.pedacos.length && l.pedacos[i].fonte === fonte) t += l.pedacos[i++].t;
          escrever(t, fonte, tam, x);
          x += medir(t, fonte, tam);
        }
        if(!ops.length) ops.push('');
        y -= l.altura;
      }
    }

    const objetos = [];
    const objeto = corpo => objetos.push(corpo);
    objeto('<< /Type /Catalog /Pages 2 0 R /Lang (pt-PT) >>');
    objeto(`<< /Type /Pages /Count ${paginas.length} /Kids [${paginas.map((_, i) => `${7 + 2 * i} 0 R`).join(' ')}] >>`);
    for(const nome of ['Helvetica', 'Helvetica-Bold', 'Courier'])
      objeto(`<< /Type /Font /Subtype /Type1 /BaseFont /${nome} /Encoding /WinAnsiEncoding >>`);
    objeto(`<< /Title ${literal(titulo)} >>`);
    paginas.forEach((ops, i) => {
      const pe = `${rodape} · página ${i + 1} de ${paginas.length}`;
      const conteudo = [...ops, `0.4 g BT /N 8 Tf ${PAGINA.margem} 34 Td ${literal(pe)} Tj ET`].join('\n');
      objeto(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGINA.largura} ${PAGINA.altura}] /Resources << /Font << /N 3 0 R /B 4 0 R /C 5 0 R >> >> /Contents ${8 + 2 * i} 0 R >>`);
      objeto(`<< /Length ${conteudo.length} >>\nstream\n${conteudo}\nendstream`);
    });
    // é tudo ASCII (os acentos vão em octal), por isso o comprimento do texto é a posição em bytes
    let pdf = '%PDF-1.4\n';
    const posicoes = objetos.map((corpo, i) => { const p = pdf.length; pdf += `${i + 1} 0 obj\n${corpo}\nendobj\n`; return p; });
    const inicio = pdf.length;
    return pdf + `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n` + posicoes.map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('') +
      `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${inicio}\n%%EOF\n`;
  };
})();
