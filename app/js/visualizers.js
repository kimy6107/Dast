/* ==========================================================================
   DAST 67109 — Interactive Visualizers & Labs Suite
   1. AVL Tree & Rotations Lab (with 2025 Exam Preset!)
   2. Binary Max-Heap & Priority Queue Lab (with 2025 Moed B Preset!)
   3. Sorting, Stability & Inversions Studio
   4. Graph Algorithms Lab (BFS, DFS, Kosaraju SCC, Kruskal, Prim, Dijkstra)
   5. Hash Tables & Open Addressing Lab
   6. Master Theorem Solver & Asymptotic Ordering Trainer
   ========================================================================== */

(function (global) {
  'use strict';

  const LAB_LIST = [
    { id: 'avl', name: '🌳 עצי AVL ורוטציות', desc: 'הכנסה, מחיקה, גורמי איזון hd(v) ורוטציות LL/LR/RL/RR (כולל עץ מועד א׳!)' },
    { id: 'heap', name: '⛰️ ערימות ו-Build-Max-Heap', desc: 'תצוגה כפולה עץ+מערך, Build-Max-Heap, Extract-Max ו-Increase-Key (כולל מועד ב׳!)' },
    { id: 'sorting', name: '📊 מיונים, יציבות והיפוכים', desc: 'הרצה צעד-אחר-צעד של Bubble, Insertion, Merge, Quick, Heap, Counting + מונה היפוכים' },
    { id: 'graph', name: '🕸️ גרפים: BFS/DFS/SCC/MST/Dijkstra', desc: 'סימולטור על גרפי המבחנים: Kosaraju SCC, קרוסקל, פרים ודייקסטרה עם קשת שלילית' },
    { id: 'hashing', name: '🔑 טבלאות גיבוב ומיעון פתוח', desc: 'שרשור, חיפוש ליניארי, ריבועי, גיבוב כפול ותגיות DELETED' },
    { id: 'asymptotics', name: '⚡ משפט האב וסדר אסימפטוטי', desc: 'פותר משפט האב צעד-אחר-צעד + מאמן אינסופי לסידור פונקציות אסימפטוטי' }
  ];

  let activeLab = 'avl';
  let sortTimer = null;

  function renderLabsHub(container, initialLabId) {
    if (initialLabId && LAB_LIST.some(l => l.id === initialLabId)) {
      activeLab = initialLabId;
    }
    stopAnimations();
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1>🧪 מעבדות ויזואליות אינטראקטיביות</h1>
          <p>התנסות חיה על עצי המבחן, מערכי המבחן, גרפי המבחן ונוסחאות הנסיגה — צעד אחר צעד</p>
        </div>
      </div>
      <div class="tabs">
        ${LAB_LIST.map(l => `<button class="tab-btn ${l.id === activeLab ? 'active' : ''}" onclick="Visualizers.switchLab('${l.id}')">${l.name}</button>`).join('')}
      </div>
      <div id="lab-body"></div>
    `;
    mountActiveLab();
  }

  function stopAnimations() {
    if (sortTimer) { clearInterval(sortTimer); sortTimer = null; }
  }

  function switchLab(id) {
    activeLab = id;
    const mc = document.getElementById('main-content');
    if (mc) renderLabsHub(mc, id);
  }

  function mountActiveLab() {
    const body = document.getElementById('lab-body');
    if (!body) return;
    if (activeLab === 'avl') initAVLLab(body);
    else if (activeLab === 'heap') initHeapLab(body);
    else if (activeLab === 'sorting') initSortingLab(body);
    else if (activeLab === 'graph') initGraphLab(body);
    else if (activeLab === 'hashing') initHashLab(body);
    else if (activeLab === 'asymptotics') initAsymptoticsLab(body);
  }

  /* ========================================================================
     LAB 1: AVL TREE & ROTATIONS
     ======================================================================== */
  let avlRoot = null;
  let avlSteps = [];
  let avlStepIdx = 0;

  function avlNode(key, left = null, right = null) {
    const n = { key, left, right, h: 0 };
    avlUpdateH(n);
    return n;
  }
  function avlH(n) { return n ? n.h : -1; }
  function avlHD(n) { return n ? avlH(n.left) - avlH(n.right) : 0; }
  function avlUpdateH(n) { if (n) n.h = 1 + Math.max(avlH(n.left), avlH(n.right)); }
  function avlClone(n) {
    if (!n) return null;
    return { key: n.key, h: n.h, left: avlClone(n.left), right: avlClone(n.right) };
  }
  function avlRotR(y) {
    const x = y.left;
    const T2 = x.right;
    x.right = y;
    y.left = T2;
    avlUpdateH(y);
    avlUpdateH(x);
    return x;
  }
  function avlRotL(x) {
    const y = x.right;
    const T2 = y.left;
    y.left = x;
    x.right = T2;
    avlUpdateH(x);
    avlUpdateH(y);
    return y;
  }
  function avlBSTInsert(node, key) {
    if (!node) return avlNode(key);
    if (key < node.key) node.left = avlBSTInsert(node.left, key);
    else if (key > node.key) node.right = avlBSTInsert(node.right, key);
    avlUpdateH(node);
    return node;
  }
  function avlRebalanceRec(node, steps, rootRef) {
    if (!node) return null;
    node.left = avlRebalanceRec(node.left, steps, rootRef);
    node.right = avlRebalanceRec(node.right, steps, rootRef);
    avlUpdateH(node);
    const hd = avlHD(node);
    if (hd > 1) {
      const hdL = avlHD(node.left);
      if (hdL >= 0) {
        steps.push({ tree: avlClone(rootRef.root), danger: node.key, msg: `הפרת איזון בצומת ${node.key}: hd(${node.key}) = +2, hd(${node.left.key}) = ${hdL} ⇒ מקרה LL! נבצע רוטציה ימנית R(${node.key}).` });
        return avlRotR(node);
      } else {
        steps.push({ tree: avlClone(rootRef.root), danger: node.key, msg: `הפרת איזון בצומת ${node.key}: hd(${node.key}) = +2, hd(${node.left.key}) = -1 ⇒ מקרה LR! שלב 1: רוטציה שמאלית L(${node.left.key}), ואז שלב 2: רוטציה ימנית R(${node.key}).` });
        node.left = avlRotL(node.left);
        steps.push({ tree: avlClone(rootRef.root), highlight: node.left.key, msg: `לאחר שלב 1 — L(${node.left.left.key}): כעת המצב הוא LL בצומת ${node.key}. מבצעים R(${node.key}).` });
        return avlRotR(node);
      }
    }
    if (hd < -1) {
      const hdR = avlHD(node.right);
      if (hdR <= 0) {
        steps.push({ tree: avlClone(rootRef.root), danger: node.key, msg: `הפרת איזון בצומת ${node.key}: hd(${node.key}) = -2, hd(${node.right.key}) = ${hdR} ⇒ מקרה RR! נבצע רוטציה שמאלית L(${node.key}).` });
        return avlRotL(node);
      } else {
        steps.push({ tree: avlClone(rootRef.root), danger: node.key, msg: `הפרת איזון בצומת ${node.key}: hd(${node.key}) = -2, hd(${node.right.key}) = +1 ⇒ מקרה RL! שלב 1: רוטציה ימנית R(${node.right.key}), ואז שלב 2: רוטציה שמאלית L(${node.key}).` });
        node.right = avlRotR(node.right);
        steps.push({ tree: avlClone(rootRef.root), highlight: node.right.key, msg: `לאחר שלב 1 — R(${node.right.right.key}): כעת המצב הוא RR בצומת ${node.key}. מבצעים L(${node.key}).` });
        return avlRotL(node);
      }
    }
    return node;
  }
  function avlBSTDelete(node, key) {
    if (!node) return null;
    if (key < node.key) node.left = avlBSTDelete(node.left, key);
    else if (key > node.key) node.right = avlBSTDelete(node.right, key);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      let succ = node.right;
      while (succ.left) succ = succ.left;
      node.key = succ.key;
      node.right = avlBSTDelete(node.right, succ.key);
    }
    avlUpdateH(node);
    return node;
  }

  function avlContains(node, key) {
    if (!node) return false;
    if (key === node.key) return true;
    return key < node.key ? avlContains(node.left, key) : avlContains(node.right, key);
  }

  function avlInsertAction(key) {
    if (isNaN(key)) return;
    if (avlContains(avlRoot, key)) {
      avlSteps = [{ tree: avlClone(avlRoot), highlight: key, msg: `המפתח ${key} כבר קיים בעץ! (ב-AVL המפתחות ייחודיים).` }];
      avlStepIdx = 0;
      renderAVLView();
      return;
    }
    avlSteps = [];
    avlRoot = avlBSTInsert(avlRoot, key);
    avlSteps.push({ tree: avlClone(avlRoot), highlight: key, msg: `הכנסת BST רגילה של ${key}. בודקים הפרות איזון מהעלה כלפי מעלה...` });
    const ref = { root: avlRoot };
    // Run bottom-up rebalance loop until balanced
    for (let pass = 0; pass < 6; pass++) {
      const before = avlSteps.length;
      ref.root = avlRebalanceRec(ref.root, avlSteps, ref);
      avlRoot = ref.root;
      if (avlSteps.length === before) break;
    }
    avlSteps.push({ tree: avlClone(avlRoot), msg: `העץ מאוזן לחלוטין! גובה העץ הנוכחי: h = ${avlH(avlRoot)}.` });
    avlStepIdx = 0;
    renderAVLView();
  }

  function avlDeleteAction(key) {
    if (isNaN(key)) return;
    if (!avlContains(avlRoot, key)) {
      avlSteps = [{ tree: avlClone(avlRoot), msg: `המפתח ${key} אינו נמצא בעץ ולכן אין מה למחוק.` }];
      avlStepIdx = 0;
      renderAVLView();
      return;
    }
    avlSteps = [];
    avlRoot = avlBSTDelete(avlRoot, key);
    avlSteps.push({ tree: avlClone(avlRoot), msg: `מחיקת BST של ${key}. עולים למעלה עד השורש לבדיקת הפרות איזון...` });
    const ref = { root: avlRoot };
    for (let pass = 0; pass < 6; pass++) {
      const before = avlSteps.length;
      ref.root = avlRebalanceRec(ref.root, avlSteps, ref);
      avlRoot = ref.root;
      if (avlSteps.length === before) break;
    }
    avlSteps.push({ tree: avlClone(avlRoot), msg: `המחיקה והאיזון הושלמו! גובה העץ הנוכחי: h = ${avlH(avlRoot)}.` });
    avlStepIdx = 0;
    renderAVLView();
  }

  function avlLoadExamPreset() {
    avlRoot = null;
    [8, 3, 22, 6, 13, 25, 10, 17].forEach(k => { avlRoot = avlBSTInsert(avlRoot, k); });
    avlSteps = [{ tree: avlClone(avlRoot), msg: 'נטען העץ המקורי ממועד א׳ סמסטר ב׳ תשפ״ה (שאלה 3)! נסו ללחוץ על "הוסף 15 (LR)" או "מחק 3 (RL)"!' }];
    avlStepIdx = 0;
    renderAVLView();
  }

  function renderTreeSVG(root, highlightKey, dangerKey) {
    if (!root) return '<div class="muted" style="text-align:center;padding:80px 0">העץ ריק — הוסיפו מפתח או טענו את עץ המבחן!</div>';
    const nodes = [];
    const edges = [];
    function layout(node, depth, xMin, xMax) {
      if (!node) return;
      const x = (xMin + xMax) / 2;
      const y = 44 + depth * 78;
      nodes.push({ node, x, y, hd: avlHD(node) });
      if (node.left) {
        const lx = (xMin + x) / 2;
        edges.push({ x1: x, y1: y, x2: lx, y2: y + 78 });
        layout(node.left, depth + 1, xMin, x);
      }
      if (node.right) {
        const rx = (x + xMax) / 2;
        edges.push({ x1: x, y1: y, x2: rx, y2: y + 78 });
        layout(node.right, depth + 1, x, xMax);
      }
    }
    const maxD = Math.max(2, avlH(root));
    const width = Math.max(660, Math.pow(2, Math.min(maxD, 4)) * 52);
    const height = (maxD + 1) * 78 + 52;
    layout(root, 0, 26, width - 26);
    return `
      <svg class="viz-svg" viewBox="0 0 ${width} ${height}" style="max-width:${width}px">
        ${edges.map(e => `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" class="svg-edge"/>`).join('')}
        ${nodes.map(n => {
          const isDanger = Math.abs(n.hd) > 1 || n.node.key === dangerKey;
          const isHL = n.node.key === highlightKey;
          const cls = isDanger ? 'danger' : (isHL ? 'highlight' : '');
          const hdTxt = n.hd > 0 ? '+' + n.hd : String(n.hd);
          return `
            <g class="svg-node ${cls}">
              <circle cx="${n.x}" cy="${n.y}" r="19"/>
              <text x="${n.x}" y="${n.y}" font-size="14">${n.node.key}</text>
              <text x="${n.x}" y="${n.y - 28}" font-size="10.5" fill="var(--text-muted)">h=${n.node.h}</text>
              <text x="${n.x}" y="${n.y + 29}" font-size="11" fill="${Math.abs(n.hd) > 1 ? 'var(--red)' : 'var(--teal)'}">hd=${hdTxt}</text>
            </g>`;
        }).join('')}
      </svg>
    `;
  }

  function renderAVLView() {
    const stage = document.getElementById('avl-stage');
    const log = document.getElementById('avl-log');
    const counter = document.getElementById('avl-step-counter');
    if (!stage) return;
    const cur = avlSteps[avlStepIdx] || { tree: avlRoot, msg: '' };
    stage.innerHTML = renderTreeSVG(cur.tree, cur.highlight, cur.danger);
    log.innerHTML = `<strong>צעד ${avlStepIdx + 1}/${Math.max(1, avlSteps.length)}:</strong> ${cur.msg}`;
    if (counter) counter.textContent = `${avlStepIdx + 1} / ${Math.max(1, avlSteps.length)}`;
  }

  function initAVLLab(body) {
    body.innerHTML = `
      <div class="card">
        <div class="lab-toolbar">
          <input id="avl-key-input" type="number" class="lab-input" placeholder="הזן מספר..." style="width:120px" />
          <button class="btn primary sm" onclick="Visualizers.avlInsert()">➕ הכנס (Insert)</button>
          <button class="btn danger-outline sm" onclick="Visualizers.avlDelete()">🗑️ מחק (Delete)</button>
          <span class="muted">|</span>
          <button class="btn secondary sm" onclick="Visualizers.avlExamPreset()">📌 טען עץ מועד א׳ (שאלה 3)</button>
          <button class="btn warning sm" onclick="Visualizers.avlExamInsert15()">✨ מועד א׳: הוסף 15 (LR)</button>
          <button class="btn warning sm" onclick="Visualizers.avlExamDelete3()">✨ מועד א׳: מחק 3 (RL)</button>
          <button class="btn secondary sm" onclick="Visualizers.avlClear()">נקה עץ</button>
        </div>
        <div id="avl-stage" class="lab-stage"></div>
        <div class="step-controls">
          <button class="btn sm" onclick="Visualizers.avlStep(-1)">⏮️ צעד קודם</button>
          <span id="avl-step-counter" class="badge accent">1 / 1</span>
          <button class="btn sm primary" onclick="Visualizers.avlStep(1)">צעד הבא ⏭️</button>
        </div>
        <div id="avl-log" class="lab-log"></div>
      </div>
    `;
    if (!avlRoot) avlLoadExamPreset();
    else renderAVLView();
  }

  /* ========================================================================
     LAB 2: BINARY MAX-HEAP & PRIORITY QUEUE
     ======================================================================== */
  let heapArr = [7, 8, 2, 4, 1, -3, 8, 10, -2, 5];
  let heapSteps = [];
  let heapStepIdx = 0;

  function buildHeapWithSteps(inputArr) {
    const A = inputArr.slice();
    const steps = [{ arr: A.slice(), active: [], swap: [], msg: `מערך התחלתי A[1..${A.length}] (לפני Build-Max-Heap). העלים באינדקסים ${Math.floor(A.length/2)+1}..${A.length} כבר ערימות חוקיות!` }];
    function maxHeapify(i, n) {
      const l = 2 * i, r = 2 * i + 1;
      let largest = i;
      if (l <= n && A[l - 1] > A[largest - 1]) largest = l;
      if (r <= n && A[r - 1] > A[largest - 1]) largest = r;
      if (largest !== i) {
        steps.push({ arr: A.slice(), active: [i, largest], swap: [i, largest], msg: `Max-Heapify(i=${i}): A[${i}]=${A[i-1]} קטן מ-A[${largest}]=${A[largest-1]} ⇒ מחליפים ביניהם וממשיכים מטה!` });
        const tmp = A[i - 1]; A[i - 1] = A[largest - 1]; A[largest - 1] = tmp;
        steps.push({ arr: A.slice(), active: [largest], swap: [], msg: `לאחר ההחלפה בין אינדקס ${i} ל-${largest}. ממשיכים לבדוק מטה מאינדקס ${largest}.` });
        maxHeapify(largest, n);
      } else {
        steps.push({ arr: A.slice(), active: [i], swap: [], msg: `Max-Heapify(i=${i}): A[${i}]=${A[i-1]} גדול או שווה משני בניו — תכונת הערימה מתקיימת!` });
      }
    }
    for (let i = Math.floor(A.length / 2); i >= 1; i--) {
      maxHeapify(i, A.length);
    }
    steps.push({ arr: A.slice(), active: [], swap: [], done: true, msg: `Build-Max-Heap הושלם בזמן O(n)! מערך הערימה הסופי: [${A.join(', ')}].` });
    heapArr = A;
    heapSteps = steps;
    heapStepIdx = 0;
  }

  function heapIncreaseKeyAction(idx, newKey) {
    const A = heapArr.slice();
    if (idx < 1 || idx > A.length || isNaN(newKey)) return;
    heapSteps = [{ arr: A.slice(), active: [idx], swap: [], msg: `מפעילים Increase-Key(A, i=${idx}, key=${newKey}). הערך הנוכחי הוא A[${idx}] = ${A[idx - 1]}.` }];
    if (newKey < A[idx - 1]) {
      heapSteps.push({ arr: A.slice(), active: [], swap: [idx], msg: `⚠️ שגיאה (מוקש מועד ב׳ תשפ״ה!): key=${newKey} קטן ממש מ-A[${idx}]=${A[idx-1]}! לפי CLRS הפעולה מחזירה שגיאה ואינה משנה את הערימה!` });
    } else {
      A[idx - 1] = newKey;
      let i = idx;
      heapSteps.push({ arr: A.slice(), active: [i], swap: [], msg: `מעדכנים A[${i}] = ${newKey} ומבעבעים מעלה (Sift-Up)...` });
      while (i > 1 && A[Math.floor(i / 2) - 1] < A[i - 1]) {
        const p = Math.floor(i / 2);
        heapSteps.push({ arr: A.slice(), active: [p, i], swap: [p, i], msg: `ההורה A[${p}]=${A[p-1]} < A[${i}]=${A[i-1]} ⇒ מחליפים!` });
        const tmp = A[p - 1]; A[p - 1] = A[i - 1]; A[i - 1] = tmp;
        i = p;
      }
      heapSteps.push({ arr: A.slice(), active: [i], swap: [], done: true, msg: `Increase-Key הושלם! מערך סופי: [${A.join(', ')}].` });
      heapArr = A;
    }
    heapStepIdx = 0;
    renderHeapView();
  }

  function heapExtractMaxAction() {
    if (!heapArr.length) return;
    const A = heapArr.slice();
    const maxV = A[0];
    heapSteps = [{ arr: A.slice(), active: [1], swap: [], msg: `Extract-Max: שולפים את השורש A[1] = ${maxV}, מעבירים את האיבר האחרון A[${A.length}]=${A[A.length-1]} לראש הערימה ומקטינים גודל.` }];
    const last = A.pop();
    if (A.length > 0) {
      A[0] = last;
      heapSteps.push({ arr: A.slice(), active: [1], swap: [], msg: `כעת A[1] = ${A[0]}. מפעילים Max-Heapify(A, 1)...` });
      let i = 1;
      while (true) {
        const l = 2 * i, r = 2 * i + 1;
        let largest = i;
        if (l <= A.length && A[l - 1] > A[largest - 1]) largest = l;
        if (r <= A.length && A[r - 1] > A[largest - 1]) largest = r;
        if (largest === i) break;
        heapSteps.push({ arr: A.slice(), active: [i, largest], swap: [i, largest], msg: `מחליפים A[${i}]=${A[i-1]} עם הבן הגדול A[${largest}]=${A[largest-1]}.` });
        const t = A[i - 1]; A[i - 1] = A[largest - 1]; A[largest - 1] = t;
        i = largest;
      }
    }
    heapSteps.push({ arr: A.slice(), active: [], swap: [], done: true, msg: `הושלם! הערך שנשלף: ${maxV}. ערימה חדשה: [${A.join(', ')}].` });
    heapArr = A;
    heapStepIdx = 0;
    renderHeapView();
  }

  function renderHeapTreeSVG(A, active, swap) {
    if (!A.length) return '<div class="muted" style="text-align:center;padding:40px">ערימה ריקה</div>';
    const depth = Math.floor(Math.log2(A.length));
    const width = Math.max(580, Math.pow(2, Math.min(depth, 4)) * 50);
    const height = (depth + 1) * 68 + 30;
    const pos = [];
    for (let i = 1; i <= A.length; i++) {
      const d = Math.floor(Math.log2(i));
      const idxInRow = i - Math.pow(2, d);
      const countInRow = Math.pow(2, d);
      const x = ((idxInRow + 0.5) / countInRow) * (width - 40) + 20;
      const y = 34 + d * 66;
      pos[i] = { x, y };
    }
    let edges = '';
    for (let i = 2; i <= A.length; i++) {
      const p = Math.floor(i / 2);
      edges += `<line x1="${pos[p].x}" y1="${pos[p].y}" x2="${pos[i].x}" y2="${pos[i].y}" class="svg-edge"/>`;
    }
    let nodes = '';
    for (let i = 1; i <= A.length; i++) {
      const cls = swap.includes(i) ? 'danger' : (active.includes(i) ? 'highlight' : '');
      nodes += `
        <g class="svg-node ${cls}">
          <circle cx="${pos[i].x}" cy="${pos[i].y}" r="19"/>
          <text x="${pos[i].x}" y="${pos[i].y}" font-size="14">${A[i - 1]}</text>
          <text x="${pos[i].x}" y="${pos[i].y - 26}" font-size="10" fill="var(--text-muted)">[${i}]</text>
        </g>`;
    }
    return `<svg class="viz-svg" viewBox="0 0 ${width} ${height}" style="max-width:${width}px">${edges}${nodes}</svg>`;
  }

  function renderHeapView() {
    const stage = document.getElementById('heap-stage');
    const log = document.getElementById('heap-log');
    const counter = document.getElementById('heap-step-counter');
    if (!stage) return;
    const st = heapSteps[heapStepIdx] || { arr: heapArr, active: [], swap: [], msg: '' };
    const strip = `
      <div class="array-strip">
        ${st.arr.map((v, idx) => {
          const i = idx + 1;
          const cls = st.swap.includes(i) ? 'swap' : (st.active.includes(i) ? 'active' : (st.done ? 'done' : ''));
          return `<div class="arr-cell ${cls}"><span class="idx">A[${i}]</span><span class="val">${v}</span></div>`;
        }).join('')}
      </div>
    `;
    stage.innerHTML = strip + renderHeapTreeSVG(st.arr, st.active, st.swap);
    log.innerHTML = `<strong>צעד ${heapStepIdx + 1}/${Math.max(1, heapSteps.length)}:</strong> ${st.msg}`;
    if (counter) counter.textContent = `${heapStepIdx + 1} / ${Math.max(1, heapSteps.length)}`;
  }

  function initHeapLab(body) {
    body.innerHTML = `
      <div class="card">
        <div class="lab-toolbar">
          <input id="heap-arr-input" class="lab-input ltr" value="7, 8, 2, 4, 1, -3, 8, 10, -2, 5" style="width:260px" />
          <button class="btn primary sm" onclick="Visualizers.heapRunBuild()">🏗️ Build-Max-Heap</button>
          <button class="btn secondary sm" onclick="Visualizers.heapExtract()">⬆️ Extract-Max</button>
          <span class="muted">|</span>
          <label class="small">i:</label><input id="heap-ik-i" type="number" class="lab-input" value="4" style="width:62px" />
          <label class="small">key:</label><input id="heap-ik-key" type="number" class="lab-input" value="5" style="width:72px" />
          <button class="btn warning sm" onclick="Visualizers.heapIncKey()">📈 Increase-Key (בדיקת מועד ב׳!)</button>
        </div>
        <div id="heap-stage" class="lab-stage"></div>
        <div class="step-controls">
          <button class="btn sm" onclick="Visualizers.heapStep(-1)">⏮️ צעד קודם</button>
          <span id="heap-step-counter" class="badge accent">1 / 1</span>
          <button class="btn sm primary" onclick="Visualizers.heapStep(1)">צעד הבא ⏭️</button>
          <button class="btn sm secondary" onclick="Visualizers.heapJumpEnd()">⏭️ קפוץ לתוצאה הסופית</button>
        </div>
        <div id="heap-log" class="lab-log"></div>
      </div>
    `;
    buildHeapWithSteps([7, 8, 2, 4, 1, -3, 8, 10, -2, 5]);
    renderHeapView();
  }

  /* ========================================================================
     LAB 3: SORTING, STABILITY & INVERSIONS STUDIO
     ======================================================================== */
  let sortSteps = [];
  let sortStepIdx = 0;

  function parseTaggedArray(str) {
    const nums = str.split(/[,\s]+/).map(Number).filter(n => !isNaN(n));
    const seen = {};
    const letters = 'abcdefghij';
    return nums.slice(0, 14).map(v => {
      seen[v] = (seen[v] || 0) + 1;
      return { val: v, tag: seen[v] > 1 ? letters[seen[v] - 1] : '' };
    }).map((item, _, arr) => {
      // If value appears more than once, give first occurrence 'a'
      if (arr.filter(x => x.val === item.val).length > 1 && item.tag === '') {
        return { val: item.val, tag: 'a' };
      }
      return item;
    });
  }

  function countInversionsSimple(items) {
    let c = 0;
    for (let i = 0; i < items.length; i++)
      for (let j = i + 1; j < items.length; j++)
        if (items[i].val > items[j].val) c++;
    return c;
  }

  function generateSortSteps(algo, items) {
    const arr = items.map(x => ({ ...x }));
    const n = arr.length;
    const steps = [];
    let comps = 0, swaps = 0, invFound = 0;
    const initInv = countInversionsSimple(arr);
    const snap = (msg, compare = [], swap = [], sorted = [], pivot = []) => {
      steps.push({ arr: arr.map(x => ({ ...x })), compare, swap, sorted, pivot, comps, swaps, invFound, initInv, msg });
    };
    snap(`קלט התחלתי (${n} איברים, ${initInv} היפוכים).`);

    if (algo === 'insertion') {
      for (let j = 1; j < n; j++) {
        const key = arr[j];
        let i = j - 1;
        snap(`איטרציה j=${j+1}: שולפים key=${key.val}${key.tag} ומשווים שמאלה.`, [j], [], Array.from({ length: j }, (_, k) => k));
        while (i >= 0) {
          comps++;
          if (arr[i].val > key.val) {
            arr[i + 1] = arr[i];
            swaps++; invFound++;
            snap(`היפוך תוקן (#${invFound})! ${arr[i].val}${arr[i].tag} > ${key.val}${key.tag} ⇒ מזיזים ימינה.`, [i], [i + 1], []);
            i--;
          } else {
            snap(`${arr[i].val}${arr[i].tag} <= ${key.val}${key.tag} ⇒ עוצרים (יציב!).`, [i, i + 1], [], []);
            break;
          }
        }
        arr[i + 1] = key;
        snap(`שיבצנו ${key.val}${key.tag} בתא ${i + 2}. תת-מערך 1..${j+1} ממוין!`, [], [], Array.from({ length: j + 1 }, (_, k) => k));
      }
    } else if (algo === 'bubble') {
      for (let j = 0; j < n - 1; j++) {
        const sorted = Array.from({ length: j }, (_, k) => n - 1 - k);
        for (let i = 0; i < n - 1 - j; i++) {
          comps++;
          if (arr[i].val > arr[i + 1].val) {
            const t = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = t; swaps++;
            snap(`החלפה: ${arr[i+1].val} > ${arr[i].val} ⇒ מבעבעים ימינה.`, [], [i, i + 1], sorted);
          } else {
            snap(`השוואה ללא החלפה: ${arr[i].val} <= ${arr[i+1].val}.`, [i, i + 1], [], sorted);
          }
        }
      }
    } else if (algo === 'merge') {
      function ms(l, r) {
        if (l >= r) return;
        const m = Math.floor((l + r) / 2);
        ms(l, m);
        ms(m + 1, r);
        const L = arr.slice(l, m + 1), R = arr.slice(m + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < L.length && j < R.length) {
          comps++;
          if (L[i].val <= R[j].val) {
            arr[k] = L[i++]; swaps++;
            snap(`Merge [${l+1}..${r+1}]: לוקחים מהחצי השמאלי (${arr[k].val}${arr[k].tag}) — שומר יציבות (<=)!`, [k], [], []);
          } else {
            invFound += (L.length - i);
            arr[k] = R[j++]; swaps++;
            snap(`Merge [${l+1}..${r+1}]: ${arr[k].val}${arr[k].tag} < ${L[i].val}${L[i].tag} ⇒ +${L.length - i} היפוכים חוצים (סה״כ ${invFound})!`, [], [k], []);
          }
          k++;
        }
        while (i < L.length) { arr[k++] = L[i++]; swaps++; }
        while (j < R.length) { arr[k++] = R[j++]; swaps++; }
        snap(`הסתיים מיזוג תת-מערך [${l+1}..${r+1}].`, [], [], Array.from({ length: r - l + 1 }, (_, x) => l + x));
      }
      ms(0, n - 1);
    } else if (algo === 'heap') {
      function heapify(i, size) {
        const l = 2 * i + 1, r = 2 * i + 2;
        let largest = i;
        if (l < size) { comps++; if (arr[l].val > arr[largest].val) largest = l; }
        if (r < size) { comps++; if (arr[r].val > arr[largest].val) largest = r; }
        if (largest !== i) {
          const t = arr[i]; arr[i] = arr[largest]; arr[largest] = t; swaps++;
          snap(`Max-Heapify: מחליפים אינדקס ${i+1} (${arr[largest].val}${arr[largest].tag}) עם ${largest+1} (${arr[i].val}${arr[i].tag}).`, [], [i, largest], Array.from({ length: n - size }, (_, k) => size + k));
          heapify(largest, size);
        }
      }
      for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(i, n);
      snap(`Build-Max-Heap הסתיים! כעת מחליפים את השורש עם הסוף שוב ושוב (שימו לב ליציבות על כפילויות!).`);
      for (let i = n - 1; i >= 1; i--) {
        const t = arr[0]; arr[0] = arr[i]; arr[i] = t; swaps++;
        snap(`שולחים את המקסימום ${arr[i].val}${arr[i].tag} למקומו הסופי בתא ${i+1}!`, [], [0, i], Array.from({ length: n - i }, (_, k) => i + k));
        heapify(0, i);
      }
    } else if (algo === 'quick') {
      function qs(l, r) {
        if (l >= r) return;
        const p = arr[r].val;
        const L = [], E = [], G = [];
        for (let i = l; i <= r; i++) {
          comps++;
          if (arr[i].val < p) L.push(arr[i]);
          else if (arr[i].val === p) E.push(arr[i]);
          else G.push(arr[i]);
        }
        const combined = [...L, ...E, ...G];
        for (let i = 0; i < combined.length; i++) { arr[l + i] = combined[i]; swaps++; }
        const pIndices = Array.from({ length: E.length }, (_, k) => l + L.length + k);
        snap(`QuickSort 3-way Partition על [${l+1}..${r+1}] עם ציר p=${p}: |L|=${L.length}, |E|=${E.length}, |G|=${G.length}.`, [], [], [], pIndices);
        qs(l, l + L.length - 1);
        qs(l + L.length + E.length, r);
      }
      qs(0, n - 1);
    } else if (algo === 'counting') {
      const minV = Math.min(...arr.map(x => x.val));
      const maxV = Math.max(...arr.map(x => x.val));
      if (minV < 0 || maxV > 30) {
        snap(`Counting Sort במעבדה דורש שלמים בטווח 0..30 (במערך שלכם הטווח [${minV}..${maxV}]).`);
      } else {
        const C = new Array(maxV + 1).fill(0);
        for (let j = 0; j < n; j++) C[arr[j].val]++;
        snap(`שלב 1 (מנייה): C = [${C.join(', ')}] (ללא השוואות בין איברים!).`);
        for (let i = 1; i <= maxV; i++) C[i] += C[i - 1];
        snap(`שלב 2 (סכומים מצטברים): C = [${C.join(', ')}]. כעת משבצים מהסוף להתחלה (j=${n}..1) לשמירת יציבות!`);
        const B = new Array(n);
        for (let j = n - 1; j >= 0; j--) {
          const v = arr[j].val;
          const pos = C[v] - 1;
          B[pos] = arr[j];
          C[v]--;
          swaps++;
          snap(`משבצים A[${j+1}]=${arr[j].val}${arr[j].tag} (מהסוף!) לתא B[${pos+1}] — שומר על יציבות מלאה!`, [j], [pos], []);
        }
        for (let i = 0; i < n; i++) arr[i] = B[i];
      }
    }

    snap(`המיון הושלם! סה״כ השוואות: ${comps}, כתיבות/החלפות: ${swaps}. (שימו לב לסדר תגיות a,b,c לבדיקת יציבות!).`, [], [], Array.from({ length: n }, (_, k) => k));
    return steps;
  }

  function renderSortView() {
    const stage = document.getElementById('sort-stage');
    const log = document.getElementById('sort-log');
    const stats = document.getElementById('sort-stats');
    const counter = document.getElementById('sort-step-counter');
    if (!stage || !sortSteps.length) return;
    const st = sortSteps[sortStepIdx];
    const vals = st.arr.map(x => x.val);
    const minV = Math.min(...vals);
    const maxV = Math.max(...vals);
    const span = Math.max(1, maxV - minV);
    stage.innerHTML = `
      <div class="sort-bars">
        ${st.arr.map((item, idx) => {
          const norm = maxV === minV ? 0.65 : (item.val - minV) / span;
          const h = Math.round(34 + norm * 150);
          const cls = st.swap.includes(idx) ? 'swap' : st.pivot.includes(idx) ? 'pivot' : st.compare.includes(idx) ? 'compare' : st.sorted.includes(idx) ? 'sorted' : '';
          return `
            <div class="sort-bar-col">
              <div class="sort-bar ${cls}" style="height:${h}px">${item.val}</div>
              <div class="sort-bar-tag">${item.tag ? item.val + '<sub>' + item.tag + '</sub>' : '#' + (idx + 1)}</div>
            </div>`;
        }).join('')}
      </div>
    `;
    stats.innerHTML = `<span class="badge accent">השוואות: ${st.comps}</span> <span class="badge purple">החלפות/כתיבות: ${st.swaps}</span> <span class="badge amber">היפוכים בקלט: ${st.initInv}</span>`;
    log.innerHTML = `<strong>צעד ${sortStepIdx + 1}/${sortSteps.length}:</strong> ${st.msg}`;
    if (counter) counter.textContent = `${sortStepIdx + 1} / ${sortSteps.length}`;
  }

  function initSortingLab(body) {
    body.innerHTML = `
      <div class="card">
        <div class="lab-toolbar">
          <select id="sort-algo" class="lab-input" onchange="Visualizers.sortBuild()">
            <option value="insertion">Insertion Sort (מיון הכנסה — Θ(n + I))</option>
            <option value="merge">Merge Sort (מיון מיזוג + ספירת היפוכים)</option>
            <option value="heap">Heap Sort (מיון ערימה — בדקו יציבות ומערך שווים!)</option>
            <option value="quick">Quick Sort (3-way L/E/G)</option>
            <option value="bubble">Bubble Sort (מיון בועות)</option>
            <option value="counting">Counting Sort (מיון מנייה — יציב)</option>
          </select>
          <input id="sort-input" class="lab-input ltr" value="6, 4, 5, 4, 2, 4, 1" style="width:210px" />
          <button class="btn primary sm" onclick="Visualizers.sortBuild()">▶️ טען והרץ</button>
          <button class="btn warning sm" onclick="Visualizers.sortPreset('ones')">✨ מועד ב׳: [1,1,1,1,1,1]</button>
          <button class="btn secondary sm" onclick="Visualizers.sortPreset('almost')">כמעט ממוין (2 היפוכים)</button>
        </div>
        <div id="sort-stats" style="margin-bottom:8px;display:flex;gap:8px;flex-wrap:wrap"></div>
        <div id="sort-stage" class="lab-stage"></div>
        <div class="step-controls">
          <button class="btn sm" onclick="Visualizers.sortStep(-1)">⏮️ קודם</button>
          <button class="btn sm primary" id="sort-play-btn" onclick="Visualizers.sortTogglePlay()">▶️ נגן אוטומטית</button>
          <button class="btn sm" onclick="Visualizers.sortStep(1)">הבא ⏭️</button>
          <span id="sort-step-counter" class="badge accent">1 / 1</span>
        </div>
        <div id="sort-log" class="lab-log"></div>
      </div>
    `;
    Visualizers.sortBuild();
  }

  /* ========================================================================
     LAB 4: GRAPH ALGORITHMS (BFS, DFS, Kosaraju SCC, Kruskal, Prim, Dijkstra)
     ======================================================================== */
  const GRAPH_PRESETS = {
    scc_exam: {
      name: 'מועד א׳ סמסטר ב׳ — Kosaraju SCC (a..f)',
      directed: true, weighted: false, defaultAlgo: 'scc',
      nodes: [
        { id: 'a', x: 100, y: 65 }, { id: 'b', x: 250, y: 65 }, { id: 'c', x: 400, y: 65 },
        { id: 'd', x: 100, y: 205 }, { id: 'e', x: 250, y: 205 }, { id: 'f', x: 400, y: 205 }
      ],
      edges: [
        { u: 'a', v: 'd', w: 1 }, { u: 'd', v: 'a', w: 1 }, { u: 'e', v: 'a', w: 1 },
        { u: 'e', v: 'd', w: 1 }, { u: 'e', v: 'b', w: 1 }, { u: 'e', v: 'c', w: 1 },
        { u: 'c', v: 'f', w: 1 }, { u: 'f', v: 'e', w: 1 }
      ]
    },
    kruskal_exam: {
      name: 'מועד א׳ סמסטר א׳ — גרף קרוסקל (a..e)',
      directed: false, weighted: true, defaultAlgo: 'kruskal',
      nodes: [
        { id: 'a', x: 100, y: 60 }, { id: 'b', x: 270, y: 60 },
        { id: 'c', x: 100, y: 210 }, { id: 'd', x: 270, y: 210 }, { id: 'e', x: 430, y: 135 }
      ],
      edges: [
        { u: 'a', v: 'b', w: 4 }, { u: 'a', v: 'c', w: 1 }, { u: 'a', v: 'e', w: 1 },
        { u: 'b', v: 'c', w: 2 }, { u: 'c', v: 'd', w: 1 }, { u: 'b', v: 'd', w: 4 },
        { u: 'b', v: 'e', w: 3 }, { u: 'd', v: 'e', w: 3 }
      ]
    },
    prim_exam: {
      name: 'מועד א׳ סמסטר א׳ — גרף פרים (a..h)',
      directed: false, weighted: true, defaultAlgo: 'prim',
      nodes: [
        { id: 'a', x: 185, y: 40 }, { id: 'g', x: 415, y: 40 },
        { id: 'c', x: 80, y: 120 }, { id: 'd', x: 135, y: 225 },
        { id: 'f', x: 265, y: 155 }, { id: 'b', x: 360, y: 130 },
        { id: 'e', x: 255, y: 255 }, { id: 'h', x: 420, y: 220 }
      ],
      edges: [
        { u: 'a', v: 'g', w: 5 }, { u: 'a', v: 'c', w: 8 }, { u: 'a', v: 'd', w: 3 }, { u: 'a', v: 'f', w: 2 },
        { u: 'c', v: 'd', w: 5 }, { u: 'd', v: 'f', w: 4 }, { u: 'd', v: 'e', w: 10 }, { u: 'f', v: 'e', w: 5 },
        { u: 'f', v: 'b', w: 1 }, { u: 'b', v: 'e', w: 4 }, { u: 'b', v: 'g', w: 8 }, { u: 'b', v: 'h', w: 9 },
        { u: 'e', v: 'h', w: 8 }, { u: 'g', v: 'h', w: 11 }
      ]
    },
    dijkstra_neg: {
      name: 'מועד א׳ סמסטר א׳ — דוגמה נגדית לדייקסטרה (משקל שלילי!)',
      directed: true, weighted: true, defaultAlgo: 'dijkstra',
      nodes: [
        { id: 's', x: 100, y: 140 }, { id: 'a', x: 340, y: 65 }, { id: 'b', x: 340, y: 215 }
      ],
      edges: [
        { u: 's', v: 'a', w: 2 }, { u: 's', v: 'b', w: 5 }, { u: 'b', v: 'a', w: -10 }
      ]
    }
  };

  let graphPresetKey = 'scc_exam';
  let graphAlgo = 'scc';
  let graphSteps = [];
  let graphStepIdx = 0;

  function buildGraphSteps(presetKey, algo) {
    const g = GRAPH_PRESETS[presetKey];
    const steps = [];
    const nodeIds = g.nodes.map(n => n.id);
    const adj = {};
    nodeIds.forEach(id => adj[id] = []);
    g.edges.forEach((e, idx) => {
      adj[e.u].push({ to: e.v, w: e.w, idx });
      if (!g.directed) adj[e.v].push({ to: e.u, w: e.w, idx });
    });

    if (algo === 'bfs') {
      const start = nodeIds[0];
      const dist = {}; nodeIds.forEach(v => dist[v] = '∞');
      const visited = new Set([start]);
      const treeEdges = new Set();
      dist[start] = 0;
      const Q = [start];
      steps.push({ visited: new Set(visited), current: start, treeEdges: new Set(), activeEdge: -1, labels: { ...dist }, msg: `אתחול BFS מ-${start}: dist[${start}]=0, תור Q = [${Q.join(', ')}].` });
      while (Q.length) {
        const u = Q.shift();
        steps.push({ visited: new Set(visited), current: u, treeEdges: new Set(treeEdges), activeEdge: -1, labels: { ...dist }, msg: `שולפים ${u} מהתור (dist=${dist[u]}) וסורקים שכנים.` });
        for (const e of adj[u]) {
          if (!visited.has(e.to)) {
            visited.add(e.to);
            dist[e.to] = dist[u] + 1;
            treeEdges.add(e.idx);
            Q.push(e.to);
            steps.push({ visited: new Set(visited), current: e.to, treeEdges: new Set(treeEdges), activeEdge: e.idx, labels: { ...dist }, msg: `גילוי ${e.to} דרך (${u},${e.to}): dist[${e.to}] = ${dist[e.to]}, תור Q = [${Q.join(', ')}].` });
          }
        }
      }
      steps.push({ visited: new Set(visited), current: null, treeEdges: new Set(treeEdges), activeEdge: -1, labels: { ...dist }, msg: `BFS הסתיים ב-O(|V|+|E|)!` });
    } else if (algo === 'dfs') {
      let time = 0;
      const d = {}, f = {}, visited = new Set(), treeEdges = new Set();
      const mkLabels = () => {
        const L = {};
        nodeIds.forEach(v => L[v] = d[v] ? `${d[v]}/${f[v] || '?'}` : '');
        return L;
      };
      function dfsVisit(u) {
        visited.add(u);
        d[u] = ++time;
        steps.push({ visited: new Set(visited), current: u, treeEdges: new Set(treeEdges), activeEdge: -1, labels: mkLabels(), msg: `גילוי ${u}: d[${u}] = ${d[u]}.` });
        for (const e of adj[u]) {
          if (!visited.has(e.to)) {
            treeEdges.add(e.idx);
            dfsVisit(e.to);
          }
        }
        f[u] = ++time;
        steps.push({ visited: new Set(visited), current: u, treeEdges: new Set(treeEdges), activeEdge: -1, labels: mkLabels(), msg: `סיום ${u}: f[${u}] = ${f[u]} (מקטע [${d[u]}, ${f[u]}]).` });
      }
      for (const v of nodeIds) if (!visited.has(v)) dfsVisit(v);
    } else if (algo === 'scc') {
      let time = 0;
      const d = {}, f = {}, vis1 = new Set(), order = [];
      function dfs1(u) {
        vis1.add(u); d[u] = ++time;
        for (const e of adj[u]) if (!vis1.has(e.to)) dfs1(e.to);
        f[u] = ++time; order.push(u);
      }
      for (const v of nodeIds) if (!vis1.has(v)) dfs1(v);
      const lbl1 = {}; nodeIds.forEach(v => lbl1[v] = `${d[v]}/${f[v]}`);
      steps.push({ visited: new Set(), current: null, treeEdges: new Set(), activeEdge: -1, labels: lbl1, msg: `שלב 1 (DFS על G): זמני d/f חושבו! סדר יורד של זמני סיום f: [${order.slice().reverse().join(', ')}].` });
      // Transpose
      const adjT = {}; nodeIds.forEach(id => adjT[id] = []);
      g.edges.forEach((e, idx) => adjT[e.v].push({ to: e.u, idx }));
      const vis2 = new Set();
      const sccLbl = {};
      let sccNum = 0;
      const sccs = [];
      for (const v of order.slice().reverse()) {
        if (!vis2.has(v)) {
          sccNum++;
          const comp = [];
          (function dfs2(u) {
            vis2.add(u); comp.push(u); sccLbl[u] = `C${sccNum}`;
            for (const e of adjT[u]) if (!vis2.has(e.to)) dfs2(e.to);
          })(v);
          sccs.push(`C${sccNum}={${comp.join(',')}}`);
          steps.push({ visited: new Set(vis2), current: v, treeEdges: new Set(), activeEdge: -1, labels: { ...sccLbl }, msg: `שלב 3 (DFS על G^T מ-${v} בעל ה-f הגבוה הנותר): נמצא רכיב קשירות חזק C${sccNum} = {${comp.join(', ')}}!` });
        }
      }
      steps.push({ visited: new Set(vis2), current: null, treeEdges: new Set(), activeEdge: -1, labels: { ...sccLbl }, msg: `Kosaraju הסתיים! כל הרכיבים: ${sccs.join(' , ')}.` });
    } else if (algo === 'kruskal') {
      const sorted = g.edges.map((e, idx) => ({ ...e, idx })).sort((a, b) => a.w - b.w);
      const parent = {}; nodeIds.forEach(v => parent[v] = v);
      const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));
      const treeEdges = new Set(), rej = new Set();
      let total = 0;
      steps.push({ visited: new Set(), current: null, treeEdges: new Set(), rejectedEdges: new Set(), activeEdge: -1, labels: {}, msg: `קרוסקל: ממיינים ${sorted.length} צלעות בסדר עולה של משקל.` });
      for (const e of sorted) {
        if (find(e.u) !== find(e.v)) {
          parent[find(e.u)] = find(e.v);
          treeEdges.add(e.idx);
          total += e.w;
          steps.push({ visited: new Set(), current: null, treeEdges: new Set(treeEdges), rejectedEdges: new Set(rej), activeEdge: e.idx, labels: {}, msg: `צלע (${e.u},${e.v}) במשקל ${e.w}: מחברת רכיבים זרים ⇒ מצורפת לעץ! (משקל מצטבר: ${total}).` });
        } else {
          rej.add(e.idx);
          steps.push({ visited: new Set(), current: null, treeEdges: new Set(treeEdges), rejectedEdges: new Set(rej), activeEdge: e.idx, labels: {}, msg: `צלע (${e.u},${e.v}) במשקל ${e.w}: יוצרת מעגל ⇒ נדחית!` });
        }
      }
      steps.push({ visited: new Set(nodeIds), current: null, treeEdges: new Set(treeEdges), rejectedEdges: new Set(rej), activeEdge: -1, labels: {}, msg: `קרוסקל הסתיים! משקל ה-MST הכולל: ${total}.` });
    } else if (algo === 'prim') {
      const start = nodeIds[0];
      const inTree = new Set([start]);
      const treeEdges = new Set();
      let total = 0, stepNum = 0;
      steps.push({ visited: new Set(inTree), current: start, treeEdges: new Set(), activeEdge: -1, labels: {}, msg: `פרים: מתחילים מהשורש ${start}.` });
      while (inTree.size < nodeIds.length) {
        let best = null;
        g.edges.forEach((e, idx) => {
          const aIn = inTree.has(e.u), bIn = inTree.has(e.v);
          if (aIn !== bIn) {
            if (!best || e.w < best.w) best = { ...e, idx, newV: aIn ? e.v : e.u };
          }
        });
        if (!best) break;
        inTree.add(best.newV);
        treeEdges.add(best.idx);
        total += best.w;
        stepNum++;
        steps.push({ visited: new Set(inTree), current: best.newV, treeEdges: new Set(treeEdges), activeEdge: best.idx, labels: {}, msg: `זמן צירוף #${stepNum}: הצלע הקלה החוצה את החתך היא (${best.u},${best.v}) במשקל ${best.w} ⇒ מצרפים את ${best.newV}! (משקל מצטבר: ${total}).` });
      }
      steps.push({ visited: new Set(inTree), current: null, treeEdges: new Set(treeEdges), activeEdge: -1, labels: {}, msg: `פרים הסתיים! משקל ה-MST הכולל: ${total}.` });
    } else if (algo === 'dijkstra') {
      const start = nodeIds[0];
      const dist = {}; nodeIds.forEach(v => dist[v] = Infinity);
      dist[start] = 0;
      const closed = new Set();
      const treeEdges = new Set();
      const fmt = () => { const o = {}; nodeIds.forEach(v => o[v] = dist[v] === Infinity ? '∞' : dist[v]); return o; };
      steps.push({ visited: new Set(), current: start, treeEdges: new Set(), activeEdge: -1, labels: fmt(), msg: `אתחול דייקסטרה מ-${start}: dist[${start}] = 0.` });
      while (closed.size < nodeIds.length) {
        let u = null;
        for (const v of nodeIds) if (!closed.has(v) && (u === null || dist[v] < dist[u])) u = v;
        if (u === null || dist[u] === Infinity) break;
        closed.add(u);
        steps.push({ visited: new Set(closed), current: u, treeEdges: new Set(treeEdges), activeEdge: -1, labels: fmt(), msg: `שולפים ונועלים את ${u} עם dist[${u}] = ${dist[u]}. מבצעים Relax לשכנים הפתוחים...` });
        for (const e of adj[u]) {
          if (closed.has(e.to)) {
            if (dist[u] + e.w < dist[e.to]) {
              steps.push({ visited: new Set(closed), current: e.to, treeEdges: new Set(treeEdges), activeEdge: e.idx, labels: fmt(), msg: `🔥 כישלון דייקסטרה! קשת (${u},${e.to}) במשקל ${e.w} מציעה מרחק ${dist[u]+e.w} < ${dist[e.to]}, אבל ${e.to} כבר ננעל (נסגר) בשלב קודם!` });
            }
          } else if (dist[u] + e.w < dist[e.to]) {
            dist[e.to] = dist[u] + e.w;
            treeEdges.add(e.idx);
            steps.push({ visited: new Set(closed), current: e.to, treeEdges: new Set(treeEdges), activeEdge: e.idx, labels: fmt(), msg: `Relax(${u},${e.to}): משפרים dist[${e.to}] = ${dist[e.to]}.` });
          }
        }
      }
      steps.push({ visited: new Set(closed), current: null, treeEdges: new Set(treeEdges), activeEdge: -1, labels: fmt(), msg: `דייקסטרה הסתיים! מרחקים סופיים: ${nodeIds.map(v => `${v}:${dist[v]}`).join(', ')}.` });
    }
    graphSteps = steps;
    graphStepIdx = 0;
  }

  function renderGraphView() {
    const stage = document.getElementById('graph-stage');
    const log = document.getElementById('graph-log');
    const counter = document.getElementById('graph-step-counter');
    if (!stage) return;
    const g = GRAPH_PRESETS[graphPresetKey];
    const st = graphSteps[graphStepIdx] || { visited: new Set(), current: null, treeEdges: new Set(), rejectedEdges: new Set(), activeEdge: -1, labels: {}, msg: '' };
    const nmap = {}; g.nodes.forEach(n => nmap[n.id] = n);

    const edgesSVG = g.edges.map((e, idx) => {
      const a = nmap[e.u], b = nmap[e.v];
      const dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const ox = (dx / len) * 21, oy = (dy / len) * 21;
      // Offset parallel opposite edges slightly
      const hasOpp = g.directed && g.edges.some(o => o.u === e.v && o.v === e.u);
      const px = hasOpp ? (-dy / len) * 6 : 0;
      const py = hasOpp ? (dx / len) * 6 : 0;
      const x1 = a.x + ox + px, y1 = a.y + oy + py;
      const x2 = b.x - ox + px, y2 = b.y - oy + py;
      const cls = st.activeEdge === idx ? 'active' : (st.treeEdges && st.treeEdges.has(idx)) ? 'tree' : (st.rejectedEdges && st.rejectedEdges.has(idx)) ? 'rejected' : '';
      const mx = (x1 + x2) / 2 + px * 1.4, my = (y1 + y2) / 2 + py * 1.4 - 6;
      return `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="svg-edge ${cls}" ${g.directed ? 'marker-end="url(#g-arr)"' : ''}/>
        ${g.weighted ? `<text x="${mx}" y="${my}" fill="${e.w < 0 ? 'var(--red)' : 'var(--amber)'}" font-size="13" font-weight="800" text-anchor="middle">${e.w}</text>` : ''}
      `;
    }).join('');

    const nodesSVG = g.nodes.map(n => {
      const cls = st.current === n.id ? 'current' : (st.visited && st.visited.has(n.id)) ? 'visited' : '';
      const lbl = st.labels && st.labels[n.id] !== undefined ? st.labels[n.id] : '';
      return `
        <g class="svg-node ${cls}">
          <circle cx="${n.x}" cy="${n.y}" r="20"/>
          <text x="${n.x}" y="${n.y}" font-size="15">${n.id}</text>
          ${lbl !== '' ? `<text x="${n.x}" y="${n.y - 28}" font-size="12" fill="var(--teal)" font-weight="800">${lbl}</text>` : ''}
        </g>`;
    }).join('');

    stage.innerHTML = `
      <svg class="viz-svg" viewBox="0 0 510 290" style="max-width:540px">
        <defs><marker id="g-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/></marker></defs>
        ${edgesSVG}
        ${nodesSVG}
      </svg>
    `;
    log.innerHTML = `<strong>צעד ${graphStepIdx + 1}/${Math.max(1, graphSteps.length)}:</strong> ${st.msg}`;
    if (counter) counter.textContent = `${graphStepIdx + 1} / ${Math.max(1, graphSteps.length)}`;
  }

  function initGraphLab(body) {
    body.innerHTML = `
      <div class="card">
        <div class="lab-toolbar">
          <select id="graph-preset-sel" class="lab-input" onchange="Visualizers.graphChangePreset()">
            ${Object.keys(GRAPH_PRESETS).map(k => `<option value="${k}" ${k === graphPresetKey ? 'selected' : ''}>${GRAPH_PRESETS[k].name}</option>`).join('')}
          </select>
          <select id="graph-algo-sel" class="lab-input" onchange="Visualizers.graphRun()">
            <option value="scc">Kosaraju SCC</option>
            <option value="bfs">BFS (לרוחב)</option>
            <option value="dfs">DFS (לעומק + d/f)</option>
            <option value="kruskal">Kruskal (MST)</option>
            <option value="prim">Prim (MST)</option>
            <option value="dijkstra">Dijkstra (מסלול קצר)</option>
          </select>
          <button class="btn primary sm" onclick="Visualizers.graphRun()">▶️ הרץ אלגוריתם</button>
        </div>
        <div id="graph-stage" class="lab-stage"></div>
        <div class="step-controls">
          <button class="btn sm" onclick="Visualizers.graphStep(-1)">⏮️ צעד קודם</button>
          <span id="graph-step-counter" class="badge accent">1 / 1</span>
          <button class="btn sm primary" onclick="Visualizers.graphStep(1)">צעד הבא ⏭️</button>
        </div>
        <div id="graph-log" class="lab-log"></div>
      </div>
    `;
    document.getElementById('graph-algo-sel').value = GRAPH_PRESETS[graphPresetKey].defaultAlgo;
    graphAlgo = GRAPH_PRESETS[graphPresetKey].defaultAlgo;
    buildGraphSteps(graphPresetKey, graphAlgo);
    renderGraphView();
  }

  /* ========================================================================
     LAB 5: HASH TABLES & OPEN ADDRESSING
     ======================================================================== */
  let hashMode = 'linear';
  let hashM = 11;
  let hashTable = [];
  let hashLog = 'הכניסו מפתחות (למשל 10, 21, 32 — כולם ≡ 10 mod 11!) כדי לראות התנגשויות, גישוש ותגיות DELETED.';

  function resetHash() {
    hashTable = hashMode === 'chaining'
      ? Array.from({ length: hashM }, () => [])
      : Array.from({ length: hashM }, () => null);
  }
  function hashProbe(k, i) {
    const h1 = ((k % hashM) + hashM) % hashM;
    if (hashMode === 'linear') return (h1 + i) % hashM;
    if (hashMode === 'quadratic') return (h1 + i + i * i) % hashM;
    const h2 = 1 + (((k % (hashM - 1)) + (hashM - 1)) % (hashM - 1));
    return (h1 + i * h2) % hashM;
  }
  function renderHashView() {
    const stage = document.getElementById('hash-stage');
    const logEl = document.getElementById('hash-log');
    if (!stage) return;
    const n = hashMode === 'chaining'
      ? hashTable.reduce((s, b) => s + b.length, 0)
      : hashTable.filter(x => x !== null && x !== 'DELETED').length;
    const alpha = (n / hashM).toFixed(2);
    let html = `<div style="margin-bottom:12px"><span class="badge accent">m = ${hashM}</span> <span class="badge teal">n = ${n}</span> <span class="badge purple">מקדם עומס α = ${alpha}</span></div>`;
    if (hashMode === 'chaining') {
      html += `<div style="display:flex;flex-direction:column;gap:6px;direction:ltr">`;
      hashTable.forEach((bucket, i) => {
        html += `<div style="display:flex;align-items:center;gap:8px"><div class="arr-cell" style="min-width:56px"><span class="idx">T[${i}]</span></div><span>→</span>${bucket.length ? bucket.map(k => `<span class="badge accent">${k}</span>`).join(' → ') : '<span class="muted small">NIL</span>'}</div>`;
      });
      html += `</div>`;
    } else {
      html += `<div class="array-strip">`;
      hashTable.forEach((cell, i) => {
        const cls = cell === 'DELETED' ? 'swap' : (cell !== null ? 'done' : '');
        const label = cell === null ? 'NIL' : cell;
        html += `<div class="arr-cell ${cls}" style="min-width:66px"><span class="idx">T[${i}]</span><span class="val" style="font-size:${cell === 'DELETED' ? '0.75rem' : '0.96rem'}">${label}</span></div>`;
      });
      html += `</div>`;
    }
    stage.innerHTML = html;
    logEl.innerHTML = hashLog;
  }

  function initHashLab(body) {
    resetHash();
    body.innerHTML = `
      <div class="card">
        <div class="lab-toolbar">
          <select id="hash-mode" class="lab-input" onchange="Visualizers.hashSetMode()">
            <option value="linear">מיעון פתוח — חיפוש ליניארי (h(k)+i) mod m</option>
            <option value="quadratic">מיעון פתוח — חיפוש ריבועי (h(k)+i+i²) mod m</option>
            <option value="double">מיעון פתוח — גיבוב כפול (h₁(k)+i·h₂(k)) mod m</option>
            <option value="chaining">שרשור — Chaining (רשימות מקושרות)</option>
          </select>
          <input id="hash-key" type="number" class="lab-input" placeholder="מפתח k" value="10" style="width:100px" />
          <button class="btn primary sm" onclick="Visualizers.hashOp('insert')">➕ הכנס</button>
          <button class="btn secondary sm" onclick="Visualizers.hashOp('search')">🔍 חפש</button>
          <button class="btn danger-outline sm" onclick="Visualizers.hashOp('delete')">🗑️ מחק</button>
          <button class="btn warning sm" onclick="Visualizers.hashDemoCollision()">✨ הדגם התנגשות + DELETED</button>
        </div>
        <div id="hash-stage" class="lab-stage"></div>
        <div id="hash-log" class="lab-log"></div>
      </div>
    `;
    renderHashView();
  }

  /* ========================================================================
     LAB 6: MASTER THEOREM SOLVER & ASYMPTOTIC ORDER TRAINER
     ======================================================================== */
  function solveMasterTheorem() {
    const a = parseFloat(document.getElementById('mt-a').value);
    const b = parseFloat(document.getElementById('mt-b').value);
    const c = parseFloat(document.getElementById('mt-c').value);
    const k = parseFloat(document.getElementById('mt-k').value);
    const out = document.getElementById('mt-output');
    if (!(a >= 1 && b > 1 && c >= 0 && k >= 0)) {
      out.innerHTML = '<div class="callout warning">ודאו כי $a \\ge 1,\\; b > 1,\\; c \\ge 0,\\; k \\ge 0$.</div>';
      out.innerHTML = MathRender.render(out.innerHTML);
      return;
    }
    const logba = Math.log(a) / Math.log(b);
    const fmtPow = (base, exp) => exp === 0 ? '' : (exp === 1 ? base : `${base}^{${exp}}`);
    const fmtTerm = (cc, kk) => {
      const pN = fmtPow('n', cc);
      const pL = fmtPow('\\log', kk) ? (kk === 1 ? '\\log n' : `\\log^{${kk}} n`) : '';
      if (!pN && !pL) return '1';
      if (pN && pL) return `${pN} \\cdot ${pL}`;
      return pN || pL;
    };
    const fStr = fmtTerm(c, k);
    let html = `<p><strong>הנוסחה:</strong> $T(n) = ${a} \\cdot T\\left(\\frac{n}{${b}}\\right) + \\Theta(${fStr})$</p>`;
    html += `<p><strong>שלב 1 — חישוב מעריך העלים:</strong> $\\log_{${b}} ${a} \\approx ${logba.toFixed(3)}$, כלומר עבודת העלים היא $\\Theta(n^{${logba.toFixed(3)}})$.</p>`;
    const eps = 1e-6;
    if (logba > c + eps) {
      const exactExp = Math.abs(logba - Math.round(logba)) < 1e-9 ? String(Math.round(logba)) : `\\log_{${b}} ${a}`;
      const res = exactExp === '1' ? 'n' : `n^{${exactExp}}`;
      html += `<div class="callout tip"><div class="callout-title">✅ מקרה 1 (העלים מנצחים!)</div>כי $\\log_{${b}} ${a} > ${c}$ (קיים $\\varepsilon > 0$ כך ש-$f(n) = O(n^{\\log_${b} ${a} - \\varepsilon})$).<br/><strong>פתרון:</strong> $$T(n) = \\Theta\\left(${res}\\right)$$</div>`;
    } else if (Math.abs(logba - c) <= eps) {
      const res = fmtTerm(c, k + 1);
      html += `<div class="callout tip"><div class="callout-title">✅ מקרה 2 ${k > 0 ? 'המורחב (עם לוגריתם!)' : '(תיקו — עבודה שווה בכל רמה)'}</div>כי $\\log_{${b}} ${a} = ${c}$ ו-$f(n) = \\Theta(${fStr})$.<br/><strong>פתרון:</strong> $$T(n) = \\Theta\\left(${res}\\right)$$</div>`;
    } else {
      const ratio = a / Math.pow(b, c);
      html += `<div class="callout tip"><div class="callout-title">✅ מקרה 3 (השורש מנצח!)</div>כי $\\log_{${b}} ${a} < ${c}$, ומתקיים תנאי הרגולריות: $a \\cdot f(n/b) \\le \\frac{${a}}{${b}^{${c}}} f(n) \\approx ${ratio.toFixed(3)} \\cdot f(n)$ עם $c' = ${ratio.toFixed(3)} \\in (0, 1)$.<br/><strong>פתרון:</strong> $$T(n) = \\Theta\\left(${fStr}\\right)$$</div>`;
    }
    out.innerHTML = MathRender.render(html);
  }

  function initAsymptoticsLab(body) {
    body.innerHTML = `
      <div class="card">
        <h2>⚡ מחשבון ופותר משפט האב צעד-אחר-צעד</h2>
        <p class="muted">הזינו פרמטרים לנוסחה $T(n) = a \\cdot T(n/b) + \\Theta(n^c \\log^k n)$ וקבלו ניתוח מלא לפי דף הנוסחאות של 67109:</p>
        <div class="lab-toolbar">
          <label>a =</label><input id="mt-a" type="number" step="1" value="5" class="lab-input" style="width:75px" />
          <label>b =</label><input id="mt-b" type="number" step="1" value="2" class="lab-input" style="width:75px" />
          <label>c =</label><input id="mt-c" type="number" step="0.5" value="2" class="lab-input" style="width:75px" />
          <label>k (חזקת log) =</label><input id="mt-k" type="number" step="1" value="0" class="lab-input" style="width:75px" />
          <button class="btn primary sm" onclick="Visualizers.solveMT()">פתור עכשיו</button>
          <button class="btn secondary sm" onclick="Visualizers.mtPreset(5,2,2,0)">מועד א׳: 5T(n/2)+n²</button>
          <button class="btn secondary sm" onclick="Visualizers.mtPreset(3,4,1,1)">סיכום עמ׳ 44: 3T(n/4)+n log n</button>
          <button class="btn secondary sm" onclick="Visualizers.mtPreset(2,2,1,1)">סיכום עמ׳ 45: 2T(n/2)+n log n</button>
        </div>
        <div id="mt-output"></div>
      </div>
    `;
    body.innerHTML = MathRender.render(body.innerHTML);
    solveMasterTheorem();
  }

  /* ========================================================================
     PUBLIC API
     ======================================================================== */
  global.Visualizers = {
    LAB_LIST,
    renderLabsHub,
    switchLab,
    stopAnimations,
    // AVL
    avlInsert: () => avlInsertAction(parseInt(document.getElementById('avl-key-input').value, 10)),
    avlDelete: () => avlDeleteAction(parseInt(document.getElementById('avl-key-input').value, 10)),
    avlExamPreset: () => avlLoadExamPreset(),
    avlExamInsert15: () => { avlLoadExamPreset(); avlInsertAction(15); },
    avlExamDelete3: () => { avlLoadExamPreset(); avlDeleteAction(3); },
    avlClear: () => { avlRoot = null; avlSteps = [{ tree: null, msg: 'העץ נוקה.' }]; avlStepIdx = 0; renderAVLView(); },
    avlStep: d => { avlStepIdx = Math.max(0, Math.min(avlSteps.length - 1, avlStepIdx + d)); renderAVLView(); },
    // Heap
    heapRunBuild: () => {
      const nums = document.getElementById('heap-arr-input').value.split(/[,\s]+/).map(Number).filter(n => !isNaN(n));
      if (nums.length) { buildHeapWithSteps(nums); renderHeapView(); }
    },
    heapExtract: () => heapExtractMaxAction(),
    heapIncKey: () => heapIncreaseKeyAction(parseInt(document.getElementById('heap-ik-i').value, 10), parseInt(document.getElementById('heap-ik-key').value, 10)),
    heapStep: d => { heapStepIdx = Math.max(0, Math.min(heapSteps.length - 1, heapStepIdx + d)); renderHeapView(); },
    heapJumpEnd: () => { heapStepIdx = Math.max(0, heapSteps.length - 1); renderHeapView(); },
    // Sorting
    sortBuild: () => {
      stopAnimations();
      const algo = document.getElementById('sort-algo').value;
      const items = parseTaggedArray(document.getElementById('sort-input').value);
      sortSteps = generateSortSteps(algo, items);
      sortStepIdx = 0;
      renderSortView();
    },
    sortPreset: type => {
      const inp = document.getElementById('sort-input');
      if (type === 'ones') inp.value = '1, 1, 1, 1, 1, 1';
      else if (type === 'almost') inp.value = '1, 2, 4, 3, 5, 7, 6, 8';
      Visualizers.sortBuild();
    },
    sortStep: d => { stopAnimations(); sortStepIdx = Math.max(0, Math.min(sortSteps.length - 1, sortStepIdx + d)); renderSortView(); },
    sortTogglePlay: () => {
      const btn = document.getElementById('sort-play-btn');
      if (sortTimer) { stopAnimations(); if (btn) btn.textContent = '▶️ נגן אוטומטית'; return; }
      if (btn) btn.textContent = '⏸️ עצור';
      sortTimer = setInterval(() => {
        if (sortStepIdx < sortSteps.length - 1) { sortStepIdx++; renderSortView(); }
        else { stopAnimations(); if (btn) btn.textContent = '▶️ נגן אוטומטית'; }
      }, 650);
    },
    // Graph
    graphChangePreset: () => {
      graphPresetKey = document.getElementById('graph-preset-sel').value;
      const def = GRAPH_PRESETS[graphPresetKey].defaultAlgo;
      document.getElementById('graph-algo-sel').value = def;
      graphAlgo = def;
      buildGraphSteps(graphPresetKey, graphAlgo);
      renderGraphView();
    },
    graphRun: () => {
      graphPresetKey = document.getElementById('graph-preset-sel').value;
      graphAlgo = document.getElementById('graph-algo-sel').value;
      buildGraphSteps(graphPresetKey, graphAlgo);
      renderGraphView();
    },
    graphStep: d => { graphStepIdx = Math.max(0, Math.min(graphSteps.length - 1, graphStepIdx + d)); renderGraphView(); },
    // Hashing
    hashSetMode: () => {
      hashMode = document.getElementById('hash-mode').value;
      resetHash();
      hashLog = 'מצב הגיבוב הוחלף והטבלה אופסה.';
      renderHashView();
    },
    hashOp: op => {
      const k = parseInt(document.getElementById('hash-key').value, 10);
      if (isNaN(k)) return;
      if (hashMode === 'chaining') {
        const idx = ((k % hashM) + hashM) % hashM;
        if (op === 'insert') {
          if (!hashTable[idx].includes(k)) hashTable[idx].unshift(k);
          hashLog = `הכנסה (שרשור): h(${k}) = ${idx} ⇒ הוכנס לראש הרשימה בתא T[${idx}] ב-O(1).`;
        } else if (op === 'search') {
          const found = hashTable[idx].includes(k);
          hashLog = `חיפוש (שרשור): h(${k}) = ${idx}. ${found ? 'נמצא!' : 'לא נמצא'} (אורך הרשימה: ${hashTable[idx].length}).`;
        } else {
          hashTable[idx] = hashTable[idx].filter(x => x !== k);
          hashLog = `מחיקה (שרשור): הוסר ${k} מתא T[${idx}].`;
        }
      } else {
        const trace = [];
        if (op === 'insert') {
          let placed = false;
          for (let i = 0; i < hashM; i++) {
            const p = hashProbe(k, i); trace.push(`T[${p}]`);
            if (hashTable[p] === null || hashTable[p] === 'DELETED' || hashTable[p] === k) {
              hashTable[p] = k; placed = true;
              hashLog = `הכנסה (${hashMode}): רצף גישוש ${trace.join(' → ')} ⇒ שובץ בתא T[${p}]!`;
              break;
            }
          }
          if (!placed) hashLog = `⚠️ גלישה (Overflow)! הטבלה מלאה לאחר ${hashM} צעדים.`;
        } else if (op === 'search') {
          let foundAt = -1;
          for (let i = 0; i < hashM; i++) {
            const p = hashProbe(k, i); trace.push(`T[${p}](${hashTable[p] === null ? 'NIL' : hashTable[p]})`);
            if (hashTable[p] === k) { foundAt = p; break; }
            if (hashTable[p] === null) break;
          }
          hashLog = `חיפוש ${k}: ${trace.join(' → ')} ⇒ ${foundAt !== -1 ? '✅ נמצא בתא T[' + foundAt + ']!' : '❌ לא קיים (עצרנו ב-NIL או בסיום הטבלה).'}`;
        } else {
          let delAt = -1;
          for (let i = 0; i < hashM; i++) {
            const p = hashProbe(k, i); trace.push(`T[${p}]`);
            if (hashTable[p] === k) { hashTable[p] = 'DELETED'; delAt = p; break; }
            if (hashTable[p] === null) break;
          }
          hashLog = delAt !== -1
            ? `מחיקת ${k}: סומן כ-DELETED בתא T[${delAt}] (ולא NIL!) כדי לא לשבור שרשראות גישוש!`
            : `המפתח ${k} לא נמצא למחיקה.`;
        }
      }
      renderHashView();
    },
    hashDemoCollision: () => {
      hashMode = 'linear';
      document.getElementById('hash-mode').value = 'linear';
      resetHash();
      [10, 21, 32].forEach(k => { document.getElementById('hash-key').value = k; Visualizers.hashOp('insert'); });
      document.getElementById('hash-key').value = 21; Visualizers.hashOp('delete');
      document.getElementById('hash-key').value = 32; Visualizers.hashOp('search');
      hashLog = '✨ הדגמה: הכנסנו 10 (T[10]), 21 (גלש ל-T[0]), 32 (גלש ל-T[1]). מחקנו את 21 (סומן DELETED ב-T[0]). חיפוש 32 עבר מעל DELETED ומצא את 32 ב-T[1]!';
      renderHashView();
    },
    // Master Theorem
    solveMT: solveMasterTheorem,
    mtPreset: (a, b, c, k) => {
      document.getElementById('mt-a').value = a;
      document.getElementById('mt-b').value = b;
      document.getElementById('mt-c').value = c;
      document.getElementById('mt-k').value = k;
      solveMasterTheorem();
    }
  };
})(window);
