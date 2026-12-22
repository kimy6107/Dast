/* ==========================================================================
   DAST 67109 — All 3 Unique Past Exams from 2025 (תשפ״ה)
   1. exam-2025-a1: סמסטר א׳ תשפ״ה מועד א׳ (16.2.2025, ד״ר יוסי עדי)
   2. exam-2025-b1: סמסטר ב׳ תשפ״ה מועד א׳ (30.7.2025, פרופ׳ דורית אהרונוב)
   3. exam-2025-b2: סמסטר ב׳ תשפ״ה מועד ב׳ (21.8.2025, פרופ׳ דורית אהרונוב)
   ========================================================================== */

window.DAST_EXAMS = window.DAST_EXAMS || [];

window.DAST_EXAMS.push(
  /* ====================== EXAM 1: SEM A MOED A 2025 ====================== */
  {
    id: 'exam-2025-a1',
    type: 'past',
    title: 'מבחן עבר #1 — סמסטר א׳ תשפ״ה, מועד א׳',
    meta: '16.2.2025 | ד״ר יוסי עדי | 3 שעות | חלק א׳: 4/5 (40 נק׳) • חלק ב׳: 2/3 (60 נק׳)',
    durationSec: 10800,
    pickA: 4,
    pickB: 2,
    partA: [
      {
        id: 'a1-q1',
        num: 'שאלה 1',
        points: 10,
        topic: 'סיבוכיות וגיבוב / מיון',
        promptHtml: `
          <p>אנחנו מעוניינים לפתח אלגוריתם המקבל מערך $A$ בגודל $n$, ומחזיר שלושה איברים שונים במערך $A[i], A[j], A[k]$ כך ש-$A[i] + A[j] = A[k]$ אם קיימים כאלו, ואחרת מחזיר "לא". האלגוריתם המהיר ביותר לפתרון הבעיה פועל בזמן ממוצע של:</p>
          <div style="display:flex;flex-wrap:wrap;gap:18px;margin:10px 0">
            <span><strong>א.</strong> $O(n^2)$</span>
            <span><strong>ב.</strong> $O(n^2 \\log n)$</span>
            <span><strong>ג.</strong> $O(n^3)$</span>
            <span><strong>ד.</strong> $O(n^3 \\log n)$</span>
            <span><strong>ה.</strong> $O(n^2 \\log^2 n)$</span>
          </div>
          <p>תארו במילים בקצרה אלגוריתם שפועל בסיבוכיות שבחרתם.</p>
        `,
        hints: [
          'חשבו על 3SUM / 2SUM: במקום 3 לולאות מקוננות ($O(n^3)$), כיצד חוסכים את הלולאה השלישית?',
          'מכניסים את כל איברי $A$ לטבלת גיבוב אוניברסלית (או ממיינים את $A$ ומשתמשים ב-Two Pointers לכל $k$)!',
          'שימו לב לדרישה "שלושה איברים <strong>שונים</strong> במערך" ($i, j, k$ אינדקסים שונים — טפלו באפסים ובכפילויות!).'
        ],
        solutionHtml: `
          <p><strong>התשובה הנכונה: א. $O(n^2)$.</strong></p>
          <p><strong>אלגוריתם (בעזרת טבלת גיבוב אוניברסלית — $O(n^2)$ בתוחלת):</strong></p>
          <ol>
            <li>מכניסים את כל האיברים $A[1..n]$ לטבלת גיבוב אוניברסלית $H$ בגודל $m = \\Theta(n)$, שבה לכל ערך $v$ שומרים את מספר מופעיו ב-$A$ (או רשימה של עד 3 אינדקסים שבהם הוא מופיע — כדי להבטיח ש-$i, j, k$ אינדקסים שונים!). זמן: $O(n)$ בתוחלת.</li>
            <li>עוברים בלולאה כפולה על כל זוג אינדקסים $1 \\le i < j \\le n$ ומחשבים $s = A[i] + A[j]$.</li>
            <li>בודקים ב-$H$ ב-$O(1)$ בתוחלת אם קיים אינדקס $k \\notin \\{i, j\\}$ כך ש-$A[k] = s$ (בודקים ברשימת עד 3 האינדקסים של $H[s]$). אם כן מחזירים $(A[i], A[j], A[k])$. אם הלולאה הסתיימה מחזירים "לא".</li>
          </ol>
          <p><strong>זמן ריצה:</strong> $O(n)$ הכנה + $\\binom{n}{2} \\cdot O(1)$ בדיקות = <strong>$O(n^2)$ בתוחלת</strong>. (<em>בונוס:</em> ניתן גם למיין את $A$ ב-$O(n\\log n)$, ולכל $k$ להריץ Two Pointers ב-$O(n)$ — מה שנותן אפילו $O(n^2)$ <strong>במקרה הגרוע!</strong>)</p>
        `,
        rubric: [
          { text: 'בחירה נכונה בתשובה א׳: $O(n^2)$', pts: 3 },
          { text: 'תיאור אלגוריתם נכון (גיבוב על זוגות או מיון + Two Pointers) וטיפול בשונות האינדקסים $i,j,k$', pts: 5 },
          { text: 'נימוק סיבוכיות $O(n^2)$', pts: 2 }
        ]
      },
      {
        id: 'a1-q2',
        num: 'שאלה 2',
        points: 10,
        topic: 'סימון אסימפטוטי',
        promptHtml: `
          <p>נתונות שתי פונקציות חיוביות $f(n), g(n) : \\mathbb{N} \\to \\mathbb{N}$. הוכיחו או הפריכו את הטענות הבאות:</p>
          <ol>
            <li>[3 נק׳] אם $f(n) = \\Theta(g(n))$ אזי $f(n) = \\Theta(g(n) + f(n))$.</li>
            <li>[3 נק׳] אם $f(n) = \\Theta(g(n) + f(n))$ אזי $f(n) = \\Theta(g(n))$.</li>
            <li>[4 נק׳] אם $f(n) = O(g(n))$ אזי $\\log(f(n) + g(n)) - \\log(g(n)) = O(1)$.</li>
          </ol>
        `,
        hints: [
          'סעיף א׳: אם $f = \\Theta(g)$, אז גם $g = \\Theta(f)$, ולכן $g + f$ חסום משני הצדדים ע״י כפולות של $f$.',
          'סעיף ב׳: מה אם $f(n)$ גדולה בהרבה מ-$g(n)$? נסו $f(n)=n^2, g(n)=n$.',
          'סעיף ג׳: חוקי לוגריתמים! $\\log(f+g) - \\log g = \\log(f/g + 1)$.'
        ],
        solutionHtml: `
          <p><strong>א. נכון (הוכחה):</strong> מ-$f(n) = \\Theta(g(n))$ קיימים $c_1, c_2 > 0$ ו-$n_0$ כך שלכל $n \\ge n_0$: $c_1 g(n) \\le f(n) \\le c_2 g(n)$, ובפרט $g(n) \\le \\frac{1}{c_1} f(n)$. מאחר ש-$g(n) > 0$, מתקיים לכל $n \\ge n_0$:</p>
          $$1 \\cdot f(n) \\le g(n) + f(n) \\le \\left(1 + \\frac{1}{c_1}\\right) f(n)$$
          <p>לכן $g(n)+f(n) = \\Theta(f(n))$, ומסימטריה $f(n) = \\Theta(g(n)+f(n))$.</p>
          <p><strong>ב. לא נכון (הפרכה):</strong> נבחר $f(n) = n^2$ ו-$g(n) = n$. אז $g(n)+f(n) = n + n^2 = \\Theta(n^2) = \\Theta(f(n))$, ולכן התנאי מתקיים; אך $\\lim_{n\\to\\infty} \\frac{f(n)}{g(n)} = \\lim n = \\infty$, לכן $f(n) \\neq \\Theta(g(n))$.</p>
          <p><strong>ג. נכון (הוכחה):</strong> מ-$f(n) = O(g(n))$ קיימים $c > 0, n_0$ כך שלכל $n \\ge n_0$: $0 < \\frac{f(n)}{g(n)} \\le c$. מחוקי לוגריתמים ומונוטוניות $\\log$:</p>
          $$0 < \\log(f(n)+g(n)) - \\log(g(n)) = \\log\\left(\\frac{f(n)+g(n)}{g(n)}\\right) = \\log\\left(\\frac{f(n)}{g(n)} + 1\\right) \\le \\log(c + 1)$$
          <p>מאחר ש-$c' = \\log(c+1) > 0$ קבוע, הביטוי הוא $O(1)$. $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'סעיף א׳: הוכחה נכונה ומלאה עם קבועים', pts: 3 },
          { text: 'סעיף ב׳: דוגמה נגדית חיובית תקינה והראיה שהתנאי מתקיים אך המסקנה לא', pts: 3 },
          { text: 'סעיף ג׳: שימוש בחוק המנה של לוגריתמים וחסימה בקבוע $\\log(c+1)$', pts: 4 }
        ]
      },
      {
        id: 'a1-q3',
        num: 'שאלה 3',
        points: 10,
        topic: 'עצי AVL',
        promptHtml: `
          <p>תארו בקצרה במילים אלגוריתם המקבל מצביע לשורש $x$ של עץ AVL ומחזיר את גובה העץ. ניתן להניח שכל קודקוד בעץ מכיל מצביע לבן שמאלי (<code>left</code>), מצביע לבן ימני (<code>right</code>), שדה המכיל את גורם האיזון של הקודקוד (<code>bf</code>), ושדה ערך מספרי (<code>key</code>). על האלגוריתם לרוץ בזמן $O(\\log n)$. נמקו בקצרה מדוע האלגוריתם עומד בסיבוכיות הנדרשת.</p>
        `,
        hints: [
          'שימו לב: אין שדה <code>height</code>, יש רק <code>bf = h(left) - h(right)</code>!',
          'כדי למצוא את הגובה של עץ, מספיק ללכת לאורך המסלול <strong>הארוך ביותר</strong> מהשורש לעלה — איך <code>bf</code> מגלה לנו לאיזה בן לרדת?',
          'אם <code>bf >= 0</code> יורדים שמאלה; אחרת יורדים ימינה. עוצרים ב-<code>null</code>.'
        ],
        solutionHtml: `
          <p><strong>אלגוריתם (בהנחת ההגדרה המקובלת בקורס $bf(v) = h(v.\\text{left}) - h(v.\\text{right})$ וגובה עץ ריק הוא $-1$):</strong></p>
          <p>מאתחלים <code>h = -1</code> ו-<code>curr = x</code>. כל עוד <code>curr != null</code>: מגדילים <code>h = h + 1</code>; אם <code>curr.bf >= 0</code> עוברים ל-<code>curr = curr.left</code> (הצד הגבוה יותר או שווה), אחרת עוברים ל-<code>curr = curr.right</code>. בסיום מחזירים <code>h</code>.</p>
          <p><em>(הערה: אם הגדרתם $bf = h(right)-h(left)$, פשוט הופכים את כיוון התנאי — חשוב להצהיר במפורש איזו מוסכמה בחרתם!).</em></p>
          <p><strong>נכונות וסיבוכיות:</strong> בכל צומת מתקיים $h(v) = 1 + \\max(h(v.\\text{left}), h(v.\\text{right}))$, והאלגוריתם בוחר תמיד את הבן בעל הגובה המקסימלי, ולכן אורך המסלול שווה בדיוק לגובה העץ. בכל צעד מבצעים עבודה $O(1)$ ויורדים רמה אחת מטה. מאחר שזהו עץ AVL בעל $n$ צמתים, גובהו הוא $\\Theta(\\log n)$, ולכן זמן הריצה הוא <strong>$O(\\log n)$</strong>.</p>
        `,
        rubric: [
          { text: 'בחירת הירידה לצד הגבוה יותר לפי סימן <code>bf</code> (כולל הגדרת סימן <code>bf</code> והמקרה <code>bf == 0</code>)', pts: 5 },
          { text: 'ספירת גובה מדויקת (עץ ריק / עלה) ונימוק נכונות', pts: 2 },
          { text: 'נימוק סיבוכיות $O(\\log n)$ מבוסס על משפט גובה עץ AVL', pts: 3 }
        ]
      },
      {
        id: 'a1-q4',
        num: 'שאלה 4',
        points: 10,
        topic: 'MST — קרוסקל ופרים',
        promptHtml: `
          <p><strong>א. [5 נק׳]</strong> מצאו את <strong>כל</strong> העצים הפורשים המינימליים של הגרף הבא לפי אלגוריתם קרוסקל, ונמקו מדוע אין עצים פורשים מינימליים נוספים:</p>
          <svg class="viz-svg" viewBox="0 0 460 190" style="max-width:440px">
            <line x1="70" y1="35" x2="230" y2="35" class="svg-edge"/><text x="150" y="25" fill="var(--amber)" font-size="13" font-weight="700">4</text>
            <line x1="70" y1="35" x2="70" y2="150" class="svg-edge"/><text x="53" y="95" fill="var(--amber)" font-size="13" font-weight="700">1</text>
            <line x1="70" y1="35" x2="380" y2="95" class="svg-edge"/><text x="160" y="65" fill="var(--amber)" font-size="13" font-weight="700">1</text>
            <line x1="70" y1="150" x2="230" y2="35" class="svg-edge"/><text x="135" y="122" fill="var(--amber)" font-size="13" font-weight="700">2</text>
            <line x1="70" y1="150" x2="230" y2="150" class="svg-edge"/><text x="150" y="170" fill="var(--amber)" font-size="13" font-weight="700">1</text>
            <line x1="230" y1="35" x2="230" y2="150" class="svg-edge"/><text x="242" y="112" fill="var(--amber)" font-size="13" font-weight="700">4</text>
            <line x1="230" y1="35" x2="380" y2="95" class="svg-edge"/><text x="315" y="57" fill="var(--amber)" font-size="13" font-weight="700">3</text>
            <line x1="230" y1="150" x2="380" y2="95" class="svg-edge"/><text x="315" y="138" fill="var(--amber)" font-size="13" font-weight="700">3</text>
            <g class="svg-node"><circle cx="70" cy="35" r="18"/><text x="70" y="35">a</text></g>
            <g class="svg-node"><circle cx="230" cy="35" r="18"/><text x="230" y="35">b</text></g>
            <g class="svg-node"><circle cx="70" cy="150" r="18"/><text x="70" y="150">c</text></g>
            <g class="svg-node"><circle cx="230" cy="150" r="18"/><text x="230" y="150">d</text></g>
            <g class="svg-node"><circle cx="380" cy="95" r="18"/><text x="380" y="95">e</text></g>
          </svg>
          <p><strong>ב. [5 נק׳]</strong> הריצו את אלגוריתם פרים (Prim) על הקלט הבא החל מקודקוד $a$. רשמו מעל כל צלע את זמן צירופה לעץ ואת המשקל הכולל של העץ:</p>
          <svg class="viz-svg" viewBox="0 0 460 250" style="max-width:450px">
            <line x1="170" y1="32" x2="365" y2="32" class="svg-edge"/><text x="268" y="23" fill="var(--amber)" font-size="13" font-weight="700">5</text>
            <line x1="170" y1="32" x2="80" y2="95" class="svg-edge"/><text x="115" y="58" fill="var(--amber)" font-size="13" font-weight="700">8</text>
            <line x1="170" y1="32" x2="120" y2="185" class="svg-edge"/><text x="132" y="112" fill="var(--amber)" font-size="13" font-weight="700">3</text>
            <line x1="170" y1="32" x2="235" y2="132" class="svg-edge"/><text x="215" y="80" fill="var(--amber)" font-size="13" font-weight="700">2</text>
            <line x1="80" y1="95" x2="120" y2="185" class="svg-edge"/><text x="86" y="146" fill="var(--amber)" font-size="13" font-weight="700">5</text>
            <line x1="120" y1="185" x2="235" y2="132" class="svg-edge"/><text x="172" y="148" fill="var(--amber)" font-size="13" font-weight="700">4</text>
            <line x1="120" y1="185" x2="225" y2="222" class="svg-edge"/><text x="160" y="218" fill="var(--amber)" font-size="13" font-weight="700">10</text>
            <line x1="235" y1="132" x2="225" y2="222" class="svg-edge"/><text x="218" y="182" fill="var(--amber)" font-size="13" font-weight="700">5</text>
            <line x1="235" y1="132" x2="320" y2="112" class="svg-edge"/><text x="275" y="112" fill="var(--amber)" font-size="13" font-weight="700">1</text>
            <line x1="320" y1="112" x2="225" y2="222" class="svg-edge"/><text x="285" y="176" fill="var(--amber)" font-size="13" font-weight="700">4</text>
            <line x1="320" y1="112" x2="365" y2="32" class="svg-edge"/><text x="328" y="68" fill="var(--amber)" font-size="13" font-weight="700">8</text>
            <line x1="320" y1="112" x2="365" y2="185" class="svg-edge"/><text x="330" y="156" fill="var(--amber)" font-size="13" font-weight="700">9</text>
            <line x1="225" y1="222" x2="365" y2="185" class="svg-edge"/><text x="300" y="218" fill="var(--amber)" font-size="13" font-weight="700">8</text>
            <line x1="365" y1="32" x2="365" y2="185" class="svg-edge"/><text x="380" y="112" fill="var(--amber)" font-size="13" font-weight="700">11</text>
            <g class="svg-node"><circle cx="170" cy="32" r="17"/><text x="170" y="32">a</text></g>
            <g class="svg-node"><circle cx="365" cy="32" r="17"/><text x="365" y="32">g</text></g>
            <g class="svg-node"><circle cx="80" cy="95" r="17"/><text x="80" y="95">c</text></g>
            <g class="svg-node"><circle cx="120" cy="185" r="17"/><text x="120" y="185">d</text></g>
            <g class="svg-node"><circle cx="235" cy="132" r="17"/><text x="235" y="132">f</text></g>
            <g class="svg-node"><circle cx="320" cy="112" r="17"/><text x="320" y="112">b</text></g>
            <g class="svg-node"><circle cx="225" cy="222" r="17"/><text x="225" y="222">e</text></g>
            <g class="svg-node"><circle cx="365" cy="185" r="17"/><text x="365" y="185">h</text></g>
          </svg>
        `,
        hints: [
          'סעיף א׳: סדרו לפי משקלים — יש שלוש צלעות במשקל 1 (ללא מעגל!) וצלע אחת במשקל 2. כבר 4 צלעות ל-5 קודקודים!',
          'סעיף ב׳: מתחילים מ-$a$, הצלע הכי קלה היא $(a,f)=2$, ואז מ-$\\{a,f\\}$ הצלע הכי קלה היא $(f,b)=1$!',
          'סעיף ב׳: ספרו 7 צלעות (ל-8 קודקודים) ובדקו את הסכום (28).'
        ],
        solutionHtml: `
          <p><strong>א. קרוסקל — MST יחיד:</strong></p>
          <p>הצלעות הנבחרות: $(a,c)$ [1], $(c,d)$ [1], $(a,e)$ [1], $(b,c)$ [2]. משקל כולל: $5$.</p>
          <p><em>נימוק יחידות:</em> 3 הצלעות במשקל 1 אינן יוצרות מעגל ולכן חייבות להיכנס בכל הרצת קרוסקל; הצלע $(b,c)$ במשקל 2 היא היחידה שמשקלה $< 3$ והיא מחברת את $b$ ללא מעגל. כל עץ פורש אחר יחליף לפחות אחת מ-4 הצלעות הללו בצלע במשקל $\\ge 3$ ויקבל משקל $\\ge 6 > 5$.</p>
          <p><strong>ב. פרים מקודקוד $a$ (סדר צירוף הצלעות):</strong></p>
          <ol>
            <li>זמן 1: $(a, f)$ במשקל $2$</li>
            <li>זמן 2: $(f, b)$ במשקל $1$</li>
            <li>זמן 3: $(a, d)$ במשקל $3$</li>
            <li>זמן 4: $(b, e)$ במשקל $4$</li>
            <li>זמן 5: $(a, g)$ במשקל $5$ (או $(d, c)$ במשקל $5$ — שובר שוויון תקין)</li>
            <li>זמן 6: $(d, c)$ במשקל $5$ (או $(a, g)$ במשקל $5$)</li>
            <li>זמן 7: $(e, h)$ במשקל $8$</li>
          </ol>
          <p><strong>משקל כולל:</strong> $2 + 1 + 3 + 4 + 5 + 5 + 8 = \\mathbf{28}$.</p>
        `,
        rubric: [
          { text: 'סעיף א׳: רשימת 4 הצלעות הנכונות + נימוק מדויק מדוע אין MST נוסף', pts: 5 },
          { text: 'סעיף ב׳: סדר צירוף נכון של 7 הצלעות בפרים + משקל כולל 28', pts: 5 }
        ]
      },
      {
        id: 'a1-q5',
        num: 'שאלה 5',
        points: 10,
        topic: 'QuickSelect',
        promptHtml: `
          <p>תנו דוגמה למערך $A$ בגודל $n$ (עבור $n$ מספר טבעי כללי), ומספר טבעי $k \\le n$ כך שקיימת ריצה של <code>QuickSelect(A, k)</code> (ההסתברותי) שתתרחש בזמן $\\Omega(n^2)$. נמקו בקצרה את תשובתכם.</p>
        `,
        hints: [
          'הקלט פשוט מאוד — מערך של $n$ מספרים שונים, למשל $A = [1, 2, \\dots, n]$ ו-$k = 1$!',
          'איזו סדרת בחירות אקראיות של הציר $p$ תגרום להקטנת המערך ב-1 בלבד בכל קריאה?'
        ],
        solutionHtml: `
          <p><strong>דוגמה:</strong> $A = [1, 2, \\dots, n]$ (או כל מערך בן $n$ איברים שונים) ו-$k = 1$.</p>
          <p><strong>ריצה בזמן $\\Omega(n^2)$:</strong> כיוון ש-<code>QuickSelect</code> בוחר ציר $p$ באקראי בכל שלב, קיימת הסתברות חיובית ($\\frac{1}{n!}$) שברקורסיה ה-$i$ ($i = 1, 2, \\dots, n-1$) ייבחר תמיד האיבר <strong>הגדול ביותר</strong> שנותר במערך — כלומר הצירים $n, n-1, n-2, \\dots, 2$.</p>
          <p>בכל שלב כזה, <code>partition</code> עובר על כל $n - i + 1$ האיברים, ומאחר ש-$k = 1 < n - i + 1$, האלגוריתם קורא רקורסיבית לחלק $L$ שגודלו $n - i$ (קטן ב-1 בלבד!). סך העבודה:</p>
          $$T(n) = \\sum_{m=2}^n \\Theta(m) = \\Theta\\left(\\frac{n(n+1)}{2}\\right) = \\Omega(n^2)$$
        `,
        rubric: [
          { text: 'דוגמה מפורשת למערך בגודל $n$ כללי (איברים שונים!) ו-$k \\le n$', pts: 4 },
          { text: 'תיאור סדרת בחירות הצירים הגרועה וחישוב סכום הסדרה החשבונית $\\Omega(n^2)$', pts: 6 }
        ]
      }
    ],
    partB: [
      {
        id: 'a1-q6',
        num: 'שאלה 6 (חלק ב׳)',
        points: 30,
        topic: 'ערימות + חסם תחתון + תכנון ADT',
        promptHtml: `
          <p><strong>א. [10 נק׳]</strong> יוסי הציע אלגוריתם לשיפור פונקציית <code>max-heapify</code> אשר סיבוכיות זמן הריצה שלו היא $O(\\log(\\log(n)^2)^2)$. הוכיחו מדוע הדבר אינו אפשרי וליוסי יש טעות.</p>
          <p><strong>ב. [20 נק׳]</strong> נתונות שתי ערים $A, B$ וביניהן $m$ כבישים מקבילים ($1..m$). מעל כל כביש בנויים גשרים שגובה כל אחד מהם חיובי. תכננו מבנה נתונים התומך ב:</p>
          <ul>
            <li><code>Init(m)</code> — אתחול $m$ כבישים ללא גשרים ב-$O(m)$.</li>
            <li><code>AddBridge(h, r)</code> — הוספת גשר בגובה $h$ לכביש $r$ ב-$O(\\log m)$.</li>
            <li><code>DetectRoad(height)</code> — החזרת מספר כביש שבו משאית בגובה <code>height</code> יכולה לעבור (גובה המשאית קטן ממש מכל גשר בכביש), או $-1$ אם אין כזה, ב-$O(1)$.</li>
            <li><code>print(r)</code> — הדפסת כל הגבהים של הגשרים על כביש $r$ בזמן ליניארי במספר הגשרים שעליו.</li>
          </ul>
          <p>1. [10 נק׳] תארו את מבנה הנתונים. 2. [10 נק׳] תארו אלגוריתם לכל פעולה והסבירו את הסיבוכיות.</p>
        `,
        hints: [
          'סעיף א׳: פשטו $\\log(\\log(n)^2)^2 = (2\\log\\log n)^2 = o(\\log n)$ והציבו לתוך <code>HeapSort</code>!',
          'סעיף ב׳: לכל כביש $r$, רק הגשר <em>הנמוך ביותר</em> <code>minH[r]</code> קובע! ומשאית עוברת אם קיים כביש עם <code>minH[r] > height</code> $\\iff$ הכביש בעל <code>minH</code> <strong>המקסימלי</strong> גדול מ-<code>height</code>!',
          'סעיף ב׳: Max-Heap על <code>minH[1..m]</code> + מערך אינדקסים (ידיות) <code>pos[1..m]</code> + מערך רשימות מקושרות <code>bridges[1..m]</code>.'
        ],
        solutionHtml: `
          <p><strong>א. הוכחה בשלילה (רדוקציה ממיון השוואות):</strong></p>
          <p>נניח בשלילה שקיים אלגוריתם מבוסס השוואות ל-<code>max-heapify</code> בזמן $T_{heapify}(n) = O(\\log(\\log(n)^2)^2) = O((\\log\\log n)^2)$ (כי $\\log(\\log(n)^2) = 2\\log\\log n$). שימו לב כי $(\\log\\log n)^2 = o(\\log n)$.</p>
          <p>אם נציב פונקציה זו בתוך <code>HeapSort</code> (שהוא אלגוריתם מיון מבוסס השוואות): <code>Build-Max-Heap</code> לוקח לכל היותר $O(n)$, ולאחריו מבוצעות $n-1$ קריאות ל-<code>max-heapify</code>. לכן נקבל אלגוריתם מיון מבוסס השוואות שרץ בזמן:</p>
          $$O(n) + (n-1) \\cdot O((\\log\\log n)^2) = O(n (\\log\\log n)^2) = o(n \\log n)$$
          <p>זוהי <strong>סתירה</strong> לחסם התחתון של מיון מבוסס השוואות $\\Omega(n \\log n)$! $\\blacksquare$</p>
          <p><strong>ב. מבנה הנתונים (כבישים וגשרים):</strong></p>
          <ul>
            <li>מערך <code>bridges[1..m]</code> של רשימות מקושרות (לכל כביש רשימת הגבהים של גשריו).</li>
            <li>ערימת מקסימום <code>H[1..m]</code> של זוגות <code>(r, minH)</code> לפי המפתח <code>minH</code> (גובה הגשר הנמוך ביותר בכביש $r$, מתחיל ב-$+\\infty$).</li>
            <li>מערך ידיות <code>pos[1..m]</code> כך ש-<code>pos[r]</code> מצביע לאינדקס של כביש $r$ בתוך <code>H</code> (מתעדכן ב-$O(1)$ בכל <code>swap</code> בערימה).</li>
          </ul>
          <p><strong>הפעולות:</strong></p>
          <ul>
            <li><code>Init(m)</code>: מאתחלים $m$ רשימות ריקות, <code>H[r] = (r, +∞)</code>, <code>pos[r] = r</code> — זמן $O(m)$.</li>
            <li><code>AddBridge(h, r)</code>: מוסיפים $h$ לראש <code>bridges[r]</code> ב-$O(1)$. בודקים <code>idx = pos[r]</code>. אם <code>h &lt; H[idx].minH</code>, מעדכנים <code>H[idx].minH = h</code> ומפעילים <code>Max-Heapify(H, idx)</code> (כי המפתח קטן ולכן יורד מטה!) תוך עדכון <code>pos</code> — זמן $O(\\log m)$.</li>
            <li><code>DetectRoad(height)</code>: אם <code>height &lt; H[1].minH</code> מחזירים <code>H[1].r</code>, אחרת <code>-1</code> — זמן $O(1)$.</li>
            <li><code>print(r)</code>: סורקים ומדפיסים את <code>bridges[r]</code> — זמן ליניארי במספר הגשרים על כביש $r$.</li>
          </ul>
        `,
        rubric: [
          { text: 'סעיף א׳: פישוט ל-$o(\\log n)$ + הרדוקציה דרך <code>HeapSort</code> לסתירה עם $\\Omega(n\\log n)$', pts: 10 },
          { text: 'סעיף ב.1: הגדרת Max-Heap על <code>minH</code> + מערך ידיות <code>pos[1..m]</code> + רשימות גשרים', pts: 10 },
          { text: 'סעיף ב.2: מימוש וניתוח סיבוכיות לכל 4 הפעולות כולל שמירת <code>pos</code> ו-$+\\infty$', pts: 10 }
        ]
      },
      {
        id: 'a1-q7',
        num: 'שאלה 7 (חלק ב׳)',
        points: 30,
        topic: 'מסלולים קצרים ורדוקציות בגרפים',
        promptHtml: `
          <p><strong>א. [5 נק׳]</strong> הסבירו מדוע אלגוריתם דייקסטרה לא מחזיר מסלולים קלים ביותר בגרפים עם משקלים שליליים. תנו דוגמה והראו שאכן הרצת האלגוריתם נכשלת עליה.</p>
          <p><strong>ב. [13 נק׳]</strong> נתון גרף מכוון $G=(V,E)$ עם משקלים אי-שליליים פרט לקשת אחת $e=(a,b)$ שמשקלה שלילי. נניח שאין מעגלים בעלי משקל שלילי בגרף. נתון $s \\in V$. תארו אלגוריתם ב-$O(|V| + |E|\\log|V|)$ המוצא לכל $v \\in V$ את משקל המסלול הקל ביותר מ-$s$ ל-$v$ ונמקו סיבוכיות.</p>
          <p><strong>ג. [12 נק׳]</strong> נתון גרף לא ממושקל ולא מכוון $G=(V,E)$ וקודקוד $s \\in V$. תארו אלגוריתם המחזיר את אורך המסלולים הקצרים ביותר מ-$s$ לכל $t \\in V$ בעל <strong>אורך זוגי</strong> (או $-1$ אם אין מסלול זוגי).</p>
        `,
        hints: [
          'א׳: 3 קודקודים $s, a, b$ עם $s\\to a(2), s\\to b(5), b\\to a(-10)$.',
          'ב׳: $G\' = G \\setminus \\{e\\}$ אי-שלילי! 2 ריצות דייקסטרה: מ-$s$ ומ-$b$, ולוקחים מינימום בין מסלול בלי $e$ למסלול דרך $e$.',
          'ג׳: גרף שכבות $(v, 0)$ (זוגי) ו-$(v, 1)$ (אי-זוגי) + BFS מ-$(s, 0)$!'
        ],
        solutionHtml: `
          <p><strong>א. כישלון דייקסטרה (5 נק׳):</strong> דייקסטרה מניח שאחרי שקודקוד נשלף מהתור, מרחקו סופי כי כל קשת עתידית $\\ge 0$. בדוגמה $V=\\{s,a,b\\}$, קשתות $(s,a)=2, (s,b)=5, (b,a)=-10$: דייקסטרה שולף קודם את $a$ עם $d[a]=2$, וכששולף את $b$ ($d[b]=5$) כבר אינו מעדכן את $a$ שנסגר — ולכן מחזיר $2$ במקום $-5$.</p>
          <p><strong>ב. קשת שלילית אחת $e=(a,b)$ (13 נק׳):</strong> נגדיר $G' = (V, E \\setminus \\{e\\})$ שכל קשתותיו אי-שליליות. נריץ דייקסטרה פעמיים על $G'$: פעם מ-$s$ לקבלת $d_s[v] = \\delta_{G'}(s,v)$ ופעם מ-$b$ לקבלת $d_b[v] = \\delta_{G'}(b,v)$. לכל $v \\in V$ נחזיר $\\min(d_s[v],\\; d_s[a] + w(a,b) + d_b[v])$.</p>
          <p><em>נכונות:</em> כיוון שאין מעגלים שליליים, קיים מסלול קצר פשוט שמשתמש ב-$e$ לכל היותר פעם אחת — 0 פעמים נותן $d_s[v]$; פעם אחת מתפרק ל-$s\\leadsto a$ ב-$G'$, קשת $e$, ו-$b\\leadsto v$ ב-$G'$. <em>סיבוכיות:</em> 2 ריצות דייקסטרה על $G'$ + מעבר $O(|V|)$ = $O(|V| + |E|\\log|V|)$.</p>
          <p><strong>ג. מסלולים קצרים באורך זוגי (12 נק׳):</strong> בונים $G'=(V',E')$ עם $V' = V \\times \\{0, 1\\}$ ולכל צלע $\\{u,v\\} \\in E$ מוסיפים את הצלעות $\\{(u,0),(v,1)\\}$ ו-$\\{(u,1),(v,0)\\}$. מריצים BFS מ-$(s,0)$. לכל $t \\in V$, אם $(t,0).\\text{dist} < \\infty$ מחזירים אותו, אחרת $-1$. <em>נכונות:</em> התאמה חח״ע משמרת אורך בין מסילות באורך זוגי מ-$s$ ל-$t$ ב-$G$ למסילות מ-$(s,0)$ ל-$(t,0)$ ב-$G'$. <em>סיבוכיות:</em> $|V'|=2|V|, |E'|=2|E| \\implies O(|V|+|E|)$.</p>
        `,
        rubric: [
          { text: 'א׳: הסבר ההנחה השבורה + דוגמה נגדית והרצה', pts: 5 },
          { text: 'ב׳: הסרת $e$, 2 ריצות דייקסטרה, נוסחת המינימום, נימוק שימוש $\\le 1$ ב-$e$ וסיבוכיות', pts: 13 },
          { text: 'ג׳: גרף שכבות $(v,0)/(v,1)$, BFS מ-$(s,0)$, התאמה חח״ע וסיבוכיות $O(|V|+|E|)$', pts: 12 }
        ]
      },
      {
        id: 'a1-q8',
        num: 'שאלה 8 (חלק ב׳)',
        points: 30,
        topic: 'תכנון מבנה נתונים משולב (גיבוב + רשימות)',
        promptHtml: `
          <p>נתון מערך $A[1..n]$ של מספרים טבעיים. תכננו מבנה נתונים התומך ב:</p>
          <ul>
            <li><code>Member(x)</code> — "אמת" אם $x$ ב-$A$ — $O(1)$ בתוחלת.</li>
            <li><code>Change(x, y)</code> — שינוי כל מופעי $x$ ל-$y$ — $O(1)$ בתוחלת.</li>
            <li><code>MostFrequent()</code> — הערך המופיע הכי הרבה פעמים — <strong>$O(1)$ במקרה הגרוע</strong>.</li>
            <li><code>PrintIndices(x)</code> — הדפסת האינדקסים של $x$ — $O(|\\text{indices}(x)|)$ בתוחלת.</li>
          </ul>
          <p>א. [10 נק׳] תארו את המבנה ואת האתחול ונתחו זמן אתחול.<br/>
          ב. [10 נק׳] תארו ונתחו <code>Member</code>, <code>PrintIndices</code>, <code>MostFrequent</code>.<br/>
          ג. [10 נק׳] כתבו פסאודו-קוד ל-<code>Change(x,y)</code>, נתחו זמן ריצה ונמקו מדוע <code>MostFrequent</code> נשאר $O(1)$ גרוע!</p>
        `,
        hints: [
          'טבלת גיבוב אוניברסלית $H$ מערך $v$ לרשימה מקושרת של אינדקסים עם <code>head</code>, <code>tail</code> ו-<code>size</code>!',
          'ב-<code>Change(x,y)</code>: משרשרים את הרשימה של $x$ לסוף של $y$ ב-$O(1)$ (באמצעות <code>tail</code>)!',
          'למה <code>MostFrequent</code> נשאר $O(1)$ גרוע? כי ב-<code>Change(x,y)</code> שכיחות $y$ החדשה היא <code>size(x)+size(y) >= size(x)</code>, ולכן גם אם $x$ היה המקסימום — עכשיו $y$ הוא המקסימום החדש!'
        ],
        solutionHtml: `
          <p><strong>א. מבנה הנתונים ואתחול:</strong> טבלת גיבוב אוניברסלית $H$ (גודל $m=\\Theta(n)$) הממפה כל ערך קיים $v$ לאובייקט <code>Bucket(v)</code> עם שדות <code>key, head, tail, size</code> (רשימת האינדקסים של $v$), ומצביע יחיד <code>maxBucket</code>. באתחול סורקים $i=1..n$, מוסיפים $i$ לרשימת $H[A[i]]$ ומעדכנים <code>maxBucket</code> — זמן אתחול $O(n)$ בתוחלת.</p>
          <p><strong>ב. הפעולות:</strong> <code>Member(x)</code> בודק $x \\in H$ ($O(1)$ בתוחלת); <code>PrintIndices(x)</code> מאתר $H[x]$ וסורק רשימתו ($O(1 + |\\text{indices}(x)|)$ בתוחלת); <code>MostFrequent()</code> מחזיר <code>maxBucket.key</code> ($O(1)$ גרוע).</p>
          <p><strong>ג. <code>Change(x, y)</code> ($O(1)$ בתוחלת):</strong></p>
          <pre class="code-block">Change(x, y):
    if x == y or x not in H: return
    Bx = H[x]; delete x from H
    if y not in H:
        Bx.key = y; H[y] = Bx; By = Bx
    else:
        By = H[y]
        By.tail.next = Bx.head
        By.tail = Bx.tail
        By.size = By.size + Bx.size
    if maxBucket == Bx or By.size > maxBucket.size:
        maxBucket = By</pre>
          <p><strong>נכונות <code>MostFrequent</code> ב-$O(1)$ גרוע:</strong> הערך היחיד ששכיחותו יורדת הוא $x$ (נעלם), והערך היחיד ששכיחותו עולה הוא $y$ שמקבל $size_{new}(y) = size(x)+size(y) \\ge size(x)$. לכן אם $x$ היה המקסימום, כעת $y$ גדול או שווה לכל ערך אחר והוא המקסימום החדש; ואם $x$ לא היה המקסימום, המקסימום הוא הגדול מבין המקסימום הקודם לבין $y$! $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'א׳: תכנון $H$ + רשימות עם <code>head, tail, size</code> + <code>maxBucket</code> וזמן אתחול $O(n)$ בתוחלת', pts: 10 },
          { text: 'ב׳: מימוש וניתוח 3 הפעולות', pts: 10 },
          { text: 'ג׳: פסאודו-קוד מדויק ל-<code>Change</code> (כולל <code>x==y</code> ו-<code>y not in H</code>) + הוכחת <code>MostFrequent</code> ב-$O(1)$ גרוע', pts: 10 }
        ]
      }
    ]
  },

  /* ====================== EXAM 2: SEM B MOED A 2025 ====================== */
  {
    id: 'exam-2025-b1',
    type: 'past',
    title: 'מבחן עבר #2 — סמסטר ב׳ תשפ״ה, מועד א׳',
    meta: '30.7.2025 | פרופ׳ דורית אהרונוב | 3 שעות | חלק א׳: 4/5 (40 נק׳) • חלק ב׳: 2/3 (60 נק׳)',
    durationSec: 10800,
    pickA: 4,
    pickB: 2,
    partA: [
      {
        id: 'b1-q1',
        num: 'שאלה 1',
        points: 10,
        topic: 'נוסחאות נסיגה ומשפט האב',
        promptHtml: `
          <pre class="code-block">1: function foo(n)
2:     if n = 1 then
3:         return 1
4:     x <- 0
5:     for i = 1 to 5 do
6:         x <- x + foo(n/2)
7:     for j = 1 to n^2 do
8:         x <- x + j
9:     return x</pre>
          <p>ניתן להניח ש-$n$ חזקה של 2. כתבו נוסחה המתארת את זמן ריצת הפונקציה, ופתרו אותה.</p>
        `,
        hints: [
          'הלולאה הראשונה קוראת 5 פעמים ל-$foo(n/2)$, והלולאה השנייה רצה $n^2$ פעמים.',
          'הפעילו משפט האב הפשוט עם $a=5, b=2, c=2$: בדקו $\\frac{a}{b^c} = \\frac{5}{4} > 1$!'
        ],
        solutionHtml: `
          <p><strong>נוסחת הנסיגה:</strong></p>
          $$T(n) = \\begin{cases} \\Theta(1) & n = 1 \\\\ 5 \\cdot T\\left(\\frac{n}{2}\\right) + \\Theta(n^2) & n > 1 \\end{cases}$$
          <p><strong>פתרון (משפט האב הפשוט):</strong> $a = 5,\\; b = 2,\\; c = 2$. בודקים $\\frac{a}{b^c} = \\frac{5}{2^2} = \\frac{5}{4} > 1$ (כלומר $\\log_2 5 \\approx 2.32 > 2$). לפי מקרה 1:</p>
          $$T(n) = \\Theta\\left(n^{\\log_2 5}\\right)$$
        `,
        rubric: [
          { text: 'ניסוח נוסחת הנסיגה $T(n) = 5T(n/2) + \\Theta(n^2)$ עם תנאי עצירה $T(1) = \\Theta(1)$', pts: 4 },
          { text: 'זיהוי פרמטרים $a,b,c$, בדיקת $a/b^c = 5/4 > 1$ ופתרון $\\Theta(n^{\\log_2 5})$', pts: 6 }
        ]
      },
      {
        id: 'b1-q2',
        num: 'שאלה 2',
        points: 10,
        topic: 'QuickSelect ואלגוריתם הסתברותי',
        promptHtml: `
          <p>כתבו פסאודו-קוד לאלגוריתם הסתברותי המקבל כקלט מערך עם $n$ איברים ומחזיר את $\\frac{n}{\\log n}$ האיברים הקטנים ביותר. סיבוכיות הזמן צריכה להיות <strong>ליניארית ב-$n$ בתוחלת</strong>. הסבירו בקצרה במילים ונמקו מדוע תוחלת זמן הריצה ליניארית.</p>
        `,
        hints: [
          'השתמשו ב-<code>QuickSelect</code> (שנלמד בקורס!) למציאת האיבר ה-$k = \\lfloor n/\\log n \\rfloor$ בקוטנו ב-$O(n)$ בתוחלת.',
          'אח״כ סורקים את המערך ב-$O(n)$ ואוספים קודם את הקטנים ממש מ-$x$, ומשלימים עד $k$ איברים מתוך השווים ל-$x$ (למקרה של כפילויות!).'
        ],
        solutionHtml: `
          <pre class="code-block">def SmallestK(A[1..n]):
    k = floor(n / log2(n))
    x = QuickSelect(A, k)         # Expected O(n)
    Result = []
    for i = 1 to n:               # Collect strictly smaller
        if A[i] < x:
            append A[i] to Result
    for i = 1 to n:               # Fill remaining with copies of x
        if A[i] == x and |Result| < k:
            append A[i] to Result
    return Result</pre>
          <p><strong>נכונות:</strong> האיבר $x$ הוא ה-$k$-י בקוטנו ולכן יש פחות מ-$k$ איברים הקטנים ממנו ממש, ולפחות $k$ איברים הקטנים או שווים לו — ולכן המערך המוחזר מכיל בדיוק $k$ איברים הקטנים ביותר (גם אם יש כפילויות!).<br/>
          <strong>זמן ריצה בתוחלת:</strong> <code>QuickSelect</code> רץ ב-$O(n)$ בתוחלת, ושתי לולאות הסריקה רצות ב-$\\Theta(n)$ במקרה הגרוע $\\implies$ סה״כ <strong>$O(n)$ בתוחלת</strong>!</p>
        `,
        rubric: [
          { text: 'קריאה ל-<code>QuickSelect(A, k)</code> עבור $k = n/\\log n$', pts: 4 },
          { text: 'איסוף $k$ האיברים הקטנים ביותר עם טיפול תקין בכפילויות של $x$', pts: 3 },
          { text: 'ציטוט זמן ריצה $O(n)$ בתוחלת של <code>QuickSelect</code> וסיכום $O(n)$', pts: 3 }
        ]
      },
      {
        id: 'b1-q3',
        num: 'שאלה 3',
        points: 10,
        topic: 'עצי AVL (הכנסה ומחיקה)',
        promptHtml: `
          <p>נתון עץ AVL בתרשים הבא:</p>
          <svg class="viz-svg" viewBox="0 0 360 225" style="max-width:340px">
            <line x1="170" y1="30" x2="105" y2="80" class="svg-edge"/>
            <line x1="170" y1="30" x2="240" y2="80" class="svg-edge"/>
            <line x1="105" y1="80" x2="132" y2="135" class="svg-edge"/>
            <line x1="240" y1="80" x2="200" y2="135" class="svg-edge"/>
            <line x1="240" y1="80" x2="285" y2="135" class="svg-edge"/>
            <line x1="200" y1="135" x2="170" y2="190" class="svg-edge"/>
            <line x1="200" y1="135" x2="230" y2="190" class="svg-edge"/>
            <g class="svg-node"><circle cx="170" cy="30" r="17"/><text x="170" y="30">8</text></g>
            <g class="svg-node"><circle cx="105" cy="80" r="17"/><text x="105" y="80">3</text></g>
            <g class="svg-node"><circle cx="240" cy="80" r="17"/><text x="240" y="80">22</text></g>
            <g class="svg-node"><circle cx="132" cy="135" r="17"/><text x="132" y="135">6</text></g>
            <g class="svg-node"><circle cx="200" cy="135" r="17"/><text x="200" y="135">13</text></g>
            <g class="svg-node"><circle cx="285" cy="135" r="17"/><text x="285" y="135">25</text></g>
            <g class="svg-node"><circle cx="170" cy="190" r="17"/><text x="170" y="190">10</text></g>
            <g class="svg-node"><circle cx="230" cy="190" r="17"/><text x="230" y="190">17</text></g>
          </svg>
          <p><strong>א. [5 נק׳]</strong> ציירו את העץ המתקבל לאחר הוספת הערך <strong>15</strong> לעץ.<br/>
          <strong>ב. [5 נק׳]</strong> ציירו את העץ המתקבל לאחר מחיקת הערך <strong>3</strong> מתוך העץ <em>המקורי</em>.<br/>
          <span class="small muted">💡 תוכלו גם לבדוק צעד-אחר-צעד במעבדת ה-AVL עם ה-Preset של מועד א׳!</span></p>
        `,
        hints: [
          'א׳: 15 נכנס כבן שמאלי של 17. הצומת הלא-מאוזן הראשון הוא 22 ($hd(22)=+2, hd(13)=-1$) $\\implies$ רוטציה כפולה LR!',
          'ב׳: מוחקים 3, 6 עולה במקום 3. כעת השורש 8 יוצא מאיזון ($hd(8) = 0 - 2 = -2$, $hd(22) = +1$) $\\implies$ רוטציה כפולה RL סביב 8!'
        ],
        solutionHtml: `
          <p><strong>א. אחרי הוספת 15 (רוטציית LR בצומת 22: $L(13)$ ואז $R(22)$):</strong></p>
          <ul>
            <li>שורש: <strong>8</strong> (בן שמאלי: 3 עם בן ימני 6).</li>
            <li>בן ימני של 8 הופך להיות <strong>17</strong>:
              <ul>
                <li>בן שמאלי של 17: <strong>13</strong> (שמאלי: 10, ימני: 15).</li>
                <li>בן ימני של 17: <strong>22</strong> (ימני: 25).</li>
              </ul>
            </li>
          </ul>
          <p><strong>ב. אחרי מחיקת 3 מהעץ המקורי (רוטציית RL בשורש 8: $R(22)$ ואז $L(8)$):</strong></p>
          <ul>
            <li>השורש החדש הוא <strong>13</strong>!</li>
            <li>בן שמאלי של 13: <strong>8</strong> (שמאלי: 6, ימני: 10).</li>
            <li>בן ימני של 13: <strong>22</strong> (שמאלי: 17, ימני: 25).</li>
          </ul>
        `,
        rubric: [
          { text: 'א׳: זיהוי הפרה ב-22, ביצוע LR ($L(13)$ ואז $R(22)$) ועץ סופי מדויק', pts: 5 },
          { text: 'ב׳: החלפת 3 ב-6, זיהוי הפרה ב-8, ביצוע RL ($R(22)$ ואז $L(8)$) ושורש חדש 13', pts: 5 }
        ]
      },
      {
        id: 'b1-q4',
        num: 'שאלה 4',
        points: 10,
        topic: 'סדר גדילה אסימפטוטי',
        promptHtml: `
          <p>סדרו לפי סדר אסימפטוטי עולה משמאל לימין את 7 הפונקציות הבאות:</p>
          $$\\log(\\log(n^4)),\\quad 2^{\\log_3(n)},\\quad n^2,\\quad n^{\\log^2(n)},\\quad 3^{\\log_2(n)},\\quad \\log(n!),\\quad n$$
        `,
        hints: [
          'השתמשו בזהות מדף הנוסחאות: $a^{\\log_b n} = n^{\\log_b a}$!',
          'כמו כן $\\log(n!) = \\Theta(n\\log n)$ ו-$\\log(\\log(n^4)) = \\Theta(\\log\\log n)$.'
        ],
        solutionHtml: `
          <p><strong>הסדר האסימפטוטי העולה (משמאל לימין):</strong></p>
          $$\\log(\\log(n^4)) \\;\\ll\\; 2^{\\log_3(n)} \\;\\ll\\; n \\;\\ll\\; \\log(n!) \\;\\ll\\; 3^{\\log_2(n)} \\;\\ll\\; n^2 \\;\\ll\\; n^{\\log^2(n)}$$
          <p><strong>נימוק קצר:</strong> $\\Theta(\\log\\log n) \\ll n^{\\log_3 2 \\approx 0.63} \\ll n^1 \\ll \\Theta(n\\log n) \\ll n^{\\log_2 3 \\approx 1.585} \\ll n^2 \\ll n^{\\log^2 n}$.</p>
        `,
        rubric: [
          { text: 'המרה נכונה של $2^{\\log_3 n}, 3^{\\log_2 n}, \\log(n!), \\log(\\log(n^4))$', pts: 4 },
          { text: 'סדר מדויק של כל 7 הפונקציות', pts: 6 }
        ]
      },
      {
        id: 'b1-q5',
        num: 'שאלה 5',
        points: 10,
        topic: 'גרפים — Kosaraju SCC',
        promptHtml: `
          <p>הריצו את האלגוריתם למציאת רכיבי קשירות חזקה (SCC) שראינו בכיתה על הגרף המכוון הבא. הסבירו את שלבי ההרצה, מהם ה-SCC המתקבלים, וציירו את $G_{SCC}$:</p>
          <svg class="viz-svg" viewBox="0 0 380 180" style="max-width:360px">
            <defs><marker id="arr-b1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)"/></marker></defs>
            <line x1="65" y1="60" x2="65" y2="120" class="svg-edge" marker-end="url(#arr-b1)"/>
            <line x1="75" y1="120" x2="75" y2="60" class="svg-edge" marker-end="url(#arr-b1)"/>
            <line x1="177" y1="128" x2="86" y2="52" class="svg-edge" marker-end="url(#arr-b1)"/>
            <line x1="172" y1="140" x2="90" y2="140" class="svg-edge" marker-end="url(#arr-b1)"/>
            <line x1="190" y1="122" x2="190" y2="62" class="svg-edge" marker-end="url(#arr-b1)"/>
            <line x1="205" y1="128" x2="294" y2="52" class="svg-edge" marker-end="url(#arr-b1)"/>
            <line x1="310" y1="60" x2="310" y2="120" class="svg-edge" marker-end="url(#arr-b1)"/>
            <line x1="292" y1="140" x2="210" y2="140" class="svg-edge" marker-end="url(#arr-b1)"/>
            <g class="svg-node"><circle cx="70" cy="40" r="18"/><text x="70" y="40">a</text></g>
            <g class="svg-node"><circle cx="190" cy="40" r="18"/><text x="190" y="40">b</text></g>
            <g class="svg-node"><circle cx="310" cy="40" r="18"/><text x="310" y="40">c</text></g>
            <g class="svg-node"><circle cx="70" cy="140" r="18"/><text x="70" y="140">d</text></g>
            <g class="svg-node"><circle cx="190" cy="140" r="18"/><text x="190" y="140">e</text></g>
            <g class="svg-node"><circle cx="310" cy="140" r="18"/><text x="310" y="140">f</text></g>
          </svg>
        `,
        hints: [
          'שלב 1: DFS על $G$ לפי סדר אלפביתי ($a\\to d$ מסתיים; $b$ מסתיים; $c\\to f\\to e$ מסתיים).',
          'שלב 2: הופכים את כל הקשתות ($G^T$). שלב 3: DFS על $G^T$ בסדר יורד של $v.f$ (מתחילים מ-$c$!).'
        ],
        solutionHtml: `
          <p><strong>שלב 1 — DFS על $G$ (בסדר אלפביתי):</strong></p>
          <ul>
            <li>מ-$a$: $a.d=1 \\to d.d=2, d.f=3 \\to a.f=4$.</li>
            <li>מ-$b$: $b.d=5, b.f=6$.</li>
            <li>מ-$c$: $c.d=7 \\to f.d=8 \\to e.d=9$ (שכני $e$: $a,b,c,d$ כבר בוקרו!) $\\to e.f=10 \\to f.f=11 \\to c.f=12$.</li>
          </ul>
          <p><strong>סדר יורד של זמני סיום:</strong> $c(12), f(11), e(10), b(6), a(4), d(3)$.</p>
          <p><strong>שלב 2–3 — הפיכה ל-$G^T$ ו-DFS בסדר יורד של $v.f$:</strong></p>
          <ul>
            <li>מתחילים מ-$c$: ב-$G^T$ יש $c \\to e \\to f \\to c$ (אין יציאות אחרות!) $\\implies$ <strong>SCC 1: $\\{c, e, f\\}$</strong>.</li>
            <li>הבא שטרם בוקר: $b$. ב-$G^T$ יש $b \\to e$ (כבר בוקר) $\\implies$ <strong>SCC 2: $\\{b\\}$</strong>.</li>
            <li>הבא שטרם בוקר: $a$. ב-$G^T$ יש $a \\leftrightarrow d$ ו-$a\\to e$ (בוקר) $\\implies$ <strong>SCC 3: $\\{a, d\\}$</strong>.</li>
          </ul>
          <p><strong>גרף הרכיבים $G_{SCC}$ (DAG):</strong> 3 קודקודים $C_1=\\{c,e,f\\}, C_2=\\{a,d\\}, C_3=\\{b\\}$, עם שתי קשתות: $C_1 \\to C_2$ ו-$C_1 \\to C_3$.</p>
        `,
        rubric: [
          { text: 'הרצה נכונה של שלב 1 (DFS וזמני סיום) + שלב 2 ($G^T$) + שלב 3 (סדר יורד)', pts: 5 },
          { text: 'זיהוי 3 ה-SCC המדויקים $\\{c,e,f\\}, \\{a,d\\}, \\{b\\}$ וציור $G_{SCC}$', pts: 5 }
        ]
      }
    ],
    partB: [
      {
        id: 'b1-q6',
        num: 'שאלה 1 (חלק ב׳)',
        points: 30,
        topic: 'גיבוב אוניברסלי + AVL מורחב + IsArithmetic',
        promptHtml: `
          <p><strong>א. [6 נק׳]</strong> הגדירו פורמלית מהי משפחה אוניברסלית של פונקציות גיבוב, תנו דוגמה למשפחה כזו ודוגמה לפונקציה אחת מתוכה.</p>
          <p><strong>ב. [6 נק׳]</strong> שפרו את עץ ה-AVL כך שכל קודקוד יחזיק בנוסף את ההפרש בינו לבין העוקב שלו (או <code>null</code> למקסימום), בלי לפגוע בזמני הריצה. הסבירו במדויק את כל השינויים.</p>
          <p><strong>ג. [18 נק׳]</strong> הציעו מבנה נתונים לקבוצה של עד $n$ מספרים התומך ב: <code>Insert(x)</code> ב-$O(\\log n)$ בתוחלת, <code>Delete(x)</code> ב-$O(\\log n)$ בתוחלת, ו-<code>IsArithmetic()</code> (בודק אם כל הערכים יוצרים סדרה חשבונית כשהם ממוינים) ב-<strong>$O(1)$</strong>. כתבו פסאודו-קוד, הסבר מילולי וניתוח סיבוכיות.</p>
        `,
        hints: [
          'א׳: $\\mathcal{H}_{p,m} = \\{((ak+b)\\bmod p)\\bmod m \\mid a\\in[1,p-1], b\\in[0,p-1]\\}$.',
          'ב׳: ברוטציות <code>diff</code> אינו משתנה! בהכנסה/מחיקה של $x$ מעדכנים רק את <code>pred(x)</code> ו-<code>x</code>.',
          'ג׳: עץ AVL מסעיף ב׳ + טבלת גיבוב אוניברסלית $H$ הסופרת כמה פעמים מופיע כל <code>diff</code> + מונה <code>distinctDiffs</code>. <code>IsArithmetic()</code> מחזיר <code>distinctDiffs <= 1</code>!'
        ],
        solutionHtml: `
          <p><strong>א.</strong> משפחה $\\mathcal{H}$ מ-$U\\to\\{0..m-1\\}$ היא אוניברסלית אם לכל $k_1\\neq k_2 \\in U$: $|\\{h\\in\\mathcal{H} : h(k_1)=h(k_2)\\}| \\le |\\mathcal{H}|/m$. דוגמה למשפחה: $\\mathcal{H}_{p,m} = \\{h_{a,b}(k) = ((ak+b)\\bmod p)\\bmod m \\mid a\\in\\{1..p-1\\}, b\\in\\{0..p-1\\}\\}$ ($p\\ge |U|$ ראשוני). דוגמה לפונקציה (ל-$p=101, m=10$): $h_{3,7}(k) = ((3k+7)\\bmod 101)\\bmod 10$.</p>
          <p><strong>ב.</strong> ברוטציות סדר ה-Inorder אינו משתנה, לכן שדה <code>diff</code> אינו דורש שום שינוי ברוטציות! בהכנסת $x$: לאחר ההכנסה מוצאים <code>p = Pred(x), s = Succ(x)</code> ב-$O(\\log n)$, מעדכנים <code>p.diff = x - p.key</code> (אם $p$ קיים) ו-<code>x.diff = s.key - x</code> (או <code>null</code>). במחיקת $x$: מוצאים <code>p, s</code> ב-$O(\\log n)$, מעדכנים <code>p.diff = (s != null ? s.key - p.key : null)</code> ומוחקים $x$. כל הפעולות נשארות $O(\\log n)$!</p>
          <p><strong>ג.</strong> מחזיקים עץ AVL מסעיף ב׳ + טבלת גיבוב אוניברסלית $H$ הממפה כל הפרש $d$ למספר מופעיו + מונה <code>distinctDiffs</code>. בכל <code>Insert(x)</code>: מסירים מ-$H$ את <code>p.diff</code> הישן (אם היה), ומוסיפים ל-$H$ את <code>p.diff</code> ו-<code>x.diff</code> החדשים (עד 3 פעולות $O(1)$ בתוחלת ב-$H$ + $O(\\log n)$ ב-AVL). בכל <code>Delete(x)</code>: מסירים מ-$H$ את <code>x.diff</code> ו-<code>p.diff</code> הישנים, ומוסיפים את <code>p.diff</code> החדש ($s-p$). <code>IsArithmetic()</code> מחזיר <code>distinctDiffs &lt;= 1</code> ב-$O(1)$! (סדרה ממוינת היא חשבונית אמ״מ כל ההפרשים העוקבים זהים, כלומר $\\le 1$ הפרש ייחודי!).</p>
        `,
        rubric: [
          { text: 'א׳: הגדרה פורמלית מדויקת + משפחה ($a\\neq 0, p$ ראשוני) + פונקציה ספציפית', pts: 6 },
          { text: 'ב׳: ציון אי-שינוי ברוטציות + עדכון <code>pred, x</code> בהכנסה ומחיקה ב-$O(\\log n)$', pts: 6 },
          { text: 'ג׳: שילוב AVL+Hash+מונה, פסאודו-קוד ל-Insert/Delete/IsArithmetic עם מקרי קצה וניתוח סיבוכיות', pts: 18 }
        ]
      },
      {
        id: 'b1-q7',
        num: 'שאלה 2 (חלק ב׳)',
        points: 30,
        topic: 'תורי עדיפויות (ערימת מקסימום) וניתוח הדוק',
        promptHtml: `
          <p>במתקן "ספירלת הזהב", יש $n$ עובדים בעלי ותק ייחודי $1..n$. עובד עם ותק $i$ מגיע בזמן $t_i$ ומשחק $a_i$ יחידות זמן. כשהמתקן מתפנה וממתינים עובדים, עולה העובד בעל <strong>הוותק הגבוה ביותר</strong>.</p>
          <p><strong>א. [4 נק׳]</strong> לרשימת הזוגות $(t_i, a_i)$ לפי סדר הוותק $1..5$: <code>[(25,3), (105,30), (20,50), (10,17), (100,10)]</code> — מה זמן ההמתנה של כל עובד?</p>
          <p><strong>ב. [20 נק׳]</strong> כתבו אלגוריתם בזמן $O(n\\log n)$ המחזיר מערך שבו במקום ה-$i$ מופיע זמן ההמתנה של עובד $i$. כתבו פסאודו-קוד, הסבר, הוכחת נכונות וניתוח זמן ריצה.</p>
          <p><strong>ג. [6 נק׳]</strong> הניחו כעת כי $t_i$ שלמים ושונים, הקלט כבר ממוין לפי $t_i$ בסדר עולה, ולכל $i$ מתקיים $a_i \\le 5$. תנו חסם עליון הדוק ככל האפשר לזמן הריצה של האלגוריתם מסעיף ב׳ ונמקו נכונות והדוקות!</p>
        `,
        hints: [
          'א׳: סדרו לפי $t_i$: עובד 4 ($t=10, a=17$), עובד 3 ($20, 50$), עובד 1 ($25, 3$), עובד 5 ($100, 10$), עובד 2 ($105, 30$). עקבו אחרי השעון!',
          'ב׳: ממיינים את העובדים לפי $t_i$ (שומרים את הוותק $i$!), ומנהלים Max-Heap לפי ותק $i$ + שעון <code>curTime</code>.',
          'ג׳ (זהירות מהמוקש!): אם $t_i = 1, 2, 3, \\dots, n$ ו-$a_i = 5$ לכולם, בזמן שעובד אחד משחק 5 יחידות — מגיעים 5 עובדים חדשים! כמה עובדים מצטברים בערימה? $\\Theta(n)$! לכן זמן הריצה נשאר $\\Theta(n\\log n)$!'
        ],
        solutionHtml: `
          <p><strong>א. מעקב זמני המתנה:</strong></p>
          <ul>
            <li>$t=10$: עובד 4 נכנס מיד $\\implies \\text{wait}[4] = 0$, מסיים ב-$27$.</li>
            <li>ב-$27$ ממתינים $\\{3, 1\\}$: עובד 3 (ותק גבוה יותר) נכנס ב-$27 \\implies \\text{wait}[3] = 27-20 = 7$, מסיים ב-$77$.</li>
            <li>ב-$77$ ממתין $\\{1\\}$: עובד 1 נכנס ב-$77 \\implies \\text{wait}[1] = 77-25 = 52$, מסיים ב-$80$.</li>
            <li>התור ריק עד $100$: עובד 5 נכנס ב-$100 \\implies \\text{wait}[5] = 0$, מסיים ב-$110$.</li>
            <li>ב-$110$ ממתין $\\{2\\}$: עובד 2 נכנס ב-$110 \\implies \\text{wait}[2] = 110-105 = 5$, מסיים ב-$140$.</li>
          </ul>
          <p><strong>פלט (לפי ותק $1..5$):</strong> <code>[52, 5, 7, 0, 0]</code>.</p>
          <p><strong>ב. אלגוריתם $O(n\\log n)$:</strong></p>
          <pre class="code-block">def WaitingTimes(L[1..n]):
    # Attach seniority i to each pair: (t_i, a_i, i)
    Arr = [(L[i].t, L[i].a, i) for i = 1..n]
    MergeSort(Arr) by key t ascending        # O(n log n)
    H = empty Max-Heap (keyed by seniority i)
    Wait = array[1..n]
    curTime = 0; idx = 1
    while idx <= n or H is not empty:
        if H is empty and curTime < Arr[idx].t:
            curTime = Arr[idx].t
        while idx <= n and Arr[idx].t <= curTime:
            H.Insert(Arr[idx])               # O(log n)
            idx = idx + 1
        (t, a, i) = H.ExtractMax()           # O(log n)
        Wait[i] = curTime - t
        curTime = curTime + a
    return Wait</pre>
          <p><strong>נכונות וסיבוכיות:</strong> בכל שלב <code>curTime</code> הוא הרגע המדויק שבו המתקן מתפנה; הערימה מכילה בדיוק את העובדים שהגיעו עד <code>curTime</code> וטרם עלו, ולכן <code>ExtractMax</code> בוחר את בעל הוותק המרבי. מיון $O(n\\log n)$, וכל עובד נכנס ונשלף מהערימה פעם אחת ($O(\\log n)$) $\\implies O(n\\log n)$.</p>
          <p><strong>ג. חסם עליון הדוק: $\\Theta(n \\log n)$!</strong></p>
          <ul>
            <li><em>נכונות החסם העליון:</em> האלגוריתם מסעיף ב׳ עדיין רץ ב-$O(n\\log n)$ לכל קלט.</li>
            <li><em>הוכחת הדוקות (גם אם מדלגים על המיון!):</em> ניקח קלט שבו $t_k = k$ (כלומר $1, 2, \\dots, n$) ו-$a_k = 5$ לכל העובדים, והוותק של העובד ה-$k$ בסדר הגעה הוא $k$ (עולה: $1, 2, \\dots, n$). בזמן ש-$m$ העובדים הראשונים מסיימים ($5m$ יחידות זמן), מגיעים $5m$ עובדים — לכן ב-$t = n$ (אחרי $n/5$ עובדים בלבד) נמצאים בערימה $\\frac{4}{5}n$ עובדים! בהכנסת הוותקים העולים $1..n$ לערימת מקסימום, כל איבר חדש הוא המקסימום ולכן עולה כל הדרך מהעלה לשורש ב-$\\Omega(\\log(\\text{size}))$ צעדים (וגם $4n/5$ פעולות <code>ExtractMax</code> בסוף מבצעות sift-down של $\\Omega(\\log n)$) $\\implies$ סה״כ $\\Omega(n\\log n)$! (וכמובן אם מבצעים את <code>MergeSort</code> מסעיף ב׳, המיון לבדו לוקח $\\Theta(n\\log n)$!).</li>
          </ul>
        `,
        rubric: [
          { text: 'א׳: מערך זמני המתנה מדויק <code>[52, 5, 7, 0, 0]</code>', pts: 4 },
          { text: 'ב׳: מיון לפי $t_i$, ערימת מקסימום לפי ותק, קידום <code>curTime</code>, נכונות וניתוח $O(n\\log n)$', pts: 20 },
          { text: 'ג׳: זיהוי שהחסם ההדוק הוא $\\Theta(n\\log n)$ והוכחת הדוקות (למשל גדילת הערימה ל-$4n/5$ עם $t_k=k, a_k=5$)', pts: 6 }
        ]
      },
      {
        id: 'b1-q8',
        num: 'שאלה 3 (חלק ב׳)',
        points: 30,
        topic: 'חיפוש בינארי + הוכחה + חסם תחתון בעץ החלטות',
        promptHtml: `
          <p>אליס מחזיקה מערך ממוין $A[1..n]$ של מספרים שלמים <strong>שונים</strong> זה מזה.</p>
          <p><strong>א. [6 נק׳]</strong> הוכיחו שאם מתקיים $A[j] > j$ עבור אינדקס $j$, אז מתקיים גם $A[j+1] > j+1$.</p>
          <p><strong>ב. [12 נק׳]</strong> כתבו פסאודו-קוד לאלגוריתם ב-$O(\\log n)$ שמוצא אינדקס $i$ שעבורו $A[i] = i$ (או מחזיר "לא קיים"). הוכיחו <strong>נכונות</strong> ונמקו זמן ריצה.</p>
          <p><strong>ג. [12 נק׳]</strong> בוב טוען שיש לו אלגוריתם מבוסס השוואות (כל השוואה בודקת עבור $i$ האם $A[i]<i$, $A[i]=i$ או $A[i]>i$) שפותר את הבעיה בזמן $O(\\log\\log n)$. הוכיחו כי בוב טועה!</p>
        `,
        hints: [
          'א׳: שלמים ושונים במערך ממוין $\\implies A[j+1] \\ge A[j] + 1$.',
          'ב׳: חיפוש בינארי על $A[mid]$ מול $mid$; אינדוקציה שלמה על אורך הטווח $r - l + 1$.',
          'ג׳: עץ החלטות טרינארי (לכל היותר 3 בנים לכל צומת) עם לפחות $n+1$ עלים (בנו במפורש $n+1$ קלטים ממוינים שהתשובה הייחודית לכל אחד מהם שונה!).'
        ],
        solutionHtml: `
          <p><strong>א. הוכחה:</strong> $A$ ממוין בסדר עולה ואיבריו שלמים ושונים, ולכן $A[j+1] > A[j]$ ובפרט (כי שניהם שלמים) $A[j+1] \\ge A[j] + 1$. מהנתון $A[j] > j$ נקבל $A[j+1] \\ge A[j] + 1 > j + 1$. (וסימטרית: אם $A[j] < j$ אז $A[j-1] < j-1$). $\\blacksquare$</p>
          <p><strong>ב. אלגוריתם $O(\\log n)$:</strong></p>
          <pre class="code-block">def FindFixedPoint(A, l, r):
    if l > r: return "Not Found"
    mid = floor((l + r) / 2)
    if A[mid] == mid: return mid
    else if A[mid] > mid: return FindFixedPoint(A, l, mid - 1)
    else: return FindFixedPoint(A, mid + 1, r)</pre>
          <p><em>הוכחת נכונות (אינדוקציה שלמה על $m = r - l + 1$):</em> בסיס $m \\le 0$ ($l>r$): הטווח ריק ולכן אין פתרון. צעד: אם $A[mid]=mid$ מצאנו. אם $A[mid] > mid$, מהפעלה חוזרת של סעיף א׳ לכל $k \\ge mid$ מתקיים $A[k] > k$, ולכן אם קיים פתרון בטווח $[l,r]$ הוא בהכרח ב-$[l, mid-1]$ שגודלו $< m$, ומנחת האינדוקציה נקבל תשובה נכונה (וסימטרית אם $A[mid] < mid$). <em>סיבוכיות:</em> $T(n) = T(n/2) + \\Theta(1) = \\Theta(\\log n)$.</p>
          <p><strong>ג. הפרכת טענת בוב (עץ החלטות טרינארי):</strong> נבנה $n+1$ קלטים חוקיים (ממוינים של שלמים שונים) שלכל אחד מהם פלט <strong>יחיד ושונה</strong>:</p>
          <ul>
            <li>עבור כל $k \\in \\{1, \\dots, n\\}$, נגדיר מערך $I_k$: עבור $i < k$ נציב $A[i] = i - 1$; עבור $i = k$ נציב $A[k] = k$; עבור $i > k$ נציב $A[i] = i + 1$. (בדקו: ממוין עולה ממש והפתרון היחיד הוא $k$!).</li>
            <li>עבור הפלט "לא קיים", נגדיר $I_0$: $A[i] = i + 1$ לכל $i$.</li>
          </ul>
          <p>כיוון שלכל אחד מ-$n+1$ הקלטים האלגוריתם חייב להחזיר פלט שונה, הם חייבים להגיע ל-$n+1$ <strong>עלים שונים</strong> בעץ ההחלטות. לכל צומת פנימי יש לכל היותר 3 בנים ($<, =, >$), ולכן בעץ בגובה $h$ יש לכל היותר $3^h$ עלים. מכאן:</p>
          $$3^h \\ge n + 1 \\implies h \\ge \\log_3(n + 1) = \\Omega(\\log n)$$
          <p>מאחר ש-$\\log\\log n = o(\\log n)$, לא ייתכן אלגוריתם כזה ב-$O(\\log\\log n)$ — בוב טועה! $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'א׳: שימוש בשלמות ושונות להסקת $A[j+1] \\ge A[j]+1 > j+1$', pts: 6 },
          { text: 'ב׳: חיפוש בינארי + הוכחת נכונות באינדוקציה + ניתוח $T(n)=T(n/2)+\\Theta(1)$', pts: 12 },
          { text: 'ג׳: בניית $n+1$ קלטים בעלי פלטים יחידים שונים + עץ טרינארי $3^h \\ge n+1 \\implies \\Omega(\\log n)$', pts: 12 }
        ]
      }
    ]
  },

  /* ====================== EXAM 3: SEM B MOED B 2025 ====================== */
  {
    id: 'exam-2025-b2',
    type: 'past',
    title: 'מבחן עבר #3 — סמסטר ב׳ תשפ״ה, מועד ב׳',
    meta: '21.8.2025 | פרופ׳ דורית אהרונוב | 3 שעות | חלק א׳: 4/5 (40 נק׳) • חלק ב׳: 2/3 (60 נק׳)',
    durationSec: 10800,
    pickA: 4,
    pickB: 2,
    partA: [
      {
        id: 'b2-q1',
        num: 'שאלה 1',
        points: 10,
        topic: 'נוסחת נסיגה — החלפת משתנים',
        promptHtml: `
          <p>נתחו את סיבוכיות נוסחת הרקורסיה הבאה:</p>
          $$T(1) = \\Theta(1),\\qquad T(n) = T(\\lfloor \\sqrt{n} \\rfloor) + 1$$
          <p class="small muted">הערה: למען נוחיותכם, ניתן להניח כי $n = 2^i$ כאשר $i$ הוא חזקה של 2.</p>
        `,
        hints: [
          'הציבו $n = 2^m \\iff m = \\log_2 n$, והגדירו $S(m) = T(2^m)$!',
          'תקבלו $S(m) = S(m/2) + 1$, ואז הפעילו משפט האב וחזרו ל-$n$.'
        ],
        solutionHtml: `
          <p>נציב $n = 2^m$ (כלומר $m = \\log_2 n$, חזקה של 2) ונגדיר $S(m) = T(2^m)$. אזי $\\sqrt{n} = 2^{m/2}$, ונקבל:</p>
          $$S(m) = S\\left(\\frac{m}{2}\\right) + 1,\\qquad S(1) = \\Theta(1)$$
          <p>לפי משפט האב הפשוט ($a = 1, b = 2, c = 0 \\implies \\frac{a}{b^c} = \\frac{1}{1} = 1$, מקרה 2):</p>
          $$S(m) = \\Theta(m^0 \\cdot \\log m) = \\Theta(\\log m)$$
          <p>נחזור למשתנה $n$ ($m = \\log_2 n$): <strong>$T(n) = \\Theta(\\log\\log n)$</strong>.</p>
        `,
        rubric: [
          { text: 'החלפת משתנים $n = 2^m$ והגדרת $S(m) = S(m/2) + 1$', pts: 5 },
          { text: 'פתרון $S(m) = \\Theta(\\log m)$ וחזרה ל-$\\Theta(\\log\\log n)$', pts: 5 }
        ]
      },
      {
        id: 'b2-q2',
        num: 'שאלה 2',
        points: 10,
        topic: 'סימון אסימפטוטי (או קטן)',
        promptHtml: `
          <p>הוכיחו או הפריכו: אם $f(n) = o(g(n))$ אזי בהכרח $\\log(f(n)) = o(\\log(g(n)))$. (שימו לב: בשני המקרים מדובר בסימון "או קטן"!)</p>
        `,
        hints: [
          'הטענה שקרית! חשבו על זוג פונקציות פולינומיות כמו $f(n)=n$ ו-$g(n)=n^2$.'
        ],
        solutionHtml: `
          <p><strong>הטענה לא נכונה (הפרכה):</strong></p>
          <p>נבחר $f(n) = n$ ו-$g(n) = n^2$.</p>
          <ol>
            <li><strong>התנאי מתקיים:</strong> $\\lim_{n\\to\\infty} \\frac{f(n)}{g(n)} = \\lim_{n\\to\\infty} \\frac{n}{n^2} = \\lim_{n\\to\\infty} \\frac{1}{n} = 0$, ולכן $f(n) = o(g(n))$.</li>
            <li><strong>המסקנה אינה מתקיימת:</strong> $\\lim_{n\\to\\infty} \\frac{\\log(f(n))}{\\log(g(n))} = \\lim_{n\\to\\infty} \\frac{\\log n}{\\log(n^2)} = \\lim_{n\\to\\infty} \\frac{\\log n}{2\\log n} = \\frac{1}{2} \\neq 0$.</li>
          </ol>
          <p>לכן $\\log(f(n)) \\neq o(\\log(g(n)))$. $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'דוגמה נגדית תקינה ($f=n, g=n^2$)', pts: 4 },
          { text: 'הוכחה ש-$f=o(g)$ ושהגבול של הלוגריתמים הוא $1/2 \\neq 0$', pts: 6 }
        ]
      },
      {
        id: 'b2-q3',
        num: 'שאלה 3',
        points: 10,
        topic: 'QuickSort ועץ רקורסיה אסימטרי',
        promptHtml: `
          <p>הראו שכאשר מבצעים מיון מהיר עם חלוקה קבועה $\\alpha, (1-\\alpha)$, עבור $0 < \\alpha \\le \\frac{1}{2}$ קבוע שאינו תלוי ב-$n$ (למשל $\\frac{1}{3}, \\frac{2}{3}$), זמן הריצה במקרה הגרוע הוא $\\Theta(n \\log n)$.</p>
        `,
        hints: [
          'נוסחת הנסיגה: $T(n) = T(\\alpha n) + T((1-\\alpha)n) + \\Theta(n)$.',
          'השתמשו בעץ הרקורסיה האסימטרי (כמו בעמ׳ 46 בסיכום!): ענף קצר $\\log_{1/\\alpha} n$ ($\\Omega$) וענף ארוך $\\log_{1/(1-\\alpha)} n$ ($O$)!'
        ],
        solutionHtml: `
          <p>נוסחת הנסיגה היא $T(n) = T(\\alpha n) + T((1-\\alpha)n) + cn$. ננתח באמצעות <strong>עץ רקורסיה</strong>:</p>
          <ul>
            <li>בכל רמה מלאה בעץ, סכום גדלי תת-הבעיות הוא $n$ (כי $\\alpha + (1-\\alpha) = 1$), ולכן העבודה בכל רמה מלאה היא בדיוק $cn$, ובכל רמה חלקית לכל היותר $cn$.</li>
            <li>מאחר ש-$0 < \\alpha \\le \\frac{1}{2} \\le 1 - \\alpha < 1$:
              <ul>
                <li><strong>הענף הקצר ביותר</strong> מגיע לגודל 1 בעומק $k_{\\min} = \\log_{1/\\alpha} n$.</li>
                <li><strong>הענף הארוך ביותר</strong> מגיע לגודל 1 בעומק $k_{\\max} = \\log_{1/(1-\\alpha)} n$.</li>
              </ul>
            </li>
            <li><strong>חסם תחתון:</strong> נסכום רק את הרמות המלאות עד $k_{\\min}$: $T(n) \\ge cn \\cdot \\log_{1/\\alpha} n = \\Omega(n \\log n)$ (כי $\\alpha$ קבוע).</li>
            <li><strong>חסם עליון:</strong> נסכום את כל הרמות עד $k_{\\max}$ (לכל היותר $cn$ בכל רמה): $T(n) \\le cn \\cdot \\log_{1/(1-\\alpha)} n = O(n \\log n)$.</li>
          </ul>
          <p>משילוב שני החסמים: <strong>$T(n) = \\Theta(n \\log n)$</strong>. $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'ניסוח נוסחת הנסיגה וחישוב העבודה $cn$ בכל רמה', pts: 3 },
          { text: 'חישוב הענף הקצר $\\log_{1/\\alpha} n$ והארוך $\\log_{1/(1-\\alpha)} n$', pts: 4 },
          { text: 'גזירת חסם תחתון $\\Omega(n\\log n)$ ועליון $O(n\\log n)$ ל-$\\Theta(n\\log n)$', pts: 3 }
        ]
      },
      {
        id: 'b2-q4',
        num: 'שאלה 4',
        points: 10,
        topic: 'ערימות (Build-Max-Heap ו-Increase-Key)',
        promptHtml: `
          <p>בהינתן מערך של מספרים: $A = [7, 8, 2, 4, 1, -3, 8, 10, -2, 5]$ (האיבר הראשון הוא $A[1]$):</p>
          <p><strong>א. [5 נק׳]</strong> כתבו את המערך המתקבל מהרצת <code>Build-Max-Heap(A)</code>.<br/>
          <strong>ב. [5 נק׳]</strong> כתבו את המערך המתקבל מהרצת <code>Increase-Key(A, i=4, key=5)</code> על ערימת המקסימום מסעיף א׳.</p>
        `,
        hints: [
          'א׳: הריצו <code>Max-Heapify</code> מ-$i=5$ מטה עד $i=1$! (בדקו במעבדת הערימות!).',
          'ב׳: שימו לב היטב מה הערך ב-$A[4]$ אחרי סעיף א׳! האם $5 \\ge A[4]$?!'
        ],
        solutionHtml: `
          <p><strong>א. הרצת <code>Build-Max-Heap(A)</code> (מ-$i=5$ עד $1$):</strong></p>
          <ul>
            <li>$i=5$ ($1$ מול $A[10]=5$): החלפה $\\to [7, 8, 2, 4, 5, -3, 8, 10, -2, 1]$.</li>
            <li>$i=4$ ($4$ מול $A[8]=10, A[9]=-2$): החלפה עם $10 \\to [7, 8, 2, 10, 5, -3, 8, 4, -2, 1]$.</li>
            <li>$i=3$ ($2$ מול $A[6]=-3, A[7]=8$): החלפה עם $8 \\to [7, 8, 8, 10, 5, -3, 2, 4, -2, 1]$.</li>
            <li>$i=2$ ($8$ מול $A[4]=10, A[5]=5$): החלפה עם $10 \\to [7, 10, 8, 8, 5, -3, 2, 4, -2, 1]$.</li>
            <li>$i=1$ ($7$ מול $A[2]=10, A[3]=8$): החלפה עם $10$; ואז $7$ ב-$A[2]$ מול $A[4]=8, A[5]=5$: החלפה עם $8$!</li>
          </ul>
          <p><strong>מערך סופי בסעיף א׳:</strong> <code>[10, 8, 8, 7, 5, -3, 2, 4, -2, 1]</code>.</p>
          <p><strong>ב. <code>Increase-Key(A, i=4, key=5)</code>:</strong></p>
          <p>באינדקס $4$ נמצא כעת הערך <strong>$A[4] = 7$</strong>! לפי הגדרת <code>Increase-Key(A, i, key)</code> (CLRS), כיוון ש-$key = 5 < 7 = A[4]$, <strong>המפתח החדש קטן מהקיים ולכן הפעולה מחזירה שגיאה והמערך אינו משתנה:</strong> <code>[10, 8, 8, 7, 5, -3, 2, 4, -2, 1]</code>.</p>
          <p class="small muted">(הערת זהירות: אם בקורס הספציפי שלכם הוגדר <code>Increase-Key</code> כהגדלה <em>ב-</em>5, כלומר $7+5=12$, אז $12$ היה מבעבע לשורש ומתקבל <code>[12, 10, 8, 8, 5, -3, 2, 4, -2, 1]</code> — תמיד כדאי לכתוב במבחן את התשובה לפי CLRS ובסוגריים לשאול את הסגל אם <code>key</code> הוא הערך החדש!)</p>
        `,
        rubric: [
          { text: 'א׳: מערך מדויק <code>[10, 8, 8, 7, 5, -3, 2, 4, -2, 1]</code>', pts: 5 },
          { text: 'ב׳: זיהוי ש-$A[4]=7 > 5$ ולכן הפעולה מחזירה שגיאה ואינה משנה את הערימה', pts: 5 }
        ]
      },
      {
        id: 'b2-q5',
        num: 'שאלה 5',
        points: 10,
        topic: 'BST וטענת הטווח',
        promptHtml: `
          <p><strong>א. [5 נק׳]</strong> נסחו את <strong>טענת הטווח</strong> עבור עצי חיפוש בינאריים.<br/>
          <strong>ב. [5 נק׳]</strong> הראו שאם לקודקוד בעץ חיפוש בינארי יש שני ילדים, אז לעוקב שלו אין ילד שמאלי. העזרו בטענת הטווח.</p>
        `,
        hints: [
          'א׳: הגדרת טווח $(l_v, r_v)$ רקורסיבית מהשורש + השקילות: $u$ בתת-העץ של $v \\iff u.\\text{key} \\in (l_v, r_v)$.',
          'ב׳: העוקב $y$ נמצא בתת-העץ הימני של $x$. אם ל-$y$ היה בן שמאלי $z$, אז מטענת הטווח $x < z < y$ — סתירה!'
        ],
        solutionHtml: `
          <p><strong>א. טענת הטווח:</strong> לכל צומת $v$ מוגדר טווח $(l_v, r_v)$: לשורש $(-\\infty, +\\infty)$; לבן שמאלי של $v$: $(l_v, v.\\text{key})$; לבן ימני של $v$: $(v.\\text{key}, r_v)$. הטענה: צומת $u$ נמצא בתת-העץ של $v$ אם ורק אם $l_v < u.\\text{key} < r_v$.</p>
          <p><strong>ב. הוכחה:</strong> יהי $x$ קודקוד עם שני ילדים, ובפרט בן ימני $w$ שטווחו $(x.\\text{key}, r_x)$. כיוון שתת-העץ של $w$ לא ריק, לפי טענת הטווח כל הקודקודים בעץ שערכם בין $x.\\text{key}$ ל-$r_x$ נמצאים בתת-העץ של $w$ (וכל ערך אחר שגדול מ-$x.\\text{key}$ הוא $\\ge r_x$). לכן העוקב $y$ של $x$ נמצא בתת-העץ של $w$. נניח בשלילה של-$y$ יש בן שמאלי $z$: אז $z$ נמצא גם בתת-העץ של $w$ (לכן מטענת הטווח $z.\\text{key} > x.\\text{key}$) וגם בתת-העץ השמאלי של $y$ (לכן $z.\\text{key} < y.\\text{key}$). קיבלנו $x.\\text{key} < z.\\text{key} < y.\\text{key}$ — סתירה לכך ש-$y$ העוקב של $x$! $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'א׳: ניסוח מדויק של טענת הטווח (כולל הגדרת הטווחים)', pts: 5 },
          { text: 'ב׳: הסקת שייכות $y$ לתת-העץ הימני + סתירה מ-$x < z < y$ בעזרת טענת הטווח', pts: 5 }
        ]
      }
    ],
    partB: [
      {
        id: 'b2-q6',
        num: 'שאלה 1 (חלק ב׳)',
        points: 30,
        topic: 'יציבות, Merge/HeapSort על שווים, והיפוכים (Inversions)',
        promptHtml: `
          <p><strong>א. [8 נק׳]</strong> נתבונן במערך $A = [1, 1, \\dots, 1]$ באורך $n$. עבור <strong>מיון מיזוג</strong> ו<strong>מיון ערימה</strong>: (1) כתבו חסם הדוק ($\\Theta$) על זמן הריצה על $A$ ונמקו. (2) קבעו האם המיון יציב על $A$ (הסבירו או תנו דוגמה נגדית).</p>
          <p><strong>ב. [12 נק׳]</strong> יהי $A$ מערך של $n$ שלמים שונים. זוג $(i, j)$ עם $1 \\le i < j \\le n$ ו-$A[i] > A[j]$ נקרא <strong>"היפוך"</strong>. כתבו פסאודו-קוד בזמן $\\Theta(n \\log n)$ המחזיר את מספר ההיפוכים ב-$A$, נמקו נכונות וזמן ריצה.</p>
          <p><strong>ג. [10 נק׳]</strong> נניח כעת שב-$A$ יש מספר קבוע $c > 0$ (לא תלוי ב-$n$) של היפוכים. כתבו פסאודו-קוד למיון $A$ בזמן <strong>ליניארי</strong> $\\Theta(n)$ והוכיחו נכונות וסיבוכיות!</p>
        `,
        hints: [
          'א׳: MergeSort: $\\Theta(n\\log n)$, יציב (בזכות <code>&lt;=</code>). HeapSort: <strong>$\\Theta(n)$!</strong> ולא יציב (למשל $A = [1_a, 1_b, 1_c]$: האיטרציה הראשונה שולחת את $1_a$ לסוף!).',
          'ב׳: הרחיבו את MergeSort! במיזוג, כש-$R[j] < L[i]$, הוסיפו <code>len(L) - i + 1</code> למונה!',
          'ג׳: <strong>Insertion Sort!</strong> מספר צעדי לולאת ה-<code>while</code> הפנימית שווה בדיוק למספר ההיפוכים $c$, ולכן זמן הריצה $\\Theta(n + c) = \\Theta(n)$!'
        ],
        solutionHtml: `
          <p><strong>א. ניתוח על $A = [1, 1, \\dots, 1]$:</strong></p>
          <ul>
            <li><strong>Merge Sort:</strong> זמן ריצה <strong>$\\Theta(n\\log n)$</strong> (תמיד מפצל וממזג $T(n)=2T(n/2)+\\Theta(n)$). <strong>יציב</strong> — כי בתנאי ההשוואה <code>if L[i] &lt;= R[j]</code> לוקחים תמיד את האיבר מהחצי השמאלי קודם (באינדוקציה, הסדר היחסי של כל השווים נשמר).</li>
            <li><strong>Heap Sort:</strong> זמן ריצה <strong>$\\Theta(n)$</strong>! ב-<code>max_heapify</code> התנאי הוא גדול ממש (<code>&gt;</code>), ולכן אף החלפה לא קורית וכל קריאה עוצרת ב-$O(1)$! כך <code>Build-Max-Heap</code> ($\\Theta(n)$) + $n-1$ החלפות ו-<code>max_heapify</code> ב-$O(1)$ = $\\Theta(n)$. <strong>אינו יציב!</strong> דוגמה נגדית ל-$n=3$: $A = [1_a, 1_b, 1_c]$. אחרי <code>Build-Max-Heap</code> המערך ללא שינוי. באיטרציה 1 מחליפים $A[1]$ עם $A[3]$ $\\implies [1_c, 1_b, 1_a]$ (וכך $1_a$ מתקבע בסוף!). באיטרציה 2 מחליפים $1_c$ עם $1_b \\implies [1_b, 1_c, 1_a]$ — הסדר היחסי של $1_a$ התהפך!</li>
          </ul>
          <p><strong>ב. ספירת היפוכים ב-$\\Theta(n\\log n)$:</strong></p>
          <pre class="code-block">def CountInversions(A[1..n]):
    if n <= 1: return (A, 0)
    mid = floor(n / 2)
    (L, invL) = CountInversions(A[1..mid])
    (R, invR) = CountInversions(A[mid+1..n])
    (M, invCross) = MergeAndCount(L, R)
    return (M, invL + invR + invCross)

def MergeAndCount(L, R):
    i = 1; j = 1; inv = 0; M = []
    while i <= len(L) and j <= len(R):
        if L[i] <= R[j]:
            append L[i] to M; i += 1
        else:
            append R[j] to M; j += 1
            inv += (len(L) - i + 1)   # All remaining in L are > R[j]!
    append remaining of L and R to M
    return (M, inv)</pre>
          <p><em>נכונות וסיבוכיות:</em> כל היפוך הוא בתוך $L$, בתוך $R$, או חוצה ביניהם. כאשר $R[j] < L[i]$, כיוון ש-$L$ ממוין, $R[j]$ יוצר היפוך בדיוק עם $L[i], L[i+1], \\dots, L[\\text{len}(L)]$, ונספר בדיוק פעם אחת. $T(n) = 2T(n/2) + \\Theta(n) = \\Theta(n\\log n)$.</p>
          <p><strong>ג. מיון עם $c$ היפוכים ב-$\\Theta(n)$:</strong> מריצים <strong>Insertion Sort</strong> הרגיל! בכל איטרציה $j$, כל צעד בלולאת ה-<code>while</code> הפנימית מזיז איבר הגדול מ-<code>key=A[j]</code> שהיה משמאלו — כלומר <strong>מתקן בדיוק היפוך אחד</strong> (ואיבר ממוין לעולם לא יוצר היפוכים חדשים). לכן סך כל צעדי ה-<code>while</code> לאורך כל הריצה שווה בדיוק למספר ההיפוכים $c$. הלולאה החיצונית רצה $n-1$ פעמים ב-$O(1)$ כ״א, ולכן סך זמן הריצה הוא $\\Theta(n + c) = \\Theta(n)$!</p>
        `,
        rubric: [
          { text: 'א׳: $\\Theta(n\\log n)$+יציב ל-MergeSort, ו-$\\Theta(n)$+דוגמה נגדית לחוסר יציבות ל-HeapSort', pts: 8 },
          { text: 'ב׳: MergeAndCount עם <code>len(L)-i+1</code>, הוכחת נכונות וסיבוכיות $\\Theta(n\\log n)$', pts: 12 },
          { text: 'ג׳: Insertion Sort + הוכחה שסך צעדי ה-<code>while</code> הוא בדיוק $c \\implies \\Theta(n+c) = \\Theta(n)$', pts: 10 }
        ]
      },
      {
        id: 'b2-q7',
        num: 'שאלה 2 (חלק ב׳)',
        points: 30,
        topic: 'גרפים: דוגמה נגדית ל-SCC + סמסטרים ב-DAG + שמורת לולאה',
        promptHtml: `
          <p><strong>א. [6 נק׳]</strong> פרופסור בקר מציע אלגוריתם <code>Becker-SCC(G)</code>: מריץ <code>DFS(G)</code> לחישוב <code>v.post</code>, ואז מריץ שוב <code>DFS(G)</code> (על $G$ המקורי, לא $G^T$!) בסדר <strong>עולה</strong> של <code>v.post</code> ומחזיר כל עץ DFS כ-SCC. תנו דוגמה נגדית לנכונותו.</p>
          <p><strong>ב. [14 נק׳]</strong> בהינתן $n$ קורסים ו-$m$ דרישות קדם (ללא מעגלים), כתבו אלגוריתם בזמן $O(n+m)$ המחזיר את מספר הסמסטרים המינימלי לסיום כל הקורסים.</p>
          <p><strong>ג. [10 נק׳]</strong> הוכיחו את נכונות האלגוריתם מסעיף ב׳ בעזרת <strong>שמורת לולאה</strong> (הפלט הוא בדיוק המספר הדרוש — לא יותר ולא פחות!).</p>
        `,
        hints: [
          'א׳: גרף בן 3 קודקודים: מעגל $a \\leftrightarrow b$ וקשת $b \\to c$! אם DFS ראשון מתחיל מ-$b$, מה זמני הסיום של $a, c, b$?',
          'ב׳: אלגוריתם Kahn / BFS בשכבות על <code>in_deg[v] == 0</code>.',
          'ג׳: הוכיחו בשמורה שלכל קורס בשכבה $k$, אורך המסלול הארוך ביותר אליו הוא בדיוק $k-1$ קשתות (כלומר $k$ קורסים בשרשרת!).'
        ],
        solutionHtml: `
          <p><strong>א. דוגמה נגדית ל-<code>Becker-SCC</code>:</strong></p>
          <p>$V = \\{a, b, c\\}$, $E = \\{(a,b), (b,a), (b,c)\\}$. ה-SCC האמיתיים הם $\\{a, b\\}$ ו-$\\{c\\}$.</p>
          <p>נריץ DFS ראשון החל מ-$b$ (מבקר תחילה ב-$a$ ואז ב-$c$): $b.d=1 \\to a.d=2, a.f=3 \\to c.d=4, c.f=5 \\to b.f=6$.<br/>
          סדר עולה של <code>post</code>: $a(3), c(5), b(6)$.<br/>
          בשלב 2 מריצים <code>DFS(G)</code> החל מ-$a$: מ-$a$ מגיעים ל-$b$ ומ-$b$ מגיעים ל-$c$ — לכן העץ מחזיר <strong>$\\{a, b, c\\}$ כ-SCC אחד</strong>, שגוי!</p>
          <p><strong>ב. אלגוריתם מספר סמסטרים מינימלי ($O(n+m)$):</strong> בונים DAG שבו קשת $u\\to v$ מסמנת ש-$u$ קדם ל-$v$, ומחשבים <code>in_deg[v]</code>. אתחול: דוחפים לשכבה $S_1$ את כל הקודקודים עם <code>in_deg[v] == 0</code>, <code>sem = 0</code>. כל עוד השכבה הנוכחית $S$ לא ריקה: <code>sem += 1</code>, יוצרים שכבה הבאה <code>Next = []</code>; לכל $u \\in S$ ולכל שכן $v \\in Adj[u]$, מקטינים <code>in_deg[v] -= 1</code> ואם <code>in_deg[v] == 0</code> מוסיפים את $v$ ל-<code>Next</code>; קובעים <code>S = Next</code>. מחזירים <code>sem</code>. זמן: $O(n+m)$ (כל קודקוד נכנס פעם אחת וכל קשת נסרקת פעם אחת).</p>
          <p><strong>ג. הוכחת נכונות בשמורת לולאה:</strong><br/>
          <em>שמורה:</em> בתחילת איטרציה $k \\ge 1$ (כש-<code>sem = k-1</code>), (1) קבוצת כל הקודקודים שטופלו עד כה היא בדיוק הקודקודים שהסמסטר המוקדם ביותר שבו ניתן לקחתם (ששווה לאורך שרשרת הקדמים הארוכה ביותר המסתיימת בהם) הוא $\\le k-1$; (2) הקבוצה $S$ מכילה <strong>בדיוק</strong> את הקודקודים שהסמסטר המוקדם ביותר עבורם הוא $k$ (ואין להם קדמים מחוץ לאלו שכבר טופלו).</p>
          <ul>
            <li><strong>אתחול ($k=1$):</strong> טופלו $0$ קורסים, ו-$S$ מכילה בדיוק את הקורסים ללא קדמים ($\\text{in\\_deg}=0$), שהסמסטר המוקדם שלהם הוא $1$.</li>
            <li><strong>שימור:</strong> קורס $v$ נכנס ל-<code>Next</code> אמ״מ כל קדמיו טופלו עד איטרציה $k$ (כלומר סמסטר מוקדם $\\le k$) ולפחות קדם אחד שלו היה ב-$S$ (סמסטר מוקדם בדיוק $k$ — אחרת <code>in_deg[v]</code> היה מתאפס קודם!). לכן אורך השרשרת הארוכה ביותר ל-$v$ הוא בדיוק $k+1$, כלומר הסמסטר המוקדם ביותר שלו הוא $k+1$.</li>
            <li><strong>סיום:</strong> הלולאה עוצרת (כי ב-DAG לכל קודקוד יש מסלול ארוך ביותר סופי $L \\le n$, וכל קודקוד מטופל). אם $K$ הוא ערך <code>sem</code> בסיום: (א) כל הקורסים שובצו ל-$K$ סמסטרים חוקיים (לא יותר מ-$K$), ו-(ב) בשכבה $S_K$ הלא-ריקה קיים קורס שהשרשרת הארוכה ביותר אליו היא באורך $K$ קורסים תלויים (לא פחות מ-$K$). לכן $K$ מדויק! $\\blacksquare$</li>
          </ul>
        `,
        rubric: [
          { text: 'א׳: דוגמה נגדית ברורה עם זמני סיום וריצת DFS שנייה שגויה', pts: 6 },
          { text: 'ב׳: פסאודו-קוד Kahn/BFS בשכבות + ניתוח זמן $O(n+m)$', pts: 14 },
          { text: 'ג׳: שמורת לולאה (אתחול, שימור, סיום) המוכיחה גם "לא יותר" וגם "לא פחות"', pts: 10 }
        ]
      },
      {
        id: 'b2-q8',
        num: 'שאלה 3 (חלק ב׳)',
        points: 30,
        topic: 'גיבוב: שובך היונים + חיתוך מערכים + מיון מערך מובנה',
        promptHtml: `
          <p><strong>א. [8 נק׳]</strong> הוכיחו שלכל פונקציית גיבוב מעולם מפתחות $U$ לטבלה בגודל $m$ עם $|U| > N \\cdot m$, קיים קלט של $N$ מפתחות שהיא מגבבת לאותו תא.</p>
          <p><strong>ב. [10 נק׳]</strong> בהינתן שני מערכים $A_1, A_2$ בגודל $n$ ו-$k$, כתבו אלגוריתם המוצא את המספר המינימלי של איברים שיש להסיר בסך הכל (משני המערכים) כך שחיתוך הערכים שלהם יהיה ריק — בזמן <strong>$O(n+k)$ בתוחלת</strong>. נמקו נכונות וסיבוכיות.</p>
          <p><strong>ג. [12 נק׳]</strong> יהי $A$ מערך של $n = 2^k - 1$ מספרים הניתן לחלוקה ל-$k$ קבוצות כך שבקבוצה $i$ ($0\\le i\\le k-1$) יש $2^i$ איברים המקבלים ערך אחד או שניים (ולא משותפים בין קבוצות). תארו אלגוריתם הממיין את $A$ ב-<strong>$O(n)$ בתוחלת</strong> ונמקו!</p>
        `,
        hints: [
          'א׳: עקרון שובך היונים (בהנחה בשלילה שכל תא מקבל $\\le N-1$ מפתחות $\\implies |U| \\le m(N-1) < Nm$).',
          'ב׳: לכל ערך $x$, כדי שלא יהיה משותף חייבים למחוק אותו לחלוטין מ-$A_1$ או מ-$A_2$ $\\implies$ המינימום עבור $x$ הוא $\\min(c_1(x), c_2(x))$! השתמשו ב-2 טבלאות גיבוב אוניברסליות!',
          'ג׳: יש לכל היותר $2k = 2\\log_2(n+1)$ ערכים שונים! מונים מופעים בגיבוב אוניברסלי ב-$O(n)$, ממיינים רק את $O(\\log n)$ המפתחות הייחודיים ב-$O(\\log n \\log\\log n) = o(n)$, ומשחזרים!'
        ],
        solutionHtml: `
          <p><strong>א. הוכחה (עקרון שובך היונים):</strong> נניח בשלילה שלכל תא $j \\in \\{0, \\dots, m-1\\}$ ממופים לכל היותר $N - 1$ מפתחות מ-$U$. מאחר ש-$h$ ממפה כל מפתח לתא יחיד, סך המפתחות ב-$U$ הוא:</p>
          $$|U| = \\sum_{j=0}^{m-1} |\\{u \\in U : h(u) = j\\}| \\le \\sum_{j=0}^{m-1} (N - 1) = m(N - 1) < N \\cdot m$$
          <p>בסתירה לנתון $|U| > N \\cdot m$. לכן קיים תא שאליו ממופים לפחות $N$ מפתחות! $\\blacksquare$</p>
          <p><strong>ב. חיתוך ריק בהסרות מינימליות ב-$O(n+k)$ בתוחלת:</strong></p>
          <p><em>אבחנה:</em> החלטות ההסרה עבור ערכים שונים בלתי תלויות זו בזו. עבור ערך מסוים $x$ שמופיע $c_1(x)$ פעמים ב-$A_1$ ו-$c_2(x)$ פעמים ב-$A_2$, כדי שלא יופיע בשניהם חובה להסירו לחלוטין לפחות מאחד המערכים — לכן מספר ההסרות המינימלי עבור $x$ הוא בדיוק $\\min(c_1(x), c_2(x))$.</p>
          <p><em>אלגוריתם:</em> בונים שתי טבלאות גיבוב אוניברסליות $H_1$ (גודל $\\Theta(n)$) ו-$H_2$ (גודל $\\Theta(k)$) וסופרים מופעים $c_1(x), c_2(x)$ בזמן $O(n+k)$ בתוחלת. עוברים על כל מפתח $x$ ב-$H_1$ (לכל היותר $n$ מפתחות): אם $x \\in H_2$, מוסיפים לסכום <code>ans += min(H1[x], H2[x])</code>. מחזירים <code>ans</code>. <strong>סה״כ $O(n+k)$ בתוחלת!</strong></p>
          <p><strong>ג. מיון המערך המובנה ב-$O(n)$ בתוחלת:</strong> מאחר ש-$n = 2^k - 1$, יש $k = \\log_2(n+1)$ קבוצות ובכל אחת $\\le 2$ ערכים שונים $\\implies$ סה״כ לכל היותר $U \\le 2\\log_2(n+1) = O(\\log n)$ ערכים ייחודיים במערך. מכניסים את כל האיברים לטבלת גיבוב אוניברסלית $H$ (גודל $\\Theta(n)$) שסופרת מופעים $H[x]$ ואוספים רשימת מפתחות ייחודיים <code>Keys</code> ב-$O(n)$ בתוחלת; ממיינים את <code>Keys</code> עם <code>MergeSort</code> בזמן $O(U\\log U) = O(\\log n \\cdot \\log\\log n) = o(n)$; ומשחזרים את המערך הממוין ע״י כתיבת כל $x \\in \\text{Keys}$ בדיוק $H[x]$ פעמים בזמן $\\Theta(n)$. <strong>סה״כ $O(n)$ בתוחלת!</strong></p>
        `,
        rubric: [
          { text: 'א׳: הוכחה פורמלית באמצעות שובך היונים / שלילה', pts: 8 },
          { text: 'ב׳: נוסחת $\\sum \\min(c_1(x), c_2(x))$, מימוש בגיבוב אוניברסלי וניתוח $O(n+k)$ בתוחלת', pts: 10 },
          { text: 'ג׳: אבחנת $\\le 2\\log_2(n+1)$ ערכים ייחודיים + גיבוב מנייה + מיון המפתחות + שחזור ב-$O(n)$ בתוחלת', pts: 12 }
        ]
      }
    ]
  }
);
