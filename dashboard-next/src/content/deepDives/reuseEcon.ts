// Briefing (Dec 21, 2026): how reusable takeaway cup systems in Europe are paid for, every figure from a primary source.
// Built from tmp/deep_dive/reuse_econ/reuse_econ_v1.md; full-data CSV from tmp/deep_dive/reuse_econ/build_csv.py.
import type { DeepDive } from './types';
import { REUSE_ECON_META } from './meta';

export const REUSE_ECON: DeepDive = {
 ...REUSE_ECON_META,
 "blocks": [
  {
   "k": "h",
   "level": 2,
   "text": "Summary"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A reusable cup costs a café about 2 euro cents more per drink than a disposable one. That is the modeled gap for a mature city system where 98% of cups come back: 11 cents per serving for the reusable cup against 9 cents for the single-use cup it replaces ("
    },
    {
     "t": "Eunomia for Zero Waste Europe, 2024",
     "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
    },
    {
     "t": "). Who covers that gap, and the setup cost behind it, changes from city to city."
    }
   ]
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "The restaurant pays the operator.",
       "b": 1
      },
      {
       "t": " It pays a monthly fee, a fee per fill, or both. VYTAL lists plans from €19.99 a month with 150 cup fills included, then €0.06 a cup. RECUP charges a fixed monthly fee set by contract length. TOMRA's system in Aarhus charges cafés a usage fee it does not publish."
      }
     ]
    ],
    [
     [
      {
       "t": "The customer's deposit is not income.",
       "b": 1
      },
      {
       "t": " It goes back to the customer on return: €1 a cup at RECUP, DKK 5 (about €0.67) in Aarhus. App systems such as VYTAL and Relevo take no deposit. Instead they charge €4 to €5 for a cup not returned within 14 days. An operator keeps deposit money only when cups don't come back, and in Aarhus a deposit lapses after one year."
      }
     ]
    ],
    [
     [
      {
       "t": "Some cities pay the restaurant's fees.",
       "b": 1
      },
      {
       "t": " Freiburg pays back 90% of operator fees, up to €2,500 per site a year, plus half the cost of a dishwasher up to €2,000. Other German cities give one-off grants: €380 in Heilbronn, up to €1,500 in Bielefeld. Paris funds projects that ask for more than €2,000, and the Île-de-France region adds up to €10,000."
      }
     ]
    ],
    [
     [
      {
       "t": "Some cities tax the disposable instead.",
       "b": 1
      },
      {
       "t": " Tübingen charges €0.50 per single-use cup. The tax raised about €950,000 in 2022 and €635,000 in 2023, and cost about €100,000 a year to run. Germany's Federal Constitutional Court upheld it. Freiburg has charged the same rate since 2026 and taxes only drink and ice-cream cups from 2027."
      }
     ]
    ],
    [
     [
      {
       "t": "France makes packaging producers pay, but they underspend.",
       "b": 1
      },
      {
       "t": " Its household-packaging scheme must spend at least 5% of producer contributions on reuse. In 2025 Citeo committed 4.6%, and 2.9% once cancelled commitments are taken out. Reused packaging was 1.59% of household packaging in 2024, against a legal target of 10% by 2027. Citeo pays 5.3 euro cents for each reusable takeaway container collected. In 2026 it backed 181 reuse projects with more than €35 million, 2% of them in restaurants."
      }
     ]
    ],
    [
     [
      {
       "t": "City-wide systems start with public money.",
       "b": 1
      },
      {
       "t": " Aarhus gave its TOMRA pilot €500,000 and one full-time post for 2024 to 2027. 91% of cups came back in the first two years. Returns are its strength; getting cafés to offer the cup is the weak point, and most still default to single-use."
      }
     ]
    ],
    [
     [
      {
       "t": "Without a charge on disposables, reuse rarely pays.",
       "b": 1
      },
      {
       "t": " Eunomia finds cups close to cost-neutral for vendors, but pizza and burger boxes cost far more. That result rests on a 98% return rate. A German EPR fee on coated single-use packaging closes 10 to 20 cents of the gap per serving. Uzaje, the French central-washing operator, washed more than 20 million containers and closed in May 2026."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Download the full data with the quoted source text for every figure (CSV)",
     "href": "/downloads/reusable-cup-economics.csv"
    },
    {
     "t": ". Each table below lists only figures confirmed in a primary source: the operator's own site, a city or government document, the legal text, or the original study. The Aarhus section also reports press accounts and the operator's own claims, and says so where it does."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "How the systems work"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Most takeaway reuse in Europe runs through an operator that owns the cups and the tracking. The restaurant joins the operator's network, and customers return cups to any outlet in that network or to a return machine. Four models cover most systems."
    }
   ]
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Model"
        }
       ]
      ],
      [
       [
        {
         "t": "Example"
        }
       ]
      ],
      [
       [
        {
         "t": "Restaurant pays"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer pays"
        }
       ]
      ],
      [
       [
        {
         "t": "Returns"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Deposit plus monthly fee"
        }
       ]
      ],
      [
       [
        {
         "t": "RECUP (Germany)"
        }
       ]
      ],
      [
       [
        {
         "t": "Fixed monthly system fee, set by contract length; amount not published. Restaurant washes in its own dishwasher."
        }
       ]
      ],
      [
       [
        {
         "t": "€1 deposit per cup, €5 per bowl, €7 per pizza box, refunded on return"
        }
       ]
      ],
      [
       [
        {
         "t": "Any of about 20,000 partner outlets"
        }
       ]
      ],
      [
       [
        {
         "t": "recup.de",
         "href": "https://recup.de/fuer-gastronomen/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "App, no deposit, monthly plan"
        }
       ]
      ],
      [
       [
        {
         "t": "VYTAL (Germany)"
        }
       ]
      ],
      [
       [
        {
         "t": "€19.99, €35.99 or €75.99 a month, with 150, 300 or 500 cup fills included; then €0.06 a cup or €0.19 a bowl"
        }
       ]
      ],
      [
       [
        {
         "t": "Nothing; €4 per cup or €10 per bowl if not returned within 14 days"
        }
       ]
      ],
      [
       [
        {
         "t": "Partner outlets"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/customers/cities-restaurants"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "App, no deposit, fee per fill"
        }
       ]
      ],
      [
       [
        {
         "t": "Relevo (Germany)"
        }
       ]
      ],
      [
       [
        {
         "t": "Fee per fill; amount not published"
        }
       ]
      ],
      [
       [
        {
         "t": "Nothing; €5 per cup or €10 per bowl after 14 days"
        }
       ]
      ],
      [
       [
        {
         "t": "Partner outlets"
        }
       ]
      ],
      [
       [
        {
         "t": "relevo.app",
         "href": "https://relevo.app/de/faq/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "City-wide system with central washing"
        }
       ]
      ],
      [
       [
        {
         "t": "TOMRA in Aarhus (Denmark)"
        }
       ]
      ],
      [
       [
        {
         "t": "Buys cups, 200 minimum, plus a usage fee; amount not published. Cafés may not wash the cups."
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 5 deposit, refunded to a bank card within 2 business days; lapses after 1 year"
        }
       ]
      ],
      [
       [
        {
         "t": "TOMRA return machines"
        }
       ]
      ],
      [
       [
        {
         "t": "rotake.tomra.com",
         "href": "https://rotake.tomra.com/en/faq/"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Central washing sold to restaurants as a service has had a harder time. Uzaje in France washed more than 20 million containers and had a plant built for 40 million a year, part-funded by a €150,000 regional grant. It stopped trading on May 26, 2026 ("
    },
    {
     "t": "uzaje.com",
     "href": "https://www.uzaje.com/"
    },
    {
     "t": ", "
    },
    {
     "t": "Île-de-France Region",
     "href": "https://www.iledefrance.fr/toutes-les-actualites/uzaje-industrialise-le-lavage-des-contenants-pour-developper-le-reemploi"
    },
    {
     "t": ")."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Operator figures"
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Operator"
        }
       ]
      ],
      [
       [
        {
         "t": "Figure"
        }
       ]
      ],
      [
       [
        {
         "t": "Value"
        }
       ]
      ],
      [
       [
        {
         "t": "Who pays"
        }
       ]
      ],
      [
       [
        {
         "t": "As of"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RECUP"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit, cup"
        }
       ]
      ],
      [
       [
        {
         "t": "€1"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, refunded"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "recup.de",
         "href": "https://recup.de/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RECUP"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit, bowl"
        }
       ]
      ],
      [
       [
        {
         "t": "€5"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, refunded"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "recup.de",
         "href": "https://recup.de/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RECUP"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit, pizza box"
        }
       ]
      ],
      [
       [
        {
         "t": "€7"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, refunded"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "recup.de",
         "href": "https://recup.de/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RECUP"
        }
       ]
      ],
      [
       [
        {
         "t": "Rated washes, cup"
        }
       ]
      ],
      [
       [
        {
         "t": "1,000"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "recup.de",
         "href": "https://recup.de/fuer-gastronomen/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RECUP"
        }
       ]
      ],
      [
       [
        {
         "t": "Rated washes, bowl or pizza box"
        }
       ]
      ],
      [
       [
        {
         "t": "500"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "recup.de",
         "href": "https://recup.de/fuer-gastronomen/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RECUP"
        }
       ]
      ],
      [
       [
        {
         "t": "Partner outlets"
        }
       ]
      ],
      [
       [
        {
         "t": "About 20,000"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "recup.de",
         "href": "https://recup.de/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Monthly plan, Basic / Essential / Pro+"
        }
       ]
      ],
      [
       [
        {
         "t": "From €19.99 / €35.99 / €75.99"
        }
       ]
      ],
      [
       [
        {
         "t": "Restaurant"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/customers/cities-restaurants"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Fills included per month, cups"
        }
       ]
      ],
      [
       [
        {
         "t": "150 / 300 / 500 (or 75 / 150 / 250 bowls)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restaurant"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/customers/cities-restaurants"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge per fill above the included fills"
        }
       ]
      ],
      [
       [
        {
         "t": "From €0.06 per cup, €0.19 per bowl"
        }
       ]
      ],
      [
       [
        {
         "t": "Restaurant"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/customers/cities-restaurants"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Starter kit, Basic / Essential / Pro+"
        }
       ]
      ],
      [
       [
        {
         "t": "€30 / €100 / €250"
        }
       ]
      ],
      [
       [
        {
         "t": "Restaurant"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/customers/cities-restaurants"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Holding fee on surplus containers"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.50 per container per month"
        }
       ]
      ],
      [
       [
        {
         "t": "Restaurant"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/faq"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Free loan period"
        }
       ]
      ],
      [
       [
        {
         "t": "14 days"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/faq"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge if not returned"
        }
       ]
      ],
      [
       [
        {
         "t": "€4 per cup, €10 per bowl"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/faq"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "Return rate, as stated by VYTAL"
        }
       ]
      ],
      [
       [
        {
         "t": "99.2%"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "vytal.org",
         "href": "https://www.vytal.org/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Relevo"
        }
       ]
      ],
      [
       [
        {
         "t": "Free loan period"
        }
       ]
      ],
      [
       [
        {
         "t": "14 days"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "relevo.app",
         "href": "https://relevo.app/de/faq/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Relevo"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge if not returned"
        }
       ]
      ],
      [
       [
        {
         "t": "€5 per cup, €10 per bowl"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "relevo.app",
         "href": "https://relevo.app/de/faq/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "reCIRCLE"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit, box / cup"
        }
       ]
      ],
      [
       [
        {
         "t": "CHF 10 / CHF 5"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, refunded"
        }
       ]
      ],
      [
       [
        {
         "t": "Undated leaflet"
        }
       ]
      ],
      [
       [
        {
         "t": "Inselspital Bern",
         "href": "https://www.insel.ch/fileadmin/Inselspital/Dokumente/Gastronomie/ReCircle_TakeAway.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "reCIRCLE"
        }
       ]
      ],
      [
       [
        {
         "t": "Price of a box / cup (Germany)"
        }
       ]
      ],
      [
       [
        {
         "t": "€10 / €5"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "recirclenow.com",
         "href": "https://de.recirclenow.com/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tiffin Loop"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit per box"
        }
       ]
      ],
      [
       [
        {
         "t": "€15"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, refunded"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "tiffinloop.com",
         "href": "https://www.tiffinloop.com/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "TOMRA (Aarhus)"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit per cup"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 5"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, refunded"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "rotake.tomra.com",
         "href": "https://rotake.tomra.com/en/faq/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "TOMRA (Aarhus)"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit refund time / validity"
        }
       ]
      ],
      [
       [
        {
         "t": "2 business days / 1 year"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "rotake.tomra.com",
         "href": "https://rotake.tomra.com/en/faq/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "TOMRA (Aarhus)"
        }
       ]
      ],
      [
       [
        {
         "t": "Minimum cup order"
        }
       ]
      ],
      [
       [
        {
         "t": "200"
        }
       ]
      ],
      [
       [
        {
         "t": "Restaurant"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "rotake.tomra.com",
         "href": "https://rotake.tomra.com/en/faq/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "TOMRA (Aarhus)"
        }
       ]
      ],
      [
       [
        {
         "t": "Return rate after two years, as stated by TOMRA"
        }
       ]
      ],
      [
       [
        {
         "t": "88%, 1.8 million cups"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "2026"
        }
       ]
      ],
      [
       [
        {
         "t": "tomra.com",
         "href": "https://www.tomra.com/news-and-media/feature-articles/why-europes-reuse-leaders-are-flocking-to-aarhus"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Uzaje"
        }
       ]
      ],
      [
       [
        {
         "t": "Containers washed in total"
        }
       ]
      ],
      [
       [
        {
         "t": "More than 20 million"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "May 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "uzaje.com",
         "href": "https://www.uzaje.com/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Uzaje"
        }
       ]
      ],
      [
       [
        {
         "t": "Washing capacity, Neuilly-sur-Marne plant"
        }
       ]
      ],
      [
       [
        {
         "t": "40 million a year"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 17, 2021"
        }
       ]
      ],
      [
       [
        {
         "t": "Île-de-France Region",
         "href": "https://www.iledefrance.fr/toutes-les-actualites/uzaje-industrialise-le-lavage-des-contenants-pour-developper-le-reemploi"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Uzaje"
        }
       ]
      ],
      [
       [
        {
         "t": "Regional grant for the plant"
        }
       ]
      ],
      [
       [
        {
         "t": "€150,000"
        }
       ]
      ],
      [
       [
        {
         "t": "Region"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 17, 2021"
        }
       ]
      ],
      [
       [
        {
         "t": "Île-de-France Region",
         "href": "https://www.iledefrance.fr/toutes-les-actualites/uzaje-industrialise-le-lavage-des-contenants-pour-developper-le-reemploi"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Prices are as shown on each operator's site on Dec 21, 2026. VYTAL's site does not say whether its prices include VAT."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "City funding and taxes"
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Measure"
        }
       ]
      ],
      [
       [
        {
         "t": "Value"
        }
       ]
      ],
      [
       [
        {
         "t": "Who pays"
        }
       ]
      ],
      [
       [
        {
         "t": "Dates"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Freiburg"
        }
       ]
      ],
      [
       [
        {
         "t": "Operator usage and membership fees paid back to restaurants"
        }
       ]
      ],
      [
       [
        {
         "t": "90%, up to €2,500 per site a year"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "From Jan 1, 2026 (rules of Jun 23, 2026)"
        }
       ]
      ],
      [
       [
        {
         "t": "City funding rules",
         "href": "https://www.freiburg.de/pb/site/Freiburg/get/params_E190629968/2452652/Neufassung_F%C3%B6rderrichtlinien_Mehrweg_vom_23.06.2026.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Freiburg"
        }
       ]
      ],
      [
       [
        {
         "t": "Dishwasher grant"
        }
       ]
      ],
      [
       [
        {
         "t": "50% of net cost, up to €2,000 per site, once"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Rules of Jun 23, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "City funding rules",
         "href": "https://www.freiburg.de/pb/site/Freiburg/get/params_E190629968/2452652/Neufassung_F%C3%B6rderrichtlinien_Mehrweg_vom_23.06.2026.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Freiburg"
        }
       ]
      ],
      [
       [
        {
         "t": "Start bonus, within the €2,500 cap"
        }
       ]
      ],
      [
       [
        {
         "t": "Up to €100, once"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Rules of Jun 23, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "City funding rules",
         "href": "https://www.freiburg.de/pb/site/Freiburg/get/params_E190629968/2452652/Neufassung_F%C3%B6rderrichtlinien_Mehrweg_vom_23.06.2026.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Freiburg"
        }
       ]
      ],
      [
       [
        {
         "t": "Local reuse network operator"
        }
       ]
      ],
      [
       [
        {
         "t": "Kreislaufverbund Mehrweg GmbH"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 23, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "City funding rules",
         "href": "https://www.freiburg.de/pb/site/Freiburg/get/params_E190629968/2452652/Neufassung_F%C3%B6rderrichtlinien_Mehrweg_vom_23.06.2026.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Freiburg"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging tax per single-use cup, container or dish"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.50; €0.20 per cutlery set"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "From Jan 1, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax bylaw",
         "href": "https://www.freiburg.de/servicebw/Verpackungssteuersatzung.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Freiburg"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax limited to single-use drink and ice-cream cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Council decision, Oct 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "From Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "City of Freiburg",
         "href": "https://www.freiburg.de/pb/2716009.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tübingen"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging tax per single-use item"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.50 net"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "Since Jan 1, 2022"
        }
       ]
      ],
      [
       [
        {
         "t": "City of Tübingen",
         "href": "https://www.tuebingen.de/verpackungssteuer"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tübingen"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax revenue"
        }
       ]
      ],
      [
       [
        {
         "t": "About €950,000 (2022); about €635,000 (2023)"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "2022–2023"
        }
       ]
      ],
      [
       [
        {
         "t": "City of Tübingen presentation, Nov 2024",
         "href": "https://mleuv.brandenburg.de/sixcms/media.php/9/AVF2024-Vortrag-Stadt-Tuebingen-Kommunale-Verpackungssteuer.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tübingen"
        }
       ]
      ],
      [
       [
        {
         "t": "Cost of running the tax"
        }
       ]
      ],
      [
       [
        {
         "t": "About €100,000 a year, falling to about €35,000"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "City of Tübingen presentation, Nov 2024",
         "href": "https://mleuv.brandenburg.de/sixcms/media.php/9/AVF2024-Vortrag-Stadt-Tuebingen-Kommunale-Verpackungssteuer.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tübingen"
        }
       ]
      ],
      [
       [
        {
         "t": "City's cost of disposing of packaging waste, the case for the tax"
        }
       ]
      ],
      [
       [
        {
         "t": "About €700,000 a year"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "City of Tübingen presentation, Nov 2024",
         "href": "https://mleuv.brandenburg.de/sixcms/media.php/9/AVF2024-Vortrag-Stadt-Tuebingen-Kommunale-Verpackungssteuer.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tübingen"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse grant per business, and for a dishwasher"
        }
       ]
      ],
      [
       [
        {
         "t": "Up to €500; up to €1,000"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Until end of 2023"
        }
       ]
      ],
      [
       [
        {
         "t": "City of Tübingen presentation, Nov 2024",
         "href": "https://mleuv.brandenburg.de/sixcms/media.php/9/AVF2024-Vortrag-Stadt-Tuebingen-Kommunale-Verpackungssteuer.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Germany"
        }
       ]
      ],
      [
       [
        {
         "t": "Federal Constitutional Court on the Tübingen tax"
        }
       ]
      ],
      [
       [
        {
         "t": "Complaint rejected (1 BvR 1726/23, order of Nov 27, 2024)"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Published Jan 30, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Press release 6/2025",
         "href": "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2025/bvg25-006.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Heilbronn"
        }
       ]
      ],
      [
       [
        {
         "t": "Flat grant per business for joining a reuse system"
        }
       ]
      ],
      [
       [
        {
         "t": "€380, once"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "From about 2021"
        }
       ]
      ],
      [
       [
        {
         "t": "Funding rules",
         "href": "https://www.heilbronn.de/fileadmin/daten/stadtheilbronn/formulare/umwelt_mobilitaet/nachhaltigkeit/mehrwegsysteme/Richtlinien_zum_Foerderprogramm_Einfuehrung_von_Mehrwegsystemen.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Bielefeld"
        }
       ]
      ],
      [
       [
        {
         "t": "Grant per business"
        }
       ]
      ],
      [
       [
        {
         "t": "Up to €1,500 (€500 to start, €1,000 for a dishwasher), 10 businesses"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 2022"
        }
       ]
      ],
      [
       [
        {
         "t": "City flyer",
         "href": "https://www.bielefeld.de/sites/default/files/datei/2022/Flyer_Mehrwegfoerderung.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paris"
        }
       ]
      ],
      [
       [
        {
         "t": "City investment grant for reusable packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Only for requests over €2,000"
        }
       ]
      ],
      [
       [
        {
         "t": "City"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "paris.fr",
         "href": "https://www.paris.fr/pages/commercants-parisiens-passez-aux-emballages-reemployables-23352"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paris"
        }
       ]
      ],
      [
       [
        {
         "t": "Île-de-France \"Chèque vert\" for reusable containers and equipment"
        }
       ]
      ],
      [
       [
        {
         "t": "Up to €10,000"
        }
       ]
      ],
      [
       [
        {
         "t": "Region"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "paris.fr",
         "href": "https://www.paris.fr/pages/commercants-parisiens-passez-aux-emballages-reemployables-23352"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paris"
        }
       ]
      ],
      [
       [
        {
         "t": "Free trial of an outside reuse operator"
        }
       ]
      ],
      [
       [
        {
         "t": "3 months"
        }
       ]
      ],
      [
       [
        {
         "t": "City, co-funded"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "paris.fr",
         "href": "https://www.paris.fr/pages/commercants-parisiens-passez-aux-emballages-reemployables-23352"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Aarhus"
        }
       ]
      ],
      [
       [
        {
         "t": "Pilot budget for the city-wide cup system"
        }
       ]
      ],
      [
       [
        {
         "t": "€500,000 and 1 full-time post"
        }
       ]
      ],
      [
       [
        {
         "t": "City and partners"
        }
       ]
      ],
      [
       [
        {
         "t": "2024–2027"
        }
       ]
      ],
      [
       [
        {
         "t": "European Commission, Green City Accord",
         "href": "https://environment.ec.europa.eu/topics/urban-environment/green-city-accord/green-city-accord-good-practices/aarhus-reuseable_en"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Aarhus"
        }
       ]
      ],
      [
       [
        {
         "t": "Return rate"
        }
       ]
      ],
      [
       [
        {
         "t": "91%"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 2024 – Dec 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "European Commission, Green City Accord",
         "href": "https://environment.ec.europa.eu/topics/urban-environment/green-city-accord/green-city-accord-good-practices/aarhus-reuseable_en"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Aarhus"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit per cup"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 5"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, refunded"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus Municipality",
         "href": "https://aarhus.dk/nyt/teknik-og-miljoe/2024/januar-2024/banebrydende-forsoeg-nu-kan-aarhusianerne-drikke-kaffe-af-pantkopper"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Producer and EU funding"
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Measure"
        }
       ]
      ],
      [
       [
        {
         "t": "Value"
        }
       ]
      ],
      [
       [
        {
         "t": "Who pays"
        }
       ]
      ],
      [
       [
        {
         "t": "Dates"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France"
        }
       ]
      ],
      [
       [
        {
         "t": "Minimum share of household-packaging EPR contributions for developing reuse; any shortfall carries to the next year"
        }
       ]
      ],
      [
       [
        {
         "t": "5%"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers"
        }
       ]
      ],
      [
       [
        {
         "t": "Specifications of Dec 7, 2023, section 4.5 (Code de l'environnement L541-10-18 V)"
        }
       ]
      ],
      [
       [
        {
         "t": "Arrêté of Dec 7, 2023",
         "href": "https://aida.ineris.fr/reglementation/arrete-071223-portant-cahier-charges-eco-organismes-systemes-individuels-filiere-a"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France"
        }
       ]
      ],
      [
       [
        {
         "t": "Minimum share for informing the public about reuse / unpackaged sales"
        }
       ]
      ],
      [
       [
        {
         "t": "0.5% / 1% of contributions"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 7, 2023"
        }
       ]
      ],
      [
       [
        {
         "t": "Arrêté of Dec 7, 2023",
         "href": "https://aida.ineris.fr/reglementation/arrete-071223-portant-cahier-charges-eco-organismes-systemes-individuels-filiere-a"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France (Citeo)"
        }
       ]
      ],
      [
       [
        {
         "t": "Support per reusable takeaway container collected"
        }
       ]
      ],
      [
       [
        {
         "t": "5.3 euro cents (dedicated collection); 3.1 euro cents (collection on delivery rounds)"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers"
        }
       ]
      ],
      [
       [
        {
         "t": "Version of Feb 24, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Citeo support rules",
         "href": "https://www.citeo.com/wp-content/uploads/2025/07/250224_Webinaire-Soutiens_ext_V3.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France (Citeo)"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse spending, 2025: committed / after cancelled commitments"
        }
       ]
      ],
      [
       [
        {
         "t": "€63.5 million (4.6% of contributions) / €40.6 million (2.9%)"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers"
        }
       ]
      ],
      [
       [
        {
         "t": "2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Citeo annual report 2025, p. 66",
         "href": "https://www.citeo.com/wp-content/uploads/2026/06/Rapport-dactivite-2025_Citeo.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France (Citeo)"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse spending, 2023–2025: committed / after cancelled commitments"
        }
       ]
      ],
      [
       [
        {
         "t": "€169.2 million (5.1%) / €136.7 million (4.1%); Citeo says the gap to 5% will be committed later"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers"
        }
       ]
      ],
      [
       [
        {
         "t": "2023–2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Citeo annual report 2025, p. 66",
         "href": "https://www.citeo.com/wp-content/uploads/2026/06/Rapport-dactivite-2025_Citeo.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France"
        }
       ]
      ],
      [
       [
        {
         "t": "Share of household packaging reused"
        }
       ]
      ],
      [
       [
        {
         "t": "1.59% (2.17 billion units)"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "2024"
        }
       ]
      ],
      [
       [
        {
         "t": "ADEME",
         "href": "https://librairie.ademe.fr/economie-circulaire-et-dechets/9282-emballages-menagers-et-papiers-graphiques-donnees-2024.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France (Citeo)"
        }
       ]
      ],
      [
       [
        {
         "t": "2026 reuse call for projects"
        }
       ]
      ],
      [
       [
        {
         "t": "181 projects, more than €35 million; 2% in restaurants"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers"
        }
       ]
      ],
      [
       [
        {
         "t": "May 18, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Citeo",
         "href": "https://www.citeo.com/wp-content/uploads/2026/05/181-projets-soutenus-par-Citeo-pour-accelerer-le-reemploi-des-emballages-partout-en-France.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeaway outlets must fill a customer's own cup at no higher price (PPWR art. 32)"
        }
       ]
      ],
      [
       [
        {
         "t": "Duty"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Regulation (EU) 2025/40",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeaway outlets must offer drinks in reusable cups within a reuse system (PPWR art. 33(1))"
        }
       ]
      ],
      [
       [
        {
         "t": "Duty"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "Regulation (EU) 2025/40",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlets \"shall endeavour\" to sell 10% in reusable packaging (PPWR art. 33(5))"
        }
       ]
      ],
      [
       [
        {
         "t": "10%, not binding"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "From 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "Regulation (EU) 2025/40",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU"
        }
       ]
      ],
      [
       [
        {
         "t": "Member states may charge for single-use packaging; EPR and deposit schemes must give prevention a minimum budget share set nationally (PPWR art. 51)"
        }
       ]
      ],
      [
       [
        {
         "t": "No EU percentage"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
        }
       ]
      ],
      [
       [
        {
         "t": "Regulation (EU) 2025/40",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Netherlands"
        }
       ]
      ],
      [
       [
        {
         "t": "Fixed charge on single-use plastic cups and containers"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.25 per cup or container"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer"
        }
       ]
      ],
      [
       [
        {
         "t": "Announced Dec 13, 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "Government of the Netherlands",
         "href": "https://www.rijksoverheid.nl/actueel/nieuws/2024/12/13/regels-wegwerpbekers-en-bakjes-geevalueerd-kleine-aanpassing"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Netherlands"
        }
       ]
      ],
      [
       [
        {
         "t": "Bill to abolish the charge"
        }
       ]
      ],
      [
       [
        {
         "t": "Pending; no date"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Ondernemersplein",
         "href": "https://ondernemersplein.overheid.nl/wetswijzigingen/meerprijs-wegwerpbekers-en-bakjes-verdwijnt/"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Cost evidence"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The most detailed public estimate we found of what a reusable serving costs a vendor comes from Eunomia, a consultancy, writing for Zero Waste Europe in Sep 2024. It modeled a reuse system for Aarhus and Berlin. Its headline result is that a hot-drink cup costs a vendor 2 euro cents more per serving than a single-use cup. That number holds only under the system design and assumptions below."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "The Eunomia model"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "One system design, and a costly one.",
       "b": 1
      },
      {
       "t": " It models the Aarhus design: return machines in public places, one central wash plant per city, and electric vans. The report says this design costs more than other kinds of system but is easier for vendors and customers. It does not model the RECUP or VYTAL kind, where each restaurant washes its own containers."
      }
     ]
    ],
    [
     [
      {
       "t": "A mature system in 2030.",
       "b": 1
      },
      {
       "t": " It assumes reuse has 85% of takeaway servings, or 67,000 servings a day in Aarhus. The report says no European system yet runs at that scale. It leaves out the cost of the early years, which it says would \"in all likelihood\" be higher."
      }
     ]
    ],
    [
     [
      {
       "t": "Vendor costs only.",
       "b": 1
      },
      {
       "t": " The operator passes every cost on to vendors, plus a margin and interest on equipment. Costs to the city, such as litter collection, are counted separately."
      }
     ]
    ],
    [
     [
      {
       "t": "Inputs from the system's backers.",
       "b": 1
      },
      {
       "t": " The report thanks Aarhus Municipality and TOMRA for their input. Its disclaimer says Eunomia relied on information from the client and others without verifying it. The model spreadsheet is not published."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "What goes into the cost of a serving"
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Cost item"
        }
       ]
      ],
      [
       [
        {
         "t": "What it covers"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Reusable container"
        }
       ]
      ],
      [
       [
        {
         "t": "Purchase price spread over its life"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Damaged containers"
        }
       ]
      ],
      [
       [
        {
         "t": "Replacing containers scrapped at the wash plant"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Containers not returned"
        }
       ]
      ],
      [
       [
        {
         "t": "Replacement cost, minus the deposit or penalty kept"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Transport"
        }
       ]
      ],
      [
       [
        {
         "t": "Fuel or electricity, drivers and van leases"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Scheme management"
        }
       ]
      ],
      [
       [
        {
         "t": "IT system and a scheme manager"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Return machines"
        }
       ]
      ],
      [
       [
        {
         "t": "Purchase, cleaning, energy, parts, maintenance staff and card fees per return"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Wash plant"
        }
       ]
      ],
      [
       [
        {
         "t": "Energy, detergent, staff, and sorting and washing equipment"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Disposal"
        }
       ]
      ],
      [
       [
        {
         "t": "Scrapped reusable containers, and single-use packaging thrown away on site"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The report gives only the total per serving. It does not show what each item costs, so the wash cost per cup cannot be read from it."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Results by container type"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "All figures are in euro cents per serving, with no tax or EPR fee on single-use packaging. \"Reuse cost\" is what the vendor pays the system. \"Single-use cost avoided\" is the disposable the vendor no longer buys."
    }
   ]
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Container"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse cost, Aarhus / Berlin"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use cost avoided"
        }
       ]
      ],
      [
       [
        {
         "t": "Net cost to vendor, Aarhus / Berlin"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Hot-drink cup"
        }
       ]
      ],
      [
       [
        {
         "t": "11 / 12"
        }
       ]
      ],
      [
       [
        {
         "t": "9"
        }
       ]
      ],
      [
       [
        {
         "t": "2 / 2"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Figure 3-2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Cold-drink cup"
        }
       ]
      ],
      [
       [
        {
         "t": "8 / 8"
        }
       ]
      ],
      [
       [
        {
         "t": "8"
        }
       ]
      ],
      [
       [
        {
         "t": "1 / 1"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Figure 3-2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Salad bowl"
        }
       ]
      ],
      [
       [
        {
         "t": "23 / 25"
        }
       ]
      ],
      [
       [
        {
         "t": "18"
        }
       ]
      ],
      [
       [
        {
         "t": "5 / 7"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Figure 3-2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Sushi box"
        }
       ]
      ],
      [
       [
        {
         "t": "21 / 22"
        }
       ]
      ],
      [
       [
        {
         "t": "18"
        }
       ]
      ],
      [
       [
        {
         "t": "3 / 4"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Figure 3-2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Burger box"
        }
       ]
      ],
      [
       [
        {
         "t": "37 / 38"
        }
       ]
      ],
      [
       [
        {
         "t": "16 / 17"
        }
       ]
      ],
      [
       [
        {
         "t": "20 / 22"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Figure 3-2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pizza box"
        }
       ]
      ],
      [
       [
        {
         "t": "68 / 73"
        }
       ]
      ],
      [
       [
        {
         "t": "27 / 29"
        }
       ]
      ],
      [
       [
        {
         "t": "41 / 44"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Figure 3-2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mix of all six"
        }
       ]
      ],
      [
       [
        {
         "t": "22 / 25"
        }
       ]
      ],
      [
       [
        {
         "t": "16"
        }
       ]
      ],
      [
       [
        {
         "t": "6 / 9"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Figure 3-3",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bulky containers cost the most to wash and carry, so pizza and burger boxes stay far from break-even. Berlin costs more than Aarhus mainly because of electricity: €0.56 per kWh against €0.36. The wash plant heats its water with electricity, and the vans are electric."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Assumptions that move the result"
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Assumption"
        }
       ]
      ],
      [
       [
        {
         "t": "Value used"
        }
       ]
      ],
      [
       [
        {
         "t": "What happens when it changes"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Return rate"
        }
       ]
      ],
      [
       [
        {
         "t": "98%"
        }
       ]
      ],
      [
       [
        {
         "t": "The deposit is set at twice the container's price, so every lost container earns the operator money. At 90% returns, bowls move from a net cost to a net saving. Lower returns make reuse cheaper but worse for the environment."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, section 3.1.1.2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Deposit or penalty"
        }
       ]
      ],
      [
       [
        {
         "t": "€1 per cup, €2 per other container"
        }
       ]
      ],
      [
       [
        {
         "t": "At €5 per cup and €10 per other container, every container except burger and pizza boxes becomes a net saving for vendors, even at 98% returns."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, section 3.1.1.3",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Price of a single-use container"
        }
       ]
      ],
      [
       [
        {
         "t": "9 cents for a hot-drink cup"
        }
       ]
      ],
      [
       [
        {
         "t": "The report's range for a hot-drink cup is 6 to 17 cents. Large chains pay the low end, so reuse costs them more. Small cafés pay the high end and could save on cups. The report says there is \"virtually no market transparency\" on these prices. Its sources are market-research data, a 2014 estimate of £0.16 for a cup, stirrer and napkin, and a 2019 blog estimate of $0.08 for a Starbucks cup, lid and stirrer."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 3-1 and section 3.1.1.1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Scale"
        }
       ]
      ],
      [
       [
        {
         "t": "85% of servings"
        }
       ]
      ],
      [
       [
        {
         "t": "Berlin, ten times larger, costs about the same as Aarhus. A town of about 60,000 (one wash line running 24 hours) adds 2 cents to the mixed-container cost. A town of about 20,000 (one line, 8 hours a day) adds 4 cents."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, section 3.1.1.4 and Figure 3-7",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Scrappage"
        }
       ]
      ],
      [
       [
        {
         "t": "1% of returned containers"
        }
       ]
      ],
      [
       [
        {
         "t": "More scrapped containers raise the cost. The report does not put a number on it."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, section 3.1.1.5",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Card fee at the return machine"
        }
       ]
      ],
      [
       [
        {
         "t": "Items returned two at a time"
        }
       ]
      ],
      [
       [
        {
         "t": "Pilot data showed 1.7 items per return. More single-item returns raise costs, mainly for cups."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 2-2 and section 3.1.1.5",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EPR fees on single-use"
        }
       ]
      ],
      [
       [
        {
         "t": "None in the base case"
        }
       ]
      ],
      [
       [
        {
         "t": "With Germany's fees on coated paper, a vendor saves 11 cents per hot-drink cup and 12 per cold-drink cup by switching to reuse."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, section 3.1.2 and Figure 3-8",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Cost of litter to the city"
        }
       ]
      ],
      [
       [
        {
         "t": "6 cents per cup, from a Danish EPA report"
        }
       ]
      ],
      [
       [
        {
         "t": "Counted outside the vendor's cost. The report warns that removing single-use cups would not cut cleaning costs one for one."
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, section 3.2.1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "A second estimate: BCG on cafés that wash their own"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Boston Consulting Group modeled the system most German cafés actually use, where the café washes containers itself and pays the operator a monthly fee (Jan 2025). It does not say who funded the work. It finds the result turns on how many reusable containers a café hands out each day."
    }
   ]
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Figure"
        }
       ]
      ],
      [
       [
        {
         "t": "Value"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Assumed single-use container price"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.13"
        }
       ]
      ],
      [
       [
        {
         "t": "BCG, Figure 3",
         "href": "https://media-publications.bcg.com/BCG-Mehrweg-in-der-Gastronomie-Artikel.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Assumed washing cost / shipping cost per container"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.06 / €0.006"
        }
       ]
      ],
      [
       [
        {
         "t": "BCG, Figure 3",
         "href": "https://media-publications.bcg.com/BCG-Mehrweg-in-der-Gastronomie-Artikel.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Assumed operator fee, small / medium / large venue"
        }
       ]
      ],
      [
       [
        {
         "t": "€30 / €50 / €70 a month"
        }
       ]
      ],
      [
       [
        {
         "t": "BCG, Figure 3",
         "href": "https://media-publications.bcg.com/BCG-Mehrweg-in-der-Gastronomie-Artikel.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Break-even for a small café"
        }
       ]
      ],
      [
       [
        {
         "t": "About 16 reusable containers a day, roughly two takeaway coffees an hour"
        }
       ]
      ],
      [
       [
        {
         "t": "BCG, Figure 3",
         "href": "https://media-publications.bcg.com/BCG-Mehrweg-in-der-Gastronomie-Artikel.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Break-even with a €0.50 tax on single-use, as in Tübingen"
        }
       ]
      ],
      [
       [
        {
         "t": "From the second container a day"
        }
       ]
      ],
      [
       [
        {
         "t": "BCG, Figure 3",
         "href": "https://media-publications.bcg.com/BCG-Mehrweg-in-der-Gastronomie-Artikel.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Share of German venues for which reuse already pays"
        }
       ]
      ],
      [
       [
        {
         "t": "About one third"
        }
       ]
      ],
      [
       [
        {
         "t": "BCG",
         "href": "https://media-publications.bcg.com/BCG-Mehrweg-in-der-Gastronomie-Artikel.pdf"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Other cost studies point both ways, and their results line up with who commissioned them. A 2022 study by Kearney, commissioned by McDonald's, found reuse would raise the packaging cost of a takeaway meal from €0.15 to €0.89, assuming 70% of containers come back ("
    },
    {
     "t": "Kearney",
     "href": "https://www.actu-environnement.com/media/pdf/news-42832-No-silver-bullet-report.pdf"
    },
    {
     "t": "). A 2023 study for Zero Waste Europe put a reusable takeaway container in Spain at €0.17–0.18 per use against €0.20 for single-use, assuming 98% come back ("
    },
    {
     "t": "Zero Waste Europe and Searious Business",
     "href": "https://zerowasteeurope.eu/wp-content/uploads/2023/06/2023-SB-ZWE-The-economics-of-reuse-systems.pdf"
    },
    {
     "t": "). A cup pilot in Petaluma, California got 51% of cups back and called reuse \"considerably more expensive\" than single-use, without a figure ("
    },
    {
     "t": "Closed Loop Partners",
     "href": "https://closedlooppartners.com/wp-content/uploads/2025/02/Petaluma-Reusable-Cup-Project-Results-Report.pdf"
    },
    {
     "t": "). The assumed return rate and whether single-use carries a tax or fee explain most of the spread."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Inconsistencies in the Eunomia report"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "The single-use cold-drink cup costs 7 cents in Tables 2-3 and 3-1 but 8 cents in Figure 3-2."
      }
     ]
    ],
    [
     [
      {
       "t": "Figure 3-8 is titled Aarhus, but the text says it shows Berlin, and its numbers match Berlin's."
      }
     ]
    ],
    [
     [
      {
       "t": "Its climate break-even (83% returns and at least 6 uses for cups) comes from an earlier Eunomia study commissioned by TOMRA ("
      },
      {
       "t": "Sep 2023",
       "href": "https://circulareconomy.europa.eu/platform/sites/default/files/2023-09/Assessing-the-Climate-Impact-Reusable-systems-vs.-Single-Use-Takeaway-Packaging-v-2.2.pdf"
      },
      {
       "t": "). It is an environmental result, not a cost one."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "The Aarhus pilot: what explains the results"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Aarhus is the case most often cited for city-wide reuse. It reports high returns, but no independent evaluation has been published. The figures come from the city, TOMRA and a European Commission page built on their reporting."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "What is measured.",
     "b": 1
    }
   ]
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Figure"
        }
       ]
      ],
      [
       [
        {
         "t": "Value"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Return rate"
        }
       ]
      ],
      [
       [
        {
         "t": "91%, Jan 2024 – Dec 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "European Commission",
         "href": "https://environment.ec.europa.eu/topics/urban-environment/green-city-accord/green-city-accord-good-practices/aarhus-reuseable_en"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Cups returned in the first 5 months"
        }
       ]
      ],
      [
       [
        {
         "t": "About 300,000"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus Municipality, Jun 2024",
         "href": "https://aarhus.dk/nyt/teknik-og-miljoe/2024/juni-2024/aarhusianerne-har-pantet-300000-genbrugskopper"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Places offering the cup"
        }
       ]
      ],
      [
       [
        {
         "t": "53"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus Municipality, Jun 2024",
         "href": "https://aarhus.dk/nyt/teknik-og-miljoe/2024/juni-2024/aarhusianerne-har-pantet-300000-genbrugskopper"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Reusable cups found in 2 tonnes of city-center bin waste, May 18–20, 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "4, while 1,275 came back to the machines over the same days"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus Municipality, Jun 2024",
         "href": "https://aarhus.dk/nyt/teknik-og-miljoe/2024/juni-2024/aarhusianerne-har-pantet-300000-genbrugskopper"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "What is reported but not independently checked.",
     "b": 1
    },
    {
     "t": " Press reports of a city-commissioned survey of 1,039 residents (late 2024) give 88% who knew the system, 39% who had used it and 84% satisfied ("
    },
    {
     "t": "Reasons to be Cheerful",
     "href": "https://reasonstobecheerful.world/can-this-city-banish-single-use-coffee-cups/"
    },
    {
     "t": "). The city's project lead told the press returns were about 25% in the first weeks and rose to 73–88% around the city festival, where every vendor served in reusable cups ("
    },
    {
     "t": "Euronews",
     "href": "https://www.euronews.com/2025/01/11/people-are-paid-to-return-coffee-cups-in-this-danish-city-does-it-work"
    },
    {
     "t": "). TOMRA reports 150,000 cups at the 2025 festival with 95% returned ("
    },
    {
     "t": "TOMRA",
     "href": "https://www.tomra.com/news-and-media/feature-articles/why-europes-reuse-leaders-are-flocking-to-aarhus"
    },
    {
     "t": ")."
    }
   ]
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Explanation offered"
        }
       ]
      ],
      [
       [
        {
         "t": "Evidence"
        }
       ]
      ],
      [
       [
        {
         "t": "Strength"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Reuse-only events and reusable-only cafeterias (Aarhus University, the Royal Danish Library)"
        }
       ]
      ],
      [
       [
        {
         "t": "Returns rose from about 25% to 73–88% around the reuse-only city festival; a before-and-after account, not a controlled test"
        }
       ]
      ],
      [
       [
        {
         "t": "Moderate"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Return machines near cafés, open 24 hours"
        }
       ]
      ],
      [
       [
        {
         "t": "TOMRA calls convenience the main driver, and survey users ask for more machines; no one has tested machine density against return rate"
        }
       ]
      ],
      [
       [
        {
         "t": "Weak"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Refund straight to a bank card, no app"
        }
       ]
      ],
      [
       [
        {
         "t": "Asserted by TOMRA"
        }
       ]
      ],
      [
       [
        {
         "t": "Weak"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Denmark's habit of returning deposit bottles"
        }
       ]
      ],
      [
       [
        {
         "t": "Asserted by interviewees"
        }
       ]
      ],
      [
       [
        {
         "t": "Weak"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Baristas offering the reusable cup"
        }
       ]
      ],
      [
       [
        {
         "t": "Credited by the European Commission page and Copenhagen's city page"
        }
       ]
      ],
      [
       [
        {
         "t": "Weak"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "A tax or ban on single-use cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus has neither"
        }
       ]
      ],
      [
       [
        {
         "t": "Not a factor"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "What is not working or not known.",
     "b": 1
    },
    {
     "t": " Cafés that offer both cups mostly default to single-use, which is cheaper and faster ("
    },
    {
     "t": "City of Copenhagen",
     "href": "https://circular.kk.dk/news/loop-2025-reuse-return-systems-for-packaging-in-public-spaces"
    },
    {
     "t": "). The system is not financially self-supporting. What cafés pay per cup, how many have left, and what happens after the pilot ends in 2026–27 are not published. Copenhagen chose a different route: a private operator with return machines and city grants to each business that joins."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Where real systems differ from the model"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Eunomia's 2 cents describes a mature system in 2030 that needs no subsidy. Real systems today break several of its assumptions. Most of the breaks push the cost per serving up. A tax or EPR fee on single-use cups pushes it down, and outweighs the others. The per-cup figures marked \"our arithmetic\" combine published figures; no source states them."
    }
   ]
  },
  {
   "k": "table",
   "rows": [
    {
     "header": true,
     "cells": [
      [
       [
        {
         "t": "Assumption"
        }
       ]
      ],
      [
       [
        {
         "t": "In the model"
        }
       ]
      ],
      [
       [
        {
         "t": "In real systems"
        }
       ]
      ],
      [
       [
        {
         "t": "Effect on the cost per serving"
        }
       ]
      ],
      [
       [
        {
         "t": "Source"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Scale"
        }
       ]
      ],
      [
       [
        {
         "t": "85% of takeaway servings: 67,000 a day in Aarhus"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus returned 1.6 million cups from Jan 2024 to Dec 2025, about 2,200 a day (our arithmetic). That is below the model's smallest case, one wash line running 8 hours a day (3,700 servings). The report says costs \"increase quickly\" below that."
        }
       ]
      ],
      [
       [
        {
         "t": "Higher, by an unpublished amount"
        }
       ]
      ],
      [
       [
        {
         "t": "European Commission",
         "href": "https://environment.ec.europa.eu/topics/urban-environment/green-city-accord/green-city-accord-good-practices/aarhus-reuseable_en"
        },
        {
         "t": ", "
        },
        {
         "t": "Eunomia, section 3.1.1.4",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Start-up costs"
        }
       ]
      ],
      [
       [
        {
         "t": "Left out; the report says they would \"in all likelihood\" be higher"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus put €500,000 and one full-time post into its 2024–2027 pilot. Spread over the 1.6 million cups returned to Dec 2025, that is roughly €0.30 a cup (our arithmetic, a rough ratio only: not all of the budget is spent, and it pays for more than cups)."
        }
       ]
      ],
      [
       [
        {
         "t": "Higher; met by public money so far"
        }
       ]
      ],
      [
       [
        {
         "t": "European Commission",
         "href": "https://environment.ec.europa.eu/topics/urban-environment/green-city-accord/green-city-accord-good-practices/aarhus-reuseable_en"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "System type"
        }
       ]
      ],
      [
       [
        {
         "t": "Central wash plant, return machines, vans"
        }
       ]
      ],
      [
       [
        {
         "t": "Most restaurants join systems where they wash the cups themselves. VYTAL's fees alone come to about 13 cents a cup at 150 cups a month, 10 cents at 300 and 7 cents at 1,000 (our arithmetic from its Basic plan), before the café's own labor, water and energy."
        }
       ]
      ],
      [
       [
        {
         "t": "Higher for small cafés"
        }
       ]
      ],
      [
       [
        {
         "t": "VYTAL",
         "href": "https://www.vytal.org/customers/cities-restaurants"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Operator margin"
        }
       ]
      ],
      [
       [
        {
         "t": "A stable operator passing on costs plus a margin"
        }
       ]
      ],
      [
       [
        {
         "t": "Uzaje washed more than 20 million containers and closed in May 2026."
        }
       ]
      ],
      [
       [
        {
         "t": "The model's cost is never reached if operators fail or need years of funding"
        }
       ]
      ],
      [
       [
        {
         "t": "uzaje.com",
         "href": "https://www.uzaje.com/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Price of a single-use cup"
        }
       ]
      ],
      [
       [
        {
         "t": "9 cents for a hot-drink cup"
        }
       ]
      ],
      [
       [
        {
         "t": "Large chains pay nearer the 6-cent low end of the report's range. At 6 cents, reuse costs about 5 cents more per cup (our arithmetic from the report's figures)."
        }
       ]
      ],
      [
       [
        {
         "t": "Higher for large chains"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, Table 3-1",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Deposit against replacement cost"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit of €1, twice the €0.50 cup, so every lost cup earns money"
        }
       ]
      ],
      [
       [
        {
         "t": "Aarhus charges DKK 5, about €0.67, and does not publish its cup cost. If a cup costs more than the deposit, each lost cup is a loss, and lower returns raise the cost. VYTAL charges €4 for a cup not returned, but only earns it if it collects."
        }
       ]
      ],
      [
       [
        {
         "t": "Either way: lower if the deposit beats replacement cost, higher if not"
        }
       ]
      ],
      [
       [
        {
         "t": "TOMRA Rotake",
         "href": "https://rotake.tomra.com/en/faq/"
        },
        {
         "t": ", "
        },
        {
         "t": "VYTAL",
         "href": "https://www.vytal.org/faq"
        },
        {
         "t": ", "
        },
        {
         "t": "Eunomia, Table 2-2",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Taxes and fees on single-use"
        }
       ]
      ],
      [
       [
        {
         "t": "None in the base case"
        }
       ]
      ],
      [
       [
        {
         "t": "Tübingen and Freiburg tax each single-use cup €0.50, which takes the cup the vendor no longer buys from 9 to 59 cents (our arithmetic). Germany's EPR fees alone turn reuse into an 11-cent saving per hot-drink cup in the model."
        }
       ]
      ],
      [
       [
        {
         "t": "Much lower; outweighs every break above"
        }
       ]
      ],
      [
       [
        {
         "t": "City of Tübingen",
         "href": "https://www.tuebingen.de/verpackungssteuer"
        },
        {
         "t": ", "
        },
        {
         "t": "Freiburg tax bylaw",
         "href": "https://www.freiburg.de/servicebw/Verpackungssteuersatzung.pdf"
        },
        {
         "t": ", "
        },
        {
         "t": "Eunomia, Figure 3-8",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Smaller factors"
        }
       ]
      ],
      [
       [
        {
         "t": "Electricity €0.36 (Denmark), €0.56 (Germany) per kWh; items returned two at a time; 1% scrapped"
        }
       ]
      ],
      [
       [
        {
         "t": "Electricity is the main reason Berlin costs 3 cents more than Aarhus for a mix of all six containers. Coffee customers often return one cup at a time, which raises the card fee per cup. No real system publishes its scrappage rate."
        }
       ]
      ],
      [
       [
        {
         "t": "Higher, by a few cents"
        }
       ]
      ],
      [
       [
        {
         "t": "Eunomia, sections 3.1 and 3.1.1.5",
         "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
        }
       ]
      ]
     ]
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The figure that would settle most of this is the real cost per cup in Aarhus. The pilot ends in 2026 or 2027."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Open questions"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "These are the figures no primary source publishes, or that we could only find second-hand. Each is in the CSV with its status."
    }
   ]
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Operator prices not published.",
       "b": 1
      },
      {
       "t": " RECUP's monthly fee, Relevo's fee per fill, reCIRCLE's subscription, Tiffin Loop's restaurant fees and TOMRA's usage fee in Aarhus. Deutsche Umwelthilfe's May 2023 comparison lists RECUP's bowl system at €30 a month or more, VYTAL with a €150 setup fee, and Relevo at €0.125 to €0.30 per fill. None of these appears on the operators' own sites today."
      }
     ]
    ],
    [
     [
      {
       "t": "What one cycle costs.",
       "b": 1
      },
      {
       "t": " No operator publishes its cost to wash, collect and replace a cup, or its loss rate. Eunomia's model gives a total per serving but not the cost of each item, and its spreadsheet is not published. Asking Eunomia or Zero Waste Europe for the item-by-item costs would let the model be checked against operators' real prices. VYTAL's 99.2% return rate is its own claim."
      }
     ]
    ],
    [
     [
      {
       "t": "Aarhus.",
       "b": 1
      },
      {
       "t": " How the €500,000 splits between the city and TOMRA, and what cafés pay per cup. An Aarhus Municipality presentation said to give handling fees of DKK 1.40 per hot cup and DKK 1.95 per cold cup, and a city subsidy of up to DKK 3.5 million, could not be opened."
      }
     ]
    ],
    [
     [
      {
       "t": "Whether tax revenue pays for reuse.",
       "b": 1
      },
      {
       "t": " Freiburg's tax was budgeted at about €2.2 million a year in press reports, and campaigners put first-year revenue nearer €1 million. Neither Freiburg nor Tübingen publishes how much of the revenue funds its reuse grants."
      }
     ]
    ],
    [
     [
      {
       "t": "France.",
       "b": 1
      },
      {
       "t": " Whether the government will act on Citeo's underspending, for which no formal notice or sanction has been found; whether the amending order of Dec 2, 2025 changed the 5% reuse share; and how Citeo Pro, the scheme for restaurant packaging, supports reusable takeaway containers."
      }
     ]
    ],
    [
     [
      {
       "t": "Other cities.",
       "b": 1
      },
      {
       "t": " Grant amounts for Konstanz, Bonn (reported as €1,000 each for up to 20 micro-businesses), Munich (a €750 proposal in 2021) and Strasbourg could not be confirmed. No takeaway-reuse grant was found in Hamburg, Berlin, Cologne or Vienna."
      }
     ]
    ],
    [
     [
      {
       "t": "Why operators fail.",
       "b": 1
      },
      {
       "t": " Uzaje's closure is confirmed. Swiss operator Kooky raised CHF 6 million and shut down, according to Swiss press reports. VYTAL's accounts for 2022 and after could not be checked."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Sources"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Operators: "
      },
      {
       "t": "RECUP",
       "href": "https://recup.de/fuer-gastronomen/"
      },
      {
       "t": ", "
      },
      {
       "t": "VYTAL pricing",
       "href": "https://www.vytal.org/customers/cities-restaurants"
      },
      {
       "t": " and "
      },
      {
       "t": "FAQ",
       "href": "https://www.vytal.org/faq"
      },
      {
       "t": ", "
      },
      {
       "t": "Relevo FAQ",
       "href": "https://relevo.app/de/faq/"
      },
      {
       "t": ", "
      },
      {
       "t": "reCIRCLE",
       "href": "https://de.recirclenow.com/"
      },
      {
       "t": ", "
      },
      {
       "t": "TOMRA Rotake FAQ",
       "href": "https://rotake.tomra.com/en/faq/"
      },
      {
       "t": ", "
      },
      {
       "t": "Tiffin Loop",
       "href": "https://www.tiffinloop.com/"
      },
      {
       "t": ", "
      },
      {
       "t": "Uzaje",
       "href": "https://www.uzaje.com/"
      }
     ]
    ],
    [
     [
      {
       "t": "Cities: "
      },
      {
       "t": "Freiburg funding rules",
       "href": "https://www.freiburg.de/pb/site/Freiburg/get/params_E190629968/2452652/Neufassung_F%C3%B6rderrichtlinien_Mehrweg_vom_23.06.2026.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Freiburg tax bylaw",
       "href": "https://www.freiburg.de/servicebw/Verpackungssteuersatzung.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Tübingen",
       "href": "https://www.tuebingen.de/verpackungssteuer"
      },
      {
       "t": ", "
      },
      {
       "t": "Tübingen presentation",
       "href": "https://mleuv.brandenburg.de/sixcms/media.php/9/AVF2024-Vortrag-Stadt-Tuebingen-Kommunale-Verpackungssteuer.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Heilbronn",
       "href": "https://www.heilbronn.de/fileadmin/daten/stadtheilbronn/formulare/umwelt_mobilitaet/nachhaltigkeit/mehrwegsysteme/Richtlinien_zum_Foerderprogramm_Einfuehrung_von_Mehrwegsystemen.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Bielefeld",
       "href": "https://www.bielefeld.de/sites/default/files/datei/2022/Flyer_Mehrwegfoerderung.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Paris",
       "href": "https://www.paris.fr/pages/commercants-parisiens-passez-aux-emballages-reemployables-23352"
      },
      {
       "t": ", "
      },
      {
       "t": "Aarhus",
       "href": "https://aarhus.dk/nyt/teknik-og-miljoe/2024/januar-2024/banebrydende-forsoeg-nu-kan-aarhusianerne-drikke-kaffe-af-pantkopper"
      },
      {
       "t": ", "
      },
      {
       "t": "European Commission on Aarhus",
       "href": "https://environment.ec.europa.eu/topics/urban-environment/green-city-accord/green-city-accord-good-practices/aarhus-reuseable_en"
      }
     ]
    ],
    [
     [
      {
       "t": "Law and producer schemes: "
      },
      {
       "t": "Regulation (EU) 2025/40",
       "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
      },
      {
       "t": ", "
      },
      {
       "t": "French packaging specifications of Dec 7, 2023",
       "href": "https://aida.ineris.fr/reglementation/arrete-071223-portant-cahier-charges-eco-organismes-systemes-individuels-filiere-a"
      },
      {
       "t": ", "
      },
      {
       "t": "Citeo support rules",
       "href": "https://www.citeo.com/wp-content/uploads/2025/07/250224_Webinaire-Soutiens_ext_V3.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Citeo reuse projects 2026",
       "href": "https://www.citeo.com/wp-content/uploads/2026/05/181-projets-soutenus-par-Citeo-pour-accelerer-le-reemploi-des-emballages-partout-en-France.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Federal Constitutional Court",
       "href": "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2025/bvg25-006.html"
      },
      {
       "t": ", "
      },
      {
       "t": "Netherlands charge",
       "href": "https://www.rijksoverheid.nl/actueel/nieuws/2024/12/13/regels-wegwerpbekers-en-bakjes-geevalueerd-kleine-aanpassing"
      },
      {
       "t": " and "
      },
      {
       "t": "its repeal",
       "href": "https://ondernemersplein.overheid.nl/wetswijzigingen/meerprijs-wegwerpbekers-en-bakjes-verdwijnt/"
      }
     ]
    ],
    [
     [
      {
       "t": "Studies: "
      },
      {
       "t": "Eunomia for Zero Waste Europe, Sep 2024",
       "href": "https://zerowasteeurope.eu/wp-content/uploads/2024/09/ZWE_Sep24_Report_Facilitating-the-Adoption-of-Takeaway-Reuse-Systems.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Eunomia for TOMRA, Sep 2023",
       "href": "https://circulareconomy.europa.eu/platform/sites/default/files/2023-09/Assessing-the-Climate-Impact-Reusable-systems-vs.-Single-Use-Takeaway-Packaging-v-2.2.pdf"
      }
     ]
    ]
   ]
  }
 ]
};
