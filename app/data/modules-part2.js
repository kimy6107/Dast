/* ==========================================================================
   DAST 67109 — Modules 5 to 8
   5. Hash Tables, Universal & Perfect Hashing (Summary pp. 10-12)
   6. Heaps & Priority Queues (Summary pp. 7, 35-36, 55 + Exam Additions)
   7. Binary Search Trees & Range Lemma (Summary pp. 13-14 + Exam Additions)
   8. Balanced Trees: AVL (incl. Delete & Augmentation) & Red-Black (pp. 15-16)
   ========================================================================== */

window.DAST_MODULES = window.DAST_MODULES || [];

window.DAST_MODULES.push(
  /* ============================ MODULE 5 ============================ */
  {
    id: 'm5',
    num: 5,
    title: 'טבלאות גיבוב — Hash Tables',
    subtitle: 'מיעון ישיר, שרשור, מיעון פתוח, גיבוב אוניברסלי, k-אוניברסליות וגיבוב מושלם דו-שכבתי',
    summaryPages: 'עמ׳ 10–12 + מועדי תשפ״ה',
    examWeight: 'קריטי (חלק ב׳ בכל מבחן!)',
    labId: 'hashing',
    sections: [
      {
        id: 'm5-s1',
        title: '1. הגדרה פורמלית, מיעון ישיר, שרשור ומקדם עומס (עמ׳ 10)',
        badge: 'בסיס',
        html: `
          <p><strong>מטרה:</strong> לשמור קבוצה דינמית של מפתחות $K$ ולתמוך ב-<code>Search</code>, <code>Insert</code>, <code>Delete</code> בזמן $O(1)$ (בתוחלת).</p>
          <ul>
            <li><strong>$U$:</strong> עולם המפתחות האפשריים, $|U|$, נניח $U = \\{0, 1, \\dots, |U|-1\\}$.</li>
            <li><strong>$K \\subseteq U$:</strong> קבוצת המפתחות הנמצאים בפועל בטבלה, $|K| = n$.</li>
            <li><strong>$T$:</strong> טבלת הגיבוב בגודל $|T| = m$, כאשר $m \\ll |U|$.</li>
            <li><strong>$h : U \\to \\{0, \\dots, m-1\\}$:</strong> פונקציית הגיבוב.</li>
            <li><strong>מקדם עומס (Load Factor):</strong> $\\alpha = \\frac{n}{m}$ (מספר האיברים הממוצע לתא).</li>
          </ul>

          <h3>מיעון ישיר (Direct Addressing)</h3>
          <p>פונקציית הזהות $h(k) = k$ במערך בגודל $|U|$: חיפוש <code>return T[k]</code>, הכנסה <code>T[x.key] = x</code>, מחיקה <code>T[x.key] = NIL</code> — הכל ב-$O(1)$ במקרה הגרוע, אך ישים <strong>רק כש-$|U|$ קטן</strong> (אחרת בזבוז זיכרון אדיר).</p>

          <h3>פתרון התנגשויות #1: שרשור (Chaining)</h3>
          <p>בכל תא $T[j]$ יש מצביע לראש רשימה מקושרת של כל המפתחות שמופו אליו.</p>
          <ul>
            <li><strong>יתרון:</strong> הטבלה לעולם לא מתמלאת (אפשר $\\alpha > 1$).</li>
            <li><strong>חיסרון:</strong> במקרה הגרוע כל $n$ המפתחות ממופים לאותו תא $\\implies$ חיפוש $O(n)$.</li>
            <li><strong>הכנסה:</strong> לראש הרשימה ב-$O(1)$ במקרה הגרוע (או $O(1)$ בתוחלת אם בודקים כפילויות קודם).</li>
            <li><strong>הנחת הגיבוב האחיד והפשוט (SUHA):</strong> כל מפתח ממופה באחידות ובאי-תלות לכל תא $\\implies$ תוחלת חיפוש (מוצלח ולא מוצלח) היא $\\Theta(1 + \\alpha)$.</li>
          </ul>
          <div class="callout exam">
            <div class="callout-title">🔥 עקרון שובך היונים בגיבוב דטרמיניסטי (מועד ב׳ תשפ״ה חלק ב׳ שאלה 3א)</div>
            <p><strong>טענה:</strong> לכל פונקציית גיבוב קבועה $h : U \\to \\{0,\\dots,m-1\\}$, אם $|U| > N \\cdot m$ (או אפילו $|U| > (N-1)\\cdot m$), קיימת קבוצה של $N$ מפתחות שמגובבים <strong>לאותו תא</strong>!</p>
            <p><strong>הוכחה:</strong> מחלקים $|U|$ "יונים" ל-$m$ "שובכים" (תאים). אם בכל תא היו לכל היותר $N-1$ מפתחות, אז $|U| \\le m(N-1) < N\\cdot m$, סתירה! לכן יריב שמכיר את $h$ יכול תמיד לבחור $n$ מפתחות מתנגשים ולהפיל את החיפוש ל-$\\Theta(n)$ — וזו הסיבה ההכרחית ל<strong>גיבוב אוניברסלי (בחירה אקראית של $h$)!</strong></p>
          </div>
        `
      },
      {
        id: 'm5-s2',
        title: '2. מיעון פתוח — Open Addressing (עמ׳ 11)',
        badge: 'כיסוי 100%',
        html: `
          <p>אין רשימות מקושרות — כל האיברים יושבים בתוך המערך $T$ עצמו (לכן חובה $\\alpha = n/m \\le 1$). פונקציית הגיבוב מקבלת גם את אינדקס צעד הגישוש (probing) $i \\in \\{0, \\dots, m-1\\}$:</p>
          $$h(k, i) : U \\times \\{0, \\dots, m-1\\} \\to \\{0, \\dots, m-1\\}$$
          <ul>
            <li><strong>הכנסה:</strong> מגששים $i = 0, 1, \\dots$ עד תא פנוי (או <code>DELETED</code>) ומציבים את המפתח. אם אחרי $m$ צעדים אין תא פנוי — שגיאת גלישה (overflow).</li>
            <li><strong>חיפוש:</strong> מתחילים ב-$i=0$ וממשיכים עד שמוצאים את $k$ או שמגיעים לתא <strong>ריק (<code>NIL</code>)</strong> — ואז $k$ לא קיים.</li>
            <li><strong>מחיקה (מוקש קלאסי!):</strong> אסור לכתוב <code>NIL</code> כי זה יקטע שרשראות גישוש של מפתחות אחרים שהוכנסו אחרי! במקום זאת מסמנים בתג <strong><code>DELETED</code></strong> — חיפוש ממשיך לעבור מעליו, והכנסה יכולה לדרוס אותו.</li>
          </ul>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>שיטת גישוש</th><th>נוסחה</th><th>הערות וחסרונות</th></tr></thead>
              <tbody>
                <tr><td><strong>חיפוש ליניארי</strong></td><td>$h(k,i) = (h'(k) + i) \\bmod m$</td><td>פשוט ומהיר בזיכרון מטמון, אך סובל מ<strong>התקבצות ראשונית (Primary Clustering)</strong> — רצפים ארוכים של תאים תפוסים שגדלים מהר.</td></tr>
                <tr><td><strong>חיפוש ריבועי</strong></td><td>$h(k,i) = (h'(k) + c_1 i + c_2 i^2) \\bmod m$</td><td>מונע התקבצות ראשונית, אך סובל מהתקבצות משנית (שני מפתחות עם אותו $h'(k)$ ילכו באותו מסלול).</td></tr>
                <tr><td><strong>גיבוב כפול</strong></td><td>$h(k,i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m$</td><td>הטוב ביותר במיעון פתוח ($\\Theta(m^2)$ רצפי גישוש שונים). חשוב ש-$h_2(k)$ יהיה זר ל-$m$ (ולעולם לא $0$) כדי לעבור על כל הטבלה!</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'm5-s3',
        title: '3. גיבוב אוניברסלי, k-אוניברסליות וגיבוב מושלם (עמ׳ 11–12)',
        badge: 'חובה למבחן 67109!',
        html: `
          <div class="callout theorem">
            <div class="callout-title">📘 הגדרה פורמלית: משפחה אוניברסלית (שאלה 1א בחלק ב׳ מועד א׳ סמסטר ב׳!)</div>
            <p>יהי $\\mathcal{H}$ אוסף סופי של פונקציות גיבוב מ-$U$ ל-$\\{0, \\dots, m-1\\}$. $\\mathcal{H}$ תיקרא <strong>משפחה אוניברסלית</strong> אם לכל שני מפתחות שונים $k_1 \\neq k_2 \\in U$, מספר הפונקציות ב-$\\mathcal{H}$ הגורמות להתנגשות ביניהם הוא לכל היותר $\\frac{|\\mathcal{H}|}{m}$:</p>
            $$\\left|\\{ h \\in \\mathcal{H} : h(k_1) = h(k_2) \\}\\right| \\le \\frac{|\\mathcal{H}|}{m} \\iff \\Pr_{h \\sim \\mathcal{H}}[h(k_1) = h(k_2)] \\le \\frac{1}{m}$$
          </div>
          <div class="callout tip">
            <div class="callout-title">💎 הדוגמה הקלאסית שחובה לזכור בעל פה למבחן!</div>
            <p>בוחרים מספר ראשוני $p \\ge |U|$ (גדול מכל מפתח אפשרי ב-$U$), ומגדירים:</p>
            $$\\mathcal{H}_{p,m} = \\{ h_{a,b}(k) = ((a \\cdot k + b) \\bmod p) \\bmod m \\mid a \\in \\{1, \\dots, p-1\\},\\; b \\in \\{0, \\dots, p-1\\} \\}$$
            <p><strong>דוגמה לפונקציה אחת מהמשפחה</strong> (למשל עבור $p=101, m=10$): $h_{3,7}(k) = ((3k + 7) \\bmod 101) \\bmod 10$.<br/>
            <span class="small muted">(זהירות: אסור $a = 0$! כי אז $h_{0,b}(k)$ קבועה וגורמת להתנגשות לכל זוג מפתחות!)</span></p>
          </div>

          <div class="callout theorem">
            <div class="callout-title">📘 משפטים מרכזיים בגיבוב אוניברסלי ומושלם (עמ׳ 11–12)</div>
            <ol>
              <li><strong>תוחלת זמן חיפוש (שרשור):</strong> אם בוחרים $h \\in \\mathcal{H}$ באקראי ממשפחה אוניברסלית ומגבבים $n$ מפתחות לטבלה בגודל $m$ עם $\\alpha = n/m$, תוחלת סיבוכיות החיפוש היא <strong>$\\Theta(1 + \\alpha)$</strong>.<br/>
              <em>הוכחה קצרה:</em> לכל מפתח $y \\neq x$ בטבלה, נגדיר מציין $C_{xy} = 1$ אמ״מ $h(x)=h(y)$. מאוניברסליות $\\mathbb{E}[C_{xy}] \\le 1/m$. אורך הרשימה בתא של $x$ (מלבד $x$): $\\mathbb{E}[\\sum_{y\\neq x} C_{xy}] \\le \\frac{n}{m} = \\alpha$. לכן סך העבודה $O(1 + \\alpha)$.</li>
              <li><strong>התנגשות בטבלה ריבועית ($m = n^2$):</strong> אם מקצים טבלה בגודל $m = n^2$ ובוחרים $h$ אוניברסלית, ההסתברות שתהיה התנגשות כלשהי קטנה מ-$\\frac{1}{2}$!<br/>
              <em>הוכחה:</em> מספר הזוגות הוא $\\binom{n}{2} = \\frac{n(n-1)}{2}$. לכל זוג $\\Pr(\\text{collision}) \\le \\frac{1}{n^2}$. לכן תוחלת מספר ההתנגשויות $C$: $\\mathbb{E}[C] \\le \\frac{n(n-1)}{2} \\cdot \\frac{1}{n^2} < \\frac{1}{2}$. לפי <strong>אי-שוויון מרקוב</strong>: $\\Pr(C \\ge 1) \\le \\mathbb{E}[C] < \\frac{1}{2}$!</li>
              <li><strong>גיבוב מושלם דו-שכבתי (Perfect Hashing — $O(1)$ חיפוש במקרה הגרוע, $O(n)$ מקום!):</strong>
                <ul>
                  <li><strong>שלב 1:</strong> גיבוב עם שרשור בגודל $m = n$ באמצעות $h$ אוניברסלית השולחת $n_j$ מפתחות לתא $j$.</li>
                  <li><strong>שלב 2:</strong> במקום רשימה מקושרת, בתוך תא $j$ שמים טבלת גיבוב משנית $S_j$ בגודל ריבועי $m_j = n_j^2$ עם פונקציה אוניברסלית $h_j$ <em>ללא התנגשויות כלל</em> (מגרילים עד שמצליחים — תוחלת $\\le 2$ ניסיונות!).</li>
                  <li><strong>משפט זיכרון (עמ׳ 12):</strong> אם $m = n$, אז $\\mathbb{E}\\left[\\sum_{j=0}^{m-1} n_j^2\\right] < 2n$, ולכן המקום הכולל הוא $O(n)$! (כאן גם בוחרים $h$ ראשית עד ש-$\\sum n_j^2 < 4n$, לפי מרקוב סיכוי $\\ge 1/2$!).</li>
                </ul>
              </li>
              <li><strong>$k$-אוניברסליות (עמ׳ 12):</strong> משפחה $\\mathcal{H}$ מ-$U \\to [m]$ היא $k$-אוניברסלית אם בבחירה אקראית של $h \\in \\mathcal{H}$, לכל $x_1,\\dots,x_k \\in U$ שונים ולכל $(i_1,\\dots,i_k) \\in [m]^k$:
              $$\\mathbb{P}(h(x_1)=i_1 \\land \\dots \\land h(x_k)=i_k) \\le \\frac{1}{m^k}$$
              <strong>טענה:</strong> אם $\\mathcal{H}$ היא 2-אוניברסלית, אז היא גם אוניברסלית! <em>הוכחה:</em> לכל $x_1 \\neq x_2$, $\\Pr(h(x_1)=h(x_2)) = \\sum_{i=0}^{m-1} \\Pr(h(x_1)=i \\land h(x_2)=i) \\le \\sum_{i=0}^{m-1} \\frac{1}{m^2} = m \\cdot \\frac{1}{m^2} = \\frac{1}{m}$!</li>
            </ol>
          </div>
        `
      }
    ],
    quizzes: [
      {
        id: 'm5-q1',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'מדוע במשפחה האוניברסלית $h_{a,b}(k) = ((ak+b)\\bmod p)\\bmod m$ דורשים ש-$a \\in \\{1, \\dots, p-1\\}$ (ולא $a = 0$)?',
        options: [
          'כי אם $a=0$ הפונקציה אינה מוגדרת מודולו $p$',
          'כי אם $a=0$ הפונקציה קבועה ($h_{0,b}(k) = b \\bmod m$) ומתנגשת עבור כל זוג מפתחות, מה שהורס את האוניברסליות',
          'כי $a$ חייב להיות ראשוני',
          'כדי שמקדם העומס יהיה קטן מ-1'
        ],
        answer: 1,
        explanation: 'עבור $a=0$, לכל $k_1 \\neq k_2$ מתקיים $h_{0,b}(k_1) = h_{0,b}(k_2)$ ב-100% מהמקרים! להוכחת האוניברסליות חייבים ש-$a$ יהיה הפיך מודולו $p$, ולכן $a \\neq 0$.'
      },
      {
        id: 'm5-q2',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'בגיבוב מושלם דו-שכבתי של $n$ מפתחות עם טבלה ראשית בגודל $m = n$, מהי תוחלת הזיכרון הכולל של הטבלאות המשניות $\\mathbb{E}[\\sum_{j=0}^{n-1} n_j^2]$?',
        options: [
          '$O(n^2)$',
          'לכל היותר $2n$ (כלומר $O(n)$)',
          '$O(n \\log n)$',
          'בדיוק $n$'
        ],
        answer: 1,
        explanation: 'משפט מעמ׳ 12 בסיכום: $\\mathbb{E}[\\sum n_j^2] = n + 2\\mathbb{E}[\\text{collisions}] \\le n + 2\\binom{n}{2}\\frac{1}{n} = n + (n-1) < 2n$!'
      },
      {
        id: 'm5-q3',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'במיעון פתוח (Open Addressing), מה יקרה אם במחיקת איבר נשים בתא שלו <code>NIL</code> במקום <code>DELETED</code>?',
        options: [
          'הכנסה עתידית תיכשל',
          'חיפוש של איבר אחר שהתנגש בעבר עם התא המחוק ייעצר מוקדם מדי ב-<code>NIL</code> ויחזיר בטעות "לא קיים"',
          'זמן המחיקה יעלה ל-$O(n)$',
          'שום דבר — <code>NIL</code> ו-<code>DELETED</code> שקולים'
        ],
        answer: 1,
        explanation: 'חיפוש במיעון פתוח עוצר כשהוא פוגש <code>NIL</code>. לכן מחיקה חייבת להשאיר תגית <code>DELETED</code> כדי שהחיפוש ידע להמשיך לדלג מעל התא.'
      },
      {
        id: 'm5-q4',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'נתונים שני מערכים $A_1, A_2$ בגודל $n$ ו-$k$. מהי הדרך היעילה ביותר למצוא את המספר המינימלי של איברים שיש להסיר בסך הכל כך ש-$A_1 \\cap A_2 = \\emptyset$ (מועד ב׳ תשפ״ה חלק ב׳ שאלה 3ב)?',
        options: [
          'מיון שני המערכים ב-$O(n\\log n + k\\log k)$',
          'שימוש בטבלאות גיבוב לספירת המופעים $c_1(x), c_2(x)$ של כל ערך $x$ בכל מערך, וסיכום $\\sum_x \\min(c_1(x), c_2(x))$ בזמן $O(n+k)$ בתוחלת',
          'בדיקת כל זוג איברים ב-$O(nk)$',
          'בניית עץ AVL בגודל $n+k$'
        ],
        answer: 1,
        explanation: 'לכל ערך משותף $x$, כדי שלא יופיע בשני המערכים חובה להסירו לחלוטין לפחות מאחד מהם — לכן המינימום עבור $x$ הוא $\\min(c_1(x), c_2(x))$! בעזרת גיבוב אוניברסלי עושים זאת ב-$O(n+k)$ בתוחלת.'
      },
      {
        id: 'm5-q5',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'בגיבוב כפול $h(k,i) = (h_1(k) + i \\cdot h_2(k)) \\bmod m$, איזה תנאי מבטיח שרצף הגישוש יבקר בכל $m$ תאי הטבלה?',
        options: [
          '$h_2(k)$ זוגי',
          '$\\gcd(h_2(k), m) = 1$ (זר ל-$m$)',
          '$h_1(k) = h_2(k)$',
          '$h_2(k) = 0$'
        ],
        answer: 1,
        explanation: 'אם $\\gcd(h_2(k), m) = 1$, אז הקפיצות בגודל $h_2(k)$ יוצרות את כל החבורה $\\mathbb{Z}_m$, ולכן עוברות על כל $m$ התאים לפני שמתחילות לחזור על עצמן.'
      }
    ],
    proofBuilder: {
      id: 'm5-pb1',
      title: 'הוכחה: משפחה 2-אוניברסלית היא גם אוניברסלית (עמ׳ 12)',
      prompt: 'תהי $\\mathcal{H}$ משפחה 2-אוניברסלית מ-$U \\to [m]$. הוכיחו שהיא אוניברסלית:',
      steps: [
        {
          label: 'שלב 1 — מה צריך להראות לכל $x_1 \\neq x_2 \\in U$?',
          options: [
            '$\\Pr_{h\\in\\mathcal{H}}[h(x_1) = h(x_2)] \\le \\frac{1}{m}$',
            '$\\Pr_{h\\in\\mathcal{H}}[h(x_1) = h(x_2)] \\le \\frac{1}{m^2}$',
            '$\\Pr_{h\\in\\mathcal{H}}[h(x_1) = 0] = 0$'
          ],
          answer: 0,
          explanation: 'זו בדיוק ההגדרה של משפחה אוניברסלית.'
        },
        {
          label: 'שלב 2 — פירוק מאורע ההתנגשות למאורעות זרים לפי ערך התא $i \\in [m]$:',
          options: [
            '$\\Pr[h(x_1) = h(x_2)] = \\sum_{i=0}^{m-1} \\Pr[h(x_1) = i \\land h(x_2) = i]$',
            '$\\Pr[h(x_1) = h(x_2)] = \\prod_{i=0}^{m-1} \\Pr[h(x_1) = i]$',
            '$\\Pr[h(x_1) = h(x_2)] = \\Pr[h(x_1) = 0 \\land h(x_2) = 0]$'
          ],
          answer: 0,
          explanation: 'התנגשות מתרחשת אם שניהם נופלים לתא $0$, או לתא $1$, ..., או לתא $m-1$ — מאורעות זרים!'
        },
        {
          label: 'שלב 3 — הפעלת הגדרת 2-אוניברסליות על כל מחובר:',
          options: [
            'כל מחובר חסום ב-$\\frac{1}{m^2}$, ויש $m$ מחוברים, ולכן הסכום הוא לכל היותר $m \\cdot \\frac{1}{m^2} = \\frac{1}{m}$',
            'כל מחובר חסום ב-$\\frac{1}{m}$, ולכן הסכום הוא $1$',
            'הסכום שווה ל-$\\frac{1}{m^2}$'
          ],
          answer: 0,
          explanation: 'מ.ש.ל! קיבלנו $\\le \\frac{1}{m}$ ולכן $\\mathcal{H}$ אוניברסלית.'
        }
      ]
    },
    workshops: [
      {
        id: 'm5-w1',
        title: 'תכנון מבנה נתונים משולב: Member, Change, MostFrequent, PrintIndices',
        points: 30,
        source: 'סמסטר א׳ תשפ״ה מועד א׳ — שאלה 8 (חלק ב׳)',
        prompt: `<p>נתון מערך $A[1..n]$ של מספרים טבעיים. תכננו מבנה נתונים התומך ב:</p>
          <ul>
            <li><code>Member(x)</code> — "אמת" אם $x$ קיים ב-$A$ — בזמן $O(1)$ בתוחלת.</li>
            <li><code>Change(x, y)</code> — שינוי כל מופעי $x$ ב-$A$ להיות $y$ — בזמן $O(1)$ בתוחלת!</li>
            <li><code>MostFrequent()</code> — החזרת הערך השכיח ביותר ב-$A$ — בזמן <strong>$O(1)$ במקרה הגרוע!</strong></li>
            <li><code>PrintIndices(x)</code> — הדפסת כל האינדקסים ב-$A$ שבהם מופיע $x$ — בזמן $O(|\\text{indices}(x)|)$ בתוחלת.</li>
          </ul>`,
        hints: [
          'שימו לב לדרישה המפתיעה: <code>Change(x, y)</code> צריך לרוץ ב-$O(1)$ בתוחלת — אי אפשר לעבור על כל האינדקסים של $x$! איזה מבנה מאפשר לאחד שתי רשימות אינדקסים ב-$O(1)$?',
          'רשימה מקושרת עם מצביעי <code>head</code> ו-<code>tail</code> (ושדה <code>count</code>) מאפשרת שרשור של שתי רשימות בזמן $O(1)$! נשמור טבלת גיבוב $H$ מערך $x$ לרשומת הרשימה שלו.',
          'אבל איך <code>MostFrequent()</code> נשאר $O(1)$ במקרה הגרוע אחרי <code>Change(x, y)</code>?! שימו לב: ב-<code>Change(x,y)</code> סכום הגדלים של $y$ רק גדל (או נשאר): <code>newCount(y) = count(x) + count(y) >= count(x)</code>! לכן גם אם $x$ היה המקסימום הקודם, עכשיו $y$ גדול או שווה ממנו! פשוט מעדכנים מצביע יחיד <code>maxVal</code> ב-$O(1)$!'
        ],
        solutionHtml: `
          <p><strong>מבנה הנתונים:</strong></p>
          <ul>
            <li>טבלת גיבוב אוניברסלית $H$ (בגודל $m = \\Theta(n)$) הממפה כל ערך קיים $v$ לאובייקט <code>Bucket(v)</code> המכיל: רשימה מקושרת של אינדקסים עם מצביעי <code>head</code>, <code>tail</code>, ומונה <code>size</code>.</li>
            <li>משתנה יחיד <code>maxKey</code> (או מצביע <code>maxBucket</code>) השומר את הערך בעל ה-<code>size</code> המקסימלי.</li>
          </ul>
          <p><strong>אתחול מ-$A[1..n]$ ($O(n)$ בתוחלת):</strong> עוברים על $i=1..n$, מוסיפים את $i$ לסוף הרשימה של $H[A[i]]$ ומגדילים <code>size</code>, ותוך כדי מעדכנים <code>maxBucket</code>.</p>
          <p><strong>פעולות:</strong></p>
          <ul>
            <li><code>Member(x)</code>: בודקים אם $x \\in H$ (ו-<code>H[x].size > 0</code>) — $O(1)$ בתוחלת.</li>
            <li><code>MostFrequent()</code>: מחזירים <code>maxBucket.key</code> — <strong>$O(1)$ במקרה הגרוע!</strong></li>
            <li><code>PrintIndices(x)</code>: מאתרים $H[x]$ ב-$O(1)$ בתוחלת וסורקים את הרשימה המקושרת שלו — $O(1 + |\\text{indices}(x)|)$ בתוחלת.</li>
          </ul>
          <pre class="code-block">Change(x, y):
    if x == y or x not in H: return
    Bx = H[x]
    delete x from H
    if y not in H:
        Bx.key = y
        H[y] = Bx
        By = Bx
    else:
        By = H[y]
        By.tail.next = Bx.head      # O(1) list concatenation!
        By.tail = Bx.tail
        By.size = By.size + Bx.size
    if By.size > maxBucket.size or maxBucket == Bx:
        maxBucket = By</pre>
          <p><strong>למה <code>MostFrequent()</code> נשאר נכון ו-$O(1)$ במקרה הגרוע?!</strong><br/>
          ב-<code>Change(x, y)</code>, רק $x$ נעלם ו-$y$ מקבל את כל האיברים של $x$ בנוסף לשלו: $size_{new}(y) = size_{old}(y) + size_{old}(x) \\ge size_{old}(x)$. לכן: (1) אם $x$ היה המקסימום הקודם, אז $y$ החדש גדול או שווה ממנו ולכן גדול או שווה מכל ערך אחר $\\implies$ $y$ הוא בהכרח המקסימום החדש! (2) אם $x$ לא היה המקסימום, המקסימום הקודם נשאר במקומו אלא אם כן $size_{new}(y) > maxBucket.size$, ואז $y$ הופך למקסימום! <strong>שום ערך שלישי לא צריך להיבדק!</strong></p>
        `,
        rubric: [
          { text: 'טבלת גיבוב $H$ לרשימות מקושרות עם <code>head</code>, <code>tail</code>, <code>size</code> + אתחול ב-$O(n)$ בתוחלת', pts: 10 },
          { text: 'מימוש וניתוח מדויק של <code>Member</code>, <code>PrintIndices</code>, <code>MostFrequent</code>', pts: 10 },
          { text: 'פסאודו-קוד מלא של <code>Change(x,y)</code> ב-$O(1)$ בתוחלת + הוכחה מדוע השכיח ביותר תמיד מתעדכן ב-$O(1)$ גרוע', pts: 10 }
        ],
        pitfalls: [
          'שכחה של מקרה הקצה <code>x == y</code> (שעלול למחוק את $x$ או ליצור מעגל ברשימה!).',
          'שכחה של מצביע <code>tail</code> שבלעדיו שרשור רשימות עולה $O(n)$ במקום $O(1)$.',
          'שימוש בערימה עבור <code>MostFrequent</code> — זה יפגע ב-$O(1)$ של <code>Change</code>!'
        ]
      }
    ]
  },

  /* ============================ MODULE 6 ============================ */
  {
    id: 'm6',
    num: 6,
    title: 'ערימות ותורי עדיפויות — Heaps & Priority Queues',
    subtitle: 'ייצוג מערך, Max-Heapify, הוכחת Build-Max-Heap ב-O(n), Increase-Key, תבנית חציון דינמי ומיזוג k רשימות',
    summaryPages: 'עמ׳ 7, 35–36, 55 + השלמת מבחנים',
    examWeight: 'גבוה מאוד (חלק א׳ + חלק ב׳)',
    labId: 'heap',
    sections: [
      {
        id: 'm6-s1',
        title: '1. מבנה ערימה בינארית וכל הפעולות (כולל Increase-Key!)',
        badge: 'עמ׳ 35 + מועד ב׳ שאלה 4',
        html: `
          <p><strong>ערימת מקסימום (Max-Heap)</strong> היא עץ בינארי כמעט שלם (מלא משמאל לימין) המיוצג במערך $A[1..n]$ (אינדקס התחלה 1!), המקיים את <strong>תכונת הערימה</strong>: לכל קודקוד $i > 1$, $A[\\text{parent}(i)] \\ge A[i]$.</p>
          <ul>
            <li>$\\text{parent}(i) = \\lfloor i/2 \\rfloor$, $\\quad \\text{left}(i) = 2i$, $\\quad \\text{right}(i) = 2i + 1$.</li>
            <li>העלים נמצאים בדיוק באינדקסים $\\lfloor n/2 \\rfloor + 1, \\dots, n$.</li>
            <li>בערימת מינימום (Min-Heap) התנאי הפוך: $A[\\text{parent}(i)] \\le A[i]$.</li>
          </ul>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>פעולה</th><th>תיאור</th><th>זמן ריצה</th></tr></thead>
              <tbody>
                <tr><td><code>Max-Heapify(A, i)</code></td><td>"מחלחל מטה" (sift-down) הפרה יחידה ב-$i$ כאשר שני בניו הם ערימות תקינות.</td><td>$O(\\log n)$ (ליתר דיוק $O(h_i)$)</td></tr>
                <tr><td><code>Build-Max-Heap(A)</code></td><td>מריץ <code>Max-Heapify(A, i)</code> מ-$i = \\lfloor n/2 \\rfloor$ מטה עד $1$.</td><td><strong>$O(n)$!</strong></td></tr>
                <tr><td><code>Heap-Maximum(A)</code></td><td>מחזיר את השורש $A[1]$.</td><td>$O(1)$</td></tr>
                <tr><td><code>Extract-Max(A)</code></td><td>שומר $A[1]$, מעביר את $A[n]$ ל-$A[1]$, מקטין גודל ב-1, ומריץ <code>Max-Heapify(A, 1)</code>.</td><td>$O(\\log n)$</td></tr>
                <tr><td><code>Increase-Key(A, i, key)</code></td><td>מעלה את $A[i]$ ל-<code>key</code> (אם <code>key &gt; A[i]</code>) ו"מבעבע מעלה" (sift-up) מול ההורה כל עוד $i > 1$ ו-$A[\\text{parent}(i)] < A[i]$.</td><td>$O(\\log n)$</td></tr>
                <tr><td><code>Heap-Insert(A, key)</code></td><td>מגדיל גודל, שם $-\\infty$ בסוף, וקורא ל-<code>Increase-Key(A, size, key)</code>.</td><td>$O(\\log n)$</td></tr>
                <tr><td><code>Delete-By-Handle(A, i)</code></td><td>מחליף $A[i]$ עם האיבר האחרון, מקטין גודל, ומבצע sift-up <em>או</em> sift-down לפי הצורך (תוך עדכון מערך אינדקסים/ידיות!).</td><td>$O(\\log n)$</td></tr>
              </tbody>
            </table>
          </div>
          <pre class="code-block">def Increase-Key(A, i, key):
    if key < A[i]: error "new key is smaller"
    A[i] = key
    while i > 1 and A[floor(i/2)] < A[i]:
        swap(A[i], A[floor(i/2)])
        i = floor(i/2)</pre>
        `
      },
      {
        id: 'm6-s2',
        title: '2. למה Build-Max-Heap רץ ב-O(n) ולא O(n log n)?',
        badge: 'הוכחה קלאסית',
        html: `
          <div class="callout proof">
            <div class="callout-title">✅ הוכחת הסיבוכיות הליניארית של Build-Max-Heap</div>
            <p>רוב הקודקודים בערימה נמצאים קרוב לעלים, ולכן גובהם קטן מאוד! בערימה בת $n$ איברים, מספר הקודקודים בגובה $h$ הוא לכל היותר $\\lceil \\frac{n}{2^{h+1}} \\rceil$, ו-<code>Max-Heapify</code> על צומת בגובה $h$ עולה $O(h)$. לכן סך העבודה:</p>
            $$T(n) \\le \\sum_{h=0}^{\\lfloor \\log_2 n \\rfloor} \\left\\lceil \\frac{n}{2^{h+1}} \\right\\rceil \\cdot c \\cdot h \\le c \\cdot n \\sum_{h=0}^{\\infty} \\frac{h}{2^h} = c \\cdot n \\cdot 2 = O(n)$$
            <p class="small muted">(כאן השתמשנו בטור המתכנס $\\sum_{h=0}^\\infty h x^h = \\frac{x}{(1-x)^2}$ עבור $x = \\frac{1}{2}$, שסכומו בדיוק $2$!)</p>
          </div>
        `
      },
      {
        id: 'm6-s3',
        title: '3. תבניות מבחן קלאסיות לערימות ותורי עדיפויות (עמ׳ 55 + תשפ״ה)',
        badge: 'חלק ב׳ 67109',
        html: `
          <ol>
            <li><strong>מיזוג $k$ רשימות ממוינות או מציאת $k$ איברים קיצוניים ב-$O(n\\log k)$ (עמ׳ 55):</strong> מחזיקים ערימת מינימום בגודל $k$ בלבד (איבר אחד מכל רשימה). בכל צעד שולפים מינימום ומכניסים את האיבר הבא מאותה רשימה — $n$ פעולות של $O(\\log k)$.</li>
            <li><strong>חציון דינמי (Running Median — עמ׳ 55):</strong> מחזיקים שתי ערימות במקביל: ערימת מקסימום $H_{max}$ לחצי הקטן, וערימת מינימום $H_{min}$ לחצי הגדול, תוך שמירה על $|H_{max}| - |H_{min}| \\in \\{0, 1\\}$. שליפת חציון ב-$O(1)$ והכנסה ב-$O(\\log n)$!</li>
            <li><strong>תור עדיפויות עם ידיות (Handles / Pointers — שאלת הגשרים, סמסטר א׳ שאלה 6ב):</strong> כאשר צריך לעדכן ערך של אובייקט ידוע מספר $r$ בתוך ערימה ב-$O(\\log m)$ (כמו הורדת הגובה המינימלי בכביש $r$ כשמוסיפים גשר!), שומרים מערך <code>pos[1..m]</code> שאומר באיזה אינדקס בערימה נמצא כביש $r$, ומעדכנים אותו בכל <code>swap</code> בערימה!</li>
            <li><strong>סימולציית תור מונחה-אירועים (Event-Driven Queue — סמסטר ב׳ מועד א׳ חלק ב׳ שאלה 2):</strong> ממיינים אירועים לפי זמן הגעה $t_i$, ומחזיקים Max-Heap של הממתינים לפי עדיפות (ותק). מקדמים זמן נוכחי <code>curTime</code>, דוחפים לערימה את כל מי שהגיע עד <code>curTime</code>, ושולפים את בעל העדיפות הגבוהה ביותר! אם הערימה ריקה — קופצים ישירות ל-$t_i$ הבא!</li>
          </ol>
        `
      }
    ],
    quizzes: [
      {
        id: 'm6-q1',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'הריצו <code>Build-Max-Heap</code> על $A = [4, 1, 3, 2, 16, 9, 10, 14, 8, 7]$. מהו הערך בראש הערימה $A[1]$ ומהו אביו של האיבר באינדקס 7?',
        options: [
          '$A[1] = 16$, אבי אינדקס 7 הוא אינדקס 3',
          '$A[1] = 16$, אבי אינדקס 7 הוא אינדקס 4',
          '$A[1] = 14$, אבי אינדקס 7 הוא אינדקס 3',
          '$A[1] = 10$, אבי אינדקס 7 הוא אינדקס 2'
        ],
        answer: 0,
        explanation: 'המקסימום במערך הוא 16 ולכן יהיה בשורש $A[1]$. האב של אינדקס $i=7$ הוא $\\lfloor 7/2 \\rfloor = 3$.'
      },
      {
        id: 'm6-q2',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'הרצנו <code>Build-Max-Heap</code> על המערך ממועד ב׳ תשפ״ה $A = [7,8,2,4,1,-3,8,10,-2,5]$ וקיבלנו $[10, 8, 8, 7, 5, -3, 2, 4, -2, 1]$. מה קורה כשמריצים <code>Increase-Key(A, i=4, key=5)</code> (לפי הגדרת CLRS הסטנדרטית)?',
        options: [
          'הערך $5$ מחליף את $A[4]=7$ ומחלחל מטה',
          'מתקבלת שגיאה / הערימה אינה משתנה, משום ש-$A[4] = 7$ והערך החדש $key = 5$ קטן מהערך הנוכחי!',
          'הערך $5$ עולה לראש הערימה',
          'הערך $A[4]$ הופך ל-$12$ ועולה לראש הערימה'
        ],
        answer: 1,
        explanation: 'מוקש מעולה ממועד ב׳ תשפ״ה שאלה 4! אחרי Build-Max-Heap המערך הוא $[10, 8, 8, 7, 5, -3, 2, 4, -2, 1]$ (באינדקס 4 יושב $7$!). לפי הגדרת <code>Increase-Key(A, i, key)</code>, השורה הראשונה בודקת <code>if key &lt; A[i]: error</code>, ולכן $5 < 7$ מחזיר שגיאה ואינו משנה את הערימה!'
      },
      {
        id: 'm6-q3',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'בערימת מקסימום חוקית בגודל $n$, היכן יכול להימצא האיבר <strong>הקטן ביותר</strong> (המינימום)?',
        options: [
          'תמיד ב-$A[n]$',
          'רק באחד העלים — כלומר באינדקסים $\\lfloor n/2 \\rfloor + 1 \\dots n$',
          'בכל מקום חוץ מ-$A[1]$',
          'תמיד ב-$A[2]$ או $A[3]$'
        ],
        answer: 1,
        explanation: 'לכל צומת פנימי יש לפחות בן אחד שקטן או שווה לו. לכן המינימום (אם האיברים שונים) חייב להיות באחד העלים, אך יכול להיות בכל אחד מהם!'
      },
      {
        id: 'm6-q4',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'מהי הסיבוכיות של מיזוג $k$ רשימות ממוינות שסכום אורכיהן הכולל הוא $n$, באמצעות ערימת מינימום?',
        options: [
          '$O(n \\cdot k)$',
          '$O(n \\log k)$',
          '$O(n \\log n)$',
          '$O(k \\log n)$'
        ],
        answer: 1,
        explanation: 'בערימה יש לכל היותר $k$ איברים בכל רגע. כל אחד מ-$n$ האיברים נכנס ונשלף פעם אחת ב-$O(\\log k)$, סה״כ $O(n\\log k)$.'
      },
      {
        id: 'm6-q5',
        type: 'mcq',
        difficulty: 'קשה',
        question: 'מדוע בשמירה על חציון דינמי משתמשים דווקא ב-$H_{max}$ לחצי הקטן וב-$H_{min}$ לחצי הגדול (ולא להפך)?',
        options: [
          'כי החציון נמצא בגבול שבין שני החצאים: המקסימום של החצי הקטן והמינימום של החצי הגדול — ושניהם נגישים ב-$O(1)$ בראשי הערימות!',
          'כי ערימת מינימום מהירה יותר מערימת מקסימום',
          'כדי לחסוך בזיכרון',
          'אין שום הבדל'
        ],
        answer: 0,
        explanation: 'הראשים של שתי הערימות נפגשים בדיוק באמצע (בחציון), וכך אפשר גם לשלוף חציון ב-$O(1)$ וגם להעביר איבר מערימה לערימה לאיזון ב-$O(\\log n)$!'
      }
    ],
    proofBuilder: {
      id: 'm6-pb1',
      title: 'הוכחת נכונות Max-Heapify ו-Build-Max-Heap (עמ׳ 36)',
      prompt: 'השלימו את שלבי ההוכחה לנכונות <code>build_max_heap</code>:',
      steps: [
        {
          label: 'שלב 1 — על מה מתבצעת האינדוקציה בהוכחת נכונות <code>max_heapify(A, i)</code>?',
          options: [
            'אינדוקציה על גובה הצומת $i$ בערימה (בהנחה שתתי-העצים של שני בניו הם ערימות מקסימום חוקיות)',
            'אינדוקציה על ערך המפתח $A[i]$',
            'אינדוקציה על $n - i$'
          ],
          answer: 0,
          explanation: 'בגובה 0 (עלה) תת-העץ הוא ערימה טריוויאלית. בצעד: החלפה עם הבן הגדול מתקנת את $i$ ומעבירה הפרה אפשרית לבן שגובהו קטן ב-1.'
        },
        {
          label: 'שלב 2 — מהי שמורת הלולאה של <code>build_max_heap</code> (הסורקת מ-$i = \\lfloor n/2 \\rfloor$ מטה ל-$1$)?',
          options: [
            'בתחילת איטרציה $i$, כל צומת $j > i$ הוא שורש של ערימת מקסימום חוקית',
            'בתחילת איטרציה $i$, תת-המערך $A[1..i]$ ממוין',
            'בתחילת איטרציה $i$, $A[1]$ הוא המקסימום'
          ],
          answer: 0,
          explanation: 'באתחול ($i = \\lfloor n/2 \\rfloor$) כל $j > \\lfloor n/2 \\rfloor$ הוא עלה ולכן ערימת מקסימום חוקית! בשימור, שני הבנים $2i, 2i+1 > i$ כבר שורשי ערימות חוקיות, לכן <code>max_heapify(A,i)</code> חוקי והופך גם את $i$ לערימה חוקית.'
        }
      ]
    },
    workshops: [
      {
        id: 'm6-w1',
        title: 'שאלת הגשרים והמשאית (DetectRoad / AddBridge / print)',
        points: 20,
        source: 'סמסטר א׳ תשפ״ה מועד א׳ — שאלה 6ב (חלק ב׳)',
        prompt: `<p>בין ערים $A, B$ יש $m$ כבישים מקבילים $1..m$, ועל כל כביש נבנים גשרים בגבהים חיוביים. תכננו מבנה נתונים התומך ב:</p>
          <ul>
            <li><code>Init(m)</code> — אתחול $m$ כבישים ללא גשרים בזמן $O(m)$.</li>
            <li><code>AddBridge(h, r)</code> — הוספת גשר בגובה $h$ לכביש $r$ בזמן $O(\\log m)$.</li>
            <li><code>DetectRoad(height)</code> — החזרת מספר כביש שבו משאית בגובה <code>height</code> יכולה לעבור (גובה המשאית <strong>קטן ממש</strong> מגובה כל הגשרים בכביש), או $-1$ אם אין כזה — בזמן <strong>$O(1)$!</strong></li>
            <li><code>print(r)</code> — הדפסת כל גבהי הגשרים על כביש $r$ בזמן ליניארי במספר הגשרים שעל כביש $r$.</li>
          </ul>`,
        hints: [
          'מתי משאית בגובה $H$ יכולה לעבור בכביש $r$? אמ״מ $H < \\min(\\text{bridges on } r)$! ואם יש כביש אחד כלשהו שבו היא עוברת — אז היא בוודאות עוברת בכביש שבו ה<strong>מינימום הוא המקסימלי ביותר</strong>!',
          'לכן לכל כביש $r$ מספיק לעקוב אחר <code>minH[r]</code> (מתחיל ב-$+\\infty$), ולהחזיק <strong>Max-Heap</strong> על $m$ הכבישים לפי המפתח <code>minH[r]</code>!',
          'כדי לעדכן כביש $r$ בערימה ב-$O(\\log m)$ כש-<code>h < minH[r]</code>, מחזיקים מערך עזר <code>pos[1..m]</code> שמצביע על מיקום כביש $r$ בערימה, ומבצעים <code>Decrease-Key</code> (= <code>Max-Heapify</code> מטה מהמיקום <code>pos[r]</code>!). בנוסף, מערך של $m$ רשימות מקושרות <code>bridges[r]</code> עבור <code>print(r)</code>!'
        ],
        solutionHtml: `
          <p><strong>אבחנת מפתח:</strong> משאית בגובה <code>height</code> עוברת בכביש $r$ אמ״מ <code>height &lt; minH[r]</code>. קיים כביש חוקי אמ״מ הכביש בעל ה-<code>minH</code> <strong>המקסימלי</strong> (מקסימום של מינימומים!) מאפשר מעבר!</p>
          <p><strong>מבנה הנתונים:</strong></p>
          <ol>
            <li>מערך <code>bridges[1..m]</code> של רשימות מקושרות: <code>bridges[r]</code> שומרת את כל גבהי הגשרים בכביש $r$.</li>
            <li>ערימת מקסימום $H[1..m]$ של זוגות <code>(roadId, minH)</code> המסודרת לפי <code>minH</code>.</li>
            <li>מערך ידיות <code>pos[1..m]</code>: התא <code>pos[r]</code> שומר את האינדקס הנוכחי של כביש $r$ בתוך הערימה $H$ (מתעדכן ב-$O(1)$ בכל <code>swap</code> בערימה).</li>
          </ol>
          <p><strong>מימוש הפעולות וסיבוכיות:</strong></p>
          <ul>
            <li><code>Init(m)</code>: יוצרים $m$ רשימות ריקות, ממלאים $H[r] = (r, +\\infty)$ ו-<code>pos[r] = r</code>. (כבר ערימה חוקית!) זמן: $O(m)$.</li>
            <li><code>AddBridge(h, r)</code>: מוסיפים $h$ לראש <code>bridges[r]</code> ב-$O(1)$. ניגשים ל-<code>idx = pos[r]</code> ב-$O(1)$. אם <code>h &lt; H[idx].minH</code>, מעדכנים <code>H[idx].minH = h</code> ומפעילים <code>Max-Heapify(H, idx)</code> (כי המפתח רק <em>קטן</em>, לכן מחלחל מטה!) תוך עדכון <code>pos</code> בכל החלפה. זמן: $O(\\log m)$.</li>
            <li><code>DetectRoad(height)</code>: בודקים את ראש הערימה <code>(r*, M*) = H[1]</code>. אם <code>height &lt; M*</code> מחזירים <code>r*</code>, אחרת מחזירים <code>-1</code>. זמן: $O(1)$!</li>
            <li><code>print(r)</code>: סורקים ומדפיסים את הרשימה <code>bridges[r]</code>. זמן: $\\Theta(|\\text{bridges}[r]|)$.</li>
          </ul>
        `,
        rubric: [
          { text: 'אבחנת Max-of-Min ושימוש ב-Max-Heap + מערך ידיות <code>pos[1..m]</code> + רשימות גשרים', pts: 10 },
          { text: 'מימוש מדויק וסיבוכיות לכל 4 הפעולות (כולל שמירה על <code>pos</code> בזמן <code>swap</code> ו-$+\\infty$ לכביש ריק)', pts: 10 }
        ],
        pitfalls: [
          'הרצת <code>Decrease-Key</code> בלי מערך <code>pos</code> — חיפוש הכביש $r$ בערימה ייקח $O(m)$ במקום $O(\\log m)$!',
          'שכחה לאתחל כביש ללא גשרים ב-$+\\infty$ (כך שכל משאית עוברת בו).'
        ]
      }
    ]
  },

  /* ============================ MODULE 7 ============================ */
  {
    id: 'm7',
    num: 7,
    title: 'עצי חיפוש בינאריים — Binary Search Trees (BST)',
    subtitle: 'תכונת ה-BST, סריקות, Successor, Insert, Delete וטענת הטווח (Range Lemma)',
    summaryPages: 'עמ׳ 13–14 + השלמת מבחנים (טענת הטווח)',
    examWeight: 'גבוה (בסיס לעצים מאוזנים + חלק א׳)',
    labId: 'avl',
    sections: [
      {
        id: 'm7-s1',
        title: '1. ייצוג, תכונת ה-BST, חיפוש, מינימום/מקסימום וסריקות (עמ׳ 13)',
        badge: 'כיסוי 100%',
        html: `
          <p>לכל צומת $x$ בעץ חיפוש בינארי נשמרים <strong>4 שדות</strong>: <code>key</code>, <code>Left</code>, <code>Right</code>, <code>Parent</code> (שיהיה <code>null</code> רק בשורש).</p>
          <div class="callout theorem">
            <div class="callout-title">📘 תכונת עץ החיפוש הבינארי (BST Property)</div>
            <p>עבור כל צומת $x$ בעץ: כל צומת $y$ בתת-העץ השמאלי של $x$ מקיים $y.\\text{key} \\le x.\\text{key}$, וכל צומת $y$ בתת-העץ הימני של $x$ מקיים $x.\\text{key} \\le y.\\text{key}$. (ולכן כל תת-עץ של BST הוא BST בעצמו!)</p>
          </div>
          <ul>
            <li><strong>חיפוש (Search):</strong> יורדים מהשורש — קטן הולכים שמאלה, גדול ימינה, עד שמוצאים או מגיעים ל-<code>null</code>. זמן: $O(h)$ (ואם מאוזן $O(\\log n)$).</li>
            <li><strong>מינימום / מקסימום:</strong> הצומת השמאלי ביותר / הימני ביותר בעץ. זמן: $O(h)$.</li>
            <li><strong>סריקות עץ (Tree-Traversal — זמן $\\Theta(n)$):</strong>
              <ol>
                <li><code>Inorder-Tree-Walk</code> (שמאל → צומת → ימין): <strong>מדפיס את האיברים בסדר עולה!</strong></li>
                <li><code>Preorder-Tree-Walk</code> (צומת → שמאל → ימין).</li>
                <li><code>Postorder-Tree-Walk</code> (שמאל → ימין → צומת).</li>
              </ol>
            </li>
          </ul>
        `
      },
      {
        id: 'm7-s2',
        title: '2. Successor, Insert ו-Delete (עמ׳ 14)',
        badge: 'כיסוי 100%',
        html: `
          <h3>מציאת האיבר העוקב — <code>Tree-Successor(x)</code> (בזמן $O(h)$)</h3>
          <p>העוקב של $x$ הוא האיבר $y$ הקטן ביותר המקיים $y.\\text{key} > x.\\text{key}$. <strong>3 מקרים:</strong></p>
          <ol>
            <li>אם $x$ הוא המקסימום בעץ — העוקב הוא <code>null</code>.</li>
            <li>אם ל-$x$ <strong>יש בן ימני</strong> — העוקב הוא <strong>המינימום בתת-העץ הימני של $x$</strong>.</li>
            <li>אם ל-$x$ <strong>אין בן ימני</strong> — עולים כלפי מעלה עד האב הקדמון הראשון ש-$x$ נמצא <strong>בתת-העץ השמאלי</strong> שלו (כלומר הפנייה הראשונה "ימינה למעלה").</li>
          </ol>

          <h3>הכנסה — <code>Tree-Insert(T, z)</code> ($O(h)$)</h3>
          <p>יורדים מהשורש לפי השוואת מפתחות עד מיקום פנוי מתחת לעלה ומחברים את הצומת החדש $z$.</p>

          <h3>מחיקה — <code>Tree-Delete(T, z)</code> ($O(h)$, 3 מקרים)</h3>
          <ol>
            <li><strong>ל-$z$ אין ילדים (עלה):</strong> מוחקים את $z$ ומעדכנים את מצביע ההורה ל-<code>null</code>.</li>
            <li><strong>ל-$z$ יש ילד אחד:</strong> מוחקים את $z$ ומחברים את הילד היחיד ישירות להורה של $z$ (bypass).</li>
            <li><strong>ל-$z$ יש שני ילדים:</strong> מוצאים את העוקב $y$ של $z$ (שהוא המינימום בתת-העץ הימני של $z$, ולכן <em>מובטח שאין לו ילד שמאלי!</em>), מנתקים את $y$ (מקרה 1 או 2!), ומעבירים את $y$ למקומו של $z$ עם תתי-העצים של $z$.</li>
          </ol>
        `
      },
      {
        id: 'm7-s3',
        title: '3. השלמה קריטית למבחן: טענת הטווח (Range Lemma)',
        badge: 'מועד ב׳ תשפ״ה שאלה 5!',
        html: `
          <div class="callout exam">
            <div class="callout-title">🔥 טענת הטווח (Range Lemma) — הופיעה ישירות במועד ב׳ תשפ״ה שאלה 5!</div>
            <p><strong>ניסוח הטענה:</strong> יהי $T$ עץ חיפוש בינארי (עם מפתחות שונים). לכל קודקוד $v \\in T$ קיים טווח $(l_v, r_v)$ (כאשר $l_v \\in \\mathbb{R} \\cup \\{-\\infty\\}$ ו-$r_v \\in \\mathbb{R} \\cup \\{+\\infty\\}$) המקיים:</p>
            <ul>
              <li>עבור השורש: הטווח הוא $(-\\infty, +\\infty)$.</li>
              <li>אם הטווח של $v$ הוא $(l_v, r_v)$, אז הטווח של בנו השמאלי הוא $(l_v, v.\\text{key})$ והטווח של בנו הימני הוא $(v.\\text{key}, r_v)$.</li>
              <li><strong>תוכן הטענה:</strong> כל קודקוד $u$ בתת-העץ של $v$ מקיים $l_v < u.\\text{key} < r_v$, <strong>וגם להפך</strong> — כל קודקוד $w$ בעץ כולו שערכו נמצא בטווח $(l_v, r_v)$ <strong>חייב להיות צאצא של $v$</strong> (בתת-העץ של $v$)!</li>
            </ul>
            <p><strong>שימוש להוכחת מועד ב׳ שאלה 5ב:</strong> <em>הוכיחו שאם ל-$x$ יש שני ילדים, אז לעוקב $y$ שלו אין ילד שמאלי!</em></p>
            <p><strong>הוכחה (בעזרת טענת הטווח):</strong> ל-$x$ יש בן ימני $r$, שטווחו $(x.\\text{key}, r_x)$. כל קודקוד בתת-העץ של $r$ גדול מ-$x.\\text{key}$, ולפי טענת הטווח <strong>כל</strong> קודקוד בעץ שערכו בין $x.\\text{key}$ ל-$r_x$ נמצא בתת-העץ של $r$ (ואם $r_x < \\infty$, אז $r_x$ הוא ערך של אב קדמון שגדול מכל תת-העץ של $r$). מכיוון שתת-העץ של $r$ אינו ריק, העוקב $y$ של $x$ נמצא בתת-העץ של $r$, ובפרט $y.\\text{key} \\in (x.\\text{key}, r_x)$ ו-$y$ הוא המינימלי שם. נניח בשלילה של-$y$ יש בן שמאלי $z$: מאחר ש-$z$ בתת-העץ של $r$ (צאצא של $y$), לפי טענת הטווח $x.\\text{key} < z.\\text{key}$, ומאחר ש-$z$ בן שמאלי של $y$, מתקיים $z.\\text{key} < y.\\text{key}$. לכן $x.\\text{key} < z.\\text{key} < y.\\text{key}$ — סתירה לכך ש-$y$ הוא העוקב של $x$! $\\blacksquare$</p>
          </div>
        `
      }
    ],
    quizzes: [
      {
        id: 'm7-q1',
        type: 'mcq',
        difficulty: 'בסיס',
        question: 'איזו סריקה על עץ חיפוש בינארי מדפיסה את כל האיברים בסדר עולה?',
        options: ['Preorder', 'Inorder', 'Postorder', 'BFS'],
        answer: 1,
        explanation: 'Inorder (שמאל → צומת → ימין) מדפיס קודם את כל הקטנים מהצומת, אחר כך את הצומת, ואז את כל הגדולים ממנו.'
      },
      {
        id: 'm7-q2',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'ב-BST עם מפתחות שונים, לקודקוד $x$ יש שני ילדים. איזו טענה נכונה תמיד לגבי העוקב (Successor) $y$ שלו?',
        options: [
          'ל-$y$ אין ילד ימני',
          'ל-$y$ אין ילד שמאלי',
          '$y$ הוא תמיד עלה',
          '$y$ הוא תמיד הבן הימני הישיר של $x$'
        ],
        answer: 1,
        explanation: 'ל-$y$ אין ילד שמאלי (אחרת הילד השמאלי היה בין $x$ ל-$y$, בסתירה לכך ש-$y$ הוא העוקב!). שימו לב ש-$y$ <em>יכול</em> להיות בעל ילד ימני, ולכן הוא לא חייב להיות עלה!'
      },
      {
        id: 'm7-q3',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'מה קורה אם מכניסים $n$ מספרים ממוינים בסדר עולה $1, 2, \\dots, n$ ל-BST רגיל (לא מאוזן)?',
        options: [
          'מתקבל עץ מאוזן בגובה $O(\\log n)$',
          'מתקבלת שרשרת ימנית בגובה $n-1$, והבנייה לוקחת $\\Theta(n^2)$',
          'העץ לא יהיה חוקי',
          'הבנייה לוקחת $\\Theta(n)$'
        ],
        answer: 1,
        explanation: 'האיבר ה-$i$ יורד $i-1$ צעדים ימינה, ולכן הגובה הוא $n-1$ וזמן הבנייה $\\sum_{i=1}^n (i-1) = \\Theta(n^2)$.'
      },
      {
        id: 'm7-q4',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'לצומת $x$ בעץ BST אין בן ימני, והוא אינו המקסימום בעץ. כיצד מוצאים את העוקב שלו?',
        options: [
          'המקסימום בתת-העץ השמאלי שלו',
          'עולים כלפי מעלה עד האב הקדמון הראשון ש-$x$ נמצא בתת-העץ השמאלי שלו',
          'הורה הישיר של $x$ תמיד',
          'עולים עד השורש'
        ],
        answer: 1,
        explanation: 'אם $x$ הוא בן ימני של הורו, ההורה קטן מ-$x$; ממשיכים לעלות עד שמגיעים להורה $p$ ש-$x$ נמצא בצדו השמאלי — אז $p$ גדול מ-$x$ והקטן ביותר שמקיים זאת.'
      },
      {
        id: 'm7-q5',
        type: 'mcq',
        difficulty: 'קשה',
        question: 'איזה מהרצפים הבאים <strong>אינו יכול</strong> להיות רצף המפתחות שנבקר בהם בזמן חיפוש הערך $363$ ב-BST?',
        options: [
          '$2, 252, 401, 398, 330, 344, 397, 363$',
          '$925, 202, 911, 240, 912, 245, 363$',
          '$924, 220, 911, 244, 898, 258, 362, 363$',
          '$935, 278, 347, 621, 299, 392, 358, 363$'
        ],
        answer: 1,
        explanation: 'לפי טענת הטווח! ברצף ב׳: אחרי $911$ הלכנו שמאלה ל-$240$, כלומר הטווח חסום מלמעלה ב-$911$! לכן אסור שיופיע $912$ מתחת ל-$240$! (שאלת טענת הטווח הקלאסית מ-CLRS).'
      }
    ],
    proofBuilder: {
      id: 'm7-pb1',
      title: 'הוכחת נכונות תכונת הטווח (Range Lemma) באינדוקציה על עומק הצומת',
      prompt: 'השלימו את ההוכחה שלכל קודקוד $u$ בתת-העץ של $v$ מתקיים $l_v < u.\\text{key} < r_v$:',
      steps: [
        {
          label: 'בסיס האינדוקציה (עומק 0 — השורש):',
          options: [
            'טווח השורש הוא $(-\\infty, +\\infty)$, ולכן כל מפתח ממשי בעץ מקיים $-\\infty < u.\\text{key} < +\\infty$',
            'לשורש אין ילדים ולכן הטווח ריק',
            'ערך השורש הוא 0'
          ],
          answer: 0,
          explanation: 'כל קודקוד בעץ הוא מספר סופי ולכן נמצא בטווח $(-\\infty, +\\infty)$.'
        },
        {
          label: 'צעד האינדוקציה (מעבר מ-$v$ לבנו השמאלי $w = v.\\text{left}$):',
          options: [
            'כל $u$ בתת-העץ של $w$ נמצא גם בתת-העץ של $v$ (לכן $l_v < u.\\text{key} < r_v$ מהנחת האינדוקציה), וגם בתת-העץ השמאלי של $v$ (לכן מתכונת ה-BST $u.\\text{key} < v.\\text{key}$), ומכאן $l_v < u.\\text{key} < v.\\text{key}$',
            'מתקיים $u.\\text{key} > v.\\text{key}$',
            'אין קשר בין טווח $w$ לטווח $v$'
          ],
          answer: 0,
          explanation: 'שילוב הנחת האינדוקציה עם תכונת ה-BST מצמצם את הגבול העליון ל-$v.\\text{key}$ (ובאופן סימטרי לבן הימני מצמצם את התחתון ל-$v.\\text{key}$).'
        }
      ]
    },
    workshops: [
      {
        id: 'm7-w1',
        title: 'יישום טענת הטווח — שאלה 5 ממועד ב׳ תשפ״ה',
        points: 10,
        source: 'מועד ב׳ סמסטר ב׳ תשפ״ה — חלק א׳ שאלה 5',
        prompt: `<p>א. נסחו במדויק את <strong>טענת הטווח</strong> עבור עצי חיפוש בינאריים.<br/>
          ב. הוכיחו בעזרת טענת הטווח שאם לקודקוד $v$ בעץ חיפוש בינארי יש שני ילדים, אז לעוקב שלו אין ילד שמאלי.</p>`,
        hints: [
          'בסעיף א׳: ציינו כיצד מוגדר הטווח $(l_v, r_v)$ רקורסיבית מהשורש, ואת שני הכיוונים (כל צאצא בטווח, וכל צומת בעץ שבטווח הוא צאצא!).',
          'בסעיף ב׳: הראו תחילה שהעוקב $s$ של $v$ חייב להימצא בתת-העץ הימני של $v$ (בעזרת טענת הטווח על $v.\\text{right}$).',
          'הניחו בשלילה של-$s$ יש בן שמאלי $u$, והראו ש-$v.\\text{key} < u.\\text{key} < s.\\text{key}$ — סתירה!'
        ],
        solutionHtml: `
          <p><strong>א. טענת הטווח:</strong> נגדיר לכל צומת $v$ טווח פתוח $(l_v, r_v)$: לשורש $(-\\infty, +\\infty)$; לבן שמאלי של $v$: $(l_v, v.\\text{key})$; לבן ימני של $v$: $(v.\\text{key}, r_v)$. אזי קודקוד $u \\in T$ נמצא בתת-העץ של $v$ <strong>אם ורק אם</strong> $u.\\text{key} \\in (l_v, r_v)$.</p>
          <p><strong>ב. הוכחה:</strong> ל-$v$ יש בן ימני $w$, ולכן הטווח של $w$ הוא $(v.\\text{key}, r_v)$ ותת-העץ של $w$ אינו ריק (מכיל לפחות את $w$). לפי טענת הטווח, כל איבר בתת-העץ של $w$ מקיים $v.\\text{key} < z.\\text{key} < r_v$, וכל איבר מחוץ לתת-העץ של $w$ שגדול מ-$v.\\text{key}$ חייב להיות $\\ge r_v$ (גדול מכל תת-העץ של $w$). לכן העוקב $s$ של $v$ נמצא בהכרח בתת-העץ של $w$.</p>
          <p>נניח בשלילה של-$s$ יש בן שמאלי $u$. אזי $u$ נמצא גם הוא בתת-העץ של $w$, ומטענת הטווח $u.\\text{key} > v.\\text{key}$. מאידך, $u$ בתת-העץ השמאלי של $s$ ולכן $u.\\text{key} < s.\\text{key}$. קיבלנו $v.\\text{key} < u.\\text{key} < s.\\text{key}$, בסתירה לכך ש-$s$ הוא העוקב של $v$. $\\blacksquare$</p>
        `,
        rubric: [
          { text: 'ניסוח מלא ומדויק של טענת הטווח (הגדרת הטווח + שקילות/הכלה)', pts: 5 },
          { text: 'הוכחה שהעוקב בתת-העץ הימני והגעה לסתירה $v.\\text{key} < u.\\text{key} < s.\\text{key}$', pts: 5 }
        ],
        pitfalls: [
          'שכחה לנמק <em>למה</em> העוקב נמצא בתת-העץ הימני של $v$ (ולא באב קדמון של $v$).'
        ]
      }
    ]
  },

  /* ============================ MODULE 8 ============================ */
  {
    id: 'm8',
    num: 8,
    title: 'עצים מאוזנים — AVL ועצים אדומים-שחורים',
    subtitle: 'AVL (הפרשי גובה, 4 רוטציות, הכנסה, מחיקה, גובה ב-O(log n), הרחבת AVL) ועצים אדומים-שחורים',
    summaryPages: 'עמ׳ 15–16 + מועדי תשפ״ה',
    examWeight: 'קריטי (חלק א׳ + חלק ב׳ בכל מבחן!)',
    labId: 'avl',
    sections: [
      {
        id: 'm8-s1',
        title: '1. עצי AVL: הגדרה, גובה Θ(log n) וטבלת 4 הרוטציות (עמ׳ 15)',
        badge: 'כיסוי 100%',
        html: `
          <div class="callout theorem">
            <div class="callout-title">📘 הגדרת עץ AVL והפרש גובה $hd(x)$</div>
            <p>עץ חיפוש בינארי $T$ הוא עץ <strong>AVL</strong> אם הוא ריק, או שתתי-העצים השמאלי והימני שלו הם עצי AVL ולכל צומת $v \\in T$ מתקיים:</p>
            $$|h(v.\\text{left}) - h(v.\\text{right})| \\le 1$$
            <p><strong>הגדרת הפרש גובה / גורם איזון ($hd$ או $bf$):</strong> עבור עץ ריק $h = -1$, עבור עלה $h = 0$ ו-$hd(x) = 0$, ולכל צומת פנימי $hd(x) = h(x.\\text{left}) - h(x.\\text{right})$. בעץ AVL תקין תמיד $hd(x) \\in \\{-1, 0, 1\\}$.</p>
            <p><strong>משפט:</strong> הגובה של עץ AVL בעל $n$ צמתים הוא <strong>$\\Theta(\\log n)$</strong>! (<em>הוכחת פיבונאצ׳י:</em> מספר הצמתים המינימלי בעץ AVL בגובה $h$ מקיים $N(h) = 1 + N(h-1) + N(h-2) \\ge 2 N(h-2) \\implies N(h) \\ge 2^{h/2} \\implies h \\le 2\\log_2 n$).</p>
          </div>

          <h3>טבלת 4 הרוטציות (בזמן $O(1)$ כ״א — עמ׳ 15)</h3>
          <p>נסמן רוטציה ימנית סביב $v$ ב-$R(v)$ ורוטציה שמאלית ב-$L(v)$:</p>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>$hd(v)$</th><th>$hd(v.\\text{left})$</th><th>$hd(v.\\text{right})$</th><th>סוג הרוטציה</th><th>הפעולות</th></tr></thead>
              <tbody>
                <tr><td>$+2$</td><td>$0$ או $+1$</td><td>לא רלוונטי</td><td><strong>LL</strong></td><td>$R(v)$</td></tr>
                <tr><td>$+2$</td><td>$-1$</td><td>לא רלוונטי</td><td><strong>LR</strong></td><td>$L(v.\\text{left})$ ואז $R(v)$</td></tr>
                <tr><td>$-2$</td><td>לא רלוונטי</td><td>$+1$</td><td><strong>RL</strong></td><td>$R(v.\\text{right})$ ואז $L(v)$</td></tr>
                <tr><td>$-2$</td><td>לא רלוונטי</td><td>$0$ או $-1$</td><td><strong>RR</strong></td><td>$L(v)$</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout warning">
            <div class="callout-title">⚠️ הבדל קריטי בין הכנסה למחיקה ב-AVL (מועד א׳ סמסטר ב׳ שאלה 3!)</div>
            <ul>
              <li><strong>בהכנסה (Insert):</strong> עולים מהעלה החדש אל השורש. ברגע שמבצעים <strong>רוטציה אחת</strong> (יחידה LL/RR או כפולה LR/RL) בצומת הלא-מאוזן הראשון, גובה תת-העץ חוזר לקדמותו ולכן <strong>אפשר לעצור מיד!</strong> (לכל היותר $O(1)$ רוטציות!).</li>
              <li><strong>במחיקה (Delete):</strong> מוחקים כמו ב-BST, ועולים מהאב של הצומת שהוסר פיזית עד השורש. שימו לב: לאחר רוטציה במחיקה, גובה תת-העץ <strong>עשוי לקטון ב-1</strong>, מה שיכול לשבור איזון אצל אביו! לכן <strong>חייבים להמשיך לבדוק ולאזן עד השורש</strong> ($O(\\log n)$ רוטציות במקרה הגרוע). בנוסף, שימו לב למקרה $hd(v.\\text{left}) = 0$ או $hd(v.\\text{right}) = 0$ שמופיע דווקא במחיקה!</li>
            </ul>
          </div>
        `
      },
      {
        id: 'm8-s2',
        title: '2. טריקים של מבחני 67109 על AVL: חישוב גובה ב-O(log n) והרחבת AVL',
        badge: 'חלק א׳ + חלק ב׳',
        html: `
          <div class="callout exam">
            <div class="callout-title">🔥 טריק #1 (סמסטר א׳ תשפ״ה שאלה 3): מציאת גובה עץ AVL ב-$O(\\log n)$ רק בעזרת $bf$!</div>
            <p>נתון שורש $x$ של עץ AVL שכל צומת בו שומר רק <code>left</code>, <code>right</code>, <code>key</code> ו-<code>bf</code> ($= h(left) - h(right)$), <strong>בלי שדה גובה</strong>! איך מוצאים את גובה העץ ב-$O(\\log n)$?</p>
            <p><strong>הרעיון המבריק:</strong> יורדים תמיד לצד ה<strong>גבוה יותר</strong> (או כל צד אם $bf = 0$)! כי $h(v) = 1 + \\max(h(v.left), h(v.right))$:</p>
            <ul>
              <li>אם $bf(v) \\ge 0$ (כלומר $h(left) \\ge h(right)$) — יורדים ל-<code>v.left</code>.</li>
              <li>אם $bf(v) < 0$ (כלומר $h(right) > h(left)$) — יורדים ל-<code>v.right</code>.</li>
            </ul>
            <p>סופרים את מספר הצעדים עד שמגיעים ל-<code>null</code> (ומחסירים 1 כי גובה עץ ריק הוא $-1$ ועלה הוא $0$). מאחר שיורדים במסלול אחד בלבד וגובה AVL הוא $\\Theta(\\log n)$, זמן הריצה הוא <strong>$O(\\log n)$</strong>!</p>
          </div>

          <div class="callout exam">
            <div class="callout-title">🔥 טריק #2 (סמסטר ב׳ מועד א׳ חלק ב׳ שאלה 1ב-ג): הרחבת עץ AVL (Augmentation)</div>
            <p><strong>כלל הזהב להרחבת עץ AVL:</strong> ניתן לשמור בכל צומת $v$ מידע נוסף $f(v)$ בלי לפגוע בסיבוכיות $O(\\log n)$ אם ניתן לעדכן את $f(v)$ ב-$O(1)$ מתוך $v$ ובניו (כמו <code>size</code>, <code>sum</code>, <code>min</code>, <code>max</code>) — או באמצעות עדכון של מספר קבוע של צמתים (למשל העוקב והקודם!).</p>
            <p><strong>דוגמת המבחן (הפרש לעוקב + IsArithmetic ב-$O(1)$):</strong></p>
            <ul>
              <li><em>שלב א׳:</em> בכל צומת $v$ ב-AVL שומרים <code>diff(v) = succ(v).key - v.key</code> (או <code>null</code> למקסימום). ברוטציות — סדר המפתחות לא משתנה ולכן <strong><code>diff</code> לא משתנה כלל ברוטציות!</strong> בהכנסת $x$: מוצאים <code>pred(x)</code> ו-<code>succ(x)</code> ב-$O(\\log n)$, ומעדכנים רק את <code>diff(pred(x))</code> ואת <code>diff(x)</code>! במחיקת $x$: מעדכנים רק את <code>diff(pred(x))</code> להיות <code>succ(x).key - pred(x).key</code> (או <code>null</code>).</li>
              <li><em>שלב ב׳ (IsArithmetic ב-$O(1)$!):</em> קבוצת מספרים יוצרת סדרה חשבונית כאשר היא ממוינת <strong>אם ורק אם כל ההפרשים <code>diff</code> (שאינם null) שווים זה לזה!</strong> (כלומר יש לכל היותר 1 ערך הפרש שונה!). שומרים בנוסף <strong>טבלת גיבוב</strong> של ההפרשים <code>DiffCounts[d] = count</code> ומונה <code>numDistinctDiffs</code>. בכל <code>Insert/Delete</code> ב-AVL משתנים לכל היותר 2 הפרשים $\\implies$ מעדכנים ב-$H$ ב-$O(1)$ בתוחלת! ו-<code>IsArithmetic()</code> פשוט בודק <code>numDistinctDiffs &lt;= 1</code> בזמן <strong>$O(1)$ במקרה הגרוע!</strong></li>
            </ul>
          </div>
        `
      },
      {
        id: 'm8-s3',
        title: '3. עצים אדומים-שחורים — Red-Black Trees (עמ׳ 15–16)',
        badge: 'כיסוי 100%',
        html: `
          <div class="callout theorem">
            <div class="callout-title">📘 4 האקסיומות של עץ אדום-שחור (עמ׳ 15)</div>
            <p>עץ חיפוש בינארי שבו לכל קודקוד צבע (אדום או שחור), המקיים:</p>
            <ol>
              <li>כל קודקוד הוא שחור או אדום.</li>
              <li><strong>השורש הוא שחור.</strong></li>
              <li><strong>כל הבנים של קודקוד אדום הם שחורים</strong> (אין שני אדומים רצופים!).</li>
              <li><strong>כל המסלולים מקודקוד $v$ לכל צאצא עלה (NIL) שלו מכילים אותה כמות של קודקודים שחורים.</strong></li>
            </ol>
          </div>

          <h3>הגדרות וכל 5 התכונות מהסיכום (עמ׳ 16)</h3>
          <p>נגדיר $n(v)$ כמספר הקודקודים בתת-העץ של $v$ כולל $v$, ואת <strong>הגובה השחור $bh(v)$</strong> כמספר הקודקודים השחורים <em>לא כולל $v$</em> במסלול מ-$v$ לעלה צאצא שלו.</p>
          <ol>
            <li>לכל קודקוד $v$ מתקיים: $\\left\\lceil \\frac{h(v)}{2} \\right\\rceil \\le bh(v) \\le h(v)$ (כי לפחות חצי מהצמתים במסלול שחורים — אין שני אדומים רצופים!).</li>
            <li>עבור קודקוד $v$ עם בן $w$:
              $$bh(w) = \\begin{cases} bh(v) - 1 & w \\text{ is black} \\\\ bh(v) & w \\text{ is red} \\end{cases}$$</li>
            <li><strong>תכונת המפתח (אינדוקציה):</strong> לכל קודקוד $v$ מתקיים $n(v) \\ge 2^{bh(v)} - 1$.</li>
            <li>לכל קודקוד $v$ מתקיים: $h(v) \\le 2 \\cdot \\log_2(n(v) + 1) + 1$ (ובגרסת NIL-leaves: $h \\le 2\\log_2(n+1)$).</li>
            <li>מסקנה: אם יש $n$ איברים בעץ אדום-שחור וגובהו $h$, אזי <strong>$h = O(\\log n)$</strong>!</li>
          </ol>
          <div class="callout proof">
            <div class="callout-title">✅ הוכחת תכונה 3 ($n(v) \\ge 2^{bh(v)} - 1$) וגזירת $h = O(\\log n)$</div>
            <p><strong>באינדוקציה על גובה $v$:</strong> בסיס: אם $v$ עלה ריק ($h=-1$ או עלה עם $bh=0$): $n(v) \\ge 2^0 - 1 = 0$. צעד: לכל בן $w$ של $v$ מתקיים $bh(w) \\ge bh(v) - 1$. מהנחת האינדוקציה על שני הבנים:</p>
            $$n(v) = 1 + n(v.\\text{left}) + n(v.\\text{right}) \\ge 1 + (2^{bh(v)-1} - 1) + (2^{bh(v)-1} - 1) = 2^{bh(v)} - 1$$
            <p>מכאן $n(v) + 1 \\ge 2^{bh(v)} \\ge 2^{h(v)/2} \\implies h(v) \\le 2\\log_2(n(v)+1) = O(\\log n)$. $\\blacksquare$</p>
          </div>
        `
      }
    ],
    quizzes: [
      {
        id: 'm8-q1',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'בעץ AVL נתון קודקוד $v$ שגורם האיזון שלו $hd(v) = -2$ ולבנו הימני $hd(v.\\text{right}) = +1$. איזו רוטציה נדרשת?',
        options: [
          'LL — $R(v)$',
          'RR — $L(v)$',
          'RL — קודם $R(v.\\text{right})$ ואז $L(v)$',
          'LR — קודם $L(v.\\text{left})$ ואז $R(v)$'
        ],
        answer: 2,
        explanation: 'מטבלת הרוטציות בעמ׳ 15: $hd(v) = -2$ אומר שהצד הימני כבד יותר, ו-$hd(v.\\text{right}) = +1$ אומר שתת-העץ השמאלי של הבן הימני כבד יותר $\\implies$ מקרה RL: $R(v.\\text{right})$ ואז $L(v)$!'
      },
      {
        id: 'm8-q2',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'כמה רוטציות לכל היותר יכולות להתבצע בפעולת <strong>הכנסה</strong> בודדת לעץ AVL, וכמה בפעולת <strong>מחיקה</strong> בודדת?',
        options: [
          'הכנסה: $O(\\log n)$, מחיקה: $O(1)$',
          'הכנסה: $O(1)$ (רוטציה אחת בודדת או כפולה), מחיקה: $O(\\log n)$',
          'שתיהן $O(1)$ תמיד',
          'שתיהן $O(n)$'
        ],
        answer: 1,
        explanation: 'בהכנסה, האיזון הראשון מחזיר את גובה תת-העץ לערכו הקודם ולכן עוצרים! במחיקה, גובה תת-העץ יכול לרדת ב-1 ולהצריך רוטציות נוספות עד השורש.'
      },
      {
        id: 'm8-q3',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'איזו טענה נכונה תמיד לגבי עץ אדום-שחור חוקי?',
        options: [
          'גובהו תמיד שווה לגובה עץ AVL על אותם מפתחות',
          'המסלול הארוך ביותר מהשורש לעלה ארוך לכל היותר פי 2 מהמסלול הקצר ביותר',
          'כל העלים הם אדומים',
          'לכל קודקוד שחור יש לפחות בן אחד אדום'
        ],
        answer: 1,
        explanation: 'בכל מסלול יש בדיוק $bh(\\text{root})$ צמתים שחורים (ולכן הקצר ביותר באורך $\\ge bh$), ובגלל שאין שני אדומים רצופים הארוך ביותר באורך $\\le 2 \\cdot bh$!'
      },
      {
        id: 'm8-q4',
        type: 'mcq',
        difficulty: 'מבחן',
        question: 'מדוע שמירת שדה <code>diff(v) = succ(v).key - v.key</code> בצמתי AVL אינה דורשת שום עדכון בעת ביצוע רוטציה $L(v)$ או $R(v)$?',
        options: [
          'כי רוטציות ב-AVL שומרות על סדר ה-Inorder של המפתחות, ולכן העוקב של כל צומת נותר זהה לחלוטין!',
          'כי רוטציות משנות רק את צבעי הצמתים',
          'כי <code>diff</code> תלוי רק בגובה הצומת',
          'זה לא נכון — חייבים לעדכן את <code>diff</code> ברוטציה'
        ],
        answer: 0,
        explanation: 'רוטציה משנה רק את מבנה המצביעים (אב/בן) אך משמרת במדויק את סדר ה-Inorder — ולכן העוקב של כל קודקוד נשאר בדיוק אותו קודקוד!'
      },
      {
        id: 'm8-q5',
        type: 'mcq',
        difficulty: 'בינוני',
        question: 'אם לעץ אדום-שחור יש גובה שחור $bh(\\text{root}) = 4$, מהו המספר המינימלי של צמתים פנימיים $n$ בעץ?',
        options: ['$4$', '$8$', '$15$', '$31$'],
        answer: 2,
        explanation: 'מתכונה 3 (עמ׳ 16): $n(v) \\ge 2^{bh(v)} - 1 = 2^4 - 1 = 15$ (מתקבל כשכל הצמתים שחורים ויוצרים עץ בינארי מלא בגובה 3).'
      }
    ],
    proofBuilder: {
      id: 'm8-pb1',
      title: 'הוכחת נכונות אלגוריתם חישוב גובה עץ AVL ב-O(log n) באמצעות bf בלבד',
      prompt: 'השלימו את ההוכחה לשאלה 3 ממבחן סמסטר א׳ תשפ״ה:',
      steps: [
        {
          label: 'שלב 1 — קשר הגובה בין $v$ לשני בניו:',
          options: [
            'אם $bf(v) = h(v.\\text{left}) - h(v.\\text{right}) \\ge 0$ אז $h(v) = 1 + h(v.\\text{left})$; אחרת $h(v) = 1 + h(v.\\text{right})$',
            'תמיד $h(v) = h(v.\\text{left}) + h(v.\\text{right})$',
            '$h(v) = |bf(v)|$'
          ],
          answer: 0,
          explanation: 'גובה צומת הוא תמיד $1 + \\max(h(\\text{left}), h(\\text{right}))$, והסימן של $bf(v)$ מגלה מיד ב-$O(1)$ איזה בן גבוה יותר!'
        },
        {
          label: 'שלב 2 — מדוע האלגוריתם רץ ב-$O(\\log n)$?',
          options: [
            'בכל איטרציה יורדים רמה אחת למטה בעץ ב-$O(1)$ זמן; מספר הצעדים שווה בדיוק ל-$h(T)+1$, ומכיוון ש-$T$ הוא עץ AVL מתקיים $h(T) = \\Theta(\\log n)$',
            'כי מבצעים חיפוש בינארי על המפתחות',
            'כי בודקים רק את השורש ושני בניו'
          ],
          answer: 0,
          explanation: 'יורדים לאורך מסלול בודד מהשורש לעלה העמוק ביותר, שאורכו $h(T) = O(\\log n)$.'
        }
      ]
    },
    workshops: [
      {
        id: 'm8-w1',
        title: 'תכנון ADT סדרה חשבונית — Insert, Delete ב-O(log n) ו-IsArithmetic ב-O(1)',
        points: 24,
        source: 'סמסטר ב׳ מועד א׳ תשפ״ה — חלק ב׳ שאלה 1ב-ג',
        prompt: `<p>תכננו מבנה נתונים לקבוצה של עד $n$ מספרים התומך ב:</p>
          <ul>
            <li><code>Insert(x)</code> — $O(\\log n)$ בתוחלת</li>
            <li><code>Delete(x)</code> — $O(\\log n)$ בתוחלת</li>
            <li><code>IsArithmetic()</code> — מחזיר <code>True</code> אמ״מ המספרים במבנה יוצרים סדרה חשבונית כאשר הם ממוינים (לקבוצה בגודל $\\le 2$ תמיד <code>True</code>) — בזמן <strong>$O(1)$</strong>!</li>
          </ul>
          <p>(שימו לב גם למקרה של כפילויות אם מותרים ערכים זהים או הניחו קבוצה של איברים שונים והסבירו!)</p>`,
        hints: [
          'מתי $k$ מספרים ממוינים $a_1 < a_2 < \\dots < a_k$ יוצרים סדרה חשבונית? אמ״מ כל ההפרשים העוקבים $d_i = a_{i+1} - a_i$ שווים זה לזה!',
          'שמרו עץ AVL של האיברים שבו לכל צומת נשמר <code>diff</code> (ההפרש בינו לעוקבו), וגם טבלת גיבוב אוניברסלית $H$ הסופרת כמה פעמים מופיע כל הפרש $d$ + מונה <code>distinctDiffs</code>.',
          'ב-<code>Insert(x)</code>: אם $x$ נופל בין $p$ ל-$s$, מסירים מ-$H$ את ההפרש הישן $s-p$, ומוסיפים ל-$H$ את שני ההפרשים החדשים $x-p$ ו-$s-x$! ב-<code>Delete(x)</code> עושים את ההפך בדיוק!'
        ],
        solutionHtml: `
          <p><strong>מבנה הנתונים:</strong></p>
          <ol>
            <li><strong>עץ AVL מורחב $T$:</strong> כל צומת שומר <code>key</code> ו-<code>diff</code> (ההפרש ל-<code>succ(v)</code>, או <code>null</code> למקסימום).</li>
            <li><strong>טבלת גיבוב אוניברסלית $H$:</strong> ממפה כל הפרש $d$ למספר הפעמים שהוא מופיע כרגע ב-<code>diff</code> של צמתי $T$.</li>
            <li><strong>מונה <code>distinctDiffs</code>:</strong> מספר המפתחות ב-$H$ בעלי מונה $> 0$.</li>
          </ol>
          <p><strong>פונקציות עזר על $H$ ($O(1)$ בתוחלת):</strong></p>
          <pre class="code-block">AddDiff(d):
    if d == null: return
    if d not in H or H[d] == 0:
        H[d] = 1
        distinctDiffs += 1
    else:
        H[d] += 1

RemoveDiff(d):
    if d == null: return
    H[d] -= 1
    if H[d] == 0:
        delete d from H
        distinctDiffs -= 1</pre>
          <p><strong>הפעולות:</strong></p>
          <ul>
            <li><code>Insert(x)</code>: (אם $x$ כבר ב-$T$ — אין שינוי בקבוצה). מכניסים $x$ ל-$T$ ב-$O(\\log n)$, מוצאים <code>p = Predecessor(x)</code> ו-<code>s = Successor(x)</code> ב-$O(\\log n)$. אם $p$ קיים: <code>RemoveDiff(p.diff)</code>, מעדכנים <code>p.diff = x - p.key</code>, קוראים <code>AddDiff(p.diff)</code>. אם $s$ קיים: מעדכנים <code>x.diff = s.key - x</code> וקוראים <code>AddDiff(x.diff)</code>, אחרת <code>x.diff = null</code>. <strong>סה״כ $O(\\log n)$ בתוחלת!</strong></li>
            <li><code>Delete(x)</code>: מוצאים $x, p, s$ ב-$O(\\log n)$. קוראים <code>RemoveDiff(x.diff)</code>. אם $p$ קיים: <code>RemoveDiff(p.diff)</code>, מעדכנים <code>p.diff = (s != null ? s.key - p.key : null)</code>, קוראים <code>AddDiff(p.diff)</code>. מוחקים $x$ מ-$T$ ב-$O(\\log n)$. <strong>סה״כ $O(\\log n)$ בתוחלת!</strong></li>
            <li><code>IsArithmetic()</code>: מחזירים <code>distinctDiffs &lt;= 1</code> — <strong>$O(1)$!</strong> (לגודל $0,1,2$ יש $0$ או $1$ הפרשים ולכן <code>True</code>; לגודל $\\ge 3$ יש בדיוק הפרש יחיד אמ״מ זו סדרה חשבונית!).</li>
          </ul>
        `,
        rubric: [
          { text: 'אבחנת השקילות: סדרה חשבונית $\\iff$ לכל היותר הפרש עוקב ייחודי אחד', pts: 6 },
          { text: 'שילוב AVL מורחב עם <code>diff</code> + טבלת גיבוב $H$ + מונה <code>distinctDiffs</code>', pts: 6 },
          { text: 'פסאודו-קוד מלא ונכון של <code>Insert</code> ו-<code>Delete</code> כולל מקרי קצה ($p=\\text{null}$, $s=\\text{null}$)', pts: 8 },
          { text: 'הוכחת סיבוכיות $O(\\log n)$ בתוחלת ו-$O(1)$ ל-<code>IsArithmetic</code>', pts: 4 }
        ],
        pitfalls: [
          'שכחה לטפל במקרי קצה כשהאיבר המוכנס/נמחק הוא המינימום ($p = \\text{null}$) או המקסימום ($s = \\text{null}$)!',
          'שכחה לציין שרוטציות ב-AVL אינן משנות את שדות <code>diff</code>.'
        ]
      }
    ]
  }
);
