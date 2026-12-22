/* ==========================================================================
   DAST 67109 — Modules 1 to 4
   1. Time/Space Complexity & Asymptotic Notation (Summary pp. 2-3)
   2. Recurrences & Master Theorem (Summary pp. 4, 43-48)
   3. Sorting Algorithms, Stability, Lower Bounds & QuickSelect (pp. 5-7, 25-40)
   4. Probability & Randomized Algorithms (pp. 8-9, 56)
   ========================================================================== */

window.DAST_MODULES = window.DAST_MODULES || [];

window.DAST_MODULES.push(
  /* ============================ MODULE 1 ============================ */
  {
    id: 'm1',
    num: 1,
    title: 'סיבוכיות זמן ומקום וסימון אסימפטוטי',
    subtitle: 'הגדרות O, Ω, Θ, o, ω, כל 12 התכונות, חוקי לוגריתמים, סדר גדילה והפרכת טענות',
    summaryPages: 'עמ׳ 2–3 + דף נוסחאות',
    examWeight: 'מופיע בכל מבחן (חלק א׳)',
    labId: 'asymptotics',
    sections: [
      {
        id: 'm1-s1',
        title: '1. אינטואיציה והגדרות יסוד: T(n) ו-S(n)',
        badge: 'בסיס',
        html: `
          <p>לפני שמשווים בין שני אלגוריתמים, לא מודדים שניות בשעון (כי מחשב אחד מהיר מאחר), אלא סופרים <strong>כמה פעולות בסיסיות</strong> האלגוריתם מבצע כפונקציה של גודל הקלט $n$, וכמה זיכרון הוא צורך:</p>
          <ul>
            <li><strong>סיבוכיות זמן (Time Complexity) — $T(n)$:</strong> מספר הפעולות הבסיסיות הדרושות כאשר $n$ הוא גודל הקלט.</li>
            <li><strong>סיבוכיות מקום (Space Complexity) — $S(n)$:</strong> מספר תאי הזיכרון שהאלגוריתם צריך (כולל זיכרון עזר ולעיתים מחסנית קריאות רקורסיביות).</li>
          </ul>
          <div class="callout tip">
            <div class="callout-title">💡 אינטואיציה אסימפטוטית</div>
            כש-$n$ גדל למיליונים, קבועים כפליים (כמו $3n$ מול $100n$) ואיברים מסדר נמוך (כמו $+50\\log n$) זניחים לעומת <strong>קצב הגדילה הדומיננטי</strong>. הסימון האסימפטוטי מתעלם מקבועים ומקלטים קטנים (מתחת ל-$n_0$) ומסווג פונקציות לפי התנהגותן כש-$n \\to \\infty$.
          </div>
        `
      },
      {
        id: 'm1-s2',
        title: '2. ההגדרות הפורמליות: O, Ω, Θ, o, ω',
        badge: 'חובה לזכור במדויק',
        html: `
          <p>יהיו $f, g : \\mathbb{N} \\to \\mathbb{R}^+$ שתי פונקציות חיוביות:</p>
          <div class="callout theorem">
            <div class="callout-title">📘 חסם עליון — Big-O (Upper Bound)</div>
            $$O(g(n)) = \\{ f(n) \\mid \\exists c > 0,\\; n_0 > 1 \\;\\; \\forall n \\ge n_0 :\\; f(n) \\le c \\cdot g(n) \\}$$
            <p class="small muted">משמעות: $f$ גדלה <strong>לא יותר מהר</strong> מ-$g$ (עד כדי קבוע כפלי). מקביל לאי-השוויון $\\le$.</p>
          </div>
          <div class="callout theorem">
            <div class="callout-title">📘 חסם תחתון — Big-Omega (Lower Bound)</div>
            $$\\Omega(g(n)) = \\{ f(n) \\mid \\exists c > 0,\\; n_0 > 1 \\;\\; \\forall n \\ge n_0 :\\; f(n) \\ge c \\cdot g(n) \\}$$
            <p class="small muted">משמעות: $f$ גדלה <strong>לפחות מהר כמו</strong> $g$. מקביל ל-$\\ge$.</p>
          </div>
          <div class="callout theorem">
            <div class="callout-title">📘 חסם הדוק — Big-Theta (Tight Bound)</div>
            $$\\Theta(g(n)) = \\{ f(n) \\mid \\exists c_1, c_2 > 0,\\; n_0 > 1 \\;\\; \\forall n \\ge n_0 :\\; 0 \\le c_1 \\cdot g(n) \\le f(n) \\le c_2 \\cdot g(n) \\}$$
            <p class="small muted">משמעות: $f$ ו-$g$ מאותו סדר גודל בדיוק. מקביל ל-$=$.</p>
          </div>
          <div class="callout theorem">
            <div class="callout-title">📘 חסם עליון קטן ($o$) וחסם תחתון קטן ($\\omega$)</div>
            <ul>
              <li><strong>או קטן ($o$):</strong> נאמר כי $f(n) = o(g(n))$ אם <strong>לכל</strong> $c > 0$ קיים $n_0 \\in \\mathbb{N}$ כך שלכל $n \\ge n_0$ מתקיים $f(n) < c \\cdot g(n)$, כלומר:
              $$\\lim_{n \\to \\infty} \\frac{f(n)}{g(n)} = 0$$
              <span class="small muted">(מקביל ל-$<$ ממש! למשל $n = o(n^2)$, אבל $2n \\neq o(n)$).</span></li>
              <li><strong>אומגה קטנה ($\\omega$):</strong> נאמר כי $f(n) = \\omega(g(n))$ אם <strong>לכל</strong> $c > 0$ קיים $n_0 \\in \\mathbb{N}$ כך שלכל $n \\ge n_0$ מתקיים $f(n) > c \\cdot g(n)$, כלומר:
              $$\\lim_{n \\to \\infty} \\frac{f(n)}{g(n)} = \\infty$$
              <span class="small muted">(מקביל ל-$>$ ממש!).</span></li>
            </ul>
          </div>
          <div class="callout warning">
            <div class="callout-title">⚠️ ההבדל הקריטי בכמתים (Quantifiers)</div>
            ב-$O$ וב-$\\Omega$ יש כמת <strong>קיים $c > 0$</strong> ($\\exists c$). ב-$o$ וב-$\\omega$ הכמת מתחלף ל<strong>לכל $c > 0$</strong> ($\\forall c$)! זו בדיוק הסיבה שב-$o$ הגבול של היחס חייב להיות $0$ — המנה קטנה מכל קבוע חיובי $c$ שנבחר.
          </div>
        `
      },
      {
        id: 'm1-s3',
        title: '3. כל 12 התכונות של O, Ω, Θ (עמ׳ 3 בסיכום)',
        badge: 'כיסוי 100%',
        html: `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>#</th><th>התכונה</th><th>הסבר / שימוש במבחן</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>$f(n) = \\Theta(g(n)) \\iff f(n) = O(g(n)) \\text{ וגם } f(n) = \\Omega(g(n))$</td><td>כדי להוכיח $\\Theta$, מראים חסם עליון וחסם תחתון בנפרד.</td></tr>
                <tr><td>2</td><td><strong>רפלקסיביות:</strong> $f = O(f),\\; f = \\Omega(f),\\; f = \\Theta(f)$</td><td>בוחרים $c = 1, n_0 = 1$.</td></tr>
                <tr><td>3</td><td><strong>סימטריה:</strong> $f(n) = \\Theta(g(n)) \\iff g(n) = \\Theta(f(n))$</td><td>הופכים את $c_1, c_2$ ל-$\\frac{1}{c_2}, \\frac{1}{c_1}$.</td></tr>
                <tr><td>4</td><td><strong>טרנזיטיביות:</strong> $f = O(g) \\land g = O(h) \\Rightarrow f = O(h)$ (וכנ״ל ל-$\\Omega, \\Theta, o, \\omega$)</td><td>מכפילים קבועים $c = c_1 \\cdot c_2$ ובוחרים $n_0 = \\max\\{n_1, n_2\\}$.</td></tr>
                <tr><td>5</td><td>$O(O(f(n))) = O(f(n))$</td><td>הרכבת חסם עליון על חסם עליון נשארת אותו סדר גודל.</td></tr>
                <tr><td>6</td><td>$O(f(n) + g(n)) = O(f(n)) + O(g(n)) = O(\\max\\{f(n), g(n)\\})$</td><td>בסכום של שתי פעולות עוקבות, הדומיננטית מנצחת!</td></tr>
                <tr><td>7</td><td>$O(f(n) \\cdot O(g(n))) = O(f(n)) \\cdot O(g(n))$</td><td>מכפלת לולאות מקוננות: מכפילים את הסיבוכיות.</td></tr>
                <tr><td>8</td><td>$O(\\log n) = O(\\log_2 n)$</td><td>לפי מעבר בסיס $\\log_a n = \\frac{\\log_2 n}{\\log_2 a}$, ההבדל הוא קבוע בלבד!</td></tr>
                <tr><td>9</td><td>$O(\\log(n^k)) = O(\\log n)$ (לכל קבוע $k > 0$)</td><td>כי $\\log(n^k) = k \\cdot \\log n$ ו-$k$ קבוע.</td></tr>
                <tr><td>10</td><td>$\\lim_{n\\to\\infty} \\frac{f(n)}{g(n)} < \\infty \\Rightarrow f(n) = O(g(n))$</td><td>שימושי מאוד במבחן! (שימו לב: הכיוון ההפוך לא תמיד נכון אם הגבול לא קיים, למשל פונקציות מתנדנדות כמו $\\sin$ או זוגי/אי-זוגי).</td></tr>
                <tr><td>11</td><td><strong>שחלוף:</strong> $f(n) = O(g(n)) \\iff g(n) = \\Omega(f(n))$</td><td>קיים $c$ עבור $f \\le cg$ אמ״מ קיים $1/c$ עבור $g \\ge \\frac{1}{c}f$.</td></tr>
                <tr><td>12</td><td>אם $f(n) = O(g(n) + h(n))$ וגם $h(n) = O(g(n))$ אז $f(n) = O(g(n))$</td><td>כי $g + h \\le g + c'g = (1+c')g = O(g)$.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'm1-s4',
        title: '4. חוקי לוגריתמים, סדר גדילה אסימפטוטי ומוקשי מבחנים',
        badge: 'רמת מבחן 67109',
        html: `
          <h3>חוקי לוגריתמים (מופיעים בדף הנוסחאות הרשמי):</h3>
          <div class="grid-2">
            <div class="card">
              <ul>
                <li>$a^{\\log_a b} = b$</li>
                <li>$\\log_a(b^n) = n \\cdot \\log_a b$</li>
                <li>$\\log_a(b \\cdot c) = \\log_a b + \\log_a c$</li>
              </ul>
            </div>
            <div class="card">
              <ul>
                <li>$\\log_a\\left(\\frac{b}{c}\\right) = \\log_a b - \\log_a c$</li>
                <li>$\\frac{\\log_a b}{\\log_a c} = \\log_c b$</li>
                <li><strong>הזהות המנצחת למבחנים:</strong> $a^{\\log_b n} = n^{\\log_b a}$</li>
              </ul>
            </div>
          </div>

          <h3>סולם סדרי הגדילה הקלאסי (מהאיטי למהיר):</h3>
          $$1 \\;\\ll\\; \\log(\\log n) \\;\\ll\\; \\log n \\;\\ll\\; \\log^2 n \\;\\ll\\; \\sqrt{n} \\;\\ll\\; n^{\\log_3 2} \\;\\ll\\; n \\;\\ll\\; n\\log n \\;\\ll\\; n^{\\log_2 3} \\;\\ll\\; n^2 \\;\\ll\\; n^{\\log n} \\;\\ll\\; 2^n \\;\\ll\\; n! \\;\\ll\\; n^n$$
          <p><strong>זהויות מפתח להשוואת פונקציות במבחן (כמו מועד א׳ סמסטר ב׳ שאלה 4):</strong></p>
          <ul>
            <li>$\\log(n!) = \\Theta(n \\log n)$ (קל לזכור: מצד אחד $n! \\le n^n \\Rightarrow \\log(n!) \\le n\\log n$; מצד שני $n! \\ge (n/2)^{n/2} \\Rightarrow \\log(n!) \\ge \\frac{n}{2}\\log(n/2) = \\Omega(n\\log n)$).</li>
            <li>$2^{\\log_3 n} = n^{\\log_3 2} \\approx n^{0.631}$ — קטן מ-$n$!</li>
            <li>$3^{\\log_2 n} = n^{\\log_2 3} \\approx n^{1.585}$ — בין $n\\log n$ ל-$n^2$!</li>
            <li>$\\log(\\log(n^4)) = \\log(4\\log n) = \\log 4 + \\log(\\log n) = \\Theta(\\log\\log n)$.</li>
            <li>$n^{\\log^2 n} = 2^{\\log^3 n}$ — על-פולינומי (גדול מכל $n^k$), אך תת-אקספוננציאלי (קטן מ-$2^n$).</li>
          </ul>

          <div class="callout exam">
            <div class="callout-title">🔥 מוקשי הפרכה קלאסיים מתוך מבחני תשפ״ה!</div>
            <ol>
              <li><strong>הטענה:</strong> אם $f(n) = \\Theta(g(n) + f(n))$ אזי $f(n) = \\Theta(g(n))$ — <strong>לא נכון!</strong><br/>
              <em>דוגמה נגדית:</em> $f(n) = n^2,\\; g(n) = n$. מתקיים $g(n)+f(n) = n+n^2 = \\Theta(n^2) = \\Theta(f(n))$, אבל $n^2 \\neq \\Theta(n)$! (הטענה אומרת רק ש-$g = O(f)$).</li>
              <li><strong>הטענה:</strong> אם $f(n) = o(g(n))$ אזי $\\log(f(n)) = o(\\log(g(n)))$ — <strong>לא נכון!</strong><br/>
              <em>דוגמה נגדית:</em> $f(n) = n,\\; g(n) = n^2$. אכן $\\frac{n}{n^2} = \\frac{1}{n} \\to 0$, כלומר $f = o(g)$. אבל $\\log(f(n)) = \\log n$ ו-$\\log(g(n)) = 2\\log n$, והיחס שלהם הוא $\\frac{1}{2} \\neq 0$, ולכן $\\log f = \\Theta(\\log g) \\neq o(\\log g)$!</li>
              <li><strong>הטענה:</strong> אם $f(n) = O(g(n))$ אזי $\\log(f(n)+g(n)) - \\log(g(n)) = O(1)$ — <strong>נכון!</strong><br/>
              <em>הוכחה:</em> קיים $c > 0$ כך ש-$f(n) \\le c g(n)$. לכן $\\log(f+g) - \\log g = \\log\\left(\\frac{f+g}{g}\\right) = \\log\\left(\\frac{f}{g}+1\\right) \\le \\log(c+1) = O(1)$!</li>
            </ol>
          </div>
        `
      }
    ],
    quizzes: [
      {
        id: 'm1-q1',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'נתונות שתי פונקציות חיוביות $f, g : \\mathbb{N} \\to \\mathbb{N}$. האם נכון: אם $f(n) = \\Theta(g(n))$ אז $f(n) = \\Theta(g(n) + f(n))$?',
        options: [
          'נכון — כי אם $f = \\Theta(g)$ אז $g = \\Theta(f)$, ולכן $g+f = \\Theta(f)$',
          'לא נכון — ייתכן ש-$g(n)$ גדולה בהרבה מ-$f(n)$',
          'נכון רק אם $\\lim_{n\\to\\infty} f(n)/g(n)$ קיים',
          'לא נכון — חיבור פונקציות מכפיל את מעריך ה-$n$'
        ],
        answer: 0,
        explanation: 'אם $f = \\Theta(g)$ אז קיימים $c_1, c_2 > 0$ כך ש-$c_1 g \\le f \\le c_2 g$. מכאן $g \\le \\frac{1}{c_1} f$, ולכן $f \\le g+f \\le (1 + \\frac{1}{c_1}) f$, כלומר $f = \\Theta(g+f)$. (מופיע במבחן סמסטר א׳ תשפ״ה שאלה 2א!)'
      },
      {
        id: 'm1-q2',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'האם הטענה הבאה נכונה: אם $f(n) = o(g(n))$ אז בהכרח $\\log(f(n)) = o(\\log(g(n)))$?',
        options: [
          'נכון — לוגריתם היא פונקציה מונוטונית עולה',
          'לא נכון — למשל $f(n) = n$ ו-$g(n) = n^2$ מקיימות $f = o(g)$ אך $\\frac{\\log n}{\\log(n^2)} = \\frac{1}{2} \\neq 0$',
          'נכון — בתנאי ש-$f(n) \\ge 2$ לכל $n$',
          'לא נכון — כי לוגריתם הופך $o$ ל-$\\omega$'
        ],
        answer: 1,
        explanation: 'זוהי שאלה 2 ממועד ב׳ סמסטר ב׳ תשפ״ה! לוגריתם הופך חזקות למכפלה בקבוע, ולכן פער פולינומי ($n$ מול $n^2$) הופך להבדל של קבוע $2$ בלבד.'
      },
      {
        id: 'm1-q3',
        type: 'order',
        difficulty: 'מבחן',
        question: 'סדרו לפי סדר אסימפטוטי עולה (מהאיטי ביותר למהיר ביותר) את 7 הפונקציות ממבחן סמסטר ב׳ תשפ״ה מועד א׳ שאלה 4:',
        items: [
          '$\\log(\\log(n^4))$',
          '$2^{\\log_3 n}$',
          '$n$',
          '$\\log(n!)$',
          '$3^{\\log_2 n}$',
          '$n^2$',
          '$n^{\\log^2 n}$'
        ],
        explanation: 'המרה לחזקות של $n$: $\\log(\\log(n^4)) = \\Theta(\\log\\log n)$, $2^{\\log_3 n} = n^{\\log_3 2} \\approx n^{0.63}$, $n = n^1$, $\\log(n!) = \\Theta(n\\log n)$, $3^{\\log_2 n} = n^{\\log_2 3} \\approx n^{1.585}$, $n^2$, ו-$n^{\\log^2 n}$ על-פולינומי!'
      },
      {
        id: 'm1-q4',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'מהו סדר הגודל האסימפטוטי של $f(n) = 2^{n+1}$ לעומת $g(n) = 2^n$, ומה של $h(n) = 2^{2n}$ לעומת $g(n) = 2^n$?',
        options: [
          'שניהם $\\Theta(2^n)$',
          '$2^{n+1} = \\Theta(2^n)$, אבל $2^{2n} = 4^n = \\omega(2^n)$',
          'שניהם $\\omega(2^n)$',
          '$2^{n+1} = o(2^n)$ ו-$2^{2n} = \\Theta(2^n)$'
        ],
        answer: 1,
        explanation: 'שימו לב להבדל הקלאסי במעריכים: $2^{n+1} = 2 \\cdot 2^n = \\Theta(2^n)$ (כפל בקבוע), אך $2^{2n} = (2^n)^2 = 4^n$, והיחס $4^n / 2^n = 2^n \\to \\infty$, לכן $2^{2n} = \\omega(2^n)$.'
      },
      {
        id: 'm1-q5',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'איזו פונקציה שייכת ל-$O(n^2)$ אך אינה שייכת ל-$o(n^2)$?',
        options: [
          '$n \\log n$',
          '$5n^2 - 100n + 7$',
          '$n^{1.999}$',
          '$n^2 \\log n$'
        ],
        answer: 1,
        explanation: '$5n^2 - 100n + 7 = \\Theta(n^2) \\subseteq O(n^2)$, אבל הגבול של היחס שלה עם $n^2$ הוא $5 \\neq 0$, ולכן אינה ב-$o(n^2)$.'
      },
      {
        id: 'm1-q6',
        type: 'mcq',
        difficulty: 'קשה',
        question: 'נתונות $f(n) = n^{1 + \\sin(n)}$ ו-$g(n) = n$. איזו טענה נכונה?',
        options: [
          '$f(n) = O(g(n))$',
          '$f(n) = \\Omega(g(n))$',
          '$f(n) = \\Theta(g(n))$',
          'אף אחד מהקשרים $O$ או $\\Omega$ אינו מתקיים — הפונקציות אינן ברות השוואה'
        ],
        answer: 3,
        explanation: 'כש-$\\sin(n) \\approx 1$ מתקבל $f(n) \\approx n^2 \\gg n$, וכש-$\\sin(n) \\approx -1$ מתקבל $f(n) \\approx n^0 = 1 \\ll n$. לכן $f$ אינה חסומה מלמעלה ולא מלמטה ע״י $c \\cdot n$!'
      }
    ],
    proofBuilder: {
      id: 'm1-pb1',
      title: 'בניית הוכחה פורמלית: $\\log(f(n) + g(n)) - \\log(g(n)) = O(1)$',
      prompt: 'נתון כי $f, g : \\mathbb{N} \\to \\mathbb{N}$ ו-$f(n) = O(g(n))$. השלימו את שלבי ההוכחה לכך ש-$\\log(f(n)+g(n)) - \\log(g(n)) = O(1)$:',
      steps: [
        {
          label: 'שלב 1 — תרגום הנתון $f(n) = O(g(n))$:',
          options: [
            'קיימים $c > 0$ ו-$n_0 \\in \\mathbb{N}$ כך שלכל $n \\ge n_0$ מתקיים $f(n) \\le c \\cdot g(n)$',
            'לכל $c > 0$ קיים $n_0$ כך ש-$f(n) < c \\cdot g(n)$',
            'קיים $c > 0$ כך ש-$f(n) \\ge c \\cdot g(n)$'
          ],
          answer: 0,
          explanation: 'זו בדיוק ההגדרה הפורמלית של Big-O.'
        },
        {
          label: 'שלב 2 — פישוט הביטוי באמצעות חוקי לוגריתמים:',
          options: [
            '$\\log(f(n)+g(n)) - \\log(g(n)) = \\log\\left(\\frac{f(n)+g(n)}{g(n)}\\right) = \\log\\left(\\frac{f(n)}{g(n)} + 1\\right)$',
            '$\\log(f(n)+g(n)) - \\log(g(n)) = \\log(f(n))$',
            '$\\log(f(n)+g(n)) - \\log(g(n)) = \\frac{\\log(f(n))}{\\log(g(n))}$'
          ],
          answer: 0,
          explanation: 'חוק המנה של לוגריתמים: $\\log(b/c) = \\log b - \\log c$.'
        },
        {
          label: 'שלב 3 — הצבת החסם ומסקנה:',
          options: [
            'לכל $n \\ge n_0$: $0 < \\log\\left(\\frac{f(n)}{g(n)} + 1\\right) \\le \\log(c + 1) = c\' \\cdot 1$, ולכן הביטוי הוא $O(1)$',
            'מכיוון ש-$\\log(c+1) \\to \\infty$, הביטוי הוא $\\Omega(1)$',
            'נבחר $c\' = 0$ ולכן הביטוי הוא $o(1)$'
          ],
          answer: 0,
          explanation: 'מאחר ש-$c > 0$ קבוע, גם $c\' = \\log(c+1) > 0$ קבוע, ומונוטוניות הלוגריתם משלימה את ההוכחה!'
        }
      ]
    },
    workshops: [
      {
        id: 'm1-w1',
        title: 'הוכחה והפרכה אסימפטוטית בסגנון 67109',
        points: 10,
        source: 'מבוסס על סמסטר א׳ תשפ״ה שאלה 2',
        prompt: `<p>יהיו $f, g : \\mathbb{N} \\to \\mathbb{N}$ פונקציות חיוביות. הוכיחו או הפריכו כל אחת מהטענות הבאות:</p>
          <ol>
            <li>אם $f(n) = O(g(n))$ אז $2^{f(n)} = O(2^{g(n)})$.</li>
            <li>אם $f(n) = O(g(n))$ ו-$g(n) \\ge 2$ לכל $n$, אז $\\log(f(n)) = O(\\log(g(n)))$.</li>
          </ol>`,
        hints: [
          'בסעיף 1: מה קורה כשמעריכים פי 2 בתוך חזקה? בדקו $f(n) = 2n$ ו-$g(n) = n$.',
          'בסעיף 2: השתמשו ב-$f(n) \\le c \\cdot g(n)$, קחו $\\log$ משני הצדדים ופרקו ל-$\\log c + \\log g(n)$.',
          'בסעיף 2: מאחר ש-$g(n) \\ge 2$, מתקיים $\\log_2(g(n)) \\ge 1$, ולכן אפשר לחסום את הקבוע $\\log c$ באמצעות $\\log c \\cdot \\log g(n)$!'
        ],
        solutionHtml: `
          <p><strong>סעיף 1 — הפרכה (לא נכון):</strong></p>
          <p>נבחר $f(n) = 2n$ ו-$g(n) = n$. ברור ש-$f(n) = O(g(n))$ (עבור $c=2, n_0=1$).</p>
          <p>נבדוק את היחס בין החזקות:</p>
          $$\\lim_{n\\to\\infty} \\frac{2^{f(n)}}{2^{g(n)}} = \\lim_{n\\to\\infty} \\frac{2^{2n}}{2^n} = \\lim_{n\\to\\infty} 2^n = \\infty$$
          <p>ולכן $2^{f(n)} = \\omega(2^{g(n)})$, ובפרט $2^{f(n)} \\neq O(2^{g(n)})$.</p>
          <p><strong>סעיף 2 — הוכחה (נכון):</strong></p>
          <p>מנתון $f(n) = O(g(n))$, קיימים $c \\ge 1$ ו-$n_0 \\in \\mathbb{N}$ כך שלכל $n \\ge n_0$: $f(n) \\le c \\cdot g(n)$.</p>
          <p>מאחר ש-$\\log_2$ מונוטונית עולה:</p>
          $$\\log_2(f(n)) \\le \\log_2(c \\cdot g(n)) = \\log_2 c + \\log_2(g(n))$$
          <p>מכיוון ש-$g(n) \\ge 2$, מתקיים $\\log_2(g(n)) \\ge 1$, ולכן $\\log_2 c \\le (\\log_2 c) \\cdot \\log_2(g(n))$.</p>
          <p>נציב ונקבל לכל $n \\ge n_0$: $\\log_2(f(n)) \\le (1 + \\log_2 c) \\cdot \\log_2(g(n))$. עבור הקבוע $c' = 1 + \\log_2 c > 0$, מתקיים $\\log(f(n)) = O(\\log(g(n)))$. $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'דוגמה נגדית חוקית לסעיף 1 ($f,g:\\mathbb{N}\\to\\mathbb{N}$) והוכחה ש-$f=O(g)$ אך $2^f \\neq O(2^g)$', pts: 5 },
          { text: 'הצגת ההגדרה הפורמלית של $O$ והפעלת מונוטוניות $\\log$ בסעיף 2', pts: 3 },
          { text: 'טיפול תקין בקבוע $\\log c$ תוך שימוש בנתון $g(n) \\ge 2 \\Rightarrow \\log g(n) \\ge 1$', pts: 2 }
        ],
        pitfalls: [
          'שכחה לוודא שהקבוע $c$ יכול להיות $\\ge 1$ כדי ש-$\\log_2 c \\ge 0$.',
          'התעלמות ממקרה קצה שבו $g(n) = 1 \\Rightarrow \\log g(n) = 0$ (זו הסיבה שהנתון $g(n) \\ge 2$ קריטי!).'
        ]
      }
    ]
  },

  /* ============================ MODULE 2 ============================ */
  {
    id: 'm2',
    num: 2,
    title: 'נוסחאות נסיגה ומשפט האב',
    subtitle: 'משפט האב הפשוט והמורחב, עצי רקורסיה אסימטריים, החלפת משתנים ופתיחה איטרטיבית',
    summaryPages: 'עמ׳ 4, 43–48 + דף נוסחאות',
    examWeight: 'מופיע בכל מבחן (חלק א׳)',
    labId: 'asymptotics',
    sections: [
      {
        id: 'm2-s1',
        title: '1. משפט האב הפשוט והמורחב (The Master Theorem)',
        badge: 'עמ׳ 4 + 43',
        html: `
          <p>אלגוריתם "הפרד ומשול" שמפרק בעיה בגודל $n$ ל-$a$ תת-בעיות שכל אחת בגודל $\\frac{n}{b}$, ומבצע עבודה חיצונית $f(n)$ (חלוקה ואיחוד), מתואר ע״י נוסחת הנסיגה:</p>
          $$T(n) = \\begin{cases} \\Theta(1) & n = 1 \\\\ a \\cdot T\\left(\\frac{n}{b}\\right) + f(n) & n > 1 \\end{cases}$$
          <p><strong>האינטואיציה מאחורי משפט האב:</strong> בכל עץ רקורסיה יש תחרות בין שני כוחות — <strong>עבודת העלים</strong> $\\Theta(n^{\\log_b a})$ מול <strong>עבודת השורש</strong> $f(n)$:</p>

          <div class="callout theorem">
            <div class="callout-title">📘 משפט האב הפשוט ($f(n) = \\Theta(n^c)$, כאשר $a \\ge 1, b > 1, c \\ge 0$)</div>
            <ol>
              <li>אם $\\log_b a > c$ (שקול ל-$\\frac{a}{b^c} > 1$): <strong>העלים מנצחים</strong> $\\implies T(n) = \\Theta(n^{\\log_b a})$.</li>
              <li>אם $\\log_b a = c$ (שקול ל-$\\frac{a}{b^c} = 1$): <strong>תיקו (כל רמה תורמת שווה)</strong> $\\implies T(n) = \\Theta(n^c \\cdot \\log_b n) = \\Theta(n^c \\log n)$.</li>
              <li>אם $\\log_b a < c$ (שקול ל-$\\frac{a}{b^c} < 1$): <strong>השורש מנצח</strong> $\\implies T(n) = \\Theta(n^c)$.</li>
            </ol>
          </div>

          <div class="callout theorem">
            <div class="callout-title">📘 משפט האב המורחב ($f : \\mathbb{N} \\to [0, \\infty)$ כללית)</div>
            <ol>
              <li><strong>מקרה 1:</strong> אם קיים $\\varepsilon > 0$ כך ש-$f(n) = O(n^{\\log_b a - \\varepsilon})$ אז $T(n) = \\Theta(n^{\\log_b a})$.</li>
              <li><strong>מקרה 2:</strong> אם $f(n) = \\Theta(n^{\\log_b a})$ אז $T(n) = \\Theta(n^{\\log_b a} \\cdot \\log n)$.<br/>
              <em>הרחבת לוגריתם (עמ׳ 45 בסיכום):</em> אם $f(n) = \\Theta(n^{\\log_b a} \\cdot \\log^k n)$ עבור $k \\ge 0$, אזי $T(n) = \\Theta(n^{\\log_b a} \\cdot \\log^{k+1} n)$!</li>
              <li><strong>מקרה 3:</strong> אם קיים $\\varepsilon > 0$ כך ש-$f(n) = \\Omega(n^{\\log_b a + \\varepsilon})$ <strong>וגם מתקיים תנאי הרגולריות:</strong> קיימים $c \\in (0, 1)$ ו-$N \\in \\mathbb{N}$ כך שלכל $n \\ge N$ מתקיים $a \\cdot f(\\frac{n}{b}) \\le c \\cdot f(n)$, אז $T(n) = \\Theta(f(n))$.</li>
            </ol>
          </div>

          <div class="callout warning">
            <div class="callout-title">⚠️ מתי משפט האב לא חל?</div>
            <ul>
              <li>כאשר יש פער <strong>תת-פולינומי</strong> בין $f(n)$ ל-$n^{\\log_b a}$ (למשל $T(n) = 2T(n/2) + \\frac{n}{\\log n}$ — קטן מ-$n$, אך לא ב-$n^\\varepsilon$!).</li>
              <li>כאשר החלוקה אינה שווה (כמו $T(n/10) + T(9n/10)$) או שהקריאה היא $T(n-1)$ או $T(\\sqrt{n})$.</li>
            </ul>
          </div>
        `
      },
      {
        id: 'm2-s2',
        title: '2. חמש הדוגמאות הפתורות מהסיכום (עמ׳ 44–48)',
        badge: 'כיסוי 100% — כל השיטות',
        html: `
          <h3>שיטה א׳: מקרה 3 של משפט האב המורחב + רגולריות (עמ׳ 44)</h3>
          <p>נוסחה: $T(n) = 3T(n/4) + n\\log n$. כאן $a=3, b=4, f(n)=n\\log n$.</p>
          <ul>
            <li>מעריך העלים: $\\log_4 3 < 1$. לכן עבור $\\varepsilon = 1 - \\log_4 3 > 0$ מתקיים $f(n) = n\\log n = \\Omega(n) = \\Omega(n^{\\log_4 3 + \\varepsilon})$.</li>
            <li>בדיקת רגולריות: $3 \\cdot f(n/4) = \\frac{3}{4} n \\log(n/4) \\le \\frac{3}{4} n \\log n$, ולכן מתקיים עבור $c = \\frac{3}{4} \\in (0,1)$.</li>
            <li>מסקנה: $T(n) = \\Theta(n \\log n)$.</li>
          </ul>

          <h3>שיטה ב׳: מקרה 2 המורחב עם לוגריתם (עמ׳ 45)</h3>
          <p>נוסחה: $T(n) = 2T(n/2) + n\\log n$. כאן $n^{\\log_2 2} = n$, ו-$f(n) = n \\cdot \\log^1 n$ ($k=1$).</p>
          <p>לכן מתקבל $T(n) = \\Theta(n \\log^{1+1} n) = \\Theta(n \\log^2 n)$.</p>

          <h3>שיטה ג׳: עץ רקורסיה אסימטרי (עמ׳ 46 — קריטי לשאלת QuickSort!)</h3>
          <p>נוסחה: $T(n) = T\\left(\\frac{n}{10}\\right) + T\\left(\\frac{9n}{10}\\right) + \\Theta(n)$.</p>
          <ul>
            <li>ברמה 0: עבודה $cn$. ברמה 1: $\\frac{cn}{10} + \\frac{9cn}{10} = cn$. ברמה 2: $\\left(\\frac{1}{100}+\\frac{9}{100}+\\frac{9}{100}+\\frac{81}{100}\\right)cn = cn$.</li>
            <li><strong>הענף הקצר ביותר:</strong> $\\frac{n}{10^k} = 1 \\implies k = \\log_{10} n$.</li>
            <li><strong>הענף הארוך ביותר:</strong> $\\left(\\frac{9}{10}\\right)^k n = 1 \\implies k = \\log_{10/9} n$.</li>
            <li><strong>חסם עליון</strong> (נמתח עד הענף הארוך, בכל רמה לכל היותר $cn$): $T(n) \\le cn \\cdot \\log_{10/9} n = O(n\\log n)$.</li>
            <li><strong>חסם תחתון</strong> (נסכום רק רמות מלאות עד הענף הקצר): $T(n) \\ge cn \\cdot \\log_{10} n = \\Omega(n\\log n)$.</li>
            <li><strong>מסקנה הדוקה:</strong> $T(n) = \\Theta(n \\log n)$! (שיטה זהה בדיוק פותרת את $T(n) = T(\\alpha n) + T((1-\\alpha)n) + \\Theta(n)$ ממועד ב׳ תשפ״ה שאלה 3!).</li>
          </ul>

          <h3>שיטה ד׳: החלפת משתנים — Change of Variables (עמ׳ 47)</h3>
          <p>נוסחה: $T(n) = 3T(n^{1/3}) + \\log(\\log n)$.</p>
          <ol>
            <li>נציב $m = \\log_2 n \\iff n = 2^m$. אזי $n^{1/3} = 2^{m/3}$ ו-$\\log(\\log(2^m)) = \\log m$.</li>
            <li>נגדיר $S(m) = T(2^m)$, ונקבל נוסחה סטנדרטית: $S(m) = 3S(m/3) + \\log m$.</li>
            <li>ממשפט האב ($a=3, b=3 \\Rightarrow m^{\\log_3 3} = m$): $\\log m = O(m^{1 - 1/2})$, מקרה 1 $\\implies S(m) = \\Theta(m)$.</li>
            <li>נחזור למשתנה המקורי: $T(n) = S(\\log n) = \\Theta(\\log n)$!</li>
          </ol>

          <h3>שיטה ה׳: פתיחה איטרטיבית + סכומי סדרות (עמ׳ 48 + דף נוסחאות)</h3>
          <p>נוסחה: $T(n) = T(n-1) + \\Theta(n)$ עם $T(1) = d$:</p>
          $$T(n) = T(n-k) + c\\sum_{i=0}^{k-1}(n-i) \\xrightarrow{k=n-1} d + c\\left(\\frac{n(n+1)}{2} - 1\\right) = \\Theta(n^2)$$
          <div class="callout tip">
            <div class="callout-title">📐 נוסחאות הסדרות מדף הנוסחאות הרשמי</div>
            <ul>
              <li>סדרה חשבונית: $\\sum_{i=1}^n (a_1 + (i-1)d) = \\frac{n(a_1 + a_n)}{2}$</li>
              <li>סדרה הנדסית ($q \\neq 1$): $\\sum_{i=1}^n a_1 q^{i-1} = a_1 \\cdot \\frac{1 - q^n}{1 - q}$</li>
              <li>טור הנדסי אינסופי ($q \\in (0,1)$): $\\sum_{i=1}^\\infty a_1 q^{i-1} = \\frac{a_1}{1-q}$</li>
            </ul>
          </div>
        `
      }
    ],
    quizzes: [
      {
        id: 'm2-q1',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'נתונה הפונקציה ממועד א׳ סמסטר ב׳ תשפ״ה (שאלה 1): 5 קריאות רקורסיביות ל-$foo(n/2)$ ולולאה אחת מ-$1$ עד $n^2$. מהי סיבוכיות הזמן?',
        options: [
          '$\\Theta(n^2)$',
          '$\\Theta(n^2 \\log n)$',
          '$\\Theta(n^{\\log_2 5})$',
          '$\\Theta(n^5)$'
        ],
        answer: 2,
        explanation: 'הנוסחה היא $T(n) = 5T(n/2) + \\Theta(n^2)$. כאן $a=5, b=2, c=2$. בודקים $\\frac{a}{b^c} = \\frac{5}{2^2} = \\frac{5}{4} > 1$ (כלומר $\\log_2 5 \\approx 2.32 > 2$), לכן לפי מקרה 1 של משפט האב: $T(n) = \\Theta(n^{\\log_2 5})$!'
      },
      {
        id: 'm2-q2',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'מהו הפתרון ההדוק של $T(n) = T(\\lfloor \\sqrt{n} \\rfloor) + 1$ עם $T(1) = \\Theta(1)$ (מועד ב׳ סמסטר ב׳ תשפ״ה שאלה 1)?',
        options: [
          '$\\Theta(\\log n)$',
          '$\\Theta(\\log \\log n)$',
          '$\\Theta(\\sqrt{n})$',
          '$\\Theta(1)$'
        ],
        answer: 1,
        explanation: 'החלפת משתנים: $n = 2^m \\Rightarrow \\sqrt{n} = 2^{m/2}$. נגדיר $S(m) = T(2^m)$ ונקבל $S(m) = S(m/2) + 1$. לפי משפט האב ($a=1, b=2, c=0 \\Rightarrow \\log_2 1 = 0 = c$), $S(m) = \\Theta(\\log m) = \\Theta(\\log\\log n)$.'
      },
      {
        id: 'm2-q3',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'פתרו את נוסחת הנסיגה $T(n) = 4T(n/2) + n^2 \\log n$:',
        options: [
          '$\\Theta(n^2)$',
          '$\\Theta(n^2 \\log n)$',
          '$\\Theta(n^2 \\log^2 n)$',
          '$\\Theta(n^3)$'
        ],
        answer: 2,
        explanation: 'מעריך העלים הוא $n^{\\log_2 4} = n^2$. כאן $f(n) = n^2 \\log^1 n$, שזה מקרה 2 המורחב ($k=1$), ולכן $T(n) = \\Theta(n^2 \\log^2 n)$.'
      },
      {
        id: 'm2-q4',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'פתרו את $T(n) = 2T(n-1) + 1$ עם $T(1) = 1$:',
        options: [
          '$\\Theta(n)$',
          '$\\Theta(n^2)$',
          '$\\Theta(2^n)$',
          '$\\Theta(n \\log n)$'
        ],
        answer: 2,
        explanation: 'פתיחה איטרטיבית: $T(n) = 1 + 2 + 4 + \\dots + 2^{n-1} = 2^n - 1 = \\Theta(2^n)$ (מגדלי האנוי).'
      },
      {
        id: 'm2-q5',
        type: 'mcq',
        difficulty: 'קשה',
        question: 'מדוע לא ניתן להפעיל את משפט האב המורחב הסטנדרטי (3 המקרים בדף הנוסחאות) על $T(n) = 2T(n/2) + n / \\log n$?',
        options: [
          'כי $a$ אינו גדול מ-1',
          'כי $f(n) = n/\\log n$ קטן מ-$n^{\\log_2 2} = n$, אך לא קטן ממנו פולינומית (אין $\\varepsilon > 0$ כך ש-$n/\\log n = O(n^{1-\\varepsilon})$)',
          'כי $f(n)$ אינה חיובית',
          'כי תנאי הרגולריות נכשל במקרה 1'
        ],
        answer: 1,
        explanation: 'במקרה 1 דרוש פער פולינומי ($n^\\varepsilon$). הפער $\\log n$ קטן מכל $n^\\varepsilon$. (בשיטת עץ רקורסיה מתקבל $\\Theta(n \\log\\log n)$).'
      }
    ],
    proofBuilder: {
      id: 'm2-pb1',
      title: 'פתרון עץ רקורסיה אסימטרי: QuickSort עם חלוקה קבועה $(\\alpha, 1-\\alpha)$',
      prompt: 'במועד ב׳ תשפ״ה שאלה 3 נדרש להוכיח ש-$T(n) = T(\\alpha n) + T((1-\\alpha)n) + \\Theta(n)$ עבור $0 < \\alpha \\le \\frac{1}{2}$ מקיימת $T(n) = \\Theta(n\\log n)$. השלימו את ההוכחה:',
      steps: [
        {
          label: 'שלב 1 — מהי העבודה בכל רמה מלאה בעץ הרקורסיה?',
          options: [
            'בכל רמה מלאה סכום גדלי תת-הבעיות הוא $n$ (כי $\\alpha + (1-\\alpha) = 1$), ולכן העבודה ברמה היא $cn$',
            'העבודה מוכפלת פי 2 בכל רמה',
            'העבודה קטנה בפקטור $\\alpha$ בכל רמה'
          ],
          answer: 0,
          explanation: 'כל קודקוד מתפצל לחלק $\\alpha$ וחלק $1-\\alpha$, שסכומם תמיד $1$, כך שסכום העבודה ברמה מלאה הוא $cn$.'
        },
        {
          label: 'שלב 2 — מהם אורכי הענף הקצר ביותר והארוך ביותר (כי $\\alpha \\le 1-\\alpha$)?',
          options: [
            'קצר ביותר: $\\log_{1/\\alpha} n$, ארוך ביותר: $\\log_{1/(1-\\alpha)} n$',
            'קצר ביותר: $\\log_2 n$, ארוך ביותר: $n$',
            'קצר ביותר: $\\alpha n$, ארוך ביותר: $(1-\\alpha)n$'
          ],
          answer: 0,
          explanation: 'הירידה המהירה ביותר היא בכפל חוזר ב-$\\alpha$: $\\alpha^k n = 1 \\Rightarrow k = \\log_{1/\\alpha} n$. האיטית ביותר ב-$(1-\\alpha)$: $k = \\log_{1/(1-\\alpha)} n$.'
        },
        {
          label: 'שלב 3 — איחוד חסם עליון ותחתון ל-$\\Theta(n\\log n)$:',
          options: [
            '$cn\\log_{1/\\alpha} n \\le T(n) \\le cn\\log_{1/(1-\\alpha)} n$, ומכיוון ששני בסיסי הלוג קבועים, $T(n) = \\Theta(n\\log n)$',
            'רק החסם העליון הוא $O(n\\log n)$ ואין חסם תחתון',
            '$T(n) = \\Theta(n \\cdot (1-\\alpha))$'
          ],
          answer: 0,
          explanation: 'עד הענף הקצר כל הרמות מלאות ($\\Omega(n\\log n)$), ועד הענף הארוך כל רמה תורמת לכל היותר $cn$ ($O(n\\log n)$).'
        }
      ]
    },
    workshops: [
      {
        id: 'm2-w1',
        title: 'פתרון נוסחאות נסיגה מאתגרות (3 טכניקות שונות)',
        points: 15,
        source: 'תרגול עומק 67109',
        prompt: `<p>מצאו חסם הדוק ($\\Theta$) עבור כל אחת מהנוסחאות הבאות ונמקו באמצעות השיטה המתאימה:</p>
          <ol>
            <li>$T(n) = 2T(n/4) + \\sqrt{n}$</li>
            <li>$T(n) = 2T(\\sqrt{n}) + \\log n$</li>
            <li>$T(n) = T(n-2) + n$</li>
          </ol>`,
        hints: [
          'סעיף 1: חשבו $n^{\\log_4 2} = n^{1/2} = \\sqrt{n}$ — איזה מקרה של משפט האב זה?',
          'סעיף 2: החלפת משתנים $n = 2^m$, $S(m) = T(2^m) = 2S(m/2) + m$.',
          'סעיף 3: פתיחה איטרטיבית: $n + (n-2) + (n-4) + \\dots$ — סדרה חשבונית עם $n/2$ איברים!'
        ],
        solutionHtml: `
          <ol>
            <li><strong>$T(n) = 2T(n/4) + \\sqrt{n}$:</strong> $a=2, b=4, c=\\frac{1}{2}$. מתקיים $\\log_4 2 = \\frac{1}{2} = c$. לפי מקרה 2 של משפט האב הפשוט: $T(n) = \\Theta(\\sqrt{n} \\log n)$.</li>
            <li><strong>$T(n) = 2T(\\sqrt{n}) + \\log n$:</strong> נציב $n = 2^m \\iff m = \\log_2 n$ ונגדיר $S(m) = T(2^m)$. נקבל $S(m) = 2S(m/2) + m$. לפי מקרה 2 של משפט האב ($a=2, b=2, c=1$): $S(m) = \\Theta(m \\log m)$. נחזיר $m = \\log n$: $T(n) = \\Theta(\\log n \\cdot \\log\\log n)$.</li>
            <li><strong>$T(n) = T(n-2) + n$:</strong> פתיחה איטרטיבית נותנת $T(n) = n + (n-2) + (n-4) + \\dots + T(1\\text{ או }2)$. יש $\\approx n/2$ איברים בסדרה חשבונית שסכומה $\\approx \\frac{n/2 \\cdot (n + 2)}{2} = \\Theta(n^2)$.</li>
          </ol>
        `,
        rubric: [
          { text: 'זיהוי $\\log_4 2 = 1/2$ ומקרה 2 בסעיף 1', pts: 5 },
          { text: 'הצבת $n=2^m$, הגדרת $S(m)$, פתרון וחזרה ל-$n$ בסעיף 2', pts: 5 },
          { text: 'פתיחה איטרטיבית וסכימת סדרה חשבונית בסעיף 3', pts: 5 }
        ],
        pitfalls: [
          'בסעיף 2: שכחה להחזיר את $m = \\log n$ בסוף הפתרון!',
          'בסעיף 1: בלבול בין $\\log_4 2 = 1/2$ לבין $\\log_2 4 = 2$.'
        ]
      }
    ]
  },

  /* ============================ MODULE 3 ============================ */
  {
    id: 'm3',
    num: 3,
    title: 'אלגוריתמי מיון, יציבות, חסמים תחתונים ו-QuickSelect',
    subtitle: 'כל 7 המיונים (קוד + סיבוכיות + הוכחות נכונות מלאות), היפוכים, עץ החלטות ו-QuickSelect',
    summaryPages: 'עמ׳ 5–7, 25–40 + השלמת מבחנים',
    examWeight: 'קריטי (חלק א׳ + חלק ב׳)',
    labId: 'sorting',
    sections: [
      {
        id: 'm3-s1',
        title: '1. טבלת המאסטר של כל 7 אלגוריתמי המיון',
        badge: 'עמ׳ 5 + 25 + יציבות ומקום',
        html: `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>אלגוריתם</th><th>מקרה טוב</th><th>מקרה ממוצע</th><th>מקרה גרוע</th><th>מקום עזר</th><th>יציב?</th><th>מבוסס השוואות?</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Bubble Sort</strong> (ללא עצירה מוקדמת)</td><td>$\\Theta(n^2)$</td><td>$\\Theta(n^2)$</td><td>$\\Theta(n^2)$</td><td>$O(1)$</td><td>כן</td><td>כן</td></tr>
                <tr><td><strong>Insertion Sort</strong></td><td>$\\Theta(n)$</td><td>$\\Theta(n^2)$</td><td>$\\Theta(n^2)$</td><td>$O(1)$</td><td>כן</td><td>כן</td></tr>
                <tr><td><strong>Merge Sort</strong></td><td>$\\Theta(n\\log n)$</td><td>$\\Theta(n\\log n)$</td><td>$\\Theta(n\\log n)$</td><td>$O(n)$</td><td>כן (אם <code>&lt;=</code>)</td><td>כן</td></tr>
                <tr><td><strong>Quick Sort</strong></td><td>$\\Theta(n\\log n)$</td><td>$\\Theta(n\\log n)$</td><td>$\\Theta(n^2)$</td><td>$O(\\log n)$ עד $O(n)$</td><td>לא (בגרסת in-place); כן בגרסת $L,E,G$</td><td>כן</td></tr>
                <tr><td><strong>Heap Sort</strong></td><td>$O(n\\log n)$*</td><td>$O(n\\log n)$</td><td>$O(n\\log n)$</td><td>$O(1)$</td><td><strong>לא!</strong></td><td>כן</td></tr>
                <tr><td><strong>Counting Sort</strong></td><td>$\\Theta(n+k)$</td><td>$\\Theta(n+k)$</td><td>$\\Theta(n+k)$</td><td>$\\Theta(n+k)$</td><td>כן (סריקה מהסוף!)</td><td>לא</td></tr>
                <tr><td><strong>Radix Sort</strong></td><td>$\\Theta(d(n+k))$</td><td>$\\Theta(d(n+k))$</td><td>$\\Theta(d(n+k))$</td><td>$\\Theta(n+k)$</td><td>כן</td><td>לא</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout exam">
            <div class="callout-title">🔥 למה בטבלה ל-Heap Sort כתוב $O(n\\log n)$ ולא $\\Theta(n\\log n)$?!</div>
            <p>שאלה אמיתית ממועד ב׳ סמסטר ב׳ תשפ״ה (חלק ב׳ שאלה 1א): עבור המערך $A = [1, 1, \\dots, 1]$ שבו כל האיברים שווים:</p>
            <ul>
              <li><strong>Merge Sort</strong> עדיין רץ ב-$\\Theta(n\\log n)$ (תמיד מפצל לשניים וממזג, ללא תלות בערכים). והוא <strong>יציב</strong> (בזכות התנאי <code>A[i] &lt;= B[j]</code> שלוקח קודם מהחצי השמאלי).</li>
              <li><strong>Heap Sort</strong> רץ על $A = [1,\\dots,1]$ ב-<strong>$\\Theta(n)$ בלבד!</strong> מדוע? כי בכל קריאה ל-<code>max_heapify</code>, התנאי <code>A[l] &gt; A[largest]</code> הוא <code>False</code> (האיברים שווים!), ולכן <code>max_heapify</code> עוצר מיד ב-$O(1)$! וכך $n-1$ איטרציות עולות $\\Theta(n)$.</li>
              <li><strong>חוסר יציבות של Heap Sort (דוגמה נגדית):</strong> על $A = [1_a, 1_b, 1_c]$ (או $[2_a, 2_b, 1]$): באיטרציה הראשונה מחליפים את $A[1]$ ($1_a$) עם האיבר האחרון $A[3]$ ($1_c$), כך ש-$1_a$ נשלח לסוף המערך <strong>אחרי</strong> $1_b$ — היציבות נשברה!</li>
            </ul>
          </div>
        `
      },
      {
        id: 'm3-s2',
        title: '2. אלגוריתמי המיון הריבועיים: Bubble Sort ו-Insertion Sort (+ היפוכים!)',
        badge: 'עמ׳ 27–30',
        html: `
          <h3>Bubble Sort (מיון בועות)</h3>
          <pre class="code-block">def bubble(A[1..m]):
    for i = 1 to m - 1:
        if A[i] > A[i+1]:
            swap(A[i], A[i+1])

def bubble_sort(A[1..n]):
    for j = 1 to n - 1:
        bubble(A[1 .. n - j + 1])</pre>
          <p><strong>ניתוח סיבוכיות:</strong> $T(n) = T(n-1) + \\Theta(n) \\implies \\Theta(n^2)$ בכל המקרים (ללא עצירה מוקדמת).</p>
          <div class="callout proof">
            <div class="callout-title">✅ הוכחת נכונות (עמ׳ 28)</div>
            <p><strong>למה (באינדוקציה על $i$):</strong> לאחר איטרציה $i$ של <code>bubble</code> על $A[1..m]$, האיבר $A[i+1]$ מקסימלי ב-$A[1..i+1]$. לכן בסיום $A[m] = \\max(A[1..m])$.</p>
            <p><strong>שמורת לולאה ל-<code>bubble_sort</code>:</strong> לפני איטרציה $j$, תת-המערך $A[n-j+2..n]$ ממוין בסדר עולה וכל איבריו $\\ge$ מכל איברי $A[1..n-j+1]$.</p>
            <ul>
              <li><strong>אתחול ($j=1$):</strong> $A[n+1..n]$ ריק — מתקיים באופן ריק.</li>
              <li><strong>שימור:</strong> <code>bubble</code> מעביר את המקסימום של $A[1..n-j+1]$ לתא $A[n-j+1]$; מאחר שכל איברי $A[n-j+2..n]$ גדולים או שווים לו, $A[n-j+1..n]$ ממוין וגדול/שווה מ-$A[1..n-j]$.</li>
              <li><strong>סיום ($j=n$):</strong> $A[2..n]$ ממוין וגדול/שווה מ-$A[1]$ $\\implies$ כל $A[1..n]$ ממוין.</li>
            </ul>
          </div>

          <h3>Insertion Sort (מיון הכנסה) והקשר למספר ההיפוכים (Inversions)</h3>
          <pre class="code-block">def insertion_sort(A[1..n]):
    for j = 2 to n:
        key = A[j]
        i = j - 1
        while i > 0 and A[i] > key:
            A[i + 1] = A[i]
            i = i - 1
        A[i + 1] = key</pre>
          <div class="callout proof">
            <div class="callout-title">✅ הוכחת נכונות בשמורת לולאה (עמ׳ 30)</div>
            <p><strong>שמורה:</strong> בתחילת איטרציה $j$, תת-המערך $A[1..j-1]$ מכיל את האיברים המקוריים מתאים $1..j-1$ כשהם ממוינים בסדר עולה.</p>
            <ul>
              <li><strong>אתחול ($j=2$):</strong> $A[1..1]$ בעל איבר יחיד — ממוין טריוויאלית.</li>
              <li><strong>שימור:</strong> לולאת ה-<code>while</code> מזיזה ימינה את כל האיברים הגדולים מ-<code>key</code> עד ש-$A[i] \\le key$ או $i=0$, ומציבה את <code>key</code> ב-$A[i+1]$ — כך $A[1..j]$ ממוין בלי לאבד אף איבר.</li>
              <li><strong>סיום ($j=n+1$):</strong> $A[1..n]$ מכיל את כל איברי המערך המקורי ממוינים.</li>
            </ul>
          </div>
          <div class="callout exam">
            <div class="callout-title">🔥 טריק מבחן (מועד ב׳ תשפ״ה חלק ב׳ שאלה 1ג!): Insertion Sort ו-Inversions</div>
            <p>זוג $(i, j)$ עם $i < j$ ו-$A[i] > A[j]$ נקרא <strong>היפוך (Inversion)</strong>. ב-<code>insertion_sort</code>, מספר הפעמים שלולאת ה-<code>while</code> הפנימית מתבצעת עבור $j$ שווה <strong>בדיוק למספר האיברים משמאל ל-$j$ שגדולים מ-$A[j]$</strong>! לכן סך כל ההזזות בכל האלגוריתם שווה בדיוק למספר ההיפוכים $I$ במערך, וזמן הריצה של Insertion Sort הוא:</p>
            $$T(n) = \\Theta(n + I)$$
            <p>מסקנה מיידית למבחן: אם במערך יש מספר קבוע $c$ (או $O(n)$) של היפוכים — <strong>Insertion Sort ממיין אותו בזמן ליניארי $\\Theta(n)$!</strong></p>
          </div>
        `
      },
      {
        id: 'm3-s3',
        title: '3. Merge Sort (כולל ספירת היפוכים), Quick Sort ו-Heap Sort',
        badge: 'עמ׳ 31–36',
        html: `
          <h3>Merge Sort (מיון מיזוג)</h3>
          <pre class="code-block">def merge_sort(A[1..n]):
    if n > 1:
        L = merge_sort(A[1 .. floor(n/2)])
        R = merge_sort(A[floor(n/2)+1 .. n])
        return merge(L, R)</pre>
          <p><strong>סיבוכיות:</strong> $T(n) = 2T(n/2) + \\Theta(n) \\implies \\Theta(n \\log n)$ בכל המקרים.</p>
          <p><strong>הוכחת נכונות (עמ׳ 32):</strong> (1) שמורת לולאה ב-<code>merge</code>: בתחילת כל איטרציה, <code>TempArr[1..k-1]</code> מכיל את $k-1$ האיברים הקטנים ביותר מ-$A,B$ ממוינים, ו-$A[i], B[j]$ הם הקטנים ביותר שטרם הועתקו. (2) אינדוקציה שלמה על גודל המערך $n \\ge 1$: בסיס $n=1$ ממוין; צעד: שני החצאים בגודל $< n$, לפי הנחת האינדוקציה הם מוחזרים ממוינים, ונכונות <code>merge</code> מבטיחה מערך שלם ממוין.</p>
          <div class="callout tip">
            <div class="callout-title">💎 ספירת היפוכים ב-$\\Theta(n\\log n)$ (מועד ב׳ תשפ״ה חלק ב׳ שאלה 1ב)</div>
            במהלך <code>merge(L, R)</code>, בכל פעם שמתקיים $R[j] < L[i]$ (איבר מהחצי הימני קטן מאיבר בחצי השמאלי), הוא קטן מ-<strong>כל האיברים הנותרים ב-$L$</strong> (כי $L$ ממוין!), כלומר מוסיפים למונה בדיוק <code>len(L) - i + 1</code> היפוכים! סך ההיפוכים = היפוכים ב-$L$ + היפוכים ב-$R$ + היפוכים חוצים במיזוג.
          </div>

          <h3>Quick Sort (מיון מהיר — פיצול 3-דרכי $L, E, G$)</h3>
          <pre class="code-block">def partition(A[1..n], p):
    L, E, G = [], [], []
    for i = 1 to n:
        if A[i] < p: append A[i] to L
        else if A[i] == p: append A[i] to E
        else: append A[i] to G
    return L, E, G

def quick_sort(A[1..n]):
    if n <= 1: return A
    choose pivot p from A
    L, E, G = partition(A, p)
    return quick_sort(L) + E + quick_sort(G)</pre>
          <p><strong>ניתוח:</strong> $T(n) = T(m-1) + T(n-m) + \\Theta(n)$. במקרה הגרוע (ציר קיצוני): $T(n) = T(n-1) + \\Theta(n) = \\Theta(n^2)$. בבחירה אקראית (תוחלת) או חלוקה מאוזנת: $\\Theta(n\\log n)$.</p>
          <p><strong>הוכחת נכונות (עמ׳ 34):</strong> <code>partition</code> משבץ כל איבר בדיוק פעם אחת כך ש-$|L|+|E|+|G|=n$ ו-$|E|\\ge 1$ (כי $p\\in A$), ולכן $|L| \\le n-1 < n$ ו-$|G| \\le n-1 < n$. באינדוקציה שלמה על $n \\ge 0$: בסיס $n\\le 1$ טריוויאלי; צעד: לפי הנחת האינדוקציה $L, G$ חוזרים ממוינים, וכל איבר ב-$L < p = E < G$, לכן השרשור <code>quick_sort(L) + E + quick_sort(G)</code> ממוין!</p>

          <h3>Heap Sort (מיון ערימה — עמ׳ 35–36)</h3>
          <pre class="code-block">def heap_sort(A[1..n]):
    build_max_heap(A)          # O(n)
    heap_size = n
    for i = n down to 2:       # n-1 iterations
        swap(A[1], A[i])       # Max goes to final spot
        heap_size = heap_size - 1
        max_heapify(A, 1, heap_size)  # O(log n)</pre>
          <p><strong>שמורת הלולאה של <code>heap_sort</code> (עמ׳ 36):</strong> בתחילת איטרציה $i$, תת-המערך $A[1..i]$ הוא ערימת מקסימום המכילה את $i$ האיברים הקטנים ביותר במערך, ו-$A[i+1..n]$ מכיל את $n-i$ האיברים הגדולים ביותר ממוינים בסדר עולה.</p>
        `
      },
      {
        id: 'm3-s4',
        title: '4. מיונים בזמן ליניארי: Counting Sort ו-Radix Sort',
        badge: 'עמ׳ 37–40',
        html: `
          <h3>Counting Sort (מיון מנייה — שלמים בטווח $0..k$)</h3>
          <pre class="code-block">func CountingSort(A[1..n], k):
    let B[1..n], C[0..k] be new arrays
    for i = 0 to k: C[i] = 0
    for j = 1 to n: C[A[j]] = C[A[j]] + 1           # Frequencies
    for i = 1 to k: C[i] = C[i] + C[i - 1]          # Prefix sums
    for j = n down to 1:                            # BACKWARDS for stability!
        B[C[A[j]]] = A[j]
        C[A[j]] = C[A[j]] - 1
    return B</pre>
          <p><strong>סיבוכיות:</strong> $\\Theta(n + k)$ זמן ומקום (שתי לולאות על $k+1$, שתי לולאות על $n$). כאשר $k = O(n)$ מקבלים $\\Theta(n)$!</p>
          <p><strong>הוכחת נכונות ויציבות (עמ׳ 38):</strong> (1) אחרי לולאה 2, $C[v]$ = מספר מופעי $v$ ב-$A$. (2) אחרי לולאה 3, $C[v]$ = מספר האיברים $\\le v$, לכן בלוק הערך $v$ ב-$B$ הוא התאים $C[v-1]+1 .. C[v]$. (3) בלולאה 4 הסורקת מ-$n$ ל-$1$: $C[v]$ מצביע על המקום הפנוי <em>הימני ביותר</em> בבלוק של $v$, וכך איבר שמופיע מאוחר יותר ב-$A$ משובץ מימין לאיברים שווים לו $\\implies$ <strong>יציבות מלאה!</strong></p>

          <h3>Radix Sort (מיון בסיס — מספרים בעלי $d$ ספרות בבסיס $k$)</h3>
          <pre class="code-block">func RadixSort(A, d):
    for i = 1 to d:             # From LSD (units) to MSD!
        A = CountingSortByDigit(A, i, k)
    return A</pre>
          <p><strong>סיבוכיות:</strong> $\\Theta(d \\cdot (n + k))$. אם ממיינים מספרים בטווח $0 .. n^c - 1$ בבסיס $k = n$, אז $d = c$ (קבוע!) ולכן Radix Sort רץ בזמן <strong>$\\Theta(n)$</strong>!</p>
          <p><strong>הוכחת נכונות (עמ׳ 40):</strong> שמורת לולאה — בתחילת איטרציה $i$, המערך ממוין לפי $i-1$ הספרות הימניות ביותר. בשימור: אם הספרה ה-$i$ של $x$ קטנה משל $y$, מיון המנייה ממקם את $x$ לפני $y$. אם הן שוות — <strong>בזכות היציבות</strong> של <code>CountingSortByDigit</code>, נשמר הסדר מהאיטרציה הקודמת (לפי $i-1$ הספרות הימניות)!</p>
        `
      },
      {
        id: 'm3-s5',
        title: '5. השלמה קריטית למבחן: חסם תחתון בעץ החלטות ו-QuickSelect',
        badge: 'מופיע במבחני תשפ״ה!',
        html: `
          <div class="callout theorem">
            <div class="callout-title">🌳 חסם תחתון למיון מבוסס השוואות: $\\Omega(n \\log n)$</div>
            <p>כל אלגוריתם מיון דטרמיניסטי מבוסס השוואות (כמו Merge/Quick/Heap/Insertion) ניתן לייצג כ<strong>עץ החלטות בינארי</strong>:</p>
            <ul>
              <li>כל צומת פנימי = השוואה בין שני איברים ($A[i] \\le A[j]$? כן/לא).</li>
              <li>כל עלה = תמורה (פלט ממוין אפשרי). מאחר שיש $n!$ תמורות שונות שיכולות להתקבל, מספר העלים $L \\ge n!$.</li>
              <li>גובה העץ $h$ = מספר ההשוואות במקרה הגרוע. בעץ בינארי בגובה $h$ יש לכל היותר $2^h$ עלים.</li>
              <li>לכן $2^h \\ge L \\ge n! \\implies h \\ge \\log_2(n!) = \\Omega(n \\log n)$!</li>
            </ul>
            <p><strong>איך משתמשים בזה במבחן (סמסטר א׳ שאלה 6א & סמסטר ב׳ מועד א׳ חלק ב׳ שאלה 3ג)?</strong></p>
            <ul>
              <li><em>רדוקציה ממיון:</em> אם <code>max_heapify</code> היה רץ בזמן $o(\\log n)$ (למשל $O(\\log(\\log(n)^2)^2)$), אז <code>heap_sort</code> (שמבוסס השוואות בלבד!) היה ממיין ב-$O(n) + n \\cdot o(\\log n) = o(n\\log n)$ — סתירה לחסם התחתון $\\Omega(n\\log n)$!</li>
              <li><em>עץ החלטות טרינארי (3 ענפים: $<, =, >$):</em> בבעיית מציאת אינדקס $A[i]=i$ במערך ממוין, יש $n+1$ תשובות אפשריות (אינדקסים $1..n$ או "לא קיים"). בעץ החלטות שבו לכל צומת לכל היותר 3 בנים, $3^h \\ge n+1 \\implies h \\ge \\log_3(n+1) = \\Omega(\\log n)$, ולכן אי אפשר לפתור ב-$O(\\log\\log n)$!</li>
            </ul>
          </div>

          <div class="callout theorem">
            <div class="callout-title">🎯 QuickSelect (בחירת האיבר ה-$k$ בקוטנו)</div>
            <p>נתון מערך $A$ בגודל $n$ ומספר $1 \\le k \\le n$. רוצים למצוא את האיבר ה-$k$ בקוטנו (למשל חציון, או ה-$\\frac{n}{\\log n}$ הקטנים ביותר).</p>
            <pre class="code-block">def QuickSelect(A, k):
    if |A| == 1: return A[1]
    choose pivot p uniformly at random from A
    L, E, G = partition(A, p)
    if k <= |L|: return QuickSelect(L, k)
    else if k <= |L| + |E|: return p
    else: return QuickSelect(G, k - |L| - |E|)</pre>
            <ul>
              <li><strong>זמן ריצה בתוחלת: $\\Theta(n)$!</strong> (אינטואיציה: בסיכוי $1/2$ הציר נופל ברבעים האמצעיים ומקטין את המערך ל-$\\le \\frac{3}{4}n$, ולכן $E[T(n)] \\le E[T(3n/4)] + O(n) = O(n)$).</li>
              <li><strong>זמן ריצה במקרה הגרוע: $\\Theta(n^2)$!</strong> (שאלה 5 מסמסטר א׳ תשפ״ה!): אם המערך בעל איברים שונים (למשל $[1,2,\\dots,n]$) ו-$k=1$ (או כל $k$), ובהגרלה האקראית נבחר בכל שלב הציר הגדול ביותר (או הקטן ביותר מ-$k$): $n, n-1, n-2, \\dots, 2$, אז כל קריאה מקטינה את המערך ב-1 בלבד $\\implies n + (n-1) + \\dots + 1 = \\Omega(n^2)$!</li>
              <li><strong>טיפ למבחן (סמסטר ב׳ מועד א׳ שאלה 2):</strong> כדי להחזיר את $m = \\frac{n}{\\log n}$ האיברים הקטנים ביותר <em>בזמן $O(n)$ בתוחלת</em> (גם ממוינים!): מוצאים את ה-$m$-י בקוטנו בעזרת <code>QuickSelect(A, m)</code> ב-$O(n)$ בתוחלת, סורקים ומלקטים את $m$ הקטנים ביותר ב-$O(n)$ (תוך טיפול בכפילויות!). ואם גם צריך למיין אותם: $\\frac{n}{\\log n} \\cdot \\log(\\frac{n}{\\log n}) = O(n)$!</li>
            </ul>
          </div>
        `
      }
    ],
    quizzes: [
      {
        id: 'm3-q1',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'מהו החסם ההדוק ($\\Theta$) על זמן הריצה של Heap Sort על המערך $A = [1, 1, \\dots, 1]$ באורך $n$?',
        options: [
          '$\\Theta(n \\log n)$',
          '$\\Theta(n)$',
          '$\\Theta(n^2)$',
          '$\\Theta(\\log n)$'
        ],
        answer: 1,
        explanation: 'כשכל האיברים שווים, <code>max_heapify</code> לעולם אינו מבצע החלפה (כי התנאי הוא גדול ממש <code>&gt;</code>) ועוצר ב-$O(1)$ בכל קריאה. לכן <code>build_max_heap</code> + $n-1$ איטרציות רצים ב-$\\Theta(n)$!'
      },
      {
        id: 'm3-q2',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'ב-Counting Sort, מה יקרה אם נסרוק את הלולאה הרביעית (לולאת השיבוץ) מ-$j=1$ עד $n$ במקום מ-$n$ עד $1$?',
        options: [
          'המערך המוחזר לא יהיה ממוין כלל',
          'זמן הריצה יהפוך ל-$\\Theta(n^2)$',
          'המערך יהיה ממוין, אך המיון יאבד את תכונת היציבות (ובכך ישבור את Radix Sort!)',
          'לא יקרה שום שינוי'
        ],
        answer: 2,
        explanation: 'מאחר ש-$C[v]$ מצביע על הקצה הימני של הבלוק ויורד ב-1 בכל שיבוץ, סריקה משמאל לימין תשים את האיבר הראשון דווקא בסוף הבלוק, מה שהופך את סדר האיברים השווים ושובר יציבות.'
      },
      {
        id: 'm3-q3',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'נתון מערך של $n$ מספרים שלמים שונים עם לכל היותר $c$ היפוכים ($c$ קבוע). איזה אלגוריתם ימיין אותו בזמן ליניארי $\\Theta(n)$ במקרה הגרוע?',
        options: [
          'Merge Sort',
          'Insertion Sort',
          'Quick Sort דטרמיניסטי עם ציר ראשון',
          'Counting Sort (ללא הגבלת טווח ערכים)'
        ],
        answer: 1,
        explanation: 'זמן הריצה של Insertion Sort הוא $\\Theta(n + I)$ כאשר $I$ הוא מספר ההיפוכים. מאחר ש-$I = c = O(1)$, מתקבל $\\Theta(n)$! (שאלה 1ג מחלק ב׳ מועד ב׳ תשפ״ה).'
      },
      {
        id: 'm3-q4',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'מדוע לא ייתכן אלגוריתם מבוסס השוואות ל-<code>max_heapify</code> שרץ בזמן $O(\\log(\\log(n)^2)^2)$?',
        options: [
          'כי עומק ערימה בינארית הוא לפחות $\\lfloor\\log_2 n\\rfloor$ וחייבים לגעת בעלה',
          'כי אם היה כזה, <code>heap_sort</code> היה ממיין כל מערך מבוסס השוואות בזמן $o(n\\log n)$, בסתירה לחסם התחתון $\\Omega(n\\log n)$',
          'כי מערך ערימה דורש $O(n^2)$ השוואות',
          'דווקא ייתכן אם הערימה כמעט ממוינת'
        ],
        answer: 1,
        explanation: 'זו בדיוק שאלה 6א מסמסטר א׳ תשפ״ה! מאחר ש-$\\log(\\log(n)^2)^2 = (2\\log\\log n)^2 = o(\\log n)$, הרצת <code>heap_sort</code> הייתה לוקחת $O(n) + n \\cdot o(\\log n) = o(n\\log n)$, סתירה לחסם התחתון של מיון השוואות.'
      },
      {
        id: 'm3-q5',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'כמה היפוכים יש במערך $A = [6, 4, 5, 1]$?',
        options: ['3', '4', '5', '6'],
        answer: 2,
        explanation: 'הזוגות ההפוכים: $(6,4), (6,5), (6,1), (4,1), (5,1)$ — סה״כ 5 היפוכים.'
      },
      {
        id: 'm3-q6',
        type: 'mcq',
        difficulty: 'קשה',
        question: 'רוצים למיין $n$ מספרים שלמים בתחום $[0, n^3 - 1]$ בזמן גרוע $O(n)$. מהי הדרך הנכונה?',
        options: [
          'Counting Sort ישירות עם $k = n^3$',
          'Radix Sort בבסיס $n$ (אזי $d = 3$ ספרות, וכל מעבר הוא $\\Theta(n+n) = \\Theta(n)$)',
          'Merge Sort',
          'אי אפשר בגלל חסם $\\Omega(n\\log n)$'
        ],
        answer: 1,
        explanation: 'בייצוג בבסיס $n$, כל מספר עד $n^3-1$ הוא בעל $d = 3$ ספרות בלבד. Radix Sort מריץ 3 פעמים Counting Sort עם $k=n$, סה״כ $\\Theta(3(n+n)) = \\Theta(n)$!'
      }
    ],
    proofBuilder: {
      id: 'm3-pb1',
      title: 'הוכחת נכונות Radix Sort (שמורת לולאה, עמ׳ 40)',
      prompt: 'השלימו את שלבי ההוכחה לנכונות <code>RadixSort(A, d)</code> המשתמש ב-<code>CountingSortByDigit</code>:',
      steps: [
        {
          label: 'שלב 1 — ניסוח שמורת הלולאה בתחילת איטרציה $i$:',
          options: [
            'המערך $A$ ממוין בסדר עולה לפי $i-1$ הספרות הימניות ביותר של כל מספר',
            'המערך $A$ ממוין לפי $i$ הספרות השמאליות ביותר',
            'האיברים $A[1..i]$ נמצאים במקומם הסופי'
          ],
          answer: 0,
          explanation: 'Radix Sort עובר מהספרה הפחות משמעותית (ימין) למשמעותית ביותר (שמאל).'
        },
        {
          label: 'שלב 2 — צעד השימור כאשר לשני מספרים $x, y$ הספרה ה-$i$ שווה:',
          options: [
            'בזכות היציבות של Counting Sort, נשמר הסדר היחסי ביניהם מהאיטרציה הקודמת — שכבר ממוין לפי $i-1$ הספרות הימניות',
            'Counting Sort משווה את כל הספרות הקודמות כדי להכריע ביניהם',
            'הסדר ביניהם לא משנה כי הספרה ה-$i$ שווה'
          ],
          answer: 0,
          explanation: 'יציבות המיון הפנימי היא תנאי הכרחי ומספיק לשימור הסדר של $i-1$ הספרות הימניות!'
        },
        {
          label: 'שלב 3 — סיום הלולאה ($i = d + 1$):',
          options: [
            'מהשמורה נובע ש-$A$ ממוין לפי כל $d$ הספרות של המספרים, ולכן ממוין במלואו',
            'נדרש מעבר נוסף של Insertion Sort בסוף',
            'רק הספרה השמאלית ביותר ממוינת'
          ],
          answer: 0,
          explanation: 'הצבת $i = d+1$ בשמורה נותנת מיון לפי $d$ הספרות הימניות = המספר כולו.'
        }
      ]
    },
    workshops: [
      {
        id: 'm3-w1',
        title: 'מיון מערך מובנה ל-$k$ קבוצות בגדלים $2^i$ ב-$O(n)$ בתוחלת',
        points: 12,
        source: 'מועד ב׳ סמסטר ב׳ תשפ״ה — חלק ב׳ שאלה 3ג',
        prompt: `<p>יהי $A$ מערך המכיל $n = 2^k - 1$ מספרים ($k \\in \\mathbb{N}$). ידוע שניתן לחלק את המספרים ל-$k$ קבוצות כך שבקבוצה ה-$i$ ($0 \\le i \\le k-1$) יש בדיוק $q_i = 2^i$ איברים, וכל איברי קבוצה מקבלים <strong>אותו ערך או אחד משני ערכים</strong> (ואין ערכים משותפים בין קבוצות שונות).</p>
          <p>תארו אלגוריתם הממיין את $A$ בזמן ריצה <strong>$O(n)$ בתוחלת</strong> ונמקו את נכונות זמן הריצה.</p>`,
        hints: [
          'כמה ערכים שונים (ייחודיים) יש בכל המערך $A$ לכל היותר?',
          'יש $k = \\log_2(n+1)$ קבוצות, ובכל קבוצה לכל היותר 2 ערכים שונים — לכן סה״כ לכל היותר $2k = O(\\log n)$ ערכים שונים!',
          'השתמשו בטבלת גיבוב כדי לספור מופעים של כל ערך ייחודי ב-$O(n)$ בתוחלת, מיינו רק את המפתחות הייחודיים ב-$O(k\\log k) = O(\\log n \\log\\log n) = o(n)$, ופלטו כל ערך כמספר מופעיו!'
        ],
        solutionHtml: `
          <p><strong>אבחנת מפתח:</strong> מאחר ש-$n = 2^k - 1$, מתקיים $k = \\log_2(n+1)$. בכל אחת מ-$k$ הקבוצות יש לכל היותר 2 ערכים שונים, ולכן בכל המערך יש לכל היותר $U \\le 2k = 2\\log_2(n+1) = O(\\log n)$ ערכים ייחודיים!</p>
          <pre class="code-block">def SortStructured(A[1..n]):
    H = empty HashTable (universal hashing, size m = n)
    unique_keys = []
    for x in A:
        if x not in H:
            H[x] = 1
            append x to unique_keys
        else:
            H[x] = H[x] + 1
    MergeSort(unique_keys)
    result = []
    for x in unique_keys:
        append x to result H[x] times
    return result</pre>
          <p><strong>ניתוח זמן ריצה בתוחלת:</strong></p>
          <ul>
            <li>לולאת המנייה בטבלת הגיבוב (עם משפחה אוניברסלית ומקדם עומס $\\alpha \\le 1$): $n$ פעולות חיפוש/הכנסה ב-$O(1)$ בתוחלת כ״א $\\implies O(n)$ בתוחלת.</li>
            <li>מיון <code>unique_keys</code> (בגודל $U \\le 2\\log_2(n+1)$) ב-MergeSort: $O(U\\log U) = O(\\log n \\cdot \\log\\log n) = o(n)$.</li>
            <li>שחזור המערך: סכום $H[x]$ על כל המפתחות הוא בדיוק $n$, ולכן $\\Theta(n)$.</li>
          </ul>
          <p><strong>סה״כ:</strong> $O(n)$ בתוחלת! (אגב, אפילו עץ AVL על הערכים הייחודיים היה נותן $O(n \\log\\log n)$, אבל הגיבוב נותן $O(n)$ מדויק בתוחלת!)</p>
        `,
        rubric: [
          { text: 'חישוב מספר הערכים הייחודיים: $\\le 2k = O(\\log n)$', pts: 4 },
          { text: 'שימוש בטבלת גיבוב למניית מופעים ב-$O(n)$ בתוחלת', pts: 4 },
          { text: 'מיון המפתחות הייחודיים ב-$O(\\log n \\log\\log n) = O(n)$ ושחזור הפלט ב-$O(n)$', pts: 4 }
        ],
        pitfalls: [
          'ניסיון להשתמש ב-Counting Sort — אסור! אין חסם על גודל הערכים עצמם (רק על כמות הערכים השונים).',
          'שימוש בעץ AVL לכל איבר — זה ייתן $O(n \\log\\log n)$ ולא $O(n)$!'
        ]
      }
    ]
  },

  /* ============================ MODULE 4 ============================ */
  {
    id: 'm4',
    num: 4,
    title: 'הסתברות, משתנים מציינים ואלגוריתמים אקראיים',
    subtitle: 'מרחב הסתברות, הסתברות מותנית ושלמה, תוחלת, ליניאריות, נוסחת הזנב, מרקוב ומציינים',
    summaryPages: 'עמ׳ 8–9, 56 + דף נוסחאות',
    examWeight: 'בסיס לגיבוב, QuickSort ו-QuickSelect',
    labId: null,
    sections: [
      {
        id: 'm4-s1',
        title: '1. מרחב הסתברות, מאורעות ותכונות יסוד (עמ׳ 8)',
        badge: 'כיסוי 100%',
        html: `
          <ul>
            <li><strong>מרחב הסתברות:</strong> זוג $\\langle \\Omega, P \\rangle$ כאשר $\\Omega$ הוא מרחב המדגם (כל התוצאות האפשריות) ו-$P : 2^\\Omega \\to [0,1]$ פונקציית הסתברות.</li>
            <li><strong>מאורע:</strong> תת-קבוצה $A \\subseteq \\Omega$. אוסף כל המאורעות $2^\\Omega$ הוא בגודל $2^{|\\Omega|}$. מאורע עם איבר אחד הוא <strong>מאורע אטומי</strong>.</li>
            <li><strong>מאורעות זרים:</strong> $A \\cap B = \\emptyset$.</li>
            <li><strong>נרמול ופירוק לאטומיים:</strong> $\\sum_{\\omega \\in \\Omega} P(\\{\\omega\\}) = 1$, ולכל $A \\subseteq \\Omega$: $P(A) = \\sum_{\\omega \\in A} P(\\{\\omega\\})$.</li>
          </ul>
          <div class="callout theorem">
            <div class="callout-title">📘 6 תכונות ההסתברות (עמ׳ 8)</div>
            <ol>
              <li>$P(\\emptyset) = 0$.</li>
              <li><strong>אדיטיביות:</strong> למאורעות זרים $\\{A_1, \\dots, A_n\\}$ מתקיים $P\\left(\\bigcup_{i=1}^n A_i\\right) = \\sum_{i=1}^n P(A_i)$.</li>
              <li><strong>מונוטוניות:</strong> $A \\subseteq B \\implies P(A) \\le P(B)$.</li>
              <li>$P(A) \\le 1$ לכל מאורע $A$.</li>
              <li><strong>מאורע משלים:</strong> $P(A) + P(A^C) = 1$ (כאשר $A^C = \\Omega \\setminus A$).</li>
              <li><strong>תת-אדיטיביות (Union Bound):</strong> $P(A \\cup B) \\le P(A) + P(B)$ (שימושי מאוד להוכחת חסם עליון על הסתברות כישלון!).</li>
            </ol>
          </div>
          <h3>הסתברות מותנית, נוסחת ההסתברות השלמה ואי-תלות</h3>
          <ul>
            <li><strong>הסתברות מותנית</strong> (עבור $P(B)>0$): $P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$.</li>
            <li><strong>נוסחת ההסתברות השלמה:</strong> אם $\\{A_1, \\dots, A_n\\}$ מאורעות זרים עם $P(A_i)>0$ שאיחודם $\\Omega$, אז:
            $$P(B) = \\sum_{i=1}^n P(B \\mid A_i) \\cdot P(A_i)$$</li>
            <li><strong>אי-תלות:</strong> $A, B$ בלתי תלויים אמ״מ $P(A \\cap B) = P(A) \\cdot P(B)$ (שקול ל-$P(A \\mid B) = P(A)$).</li>
          </ul>
        `
      },
      {
        id: 'm4-s2',
        title: '2. משתנים מקריים, תוחלת, נוסחת הזנב ואי-שוויון מרקוב (עמ׳ 9)',
        badge: 'קריטי למבחן',
        html: `
          <p><strong>משתנה מקרי:</strong> פונקציה $X : \\Omega \\to \\mathbb{R}$. <strong>תוחלת:</strong></p>
          $$\\mathbb{E}[X] = \\sum_{\\omega \\in \\Omega} X(\\omega) \\cdot P(\\omega) = \\sum_{x \\in \\mathrm{Im}(X)} x \\cdot P(X = x)$$
          <div class="callout theorem">
            <div class="callout-title">📘 4 תכונות התוחלת (עמ׳ 9)</div>
            <ol>
              <li><strong>מונוטוניות:</strong> אם $X \\le Y$ אז $\\mathbb{E}[X] \\le \\mathbb{E}[Y]$.</li>
              <li><strong>ליניאריות התוחלת (הכלי החזק ביותר בקורס!):</strong> $\\mathbb{E}[aX + bY] = a\\mathbb{E}[X] + b\\mathbb{E}[Y]$ — <strong>תקפה תמיד, גם כאשר $X, Y$ תלויים זה בזה!</strong></li>
              <li><strong>מכפלת בלתי-תלויים:</strong> אם $X, Y$ בלתי תלויים אז $\\mathbb{E}[X \\cdot Y] = \\mathbb{E}[X] \\cdot \\mathbb{E}[Y]$.</li>
              <li><strong>נוסחת הזנב:</strong> עבור $X$ שמקבל ערכים ב-$\\mathbb{N} \\cup \\{0\\}$ מתקיים $\\mathbb{E}[X] = \\sum_{k=1}^\\infty P(X \\ge k)$.</li>
            </ol>
          </div>

          <div class="callout theorem">
            <div class="callout-title">📘 אי-שוויון מרקוב (Markov's Inequality — מופיע בדף הנוסחאות)</div>
            <p>לכל משתנה מקרי <strong>אי-שלילי</strong> $X \\ge 0$ ולכל $a > 0$:</p>
            $$P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}$$
            <p>ובצורה השימושית עבור $a = c \\cdot \\mathbb{E}[X]$ ($c > 0$): $P(X \\ge c \\cdot \\mathbb{E}[X]) \\le \\frac{1}{c}$.</p>
            <p><strong>שימוש אלגוריתמי (עמ׳ 9):</strong> אם תוחלת זמן הריצה של אלגוריתם אקראי היא $\\mathbb{E}[T] \\le n$, אז ההסתברות שהוא יחרוג פי 10 מהתוחלת קטנה מעשירית: $P(T \\ge 10n) \\le \\frac{\\mathbb{E}[T]}{10n} \\le \\frac{1}{10}$. (ובגיבוב מושלם: אם $\\mathbb{E}[\\text{collisions}] < \\frac{1}{2}$, לפי מרקוב $P(\\text{collisions} \\ge 1) < \\frac{1}{2}$!)</p>
          </div>
        `
      },
      {
        id: 'm4-s3',
        title: '3. תבנית 4 השלבים למשתנים מציינים + ניתוח Randomized QuickSort',
        badge: 'עמ׳ 56 + הוכחה מלאה',
        html: `
          <div class="callout tip">
            <div class="callout-title">🛠️ תבנית 4 השלבים למשתנים מציינים (Indicator Variables — עמ׳ 56)</div>
            <ol>
              <li><strong>הגדרת מציינים:</strong> מפרקים את המשתנה $X$ למאורעות אטומיים ומגדירים $X_i \\in \\{0, 1\\}$ המקבל $1$ אם האירוע קרה ו-$0$ אחרת.</li>
              <li><strong>ביטוי כסכום:</strong> רושמים במפורש $X = \\sum_{i=1}^m X_i$.</li>
              <li><strong>תוחלת של מציין בודד:</strong> $\\mathbb{E}[X_i] = 1 \\cdot \\Pr(X_i=1) + 0 \\cdot \\Pr(X_i=0) = \\Pr(X_i=1)$.</li>
              <li><strong>ליניאריות התוחלת:</strong> $\\mathbb{E}[X] = \\sum_{i=1}^m \\mathbb{E}[X_i] = \\sum_{i=1}^m \\Pr(X_i=1)$ — <em>ומציינים במפורש שזה תקף גם ללא אי-תלות!</em></li>
            </ol>
          </div>

          <h3>דוגמת זהב: תוחלת מספר ההשוואות ב-Randomized QuickSort</h3>
          <p>נסמן את האיברים הממוינים ב-$z_1 < z_2 < \\dots < z_n$. נגדיר לכל זוג $1 \\le i < j \\le n$ מציין $X_{ij} = 1$ אם $z_i$ ו-$z_j$ הושוו במהלך הריצה, ו-$0$ אחרת.</p>
          <p>מתי $z_i$ ו-$z_j$ מושווים? <strong>אמ״מ אחד משניהם נבחר ראשון כציר</strong> מתוך הקבוצה $\\{z_i, z_{i+1}, \\dots, z_j\\}$ (אם נבחר איבר ביניהם קודם, הם מופרדים לצדדים שונים ולעולם לא יושוו!). מאחר שהבחירה אחידה, וגודל הקבוצה $j - i + 1$:</p>
          $$\\Pr(X_{ij} = 1) = \\frac{2}{j - i + 1}$$
          <p>בליניאריות התוחלת:</p>
          $$\\mathbb{E}[X] = \\sum_{i=1}^{n-1} \\sum_{j=i+1}^n \\frac{2}{j-i+1} = \\sum_{i=1}^{n-1} \\sum_{k=1}^{n-i} \\frac{2}{k+1} \\le 2n \\sum_{k=1}^n \\frac{1}{k} = O(n \\log n)$$
        `
      }
    ],
    quizzes: [
      {
        id: 'm4-q1',
        type: 'mcq',
        difficulty: 'בסיס',
        question: 'איזו תכונה של תוחלת תקפה תמיד, גם כאשר המשתנים המקריים $X, Y$ תלויים זה בזה?',
        options: [
          '$\\mathbb{E}[X \\cdot Y] = \\mathbb{E}[X] \\cdot \\mathbb{E}[Y]$',
          '$\\mathbb{E}[aX + bY] = a\\mathbb{E}[X] + b\\mathbb{E}[Y]$',
          '$P(X = x \\land Y = y) = P(X=x)P(Y=y)$',
          '$\\mathbb{E}[1/X] = 1/\\mathbb{E}[X]$'
        ],
        answer: 1,
        explanation: 'ליניאריות התוחלת תקפה תמיד, ללא כל דרישת אי-תלות! לעומת זאת, מכפלת התוחלות דורשת אי-תלות.'
      },
      {
        id: 'm4-q2',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'לאלגוריתם אקראי יש תוחלת זמן ריצה $\\mathbb{E}[T] = 5n$. לפי אי-שוויון מרקוב, מהו החסם העליון על ההסתברות $P(T \\ge 20n)$?',
        options: ['$\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{1}{20}$', '$\\frac{4}{5}$'],
        answer: 1,
        explanation: 'זמן ריצה הוא משתנה אי-שלילי, ולכן לפי מרקוב $P(T \\ge 20n) \\le \\frac{\\mathbb{E}[T]}{20n} = \\frac{5n}{20n} = \\frac{1}{4}$.'
      },
      {
        id: 'm4-q3',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'ב-Randomized QuickSort על $n$ איברים שונים $z_1 < \\dots < z_n$, מהי ההסתברות ש-$z_2$ ו-$z_5$ יושוו במהלך הריצה?',
        options: ['$\\frac{1}{4}$', '$\\frac{2}{4} = \\frac{1}{2}$', '$\\frac{2}{5}$', '$\\frac{2}{n}$'],
        answer: 1,
        explanation: 'בקבוצה $\\{z_2, z_3, z_4, z_5\\}$ יש $5-2+1 = 4$ איברים. $z_2$ ו-$z_5$ יושוו אמ״מ אחד משניהם נבחר ראשון כציר מתוך ארבעתם, וההסתברות לכך היא $\\frac{2}{4} = \\frac{1}{2}$.'
      },
      {
        id: 'm4-q4',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'אם מכניסים $n$ מפתחות לטבלת גיבוב בגודל $m = n^2$ עם פונקציה אוניברסלית, תוחלת מספר ההתנגשויות $C$ מקיימת $\\mathbb{E}[C] \\le \\binom{n}{2}\\frac{1}{n^2} < \\frac{1}{2}$. איזה משפט מסיק מכך ש-$P(C \\ge 1) < \\frac{1}{2}$?',
        options: [
          'נוסחת ההסתברות השלמה',
          'אי-שוויון מרקוב (עבור $a = 1$)',
          'משפט האב',
          'נוסחת הזנב'
        ],
        answer: 1,
        explanation: 'מאחר שמספר ההתנגשויות $C$ הוא משתנה אי-שלילי, מרקוב נותן $P(C \\ge 1) \\le \\frac{\\mathbb{E}[C]}{1} < \\frac{1}{2}$!'
      },
      {
        id: 'm4-q5',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'מגרילים תמורה אחידה של $\\{1, \\dots, n\\}$. מהי תוחלת מספר נקודות השבת (אינדקסים $i$ שבהם $\\pi(i) = i$)?',
        options: ['$n$', '$\\log n$', '$1$', '$\\frac{1}{n}$'],
        answer: 2,
        explanation: 'נגדיר מציין $X_i = 1$ אמ״מ $\\pi(i) = i$. אז $\\Pr(X_i=1) = \\frac{1}{n}$. בליניאריות התוחלת: $\\mathbb{E}[X] = \\sum_{i=1}^n \\frac{1}{n} = 1$!'
      }
    ],
    proofBuilder: {
      id: 'm4-pb1',
      title: 'חישוב תוחלת מספר הזוגות ההפוכים בתמורה אקראית',
      prompt: 'מגרילים תמורה אחידה של $n$ מספרים שונים. חשבו את תוחלת מספר ההיפוכים $I$ באמצעות משתנים מציינים:',
      steps: [
        {
          label: 'שלב 1 — הגדרת המציינים:',
          options: [
            'לכל זוג אינדקסים $1 \\le i < j \\le n$, נגדיר $X_{ij} = 1$ אם $A[i] > A[j]$ ו-$0$ אחרת',
            'לכל $i$, נגדיר $X_i = A[i]$',
            'נגדיר $X = 1$ אם המערך ממוין'
          ],
          answer: 0,
          explanation: 'מפרקים את מספר ההיפוכים לאירועים אטומיים על כל זוג אינדקסים $(i, j)$.'
        },
        {
          label: 'שלב 2 — מהי $\\mathbb{E}[X_{ij}] = \\Pr(A[i] > A[j])$?',
          options: [
            '$\\frac{1}{2}$, כי מסימטריה בתמורה אחידה סביר באותה מידה ש-$A[i] > A[j]$ או $A[i] < A[j]$',
            '$\\frac{1}{n}$',
            '$\\frac{1}{n^2}$'
          ],
          answer: 0,
          explanation: 'בין כל שני איברים שונים, בדיוק חצי מהתמורות מציבות את הגדול קודם.'
        },
        {
          label: 'שלב 3 — הפעלת ליניאריות התוחלת:',
          options: [
            '$\\mathbb{E}[I] = \\sum_{1 \\le i < j \\le n} \\frac{1}{2} = \\binom{n}{2} \\cdot \\frac{1}{2} = \\frac{n(n-1)}{4}$',
            '$\\mathbb{E}[I] = n \\cdot \\frac{1}{2} = \\frac{n}{2}$',
            'אי אפשר לחשב כי הזוגות תלויים זה בזה'
          ],
          answer: 0,
          explanation: 'יש $\\binom{n}{2} = \\frac{n(n-1)}{2}$ זוגות, וליניאריות התוחלת תקפה גם עם תלות!'
        }
      ]
    },
    workshops: [
      {
        id: 'm4-w1',
        title: 'תוחלת וחסם מרקוב על שיאים (Running Maximum) במערך אקראי',
        points: 10,
        source: 'תרגול קלאסי 67109 (בעיית המזכירה / עדכוני מקסימום)',
        prompt: `<p>מגרילים תמורה אחידה של $n$ מספרים שונים וסורקים את המערך משמאל לימין כדי למצוא את המקסימום. בכל פעם שפוגשים איבר הגדול מכל האיברים שלפניו, מבצעים "עדכון מקסימום".</p>
          <ol>
            <li>חשבו את תוחלת מספר העדכונים $\\mathbb{E}[X]$ (ניתן להשתמש ב-$H_n = \\sum_{i=1}^n \\frac{1}{i} = \\Theta(\\log n)$).</li>
            <li>השתמשו באי-שוויון מרקוב כדי לחסום את ההסתברות שמספר העדכונים יהיה לפחות $10 H_n$.</li>
          </ol>`,
        hints: [
          'הגדירו מציין $X_i = 1$ אמ״מ $A[i]$ הוא המקסימום מבין $A[1..i]$.',
          'מסימטריה בתמורה אחידה, מה הסיכוי שדווקא האיבר ה-$i$ הוא הגדול ביותר מבין $i$ האיברים הראשונים?',
          'הסיכוי הוא $\\frac{1}{i}$. הפעילו ליניאריות התוחלת ואז מרקוב!'
        ],
        solutionHtml: `
          <p><strong>1. חישוב $\\mathbb{E}[X]$:</strong></p>
          <p>נגדיר לכל $1 \\le i \\le n$ משתנה מציין $X_i = 1$ אם $A[i] = \\max(A[1..i])$ ו-$0$ אחרת. אזי $X = \\sum_{i=1}^n X_i$.</p>
          <p>מאחר שהתמורה אחידה, כל אחד מ-$i$ האיברים הראשונים בעל סיכוי שווה להיות הגדול מביניהם, לכן:</p>
          $$\\mathbb{E}[X_i] = \\Pr(X_i = 1) = \\frac{1}{i}$$
          <p>מליניאריות התוחלת (תקפה גם אם $X_i$ תלויים):</p>
          $$\\mathbb{E}[X] = \\sum_{i=1}^n \\mathbb{E}[X_i] = \\sum_{i=1}^n \\frac{1}{i} = H_n = \\Theta(\\log n)$$
          <p><strong>2. חסם מרקוב:</strong> מאחר ש-$X \\ge 0$ אי-שלילי:</p>
          $$P(X \\ge 10 H_n) \\le \\frac{\\mathbb{E}[X]}{10 H_n} = \\frac{H_n}{10 H_n} = \\frac{1}{10}$$
        `,
        rubric: [
          { text: 'הגדרה מדויקת של $X_i$ ו-$X = \\sum X_i$', pts: 3 },
          { text: 'נימוק $\\Pr(X_i=1) = 1/i$ והפעלת ליניאריות התוחלת', pts: 4 },
          { text: 'ציון אי-שליליות $X$ והפעלת מרקוב לקבלת $\\le 1/10$', pts: 3 }
        ],
        pitfalls: [
          'שכחה לציין ש-$X$ אי-שלילי כתנאי לשימוש באי-שוויון מרקוב.'
        ]
      }
    ]
  }
);
