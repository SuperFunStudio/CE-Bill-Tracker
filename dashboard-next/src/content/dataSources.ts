/**
 * The publishers Atlas Circular draws law from, and what their own reuse terms say. Rendered on
 * /data-license#sources. Research pass 2026-12-18; the full working notes (with which pages were read
 * directly vs. from search summaries) are in docs/data-source-licences.md.
 *
 * Conservative by design: `commercial: 'unclear'` ("Not stated") wherever we could not read the
 * publisher's terms, even when the country's copyright law likely exempts official legal text. A
 * row only moves to 'yes' when the publisher's page, or the statute itself, says so. When you add an
 * adapter in app/ingestion/, add its publisher here.
 */
export type DataSource = {
  name: string;
  covers: string;
  terms: string;
  termsUrl?: string;
  commercial: 'yes' | 'conditional' | 'no' | 'unclear';
};

export const SOURCES_CHECKED = 'December 2026';

export const DATA_SOURCES: DataSource[] = [
  // ── United States
  { name: 'Open States (Plural Policy)', covers: 'US state bills', terms: 'Public domain dedication', termsUrl: 'https://open.pluralpolicy.com/data/', commercial: 'yes' },
  { name: 'LegiScan', covers: 'US state bills', terms: 'CC BY 4.0', termsUrl: 'https://legiscan.com/services/', commercial: 'yes' },
  { name: 'Federal Register, Congress.gov, GovInfo', covers: 'US federal law and rules', terms: 'US government work, public domain (17 U.S.C. §105)', termsUrl: 'https://www.govinfo.gov/about/policies', commercial: 'yes' },
  { name: 'NY Senate Open Legislation', covers: 'New York bill text', terms: 'No reuse terms published', termsUrl: 'https://legislation.nysenate.gov/static/docs/html/index.html', commercial: 'unclear' },
  { name: 'CourtListener (Free Law Project)', covers: 'US litigation', terms: 'Bulk data free of known restrictions; API use by agreement', termsUrl: 'https://free.law/membership/allowed-api-usage/', commercial: 'conditional' },

  // ── European Union and international
  { name: 'EUR-Lex (EU Publications Office)', covers: 'EU law and proposals', terms: 'Reuse under Commission Decision 2011/833/EU, with credit', termsUrl: 'https://eur-lex.europa.eu/content/legal-notice/legal-notice.html', commercial: 'yes' },
  { name: 'TRIS (European Commission)', covers: 'Notified national drafts', terms: 'Not stated', termsUrl: 'https://technical-regulation-information-system.ec.europa.eu/en/home', commercial: 'unclear' },
  { name: 'FAOLEX (FAO)', covers: 'Copies of national law texts, ~40 countries', terms: 'National texts follow each country’s law; FAO’s own abstracts are non-commercial and not used here', termsUrl: 'https://www.fao.org/contact-us/terms/en/', commercial: 'conditional' },

  // ── Europe, national
  { name: 'legislation.gov.uk', covers: 'United Kingdom', terms: 'Open Government Licence v3.0', termsUrl: 'https://www.legislation.gov.uk/fair-use-policy', commercial: 'yes' },
  { name: 'Légifrance (DILA)', covers: 'France', terms: 'Licence Ouverte / Etalab 2.0', termsUrl: 'https://www.data.gouv.fr/dataservices/legifrance/', commercial: 'yes' },
  { name: 'Gesetze im Internet', covers: 'Germany', terms: 'Laws exempt from copyright (UrhG §5)', termsUrl: 'https://www.gesetze-im-internet.de/urhg/__5.html', commercial: 'yes' },
  { name: 'wetten.overheid.nl', covers: 'Netherlands', terms: 'Not stated by the publisher', termsUrl: 'https://wetten.overheid.nl', commercial: 'unclear' },
  { name: 'BOE', covers: 'Spain', terms: 'BOE reuse licence; credit the BOE', termsUrl: 'https://www.boe.es/informacion/aviso_legal', commercial: 'yes' },
  { name: 'Riksdagen open data', covers: 'Sweden', terms: 'Free reuse, credit Sveriges riksdag', termsUrl: 'https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/anvandarstod/anvandningsvillkor/', commercial: 'yes' },
  { name: 'Irish Statute Book', covers: 'Ireland', terms: 'Oireachtas Open Data PSI Licence (CC BY 4.0)', termsUrl: 'https://www.oireachtas.ie/en/open-data/license', commercial: 'yes' },
  { name: 'RIS (Bundeskanzleramt)', covers: 'Austria', terms: 'CC BY 4.0', termsUrl: 'https://ris.bka.gv.at/UI/Ogd.aspx', commercial: 'yes' },
  { name: 'Finlex', covers: 'Finland', terms: 'CC BY 4.0 for open data', termsUrl: 'https://finlex.fi/en/open-data', commercial: 'yes' },
  { name: 'ISAP / ELI API (Sejm)', covers: 'Poland', terms: 'Normative acts exempt from copyright (Copyright Act art. 4)', termsUrl: 'https://api.sejm.gov.pl/eli/acts/DU/2025/24/text.pdf', commercial: 'yes' },
  { name: 'e-Sbírka', covers: 'Czechia', terms: 'Legal regulations exempt from copyright (Act 121/2000 §3)', termsUrl: 'https://mk.gov.cz/doc/cms_library/autorsky-zakon_uz_po-novele-429_2022-16782.pdf', commercial: 'yes' },
  { name: 'Fedlex', covers: 'Switzerland', terms: 'Not stated', termsUrl: 'https://www.fedlex.admin.ch', commercial: 'unclear' },
  { name: 'Retsinformation', covers: 'Denmark', terms: 'Not stated', termsUrl: 'https://www.retsinformation.dk', commercial: 'unclear' },
  { name: 'Legilux', covers: 'Luxembourg', terms: 'Not stated', termsUrl: 'https://legilux.public.lu', commercial: 'unclear' },
  { name: 'Riigi Teataja', covers: 'Estonia', terms: 'Not stated', termsUrl: 'https://www.riigiteataja.ee', commercial: 'unclear' },
  { name: 'Likumi.lv', covers: 'Latvia', terms: 'Not stated', termsUrl: 'https://likumi.lv/about.php', commercial: 'unclear' },
  { name: 'Slov-Lex', covers: 'Slovakia', terms: 'Reuse conditions under Act 341/2012', termsUrl: 'https://www.justice.gov.sk/?p=13394', commercial: 'unclear' },
  { name: 'e-Seimas', covers: 'Lithuania', terms: 'Not stated', termsUrl: 'https://e-seimas.lrs.lt', commercial: 'unclear' },
  { name: 'Uradni list / PISRS', covers: 'Slovenia', terms: 'Not stated', termsUrl: 'https://www.uradni-list.si', commercial: 'unclear' },
  { name: 'Normattiva', covers: 'Italy', terms: 'Not stated', termsUrl: 'https://www.normattiva.it', commercial: 'unclear' },
  { name: 'Lovdata', covers: 'Norway', terms: 'Not stated', termsUrl: 'https://lovdata.no', commercial: 'unclear' },
  { name: 'Mevzuat', covers: 'Türkiye', terms: 'Not stated', termsUrl: 'https://www.mevzuat.gov.tr', commercial: 'unclear' },
  { name: 'Pravo.gov.ru', covers: 'Russia', terms: 'Not stated', termsUrl: 'http://pravo.gov.ru', commercial: 'unclear' },
  { name: 'Verkhovna Rada', covers: 'Ukraine', terms: 'Not stated', termsUrl: 'https://zakon.rada.gov.ua', commercial: 'unclear' },
  { name: 'Paragraf Lex (private publisher)', covers: 'Serbia', terms: 'Not stated; a commercial database', termsUrl: 'https://www.paragraf.rs', commercial: 'unclear' },

  // ── Canada
  { name: 'Justice Laws (Department of Justice)', covers: 'Canada, federal', terms: 'Reproduction of Federal Law Order', termsUrl: 'https://laws-lois.justice.gc.ca/eng/regulations/SI-97-5/FullText.html', commercial: 'yes' },
  { name: 'BC Laws (King’s Printer)', covers: 'British Columbia', terms: 'King’s Printer Licence v1.1; state it is not an official version', termsUrl: 'https://free.bcpublications.ca/standards/Licence.html', commercial: 'yes' },
  { name: 'e-Laws (King’s Printer for Ontario)', covers: 'Ontario', terms: 'Reproduction permitted; credit © King’s Printer for Ontario', termsUrl: 'https://www.ontario.ca/page/copyright-information', commercial: 'yes' },
  { name: 'Alberta King’s Printer', covers: 'Alberta', terms: 'Open Government Licence – Alberta', termsUrl: 'https://open.alberta.ca/licence', commercial: 'unclear' },
  { name: 'Manitoba Laws (King’s Printer)', covers: 'Manitoba', terms: 'Free copying for study, legal proceedings or advice only', termsUrl: 'https://gov.mb.ca/legal/mb_laws.html', commercial: 'no' },
  { name: 'LégisQuébec', covers: 'Québec', terms: 'Reproduction needs prior authorization', termsUrl: 'https://www.quebec.ca/droit-auteur', commercial: 'no' },

  // ── Latin America
  { name: 'Planalto (Presidência da República)', covers: 'Brazil, federal', terms: 'Laws exempt from copyright (Lei 9.610/98 art. 8)', termsUrl: 'https://www.planalto.gov.br/ccivil_03/leis/l9610.htm', commercial: 'yes' },
  { name: 'Câmara dos Deputados', covers: 'Brazil, bills', terms: 'Public domain, cite Câmara dos Deputados', termsUrl: 'https://www2.camara.leg.br/termo-de-uso-e-politica-de-privacidade/termos-gerais', commercial: 'unclear' },
  { name: 'Senado Federal', covers: 'Brazil, bills', terms: 'Open data, cite the source', termsUrl: 'https://www12.senado.leg.br/dados-abertos/sobre', commercial: 'unclear' },
  { name: 'LeyChile (BCN)', covers: 'Chile', terms: 'Not stated', termsUrl: 'https://www.bcn.cl/leychile', commercial: 'unclear' },
  { name: 'IMPO', covers: 'Uruguay', terms: 'Database terms bar copying and commercial use', termsUrl: 'https://www.impo.com.uy', commercial: 'no' },
  { name: 'Función Pública / SUIN-Juriscol', covers: 'Colombia', terms: 'Not stated', commercial: 'unclear' },
  { name: 'LeyesBiblio (Cámara de Diputados)', covers: 'Mexico', terms: 'Not stated by the publisher', termsUrl: 'https://www.diputados.gob.mx/LeyesBiblio/', commercial: 'unclear' },
  { name: 'gob.pe / El Peruano', covers: 'Peru', terms: 'Not stated', termsUrl: 'https://www.gob.pe', commercial: 'unclear' },

  // ── Asia
  { name: 'e-Gov Law Search (Digital Agency)', covers: 'Japan', terms: 'Public Data License 1.0 (CC BY 4.0 compatible)', termsUrl: 'https://www.digital.go.jp/resources/open_data/public_data_license_v1.0', commercial: 'yes' },
  { name: 'National Law Information Center', covers: 'South Korea', terms: 'Not stated', termsUrl: 'https://www.law.go.kr', commercial: 'unclear' },
  { name: 'National Database of Laws (NPC)', covers: 'China', terms: 'Not stated', termsUrl: 'https://flk.npc.gov.cn', commercial: 'unclear' },
  { name: 'gov.cn (State Council)', covers: 'China', terms: 'Not stated', termsUrl: 'https://www.gov.cn', commercial: 'unclear' },
  { name: 'Laws & Regulations Database (Ministry of Justice)', covers: 'Taiwan', terms: 'Government Open Data License 1.0', termsUrl: 'https://data.gov.tw/license', commercial: 'yes' },
  { name: 'JDIH / BPK', covers: 'Indonesia', terms: 'Not stated by the publisher', termsUrl: 'https://peraturan.bpk.go.id', commercial: 'unclear' },
  { name: 'Singapore Statutes Online', covers: 'Singapore', terms: 'Reproduction permitted with conditions; revocable', termsUrl: 'https://sso.agc.gov.sg/Terms-of-Use', commercial: 'conditional' },

  // ── Oceania
  { name: 'Federal Register of Legislation', covers: 'Australia, federal', terms: 'CC BY 4.0', termsUrl: 'https://www.legislation.gov.au/terms-of-use', commercial: 'yes' },
  { name: 'NSW Legislation', covers: 'New South Wales', terms: 'CC BY 4.0', termsUrl: 'https://legislation.nsw.gov.au/copyright', commercial: 'yes' },
  { name: 'Queensland Legislation', covers: 'Queensland', terms: 'CC BY 4.0', termsUrl: 'https://www.legislation.qld.gov.au/copyright', commercial: 'yes' },
  { name: 'Tasmanian Legislation', covers: 'Tasmania', terms: 'CC BY 4.0', termsUrl: 'https://www.legislation.tas.gov.au/copyrightanddisclaimer', commercial: 'yes' },
  { name: 'WA Legislation', covers: 'Western Australia', terms: 'CC BY 4.0', termsUrl: 'https://www.legislation.wa.gov.au/legislation/statutes.nsf/copyright.html', commercial: 'yes' },
  { name: 'ACT Legislation Register', covers: 'Australian Capital Territory', terms: 'Not stated on the register', termsUrl: 'https://www.legislation.act.gov.au', commercial: 'unclear' },
  { name: 'legislation.govt.nz', covers: 'New Zealand', terms: 'No copyright in legislation (Copyright Act 1994 s 27)', termsUrl: 'https://www.legislation.govt.nz/copyright/', commercial: 'yes' },

  // ── Africa
  { name: 'Laws.Africa', covers: 'South Africa, Kenya and others', terms: 'CC BY-NC-SA; commercial use by agreement', termsUrl: 'https://laws.africa/api', commercial: 'no' },
  { name: 'Kenya Law', covers: 'Kenya', terms: 'CC BY-NC or BY-NC-SA, per document', termsUrl: 'https://new.kenyalaw.org', commercial: 'no' },
  { name: 'AfricanLII and national LIIs', covers: 'Zambia, Malawi, Rwanda, Sierra Leone', terms: 'CC BY-NC 4.0 by default', termsUrl: 'https://zambialii.org/terms-of-use/', commercial: 'no' },

  // ── US city codes
  { name: 'Municode (CivicPlus)', covers: 'US city codes', terms: 'Site terms bar republishing; ordinances themselves are public law', termsUrl: 'https://library.municode.com/termsofuse.htm', commercial: 'no' },
  { name: 'American Legal Publishing', covers: 'US city codes', terms: 'Not stated', termsUrl: 'https://codelibrary.amlegal.com', commercial: 'unclear' },
  { name: 'eCode360 (General Code)', covers: 'US city codes', terms: 'Not stated', termsUrl: 'https://ecode360.com', commercial: 'unclear' },
];
