/** Topics in the order they were taught, and the names of the mistake types. */
export const TOPICS = {
  math: [
    ['eq', 'העברת אגפים ומשוואות', 'x+5=9'], ['pow', 'חזקות ושורשים', 'a^{m+n}'], ['short', 'כפל מקוצר וטרינום', '(a+b)^2'], ['log', 'לוג ו-ln', '\\ln x'],
    ['line', 'ישר, פרבולה ומערכות', 'ax+b'], ['lim0', 'גבול: אפס חלקי אפס', '\\tfrac00'], ['liminf', 'חזקה למעלה, חזקה למטה', '\\tfrac{x^3}{x^2}'], ['conj', 'שורש פחות שורש', '\\sqrt a-\\sqrt b'],
    ['elim', 'הכלל של e', '1^\\infty'], ['dtab', 'נגזרות: הטבלה', "y'"], ['dchain', 'מכפלה, מנה ונגזרת פנימית', "u'v"], ['invest', 'חקירת פונקציה', '\\nearrow\\searrow'], ['lop', 'לופיטל', "\\tfrac{u'}{v'}"], ['integ', 'אינטגרלים', '\\int'],
  ],
  alg: [
    ['rowred', 'דירוג', 'R_1{+}R_2'], ['noinf', 'אינסוף או אין פתרון', 't,s'], ['matops', 'כפל וחיבור מטריצות', 'A\\cdot B'], ['inv', 'מטריצה הפוכה', 'A^{-1}'],
    ['det', 'דטרמיננטה', '|A|'], ['cramer', 'כלל קרמר', '\\tfrac{|A_1|}{|A|}'], ['param', 'שאלת הפרמטר', 'a=?'],
  ],
};
export const SUBJ = { math: 'מתמטיקה א׳', alg: 'אלגברה ליניארית' };
export const topic = id => { for (const s in TOPICS) { const t = TOPICS[s].find(x => x[0] === id); if (t) return { id, name: t[1], icon: t[2], sub: s }; } };
export const TAGS = {
  sign: 'סימנים: פלוס ומינוס', move: 'העברת אגפים', expand: 'פתיחת סוגריים', short: 'כפל מקוצר', tri: 'פירוק טרינום', pow: 'חוקי חזקות', root: 'שורשים', log: 'לוג ו-ln', frac: 'שברים: מונה ומכנה', calc: 'טעויות חישוב', eq: 'פתרון משוואות', line: 'ישר ונקודות',
  subst: 'הצבה בגבול', inf: 'חזקה למעלה או למטה', conj: 'צמוד', erule: 'הכלל של e', lop: 'לופיטל', der: 'טבלת הנגזרות', chain: 'נגזרת פנימית', prod: 'כלל המכפלה', quot: 'כלל המנה', domain: 'תחום הגדרה', mono: 'עלייה וירידה', ext: 'נקודות קיצון', asym: 'אסימפטוטות', order: 'סדר החקירה', integ: 'אינטגרלים',
  row: 'פעולות שורה', types: 'כמה פתרונות יש', param: 'אותיות ופרמטר', matops: 'פעולות על מטריצות', mul: 'כפל מטריצות', inv: 'מטריצה הפוכה', det: 'דטרמיננטה', cramer: 'קרמר', tf: 'נכון או לא נכון', fact: 'נוסחאות בעל פה',
};
