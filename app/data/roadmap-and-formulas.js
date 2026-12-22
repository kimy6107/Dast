/* ==========================================================================
   DAST 67109 — 35-Day Study Roadmap, Official Formula Sheet & Printable Cheat Sheet
   ========================================================================== */

window.DAST_FORMULA_SHEET_HTML = `
  <div class="card">
    <div class="badge accent" style="margin-bottom:8px">תואם במדויק לדף הנוסחאות הרשמי המצורף למבחני 67109 בתשפ״ה</div>
    <h3>חוקי לוגריתמים</h3>
    <div class="grid-2">
      <ul>
        <li>$a^{\\log_a b} = b$</li>
        <li>$\\log_a(b^n) = n \\cdot \\log_a b$</li>
        <li>$\\log_a(b \\cdot c) = \\log_a b + \\log_a c$</li>
      </ul>
      <ul>
        <li>$\\log_a\\left(\\frac{b}{c}\\right) = \\log_a b - \\log_a c$</li>
        <li>$\\frac{\\log_a b}{\\log_a c} = \\log_c b$</li>
        <li>$a^{\\log_b n} = n^{\\log_b a}$</li>
      </ul>
    </div>
  </div>

  <div class="card">
    <h3>משפט האב הפשוט</h3>
    <p>יהיו קבועים $a \\ge 1,\\; b > 1,\\; c \\ge 0$ ונוסחת הנסיגה:</p>
    $$T(n) = \\begin{cases} \\Theta(1) & n = 1 \\\\ a \\cdot T\\left(\\frac{n}{b}\\right) + \\Theta(n^c) & n > 1 \\end{cases}$$
    <ul>
      <li>אם $\\frac{a}{b^c} > 1$ (כלומר $\\log_b a > c$) אז $T(n) = \\Theta(n^{\\log_b a})$.</li>
      <li>אם $\\frac{a}{b^c} = 1$ (כלומר $\\log_b a = c$) אז $T(n) = \\Theta(n^c \\cdot \\log_b n) = \\Theta(n^c \\cdot \\log n)$.</li>
      <li>אם $\\frac{a}{b^c} < 1$ (כלומר $\\log_b a < c$) אז $T(n) = \\Theta(n^c)$.</li>
    </ul>

    <h3 style="margin-top:18px">משפט האב המורחב</h3>
    <p>יהיו קבועים $a \\ge 1,\\; b > 1$ ופונקציה $f : \\mathbb{N} \\to \\mathbb{N}$ ונוסחת הנסיגה $T(n) = a \\cdot T(n/b) + f(n)$:</p>
    <ul>
      <li>אם קיים $\\varepsilon > 0$ כך ש-$f(n) = O(n^{\\log_b a - \\varepsilon})$ אז $T(n) = \\Theta(n^{\\log_b a})$.</li>
      <li>אם $f(n) = \\Theta(n^{\\log_b a})$ אז $T(n) = \\Theta(n^{\\log_b a} \\cdot \\log n)$ (ובהרחבה: אם $f(n)=\\Theta(n^{\\log_b a}\\log^k n)$ אז $\\Theta(n^{\\log_b a}\\log^{k+1} n)$).</li>
      <li>אם קיים $\\varepsilon > 0$ כך ש-$f(n) = \\Omega(n^{\\log_b a + \\varepsilon})$ וקיימים $c \\in (0,1),\\; N \\in \\mathbb{N}$ כך שלכל $n \\ge N$ מתקיים $a \\cdot f(n/b) \\le c \\cdot f(n)$ אז $T(n) = \\Theta(f(n))$.</li>
    </ul>
  </div>

  <div class="grid-2">
    <div class="card">
      <h3>סכומי סדרות</h3>
      <ul>
        <li><strong>סדרה הנדסית ($\\forall q \\neq 1$):</strong>
          $$\\sum_{i=1}^n (a_1 \\cdot q^{i-1}) = a_1 \\cdot \\left(\\frac{1 - q^n}{1 - q}\\right)$$
        </li>
        <li><strong>טור הנדסי אינסופי מתכנס ($\\forall q \\in (0,1)$):</strong>
          $$\\sum_{i=1}^\\infty (a_1 \\cdot q^{i-1}) = \\frac{a_1}{1 - q}$$
        </li>
        <li><strong>סדרה חשבונית:</strong>
          $$\\sum_{i=1}^n (a_1 + (i-1)d) = \\frac{n \\cdot (a_1 + a_n)}{2}$$
        </li>
      </ul>
    </div>
    <div class="card">
      <h3>הסתברות</h3>
      <p>יהיו $\\Omega$ מרחב מדגם, $P$ פונקציית הסתברות, ו-$X : \\Omega \\to \\mathbb{R}$ משתנה מקרי:</p>
      <ul>
        <li>$\\mathbb{E}[X] = \\sum_{\\omega \\in \\Omega} X(\\omega) \\cdot P(\\omega) = \\sum_{x \\in \\mathbb{R}} x \\cdot P(X = x)$</li>
        <li><strong>אי-שוויון מרקוב:</strong> לכל $X \\ge 0$ אי-שלילי ו-$a > 0$: $P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$</li>
        <li>$A, B \\subseteq \\Omega$ בלתי תלויים אם $P(A \\cap B) = P(A) \\cdot P(B)$</li>
        <li>למאורעות זרים $A, B \\subseteq \\Omega$: $P(A \\cup B) = P(A) + P(B)$</li>
      </ul>
    </div>
  </div>
`;

window.DAST_QUICK_CHEATSHEET_HTML = `
  <div class="card">
    <h2>⚡ טבלת-על של סיבוכיות מבני נתונים ואלגוריתמים (לשינון לפני מבחן)</h2>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr><th>נושא / מבנה / אלגוריתם</th><th>זמן ריצה</th><th>תנאי מפתח / מוקש מבחן</th></tr></thead>
        <tbody>
          <tr><td><strong>QuickSelect</strong></td><td>$O(n)$ בתוחלת / $\\Theta(n^2)$ גרוע</td><td>במקרה הגרוע ציר קיצוני בכל שלב $\\implies \\Omega(n^2)$</td></tr>
          <tr><td><strong>Build-Max-Heap</strong></td><td>$\\Theta(n)$</td><td>לולאה מ-$\\lfloor n/2 \\rfloor$ ל-$1$; לא $O(n\\log n)$!</td></tr>
          <tr><td><strong>Heap-Sort</strong></td><td>$O(n\\log n)$ גרוע / $\\Theta(n)$ על שווים</td><td><strong>לא יציב!</strong> In-place $O(1)$ מקום</td></tr>
          <tr><td><strong>Insertion-Sort</strong></td><td>$\\Theta(n + I)$ ($I$ = היפוכים)</td><td>ליניארי כאשר מספר ההיפוכים $O(n)$ או קבוע $c$!</td></tr>
          <tr><td><strong>Merge-Sort</strong></td><td>$\\Theta(n\\log n)$ תמיד</td><td>יציב ($\\le$); סופר היפוכים ב-$\\Theta(n\\log n)$</td></tr>
          <tr><td><strong>Counting / Radix Sort</strong></td><td>$\\Theta(n+k)$ / $\\Theta(d(n+k))$</td><td>סריקה לאחור ב-Counting שומרת על יציבות (חובה ל-Radix!)</td></tr>
          <tr><td><strong>Universal Hashing (Chaining)</strong></td><td>$\\Theta(1+\\alpha)$ בתוחלת</td><td>$h_{a,b}(k) = ((ak+b)\\bmod p)\\bmod m$, $a \\in [1,p-1]$</td></tr>
          <tr><td><strong>Perfect Hashing (2-Level)</strong></td><td>$O(1)$ חיפוש גרוע, $O(n)$ מקום</td><td>$m=n$, טבלאות משניות $n_j^2$, $\\mathbb{E}[\\sum n_j^2] < 2n$</td></tr>
          <tr><td><strong>AVL Tree</strong></td><td>$O(\\log n)$ חיפוש/הכנסה/מחיקה</td><td>הכנסה: $\\le 1$ רוטציה; מחיקה: עד $O(\\log n)$ רוטציות!</td></tr>
          <tr><td><strong>Red-Black Tree</strong></td><td>$h \\le 2\\log_2(n+1)+1 = O(\\log n)$</td><td>$n(v) \\ge 2^{bh(v)} - 1$; אין 2 אדומים רצופים</td></tr>
          <tr><td><strong>BFS / DFS / TopoSort / Kosaraju SCC</strong></td><td>$\\Theta(|V|+|E|)$</td><td>Kosaraju: DFS($G$) $\\to G^T \\to$ DFS($G^T$) בסדר <em>יורד</em> של $v.f$</td></tr>
          <tr><td><strong>Articulation Point / Bridge</strong></td><td>$O(|V|+|E|)$</td><td>מפרק: שורש עם $\\ge 2$ בנים או $\\text{low}[u] \\ge v.d$</td></tr>
          <tr><td><strong>Kruskal / Prim (MST)</strong></td><td>$O(|E|\\log|V|)$</td><td>משקלים שונים $\\implies$ MST יחיד; הכי כבדה במעגל אף פעם לא ב-MST</td></tr>
          <tr><td><strong>Union-Find</strong></td><td>רשימה+Weighted: $O(m+n\\log n)$<br/>עצים+Rank+PC: $O(m\\cdot\\alpha(n))$</td><td>$\\alpha(n)$ הופכית לאקרמן $\\le 4$ לכל קלט מעשי</td></tr>
          <tr><td><strong>Dijkstra</strong></td><td>$O((|V|+|E|)\\log|V|)$</td><td><strong>אי-שליליים בלבד!</strong> קשת שלילית 1 $\\implies$ 2 ריצות על $G\\setminus\\{e\\}$</td></tr>
          <tr><td><strong>Bellman-Ford</strong></td><td>$O(|V|\\cdot|E|)$</td><td>$|V|-1$ סיבובי Relax + בדיקת מעגל שלילי בסיבוב $|V|$</td></tr>
          <tr><td><strong>Floyd-Warshall / Transitive Closure</strong></td><td>$\\Theta(|V|^3)$</td><td>DP על קודקודי ביניים $\\{1..k\\}$; Faster-All-SP: $\\Theta(|V|^3\\log|V|)$</td></tr>
        </tbody>
      </table>
    </div>
  </div>
`;

window.DAST_ROADMAP = [
  {
    week: 1,
    title: 'שבוע 1: יסודות מתמטיים, סיבוכיות, נוסחאות נסיגה ומיונים (ימים 1–7)',
    days: [
      { day: 1, hours: '2–2.5 ש׳', title: 'יחידה 1: סיבוכיות וסימון אסימפטוטי (O, Ω, Θ, o, ω)', tasks: 'קריאת כל 12 התכונות + פתרון הבוחן ובונה ההוכחה ביחידה 1 + 10 כרטיסיות SRS.', link: { view: 'module', param: 'm1' } },
      { day: 2, hours: '2–2.5 ש׳', title: 'תרגול הפרכות אסימפטוטיות + מעבדת סדר גדילה', tasks: 'פתרון סדנת יחידה 1 + תרגול מעבדת סדר אסימפטוטי ומשפט האב.', link: { view: 'labs', param: 'asymptotics' } },
      { day: 3, hours: '2.5 ש׳', title: 'יחידה 2: משפט האב הפשוט והמורחב + 5 שיטות הנסיגה', tasks: 'מעבר מלא על עמ׳ 43–48 (רגולריות, עץ אסימטרי, החלפת משתנים, פתיחה איטרטיבית) + בוחן.', link: { view: 'module', param: 'm2' } },
      { day: 4, hours: '2.5 ש׳', title: 'סדנת נוסחאות נסיגה + מבוא למיונים (יחידה 3 חלק א׳)', tasks: 'השלמת סדנת יחידה 2 + מעבר על Bubble, Insertion (+ היפוכים!) ו-Merge Sort עם הוכחות הנכונות.', link: { view: 'module', param: 'm3' } },
      { day: 5, hours: '2.5 ש׳', title: 'יחידה 3 חלק ב׳: QuickSort, HeapSort, Counting, Radix', tasks: 'מעבר על קוד והוכחות נכונות (כולל יציבות!) + הרצה במעבדת המיונים (גם על מערך שווים!).', link: { view: 'labs', param: 'sorting' } },
      { day: 6, hours: '2.5 ש׳', title: 'חסם תחתון בעץ החלטות + QuickSelect + סדנת יחידה 3', tasks: 'שליטה מלאה בעץ החלטות ($\\Omega(n\\log n)$ ו-$\\Omega(\\log n)$), QuickSelect ופתרון סדנת מערך ה-$2^i$.', link: { view: 'module', param: 'm3' } },
      { day: 7, hours: '2 ש׳', title: 'יום חזרה שבועי #1 — SRS + נקודות חולשה', tasks: 'סגירת כל כרטיסיות ה-SRS של יחידות 1–3 + פתרון תור נקודות החולשה.', link: { view: 'flashcards', param: null } }
    ]
  },
  {
    week: 2,
    title: 'שבוע 2: הסתברות, גיבוב, ערימות ועצי חיפוש בינאריים (ימים 8–14)',
    days: [
      { day: 8, hours: '2.5 ש׳', title: 'יחידה 4: הסתברות, ליניאריות התוחלת, מרקוב ומשתנים מציינים', tasks: 'לימוד מלא של עמ׳ 8–9 ו-56 + תרגול ניתוח Randomized QuickSort + בוחן וסדנה.', link: { view: 'module', param: 'm4' } },
      { day: 9, hours: '2.5 ש׳', title: 'יחידה 5 חלק א׳: גיבוב, שרשור, מיעון פתוח ועקרון שובך היונים', tasks: 'מעבר על עמ׳ 10–11 + הרצת סימולציות במעבדת הגיבוב (ליניארי/ריבועי/כפול/DELETED).', link: { view: 'labs', param: 'hashing' } },
      { day: 10, hours: '3 ש׳', title: 'יחידה 5 חלק ב׳: גיבוב אוניברסלי, מושלם, k-אוניברסליות + סדנת חלק ב׳', tasks: 'שינון המשפחה $h_{a,b}$, הוכחת $m=n^2$ ו-2-אוניברסליות + פתרון שאלת Change/MostFrequent.', link: { view: 'module', param: 'm5' } },
      { day: 11, hours: '2.5 ש׳', title: 'יחידה 6: ערימות, Build-Max-Heap ב-O(n), Increase-Key ותורי עדיפויות', tasks: 'לימוד יחידה 6 + תרגול מעבדת הערימות על מערך מועד ב׳ + הוכחת $O(n)$.', link: { view: 'labs', param: 'heap' } },
      { day: 12, hours: '2.5 ש׳', title: 'סדנת ערימות חלק ב׳ (שאלת הגשרים + תור עדיפויות עם ידיות)', tasks: 'פתרון מלא של סדנת הגשרים (DetectRoad/AddBridge) + חזרה על חציון דינמי ומיזוג $k$ רשימות.', link: { view: 'module', param: 'm6' } },
      { day: 13, hours: '2.5 ש׳', title: 'יחידה 7: עצי חיפוש בינאריים (BST) וטענת הטווח', tasks: 'לימוד מלא של BST (Successor, Delete 3 מקרים) + שליטה מושלמת בהוכחה עם טענת הטווח.', link: { view: 'module', param: 'm7' } },
      { day: 14, hours: '2 ש׳', title: 'יום חזרה שבועי #2 — SRS + סגירת פערים יחידות 4–7', tasks: 'חזרה מרווחת על כל כרטיסיות יחידות 1–7 + סגירת כל טעות בתור נקודות החולשה.', link: { view: 'weakspots', param: null } }
    ]
  },
  {
    week: 3,
    title: 'שבוע 3: עצים מאוזנים (AVL/RB), גרפים, BFS/DFS/SCC ו-MST (ימים 15–21)',
    days: [
      { day: 15, hours: '2.5 ש׳', title: 'יחידה 8 חלק א׳: עצי AVL, 4 הרוטציות, הכנסה ומחיקה', tasks: 'לימוד טבלת הרוטציות + תרגול חי במעבדת AVL על העץ ממועד א׳ סמסטר ב׳ (הכנסת 15 ומחיקת 3!).', link: { view: 'labs', param: 'avl' } },
      { day: 16, hours: '3 ש׳', title: 'יחידה 8 חלק ב׳: הרחבת AVL (IsArithmetic) ועצים אדומים-שחורים', tasks: 'פתרון סדנת IsArithmetic + שינון 4 האקסיומות ו-5 תכונות Red-Black והוכחת $h=O(\\log n)$.', link: { view: 'module', param: 'm8' } },
      { day: 17, hours: '2.5 ש׳', title: 'יחידה 9 חלק א׳: יסודות גרפים, עצים ו-BFS + למות המרחק', tasks: 'מעבר על עמ׳ 17–19 + הרצת BFS במעבדת הגרפים + חזרה על דו-צדדי ו-$G^2$.', link: { view: 'module', param: 'm9' } },
      { day: 18, hours: '3 ש׳', title: 'יחידה 9 חלק ב׳: DFS, משפט הסוגריים, מיון טופולוגי, Kosaraju SCC ומפרקים', tasks: 'הרצת DFS ו-Kosaraju במעבדת הגרפים על גרף מועד א׳ + הבנת דוגמת הנגד ל-Becker-SCC + סדנת הסמסטרים.', link: { view: 'labs', param: 'graph' } },
      { day: 19, hours: '2.5 ש׳', title: 'יחידה 10: עצים פורשים מינימליים (MST) — חתכים, הצלע הבטוחה, קרוסקל ופרים', tasks: 'הוכחת משפט הצלע הבטוחה, 3 טענות MST + הרצת קרוסקל ופרים במעבדה על גרפי סמסטר א׳.', link: { view: 'module', param: 'm10' } },
      { day: 20, hours: '2 ש׳', title: 'יחידה 10 המשך: Union-Find ופונקציית אקרמן + סדנת כל ה-MSTים', tasks: 'שליטה ב-Weighted-Union, Union-By-Rank + Path Compression ופונקציית אקרמן + סדנה.', link: { view: 'module', param: 'm10' } },
      { day: 21, hours: '2 ש׳', title: 'יום חזרה שבועי #3 — SRS + תרגול מעבדות עצים וגרפים', tasks: 'מעבר על כל כרטיסיות יחידות 8–10 ותרגול 5 הרצות יבשות (AVL, Heap, SCC, Kruskal, Prim).', link: { view: 'flashcards', param: null } }
    ]
  },
  {
    week: 4,
    title: 'שבוע 4: מסלולים קצרים, רדוקציות, אמנות חלק ב׳ ופתרון מבחני עבר (ימים 22–28)',
    days: [
      { day: 22, hours: '2.5 ש׳', title: 'יחידה 11: Dijkstra, Bellman-Ford, Floyd-Warshall ו-Transitive Closure', tasks: 'לימוד עמ׳ 23 + הבנת כישלון דייקסטרה בשליליים + הרצה במעבדת הגרפים.', link: { view: 'module', param: 'm11' } },
      { day: 23, hours: '3 ש׳', title: 'יחידה 11 המשך: רדוקציות בגרפים (קשת שלילית אחת + מסלול זוגי)', tasks: 'מעבר על עמ׳ 57 + פתרון מלא של סדנת שאלה 7 (כל 3 הסעיפים) והתאמה חח״ע.', link: { view: 'module', param: 'm11' } },
      { day: 24, hours: '2.5 ש׳', title: 'יחידה 12: אמנות חלק ב׳ — צ׳קליסט קוד, הוכחות ו-5 התבניות', tasks: 'לימוד עמ׳ 49–57 + פתרון בונה ההוכחה של $A[i]=i$ + סדנת SetWithRandom.', link: { view: 'module', param: 'm12' } },
      { day: 25, hours: '3.5 ש׳', title: '📝 מבחן עבר #1 (תנאי אמת — 3 שעות!): סמסטר א׳ תשפ״ה מועד א׳', tasks: 'הפעלת הטיימר ל-3 שעות, בחירת 4/5 בחלק א׳ ו-2/3 בחלק ב׳, פתרון על דף/טיוטה וניקוד במחוון!', link: { view: 'exams', param: 'exam-2025-a1' } },
      { day: 26, hours: '2.5 ש׳', title: 'תחקור עומק של מבחן #1 + פתרון השאלות שלא בחרת', tasks: 'עוברים גם על השאלות שדילגת עליהן במבחן #1 ומוסיפים נקודות חולשה לתור.', link: { view: 'exams', param: 'exam-2025-a1' } },
      { day: 27, hours: '3.5 ש׳', title: '📝 מבחן עבר #2 (תנאי אמת — 3 שעות!): סמסטר ב׳ תשפ״ה מועד א׳', tasks: 'סימולציה מלאה בתנאי מבחן + ניקוד עצמי קפדני לפי המחוון (כולל ״הורדת נקודה אם שכחת טבלת עמודים״!).', link: { view: 'exams', param: 'exam-2025-b1' } },
      { day: 28, hours: '2.5 ש׳', title: 'תחקור עומק של מבחן #2 + חזרת SRS מקיפה', tasks: 'תחקור כל טעות, קריאה חוזרת של היחידות שבהן ירדו נקודות + איפוס תור כרטיסיות SRS.', link: { view: 'weakspots', param: null } }
    ]
  },
  {
    week: 5,
    title: 'שבוע 5: השבוע המכריע — מועד ב׳ + 2 מבחני דמה מקוריים והתחדדות ל-95+ (ימים 29–35)',
    days: [
      { day: 29, hours: '3.5 ש׳', title: '📝 מבחן עבר #3 (תנאי אמת — 3 שעות!): סמסטר ב׳ תשפ״ה מועד ב׳', tasks: 'סימולציה מלאה של מועד ב׳ + בדיקה עצמית קפדנית (היפוכים, Becker-SCC, שובך היונים, טענת הטווח).', link: { view: 'exams', param: 'exam-2025-b2' } },
      { day: 30, hours: '2.5 ש׳', title: 'תחקור מבחן #3 + סגירת כל נקודות החולשה שנותרו', tasks: 'מעבר על כל שאלה שבה איבדת נקודות ב-3 מבחני העבר ופתרון מחדש ללא הצצה.', link: { view: 'weakspots', param: null } },
      { day: 31, hours: '3.5 ש׳', title: '📝 מבחן דמה מקורי #1 (שאלות חדשות לגמרי בסגנון 67109!)', tasks: 'בדיקת יכולת התמודדות עם שאלות לא מוכרות בזמן אמת (3 שעות + דף נוסחאות בלבד).', link: { view: 'exams', param: 'exam-mock-1' } },
      { day: 32, hours: '2.5 ש׳', title: 'תחקור מבחן דמה #1 + חיזוק טכניקות הוכחה וחלק ב׳', tasks: 'תחקור המחוון וזיהוי אסטרטגיית בחירת שאלות מנצחת (איזה 4/5 ו-2/3 נותנים ניקוד מקסימלי בזמן מינימלי).', link: { view: 'exams', param: 'exam-mock-1' } },
      { day: 33, hours: '3.5 ש׳', title: '📝 מבחן דמה מקורי #2 (חזרה גנרלית אחרונה לציון 95+!)', tasks: 'סימולציה מלאה אחרונה — יעד: 90+ בבדיקה קפדנית לפי המחוון!', link: { view: 'exams', param: 'exam-mock-2' } },
      { day: 34, hours: '2.5 ש׳', title: 'סקירת-על: דף הנוסחאות + סיכום הסיבוכיות + 30 כרטיסיות קשות', tasks: 'מעבר מהיר על דף הסיכום להדפסה, כל הטריקים של חלק א׳ וכל 5 התבניות של חלק ב׳.', link: { view: 'cheatsheet', param: null } },
      { day: 35, hours: '1–1.5 ש׳', title: 'יום לפני המבחן: רענון קל, אפס לחץ ושינה טובה!', tasks: 'קריאה רגועה של דף הנוסחאות וצ׳קליסט השמורות, לוודא עט כחול/שחור, וללכת לישון מוקדם. בהצלחה! 🏆', link: { view: 'cheatsheet', param: null } }
    ]
  }
];
