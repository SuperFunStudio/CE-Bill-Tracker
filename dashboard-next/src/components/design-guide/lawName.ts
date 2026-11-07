/** US bill numbers read well (SB-54); foreign corpus IDs (JORFTEXT000043458675, 31999D0652) don't,
 *  so those show a shortened title instead. */
export function lawName(s: { bill_number: string | null; bill_title: string | null; jurisdiction: string }): string {
  const n = s.bill_number || '';
  if (n && (s.jurisdiction.startsWith('US-') || n.length <= 12) && !/^\d{5}[A-Z]\d{4}$/.test(n)) return n;
  let t = (s.bill_title || n || 'Source law').trim();
  // EUR-Lex titles: "REGULATION (EU) 2025/40 OF THE EUROPEAN PARLIAMENT AND OF THE COUNCIL of …"
  t = t.split(/ of the European Parliament| of the Council/i)[0];
  const letters = t.replace(/[^A-Za-z]/g, '');
  if (letters && letters === letters.toUpperCase()) {
    t = t.toLowerCase().replace(/^\w/, c => c.toUpperCase()).replace(/\((eu|eec|ec)\)/g, m => m.toUpperCase());
  }
  return t.length > 70 ? `${t.slice(0, 68).trimEnd()}…` : t;
}
