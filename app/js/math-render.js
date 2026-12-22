/* ==========================================================================
   Offline LaTeX-to-HTML Math Renderer (Zero External Dependencies)
   Publication-grade typography, RTL-safe \text{...}, and strict audit hook.
   ========================================================================== */

(function (global) {
  'use strict';

  const SYMBOLS = {
    '\\Theta': 'Θ', '\\Omega': 'Ω', '\\omega': 'ω', '\\alpha': 'α', '\\beta': 'β',
    '\\gamma': 'γ', '\\delta': 'δ', '\\Delta': 'Δ', '\\epsilon': 'ε', '\\varepsilon': 'ε',
    '\\pi': 'π', '\\Pi': 'Π', '\\sigma': 'σ', '\\Sigma': 'Σ', '\\lambda': 'λ',
    '\\mu': 'μ', '\\phi': 'φ', '\\Phi': 'Φ', '\\psi': 'ψ', '\\tau': 'τ', '\\rho': 'ρ',
    '\\le': ' ≤ ', '\\leq': ' ≤ ', '\\ge': ' ≥ ', '\\geq': ' ≥ ', '\\neq': ' ≠ ', '\\ne': ' ≠ ',
    '\\approx': ' ≈ ', '\\equiv': ' ≡ ', '\\sim': ' ∼ ', '\\ll': ' ≪ ', '\\gg': ' ≫ ',
    '\\in': ' ∈ ', '\\notin': ' ∉ ', '\\subseteq': ' ⊆ ', '\\subset': ' ⊂ ', '\\supseteq': ' ⊇ ', '\\subsetneq': ' ⊊ ', '\\supset': ' ⊃ ',
    '\\cup': ' ∪ ', '\\cap': ' ∩ ', '\\setminus': ' ∖ ', '\\emptyset': '∅', '\\varnothing': '∅',
    '\\forall': '∀&thinsp;', '\\exists': '∃&thinsp;', '\\neg': '¬', '\\land': ' ∧ ', '\\lor': ' ∨ ',
    '\\to': ' → ', '\\rightarrow': ' → ', '\\leftarrow': ' ← ', '\\leftrightarrow': ' ↔ ',
    '\\Rightarrow': ' ⇒ ', '\\Leftarrow': ' ⇐ ', '\\Leftrightarrow': ' ⇔ ', '\\iff': ' ⟺ ',
    '\\implies': ' ⟹ ', '\\mapsto': ' ↦ ', '\\leadsto': ' ⇝ ',
    '\\infty': '∞', '\\cdot': ' · ', '\\times': ' × ', '\\pm': ' ± ', '\\mp': ' ∓ ',
    '\\dots': '…', '\\ldots': '…', '\\cdots': '⋯', '\\vdots': '⋮',
    '\\lfloor': '⌊', '\\rfloor': '⌋', '\\lceil': '⌈', '\\rceil': '⌉',
    '\\langle': '⟨', '\\rangle': '⟩', '\\{': '{', '\\}': '}', '\\|': '‖',
    '\\mid': '&ensp;|&ensp;', '\\colon': ':&thinsp;',
    '\\blacksquare': '∎', '\\square': '□', '\\triangle': ' △ ', '\\bullet': '•',
    '\\,': '&thinsp;', '\\;': '&ensp;', '\\:': '&thinsp;', '\\quad': '&emsp;', '\\qquad': '&emsp;&emsp;',
    '\\%': '%', '\\_': '_', '\\&': '&amp;', '\\ ': ' '
  };

  const FUNCTIONS = new Set([
    'log', 'ln', 'lg', 'min', 'max', 'Pr', 'mod', 'bmod', 'pmod', 'gcd',
    'deg', 'Im', 'sin', 'cos', 'exp', 'lim', 'sup', 'inf', 'arg', 'floor', 'ceil', 'dist', 'low'
  ]);

  const BB_MAP = {
    'N': 'ℕ', 'R': 'ℝ', 'Z': 'ℤ', 'Q': 'ℚ', 'E': '𝔼', 'P': 'ℙ', 'C': 'ℂ'
  };

  let unknownCmdLog = null;

  function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function readBraced(str, idx) {
    while (idx < str.length && str[idx] === ' ') idx++;
    if (idx >= str.length) return { content: '', next: idx };
    if (str[idx] !== '{') {
      if (str[idx] === '\\') {
        let j = idx + 1;
        while (j < str.length && /[a-zA-Z]/.test(str[j])) j++;
        if (j === idx + 1 && j < str.length) j++;
        return { content: str.slice(idx, j), next: j };
      }
      return { content: str[idx], next: idx + 1 };
    }
    let depth = 0;
    let start = idx + 1;
    let i = idx;
    while (i < str.length) {
      if (str[i] === '\\') { i += 2; continue; }
      if (str[i] === '{') depth++;
      else if (str[i] === '}') {
        depth--;
        if (depth === 0) return { content: str.slice(start, i), next: i + 1 };
      }
      i++;
    }
    return { content: str.slice(start), next: str.length };
  }

  function renderMathExpr(expr) {
    let s = expr.trim();
    // Handle \begin{cases} ... \end{cases}
    s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, function (_, inner) {
      const rows = inner.split('\\\\').map(r => r.trim()).filter(Boolean);
      const htmlRows = rows.map(row => {
        const parts = row.split('&').map(p => renderMathExpr(p.trim()));
        return '<div class="math-cases-row">' + parts.map(p => '<span>' + p + '</span>').join('') + '</div>';
      }).join('');
      return '@@RAW:' + encodeURIComponent(
        '<span class="math-cases"><span class="math-cases-brace">{</span><span class="math-cases-rows">' + htmlRows + '</span></span>'
      ) + '@@';
    });

    let out = '';
    let i = 0;
    while (i < s.length) {
      if (s.startsWith('@@RAW:', i)) {
        const end = s.indexOf('@@', i + 6);
        if (end !== -1) {
          out += decodeURIComponent(s.slice(i + 6, end));
          i = end + 2;
          continue;
        }
      }

      const ch = s[i];

      if (ch === ' ' || ch === '\n' || ch === '\t') {
        i++;
        continue;
      }

      if (ch === '{') {
        const grp = readBraced(s, i);
        out += renderMathExpr(grp.content);
        i = grp.next;
        continue;
      }

      if (ch === '^' || ch === '_') {
        const tag = ch === '^' ? 'sup' : 'sub';
        const arg = readBraced(s, i + 1);
        out += '<' + tag + '>' + renderMathExpr(arg.content) + '</' + tag + '>';
        i = arg.next;
        continue;
      }

      if (ch === '\\') {
        let j = i + 1;
        while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
        if (j === i + 1 && j < s.length) j++;
        const cmd = s.slice(i, j);
        i = j;

        if (cmd === '\\left' || cmd === '\\right') {
          while (i < s.length && s[i] === ' ') i++;
          if (i < s.length) {
            if (s[i] === '.') { i++; continue; }
            if (s[i] === '\\') {
              let k = i + 1;
              while (k < s.length && /[a-zA-Z]/.test(s[k])) k++;
              if (k === i + 1 && k < s.length) k++;
              const d = s.slice(i, k);
              out += SYMBOLS[d] || escapeHtml(d.slice(1));
              i = k;
            } else {
              out += escapeHtml(s[i]);
              i++;
            }
          }
          continue;
        }

        if (cmd === '\\frac' || cmd === '\\dfrac' || cmd === '\\tfrac') {
          const num = readBraced(s, i);
          const den = readBraced(s, num.next);
          i = den.next;
          out += '<span class="math-frac"><span class="math-frac-num">' + renderMathExpr(num.content) + '</span><span class="math-frac-den">' + renderMathExpr(den.content) + '</span></span>';
          continue;
        }

        if (cmd === '\\binom') {
          const top = readBraced(s, i);
          const bot = readBraced(s, top.next);
          i = bot.next;
          out += '<span class="math-binom">(<span class="math-binom-inner"><span>' + renderMathExpr(top.content) + '</span><span>' + renderMathExpr(bot.content) + '</span></span>)</span>';
          continue;
        }

        if (cmd === '\\sqrt') {
          let opt = '';
          while (i < s.length && s[i] === ' ') i++;
          if (s[i] === '[') {
            const closeB = s.indexOf(']', i + 1);
            if (closeB !== -1) {
              opt = s.slice(i + 1, closeB);
              i = closeB + 1;
            }
          }
          const body = readBraced(s, i);
          i = body.next;
          out += '<span class="math-sqrt">' + (opt ? '<sup style="font-size:.7em">' + renderMathExpr(opt) + '</sup>' : '') + '<span class="math-sqrt-rad">√</span><span class="math-sqrt-body">' + renderMathExpr(body.content) + '</span></span>';
          continue;
        }

        if (cmd === '\\sum' || cmd === '\\prod' || cmd === '\\bigcup' || cmd === '\\bigcap') {
          const symMap = { '\\sum': '∑', '\\prod': '∏', '\\bigcup': '⋃', '\\bigcap': '⋂' };
          let sub = '', sup = '';
          for (let pass = 0; pass < 2; pass++) {
            while (i < s.length && s[i] === ' ') i++;
            if (s[i] === '_') {
              const r = readBraced(s, i + 1); sub = renderMathExpr(r.content); i = r.next;
            } else if (s[i] === '^') {
              const r = readBraced(s, i + 1); sup = renderMathExpr(r.content); i = r.next;
            }
          }
          out += '<span class="math-bigop">' +
            (sup ? '<span class="math-bigop-sup">' + sup + '</span>' : '') +
            '<span class="math-bigop-sym">' + symMap[cmd] + '</span>' +
            (sub ? '<span class="math-bigop-sub">' + sub + '</span>' : '') +
            '</span>';
          continue;
        }

        if (cmd === '\\lim') {
          let sub = '';
          while (i < s.length && s[i] === ' ') i++;
          if (s[i] === '_') {
            const r = readBraced(s, i + 1); sub = renderMathExpr(r.content); i = r.next;
          }
          out += '<span class="math-bigop"><span class="math-fn">lim</span>' +
            (sub ? '<span class="math-bigop-sub">' + sub + '</span>' : '') +
            '</span>';
          continue;
        }

        if (cmd === '\\mathbb') {
          const arg = readBraced(s, i);
          i = arg.next;
          const mapped = BB_MAP[arg.content.trim()];
          out += '<span class="math-bb">' + (mapped || escapeHtml(arg.content)) + '</span>';
          continue;
        }

        if (cmd === '\\text' || cmd === '\\mathrm' || cmd === '\\operatorname' || cmd === '\\textbf' || cmd === '\\mathbf') {
          const arg = readBraced(s, i);
          i = arg.next;
          const isBold = cmd === '\\textbf' || cmd === '\\mathbf';
          const hasHebrew = /[\u0590-\u05FF]/.test(arg.content);
          const dirAttr = hasHebrew ? ' dir="rtl" style="unicode-bidi:isolate;font-family:var(--font-sans);font-size:0.9em' + (isBold ? ';font-weight:700' : '') + '"' : (isBold ? ' style="font-weight:700"' : '');
          // Preserve spaces inside \text{...}
          const txt = escapeHtml(arg.content).replace(/ /g, '&nbsp;');
          out += '<span class="math-fn"' + dirAttr + '>' + txt + '</span>';
          continue;
        }

        if (cmd === '\\mathcal') {
          const arg = readBraced(s, i);
          i = arg.next;
          out += '<span style="font-family:Georgia,serif;font-style:italic;font-weight:700">' + escapeHtml(arg.content) + '</span>';
          continue;
        }

        if (cmd === '\\overline' || cmd === '\\bar') {
          const arg = readBraced(s, i);
          i = arg.next;
          out += '<span style="text-decoration:overline">' + renderMathExpr(arg.content) + '</span>';
          continue;
        }

        if (cmd === '\\hat') {
          const arg = readBraced(s, i);
          i = arg.next;
          out += renderMathExpr(arg.content) + '̂';
          continue;
        }

        if (cmd === '\\xrightarrow') {
          const arg = readBraced(s, i);
          i = arg.next;
          out += '<span class="math-bigop"><span class="math-bigop-sup">' + renderMathExpr(arg.content) + '</span><span>⟶</span></span>';
          continue;
        }

        if (SYMBOLS[cmd] !== undefined) {
          out += '<span class="math-op">' + SYMBOLS[cmd] + '</span>';
          continue;
        }

        const fnName = cmd.slice(1);
        if (FUNCTIONS.has(fnName)) {
          const label = fnName === 'bmod' ? ' mod ' : fnName;
          let peek = i;
          while (peek < s.length && s[peek] === ' ') peek++;
          const nextCh = s[peek] || '';
          const needsTrail = (fnName === 'log' || fnName === 'ln' || fnName === 'lg' || fnName === 'sin' || fnName === 'cos' || fnName === 'min' || fnName === 'max') && !'^_('.includes(nextCh);
          out += '<span class="math-fn">' + label + '</span>' + (needsTrail ? '&thinsp;' : '');
          continue;
        }

        // Log unrecognized command when auditing
        if (unknownCmdLog) unknownCmdLog.push({ cmd, expr: s.slice(0, 80) });
        out += '<span class="math-fn">' + escapeHtml(fnName) + '</span>';
        continue;
      }

      if ('=+-<>'.includes(ch)) {
        const displayCh = ch === '-' ? '−' : escapeHtml(ch);
        out += '<span class="math-op"> ' + displayCh + ' </span>';
        i++;
        continue;
      }

      if (ch === ',' || ch === ':') {
        out += ch + '&thinsp;';
        i++;
        continue;
      }

      if (/[a-zA-Z]/.test(ch)) {
        let k = i;
        while (k < s.length && /[a-zA-Z]/.test(s[k])) k++;
        const word = s.slice(i, k);
        if (word.length >= 2 && /^(dist|key|left|right|parent|post|label|low|nil|NIL|null|True|False|if|and|or|else|for|all|max|min|log|mod|depth|size|height|rank|bf|hd|bh|deg|in|out|diff|ans|new|old|heapify|indices|bridges|len|sorted|idx|collisions)$/.test(word)) {
          out += '<span class="math-fn">' + word + '</span>';
          i = k;
        } else {
          out += '<span class="math-var">' + ch + '</span>';
          i++;
        }
        continue;
      }

      if (ch === "'") { out += '′'; i++; continue; }
      out += escapeHtml(ch);
      i++;
    }
    return out;
  }

  function renderTextWithMath(htmlOrText) {
    if (!htmlOrText || typeof htmlOrText !== 'string') return '';
    const protectedBlocks = [];
    let safe = htmlOrText.replace(/<(pre|code)([^>]*)>[\s\S]*?<\/\1>/gi, function (m) {
      const idx = protectedBlocks.length;
      protectedBlocks.push(m);
      return '@@CODEBLOCK_' + idx + '@@';
    });

    safe = safe.replace(/\$\$([\s\S]*?)\$\$/g, function (_, expr) {
      return '<div class="math-display" dir="ltr">' + renderMathExpr(expr) + '</div>';
    });

    safe = safe.replace(/(^|[^\\])\$([^\$\n]+?)\$/g, function (_, prefix, expr) {
      return prefix + '<span class="math-inline" dir="ltr">' + renderMathExpr(expr) + '</span>';
    });

    safe = safe.replace(/\\\$/g, '$');

    safe = safe.replace(/@@CODEBLOCK_(\d+)@@/g, function (_, idx) {
      return protectedBlocks[Number(idx)];
    });

    return safe;
  }

  function auditRender(text) {
    unknownCmdLog = [];
    const html = renderTextWithMath(text);
    const unknown = unknownCmdLog.slice();
    unknownCmdLog = null;
    return { html, unknown };
  }

  global.MathRender = {
    renderExpr: renderMathExpr,
    render: renderTextWithMath,
    auditRender: auditRender
  };
})(window);
