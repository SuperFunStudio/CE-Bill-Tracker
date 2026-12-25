/**
 * The publisher's name for a law's official source link ("Official source: EUR-Lex"). The database
 * holds only the URL, so the name comes from its host. A host not listed here shows as the bare host
 * name, which is still accurate; add publishers here as they come up.
 */
const PUBLISHERS: [RegExp, string][] = [
  [/(^|\.)eur-lex\.europa\.eu$/, 'EUR-Lex'],
  [/(^|\.)naturvardsverket\.se$/, 'Swedish Environmental Protection Agency'],
  [/(^|\.)riksdagen\.se$/, 'Swedish Parliament (Riksdagen)'],
  [/(^|\.)camara\.leg\.br$/, 'Brazilian Chamber of Deputies'],
  [/(^|\.)senado\.leg\.br$/, 'Brazilian Federal Senate'],
  [/(^|\.)planalto\.gov\.br$/, 'Presidency of Brazil (Planalto)'],
  [/(^|\.)legislature\.mi\.gov$/, 'Michigan Legislature'],
  [/(^|\.)leginfo\.legislature\.ca\.gov$/, 'California Legislative Information'],
  [/(^|\.)nysenate\.gov$/, 'New York State Senate'],
  [/(^|\.)congress\.gov$/, 'Congress.gov'],
  [/(^|\.)federalregister\.gov$/, 'Federal Register'],
  [/(^|\.)legislation\.gov\.uk$/, 'legislation.gov.uk'],
  [/(^|\.)legifrance\.gouv\.fr$/, 'Légifrance'],
  [/(^|\.)gesetze-im-internet\.de$/, 'Gesetze im Internet (German Federal Ministry of Justice)'],
  [/(^|\.)e-gov\.go\.jp$/, 'e-Gov Japan'],
  [/(^|\.)dof\.gob\.mx$/, 'Diario Oficial de la Federación (Mexico)'],
  [/(^|\.)fao\.org$/, 'FAOLEX (FAO)'],
  [/(^|\.)legiscan\.com$/, 'LegiScan'],
  [/(^|\.)web\.archive\.org$/, 'Internet Archive'],
];

export function sourcePublisher(href: string | null | undefined): string | null {
  if (!href) return null;
  let host: string;
  try {
    host = new URL(href).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return null;
  }
  return PUBLISHERS.find(([re]) => re.test(host))?.[1] ?? host;
}
