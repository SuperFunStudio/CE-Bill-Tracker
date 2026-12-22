// The deep dive page's own words (buttons, forms, notices), per language. The article text lives in each
// dive's blocks; this is only the frame around it. English is the default, so a dive without `lang` renders
// exactly as before.
import type { DeepDiveLang } from './types';

export interface DeepDiveUi {
  /** BCP 47 tag for <article lang> and date formatting. */
  locale: string;
  kicker: { dive: string; briefing: string };
  share: string;
  linkCopied: string;
  copyPrompt: string;
  downloadCsv: string;
  downloadAll: string;
  sourceLinks: string;
  about: { sheet: string; field: string; value: string; title: string; page: string; published: string; note: string; noteLabel: string };
  askTop: string;
  askBottomLine: string;
  askButton: string;
  askModal: { heading: string; intro: string; placeholder: string; submit: string };
  showSources: (n: number) => string;
  hideSources: string;
  ratesNote: { lead: string; body: (date: string) => string };
  sectionsLabel: string;
  gate: {
    restricted: string; password: string; open: string; wrong: string; need: string; getInTouch: string;
    modal: { heading: string; intro: string; placeholder: string; submit: string };
  };
  form: FormUi;
}

/** Field labels for the contact form (components/access/RequestAccessModal). */
export interface FormUi {
  received: string; reply: string; close: string; email: string; emailPlaceholder: string; name: string;
  namePlaceholder: string; organization: string; organizationPlaceholder: string; anything: string;
  optional: string; cancel: string; sending: string;
}

export const DEEP_DIVE_UI: Record<DeepDiveLang, DeepDiveUi> = {
  en: {
    locale: 'en-US',
    kicker: { dive: 'Product deep dive', briefing: 'Policy briefing' },
    share: 'Share',
    linkCopied: 'Link copied',
    copyPrompt: 'Copy this link:',
    downloadCsv: 'Download CSV',
    downloadAll: 'Download all data (Excel)',
    sourceLinks: 'Source links',
    about: {
      sheet: 'About', field: 'Field', value: 'Value', title: 'Deep dive', page: 'Page', published: 'Published', noteLabel: 'Note',
      note: 'Each sheet is one table or chart from the page. "Source links" lists the links in that row. Check current rates with the organization or authority before you budget.',
    },
    askTop: 'Questions? Get in touch',
    askBottomLine: 'Questions on this deep dive?',
    askButton: 'Get in touch',
    askModal: {
      heading: 'Questions on this deep dive?',
      intro: 'Ask about a rule, a rate, a market or how something here applies to you. We reply personally.',
      placeholder: "Your question, and the markets or materials it's about",
      submit: 'Send question',
    },
    showSources: n => `Show all sources (${n} links)`,
    hideSources: 'Hide sources',
    ratesNote: {
      lead: 'Check current rates before you budget.',
      body: date => ` Fees and taxes here are as published on ${date}. Producer responsibility organizations change their rates every year and sometimes mid-year, so confirm the figure with the organization or authority linked beside it.`,
    },
    sectionsLabel: 'Sections of this deep dive',
    gate: {
      restricted: 'Deep dive access is restricted. Enter a password to continue.',
      password: 'Password',
      open: 'Open the deep dive',
      wrong: "That password isn't right. Check it and try again.",
      need: 'Need the password?',
      getInTouch: 'Get in touch',
      modal: {
        heading: 'Request access to this deep dive',
        intro: "Tell us who you are and what you're working on, and we'll send you the password.",
        placeholder: "Your company, and the products or markets you're looking at",
        submit: 'Request access',
      },
    },
    form: {
      received: 'Request received', reply: "We'll reply to", close: 'Close', email: 'Work email', emailPlaceholder: 'you@company.com',
      name: 'Name', namePlaceholder: 'Your name', organization: 'Organization', organizationPlaceholder: 'Company / firm',
      anything: 'Anything we should know?', optional: '(optional)', cancel: 'Cancel', sending: 'Sending…',
    },
  },
  es: {
    locale: 'es-MX',
    kicker: { dive: 'Análisis de producto', briefing: 'Nota de política pública' },
    share: 'Compartir',
    linkCopied: 'Enlace copiado',
    copyPrompt: 'Copie este enlace:',
    downloadCsv: 'Descargar CSV',
    downloadAll: 'Descargar todos los datos (Excel)',
    sourceLinks: 'Enlaces a fuentes',
    about: {
      sheet: 'Acerca de', field: 'Campo', value: 'Valor', title: 'Documento', page: 'Página', published: 'Publicado', noteLabel: 'Nota',
      note: 'Cada hoja es una tabla de la página. "Enlaces a fuentes" enumera los enlaces de esa fila.',
    },
    askTop: '¿Preguntas? Escríbanos',
    askBottomLine: '¿Preguntas sobre esta nota?',
    askButton: 'Escríbanos',
    askModal: {
      heading: '¿Preguntas sobre esta nota?',
      intro: 'Pregunte sobre una ley, un mercado o cómo se aplica algo de esta nota a su caso. Respondemos personalmente.',
      placeholder: 'Su pregunta y los mercados o materiales a los que se refiere',
      submit: 'Enviar pregunta',
    },
    showSources: n => `Mostrar todas las fuentes (${n} enlaces)`,
    hideSources: 'Ocultar fuentes',
    ratesNote: {
      lead: 'Verifique las tarifas vigentes antes de presupuestar.',
      body: date => ` Las tarifas e impuestos son los publicados al ${date}. Las organizaciones de responsabilidad del productor cambian sus tarifas cada año, a veces a mitad de año; confirme la cifra con la organización o autoridad enlazada.`,
    },
    sectionsLabel: 'Secciones de esta nota',
    gate: {
      restricted: 'El acceso a este documento es restringido. Ingrese la contraseña para continuar.',
      password: 'Contraseña',
      open: 'Abrir el documento',
      wrong: 'La contraseña no es correcta. Revísela e intente de nuevo.',
      need: '¿Necesita la contraseña?',
      getInTouch: 'Escríbanos',
      modal: {
        heading: 'Solicitar acceso a este documento',
        intro: 'Díganos quién es y en qué trabaja, y le enviaremos la contraseña.',
        placeholder: 'Su institución u organización, y los temas o mercados que le interesan',
        submit: 'Solicitar acceso',
      },
    },
    form: {
      received: 'Solicitud recibida', reply: 'Le responderemos a', close: 'Cerrar', email: 'Correo institucional', emailPlaceholder: 'usted@institucion.gob.mx',
      name: 'Nombre', namePlaceholder: 'Su nombre', organization: 'Institución u organización', organizationPlaceholder: 'Dependencia / empresa',
      anything: '¿Algo que debamos saber?', optional: '(opcional)', cancel: 'Cancelar', sending: 'Enviando…',
    },
  },
};

export const deepDiveUi = (lang?: DeepDiveLang): DeepDiveUi => DEEP_DIVE_UI[lang ?? 'en'];
