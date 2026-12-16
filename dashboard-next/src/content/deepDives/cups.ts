// The cups deep dive, rerun on Dec 10, 2026 under docs/deep-dive-process.md (single-use and reusable cups) and
// reorganized by region on Dec 13, 2026 with every jurisdiction checked, plus who producers pay and end-of-life rules.
// Written from tmp/deep_dive/cups3/cups_v3.md (built by tmp/deep_dive/builders/cups_v3.py); figures are drawn by components/deepDive/figures.
// Inline runs: t = text, b = bold, href = link.
import type { DeepDive } from './types';
import { CUPS_META } from './meta';

export const CUPS: DeepDive = {
 ...CUPS_META,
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
     "t": "Oregon's producer fees on a cup: about 1 to 1.8¢. A German city's cup tax: €0.50. The material barely moves the cost. Per-cup charges and reuse duties do."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Reuse rules decide what an outlet must offer next to the single-use cup: a reusable cup, a fill of the customer's own cup, or reusable-only service at the table and at events. PE-coated paper is still legal for takeaway in most markets. India's task force reads its plastic-cup ban as covering it, and Hungary, Sweden and France cap the plastic in it."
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
       "t": "Nine EU states already require a reusable option.",
       "b": 1
      },
      {
       "t": " Germany and Sweden require an outlet that sells drinks in single-use cups to offer a reusable cup too. Greece, Croatia, Lithuania, Slovenia, Poland, Romania and Latvia require a reusable or plastic-free alternative. From Feb 12, 2027, every EU takeaway outlet must fill a customer's own cup, and from Feb 12, 2028 it must offer a reusable one."
      }
     ]
    ],
    [
     [
      {
       "t": "Dine-in drinks must come in reusable cups in France and Luxembourg.",
       "b": 1
      },
      {
       "t": " Both have required it since Jan 1, 2023. Croatia requires it in catering, Chile bans plastic single-use cups for on-site drinks, and Korea bans plastic cups in store. The EU bans single-use plastic packaging for dine-in from Jan 1, 2030."
      }
     ]
    ],
    [
     [
      {
       "t": "Events are reusable-only in parts of Belgium, Austria, Switzerland and Estonia.",
       "b": 1
      },
      {
       "t": " Flanders, Wallonia, the City of Brussels, Vienna, Upper Austria, Basel-Stadt, Geneva, the canton of Bern and Estonia all require reusable cups at events, some with a set return rate or deposit."
      }
     ]
    ],
    [
     [
      {
       "t": "Six more European markets force a price on the cup.",
       "b": 1
      },
      {
       "t": " Greece charges €0.04 plus VAT, Poland PLN 0.20, and Bulgaria's minimum rises from BGN 0.20 to 0.25 on Jan 1, 2027. Croatia, Romania and Lithuania bar free plastic cups but don't set the price."
      }
     ]
    ],
    [
     [
      {
       "t": "Foam (EPS) cups are banned across the EU.",
       "b": 1
      },
      {
       "t": " The ban has applied since Jul 3, 2021, and reaches extruded polystyrene (XPS) on Feb 12, 2029. Twelve US states and DC ban them, as do England, Scotland, Canada, New South Wales, New Zealand, Peru, Ecuador, the UAE and China."
      }
     ]
    ],
    [
     [
      {
       "t": "Three markets cap the plastic in a paper cup.",
       "b": 1
      },
      {
       "t": " Hungary has banned cups with more than 10% plastic since Jul 1, 2026, Sweden bans more than 15%, and France caps plastic at 8% now and requires plastic-free cups from Jan 1, 2030. India's national task force reads its 2022 cups ban as covering coated paper."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Of the 200 jurisdictions we checked, 88 have cup rules and 47 have them in part. We found none in 61 and couldn't confirm 4. On reuse alone, rules apply in 18 and partly in 34. Rates change every year, so check current rates with the scheme or the law before you price."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Coverage"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "We checked 200 jurisdictions: countries, US states, Canadian provinces, Australian states, the EU and several cities. A row counts as \"in part\" when a rule reaches only some cups (foam only, one city, protected areas, a proposal not yet in force). \"Reuse rules\" counts places with a reuse duty, target, deposit or own-cup rule."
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
         "t": "Region"
        }
       ]
      ],
      [
       [
        {
         "t": "Rules apply"
        }
       ]
      ],
      [
       [
        {
         "t": "Apply in part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse rules apply or in part"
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
         "t": "US states"
        }
       ]
      ],
      [
       [
        {
         "t": "7"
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
         "t": "36"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "5"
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
         "t": "Canada and Mexico"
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
         "t": "2"
        }
       ]
      ],
      [
       [
        {
         "t": "2"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "4"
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "27"
        }
       ]
      ],
      [
       [
        {
         "t": "1"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "27"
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
         "t": "UK, Türkiye and wider Europe"
        }
       ]
      ],
      [
       [
        {
         "t": "15"
        }
       ]
      ],
      [
       [
        {
         "t": "2"
        }
       ]
      ],
      [
       [
        {
         "t": "2"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "2"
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
         "t": "Middle East"
        }
       ]
      ],
      [
       [
        {
         "t": "4"
        }
       ]
      ],
      [
       [
        {
         "t": "1"
        }
       ]
      ],
      [
       [
        {
         "t": "3"
        }
       ]
      ],
      [
       [
        {
         "t": "1"
        }
       ]
      ],
      [
       [
        {
         "t": "2"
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
         "t": "Africa"
        }
       ]
      ],
      [
       [
        {
         "t": "5"
        }
       ]
      ],
      [
       [
        {
         "t": "10"
        }
       ]
      ],
      [
       [
        {
         "t": "6"
        }
       ]
      ],
      [
       [
        {
         "t": "2"
        }
       ]
      ],
      [
       [
        {
         "t": "1"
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
         "t": "Asia"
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
         "t": "6"
        }
       ]
      ],
      [
       [
        {
         "t": "6"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "5"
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
         "t": "Latin America and the Caribbean"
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
         "t": "7"
        }
       ]
      ],
      [
       [
        {
         "t": "5"
        }
       ]
      ],
      [
       [
        {
         "t": "1"
        }
       ]
      ],
      [
       [
        {
         "t": "4"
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
         "t": "Oceania"
        }
       ]
      ],
      [
       [
        {
         "t": "4"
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
         "t": "1"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "2"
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
         "t": "All",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "88",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "47",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "61",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "4",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "52",
         "b": 1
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
   "text": "What counts as a cup"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Most laws treat the cup, its lid and often its sleeve as one item. A cup that is mostly paper still counts as \"plastic\" once it has any plastic lining. That one rule puts the ordinary hot cup inside most single-use plastic laws. Reuse laws use their own test: a reusable cup is one designed for many rotations, and the EU will require it to carry a reusable label and a QR code from Feb 12, 2029."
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
         "t": "Material"
        }
       ]
      ],
      [
       [
        {
         "t": "Typical use"
        }
       ]
      ],
      [
       [
        {
         "t": "How laws and fee schedules treat it"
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
         "t": "PE-coated paper"
        }
       ]
      ],
      [
       [
        {
         "t": "Hot cups, most cold cups"
        }
       ]
      ],
      [
       [
        {
         "t": "A single-use plastic product under the EU directive, Poland, Latvia and India's task-force reading. Fee schedules bill it as paper, as a paper composite, or by the cup."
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
         "t": "PLA-coated paper"
        }
       ]
      ],
      [
       [
        {
         "t": "\"Compostable\" hot and cold cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Still plastic under the EU directive and Poland's cup charge. It counts as compostable only where certified (EN 13432 in Italy; India's CPCB certification)."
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
         "t": "PP"
        }
       ]
      ],
      [
       [
        {
         "t": "Cold cups, portion cups, lids, reusable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic in every regime. Italy's CONAI has a PP cup band. Also the usual material for reusable cups."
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
         "t": "PET"
        }
       ]
      ],
      [
       [
        {
         "t": "Clear cold cups, lids"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic in every regime. The EU will require 30% recycled content in food-contact PET from 2030."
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
         "t": "Foamed PS (EPS)"
        }
       ]
      ],
      [
       [
        {
         "t": "Hot cups, portion cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned in the EU, 12 US states, DC, India and many others. It pays the highest per-kg rate where still sold."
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
         "t": "Extruded PS (XPS)"
        }
       ]
      ],
      [
       [
        {
         "t": "Lids, some cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Joins the EU foam ban on Feb 12, 2029."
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
     "t": "How a few laws define the item:"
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
       "t": "EU Single-Use Plastics Directive:",
       "b": 1
      },
      {
       "t": " \"cups for beverages, including their covers and lids.\" A paper cup with any plastic lining is in scope."
      }
     ]
    ],
    [
     [
      {
       "t": "Poland:",
       "b": 1
      },
      {
       "t": " the cup charge applies to any plastic content, \"including lined paper and PLA.\""
      }
     ]
    ],
    [
     [
      {
       "t": "Sweden:",
       "b": 1
      },
      {
       "t": " bans single-use cups containing more than 15% plastic. The ordinance doesn't say how the 15% is measured."
      }
     ]
    ],
    [
     [
      {
       "t": "Hungary:",
       "b": 1
      },
      {
       "t": " bans single-use beverage cups with more than 10% plastic by weight."
      }
     ]
    ],
    [
     [
      {
       "t": "US state foam bans:",
       "b": 1
      },
      {
       "t": " each names cups, usually with \"hot and cold beverage cups\" or with cups and lids inside \"food service ware.\""
      }
     ]
    ],
    [
     [
      {
       "t": "EU packaging regulation (PPWR):",
       "b": 1
      },
      {
       "t": " exempts plastic parts under 5% of a package's weight from its recycled-content rules. A cup's PE lining sits near that line, so a lined cup may fall just inside or just outside the exemption."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Rules by region"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans hit cups by material, not by format. Foam is banned most widely: across the EU, in 12 US states and DC, Canada, England, Scotland, Wales, India and China. Plastic and plastic-lined cups are banned in India, in Hungary above 10% plastic, in France above 8%, and in parts of Europe for dine-in use. Italy is the one market that pushes cups toward PLA."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each region opens with its bans, then lists every jurisdiction checked. \"Single use\" and \"Reuse\" say whether rules reach that side of the cup; \"What applies\" names the rules by type; \"Next dated step\" is the next date a rule sets; \"Source\" links the law or official page behind the row. Reuse duties are compared side by side in the next section, and charges and fees after that."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "US states"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Cup rules in the US are state foam bans and, where a state has packaging producer responsibility, producer fees. Twelve states and DC ban foam cups. Oregon and Colorado already charge producers by material with fee lines for cups, and California's schedule starts on Jan 1, 2027. Maine, Maryland, Minnesota and Washington have packaging laws whose fees haven't started: plans are due from 2028. No state requires a reuse offer, but Maryland, Minnesota, Washington and California's SB 54 make producer plans set reuse targets that reach cups."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Foam bans",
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
         "t": "State"
        }
       ]
      ],
      [
       [
        {
         "t": "Law"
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
         "t": "What it bans"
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
         "t": "Virginia"
        }
       ]
      ],
      [
       [
        {
         "t": "HB 1902 (2021)",
         "href": "https://law.lis.virginia.gov/vacode/title10.1/chapter14/section10.1-1424.3/"
        },
        {
         "t": ", dates reset by the "
        },
        {
         "t": "2024 budget",
         "href": "https://budget.lis.virginia.gov/item/2024/2/HB6001/Chapter/1/362/"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2025 (chains with 20+ locations); Jul 1, 2026 (all vendors)"
        }
       ]
      ],
      [
       [
        {
         "t": "Use by food vendors. A 2026 repeal bill died in committee."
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
         "t": "Delaware"
        }
       ]
      ],
      [
       [
        {
         "t": "SB 51 (84 Del. Laws c. 177)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Use by food establishments, cups included; penalties from Jul 1, 2026"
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "SB 54 (2022)",
         "href": "https://calrecycle.ca.gov/packaging/packaging-epr/eps/"
        },
        {
         "t": ", Pub. Res. Code § 42057(i)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Sale by producers unless EPS reaches 25% recycling; CalRecycle says it never did"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "SB 543 (2023)",
         "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB543/Enrolled"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Use by food vendors, and sale; also bans PFAS in foodware"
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
         "t": "Rhode Island"
        }
       ]
      ],
      [
       [
        {
         "t": "H 5090 / S 0014 (2023)",
         "href": "https://webserver.rilegislature.gov/PublicLaws/law23/law23273.htm"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Use by food service establishments"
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
         "t": "Washington"
        }
       ]
      ],
      [
       [
        {
         "t": "SB 5022 (2021)",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245.070"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 1, 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "Sale and distribution"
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
         "t": "Colorado"
        }
       ]
      ],
      [
       [
        {
         "t": "HB21-1162",
         "href": "https://leg.colorado.gov/bills/hb21-1162"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "Use by retail food establishments"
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
         "t": "New Jersey"
        }
       ]
      ],
      [
       [
        {
         "t": "S864, P.L. 2020, c. 117",
         "href": "https://pub.njleg.gov/bills/2020/PL20/117_.PDF"
        }
       ]
      ],
      [
       [
        {
         "t": "May 4, 2022"
        }
       ]
      ],
      [
       [
        {
         "t": "Sale, and use by food service businesses"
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
         "t": "New York"
        }
       ]
      ],
      [
       [
        {
         "t": "2020 budget, Part PP",
         "href": "https://dec.ny.gov/environmental-protection/recycling-composting/nys-plastics-reduction-laws/go-foam-free"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2022"
        }
       ]
      ],
      [
       [
        {
         "t": "Sale and use by food providers and stores"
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
         "t": "Maine"
        }
       ]
      ],
      [
       [
        {
         "t": "LD 289 (2019)",
         "href": "https://legislature.maine.gov/statutes/38/title38sec1572.html"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2021"
        }
       ]
      ],
      [
       [
        {
         "t": "Use by food and eating establishments"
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
         "t": "Maryland"
        }
       ]
      ],
      [
       [
        {
         "t": "HB 109 (2019)",
         "href": "https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0109?ys=2019RS"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2020"
        }
       ]
      ],
      [
       [
        {
         "t": "Sale, and use by food businesses and schools"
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
         "t": "Vermont"
        }
       ]
      ],
      [
       [
        {
         "t": "S.113 (Act 69, 2019)",
         "href": "https://legislature.vermont.gov/Documents/2020/Docs/ACTS/ACT069/ACT069%20As%20Enacted.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2020"
        }
       ]
      ],
      [
       [
        {
         "t": "Sale, and use by stores and food service"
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
         "t": "District of Columbia"
        }
       ]
      ],
      [
       [
        {
         "t": "Sustainable DC Omnibus Act, 2014",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1532"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2016 (food service); Jan 1, 2021 (retail)"
        }
       ]
      ],
      [
       [
        {
         "t": "Use by food service, then retail sale"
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
     "t": "There is no statewide ban in Illinois (state purchasing only), Hawaii (county bans only) or Alaska, whose HB 25 was vetoed in June 2026. Separately, California requires all covered packaging, cups included, to be recyclable or compostable by Jan 1, 2032."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "New Jersey's temporary exemptions (meat, poultry and fish trays, prepackaged food, and hospital, nursing home and correctional uses) now run to May 4, 2027, under a DEP notice of Mar 12, 2026. Cups have no exemption."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Eighteen states without a cup rule also stop their cities from making one. Arizona, Arkansas, Florida (foam only), Idaho, Indiana, Iowa, Michigan, Mississippi, Montana, Nebraska, North Dakota, Oklahoma, South Dakota, Tennessee, Texas, West Virginia and Wisconsin bar local cup rules, and Ohio bars local cup charges."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " SB 54 expanded polystyrene food service ware rule · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA California 2027 fee (5 lines) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " San Francisco Plastic, Toxics and Litter Reduction Ordinance: events · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " SB 54 source reduction: reuse/refill share · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " AB 619; Retail Food Code; San Francisco accessories on request"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: program year 2027 fees"
        }
       ]
      ],
      [
       [
        {
         "t": "leginfo.legislature.ca.gov",
         "href": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB54"
        },
        {
         "t": " · "
        },
        {
         "t": "circularactionalliance.org",
         "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/CA-2027FeeSchedule_1126-1.pdf"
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
         "t": "Colorado"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Polystyrene food container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA Colorado 2027 dues (5 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 dues apply"
        }
       ]
      ],
      [
       [
        {
         "t": "leg.colorado.gov",
         "href": "https://leg.colorado.gov/bills/hb21-1162"
        },
        {
         "t": " · "
        },
        {
         "t": "circularactionalliance.org",
         "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/CO-2027DuesSchedule_1126.pdf"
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
         "t": "Delaware"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-service plastic / EPS food container ban"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legis.delaware.gov",
         "href": "https://legis.delaware.gov/"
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
         "t": "District of Columbia"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " EPS food service ware ban and compostable/recyclable requirement"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "code.dccouncil.gov",
         "href": "https://code.dccouncil.gov/us/dc/council/code/titles/8"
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
         "t": "Hawaii"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Honolulu polystyrene foam and disposable plastic food ware ban"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "honolulu.gov",
         "href": "https://www.honolulu.gov/env/ref/ordinance-19-30-bill-40/"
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
         "t": "Maine"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Disposable food service container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Stewardship Program for Packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.maine.gov",
         "href": "https://legislature.maine.gov/statutes/38/title38sec1572.html"
        },
        {
         "t": " · "
        },
        {
         "t": "legislature.maine.gov",
         "href": "https://legislature.maine.gov/statutes/38/title38sec2146.html"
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
         "t": "Maryland"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Expanded polystyrene food service products ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging and Paper Products Producer Responsibility Plans · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Packaging EPR plan: reuse rates"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2028: PRO producer responsibility plan due to MDE"
        }
       ]
      ],
      [
       [
        {
         "t": "mgaleg.maryland.gov",
         "href": "https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0109?ys=2019RS"
        },
        {
         "t": " · "
        },
        {
         "t": "mgaleg.maryland.gov",
         "href": "https://mgaleg.maryland.gov/2025RS/bills/sb/sb0901T.pdf"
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
         "t": "Minnesota"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging Waste and Cost Reduction Act · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Packaging Waste and Cost Reduction Act: reuse rate requirements · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Bag-ban preemption"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 1, 2028: first stewardship plan due"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/115A.1441"
        },
        {
         "t": " · "
        },
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/471.9998"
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
         "t": "New Jersey"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Polystyrene foam food service product ban · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Recycled content for rigid plastic containers"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 18, 2027: 5-year food-container exemption ends and PCR rises to 20%"
        }
       ]
      ],
      [
       [
        {
         "t": "pub.njleg.state.nj.us",
         "href": "https://pub.njleg.state.nj.us/Bills/2020/PL20/117_.HTM"
        },
        {
         "t": " · "
        },
        {
         "t": "pub.njleg.state.nj.us",
         "href": "https://pub.njleg.state.nj.us/Bills/2020/PL21/391_.HTM"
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
         "t": "New York"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Expanded polystyrene container ban"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "nysenate.gov",
         "href": "https://www.nysenate.gov/legislation/laws/ENV/27-3003"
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
         "t": "North Carolina"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Polystyrene foam food products must be recyclable"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ncleg.gov",
         "href": "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-309.10.html"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Polystyrene foam foodware ban; PFAS foodware container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA Oregon 2027 fee (5 lines) · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Consumer-owned containers at restaurants"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rates apply"
        }
       ]
      ],
      [
       [
        {
         "t": "olis.oregonlegislature.gov",
         "href": "https://olis.oregonlegislature.gov/liz/2023R1/Measures/Overview/SB543"
        },
        {
         "t": " · "
        },
        {
         "t": "circularactionalliance.org",
         "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/OR-2027FeeSchedule_1126.pdf"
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
         "t": "Rhode Island"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Disposable food service containers ban"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "webserver.rilegislature.gov",
         "href": "https://webserver.rilegislature.gov/"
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
         "t": "Vermont"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Expanded polystyrene food service products"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.vermont.gov",
         "href": "https://legislature.vermont.gov/statutes/section/10/159/06696"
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
         "t": "Virginia"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Expanded polystyrene food service containers prohibition"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "lis.virginia.gov",
         "href": "https://lis.virginia.gov/"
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
         "t": "Washington"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Expanded polystyrene food service products ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Recycling Reform Act · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Recycling Reform Act: reuse and return rate targets · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Cold-beverage cup lids only on request"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 1, 2028: PRO draft plans due"
        }
       ]
      ],
      [
       [
        {
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245"
        },
        {
         "t": " · "
        },
        {
         "t": "ecology.wa.gov",
         "href": "https://ecology.wa.gov/waste-toxics/reducing-recycling-waste/our-recycling-programs/recycling-reform-act"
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
     "t": "No rule on cups found: Alabama, Alaska, Arizona, Arkansas, Connecticut, Florida, Georgia, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Massachusetts, Michigan, Mississippi, Missouri, Montana, Nebraska, Nevada, New Hampshire, New Mexico, North Dakota, Ohio, Oklahoma, Pennsylvania, South Carolina, South Dakota, Tennessee, Texas, United States (federal), Utah, West Virginia, Wisconsin, Wyoming."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Canada and Mexico"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Canada bans foam, PVC, carbon-black and oxo-degradable plastic cups nationally; PET, PP and coated paper cups stay legal. The cost of a legal cup sits in the provincial packaging programs, where producers pay their PRO by material. Toronto and Edmonton add reuse duties. Mexico has no federal cup rule yet. Its Circular Economy Law (in force Jan 20, 2026) creates producer responsibility for packaging, but does nothing until its regulations are issued. At least a dozen states ban single-use plastic or foam cups, among them Chiapas, Colima, Durango, Quintana Roo, Sinaloa and Yucatán."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Canada"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use Plastics Prohibition Regulations (SOR/2022-138), upheld by the Federal Court of Appeal on Jan 30, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Foam (EPS and XPS), PVC, carbon-black and oxo-degradable plastic cups; PET, PP and coated paper are not covered"
        }
       ]
      ],
      [
       [
        {
         "t": "Sale banned Dec 20, 2023"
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
         "t": "British Columbia"
        }
       ]
      ],
      [
       [
        {
         "t": "B.C. Reg. 254/2023 s. 11"
        }
       ]
      ],
      [
       [
        {
         "t": "Foam cups; lids only on request"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 15, 2024"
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
         "t": "Mexico City"
        }
       ]
      ],
      [
       [
        {
         "t": "Solid Waste Law art. 25 XI BIS"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cups and lids unless compostable"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2021"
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
     "t": "Vancouver banned foam cups from Jan 1, 2020 but repealed its ban on Apr 9, 2024, when the province's rule took over."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "Alberta"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Edmonton Single-use Item Reduction Bylaw · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Circular Materials Alberta fee (4 lines) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Edmonton bylaw: dine-in drinks in reusable cups; Edmonton bylaw: written policy to accept customers' reusable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rate 3.18 CAD/kg applies"
        }
       ]
      ],
      [
       [
        {
         "t": "knowledge.werecycle.ca",
         "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.edmonton.ab.ca",
         "href": "https://www.gov.edmonton.ab.ca/sites/default/files/public-files/assets/PDF/SingleUseBylawGuide.pdf"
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
         "t": "British Columbia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-Use and Plastic Waste Prevention Regulation; Vancouver foam cup and container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Recycle BC fee (4 lines) · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Single-Use and Plastic Waste Prevention Regulation: accessories on…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rate 4.26 CAD/kg applies"
        }
       ]
      ],
      [
       [
        {
         "t": "bclaws.gov.bc.ca",
         "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/254_2023"
        },
        {
         "t": " · "
        },
        {
         "t": "knowledge.werecycle.ca",
         "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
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
         "t": "Canada (federal)"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use Plastics Prohibition Regulations · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Plastic manufactured items Schedule 1 CEPA listing upheld on appeal; Federal Plastics Registry; Proposed Regulations Amending the Single-use Plastics Prohibition… (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 29, 2027: report due for calendar-2026 data"
        }
       ]
      ],
      [
       [
        {
         "t": "laws-lois.justice.gc.ca",
         "href": "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-138/FullText.html"
        },
        {
         "t": " · "
        },
        {
         "t": "canada.ca",
         "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/reduce-plastic-waste/single-use-plastic-overview.html"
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
         "t": "Manitoba"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " MMSM / Recycle Manitoba fee (4 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rate 1.3684 CAD/kg applies"
        }
       ]
      ],
      [
       [
        {
         "t": "knowledge.werecycle.ca",
         "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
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
         "t": "Mexico"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Aguascalientes; Baja California Sur; Campeche; Colima; 17 more · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Quintana Roo: Same law — extended responsibility for packaging · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Zacatecas: reusable tableware first in restaurants · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " NOM-161-SEMARNAT-2011; Ley General de Economía Circular; Ciudad de México; Estado de México; 4 more"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "dof.gob.mx",
         "href": "https://dof.gob.mx/nota_detalle.php?codigo=5286505&fecha=01/02/2013"
        },
        {
         "t": " · "
        },
        {
         "t": "dof.gob.mx",
         "href": "https://dof.gob.mx/nota_detalle.php?codigo=5778439&fecha=19/01/2026"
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
         "t": "New Brunswick"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Circular Materials New Brunswick fee (4 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rate 4.28 CAD/kg applies"
        }
       ]
      ],
      [
       [
        {
         "t": "knowledge.werecycle.ca",
         "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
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
         "t": "Nova Scotia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Circular Materials Nova Scotia fee (4 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 fee rates apply"
        }
       ]
      ],
      [
       [
        {
         "t": "knowledge.werecycle.ca",
         "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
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
         "t": "Ontario"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Blue Box Regulation · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Toronto Single-Use and Takeaway Items by-law: accept customers'…; Toronto by-law: reusable-cup acceptance notice · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Proposed RRCEA and Blue Box changes (proposed); Toronto by-law: single-use accessories on request"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: proposed changes to fee-schedule publishing"
        }
       ]
      ],
      [
       [
        {
         "t": "ontario.ca",
         "href": "https://www.ontario.ca/laws/regulation/r21391"
        },
        {
         "t": " · "
        },
        {
         "t": "ero.ontario.ca",
         "href": "https://ero.ontario.ca/notice/026-1058"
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
         "t": "Quebec"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Montréal by-law banning certain single-use items · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ÉEQ PFP 2026 (4 lines); Selective collection regulation · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " MAPAQ hygiene guidance on customers' own containers"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 7, 2027: the producer system takes in businesses and institutions"
        }
       ]
      ],
      [
       [
        {
         "t": "eeq.ca",
         "href": "https://www.eeq.ca/entreprises-tout-sur-votre-role/grilles-de-taux-utiles-pour-votre-declaration"
        },
        {
         "t": " · "
        },
        {
         "t": "guichetguta.ca",
         "href": "https://guichetguta.ca/wp-content/uploads/2023/03/21-040.pdf"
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
         "t": "Saskatchewan"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SK Recycles fee (4 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rate 2.04 CAD/kg applies"
        }
       ]
      ],
      [
       [
        {
         "t": "knowledge.werecycle.ca",
         "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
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
     "t": "No rule on cups found: Newfoundland and Labrador, Prince Edward Island."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "European Union"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Every member state applies the Single-Use Plastics Directive. Foam cups are banned, other plastic and plastic-lined cups must carry the marking, states must cut cup use, and producers pay toward litter clean-up as well as their packaging scheme. The packaging regulation (PPWR) adds the own-cup fill (Feb 12, 2027), the reusable-cup offer (Feb 12, 2028), the XPS ban (Feb 12, 2029) and the dine-in ban (Jan 1, 2030). The member tables show what each state adds: per-cup charges, plastic caps, reuse duties and city taxes."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Single-Use Plastics Directive 2019/904, Annex Part B"
        }
       ]
      ],
      [
       [
        {
         "t": "Expanded polystyrene (EPS) cups, including lids"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 3, 2021"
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
         "t": "PPWR",
         "href": "http://publications.europa.eu/resource/celex/32025R0040"
        },
        {
         "t": " art. 67(5) adds XPS to the directive's foam ban; member states must write it into national law"
        }
       ]
      ],
      [
       [
        {
         "t": "Extruded polystyrene cups and lids"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2029"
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
         "t": "PPWR art. 25 and Annex V: no single-use plastic packaging for dine-in"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic and plastic-lined dine-in cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree-law 143/2026",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04"
        },
        {
         "t": ", converted by Law 173 of Oct 5, 2026: dine-in single-use plastic packaging must be certified compostable (EN 13432)"
        }
       ]
      ],
      [
       [
        {
         "t": "Any plastic or plastic-lined dine-in cup not certified compostable"
        }
       ]
      ],
      [
       [
        {
         "t": "Duty since Aug 8, 2026; fines of €2,500 to €25,000 from Jan 1, 2030"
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
         "t": "Hungary"
        }
       ]
      ],
      [
       [
        {
         "t": "Govt Decree 301/2021 § 4(3)"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use beverage cups with more than 10% plastic by weight"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2026, after a transition that began Jul 1, 2024"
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
         "t": "AGEC law: single-use plastic cups banned; other single-use cups capped at 8% plastic; plastic-free from 2030 (moved from 2026 by the order of Dec 28, 2025)"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic cups; lined paper above 8% plastic"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2020; 8% cap Jan 1, 2024; plastic-free Jan 1, 2030"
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
         "t": "Sweden"
        }
       ]
      ],
      [
       [
        {
         "t": "Ordinance 2021:996",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2021996-om-engangsprodukter_sfs-2021-996/"
        },
        {
         "t": " § 14; the regulator has granted no exemptions"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic cups, and paper cups whose plastic (PLA included) tops 15%"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2024"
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
         "t": "Single-use plastic cups banned for dine-in"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic and plastic-lined dine-in cups"
        }
       ]
      ],
      [
       [
        {
         "t": "2024"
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
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " SUP Directive ban on EPS cups; SUP Directive Part B ban extended to XPS cups; PPWR ban on single-use plastic packaging for dine-in · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP EPR for cups · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " PPWR refill obligation: customers' own cups; PPWR reuse offer for takeaway · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " PPWR 10% reusable aim for takeaway · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " PPWR recycled-content minimum, contact-sensitive plastic packaging · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " SUP marking on cups; PPWR harmonised material labelling; PPWR reusable-packaging label · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " SUP Directive consumption reduction for cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: measurable quantitative reduction to be achieved by 2026 vs 2022"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/dir/2019/904/oj/eng"
        },
        {
         "t": " · "
        },
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/reg_impl/2020/2151/oj/eng"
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
         "t": "Austria"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ARA household packaging tariff · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Vienna: reusable-only drinks at events; Upper Austria: reusable-only drinks at events · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " AWG enabling power for single-use plastic packaging reduction"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rates take effect"
        }
       ]
      ],
      [
       [
        {
         "t": "ara.at",
         "href": "https://www.ara.at/uploads/Dokumente/Tarifbl%C3%A4tter/ARA-tariff-rates-2027.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "ris.bka.gv.at",
         "href": "https://www.ris.bka.gv.at/Dokumente/LgblAuth/LGBLA_WI_20200415_23/LGBLA_WI_20200415_23.pdf"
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
         "t": "Belgium"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Fost Plus packaging EPR rates 2027 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Flanders; Wallonia; Brussels Region; City of Brussels"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rates apply"
        }
       ]
      ],
      [
       [
        {
         "t": "fostplus.be",
         "href": "https://www.fostplus.be/en/media/2246/download"
        },
        {
         "t": " · "
        },
        {
         "t": "themis-test.vlaanderen.be",
         "href": "https://themis-test.vlaanderen.be/files/9d089660-bb9d-11ef-b858-c744da1c73d8/download"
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
         "t": "Bulgaria"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Mandatory charge on single-use plastic cups · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Outlets must provide alternatives to single-use plastic cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: minimum rises to BGN 0.25"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/bul207012.pdf"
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
         "t": "Croatia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " No single-use plastic cups in on-premises vending machines · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Mandatory charge for single-use plastic cups · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP waste-management fee for cups (proposed) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Reusable cups required in catering; Simple-service outlets must offer reusable cups · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Producer reduction targets for single-use plastics"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "narodne-novine.nn.hr",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2023_11_137_1864.html"
        },
        {
         "t": " · "
        },
        {
         "t": "fzoeu.hr",
         "href": "https://www.fzoeu.hr/UserDocsImages/Javna-Nabava2025/Odluka%20o%20naknadi%20gospodarenja%20SUP%20.pdf"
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
         "t": "Cyprus"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Green Dot Cyprus household packaging fees · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Enabling duty for single-use cup consumption reduction"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: measurable consumption reduction vs 2022 due by the year 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "http://faolex.fao.org/docs/pdf/cyp214376.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "greendot.com.cy",
         "href": "https://greendot.com.cy/wp-content/uploads/DETAILED-STATEMENT-2026.xls"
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
         "t": "Czechia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EKO-KOM sales packaging tariff"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 2026 price list ends"
        }
       ]
      ],
      [
       [
        {
         "t": "ekokom.cz",
         "href": "https://www.ekokom.cz/wp-content/uploads/2025/11/Price_list_valid_from_1_1_2026.pdf"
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
         "t": "Denmark"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Afgift af engangsservice · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EPR for certain single-use plastic products: cleanup fee; Dansk Producentansvar annual admin fee, single-use plastics"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: annual indexation of the fee rate"
        }
       ]
      ],
      [
       [
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2025/361"
        },
        {
         "t": " · "
        },
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2026/852"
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
         "t": "Estonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Draft ban on free single-use takeaway packaging (proposed) · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Packaging excise duty on cups · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ETO service fees 2026, sales packaging · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Reusable-only serving at public events · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Consumption-reduction action plan for single-use plastic cups; Draft: no non-refundable fee on reusable cups; events stay… (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: measurable reduction must be reached in 2026 against the first reporting year"
        }
       ]
      ],
      [
       [
        {
         "t": "kliimaministeerium.ee",
         "href": "https://kliimaministeerium.ee/ulevaade-jaatmeseaduse-pakendiseaduse-ja-tubakaseaduse-peamistest-muudatustest-mis-seotud-uhekordse"
        },
        {
         "t": " · "
        },
        {
         "t": "emta.ee",
         "href": "https://emta.ee/ariklient/maksud-ja-tasumine/aktsiisid/pakend"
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
         "t": "Finland"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Producer compensation to municipalities for SUP products 2026-2028; SPT SUP fee for cups; SPT recycling fees 2026 for cups; Producer responsibility extended to empty single-use plastic cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: per-inhabitant cost rises to 4.77 EUR for 2027 and 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "finlex.fi",
         "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/512"
        },
        {
         "t": " · "
        },
        {
         "t": "rinkiin.fi",
         "href": "https://rinkiin.fi/app/uploads/2026/09/FI-2025-Hinnasto-SPT-SUP-lisatty.pdf"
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Maximum plastic content of single-use cups · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Citeo household packaging fee · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Reusable cups for on-site dining; Lower price for drinks in the customer's own cup; Collective catering takeaway · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " National reuse trajectory for packaging · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " State may not buy single-use plastic for workplaces and events"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 10% reused packaging target year"
        }
       ]
      ],
      [
       [
        {
         "t": "aida.ineris.fr",
         "href": "https://aida.ineris.fr/node/39200"
        },
        {
         "t": " · "
        },
        {
         "t": "legifrance.gouv.fr",
         "href": "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006074220/"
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Single-use plastics fund levy, beverage cups; Potsdam packaging tax on single-use cups · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Reusable alternative for single-use cups; Small outlets: fill customers' own cups instead"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2028: the reusable-offer duty narrows to single-use plastic cups"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
        },
        {
         "t": " · "
        },
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/verpackdg/__60.html"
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
         "t": "Greece"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on single-use plastic cups for catering businesses) · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Environmental protection levy on single-use cups) · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " HERRCo packaging fee schedule, contract V-25.1 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Mandatory reusable alternative and own-cup discount-) · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " National consumption-reduction target for single-use plastic cups)"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 60% reduction vs 2022 to be achieved by the year 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "e-nomothesia.gr",
         "href": "https://www.e-nomothesia.gr/kat-periballon/nomos-4736-2020-phek-200a-20-10-2020.html"
        },
        {
         "t": " · "
        },
        {
         "t": "herrco.gr",
         "href": "https://www.herrco.gr/wp-content/uploads/2026/05/ΣΥΜΒΑΣΗ-ΣΥΝΕΡΓΑΣΙΑΣ-V-25.1.doc"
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
         "t": "Hungary"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on single-use beverage cups containing more than 10% plastic · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EPR fee on single-use plastic products and packaging, paid to MOHU · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Consumption-reduction scope"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "net.jogtar.hu",
         "href": "https://net.jogtar.hu/jogszabaly?docid=A2100301.KOR"
        },
        {
         "t": " · "
        },
        {
         "t": "net.jogtar.hu",
         "href": "https://net.jogtar.hu/jogszabaly?docid=A2500033.ENM"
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
         "t": "Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Environmental levy on single-use cups (proposed) · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Repak membership fee, plastic"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "repak.ie",
         "href": "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_Guide_2026.pdf"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use plastics decree · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic tax on single-use plastic articles · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CONAI environmental contribution, plastic cups · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Mandatory compostability of dine-in single-use packaging; Green-procurement criteria for catering and events; Customers may use their own containers"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: tax due to start; the 2027 budget bill would move it to Jul 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04"
        },
        {
         "t": " · "
        },
        {
         "t": "conai.org",
         "href": "https://www.conai.org/news-e-press/imballaggi-in-plastica-definiti-i-nuovi-valori-del-contributo-ambientale-conai/"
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
         "t": "Latvia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " EPS cup ban and cup marking · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " No free single-use plastic cups · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Natural resources tax on single-use cups and lids · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Offer reusable or non-plastic cups; tell customers about own cups"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "likumi.lv",
         "href": "https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums"
        },
        {
         "t": " · "
        },
        {
         "t": "likumi.lv",
         "href": "https://likumi.lv/ta/id/323733"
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
         "t": "Lithuania"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " No free single-use plastic cups in catering · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR and pollution tax on cup materials · "
        },
        {
         "t": "Deposit:",
         "b": 1
        },
        {
         "t": " Single-use plastic cups at mass events and beaches only with a deposit · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Alternative for on-site drinks and own-cup information"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "technical-regulation-information-system.ec.europa.eu",
         "href": "https://technical-regulation-information-system.ec.europa.eu/en/notification/25555"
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
         "t": "Luxembourg"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use plastics law; Single-use cups banned at public events · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Valorlux household fees · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Reusable cups mandatory for on-site consumption; Reusable takeaway containers with take-back; Bill 8482 (proposed) · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Bill 8482: reuse offer and 10/20/40% reusable takeaway share (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: proposed start of the BYO duty"
        }
       ]
      ],
      [
       [
        {
         "t": "legilux.public.lu",
         "href": "https://legilux.public.lu/"
        },
        {
         "t": " · "
        },
        {
         "t": "wdocs-pub.chd.lu",
         "href": "https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8482/20260731_AmendementGouvernemental.pdf"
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
         "t": "Malta"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " SUP restrictions · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.mt",
         "href": "https://legislation.mt/"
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Dine-in ban on single-use plastic cups · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Mandatory takeaway surcharge · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Verpact SUP surcharge · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to offer a reusable alternative for takeaway cups; Offices, businesses and schools lose the on-site collection exemption (proposed) · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 40% cut in plastic cup use by 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: collection threshold rises to 90%"
        }
       ]
      ],
      [
       [
        {
         "t": "afvalcirculair.nl",
         "href": "https://afvalcirculair.nl/minder-wegwerpplastic/veelgestelde-vragen/aanpassingen-regelgeving/"
        },
        {
         "t": " · "
        },
        {
         "t": "ondernemersplein.overheid.nl",
         "href": "https://ondernemersplein.overheid.nl/wetswijzigingen/meerprijs-wegwerpbekers-en-bakjes-verdwijnt/"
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
         "t": "Poland"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Single-use plastic cup charge · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to make reusable or non-plastic cups available · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Fines for cup-charge and alternative breaches"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2679/text.html"
        },
        {
         "t": " · "
        },
        {
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2024/433/text.pdf"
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
         "t": "Portugal"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use plastics decree · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Contribution on single-use takeaway packaging · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Household packaging EPR · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Takeaway must accept customers' own containers; Reusable alternative with deposit for takeaway cups · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Free tap water in clean non-disposable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "data.dre.pt",
         "href": "https://data.dre.pt/eli/dec-lei/78/2021/08/24/p/dre/pt/html"
        },
        {
         "t": " · "
        },
        {
         "t": "info-aduaneiro.portaldasfinancas.gov.pt",
         "href": "https://info-aduaneiro.portaldasfinancas.gov.pt/pt/informacao_aduaneira/Contribuicoes_ambientais/Documents/FAQ_Contribuicoes_Embalagens_utlizacao_unica.pdf"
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
         "t": "Romania"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " EPS cup ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Mandatory price for single-use plastic cups · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Offer reusable or plastic-free alternatives at the point of sale · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Progressive cut in plastic cups placed on the market"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislatie.just.ro",
         "href": "https://legislatie.just.ro/"
        },
        {
         "t": " · "
        },
        {
         "t": "mmediu.ro",
         "href": "https://mmediu.ro/storage/2025/06/Analiza-art.4_PUF_Rev.3-1.pdf"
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
         "t": "Slovakia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Takeaway cups: charge, reusable or biodegradable alternative · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " No single-use plastic cups for on-site consumption; No single-use plastic tableware at public events"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "slov-lex.sk",
         "href": "https://www.slov-lex.sk/"
        },
        {
         "t": " · "
        },
        {
         "t": "static.slov-lex.sk",
         "href": "https://static.slov-lex.sk/static/SK/ZZ/2015/79/20260101.html"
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
         "t": "Slovenia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Decree banning certain single-use plastic products · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP EPR litter-cost recovery for cups · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Events, drink machines and caterers must allow own cups and offer… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 20% cut in plastic cup use by 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "pisrs.si",
         "href": "https://pisrs.si/"
        },
        {
         "t": " · "
        },
        {
         "t": "zdruzenjeobcin.si",
         "href": "https://www.zdruzenjeobcin.si/wp-content/uploads/Izvajanje-Uredbe-o-zmanjsanju-vpliva-nekaterih-plasticnih-proizvodov-obcine.pdf"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " EPS cup ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Separate price for single-use plastic cups · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Special tax on non-reusable plastic packaging · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Household packaging EPR · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Events must offer alternatives to single-use cups; Duty to accept customers' reusable containers · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " SUP cup marking · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Free tap water in HORECA"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 Ecoembes rates apply"
        }
       ]
      ],
      [
       [
        {
         "t": "boe.es",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
        },
        {
         "t": " · "
        },
        {
         "t": "sede.agenciatributaria.gob.es",
         "href": "https://sede.agenciatributaria.gob.es/Sede/impuestos-especiales-medioambientales/impuesto-especial-sobre-envases-plastico-reutilizables/base-imponible-tipo-impositivo-cuota-tributaria.html"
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
         "t": "Sweden"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on cups with over 15% plastic · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Littering fee for plastic cups and lids · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to offer a reusable cup · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 50% cut in plastic cup use by 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "riksdagen.se",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2021996-om-engangsprodukter_sfs-2021-996/"
        },
        {
         "t": " · "
        },
        {
         "t": "riksdagen.se",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20211002-om-nedskrapningsavgifter_sfs-2021-1002/"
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
   "text": "UK, Türkiye and wider Europe"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The UK charges packaging producers disposal fees by material and recyclability rating, and taxes plastic packaging with under 30% recycled content. England, Scotland and Wales ban foam cups; Northern Ireland doesn't. Norway and Iceland follow the EU directive through the EEA. Türkiye's new regulation requires cafés and restaurants to fill a customer's own cup now and bans EPS cups from Jul 1, 2029. Switzerland has no national rule, but Basel-Stadt, Geneva and the canton of Bern require reusable cups at events. Russia and Belarus charge an eco-fee per tonne; Serbia, North Macedonia and Bosnia and Herzegovina charge through packaging schemes. Moldova bans single-use plastic cups."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "England"
        }
       ]
      ],
      [
       [
        {
         "t": "SI 2023/982"
        }
       ]
      ],
      [
       [
        {
         "t": "EPS and foamed XPS cups, with or without lids"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 1, 2023"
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
         "t": "Scotland"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic products ban"
        }
       ]
      ],
      [
       [
        {
         "t": "EPS cups and lids"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 1, 2022"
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
         "t": "Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic products Act"
        }
       ]
      ],
      [
       [
        {
         "t": "EPS cups banned; the polystyrene cup-lid ban has not been brought into force"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 30, 2023 (lids: not yet)"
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
         "t": "Türkiye"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-Use Plastics Regulation",
         "href": "https://www.resmigazete.gov.tr/eskiler/2026/12/20261205-8.htm"
        }
       ]
      ],
      [
       [
        {
         "t": "EPS cups; cup marking from Jan 1, 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2029"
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
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "Albania"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Draft decision on packaging and packaging waste - HoReCa single-use… (proposed) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Draft decision on packaging - takeaway reusable offer and own… (proposed) · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Draft decision on packaging - 10% reuse goal for takeaway (proposed) · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " DCM 177/2012 on packaging and packaging waste"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2028: reusable takeaway offer starts, if adopted; own-container filling Feb 12, 2029"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/alb122716.pdf"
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
         "t": "Belarus"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on single-use plastic tableware in public catering · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Payment for organising collection of waste of plastic tableware"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "vtoroperator.by",
         "href": "https://vtoroperator.by/rop/legislation/"
        },
        {
         "t": " · "
        },
        {
         "t": "pravo.by",
         "href": "https://pravo.by/novosti/novosti-pravo-by/2021/june/64883/"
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
         "t": "Bosnia and Herzegovina"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " FBiH Rulebook on packaging - single-use cups are primary packaging; FBiH Environmental Fund packaging fee - plastic; FBiH Environmental Fund packaging fee - paper and board; Ekopak tariff - plastic; 1 more"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ekopak.ba",
         "href": "https://www.ekopak.ba/files/admin/docs/c69fc4f7a3cee8d7be565883ef6f9ca4.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "ekopak.ba",
         "href": "https://www.ekopak.ba/files/admin/docs/b1f209383c23658ca81c15542ccc41f6.pdf"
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
         "t": "England"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use polystyrene cup ban · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PackUK disposal fees 2026/27"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: 2027/28 fees apply"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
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
         "t": "Iceland"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use plastics ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Recycling fee on single-use plastic products · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " SUP consumption-reduction goal for cups · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "urvinnslusjodur.is",
         "href": "https://www.urvinnslusjodur.is/framleidendaabyrgd/voruflokkar/plastvorur"
        },
        {
         "t": " · "
        },
        {
         "t": "stjornarradid.is",
         "href": "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2021/07/02/Bann-vid-einnota-plastvorum-tekur-gildi/"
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
         "t": "Moldova"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on single-use plastic tableware incl. cups; Draft amendment of Waste Law 209/2016 transposing SUP Directive… (proposed) · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Draft Law on environmental payments and taxes: product tax on… (proposed) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Draft amendment of Waste Law 209/2016 - reusable alternatives and… (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: proposed entry into force if adopted"
        }
       ]
      ],
      [
       [
        {
         "t": "lex.justice.md",
         "href": "https://lex.justice.md/index.php?action=view&view=doc&id=366254&lang=1"
        },
        {
         "t": " · "
        },
        {
         "t": "particip.gov.md",
         "href": "https://particip.gov.md/ro/download_attachment/38016"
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
         "t": "Montenegro"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Law on Waste Management 2024: SUP ban incl. EPS beverage cups · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Law on Waste Management 2024: SUP EPR incl. cups · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Law on Waste Management 2024: SUP marking · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " National Waste Management Plan 2025-2029: SUP consumption reduction"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 20, 2027: producers of single-use plastic cups must join a take-back system"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mne230606.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "sluzbenilist.me",
         "href": "https://www.sluzbenilist.me/registri/390996/download"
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
         "t": "North Macedonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on single-use plastic packaging in hospitality venues in… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Law on Management of Packaging and Packaging Waste - packaging EPR; Pakomak packaging EPR tariff 2026 - plastic; Pakomak packaging EPR tariff 2026 - paper/cardboard"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mac209456.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "pakomak.mk",
         "href": "https://pakomak.mk/Pages/Index/Za_klientite_2"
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
         "t": "Northern Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PackUK disposal fees 2026/27"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: 2027/28 fees apply"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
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
         "t": "Norway"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Product regulation, single-use plastics ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EPR for single-use plastic products; EPR for single-use plastic cups that are not packaging · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Product regulation, SUP marking · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Annual regulator fee per approved SUP PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: cost-coverage duty starts; first annual payment to municipalities due Oct 1, 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-922/%C2%A72b-3"
        },
        {
         "t": " · "
        },
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/LTI/forskrift/2025-11-12-2278"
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
         "t": "Russia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Eco-fee, plastic tableware incl. disposable cups; Eco-fee, paper/board cups; Eco-fee, polystyrene packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 base rate and 45% normative apply"
        }
       ]
      ],
      [
       [
        {
         "t": "ips.pravo.gov.ru",
         "href": "http://ips.pravo.gov.ru/api/ips/legislation/document?nd=1000000000607277700&target_format=html"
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
         "t": "Scotland"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use plastic products ban · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PackUK disposal fees 2026/27"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: 2027/28 fees apply"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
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
         "t": "Serbia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Serbia packaging fee - PET; Serbia packaging fee - other plastics; Serbia packaging fee - paper · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Law on Packaging and Packaging Waste - packaging filled at point of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2029: end of the 2025-2029 Packaging Waste Reduction Plan period"
        }
       ]
      ],
      [
       [
        {
         "t": "paragraf.rs",
         "href": "https://www.paragraf.rs/propisi_download/zakon_o_ambalazi_i_ambalaznom_otpadu.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "paragraf.rs",
         "href": "https://www.paragraf.rs/propisi/zakon-o-naknadama-za-koriscenje-javnih-dobara.html"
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
         "t": "Switzerland"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " City of Geneva single-use plastic ban on public domain · "
        },
        {
         "t": "Deposit:",
         "b": 1
        },
        {
         "t": " Canton of Bern reusable-tableware and deposit duty at permitted events · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Basel-Stadt reusable tableware duty; City of Geneva; City of Bern reusable-and-deposit tableware duty at events"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "bs.ch",
         "href": "https://www.bs.ch/wsu/aue/abteilung-abfall-und-rohstoffe/mehrweggeschirrpflicht"
        },
        {
         "t": " · "
        },
        {
         "t": "geneve.ch",
         "href": "https://www.geneve.ch/themes/environnement-urbain-espaces-verts/utilisation-espace-public/vaisselle-reutilisable-obligatoire"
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
         "t": "Türkiye"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-Use Plastics Regulation · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Recovery Participation Share, plastic and composite packaging · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Single-Use Plastics Regulation, consumption reduction · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Single-Use Plastics Regulation, marking"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 amounts take effect"
        }
       ]
      ],
      [
       [
        {
         "t": "resmigazete.gov.tr",
         "href": "https://www.resmigazete.gov.tr/eskiler/2026/12/20261205-8.htm"
        },
        {
         "t": " · "
        },
        {
         "t": "resmigazete.gov.tr",
         "href": "https://www.resmigazete.gov.tr/eskiler/2025/12/20251230-6-1.pdf"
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
         "t": "United Kingdom (UK-wide)"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Polystyrene cup bans; Wales ban on polystyrene cup lids · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PackUK disposal fees 2026/27"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: 2027/28 fees apply"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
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
         "t": "Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use plastic products ban; Wales ban on polystyrene cup lids · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PackUK disposal fees 2026/27"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: 2027/28 fees apply"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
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
     "t": "No rule on cups found: Georgia, Ukraine."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Middle East"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The UAE banned single-use plastic cups and lids nationwide on Jan 1, 2026, after Abu Dhabi and Dubai banned foam. Israel and Jordan make the producer or importer of a cup join a packaging scheme, and Israel's law names the café coffee cup. Saudi Arabia requires disposable plastic cups to be oxo-degradable to its SASO standard, the opposite of the EU, which bans oxo-degradable plastic. Bahrain bans only small pre-filled water cups."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "UAE"
        }
       ]
      ],
      [
       [
        {
         "t": "Ministerial Resolution 380/2022; Dubai and Abu Dhabi rules came earlier"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cups and lids, and foam cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2026 (foam: Abu Dhabi Jun 1, 2024; Dubai Jan 1, 2025)"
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
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "Bahrain"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on plastic water containers and cups under 200 ml · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Technical regulation for degradable plastic products · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "moic.gov.bh",
         "href": "https://www.moic.gov.bh/en/node/1333"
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
         "t": "Israel"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging Law · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Government decision ending purchase of disposable tableware in…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "chamber.org.il",
         "href": "https://www.chamber.org.il/media/146151/תמיר-דף-מידע.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.il",
         "href": "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/environmental_355/he/repository-of-answers_environmental-protection_environmental_355.pdf"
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
         "t": "Jordan"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Instructions implementing the national EPR mechanism for packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "moenv.gov.jo",
         "href": "https://moenv.gov.jo/ebv4.0/root_storage/ar/eb_list_page/%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D8%A7%D8%AA_%D8%AA%D8%B7%D8%A8%D9%8A%D9%82_%D8%A7%D9%84%D8%A2%D9%84%D9%8A%D8%A9_%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A%D8%A9_%D9%84%D9%85%D8%A8%D8%AF%D8%A3_%D9%85%D8%B3%D8%A4%D9%88%D9%84%D9%8A%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AC_%D8%A7%D9%84%D9%85%D9%85%D8%AA%D8%AF%D8%A9_%D9%84%D9%85%D8%B9%D8%A7%D9%84%D8%AC%D8%A9_%D8%A7%D9%84%D8%A2%D8%AB%D8%A7%D8%B1_%D8%A7%D9%84%D8%B3%D9%84%D8%A8%D9%8A%D8%A9_%D8%A7%D9%84%D9%86%D8%A7%D8%AA%D8%AC%D8%A9_%D8%B9%D9%86_%D9%86%D9%81%D8%A7%D9%8A%D8%A7%D8%AA_%D9%85%D9%88%D8%A7%D8%AF_%D8%A7%D9%84%D8%AA%D8%B9%D8%A8%D8%A6%D8%A9_%D9%88%D8%A7%D9%84%D8%AA%D8%BA%D9%84%D9%8A%D9%81_%D9%88%D8%AA%D8%B9%D8%AF%D9%8A%D9%84%D8%A7%D8%AA%D9%87%D8%A7_%D9%84%D8%B3%D9%86%D8%A9_2022.pdf"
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
         "t": "Lebanon"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "— · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Saudi Arabia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " SASO Technical Regulation for Degradable Plastic Products"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "saso.gov.sa",
         "href": "https://saso.gov.sa/ar/mediacenter/news/Pages/saso_news_1064.aspx"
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
         "t": "United Arab Emirates"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ministerial Resolution 380/2022 on regulating single-use products in…; Dubai Executive Council Resolution 124/2023 regulating single-use…; Abu Dhabi Single-Use Plastic Policy - Styrofoam ban · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " MR 380/2022 Art. 6: availability of multi-use alternatives"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/uae221657.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "dlp.dubai.gov.ae",
         "href": "https://dlp.dubai.gov.ae/Legislation%20Reference/2023/Executive%20Council%20Resolution%20No.%20%28124%29%20of%202023%20Regulating%20the%20Use%20of%20Single-use%20Products.html"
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
     "t": "No rule on cups found: Kuwait, Oman, Qatar."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Africa"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Rwanda, Senegal, Mauritius and Seychelles ban single-use plastic cups, and Mauritius has counted plastic-lined paper as plastic since Oct 1, 2025. South Africa and Kenya charge producers through EPR schemes that name cups. Elsewhere the rules are narrower: foam bans (Ghana from Jan 1, 2027, Lagos, Zimbabwe), bans in protected areas (Kenya) or one governorate (Egypt's Red Sea), Morocco's 1.5% eco-tax on plastic cups, and take-back duties without a fee (Nigeria, Uganda, Cameroon)."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Kenya"
        }
       ]
      ],
      [
       [
        {
         "t": "Gazette Notice 4858 of 2019"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cups in protected areas"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 4, 2020"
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
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "Algeria"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "— · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Cameroon"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Deposit:",
         "b": 1
        },
        {
         "t": " Mandatory deposit system for non-biodegradable packaging · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Arrêté conjoint réglementant les emballages non biodégradables · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/cmr205197.pdf"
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
         "t": "Egypt"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Red Sea Governorate ban on single-use plastics"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "upi.com",
         "href": "https://www.upi.com/Top_News/World-News/2019/04/02/Egypt-province-bans-disposable-plastics-at-restaurants-stores/2031554219543/"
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
         "t": "Ethiopia"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Solid Waste Management and Disposal Proclamation · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/en/countries/et/national-legislation/solid-waste-management-and-disposal-proclamation-no-13832025"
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
         "t": "Ghana"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on polystyrene foam products"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: foam ban takes effect"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.gov.gh",
         "href": "https://www.epa.gov.gh/new/epa-intensifies-public-education-on-ban-of-polystyrene-foam-products/"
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
         "t": "Kenya"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on single-use plastics in protected areas · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Sustainable Waste Management Regulations, 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "nema.go.ke",
         "href": "https://nema.go.ke/wp-content/uploads/2025/02/EPR-AND-WATER-QUALITY-REGULATIONS-L.N._176-177_.pdf"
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
         "t": "Mauritius"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Environment Regulations 2020; Environment Regulations 2025 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Registration of biodegradable single-use cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 14, 2027: the exemption for dairy and dessert cups is due to end"
        }
       ]
      ],
      [
       [
        {
         "t": "environment.govmu.org",
         "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/22%28i%29.%20GN%20156%20of%202020%20-%20%20Environment%20Protection%20%28Control%20of%20single%20use%20plastic%20products%29%20Regulations%202020.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "environment.govmu.org",
         "href": "https://environment.govmu.org/Documents/Legislations/2025/Environment%20%28Control%20of%20Single%20Use%20of%20Plastic%20Products%29%20%28Amendment%20No.%202%29%20Regulations%202025.pdf"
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
         "t": "Morocco"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Taxe écologique sur la plasturgie"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "cms.law",
         "href": "https://cms.law/en/fra/legal-updates/loi-de-finances-n-115-12-pour-l-annee-budgetaire-2013-flash-info-maroc"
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
         "t": "Mozambique"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Taxa Ambiental sobre Embalagem · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Packaging Standardisation System · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "clubofmozambique.com",
         "href": "https://clubofmozambique.com/news/mozambique-to-charge-environmental-levy-on-packaging-meet-the-tae-278790/"
        },
        {
         "t": " · "
        },
        {
         "t": "vda.pt",
         "href": "https://www.vda.pt/xms/files/v1/Newsletters/2018/Flash_VdA_MZ_New_Regulation_on_the_Extended_Responsability.pdf"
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
         "t": "Nigeria"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Lagos State ban on Styrofoam food packs and single-use plastics; Federal ban on single-use plastics in federal MDAs · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " National Environmental Regulations 2011"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/nig208747.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "fmino.gov.ng",
         "href": "https://fmino.gov.ng/fg-inaugurates-inter-ministerial-committee-on-ban-of-single-use-plastics/"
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
         "t": "Rwanda"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Law N°17/2019 prohibiting plastic carry bags and single-use plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/rwa201553.pdf"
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
         "t": "Senegal"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Loi relative à la prévention et à la réduction de l'incidence sur… · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Taxe plastique · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Producer marking duty"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/sen200382.pdf"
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
         "t": "Seychelles"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Environment Protection Regulations, 2017"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gazette.sc",
         "href": "https://www.gazette.sc/sites/default/files/2026-11/SI%2074%202026%20-%20Customs%20Management%20%28Import%20Permit%29%20Regulations%202026.pdf"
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
         "t": "South Africa"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EPR Scheme for Paper, Packaging and Some Single Use Products; Circular Energy PRO EPR fee schedule; Proposed Regulations regarding Extended Producer Responsibility, 2026 (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.za",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43882gon1187.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "circular-energy.org",
         "href": "https://circular-energy.org/epr-fees/"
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
         "t": "Uganda"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Plastics producer duties; Waste Regs 2020 reg. 39)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/uga203454.pdf"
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
         "t": "Zambia"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Environmental Management Regulations, 2018 - plastic identification…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/zam228997.pdf"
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
         "t": "Zimbabwe"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Environmental Management Regulations, 2012 - expanded polystyrene ban"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "herald.co.zw",
         "href": "https://www.herald.co.zw/government-bans-kaylite-packaging-%E2%80%A2health-considerations-cited-%E2%80%A2defiant-citizens-face-prosecution/"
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
     "t": "No rule on cups found: Botswana, Côte d'Ivoire, Malawi, Namibia, Tanzania, Tunisia."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Asia"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "India is the strictest market for single-use cups. Plastic cups have been banned since Jul 1, 2022, the national task force reads the ban as covering PE-coated paper, and Tamil Nadu bans coated paper cups by name. Taiwan runs the fullest reuse regime: no plastic cups at drink shops, NT$5 off for an own cup, and reusable cups to lend in 30% of chain outlets. Korea bans plastic cups for dine-in. Japan, the Philippines, Vietnam, Kazakhstan and Bangladesh charge producers or set recovery targets on cup materials. Sri Lanka bans plastic cups and China bans foam tableware."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "India"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic Waste Management Amendment 2021 bans plastic cups; the national task force said on Jun 24, 2022 that coated paper cups get no exemption"
        }
       ]
      ],
      [
       [
        {
         "t": "PP, PET and foam cups; PE-coated paper by interpretation"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2022"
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
         "t": "India: Tamil Nadu"
        }
       ]
      ],
      [
       [
        {
         "t": "G.O.(Ms) No. 84 of 2018, upheld by the "
        },
        {
         "t": "Supreme Court on Oct 20, 2023",
         "href": "https://api.sci.gov.in/supremecourt/2019/25774/25774_2019_8_1501_47917_Judgement_20-Oct-2023.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic-coated paper cups, foam cups, plastic tumblers"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2019"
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
         "t": "Taiwan"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic cup ban at drink shops, now designated in every county"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic single-use cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Nationwide by Sep 2024"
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
         "t": "China"
        }
       ]
      ],
      [
       [
        {
         "t": "National foam tableware ban; Hainan's non-biodegradable list names cups with lids"
        }
       ]
      ],
      [
       [
        {
         "t": "Foam cups; non-biodegradable cups in Hainan"
        }
       ]
      ],
      [
       [
        {
         "t": "End of 2020"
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
         "t": "Vietnam"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic roadmap"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic cups in malls, supermarkets, hotels and tourist sites"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2026"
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
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "Bangladesh"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Extended Producer Responsibility Guidelines for Plastic Waste… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " MoEFCC notification identifying 17 single-use plastic items"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "thefinancialexpress.com.bd",
         "href": "https://thefinancialexpress.com.bd/trade/bangladesh-enforces-2026-epr-guidelines-divides-plastic-products-into-5-categories"
        },
        {
         "t": " · "
        },
        {
         "t": "news.mongabay.com",
         "href": "https://news.mongabay.com/2024/10/bangladeshs-new-government-implements-strong-measures-to-eliminate-single-use-plastic"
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
         "t": "China"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Opinions on Further Strengthening Plastic Pollution Control: foam…; Hainan ban on single-use non-biodegradable plastic products"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ndrc.gov.cn",
         "href": "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202007/P020200717330031358767.pdf"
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
         "t": "India"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Plastic Waste Management Rules, 2021 - identified single-use plastic…; Tamil Nadu ban on 14 use-and-throw plastics; Kerala High Court ban on single-use plastics at events, hill tourist… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PWM Rules Schedule II EPR Guidelines · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Kerala Green Protocol: reusable tableware at government meetings and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: start of FY 2027-28: recycled content Category I 50%, II 20%, III 10%; recycling targets…"
        }
       ]
      ],
      [
       [
        {
         "t": "pib.gov.in",
         "href": "https://pib.gov.in/PressReleasePage.aspx?PRID=1745433"
        },
        {
         "t": " · "
        },
        {
         "t": "egazette.gov.in",
         "href": "https://egazette.gov.in/WriteReadData/2026/271465.pdf"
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
         "t": "Indonesia"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Bali single-use plastic limits · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Producer waste reduction roadmap · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2029: 30% reduction target year"
        }
       ]
      ],
      [
       [
        {
         "t": "peraturan.bpk.go.id",
         "href": "https://peraturan.bpk.go.id/Details/312182/permen-lhk-no-75-tahun-2019"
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
         "t": "Japan"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Containers and Packaging Recycling Act: recommoditisation commission…"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: FY2027 unit prices apply"
        }
       ]
      ],
      [
       [
        {
         "t": "jcpra.or.jp",
         "href": "https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf"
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
         "t": "Kazakhstan"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Extended producer obligations: list of covered products"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "zakon.uchet.kz",
         "href": "https://zakon.uchet.kz/rus/docs/V2200030484"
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
         "t": "Malaysia"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Selangor polystyrene food container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " National packaging EPR framework (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030: mandatory packaging EPR targeted"
        }
       ]
      ],
      [
       [
        {
         "t": "thestar.com.my",
         "href": "https://www.thestar.com.my/metro/metro-news/2024/03/08/jamaliah-state-to-review-ineffective-polystyrene-ban"
        },
        {
         "t": " · "
        },
        {
         "t": "bernama.com",
         "href": "https://www.bernama.com/en/news.php?id=2627229"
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
         "t": "Pakistan"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-Use Plastics Regulations 2023"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "nation.com.pk",
         "href": "https://www.nation.com.pk/06-Jun-2023/minister-unveils-single-use-plastics-regulations-to-combat-plastic-pollution"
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
         "t": "Philippines"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Extended Producer Responsibility Act of 2022 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Quezon City dine-in single-use ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: compliance date for the 60% recovery/offset target"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/phi233819.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "quezoncity.gov.ph",
         "href": "https://quezoncity.gov.ph/public-notice/sp-2876-s-2019an-ordinance-prohibiting-the-distribution-and-or-use-of-single-use-plastics-disposable-materials-including-cutlery-for-dine-in-purposes-in-all-hotels-and-restaurants-in-quezon-city/"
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
         "t": "Singapore"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " No disposables for dine-in at new and replacement hawker centres · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Mandatory Packaging Reporting · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 31, 2027: annual reporting deadline for 2026 packaging data"
        }
       ]
      ],
      [
       [
        {
         "t": "nea.gov.sg",
         "href": "https://www.nea.gov.sg/our-services/waste-management/mandatory-packaging-reporting"
        },
        {
         "t": " · "
        },
        {
         "t": "nea.gov.sg",
         "href": "https://www.nea.gov.sg/media/news/news/index/eight-recommendations-from-citizens-workgroup-on-reducing-excessive-consumption-of-disposables-supported-and-to-be-further-developed"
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
         "t": "South Korea"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " In-store single-use cup restriction · "
        },
        {
         "t": "Deposit:",
         "b": 1
        },
        {
         "t": " Disposable cup deposit · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Financial support for reusable-container washing businesses"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "law.go.kr",
         "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=283445&efYd=20260820"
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
         "t": "Sri Lanka"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " National Environmental Act order banning single-use plastic items"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "documents.gov.lk",
         "href": "https://www.documents.gov.lk/view/extra-gazettes/2023/7/2341-30_E.pdf"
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
         "t": "Taiwan"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Plastic single-use beverage cup ban at drink shops · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Own-cup price difference · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Reusable cup lending and cup reduction rates · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Draft amendment moving cup-notice penalties to the Resource… (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gazette.nat.gov.tw",
         "href": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032186/ch07/type3/gov60/num22/Eg.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "orgws.kcg.gov.tw",
         "href": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/314/relfile/68414/271695/3f31d6d4-e4be-4dfb-bda3-61a3c3735688.pdf"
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
         "t": "Thailand"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " DNP notification banning foam and single-use plastic in national parks · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Plastic Waste Management Roadmap 2018-2030 / Action Plan Phase II…"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2027: end of Action Plan Phase II"
        }
       ]
      ],
      [
       [
        {
         "t": "onep.go.th",
         "href": "https://www.onep.go.th/?p=64090"
        },
        {
         "t": " · "
        },
        {
         "t": "pcd.go.th",
         "href": "https://www.pcd.go.th/wp-content/uploads/2021/10/pcdnew-2021-10-19_08-59-54_995414.pdf"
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
         "t": "Vietnam"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Single-use plastic phase-out roadmap; Hanoi plastic reduction resolution · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Waste treatment support contribution on single-use plastic products · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging recycling responsibility"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: markets/convenience stores stop circulating single-use plastics and foam boxes"
        }
       ]
      ],
      [
       [
        {
         "t": "congbaocdn.chinhphu.vn",
         "href": "https://congbaocdn.chinhphu.vn/180507251028987904/2026/4/20/469301-1776647243_v1_1776647876_signed.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "moit.gov.vn",
         "href": "https://moit.gov.vn/bao-ve-moi-truong/sau-nam-2025-khong-luu-hanh-va-su-dung-san-pham-nhua-su-dung-mot-lan-bao-bi-nhua-kho-phan-huy-sinh-hoc-tai-cac-trung-tam.html"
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
     "t": "No rule on cups found: Cambodia, Laos, Mongolia, Myanmar, Nepal, Uzbekistan."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Latin America and the Caribbean"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Latin America bans by material. Peru, Ecuador, Belize and Barbados ban plastic or foam cups nationally. Chile requires takeaway cups to be non-plastic or certified compostable plastic and bars plastic single-use cups for on-site drinks. Colombia's ban arrives on Jul 8, 2030. Costa Rica, Jamaica, the Bahamas and Trinidad and Tobago ban only foam, and the Dominican Republic bans uncertified foam cups from Dec 17, 2026. Brazil and Uruguay make cup makers and importers meet packaging recovery targets, and Chile counts cups toward household packaging targets."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Peru"
        }
       ]
      ],
      [
       [
        {
         "t": "Law 30884"
        }
       ]
      ],
      [
       [
        {
         "t": "EPS cups and non-recyclable polymer cups"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Ecuador"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastics law (RO 354), art. 9"
        }
       ]
      ],
      [
       [
        {
         "t": "Polystyrene cups without minimum recycled content; then non-recyclable plastic cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 21, 2022; Dec 21, 2023"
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
         "t": "Chile"
        }
       ]
      ],
      [
       [
        {
         "t": "Ley 21.368 art. 4"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeaway cups must be non-plastic or certified compostable plastic"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 13, 2026"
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
         "t": "São Paulo (city)"
        }
       ]
      ],
      [
       [
        {
         "t": "Lei 17.261/2020; fines from BRL 1,000 to 8,000 for repeat breaches"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cups at restaurants, bars, hotels and events"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2021"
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
         "t": "Colombia"
        }
       ]
      ],
      [
       [
        {
         "t": "Law 2232 of 2022"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cups unless 100% national recycled content or otherwise exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 8, 2030"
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
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "Argentina"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Chaco: Programa de Reducción de Utilización de Sorbetes y Vasos…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "marval.com",
         "href": "https://www.marval.com/archive/a_newsletters/Chaco-Ley3700.pdf"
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
         "t": "Bahamas"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Environmental Protection Act, 2019"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/en/countries/bs/national-legislation/environmental-protection-control-plastic-pollution-act-no-38-2019"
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
         "t": "Barbados"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Control of Disposable Plastics Act, 2019"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "barbadosparliament.com",
         "href": "https://www.barbadosparliament.com/uploads/document/8dfda40c3ffafeb35aaae98691f50536.pdf"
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
         "t": "Belize"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Environmental Protection Regulations, 2020"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/BLZ223187.pdf"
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
         "t": "Bolivia"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " La Paz departmental law on plastic bags, single-use disposable… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "eju.tv",
         "href": "https://eju.tv/2019/05/ley-departamental-prohibe-el-uso-de-bolsas-plasticas-y-botellas-pet-de-un-solo-uso-en-la-paz/"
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
         "t": "Brazil"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " São Paulo city ban on disposable plastic cups, plates and cutlery · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Decree 12.688/2025: plastic packaging reverse logistics… · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " São Paulo Lei 17.261/2020 art. 1 §2: children's party venues must… · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Decree 12.688/2025 art. 32: returnable plastic packaging reporting…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: national recovery target rises to 33%"
        }
       ]
      ],
      [
       [
        {
         "t": "planalto.gov.br",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm"
        },
        {
         "t": " · "
        },
        {
         "t": "legislacao.prefeitura.sp.gov.br",
         "href": "https://legislacao.prefeitura.sp.gov.br/leis/lei-17261-de-13-de-janeiro-de-2020"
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
         "t": "Chile"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ley 21.368 art. 4: takeaway single-use limited to non-plastic or… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " DS 12/2020 household packaging targets · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Ley 21.368 art. 3: no single-use items for on-site consumption · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " DS 30/2024 MMA reglamento: certified-plastic marking and certificate…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 7, 2028: certified-plastic cups must carry the marking"
        }
       ]
      ],
      [
       [
        {
         "t": "diariooficial.interior.gob.cl",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/09/44594/01/2899831.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "diariooficial.interior.gob.cl",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2021/08/13/43027/01/1993947.pdf"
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
         "t": "Colombia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Law 2232 of 2022: gradual ban on single-use plastics; Law 2232 art. 13: public entities may not contract for single-use… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Law 2232 art. 11 single-use plastics labeling regulation"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 8, 2030: single-use plastic cup ban takes effect"
        }
       ]
      ],
      [
       [
        {
         "t": "minambiente.gov.co",
         "href": "https://www.minambiente.gov.co/wp-content/uploads/2024/07/LEY-2232-DE-07-DE-JULIO-DE-2022.pdf"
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
         "t": "Costa Rica"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ley para la prohibición del poliestireno expandido; Ley para combatir la contaminación por plástico y proteger el…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/cos191341.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "binasss.sa.cr",
         "href": "https://www.binasss.sa.cr/opac-ms/media/digitales/Ley%20para%20combatir%20la%20contaminaci%c3%b3n%20por%20pl%c3%a1stico%20y%20proteger%20el%20ambiente.pdf"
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
         "t": "Dominican Republic"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ley 98-25 modifying Ley 225-20, art. 26; Ley 98-25, art. 27 párrafo I"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 17, 2026: sales ban on foam cups without a biodegradability certificate"
        }
       ]
      ],
      [
       [
        {
         "t": "dgii.gov.do",
         "href": "https://dgii.gov.do/legislacion/leyesTributarias/Documents/Leyes%20de%20Instituciones%20y%20Fondos%20de%20Terceros/98-25.pdf"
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
         "t": "Ecuador"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ley Orgánica para la Racionalización, Reutilización y Reducción de… · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Plastics law transition charge: no free single-use plastic items · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Plastics law art. 12: no disposable plastic tableware in hospitality · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Plastics law: reuse and recycling label"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/ecu200078.pdf"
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
         "t": "Jamaica"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " NRCA Order, 2018 and Trade Order, 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "nepa.gov.jm",
         "href": "https://www.nepa.gov.jm/sites/default/files/2025-01/Distribution_and_Use_of_Single_Use_Plastic_Food_Containers_Ended.pdf"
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
         "t": "Panama"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Resolución DM-0496-2025"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "miambiente.gob.pa",
         "href": "https://miambiente.gob.pa/miambiente-prohibe-el-uso-de-plasticos-y-foam-en-las-areas-protegidas-del-pais-a-partir-de-enero-de-2026/"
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
         "t": "Peru"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Law 30884 on single-use plastics and disposable containers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/per189664.pdf"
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
         "t": "Trinidad and Tobago"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Import ban on finished expanded polystyrene food and beverage… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " TTCS 9:2023 compulsory standard for compostable food-contact…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gottbs.com",
         "href": "https://gottbs.com/product/ttcs-92023-biodegradable-materials-food-contact-single-use-products-for-composting-in-municipal-or-industrial-facilities-compulsory-requirements/"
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
         "t": "Uruguay"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Resolución MA 271/021 num. 7: disposable-cup makers and importers… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Resolución MA 272/021: public bodies' plans to cut disposable…"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 30% global recovery target due"
        }
       ]
      ],
      [
       [
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/resoluciones-ma/SN20210506001-2021"
        },
        {
         "t": " · "
        },
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/resoluciones-ma/SN20210506002-2021"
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
         "t": "Venezuela"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "— · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
     "t": "No rule on cups found: El Salvador, Guatemala, Honduras, Nicaragua, Paraguay."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Oceania"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Australia regulates cups state by state. South Australia and Western Australia ban plastic and plastic-lined cups unless certified compostable to AS 4736 or AS 5810. New South Wales, Victoria, Queensland and the ACT ban foam cups, and New South Wales has legislated reuse duties: fill a customer's own cup from Jan 1, 2028 and offer a reusable cup from Dec 1, 2030. Hobart bans plastic-lined cups and Darwin bars disposable cups on council land. Nationally, cups fall under the Australian Packaging Covenant. New Zealand, Fiji and Samoa ban foam cups, and Vanuatu bans plastic cups."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bans",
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Cups affected"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "New South Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic Reduction and Circular Economy Act 2021"
        }
       ]
      ],
      [
       [
        {
         "t": "EPS cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 1, 2022"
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
         "t": "New Zealand"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic phase-out stage 1"
        }
       ]
      ],
      [
       [
        {
         "t": "EPS cups and solid polystyrene takeaway packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 1, 2022"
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
     "t": "Every jurisdiction checked",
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
         "t": "Jurisdiction"
        }
       ]
      ],
      [
       [
        {
         "t": "Single use"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "What applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Next dated step"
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
         "t": "Australia (federal)"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Used Packaging Materials NEPM / Australian Packaging Covenant"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.au",
         "href": "https://legislation.gov.au/F2011L02093/asmade/2005-07-15/text/original/pdf"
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
         "t": "Australian Capital Territory"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " ACT ban on EPS food and beverage containers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.act.gov.au",
         "href": "https://www.legislation.act.gov.au/DownloadFile/a/2021-4/current/PDF/2021-4.PDF"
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
         "t": "Fiji"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Environment Management Act 2020 - s.45B polystyrene products"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/fij204235.pdf"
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
         "t": "New South Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Plastic Reduction and Circular Economy Act 2021: EPS food service… · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to accept customers' reusable cups; Duty to offer a reusable cup via a reuse scheme"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: acceptance duty starts; max penalty AUD 2,200 individual / 11,000 other"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.nsw.gov.au",
         "href": "https://legislation.nsw.gov.au/view/html/inforce/current/act-2021-031/lh"
        },
        {
         "t": " · "
        },
        {
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/plastics-plan-20"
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
         "t": "New Zealand"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " NZ plastic phase-out Stage 1: polystyrene takeaway food and beverage…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.govt.nz",
         "href": "https://www.legislation.govt.nz/regulation/public/2022/0068/latest/whole.html"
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
         "t": "Northern Territory"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " City of Darwin Plastic Wise · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "darwin.nt.gov.au",
         "href": "https://www.darwin.nt.gov.au/plasticwise"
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
         "t": "Queensland"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Queensland single-use plastic items ban: EPS takeaway cups"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "qld.gov.au",
         "href": "https://www.qld.gov.au/environment/circular-economy-waste-reduction/reduction/plastic-pollution/single-use-plastic-products-ban/banned-items"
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
         "t": "Samoa"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Waste Management Regulations 2018, styrofoam stage"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "samoaobserver.ws",
         "href": "https://www.samoaobserver.ws/category/samoa/56897"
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
         "t": "South Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " SA ban on EPS cups; SA ban on EPS food or beverage containers in pre-packaged products; SA ban on single-use plastic beverage cups, lids and plugs · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Compostable cup marking requirement · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Civil liability immunity for filling customers' own containers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.sa.gov.au",
         "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/a/single-use-and-other-plastic-products-waste-avoidance-act-2020/2022.02.28/2020.27.auth.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "legislation.sa.gov.au",
         "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/single-use-and-other-plastic-products-waste-avoidance-regulations-2021/current/2021.19.un.rtf"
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
         "t": "Tasmania"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " City of Hobart Single-Use Plastics By-law"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ablis.business.gov.au",
         "href": "https://ablis.business.gov.au/service/tas/single-use-plastics/41747"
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
         "t": "Vanuatu"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Waste Management Act 2014 single-use plastics ban, phase 2; Waste Management Regulations Order No. 15 of 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "environment.gov.vu",
         "href": "https://environment.gov.vu/images/PO/posters/Plastic_bann_Posters.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "environment.gov.vu",
         "href": "https://environment.gov.vu/images/Environmental.Protection/Official-Gazette-No.-10-of-2018-dated-2-February-2018.pdf"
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
         "t": "Victoria"
        }
       ]
      ],
      [
       [
        {
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Victoria single-use plastics ban: EPS drink containers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.vic.gov.au",
         "href": "https://www.epa.vic.gov.au/single-use-plastics"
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
         "t": "Western Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "None found"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " WA Plan for Plastics Stage 1; WA Plan for Plastics Stage 2 (2 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "wa.gov.au",
         "href": "https://www.wa.gov.au/government/media-statements/McGowan%20Labor%20Government/Single-use-plastic-cups-for-cold-drinks-banned-from-today-20221001"
        },
        {
         "t": " · "
        },
        {
         "t": "wa.gov.au",
         "href": "https://wa.gov.au/system/files/2024-12/plan-for-plastics-faq-december-2024.pdf"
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
     "t": "No rule on cups found: Papua New Guinea."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Reusable cups"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Reuse rules come in five kinds. Most of them land on the outlet, not the cup maker, and most need a till, a sign or a washing process rather than a different cup."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Offer a reusable cup"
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Since"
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
         "t": "PPWR",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        },
        {
         "t": " art. 33: takeaway outlets must offer drinks in reusable cups within a reuse system, at no higher price or worse terms, and say so"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2028"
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
         "t": "VerpackDG § 60",
         "href": "https://www.gesetze-im-internet.de/verpackdg/__60.html"
        },
        {
         "t": ": outlets filling single-use cups must also offer a reusable cup, lids included, at no higher price. Outlets with up to 5 staff and 80 m² may fill customers' own cups instead. From Feb 12, 2028 the duty covers single-use plastic cups only."
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2023"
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
         "t": "Sweden"
        }
       ]
      ],
      [
       [
        {
         "t": "Ordinance 2021:996",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2021996-om-engangsprodukter_sfs-2021-996/"
        },
        {
         "t": " §§ 17–23: anyone serving drinks in a single-use cup must also offer a reusable one and make sure reusable cups rotate; SEK 10,000 sanction fee"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2024"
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
         "t": "Greece"
        }
       ]
      ],
      [
       [
        {
         "t": "Law 4736/2020",
         "href": "https://www.e-nomothesia.gr/kat-periballon/nomos-4736-2020-phek-200a-20-10-2020.html"
        },
        {
         "t": " art. 4: catering outlets must keep at least 30 reusable cups at the point of sale and fill customers' own cups at a lower price"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2022"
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
         "t": "Croatia"
        }
       ]
      ],
      [
       [
        {
         "t": "Pravilnik NN 137/2023",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2023_11_137_1864.html"
        },
        {
         "t": " art. 46: catering outlets must serve drinks in reusable cups; simple-service outlets must offer one"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 23, 2023"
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
         "t": "Lithuania"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging Law art. 8-3: on-site customers must be offered a reusable or plastic-free cup at no higher price, and all customers told how to buy drinks in their own cup"
        }
       ]
      ],
      [
       [
        {
         "t": "May 1, 2025"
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
         "t": "Slovenia"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree UL RS 132/22: events, drink machines and caterers must offer alternatives to plastic cups and allow customers' own cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2023"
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
         "t": "Poland, Romania, Latvia, Bulgaria, Slovakia"
        }
       ]
      ],
      [
       [
        {
         "t": "Outlets using single-use plastic cups must also offer a reusable or non-plastic cup. Reuse is one option among two or more."
        }
       ]
      ],
      [
       [
        {
         "t": "2021–2024"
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
         "t": "Taiwan"
        }
       ]
      ],
      [
       [
        {
         "t": "Chain convenience stores and fast-food outlets must lend reusable cups free in at least 30% of outlets"
        }
       ]
      ],
      [
       [
        {
         "t": "2025"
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
         "t": "New South Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "2026 Act: takeaway businesses must offer a reusable cup in a reuse scheme, small businesses exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 1, 2030 (legislated)"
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
   "text": "Fill the customer's own cup"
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Since"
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
         "t": "PPWR",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        },
        {
         "t": " art. 32: takeaway outlets must fill customers' own cups at no higher price than single-use, with signs at the point of sale"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2027"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "Ley 7/2022",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
        },
        {
         "t": " art. 18.4: food outlets must accept customers' clean reusable containers"
        }
       ]
      ],
      [
       [
        {
         "t": "2022"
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
         "t": "Portugal"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree-Law 152-D/2017 art. 25.º-B: takeaway outlets must accept customers' own containers and say so"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2021"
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
         "t": "Code de l'environnement L541-15-10",
         "href": "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006074220/"
        },
        {
         "t": ": a takeaway drink must cost less in the customer's own cup"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Taiwan"
        }
       ]
      ],
      [
       [
        {
         "t": "Chain drink shops, convenience stores, fast food and supermarkets: at least NT$5 off for an own cup, shown on the price board"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2022"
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
         "t": "Toronto"
        }
       ]
      ],
      [
       [
        {
         "t": "Municipal Code ch. 702",
         "href": "https://www.toronto.ca/services-payments/recycling-organics-garbage/waste-management/reducing-single-use-takeaway-items/single-use-takeaway-items-reduction-strategy-bylaw/"
        },
        {
         "t": ": every drink seller must accept a customer's reusable cup, and post a notice saying so from Sep 1, 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 1, 2024"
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
         "t": "Edmonton"
        }
       ]
      ],
      [
       [
        {
         "t": "Bylaw 20117: restaurants and civic events need a written policy for accepting customers' reusable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2023"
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
         "t": "Türkiye"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-Use Plastics Regulation",
         "href": "https://www.resmigazete.gov.tr/eskiler/2026/12/20261205-8.htm"
        },
        {
         "t": " art. 6: hotels, cafés and restaurants must fill a customer's own cup or thermos on request"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 5, 2026"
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
         "t": "New South Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "2026 Act: takeaway businesses must fill a clean reusable cup at no extra charge"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028"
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
     "t": "Several places allow own-cup fills without requiring them: California (AB 619 and the Retail Food Code), Oregon (SB 545), South Australia (no civil liability unless negligent) and Québec (health guidance)."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Reusable cups for dine-in"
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Since"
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
         "t": "Restaurants, fast food included, must serve drinks consumed on site in reusable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2023"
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
         "t": "Luxembourg"
        }
       ]
      ],
      [
       [
        {
         "t": "Waste law art. 12(8): drinks consumed on the premises in reusable cups, glasses or mugs, lids included"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2023"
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
         "t": "Croatia"
        }
       ]
      ],
      [
       [
        {
         "t": "Catering outlets other than simple-service outlets serve drinks in reusable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 23, 2023"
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
         "t": "Slovakia"
        }
       ]
      ],
      [
       [
        {
         "t": "No single-use plastic cups for drinks consumed in restaurants and fast-food outlets"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 1, 2021"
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
         "t": "Chile"
        }
       ]
      ],
      [
       [
        {
         "t": "Ley 21.368",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/09/44594/01/2899831.pdf"
        },
        {
         "t": ": no single-use cups for on-site drinks unless made of wood, paper or cardboard"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 13, 2026"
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
         "t": "Korea"
        }
       ]
      ],
      [
       [
        {
         "t": "No plastic single-use cups for in-store drinks; takeaway and delivery exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Edmonton"
        }
       ]
      ],
      [
       [
        {
         "t": "Dine-in drinks in reusable cups or mugs"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2023"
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
         "t": "PPWR",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        },
        {
         "t": " art. 25 and Annex V: no single-use plastic packaging for food and drink filled and eaten on site"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030"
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
     "t": "Quezon City, Zacatecas and Singapore's new hawker centers also bar disposable cups for dine-in."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Reusable-only at events"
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Since"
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
         "t": "Flanders"
        }
       ]
      ],
      [
       [
        {
         "t": "VLAREMA art. 5.3.12.1: no drinks in single-use containers at events; PET bottles and cans only with 95% separate collection"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 15, 2023"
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
         "t": "Wallonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree of Mar 9, 2023",
         "href": "https://www.ejustice.just.fgov.be/eli/decret/2023/03/09/2023044053/justel"
        },
        {
         "t": " art. 26: no single-use plastic cups at cultural, sports, recreational, folk and leisure events"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 1, 2023"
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
         "t": "Brussels Region"
        }
       ]
      ],
      [
       [
        {
         "t": "Brudalex",
         "href": "https://www.ejustice.just.fgov.be/eli/arrete/2016/12/01/2016031801/justel"
        },
        {
         "t": " art. 4.6.3: public bodies may not serve drinks in single-use catering ware in their own activities or at their events; wine and spirits excepted"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2023 (in force on eJustice from Jul 29, 2023)"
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
         "t": "City of Brussels"
        }
       ]
      ],
      [
       [
        {
         "t": "Event regulation",
         "href": "https://www.bruxelles.be/sites/default/files/bxl/Reglement%20PUU%20evnement_2026_VFR_VFinale.pdf"
        },
        {
         "t": ": single-use cups of any material banned at events on public space; reusable cups with at least 90% return; PET bottles and cans banned from Jan 1, 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 1, 2026"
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
         "t": "Vienna"
        }
       ]
      ],
      [
       [
        {
         "t": "Wr. AWG § 10d",
         "href": "https://www.ris.bka.gv.at/Dokumente/LgblAuth/LGBLA_WI_20200415_23/LGBLA_WI_20200415_23.pdf"
        },
        {
         "t": ": reusable cups at events for more than 1,000 people or on city property"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 16, 2020"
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
         "t": "Upper Austria"
        }
       ]
      ],
      [
       [
        {
         "t": "Oö. AWG § 4a: reusable cups at events with more than 300 people"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2022"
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
         "t": "Basel-Stadt"
        }
       ]
      ],
      [
       [
        {
         "t": "USG § 20a",
         "href": "https://www.bs.ch/wsu/aue/abteilung-abfall-und-rohstoffe/mehrweggeschirrpflicht"
        },
        {
         "t": ": reusable cups for drinks sold on public ground, at public events and at private events over 500 people"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 1, 2019"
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
         "t": "Canton of Bern"
        }
       ]
      ],
      [
       [
        {
         "t": "GGV art. 17a: reusable cups against a deposit at permitted events of 2,000 or more"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2026"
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
         "t": "Geneva (city)"
        }
       ]
      ],
      [
       [
        {
         "t": "Reusable cups and lids on city public land; single-use cups of any material banned, compostable included"
        }
       ]
      ],
      [
       [
        {
         "t": "2025"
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
         "t": "Estonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging Act § 5: food and drink at public events served only in reusable containers"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2024"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "RD 1055/2022 art. 7.6: event promoters must offer alternatives to single-use cups; reusable cups must meet UNE-EN 13429 and any deposit must be refundable"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2023"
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
         "t": "Lithuania"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cups at mass events and beach outlets only with a deposit"
        }
       ]
      ],
      [
       [
        {
         "t": "May 1, 2025"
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
         "t": "San Francisco"
        }
       ]
      ],
      [
       [
        {
         "t": "Events of 100+ on city property must provide or promote reusable cups for at least 10% of attendees"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
   "text": "Reuse targets and public buyers"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Targets on the market:",
       "b": 1
      },
      {
       "t": " the EU asks takeaway outlets to aim for 10% of drinks in reusable packaging from 2030. France's national goal is 10% reused packaging in 2027. California's SB 54 requires at least 2% of the 10% plastic cut to come from reuse or refill by 2027, 4% of 20% by 2030 and 10% of 25% by 2032. Minnesota, Washington and Maryland leave reuse rates to the producer plans due in 2028."
      }
     ]
    ],
    [
     [
      {
       "t": "Cup reduction targets:",
       "b": 1
      },
      {
       "t": " Portugal must cut single-use plastic cups 80% by the end of 2026 and 90% by 2030, against 2022. Greece's targets are 30% by 2024 and 60% by 2026, and Romania's are 5% to 20% for 2023–2026. Taiwan's chains had to cut single-use cups 25% by 2025."
      }
     ]
    ],
    [
     [
      {
       "t": "Public buyers:",
       "b": 1
      },
      {
       "t": " the French State stopped buying single-use plastic, cups included, in 2022. Brussels public bodies, Israel's ministries, Uruguay's public bodies, Colombia's public contracts and Kerala's government events all switch to reusable tableware."
      }
     ]
    ],
    [
     [
      {
       "t": "Deposits on cups:",
       "b": 1
      },
      {
       "t": " Korea's law still sets a KRW 300 deposit on single-use cups at large chains, but it has only run in Jeju and Sejong, and the government plans to replace it with a paid-cup scheme. The canton of Bern and Lithuania require deposits at events."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Fees and charges"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A 12 g PE-coated paper cup pays about 1.3¢ in producer fees in Oregon and 0.5¢ in Colorado. A German city tax is €0.50 a cup. Rates change every year: check current rates with the scheme or the law before you price."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Charges per cup"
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge"
        }
       ]
      ],
      [
       [
        {
         "t": "Rate"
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
         "t": "Status"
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
         "t": "Germany: Konstanz, Potsdam, Tübingen, Freiburg"
        }
       ]
      ],
      [
       [
        {
         "t": "City packaging tax, per cup or dish ("
        },
        {
         "t": "Konstanz",
         "href": "https://www.konstanz.de/leben+in+konstanz/umwelt/verpackungssteuer"
        },
        {
         "t": ", "
        },
        {
         "t": "Potsdam",
         "href": "http://www.potsdam.de/de/wichtige-informationen-zur-verpackungssteuer"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.50; €0.20 per cutlery set or straw"
        }
       ]
      ],
      [
       [
        {
         "t": "The outlet"
        }
       ]
      ],
      [
       [
        {
         "t": "In force; Freiburg since Jan 1, 2026 and Potsdam since Oct 1, 2026. Freiburg limits its tax to drink and ice-cream cups from 2027."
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
         "t": "Greece"
        }
       ]
      ],
      [
       [
        {
         "t": "Law 4736/2020",
         "href": "https://www.taxheaven.gr/law/4876/2021/arthro/77"
        },
        {
         "t": " art. 4(3) levy, extended to plastic-lined paper cups by Law 4876/2021; lids count as separate items"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.04 plus VAT"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, shown separately on the receipt"
        }
       ]
      ],
      [
       [
        {
         "t": "In force since Jan 1, 2022"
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
         "t": "Bulgaria"
        }
       ]
      ],
      [
       [
        {
         "t": "Statutory minimum charge per "
        },
        {
         "t": "Decree 354/2021",
         "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC207012/"
        }
       ]
      ],
      [
       [
        {
         "t": "BGN 0.20 (about €0.10); BGN 0.25 (about €0.13) from Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer, shown on the receipt"
        }
       ]
      ],
      [
       [
        {
         "t": "In force; up every year since 2023"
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
         "t": "Poland"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cup charge (Dz.U. 2023 poz. 2679)"
        }
       ]
      ],
      [
       [
        {
         "t": "PLN 0.20 plus VAT; covers lined paper and PLA"
        }
       ]
      ],
      [
       [
        {
         "t": "Customer; the seller remits it by Mar 15"
        }
       ]
      ],
      [
       [
        {
         "t": "In force since Jan 1, 2024"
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
         "t": "Croatia, Romania, Lithuania, Slovakia"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic cups may not be handed out free. Romania also requires the price to be shown separately and fines breaches RON 20,000 to 40,000. Slovakia allows a reusable or biodegradable alternative instead of the charge."
        }
       ]
      ],
      [
       [
        {
         "t": "The seller sets it"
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
         "t": "In force (Slovakia 2021, Romania 2021, Croatia 2023, Lithuania 2025)"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "Cup and food-container charge ("
        },
        {
         "t": "Ley 7/2022, art. 55.2",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "The seller sets it; it must be its own line"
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
         "t": "In force"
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
         "t": "Single-use plastics litter charge ("
        },
        {
         "t": "Verpact",
         "href": "https://www.verpact.nl/nl/tarieven"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "€2.10 per 1,000 items, from the first item"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer"
        }
       ]
      ],
      [
       [
        {
         "t": "In force"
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
         "t": "Korea"
        }
       ]
      ],
      [
       [
        {
         "t": "Cup deposit at chains with 100+ outlets"
        }
       ]
      ],
      [
       [
        {
         "t": "KRW 300, refunded on return"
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
         "t": "Law in force; run only in Jeju and Sejong"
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
         "t": "Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposable cup charge (\"latte levy\")"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.20"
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
         "t": "Legislated in 2022, not in force; no timeline"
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
   "text": "Charges by weight that name cups"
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
         "t": "Market"
        }
       ]
      ],
      [
       [
        {
         "t": "Charge"
        }
       ]
      ],
      [
       [
        {
         "t": "Rate"
        }
       ]
      ],
      [
       [
        {
         "t": "Who pays"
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
         "t": "Latvia"
        }
       ]
      ],
      [
       [
        {
         "t": "Natural resources tax",
         "href": "https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums"
        },
        {
         "t": " on single-use plastic-containing cups and lids"
        }
       ]
      ],
      [
       [
        {
         "t": "€1.25/kg plastic or composite board, €2.20 polystyrene, €44 EPS, €0.24 paper or bioplastic (since Jan 1, 2024; polystyrene since 2017)"
        }
       ]
      ],
      [
       [
        {
         "t": "The outlet. Joining a recovery scheme doesn't exempt cups, unlike other packaging."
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
         "t": "Denmark"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastics clean-up fee on drinking cups, paid quarterly"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 8.51/kg in 2026 (8.26 in 2025)"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer"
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
         "t": "Single-use plastics fund levy",
         "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
        },
        {
         "t": " (EWKFondsG), beverage cups"
        }
       ]
      ],
      [
       [
        {
         "t": "€1.236/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer, reported by May 15"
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
         "t": "Hungary"
        }
       ]
      ],
      [
       [
        {
         "t": "EPR fee on single-use plastic products"
        }
       ]
      ],
      [
       [
        {
         "t": "HUF 113/kg (2026)"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer"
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
         "t": "Finland"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastics fee for cups (SPT)"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.62012/kg on 2025 volumes"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "CONAI",
         "href": "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
        },
        {
         "t": " cup bands from Oct 1, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "€639/t and €304/t by band"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer, built into the supplier's invoice"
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
         "t": "Russia"
        }
       ]
      ],
      [
       [
        {
         "t": "Eco-fee (Res. 1041/2024) on cups sold as goods"
        }
       ]
      ],
      [
       [
        {
         "t": "Paper and board cups RUB 2,953/t in 2026, 3,072 in 2027; plastic cups RUB 5,162/t in 2026, 5,368 in 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer or importer"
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
         "t": "Poland"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastics clean-up fee (Dz.U. 2023 poz. 2686)"
        }
       ]
      ],
      [
       [
        {
         "t": "PLN 0.10/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer, paid to the voivodeship marshal"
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
         "t": "Norway"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastics producer scheme annual fee; cup clean-up cost coverage from Jan 1, 2027, first paid Oct 1, 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "NOK 13,200 a year; NOK 21,100 from Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer"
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
   "text": "Plastic taxes on top of producer fees"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Spain:",
       "b": 1
      },
      {
       "t": " €0.45/kg on non-recycled plastic. Paying the producer scheme doesn't cover it."
      }
     ]
    ],
    [
     [
      {
       "t": "Italy:",
       "b": 1
      },
      {
       "t": " a €0.45/kg plastic tax is due on Jan 1, 2027, after eight postponements. The 2027 budget bill, still before parliament, would move it to Jul 1, 2027."
      }
     ]
    ],
    [
     [
      {
       "t": "Türkiye:",
       "b": 1
      },
      {
       "t": " a recovery fee (GEKAP) of TRY 7.00/kg on plastic and TRY 3.30/kg on paper."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Who pays"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Customer charges pass through the till, but the outlet must collect, show and remit them. City taxes land on the outlet, which in a franchise system is the franchisee. Reuse duties also land on the outlet: it has to stock reusable cups, wash or take them back, post signs and price the own-cup fill. Producer fees fall on whoever the law names as producer, and for cups that is often not the brand. Oregon's law (ORS 459A.866(3)) makes the first seller of food serviceware into the state the producer, which is usually the cup supplier."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "How producers comply"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A law sets what's covered. How a producer actually complies is the other half: join a producer responsibility organization (PRO), pay a state body or fund, or run its own plan. For cups the route is usually the packaging scheme, and in the EU often a second one for the single-use plastics clean-up costs. \"Competing PROs\" means producers choose among several approved organizations; \"One PRO\" means one organization for packaging; \"State body or fund\" means a public body collects the fee. Where a market has more than six schemes, the largest are named and the official list is linked. Places whose cup rules are only bans or reuse duties have no producer route and are left out. Rows marked \"not yet confirmed\" come from secondary sources because the official list couldn't be reached; check them before you rely on them."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "US states"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Action Alliance (CAA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: CalRecycle"
        }
       ]
      ],
      [
       [
        {
         "t": "circularactionalliance.org",
         "href": "https://circularactionalliance.org/california"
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
         "t": "Colorado"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Action Alliance (CAA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: CDPHE"
        }
       ]
      ],
      [
       [
        {
         "t": "circularactionalliance.org",
         "href": "https://circularactionalliance.org/colorado"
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
         "t": "Maryland"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Action Alliance (CAA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Maryland Department of the Environment (MDE), producer/PRO registration under…"
        }
       ]
      ],
      [
       [
        {
         "t": "mde.maryland.gov",
         "href": "https://mde.maryland.gov/programs/land/WasteManagement/Documents/Producer-Responsibility-Meeting-Materials/PPP-EPR-Compliance-Guide.pdf"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Action Alliance (CAA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Oregon DEQ"
        }
       ]
      ],
      [
       [
        {
         "t": "circularactionalliance.org",
         "href": "https://circularactionalliance.org/oregon"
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
         "t": "Washington"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Action Alliance (CAA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Washington Department of Ecology"
        }
       ]
      ],
      [
       [
        {
         "t": "ecology.wa.gov",
         "href": "https://ecology.wa.gov/waste-toxics/reducing-recycling-waste/our-recycling-programs/recycling-reform-act"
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
   "text": "Canada and Mexico"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Alberta"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Materials (Alberta)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ARMA (Alberta Recycling Management Authority), unconfirmed as registry"
        }
       ]
      ],
      [
       [
        {
         "t": "alberta.ca",
         "href": "https://www.alberta.ca/extended-producer-responsibility"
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
         "t": "British Columbia"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycle BC"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclebc.ca",
         "href": "https://recyclebc.ca/stewards/"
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
         "t": "Manitoba"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycle Manitoba (administered by Circular Materials)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "circularmaterials.ca",
         "href": "https://www.circularmaterials.ca/producer-province/manitoba/"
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
         "t": "New Brunswick"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Materials (New Brunswick)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "circularmaterials.ca",
         "href": "https://www.circularmaterials.ca/provincial-programs/recycling-in-new-brunswick/"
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
         "t": "Nova Scotia"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Materials (Nova Scotia)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "circularmaterials.ca",
         "href": "https://www.circularmaterials.ca/provincial-programs/ns-transition-information/"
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
         "t": "Ontario"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Materials (Ontario)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: RPRA registry · "
        },
        {
         "t": "official list",
         "href": "https://rpra.ca/programs/blue-box/"
        }
       ]
      ],
      [
       [
        {
         "t": "ontario.ca",
         "href": "https://www.ontario.ca/laws/regulation/r21391"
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
         "t": "Quebec"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Éco Entreprises Québec (ÉEQ)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "eeq.ca",
         "href": "https://www.eeq.ca/entreprises-tout-sur-votre-role/"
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
         "t": "Saskatchewan"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "SK Recycles (formerly MMSW), administered by Circular Materials"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "circularmaterials.ca",
         "href": "https://www.circularmaterials.ca/producer-province/saskatchewan/"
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
   "text": "European Union"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Austria"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ARA (Altstoff Recycling Austria) (household and commercial packaging incl. cups); Interzero Circular Solutions Europe (household packaging); Reclay Systems (household packaging); ERP Austria (European Recycling Platform) (household packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.bmluk.gv.at/themen/klima-und-umwelt/abfall-und-kreislaufwirtschaft/kreislaufwirtschaft/verpackungen/sammeln_verwerten/verlosung28.html"
        }
       ]
      ],
      [
       [
        {
         "t": "bmluk.gv.at",
         "href": "https://www.bmluk.gv.at/themen/klima-und-umwelt/abfall-und-kreislaufwirtschaft/kreislaufwirtschaft/verpackungen/sammeln_verwerten/verlosung28.html"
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
         "t": "Belgium"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Fost Plus (household packaging incl. cups; also runs a litter levy on…); Valipac (industrial / non-household packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "fostplus.be",
         "href": "https://www.fostplus.be/en"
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
         "t": "Bulgaria"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Ecobulpack Bulgaria AD; Ecopack Bulgaria AD; Bulekopak AD; Eko Partners Bulgaria AD"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.moew.government.bg/bg/otpaduci/specifichni-otpaduchni-potoci/otpaduci-ot-opakovki/organizacii-po-opolzotvoryavane/"
        }
       ]
      ],
      [
       [
        {
         "t": "moew.government.bg",
         "href": "https://www.moew.government.bg/bg/otpaduci/specifichni-otpaduchni-potoci/otpaduci-ot-opakovki/organizacii-po-opolzotvoryavane/"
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
         "t": "Croatia"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Fond za zastitu okolisa i energetsku ucinkovitost (FZOEU)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "fzoeu.hr",
         "href": "https://www.fzoeu.hr/en/fees-and-charges-9324/9323"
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
         "t": "Cyprus"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Green Dot Cyprus"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "greendot.com.cy",
         "href": "https://greendot.com.cy/wp-content/uploads/DETAILED-STATEMENT-2026.xls"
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
         "t": "Czechia"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "EKO-KOM"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ekokom.cz",
         "href": "https://www.ekokom.cz/wp-content/uploads/2025/11/Price_list_valid_from_1_1_2026.pdf"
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
         "t": "Denmark"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "VANA A/S (Packaging, single-use plastic, fishing gear, electronics…); Emballageretur (Packaging, single-use plastic, fishing gear); Emballage Indberetning ApS (Packaging, single-use plastic, fishing gear, electronics…); ERP Denmark ApS (Electronics, batteries, packaging, single-use plastic…); RLG RENE GmbH (Electronics, batteries, packaging, single-use plastic); Shenzhen Jixin Technology Co., Ltd (Packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Dansk Producentansvar (DPA) producer register (BEK on packaging, par. 20: DPA… · "
        },
        {
         "t": "official list",
         "href": "https://producentansvar.dk/en/organising-your-producer-responsibility/compliance-schemes/"
        }
       ]
      ],
      [
       [
        {
         "t": "producentansvar.dk",
         "href": "https://producentansvar.dk/en/organising-your-producer-responsibility/compliance-schemes/"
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
         "t": "Estonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ETO (Eesti Taaskasutusorganisatsioon) (sales packaging incl. cups); Eesti Pakendiringlus (packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "eto.ee",
         "href": "https://www.eto.ee/pakendiettevotjale/teenustasud/"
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/dir/2019/904/oj/eng"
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
         "t": "Finland"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Suomen Pakkaustuottajat Oy (Finnish Packaging Producers Ltd… (Consumer packaging; Rinki eco take-back points accept…); Sumi Oy (Packaging (consumer and business classes in its price list)); Rinkiin (SPT) SUP fee (single-use plastic cups: litter clean-up costs)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Producer register, kept by the Finnish Supervisory Agency (Lupa- ja… · "
        },
        {
         "t": "official list",
         "href": "https://lvv.fi/en/environment/how-to-manage-extended-producer-responsibility"
        }
       ]
      ],
      [
       [
        {
         "t": "lvv.fi",
         "href": "https://lvv.fi/en/environment/how-to-manage-extended-producer-responsibility"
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
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Citeo"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "citeo.com",
         "href": "https://www.citeo.com/en"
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Der Gruene Punkt - Duales System Deutschland (licensing of packaging incl. filled cups); Interzero Recycling Alliance / Lizenzero (packaging); Landbell (packaging); Reclay Systems (packaging); Einwegkunststofffonds (Umweltbundesamt) (single-use plastic cups: litter clean-up costs); 10 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Zentrale Stelle Verpackungsregister (LUCID); DIVID register for the fund · "
        },
        {
         "t": "official list",
         "href": "https://www.verpackungsregister.org/en/system-participation-data-reporting/overview-of-system-operators"
        }
       ]
      ],
      [
       [
        {
         "t": "verpackungsregister.org",
         "href": "https://www.verpackungsregister.org/en/system-participation-data-reporting/overview-of-system-operators"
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
         "t": "Greece"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Ελληνική Εταιρεία Αξιοποίησης Ανακύκλωσης Α.Ε. (Ε.Ε.Α.Α Α.Ε.) / HERRCo (Licensed packaging system; blue bin and blue dome…); ΑΝΤΑΠΟΔΟΤΙΚΗ ΑΝΑΚΥΚΛΩΣΗ Α.Ε. (Collective packaging system; earlier public documents…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EOAN (National Organisation for Alternative Management of Packaging and Other… · "
        },
        {
         "t": "official list",
         "href": "https://www.eoan.gr/foreis-sistimaton-enallaktikis-diaxeirisis"
        }
       ]
      ],
      [
       [
        {
         "t": "eoan.gr",
         "href": "https://www.eoan.gr/foreis-sistimaton-enallaktikis-diaxeirisis"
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
         "t": "Hungary"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "MOHU (MOL Hulladekgazdalkodasi Zrt)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "net.jogtar.hu",
         "href": "https://net.jogtar.hu/jogszabaly?docid=A2500033.ENM"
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
         "t": "Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Repak"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "repak.ie",
         "href": "https://repak.ie/"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "CONAI (packaging environmental contribution (CAC) incl. plastic…); Corepla (plastic packaging consortium under CONAI)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "conai.org",
         "href": "https://www.conai.org/news-e-press/imballaggi-in-plastica-definiti-i-nuovi-valori-del-contributo-ambientale-conai/"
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
         "t": "Latvia"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "SIA Latvijas Zaļais punkts (used packaging and single-use tableware (IEP); contract…); SIA Zaļā josta (used packaging and single-use tableware (IEP); contract…); AS AJ Power Recycling (used packaging and single-use tableware (IEP); contract…); SIA Zaļais Centrs (used packaging and single-use tableware (IEP); contract to…)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://registri.vvd.gov.lv/izsniegtas-atlaujas-un-licences/razotaju-atbildibas-sistema-ras-/ras-apsaimniekotaji/"
        }
       ]
      ],
      [
       [
        {
         "t": "registri.vvd.gov.lv",
         "href": "https://registri.vvd.gov.lv/izsniegtas-atlaujas-un-licences/razotaju-atbildibas-sistema-ras-/ras-apsaimniekotaji/?company_name=&company_code=&collapsed=false&iep=on&s=1"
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
         "t": "Lithuania"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "VsI Gamtos ateitis (packaging; AAA licence 005 (Nov 30, 2016)); VsI Pakuociu tvarkymo organizacija (PTO) (packaging; AAA licence 003 (Aug 24, 2012)); VsI Zaliasis taskas (packaging; AAA licence 001 (May 23, 2006), current status…)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://aaa.lrv.lt/lt/veiklos-sritys/atliekos/licencijuotos-gamintoju-ir-importuotoju-organizacijos/"
        }
       ]
      ],
      [
       [
        {
         "t": "aaa.lrv.lt",
         "href": "https://aaa.lrv.lt/lt/veiklos-sritys/atliekos/licencijuotos-gamintoju-ir-importuotoju-organizacijos/"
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
         "t": "Luxembourg"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Valorlux ASBL"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://guichet.public.lu/en/entreprises/urbanisme-environnement/dechets-subst-dangereuses/recyclage-valorisation-dechets/dechets-emballage.html"
        }
       ]
      ],
      [
       [
        {
         "t": "guichet.public.lu",
         "href": "https://guichet.public.lu/en/entreprises/urbanisme-environnement/dechets-subst-dangereuses/recyclage-valorisation-dechets/dechets-emballage.html"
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
         "t": "Malta"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Green MT Ltd (packaging; ERA permit EP 0133/20); GreenPak Coop Society Ltd (packaging incl. beverage cups; ERA permits EP 0132/20 and…)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "era.org.mt",
         "href": "https://era.org.mt/topic/packaging-and-packaging-waste/"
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
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Verpact (formerly Afvalfonds Verpakkingen) (packaging fee plus per-unit SUP surcharge covering litter…); Verpact SUP surcharge (single-use plastic cups: litter clean-up costs)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "verpact.nl",
         "href": "https://www.verpact.nl/en/single-use-plastics-sup-directive"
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
         "t": "Poland"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ALBA; ASEKOL; AURAEKO; BIOSYSTEM; 21 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: BDO register (Ministry of Climate and Environment)"
        }
       ]
      ],
      [
       [
        {
         "t": "ios.edu.pl",
         "href": "https://ios.edu.pl/wp-content/uploads/2024/09/gospodarka-opakowaniami-i-odpadami-opakowaniowymi-w-polsce-w-2022-r.pdf"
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
         "t": "Portugal"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Sociedade Ponto Verde; Novo Verde; Electrao"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/Circulares/circular1_2025.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "apambiente.pt",
         "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/Circulares/circular1_2025.pdf"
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
         "t": "Romania"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "GreenPoint Management; Eco-X; Clean Recycle; Marathon EPR Group; Ecologic 3R Ambalaje; 14 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: AFM (Environment Fund Administration) for declarations; OIREP licences issued… · "
        },
        {
         "t": "official list",
         "href": "http://apmbh.anpm.ro/-/operatori-economici-autorizati-pentru-preluarea-responsabilitatii-pentru-deseuri-de-ambalaje"
        }
       ]
      ],
      [
       [
        {
         "t": "ecoteca.ro",
         "href": "https://ecoteca.ro/oirep"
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
         "t": "Slovakia"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "NATUR-PACK, a.s.; ENVI - PAK, a.s.; Reclay Systems s.r.o.; SEWA, a.s.; NOWAS s.r.o.; 9 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ISOH Register of producers (Ministry of Environment) · "
        },
        {
         "t": "official list",
         "href": "https://www.isoh.gov.sk/uvod/registre/zoznam-ozv-pre-obaly/"
        }
       ]
      ],
      [
       [
        {
         "t": "isoh.gov.sk",
         "href": "https://www.isoh.gov.sk/uvod/registre/zoznam-ozv-pre-obaly/"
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
         "t": "Slovenia"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "SLOPAK d.o.o. (packaging; single-use plastic products joint plan (litter…); INTERZERO d.o.o. (packaging; single-use plastic products joint plan (litter…); SUROVINA d.o.o. (packaging; single-use plastic products joint plan (litter…); DINOS d.o.o. (packaging; single-use plastic products joint plan (litter…); RECIKEL d.o.o. (packaging; single-use plastic products joint plan (litter…); EMBAKOM d.o.o. (packaging; single-use plastic products joint plan (litter…)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.gov.si/assets/ministrstva/MOPE/Okolje/Odpadki/Podatki/Odpadna-embalaza.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.si",
         "href": "https://www.gov.si/assets/ministrstva/MOPE/Okolje/Odpadki/Podatki/skup-nacrti-SUP_2023-4-11-za-objavo-002.pdf"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Ecoembes"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ecoembesempresas.com",
         "href": "https://ecoembesempresas.com/es/precios"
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
         "t": "Sweden"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "NPA (Naringslivets Producentansvar i Sverige AB) (packaging, household and business); TMResponsibility AB (TMR) (packaging, household and business); Naturvardsverket (single-use plastic cups and lids: litter clean-up costs…)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/producentansvar-for-forpackningar/producentansvarsorganisationer-for-forpackningar/"
        }
       ]
      ],
      [
       [
        {
         "t": "riksdagen.se",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20211002-om-nedskrapningsavgifter_sfs-2021-1002/"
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
   "text": "UK, Türkiye and wider Europe"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Belarus"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Operator vtorichnykh materialnykh resursov (State Institution…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "vtoroperator.by",
         "href": "https://vtoroperator.by/rop/legislation/"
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
         "t": "Bosnia and Herzegovina"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Ekopak d.o.o. (Authorised packaging and packaging waste system operator…); Eko život d.o.o. (Authorised packaging and packaging waste system operator…); Federation of BiH Environmental Fund (Packaging fee from obligors not included in an operator's…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Federal Ministry of Environment and Tourism (operators report to it and to the…"
        }
       ]
      ],
      [
       [
        {
         "t": "kfbih.com",
         "href": "https://kfbih.com/en/?p=31484"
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
         "t": "England"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. takeaway and…); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (England), SEPA (Scotland), Natural Resources Wales, NIEA…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do"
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
         "t": "Iceland"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Urvinnslusjodur (Icelandic Recycling Fund)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "urvinnslusjodur.is",
         "href": "https://www.urvinnslusjodur.is/framleidendaabyrgd/voruflokkar/plastvorur"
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
         "t": "Moldova"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "A.P. \"Moldcontrol\" (packaging (ADA, AM22120101) plus WEEE, batteries, oils…); Fundația \"ECO SAVE\" (packaging (ADA, AM-0005/2026) plus WEEE, batteries, oils); A.O. \"Smart Green Group\" (packaging (ADA, AM22112504 / AM250207028)); A.O. \"REGREEN MOLDOVA\" (packaging (ADA, AM250314001) plus other streams); A.O. \"PRO REP UP\" (packaging (ADA, AM250416001) plus WEEE, batteries); A.O. \"Reciclare\" (packaging (ADA, AM22121206))"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPR producers list kept by the Agenția de Mediu, filed through SIAMD · "
        },
        {
         "t": "official list",
         "href": "https://am.gov.md/ro"
        }
       ]
      ],
      [
       [
        {
         "t": "am.gov.md",
         "href": "https://am.gov.md/sites/default/files/document/attachments/Raport%20Narativ_REP_2023.pdf"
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
         "t": "North Macedonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Pakomak"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environmental Administration (Управа за животна средина) within the Ministry…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mac209456.pdf"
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
         "t": "Northern Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. takeaway and…); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (England), SEPA (Scotland), Natural Resources Wales, NIEA…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do"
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
         "t": "Norway"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Grønt Punkt Norge (packaging); Norsirk (packaging); Infinitum (beverage packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Miljodirektoratet approves each producer responsibility company · "
        },
        {
         "t": "official list",
         "href": "https://www.miljodirektoratet.no/ansvarsomrader/avfall/Returordninger-avfall/utvidet-produsentansvar/"
        }
       ]
      ],
      [
       [
        {
         "t": "miljodirektoratet.no",
         "href": "https://www.miljodirektoratet.no/ansvarsomrader/avfall/Returordninger-avfall/utvidet-produsentansvar/"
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
         "t": "Russia"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Federal budget eco-fee, administered by Rosprirodnadzor"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Rosprirodnadzor"
        }
       ]
      ],
      [
       [
        {
         "t": "consultant.ru",
         "href": "https://www.consultant.ru/document/cons_doc_LAW_493607/019ebc50f427b74af86803302c47c75a7dc3c0ed/"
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
         "t": "Scotland"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. takeaway and…); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (England), SEPA (Scotland), Natural Resources Wales, NIEA…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do"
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
         "t": "Serbia"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Sekopak; Ekostar pak; Deltapak; Ceneks; Tehno eko pak; Ekopak sistem"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Register of packaging-waste management permits, Ministry of Environmental…"
        }
       ]
      ],
      [
       [
        {
         "t": "balkangreenenergynews.com",
         "href": "https://balkangreenenergynews.com/rs/usvojeni-novi-ciljevi-za-smanjenje-komunalnog-ambalaznog-otpada-u-srbiji/"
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
         "t": "Türkiye"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Ambalaj Bilgi Sistemi (Packaging Information System), Ministry of… (Registration and reporting of packaging placed on the market); Geri Kazanım Katılım Payı (GEKAP), paid to the tax office (Recovery contribution on packaging placed on market from…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ambalaj Bilgi Sistemi (Ministry); GEKAP declared to the tax office"
        }
       ]
      ],
      [
       [
        {
         "t": "lexpera.com.tr",
         "href": "https://www.lexpera.com.tr/resmi-gazete/metin/ambalaj-atiklarinin-kontrolu-yonetmeligi-31523"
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
         "t": "United Kingdom (UK-wide)"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. takeaway and…); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (England), SEPA (Scotland), Natural Resources Wales, NIEA…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do"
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
         "t": "Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. takeaway and…); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (England), SEPA (Scotland), Natural Resources Wales, NIEA…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do"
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
   "text": "Middle East"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Israel"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "T.M.I.R. (TMIR Manufacturers Recycling Corporation in Israel, ת.מ.י.ר)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "tmir.org.il",
         "href": "https://www.tmir.org.il/"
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
         "t": "Jordan"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "AVTR (Greater Amman Municipality subsidiary)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environment EPR Unit (digital registration platform)"
        }
       ]
      ],
      [
       [
        {
         "t": "pt1.petra.gov.jo",
         "href": "https://pt1.petra.gov.jo/en/news/jordan-launches-national-packaging-recycling-system-under-epr-program"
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
   "text": "Africa"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Cameroon"
        }
       ]
      ],
      [
       [
        {
         "t": "Each producer's own plan"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: No register named; manufacture, import and sale of non-biodegradable packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/cmr205197.pdf"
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
         "t": "Kenya"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging Producer Responsibility Organisation (PAKPRO) (packaging); Kenya Extended Producer Responsibility Organization (KEPRO) (registered PRO; product scope not stated by NEMA); 4 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: NEMA eCitizen portal (nema.ecitizen.go.ke), one-off KSh 5,000 producer… · "
        },
        {
         "t": "official list",
         "href": "https://nema.go.ke/wp-content/uploads/2026/11/Frequently-Asked-Questions-on-EPR-2026.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "nema.go.ke",
         "href": "https://nema.go.ke/wp-content/uploads/2026/11/Frequently-Asked-Questions-on-EPR-2026.pdf"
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
         "t": "Nigeria"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Food and Beverage Recycling Alliance (FBRA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: NESREA registration of EPR operators (producers, PROs, recyclers, collectors)… · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "nesrea.gov.ng",
         "href": "https://nesrea.gov.ng/extended-producer-responsibility"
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
         "t": "South Africa"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Energy PRO (packaging (paper, plastic incl. single-use, glass, metal)…); Fibre Circle (paper and paper packaging); eWASA (paper and packaging); CGCSA PRO (paper and packaging among others)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: DFFE / SAWIC"
        }
       ]
      ],
      [
       [
        {
         "t": "lawlibrary.org.za",
         "href": "https://lawlibrary.org.za/akn/za/act/gn/2020/1187/eng@2021-05-05"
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
         "t": "Uganda"
        }
       ]
      ],
      [
       [
        {
         "t": "Each producer's own plan"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/uga203454.pdf"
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
   "text": "Asia"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Bangladesh"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Department of Environment: obligated entities apply with a fee (Annex Ka) and…"
        }
       ]
      ],
      [
       [
        {
         "t": "objectstorage.ap-dcc-gazipur-1.oraclecloud15.com",
         "href": "https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-moef/2026/7/08053d1b-d63d-4841-9316-bb6291ac1ea6.pdf"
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
         "t": "India"
        }
       ]
      ],
      [
       [
        {
         "t": "Each producer's own plan"
        }
       ]
      ],
      [
       [
        {
         "t": "CPCB Centralized EPR Portal for Plastic Packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "register: CPCB centralized EPR portal (PIBO registration); State Pollution Control…"
        }
       ]
      ],
      [
       [
        {
         "t": "egazette.gov.in",
         "href": "https://egazette.gov.in/WriteReadData/2026/271465.pdf"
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
         "t": "Indonesia"
        }
       ]
      ],
      [
       [
        {
         "t": "Each producer's own plan"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "kemenlh.go.id",
         "href": "https://kemenlh.go.id/news/detail/bukan-hanya-menjual-klhbplh-minta-produsen-bertanggung-jawab-atas-jejak-sampah-produknya"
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
         "t": "Japan"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Japan Containers and Packaging Recycling Association (JCPRA…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "jcpra.or.jp",
         "href": "https://www.jcpra.or.jp/"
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
         "t": "Kazakhstan"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Zhasyl Damu JSC (АО Жасыл даму), ROP operator"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "recycle.kz",
         "href": "https://www.recycle.kz/"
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
         "t": "Philippines"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Philippine Alliance for Recycling and Materials Sustainability (PARMS); Philippine Business for Social Progress (PBSP)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: DENR / EMB: obliged enterprises register their EPR program with the National…"
        }
       ]
      ],
      [
       [
        {
         "t": "web.senate.gov.ph",
         "href": "https://web.senate.gov.ph/republic_acts/ra%2011898.pdf"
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
         "t": "South Korea"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Korea Packaging Recycling Cooperative (한국포장재재활용사업공제조합)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "law.go.kr",
         "href": "https://www.law.go.kr/LSW/flDownload.do?flSeq=157845599"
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
         "t": "Taiwan"
        }
       ]
      ],
      [
       [
        {
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Resource Recycling Management Fund Management Board (資源回收管理基金管理會)…"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Sales-volume reporting system of the Fund Board"
        }
       ]
      ],
      [
       [
        {
         "t": "recycle.moenv.gov.tw",
         "href": "https://recycle.moenv.gov.tw/"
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
         "t": "Vietnam"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Vietnam Environment Protection Fund (Quy Bao ve moi truong Viet Nam)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: National EPR Information System: recycling plans registered by 1 April, Fund…"
        }
       ]
      ],
      [
       [
        {
         "t": "congbaocdn.chinhphu.vn",
         "href": "https://congbaocdn.chinhphu.vn/180507251028987904/2026/4/20/469301-1776647243_v1_1776647876_signed.pdf"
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
   "text": "Latin America and the Caribbean"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Brazil"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Sinir (Sistema Nacional de Informações sobre a Gestão dos Resíduos Sólidos)…"
        }
       ]
      ],
      [
       [
        {
         "t": "planalto.gov.br",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm"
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
         "t": "Chile"
        }
       ]
      ],
      [
       [
        {
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ReSimple (household packaging (envases y embalajes domiciliarios)); GIRO (household packaging); ProREP (non-household packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: MMA (Ventanilla Unica / RETC), unconfirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "resimple.cl",
         "href": "https://www.resimple.cl/"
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
         "t": "Colombia"
        }
       ]
      ],
      [
       [
        {
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ANLA (Autoridad Nacional de Licencias Ambientales): producers file their…"
        }
       ]
      ],
      [
       [
        {
         "t": "cancilleria.gov.co",
         "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_1407_2018.htm"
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
         "t": "Ecuador"
        }
       ]
      ],
      [
       [
        {
         "t": "Not established"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gob.ec",
         "href": "https://www.gob.ec/mae/tramites/emision-aprobacion-programa-gestion-integral-residuos-desechos-peligrosos-especiales-sujetos-responsabilidad-extendida-productor"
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
         "t": "Uruguay"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Plan Central (Plan Vale, 'Tu envase sirve'): trust under the Camara…"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministerio de Ambiente (packaging plan registration form) · "
        },
        {
         "t": "official list",
         "href": "https://www.gub.uy/ministerio-ambiente/politicas-y-gestion/planes-gestion-envases"
        }
       ]
      ],
      [
       [
        {
         "t": "gub.uy",
         "href": "https://www.gub.uy/ministerio-ambiente/politicas-y-gestion/planes-gestion-envases"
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
   "text": "Oceania"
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
         "t": "How producers comply"
        }
       ]
      ],
      [
       [
        {
         "t": "Organizations"
        }
       ]
      ],
      [
       [
        {
         "t": "Register and official list"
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
         "t": "Australia (federal)"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "apco.org.au",
         "href": "https://apco.org.au/"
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
         "t": "Australian Capital Territory"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: State or territory environment regulator for the direct route (not APCO); in… · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.act.gov.au",
         "href": "https://www.legislation.act.gov.au/di/2020-256/"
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
         "t": "New South Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: State or territory environment regulator for the direct route (not APCO); in…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.nsw.gov.au",
         "href": "https://legislation.nsw.gov.au/view/whole/html/inforce/current/sl-2014-0666"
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
         "t": "Queensland"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: State or territory environment regulator for the direct route (not APCO); in…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.qld.gov.au",
         "href": "https://www.legislation.qld.gov.au/view/html/inforce/current/sl-2023-0127"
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
         "t": "South Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: State or territory environment regulator for the direct route (not APCO); in…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.sa.gov.au",
         "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/pol/environment-protection-used-packaging-materials-policy-2012/current/2012.-.un.pdf"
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
         "t": "Tasmania"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: State or territory environment regulator for the direct route (not APCO); in…"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.tas.gov.au",
         "href": "https://epa.tas.gov.au/about-the-epa/policy-legislation-cooperative-arrangements/statutory-policies/national-environment-protection-measures-%28nepms%29/used-packaging-materials"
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
         "t": "Victoria"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: State or territory environment regulator for the direct route (not APCO); in…"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.vic.gov.au",
         "href": "https://www.epa.vic.gov.au/for-business/find-a-topic/manage-industrial-waste/used-packaging-materials"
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
         "t": "Western Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: State or territory environment regulator for the direct route (not APCO); in…"
        }
       ]
      ],
      [
       [
        {
         "t": "wa.gov.au",
         "href": "https://www.wa.gov.au/service/building-utilities-and-essential-services/waste-management/used-packaging-obligations-wa-businesses"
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
   "text": "End of life"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "What must happen to cups once used: whether sellers or producers must collect them, how compostable cups must be handled, the recycling targets that reach cup materials, bans on landfilling or burning packaging, and whether plastic waste may be exported. EU members apply the EU's packaging targets and its shipment rules (first table); their rows show what they add."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "European Union (EU-wide)"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 65% by weight of all packaging waste by Dec 31, 2025; 70% by Dec 31, 2030 (all packaging); Recycling: 50% of plastic packaging by Dec 31, 2025; 55% by Dec 31, 2030 (plastic packaging…; Recycling: 75% of paper and cardboard packaging by Dec 31, 2025; 85% by Dec 31, 2030 (paper and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Landfill Directive 1999/31/EC art. 5(3a) as amended by 2018/850…"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned: Regulation (EU) 2024/1157 art. 39(1)(d): exports from the EU of plastic waste classified…"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/reg/2024/1157/oj/eng"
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
   "text": "US states"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Compostable labelling eligibility requires PRC 42355-42358.5 compliance, a listed…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 65% of single-use plastic packaging and plastic food service ware recycled (plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "calrecycle.ca.gov",
         "href": "https://calrecycle.ca.gov/packaging/packaging-epr/"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 25% statewide recycling rate for plastic packaging and plastic food serviceware (goal)…; Recycling: 50% by 2040 and 70% by 2050 (goal) (plastic cups and lids)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "oregon.public.law",
         "href": "https://oregon.public.law/statutes/ors_459A.926"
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
         "t": "Washington"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: 'Compostable' covered material must meet the requirements for a product labelled…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Material recovery facilities must report outbound destinations, naming the country for…"
        }
       ]
      ],
      [
       [
        {
         "t": "lawfilesext.leg.wa.gov",
         "href": "https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/Senate/5284-S2.SL.pdf"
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
   "text": "Canada and Mexico"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Alberta"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers must provide residential collection of designated packaging at no charge: curbside every 2 weeks…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: paper products 80% (Dec 31 2027-2029), 90% (2030-2032), 95% (2033) (paper products…; Recycling: rigid plastics 50% (2027-2029), 60% (2030-2032), 65% (2033) (rigid plastics (plastic…; Recycling: flexible plastics 25% (2027-2029), 40% (2030-2032), 47.5% (2033) (flexible plastics)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "kings-printer.alberta.ca",
         "href": "https://kings-printer.alberta.ca/documents/Regs/2022_194.pdf"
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
         "t": "British Columbia"
        }
       ]
      ],
      [
       [
        {
         "t": "stewardship plans must provide collection of packaging and paper from residential premises and municipal…"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Single-Use and Plastic Waste Prevention Regulation bans compostable-plastic cups for…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 75% recovery rate or another rate set by the director; applies to packaging and paper…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "bclaws.gov.bc.ca",
         "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/449_2004"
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
         "t": "Canada (federal)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Basel rules only"
        }
       ]
      ],
      [
       [
        {
         "t": "canada.ca",
         "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/cross-border-regulations/basel-convention-plastic-waste-amendments-impacts-industry.html"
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
         "t": "Mexico"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Basel rules only"
        }
       ]
      ],
      [
       [
        {
         "t": "diputados.gob.mx",
         "href": "https://www.diputados.gob.mx/LeyesBiblio/pdf/LGPGIR.pdf"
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
         "t": "Ontario"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: 'Certified compostable product and packaging' (certified to a standard listed in the…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 80% (paper); Recycling: 85% (paper); Recycling: 50% (rigid plastic)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ontario.ca",
         "href": "https://www.ontario.ca/laws/regulation/210391"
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
         "t": "Quebec"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: rigid HDPE and PET 80% (+5% every five years, up to 90%); other rigid plastics 75% (up…; Recovery: printed matter and fibre containers/packaging other than cardboard 80% (+5% after five…; Recycling: reclamation 2027-2029: rigid HDPE 65%, PET 70%, other rigid 65%, flexible 40%, fibre…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "environnement.gouv.qc.ca",
         "href": "https://www.environnement.gouv.qc.ca/matieres/consigne-collecte/collecte-selective-modernisee-en.htm"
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
   "text": "European Union"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Austria"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Deponieverordnung 2008 (DVO 2008) para. 7: waste with more than 5%…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "jusline.at",
         "href": "https://www.jusline.at/gesetz/dvo_2008/paragraf/7"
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
         "t": "Belgium"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: Flanders only: VLAREMA art. 4.5.1 bans landfilling combustible…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "codex.vlaanderen.be",
         "href": "https://codex.vlaanderen.be/PrintDocument.ashx?id=1021756"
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
         "t": "Bulgaria"
        }
       ]
      ],
      [
       [
        {
         "t": "No cup-specific duty. Distributors, including retailers selling to end consumers, must take back packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: чл. 20 prohibits landfilling, incineration without energy recovery…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "moew.government.bg",
         "href": "https://www.moew.government.bg/static/media/ups/tiny/%D0%A3%D0%9E%D0%9E%D0%9F/%D0%97%D0%90%D0%9A%D0%9E%D0%9D%D0%9E%D0%94%D0%90%D0%A2%D0%95%D0%9B%D0%A1%D0%A2%D0%92%D0%9E%202021/Naredba_opakovki.pdf"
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
         "t": "Croatia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "narodne-novine.nn.hr",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2023_11_137_1864.html"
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
         "t": "Cyprus"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers of single-use plastic cups must pay for collecting them from public collection systems (bins and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: The Minister may allow waste with biodegradability and compostability properties…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Incineration: Waste collected separately for preparation for reuse or recycling…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "cylaw.org",
         "href": "https://www.cylaw.org/nomoi/enop/non-ind/2011_1_185/full.html"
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
         "t": "Czechia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Act 541/2020 s. 40: from Jan 1, 2030 no landfilling of waste with…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "zakonyprolidi.cz",
         "href": "https://www.zakonyprolidi.cz/cs/2020-541"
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
         "t": "Denmark"
        }
       ]
      ],
      [
       [
        {
         "t": "No cup-specific duty. Businesses must sort their waste for separate collection, including plastic, paper…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Incineration-suitable waste covered by municipal schemes must be…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2026/810"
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
         "t": "Estonia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Kept out of food waste: Climate Ministry guidance: biodegradable and compostable tableware goes in mixed waste…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "kliimaministeerium.ee",
         "href": "https://kliimaministeerium.ee/uhekordse-plasti-direktiiviga-seotud-korduma-kippuvad-kusimused"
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
         "t": "Finland"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Government Decree 331/2013 on landfills section 28: only…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "finlex.fi",
         "href": "https://www.finlex.fi/en/legislation/translations/2013/eng/331"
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
         "t": "Businesses open to the public, restaurants included, must provide customers with separate collection bins…"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Waste with biodegradability and compostability properties meeting the relevant European…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "legifrance.gouv.fr",
         "href": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074220/LEGISCTA000006188454/"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Kept out of food waste: BioAbfV Anhang 1 admits only EN 13432/14995-certified collection bags, EN 13432…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; Recycling: Packaging systems must recycle at least 90% of participating paper/board, 90%…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: DepV para. 6 and Anhang 3: waste must be treated to meet acceptance…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/depv_2009/anhang_3.html"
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
         "t": "Greece"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Landfills may not accept waste collected separately for reuse or…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "istrikala.gr",
         "href": "https://istrikala.gr/wp-content/uploads/2021/10/4514b-21.pdf"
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
         "t": "Hungary"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Act CLXXXV of 2012 s. 60/A(2): waste with biodegradability/compostability like biowaste…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "kormany.hu",
         "href": "https://kormany.hu/application/documents/b519a642-7b64-4092-a847-222d9e5335f0/download"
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
         "t": "Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "Major producers that self-comply must accept from any person, free of charge on weekdays 9.30-17.30 at their…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "irishstatutebook.ie",
         "href": "https://www.irishstatutebook.ie/eli/2014/si/282/made/en/print"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: D.L. 143/2026 (converted by L. 173/2026) inserts art. 226-quinquies in D.Lgs. 152/2006…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04"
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
         "t": "Latvia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "likumi.lv",
         "href": "https://likumi.lv/ta/en/en/id/57207-packaging-law"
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
         "t": "Lithuania"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "e-seimas.lrs.lt",
         "href": "https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.150891/asr"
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
         "t": "Luxembourg"
        }
       ]
      ],
      [
       [
        {
         "t": "No cup-specific duty. Packaging 'responsables' must ensure take-back or collection of used packaging and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "legilux.public.lu",
         "href": "https://legilux.public.lu/eli/etat/leg/loi/2017/03/21/a330/consolide/20220614"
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
         "t": "Malta"
        }
       ]
      ],
      [
       [
        {
         "t": "No cup-specific duty. Regional Councils must run door-to-door collection of municipal packaging waste (reg.…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.mt",
         "href": "https://legislation.mt/eli/sl/549.43/eng/pdf"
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
         "t": "Businesses that use the exception to hand out plastic-lined cups for on-site consumption must collect them…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Besluit stortplaatsen en stortverboden afvalstoffen (BSSA): waste…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "afvalcirculair.nl",
         "href": "https://afvalcirculair.nl/minder-wegwerpplastic/veelgestelde-vragen/aanpassingen-regelgeving/"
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
         "t": "Poland"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/870/text/U/D20250870Lj.pdf"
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
         "t": "Portugal"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Packaging recoverable by composting and anaerobic digestion that meets applicable…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: RGGR art. 36(9): incineration (with or without energy recovery) and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "diariodarepublica.pt",
         "href": "https://diariodarepublica.pt/dr/detalhe/decreto-lei/102-d-2020-150908012"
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
         "t": "Romania"
        }
       ]
      ],
      [
       [
        {
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: OUG 92/2021 as amended: no landfilling of separately collected…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "legislatie.just.ro",
         "href": "https://legislatie.just.ro/Public/DetaliiDocumentAfis/245846"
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
         "t": "Slovakia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: Act 79/2015 s. 13(e): no landfilling of separated EPR components of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "static.slov-lex.sk",
         "href": "https://static.slov-lex.sk/pdf/SK/ZZ/2015/79/ZZ_2015_79_20250715.pdf"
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
         "t": "Slovenia"
        }
       ]
      ],
      [
       [
        {
         "t": "No cup-specific duty. Distributors must take back free of charge transport, group and sales packaging that…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "pisrs.si",
         "href": "https://pisrs.si/pregledPredpisa?id=URED8057"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Ley 7/2022 art. 28: local entities may collect packaging and other compostable plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "boe.es",
         "href": "https://www.boe.es/diario_boe/xml.php?id=BOE-A-2022-5809"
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
         "t": "Sweden"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Deponeringsforordning (2001:512) 8 para.: organic waste (including…"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic waste: banned to non-OECD countries (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "lagen.nu",
         "href": "https://lagen.nu/2001:512"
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
   "text": "UK, Türkiye and wider Europe"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Albania"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers of packaged goods and of packaging filled at the point of sale must finance collection, return and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 22.5% of plastic packaging waste (plastic-to-plastic only) (plastic packaging); Recycling: 60% of paper and cardboard packaging waste (paper/board packaging); Recycling: 55-80% of all packaging waste by weight (all packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Exported packaging waste counts toward targets only with documents showing recovery or…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/alb122716.pdf"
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
         "t": "England"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (cups and…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Large producers may meet recycling obligations only with PRNs (UK reprocessors) or PERNs…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332"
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
         "t": "Iceland"
        }
       ]
      ],
      [
       [
        {
         "t": "Úrvinnslusjóður holds extended producer responsibility for single-use plastic drinking cups with lids and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 65% (all packaging waste); Recycling: 50% (plastic packaging); Recycling: 75% (paper and board packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "island.is",
         "href": "https://island.is/reglugerdir/nr/0880-2025"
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
         "t": "Moldova"
        }
       ]
      ],
      [
       [
        {
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 50% of packaging by 2029 (all packaging); Recycling: 45% of packaging by 2029 (all packaging); Recycling: 50% by 2029 (paper and board packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Draft Waste Law amendment: exported waste counts toward targets only if the transfer…"
        }
       ]
      ],
      [
       [
        {
         "t": "monitorul.fisc.md",
         "href": "https://monitorul.fisc.md/editorial/gestionarea-deseurilor-si-ambalajelor.html"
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
         "t": "Montenegro"
        }
       ]
      ],
      [
       [
        {
         "t": "The company running the organised packaging take-back system must organise take-back, collection and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Biowaste may be collected together with bags or containers of similar biodegradability…"
        }
       ]
      ],
      [
       [
        {
         "t": "Collection: 50% of packaging placed on the market collected for recovery (incl. energy recovery)…; Recycling: 35% of packaging recycled, incl. 22.5% of plastic and 40% of paper and board (plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Export of hazardous and non-hazardous waste only on a permit; non-hazardous waste…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mne230606.pdf"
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
         "t": "North Macedonia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Collection: 85% of packaging placed on the market collected (all packaging); Recycling: 50% of plastic and 75% of paper and board packaging waste recycled; 65% of all…; Recycling: 55% of plastic and 85% of paper and board packaging waste recycled; 70% of all…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mac209456.pdf"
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
         "t": "Northern Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (cups and…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Large producers may meet recycling obligations only with PRNs (UK reprocessors) or PERNs…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332"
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
         "t": "Norway"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers of single-use plastic cups and lids that are not packaging must join an approved PRO, which must…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 52% of plastic packaging (excluding EPS), 47% from 2025 (plastic packaging); Recycling: 90% of brown paper packaging (80% from 2025); 60% of packaging cardboard (paper and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: § 7-9(c) and § 7-5a(b): packaging waste sorted for recycling (and…"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/LTI/forskrift/2025-11-17-2282"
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
         "t": "Russia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 35% of plastic tableware (cups) placed on the market in 2026, 45% in 2027 (eco-fee…; Recycling: 40% of paper and board cups placed on the market in 2026, 50% in 2027 (eco-fee…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Government Order 1589-r (2017) bans landfilling of listed recyclable…"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "legalacts.ru",
         "href": "https://legalacts.ru/doc/rasporjazhenie-pravitelstva-rf-ot-25072017-n-1589-r-ob-utverzhdenii/"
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
         "t": "Scotland"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (cups and…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Large producers may meet recycling obligations only with PRNs (UK reprocessors) or PERNs…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332"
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
         "t": "Serbia"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers, importers and fillers must ensure the municipal utility regularly takes municipal packaging waste…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "paragraf.rs",
         "href": "https://www.paragraf.rs/propisi_download/zakon_o_ambalazi_i_ambalaznom_otpadu.pdf"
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
         "t": "Switzerland"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Packaged biowaste may go to composting or digestion plants if the packaging and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: VVEA art. 25(3): combustible waste may not be landfilled; art. 10…"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "res.cloudinary.com",
         "href": "https://res.cloudinary.com/adminch/image/private/s--VlmCNocB--/v1745462787/Bundespublikationen/814-600d.pdf"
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
         "t": "United Kingdom (UK-wide)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (cups and…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Large producers may meet recycling obligations only with PRNs (UK reprocessors) or PERNs…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332"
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
         "t": "Wales"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (cups and…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Large producers may meet recycling obligations only with PRNs (UK reprocessors) or PERNs…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332"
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
   "text": "Middle East"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Israel"
        }
       ]
      ],
      [
       [
        {
         "t": "Service packaging including a disposable cafe cup falls under producer duty to a recognised body (T.M.I.R.)… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 60% of all packaging (all packaging); Recycling: 60% (paper and cardboard packaging); Recycling: 22.5% (plastic packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "jdsupra.com",
         "href": "https://www.jdsupra.com/legalnews/israel-increased-enforcement-of-3071229"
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
         "t": "Jordan"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers of goods in service packaging sold directly to consumers (restaurants, food shops) must join the… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/en/countries/jo/national-legislation/instructions-implementing-national-mechanism-principle-extended"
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
   "text": "Africa"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Cameroon"
        }
       ]
      ],
      [
       [
        {
         "t": "makers, importers and distributors of non-biodegradable packaging must run a deposit (consigne) system to…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Art. 9 expressly prohibits open burning of plastics and burying them…"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/cmr205197.pdf"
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
         "t": "Kenya"
        }
       ]
      ],
      [
       [
        {
         "t": "producer responsibility organisations must run a collection, logistics, recycling and composting system for…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "nema.go.ke",
         "href": "https://nema.go.ke/wp-content/uploads/2025/02/EPR-AND-WATER-QUALITY-REGULATIONS-L.N._176-177_.pdf"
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
         "t": "Mauritius"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: non-plastic single-use cups and lids need importer/maker registration (3-year…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "environment.govmu.org",
         "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/22%28i%29.%20GN%20156%20of%202020%20-%20%20Environment%20Protection%20%28Control%20of%20single%20use%20plastic%20products%29%20Regulations%202020.pdf"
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
         "t": "Nigeria"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and importers of plastic and foam products must run a NESREA-approved EPR/buy-back programme…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/nig208747.pdf"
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
         "t": "Seychelles"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Biodegradable utensils (defined to include food and drink containers) and biodegradable…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "gazette.sc",
         "href": "https://www.gazette.sc/sites/default/files/2026-11/SI%2074%202026%20-%20Customs%20Management%20%28Import%20Permit%29%20Regulations%202026.pdf"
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
         "t": "South Africa"
        }
       ]
      ],
      [
       [
        {
         "t": "producers of listed products (paper and plastic packaging, single-use plastic cups incl. compostable) must…"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: biodegradable and compostable packaging counts only if approved compostable raw…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Annexure I sets yearly reuse, collection and recycling targets (years 1-5) by class…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.za",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43882gon1187.pdf"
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
         "t": "Uganda"
        }
       ]
      ],
      [
       [
        {
         "t": "Manufacturers and importers of plastics must label them with use, recycling and disposal instructions (reg.…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Reg. 70(g) bars landfilling polymers, including non-biodegradable…"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/uga203454.pdf"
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
   "text": "Asia"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Bangladesh"
        }
       ]
      ],
      [
       [
        {
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Collection: 15% of plastic waste collected, years 1-2; 30% from year 3 (rigid, flexible, EPS and…; Recycling: 7.5% recycled, years 1-2; 15% from year 3 (same categories)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "thefinancialexpress.com.bd",
         "href": "https://thefinancialexpress.com.bd/trade/bangladesh-enforces-2026-epr-guidelines-divides-plastic-products-into-5-categories"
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
         "t": "China"
        }
       ]
      ],
      [
       [
        {
         "t": "Policy opinion calls for collection bins for takeaway food boxes in key areas; no numeric duty or date."
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.cn",
         "href": "https://www.gov.cn/zhengce/zhengceku/2020-01/20/content_5470895.htm"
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
         "t": "India"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Compostable plastic is Category IV (compostable plastic sheets and carry bags). The 2022…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Minimum recycling (excluding end-of-life disposal), as a share of the producer's EPR…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "egazette.gov.in",
         "href": "https://egazette.gov.in/WriteReadData/2022/233568.pdf"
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
         "t": "Japan"
        }
       ]
      ],
      [
       [
        {
         "t": "Municipalities set sorted-collection plans for container and packaging waste every three years, each…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Annual recycling obligation quantity per designated business, calculated from the…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "laws.e-gov.go.jp",
         "href": "https://laws.e-gov.go.jp/law/407AC0000000112"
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
         "t": "Philippines"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: Recover or offset 60% of the prior year's plastic packaging footprint by Dec 31, 2026…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/phi233819.pdf"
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
         "t": "South Korea"
        }
       ]
      ],
      [
       [
        {
         "t": "Franchise chains with 100+ outlets selling drinks in disposable cups must add a refundable deposit and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Producers owe a recycling obligation rate per product and packaging type, set by…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "law.go.kr",
         "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=283445&efYd=20260820"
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
         "t": "Vietnam"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Mandatory recycling rate: rigid PET 22%; HDPE, LDPE and PP packaging 15%; EPS, PVC and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "congbaocdn.chinhphu.vn",
         "href": "https://congbaocdn.chinhphu.vn/180507251028987904/2026/4/20/469301-1776647243_v1_1776647876_signed.pdf"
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
   "text": "Latin America and the Caribbean"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Brazil"
        }
       ]
      ],
      [
       [
        {
         "t": "commerce must advise consumers to return clean plastic packaging, run or publish a voluntary delivery point…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 32% of plastic packaging placed on market in 2026; 37% in 2030; 43% in 2035; 50% in 2040…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "planalto.gov.br",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm"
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
         "t": "Chile"
        }
       ]
      ],
      [
       [
        {
         "t": "producers must collect and valorize household and non-household packaging through a management system to…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Art. 21 and 23 set yearly collection-and-valorization targets for plastic, paper and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: exported packaging waste counts as valorized only on export by the seller or when…"
        }
       ]
      ],
      [
       [
        {
         "t": "diariooficial.interior.gob.cl",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2021/03/16/42906/01/1910141.pdf"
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
         "t": "Colombia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 30% of packaging placed on the market recovered by 2030, rising from 10% in 2021…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "cancilleria.gov.co",
         "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_1407_2018.htm"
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
         "t": "Trinidad and Tobago"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: compulsory standard TTCS 9:2023 for biodegradable food-contact single-use products…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "No rule found"
        }
       ]
      ],
      [
       [
        {
         "t": "gottbs.com",
         "href": "https://gottbs.com/product/ttcs-92023-biodegradable-materials-food-contact-single-use-prod"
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
         "t": "Uruguay"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and importers of cups, trays, boxes and films must join or hold a packaging waste management…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 30% overall (at least 20% per material) by end-2023; 50% overall (at least 35% per…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: sorted waste may be exported for recycling if destination and process are documented…"
        }
       ]
      ],
      [
       [
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/resoluciones-ma/SN20210506001-2021"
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
   "text": "Oceania"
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
         "t": "Cup collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable cups"
        }
       ]
      ],
      [
       [
        {
         "t": "Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposal ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Export of plastic waste"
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
         "t": "Australia (federal)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 70% of plastic packaging recycled or composted; 100% reusable, recyclable or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Waste export rules under the Recycling and Waste Reduction Act 2020 (Cth): mixed waste…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.au",
         "href": "https://legislation.gov.au/F2021L00625/asmade/2021-05-25/es/original/pdf"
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
         "t": "New Zealand"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: 'Plastic' means any plastic material from any source, including bio-based, whether or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Basel-controlled plastic waste (most mixed and hazardous plastic waste) may be exported…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.govt.nz",
         "href": "https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2025/153/en/latest/"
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
         "t": "South Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Cups and lids banned from Sep 1, 2024 unless certified compostable to AS 4736…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "replacethewaste.sa.gov.au",
         "href": "https://www.replacethewaste.sa.gov.au/guideline-beverage-containers"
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
         "t": "Tasmania"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Hobart by-law only: 'compostable' means 60% aerobic decomposition within 180 days and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "hobartcity.com.au",
         "href": "https://www.hobartcity.com.au/files/assets/public/public-health/food/single-use-plastics-by-law.pdf"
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
         "t": "Victoria"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: EPA Victoria: the single-use plastic ban applies to biodegradable, degradable and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.vic.gov.au",
         "href": "https://www.epa.vic.gov.au/single-use-plastics"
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
         "t": "Western Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Plastic and plastic-lined hot and cold cups and lids banned from Mar 1, 2024 unless…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "wa.gov.au",
         "href": "https://wa.gov.au/system/files/2024-12/plan-for-plastics-faq-december-2024.pdf"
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
   "text": "Timeline"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "2027 has the most cup deadlines: new cup charges and taxes in Europe, California's fee plan, and the EU's own-cup rule. 2028 brings the EU reusable-cup offer. Something changes every year from 2025 to 2032."
    }
   ]
  },
  {
   "k": "figure",
   "figure": "timeline",
   "caption": "Dated steps from the laws and fee programs in this review; India's years are fiscal years, due Mar 31"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The EU-wide steps come from PPWR. They bind from the date shown, except the XPS ban, which member states must first write into national law. California's percentages are SB 54's targets for plastic packaging and foam food service ware."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Material by material"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Oregon and Colorado are the only places where fee schedules have lines written for cups. The same poly-coated cup pays 2.4 times more in Oregon than in Colorado because Oregon's collection list doesn't accept it. Colorado's 2027 schedule prices its certified-compostable cup lines at 27¢/lb."
    }
   ]
  },
  {
   "k": "figure",
   "figure": "fees",
   "caption": "Circular Action Alliance 2026 schedules for Oregon and Colorado, as encoded in the Atlas Circular fee database"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "At the assumed cup weights, Oregon's fees come to about 1 to 1.8¢ a cup for every material. The material's legal status matters more than its fee."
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
         "t": "Material"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned or restricted"
        }
       ]
      ],
      [
       [
        {
         "t": "Other rules"
        }
       ]
      ],
      [
       [
        {
         "t": "Verdict"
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
         "t": "Foamed PS (EPS)"
        }
       ]
      ],
      [
       [
        {
         "t": "EU since 2021; UK nations except Northern Ireland; 12 US states and DC; Canada; India; many others"
        }
       ]
      ],
      [
       [
        {
         "t": "Latvia taxes EPS cups at €44/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "Exit everywhere"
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
         "t": "PP"
        }
       ]
      ],
      [
       [
        {
         "t": "India; dine-in in France, Luxembourg, the Netherlands, Slovakia, Korea and Chile, and the EU from 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "Italy's CONAI has a PP cup band. EU food-contact plastic other than PET needs 10% recycled content from 2030 and 25% from 2040. The usual reusable-cup material."
        }
       ]
      ],
      [
       [
        {
         "t": "Takeaway outside India; reusable PP for dine-in"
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
         "t": "PET"
        }
       ]
      ],
      [
       [
        {
         "t": "Same as PP"
        }
       ]
      ],
      [
       [
        {
         "t": "EU food-contact PET needs 30% recycled content from 2030 and 50% from 2040. Colorado charges pigmented PET 2.9 times its clear rate."
        }
       ]
      ],
      [
       [
        {
         "t": "Clear PET, with recycled content planned for 2030"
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
         "t": "PE-coated paper"
        }
       ]
      ],
      [
       [
        {
         "t": "India by the task force's reading; Tamil Nadu by name; Hungary if over 10% plastic; France if over 8%"
        }
       ]
      ],
      [
       [
        {
         "t": "Counts as plastic under the EU directive and the Polish and Greek charges; California needs it recyclable or compostable by 2032"
        }
       ]
      ],
      [
       [
        {
         "t": "The default outside India, if the lining is thin"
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
         "t": "PLA-coated paper"
        }
       ]
      ],
      [
       [
        {
         "t": "Sweden, if the plastic (PLA included) tops 15%; Hungary over 10%"
        }
       ]
      ],
      [
       [
        {
         "t": "Still plastic in the EU, Poland and Greece; Colorado's 2027 compostable rate is above its poly-coated rate"
        }
       ]
      ],
      [
       [
        {
         "t": "Only where compostability is required: India, and dine-in in Italy"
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
   "text": "What this means for a quick-service brand"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A brand can keep one PE-lined paper cup for most takeaway sales. It needs a reusable cup program in Europe, a different cup in India, and no foam anywhere. The decisions, most urgent first:"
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
       "t": "Run a reusable-cup offer in Europe now, not in 2028.",
       "b": 1
      },
      {
       "t": " Germany, Sweden, Greece, Croatia and Lithuania already require one, and the EU makes it universal on Feb 12, 2028. Until then, Poland, Romania, Latvia, Bulgaria and Slovakia accept a non-plastic cup instead."
      }
     ]
    ],
    [
     [
      {
       "t": "Accept customers' own cups everywhere in the EU by Feb 12, 2027.",
       "b": 1
      },
      {
       "t": " Spain, Portugal, Toronto and Türkiye already require it, France and Taiwan require a lower price for it, and New South Wales follows on Jan 1, 2028. It needs a hygiene procedure, a sign and a till price."
      }
     ]
    ],
    [
     [
      {
       "t": "Serve dine-in drinks in reusable cups in France, Luxembourg and Croatia now.",
       "b": 1
      },
      {
       "t": " Plastic single-use cups are already out for dine-in in Slovakia, Chile and Korea, and the whole EU follows on Jan 1, 2030. In Italy, dine-in cups must be certified compostable now, with fines from 2030."
      }
     ]
    ],
    [
     [
      {
       "t": "Take foam out everywhere, lids included.",
       "b": 1
      },
      {
       "t": " Foam cups are banned in 12 US states, DC, the EU, the UK nations except Northern Ireland, Canada and India. Check that no lid is extruded polystyrene before the EU adds XPS on Feb 12, 2029."
      }
     ]
    ],
    [
     [
      {
       "t": "Give India its own cup.",
       "b": 1
      },
      {
       "t": " Use certified compostable or uncoated paper there. The national reading covers PE-coated cups, and Tamil Nadu bans them by name with Supreme Court backing."
      }
     ]
    ],
    [
     [
      {
       "t": "Keep linings thin.",
       "b": 1
      },
      {
       "t": " Hungary bans cups above 10% plastic, Sweden above 15%, and France caps plastic at 8% until cups must be plastic-free in 2030."
      }
     ]
    ],
    [
     [
      {
       "t": "Build per-cup charges into tills and franchise agreements.",
       "b": 1
      },
      {
       "t": " Germany's city taxes, Greece's levy, the Polish and Bulgarian customer charges, and the separate-price rules in Croatia, Romania, Lithuania, Slovakia and Spain each need the outlet to charge, show and often remit the amount. Bulgaria's minimum rises on Jan 1, 2027."
      }
     ]
    ],
    [
     [
      {
       "t": "Don't switch to PLA to save on fees.",
       "b": 1
      },
      {
       "t": " No market prices PLA-coated paper below PE-coated. Poland, Greece and Sweden count PLA as plastic, and Colorado charges more for compostable coated paper."
      }
     ]
    ],
    [
     [
      {
       "t": "Read supplier contracts for who the producer is.",
       "b": 1
      },
      {
       "t": " In Oregon the first seller of foodware into the state is the producer, usually the cup supplier. US producer fees on a cup are about 1 to 1.8¢, so the bigger risk is a supplier passing them through without showing the rate."
      }
     ]
    ],
    [
     [
      {
       "t": "Watch recyclability grades from 2028.",
       "b": 1
      },
      {
       "t": " The EU sets grades in 2028, and fees must follow them about 18 months later. Packaging below grade C is banned from 2030."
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
   "k": "p",
   "runs": [
    {
     "t": "EU-wide texts and fee schedules",
     "b": 1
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
       "t": "Regulation (EU) 2025/40 (PPWR), "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
      }
     ]
    ],
    [
     [
      {
       "t": "Directive (EU) 2019/904 (Single-Use Plastics Directive), "
      },
      {
       "t": "publications.europa.eu",
       "href": "http://publications.europa.eu/resource/celex/32019L0904"
      }
     ]
    ],
    [
     [
      {
       "t": "Circular Action Alliance fee schedules, "
      },
      {
       "t": "circularactionalliance.org",
       "href": "https://circularactionalliance.org/"
      },
      {
       "t": ", including the "
      },
      {
       "t": "Colorado 2027 dues schedule",
       "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/CO-2027DuesSchedule_1126.pdf"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "US states",
     "b": 1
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
       "t": "Arizona",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "azleg.gov",
       "href": "https://www.azleg.gov/ars/9/00500-38.htm"
      }
     ]
    ],
    [
     [
      {
       "t": "Arkansas",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "arkleg.state.ar.us",
       "href": "https://arkleg.state.ar.us/Bills/Detail?id=HB1704&ddBienniumSession=2021%2F2021R"
      }
     ]
    ],
    [
     [
      {
       "t": "California",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "leginfo.legislature.ca.gov",
       "href": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB54"
      },
      {
       "t": " · "
      },
      {
       "t": "circularactionalliance.org",
       "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/CA-2027FeeSchedule_1126-1.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "leginfo.legislature.ca.gov",
       "href": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PRC&sectionNum=42057"
      },
      {
       "t": " · "
      },
      {
       "t": "leginfo.legislature.ca.gov",
       "href": "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=201920200AB619"
      }
     ]
    ],
    [
     [
      {
       "t": "Colorado",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "leg.colorado.gov",
       "href": "https://leg.colorado.gov/bills/hb21-1162"
      },
      {
       "t": " · "
      },
      {
       "t": "circularactionalliance.org",
       "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/CO-2027DuesSchedule_1126.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Delaware",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legis.delaware.gov",
       "href": "https://legis.delaware.gov/"
      },
      {
       "t": " · "
      },
      {
       "t": "legis.delaware.gov",
       "href": "https://legis.delaware.gov/BillDetail/130016"
      }
     ]
    ],
    [
     [
      {
       "t": "District of Columbia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "code.dccouncil.gov",
       "href": "https://code.dccouncil.gov/us/dc/council/code/titles/8"
      }
     ]
    ],
    [
     [
      {
       "t": "Florida",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "leg.state.fl.us",
       "href": "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0500-0599/0500/Sections/0500.90.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Hawaii",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "honolulu.gov",
       "href": "https://www.honolulu.gov/env/ref/ordinance-19-30-bill-40/"
      }
     ]
    ],
    [
     [
      {
       "t": "Idaho",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislature.idaho.gov",
       "href": "https://legislature.idaho.gov/statutesrules/idstat/Title67/T67CH23/SECT67-2340/"
      }
     ]
    ],
    [
     [
      {
       "t": "Indiana",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "iga.in.gov",
       "href": "https://iga.in.gov/laws/2025/ic/titles/36"
      }
     ]
    ],
    [
     [
      {
       "t": "Iowa",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legis.iowa.gov",
       "href": "https://www.legis.iowa.gov/docs/code/331.301.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Maine",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislature.maine.gov",
       "href": "https://legislature.maine.gov/statutes/38/title38sec1572.html"
      },
      {
       "t": " · "
      },
      {
       "t": "legislature.maine.gov",
       "href": "https://legislature.maine.gov/statutes/38/title38sec2146.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Maryland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "mgaleg.maryland.gov",
       "href": "https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0109?ys=2019RS"
      },
      {
       "t": " · "
      },
      {
       "t": "mgaleg.maryland.gov",
       "href": "https://mgaleg.maryland.gov/2025RS/bills/sb/sb0901T.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "mgaleg.maryland.gov",
       "href": "https://mgaleg.maryland.gov/2025RS/Chapters_noln/CH_431_sb0901e.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Michigan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislature.mi.gov",
       "href": "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-445-592"
      }
     ]
    ],
    [
     [
      {
       "t": "Minnesota",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "revisor.mn.gov",
       "href": "https://www.revisor.mn.gov/statutes/cite/115A.1441"
      },
      {
       "t": " · "
      },
      {
       "t": "revisor.mn.gov",
       "href": "https://www.revisor.mn.gov/statutes/cite/471.9998"
      },
      {
       "t": " · "
      },
      {
       "t": "revisor.mn.gov",
       "href": "https://www.revisor.mn.gov/statutes/cite/115A.1451"
      }
     ]
    ],
    [
     [
      {
       "t": "Mississippi",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legiscan.com",
       "href": "https://legiscan.com/MS/text/SB2570/2018"
      }
     ]
    ],
    [
     [
      {
       "t": "Montana",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "mca.legmt.gov",
       "href": "https://mca.legmt.gov/bills/mca/title_0070/chapter_0010/part_0010/section_0210/0070-0010-0010-0210.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Nebraska",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "nebraskalegislature.gov",
       "href": "https://nebraskalegislature.gov/laws/statutes.php?statute=13-2023"
      }
     ]
    ],
    [
     [
      {
       "t": "New Jersey",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "pub.njleg.state.nj.us",
       "href": "https://pub.njleg.state.nj.us/Bills/2020/PL20/117_.HTM"
      },
      {
       "t": " · "
      },
      {
       "t": "pub.njleg.state.nj.us",
       "href": "https://pub.njleg.state.nj.us/Bills/2020/PL21/391_.HTM"
      }
     ]
    ],
    [
     [
      {
       "t": "New York",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "nysenate.gov",
       "href": "https://www.nysenate.gov/legislation/laws/ENV/27-3003"
      }
     ]
    ],
    [
     [
      {
       "t": "North Carolina",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ncleg.gov",
       "href": "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-309.10.html"
      }
     ]
    ],
    [
     [
      {
       "t": "North Dakota",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ndlegis.gov",
       "href": "https://ndlegis.gov/cencode/t23-1c08.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Ohio",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "codes.ohio.gov",
       "href": "https://codes.ohio.gov/ohio-revised-code/section-715.013"
      }
     ]
    ],
    [
     [
      {
       "t": "Oregon",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "olis.oregonlegislature.gov",
       "href": "https://olis.oregonlegislature.gov/liz/2023R1/Measures/Overview/SB543"
      },
      {
       "t": " · "
      },
      {
       "t": "circularactionalliance.org",
       "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/OR-2027FeeSchedule_1126.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "olis.oregonlegislature.gov",
       "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB543/Enrolled"
      },
      {
       "t": " · "
      },
      {
       "t": "olis.oregonlegislature.gov",
       "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB545/Enrolled"
      }
     ]
    ],
    [
     [
      {
       "t": "Rhode Island",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "webserver.rilegislature.gov",
       "href": "https://webserver.rilegislature.gov/"
      }
     ]
    ],
    [
     [
      {
       "t": "South Dakota",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "mylrc.sdlegislature.gov",
       "href": "https://mylrc.sdlegislature.gov/api/Documents/Bill/67863.pdf?Year=2020"
      }
     ]
    ],
    [
     [
      {
       "t": "Texas",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "statutes.capitol.texas.gov",
       "href": "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.361.htm"
      }
     ]
    ],
    [
     [
      {
       "t": "Vermont",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislature.vermont.gov",
       "href": "https://legislature.vermont.gov/statutes/section/10/159/06696"
      }
     ]
    ],
    [
     [
      {
       "t": "Virginia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "lis.virginia.gov",
       "href": "https://lis.virginia.gov/"
      }
     ]
    ],
    [
     [
      {
       "t": "Washington",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "app.leg.wa.gov",
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245"
      },
      {
       "t": " · "
      },
      {
       "t": "ecology.wa.gov",
       "href": "https://ecology.wa.gov/waste-toxics/reducing-recycling-waste/our-recycling-programs/recycling-reform-act"
      },
      {
       "t": " · "
      },
      {
       "t": "app.leg.wa.gov",
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245.080"
      }
     ]
    ],
    [
     [
      {
       "t": "West Virginia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "code.wvlegislature.gov",
       "href": "https://code.wvlegislature.gov/16-63-2/"
      }
     ]
    ],
    [
     [
      {
       "t": "Wisconsin",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "docs.legis.wisconsin.gov",
       "href": "https://docs.legis.wisconsin.gov/statutes/statutes/66/vi/0419"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Canada and Mexico",
     "b": 1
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
       "t": "Alberta",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "knowledge.werecycle.ca",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.edmonton.ab.ca",
       "href": "https://www.gov.edmonton.ab.ca/sites/default/files/public-files/assets/PDF/SingleUseBylawGuide.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "British Columbia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "bclaws.gov.bc.ca",
       "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/254_2023"
      },
      {
       "t": " · "
      },
      {
       "t": "knowledge.werecycle.ca",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
      },
      {
       "t": " · "
      },
      {
       "t": "vancouver.ca",
       "href": "https://vancouver.ca/files/cov/2023-03-28-information-bulletin-vancouvers-single-use-cup-by-law-repealed.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Canada (federal)",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "laws-lois.justice.gc.ca",
       "href": "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-138/FullText.html"
      },
      {
       "t": " · "
      },
      {
       "t": "canada.ca",
       "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/reduce-plastic-waste/single-use-plastic-overview.html"
      },
      {
       "t": " · "
      },
      {
       "t": "gazette.gc.ca",
       "href": "https://gazette.gc.ca/rp-pr/p1/2024/2024-04-20/html/notice-avis-eng.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Manitoba",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "knowledge.werecycle.ca",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
      }
     ]
    ],
    [
     [
      {
       "t": "Mexico",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "dof.gob.mx",
       "href": "https://dof.gob.mx/nota_detalle.php?codigo=5286505&fecha=01/02/2013"
      },
      {
       "t": " · "
      },
      {
       "t": "dof.gob.mx",
       "href": "https://dof.gob.mx/nota_detalle.php?codigo=5778439&fecha=19/01/2026"
      },
      {
       "t": " · "
      },
      {
       "t": "congresocol.gob.mx",
       "href": "https://congresocol.gob.mx/web/Sistema/uploads/Decretos/DECRETO%20114_59.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "congresozac.gob.mx",
       "href": "https://www.congresozac.gob.mx/coz/images/uploads/20210607135139.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "New Brunswick",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "knowledge.werecycle.ca",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
      }
     ]
    ],
    [
     [
      {
       "t": "Nova Scotia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "knowledge.werecycle.ca",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
      }
     ]
    ],
    [
     [
      {
       "t": "Ontario",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ontario.ca",
       "href": "https://www.ontario.ca/laws/regulation/r21391"
      },
      {
       "t": " · "
      },
      {
       "t": "ero.ontario.ca",
       "href": "https://ero.ontario.ca/notice/026-1058"
      },
      {
       "t": " · "
      },
      {
       "t": "toronto.ca",
       "href": "https://www.toronto.ca/services-payments/recycling-organics-garbage/waste-management/reducing-single-use-takeaway-items/single-use-takeaway-items-reduction-strategy-bylaw/"
      },
      {
       "t": " · "
      },
      {
       "t": "toronto.ca",
       "href": "https://www.toronto.ca/legdocs/bylaws/2024/law0490.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Quebec",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "eeq.ca",
       "href": "https://www.eeq.ca/entreprises-tout-sur-votre-role/grilles-de-taux-utiles-pour-votre-declaration"
      },
      {
       "t": " · "
      },
      {
       "t": "guichetguta.ca",
       "href": "https://guichetguta.ca/wp-content/uploads/2023/03/21-040.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "quebec.ca",
       "href": "https://www.quebec.ca/sante/alimentation/salubrite-aliments-prevention-risques/salubrite-aliments-domicile/moment-achat/emploi-de-sacs-et-de-contenants-reutilisables"
      }
     ]
    ],
    [
     [
      {
       "t": "Saskatchewan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "knowledge.werecycle.ca",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "European Union",
     "b": 1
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
       "t": "Austria",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ara.at",
       "href": "https://www.ara.at/uploads/Dokumente/Tarifbl%C3%A4tter/ARA-tariff-rates-2027.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "ris.bka.gv.at",
       "href": "https://www.ris.bka.gv.at/Dokumente/LgblAuth/LGBLA_WI_20200415_23/LGBLA_WI_20200415_23.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "land-oberoesterreich.gv.at",
       "href": "https://www.land-oberoesterreich.gv.at/270051.htm"
      }
     ]
    ],
    [
     [
      {
       "t": "Belgium",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "fostplus.be",
       "href": "https://www.fostplus.be/en/media/2246/download"
      },
      {
       "t": " · "
      },
      {
       "t": "themis-test.vlaanderen.be",
       "href": "https://themis-test.vlaanderen.be/files/9d089660-bb9d-11ef-b858-c744da1c73d8/download"
      },
      {
       "t": " · "
      },
      {
       "t": "wallonie.be",
       "href": "https://www.wallonie.be/fr/actualites/les-gobelets-reutilisables-deviennent-obligatoires-lors-des-evenements"
      }
     ]
    ],
    [
     [
      {
       "t": "Bulgaria",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/bul207012.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Croatia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "narodne-novine.nn.hr",
       "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2023_11_137_1864.html"
      },
      {
       "t": " · "
      },
      {
       "t": "fzoeu.hr",
       "href": "https://www.fzoeu.hr/UserDocsImages/Javna-Nabava2025/Odluka%20o%20naknadi%20gospodarenja%20SUP%20.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Cyprus",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "http://faolex.fao.org/docs/pdf/cyp214376.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "greendot.com.cy",
       "href": "https://greendot.com.cy/wp-content/uploads/DETAILED-STATEMENT-2026.xls"
      }
     ]
    ],
    [
     [
      {
       "t": "Czechia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ekokom.cz",
       "href": "https://www.ekokom.cz/wp-content/uploads/2025/11/Price_list_valid_from_1_1_2026.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Denmark",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "retsinformation.dk",
       "href": "https://www.retsinformation.dk/eli/lta/2025/361"
      },
      {
       "t": " · "
      },
      {
       "t": "retsinformation.dk",
       "href": "https://www.retsinformation.dk/eli/lta/2026/852"
      },
      {
       "t": " · "
      },
      {
       "t": "producentansvar.dk",
       "href": "https://producentansvar.dk/produkter-og-ansvar/oekonomi/gebyrsatser/"
      }
     ]
    ],
    [
     [
      {
       "t": "Estonia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "kliimaministeerium.ee",
       "href": "https://kliimaministeerium.ee/ulevaade-jaatmeseaduse-pakendiseaduse-ja-tubakaseaduse-peamistest-muudatustest-mis-seotud-uhekordse"
      },
      {
       "t": " · "
      },
      {
       "t": "emta.ee",
       "href": "https://emta.ee/ariklient/maksud-ja-tasumine/aktsiisid/pakend"
      },
      {
       "t": " · "
      },
      {
       "t": "eto.ee",
       "href": "https://www.eto.ee/pakendiettevotjale/teenustasud/"
      }
     ]
    ],
    [
     [
      {
       "t": "European Union",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/dir/2019/904/oj/eng"
      },
      {
       "t": " · "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/reg_impl/2020/2151/oj/eng"
      },
      {
       "t": " · "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
      }
     ]
    ],
    [
     [
      {
       "t": "Finland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "finlex.fi",
       "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/512"
      },
      {
       "t": " · "
      },
      {
       "t": "rinkiin.fi",
       "href": "https://rinkiin.fi/app/uploads/2026/09/FI-2025-Hinnasto-SPT-SUP-lisatty.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "rinkiin.fi",
       "href": "https://rinkiin.fi/app/uploads/2026/09/2026-Hinnasto-SPT.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "France",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "aida.ineris.fr",
       "href": "https://aida.ineris.fr/node/39200"
      },
      {
       "t": " · "
      },
      {
       "t": "legifrance.gouv.fr",
       "href": "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006074220/"
      },
      {
       "t": " · "
      },
      {
       "t": "legifrance.gouv.fr",
       "href": "https://www.legifrance.gouv.fr/loda/article_lc/JORFARTI000041553842"
      }
     ]
    ],
    [
     [
      {
       "t": "Germany",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gesetze-im-internet.de",
       "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
      },
      {
       "t": " · "
      },
      {
       "t": "gesetze-im-internet.de",
       "href": "https://www.gesetze-im-internet.de/verpackdg/__60.html"
      },
      {
       "t": " · "
      },
      {
       "t": "gesetze-im-internet.de",
       "href": "https://www.gesetze-im-internet.de/verpackdg/__61.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Greece",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "e-nomothesia.gr",
       "href": "https://www.e-nomothesia.gr/kat-periballon/nomos-4736-2020-phek-200a-20-10-2020.html"
      },
      {
       "t": " · "
      },
      {
       "t": "herrco.gr",
       "href": "https://www.herrco.gr/wp-content/uploads/2026/05/ΣΥΜΒΑΣΗ-ΣΥΝΕΡΓΑΣΙΑΣ-V-25.1.doc"
      }
     ]
    ],
    [
     [
      {
       "t": "Hungary",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "net.jogtar.hu",
       "href": "https://net.jogtar.hu/jogszabaly?docid=A2100301.KOR"
      },
      {
       "t": " · "
      },
      {
       "t": "net.jogtar.hu",
       "href": "https://net.jogtar.hu/jogszabaly?docid=A2500033.ENM"
      },
      {
       "t": " · "
      },
      {
       "t": "net.jogtar.hu",
       "href": "https://net.jogtar.hu/jogszabaly?docid=A2100349.KOR"
      }
     ]
    ],
    [
     [
      {
       "t": "Ireland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "repak.ie",
       "href": "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_Guide_2026.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Italy",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "normattiva.it",
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04"
      },
      {
       "t": " · "
      },
      {
       "t": "conai.org",
       "href": "https://www.conai.org/news-e-press/imballaggi-in-plastica-definiti-i-nuovi-valori-del-contributo-ambientale-conai/"
      },
      {
       "t": " · "
      },
      {
       "t": "normattiva.it",
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2021-11-08;196"
      }
     ]
    ],
    [
     [
      {
       "t": "Latvia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "likumi.lv",
       "href": "https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums"
      },
      {
       "t": " · "
      },
      {
       "t": "likumi.lv",
       "href": "https://likumi.lv/ta/id/323733"
      }
     ]
    ],
    [
     [
      {
       "t": "Lithuania",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "technical-regulation-information-system.ec.europa.eu",
       "href": "https://technical-regulation-information-system.ec.europa.eu/en/notification/25555"
      }
     ]
    ],
    [
     [
      {
       "t": "Luxembourg",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legilux.public.lu",
       "href": "https://legilux.public.lu/"
      },
      {
       "t": " · "
      },
      {
       "t": "wdocs-pub.chd.lu",
       "href": "https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8482/20260731_AmendementGouvernemental.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Malta",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.mt",
       "href": "https://legislation.mt/"
      }
     ]
    ],
    [
     [
      {
       "t": "Netherlands",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "afvalcirculair.nl",
       "href": "https://afvalcirculair.nl/minder-wegwerpplastic/veelgestelde-vragen/aanpassingen-regelgeving/"
      },
      {
       "t": " · "
      },
      {
       "t": "ondernemersplein.overheid.nl",
       "href": "https://ondernemersplein.overheid.nl/wetswijzigingen/meerprijs-wegwerpbekers-en-bakjes-verdwijnt/"
      },
      {
       "t": " · "
      },
      {
       "t": "verpact.nl",
       "href": "https://www.verpact.nl/nl/tarieven"
      }
     ]
    ],
    [
     [
      {
       "t": "Poland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "api.sejm.gov.pl",
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2679/text.html"
      },
      {
       "t": " · "
      },
      {
       "t": "api.sejm.gov.pl",
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2024/433/text.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Portugal",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "data.dre.pt",
       "href": "https://data.dre.pt/eli/dec-lei/78/2021/08/24/p/dre/pt/html"
      },
      {
       "t": " · "
      },
      {
       "t": "info-aduaneiro.portaldasfinancas.gov.pt",
       "href": "https://info-aduaneiro.portaldasfinancas.gov.pt/pt/informacao_aduaneira/Contribuicoes_ambientais/Documents/FAQ_Contribuicoes_Embalagens_utlizacao_unica.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "apambiente.pt",
       "href": "https://apambiente.pt/sites/default/files/_Residuos/FAQ_Portaria331_v2.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Romania",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislatie.just.ro",
       "href": "https://legislatie.just.ro/"
      },
      {
       "t": " · "
      },
      {
       "t": "mmediu.ro",
       "href": "https://mmediu.ro/storage/2025/06/Analiza-art.4_PUF_Rev.3-1.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "mmediu.ro",
       "href": "https://mmediu.ro/storage/2025/10/Lege_aprobare_OG_6-2021.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Slovakia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "slov-lex.sk",
       "href": "https://www.slov-lex.sk/"
      },
      {
       "t": " · "
      },
      {
       "t": "static.slov-lex.sk",
       "href": "https://static.slov-lex.sk/static/SK/ZZ/2015/79/20260101.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Slovenia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "pisrs.si",
       "href": "https://pisrs.si/"
      },
      {
       "t": " · "
      },
      {
       "t": "zdruzenjeobcin.si",
       "href": "https://www.zdruzenjeobcin.si/wp-content/uploads/Izvajanje-Uredbe-o-zmanjsanju-vpliva-nekaterih-plasticnih-proizvodov-obcine.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.si",
       "href": "https://www.gov.si/novice/2022-10-13-zmanjsevanje-onesnazevanja-okolja-s-plasticnimi-proizvodi/"
      }
     ]
    ],
    [
     [
      {
       "t": "Spain",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "boe.es",
       "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
      },
      {
       "t": " · "
      },
      {
       "t": "sede.agenciatributaria.gob.es",
       "href": "https://sede.agenciatributaria.gob.es/Sede/impuestos-especiales-medioambientales/impuesto-especial-sobre-envases-plastico-reutilizables/base-imponible-tipo-impositivo-cuota-tributaria.html"
      },
      {
       "t": " · "
      },
      {
       "t": "ecoembesempresas.com",
       "href": "https://ecoembesempresas.com/es/precios"
      }
     ]
    ],
    [
     [
      {
       "t": "Sweden",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "riksdagen.se",
       "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2021996-om-engangsprodukter_sfs-2021-996/"
      },
      {
       "t": " · "
      },
      {
       "t": "riksdagen.se",
       "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20211002-om-nedskrapningsavgifter_sfs-2021-1002/"
      },
      {
       "t": " · "
      },
      {
       "t": "naturvardsverket.se",
       "href": "https://www.naturvardsverket.se/vagledning-och-stod/plast/engangsplast/fragor-och-svar/"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "UK, Türkiye and wider Europe",
     "b": 1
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
       "t": "Albania",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/alb122716.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Belarus",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "vtoroperator.by",
       "href": "https://vtoroperator.by/rop/legislation/"
      },
      {
       "t": " · "
      },
      {
       "t": "pravo.by",
       "href": "https://pravo.by/novosti/novosti-pravo-by/2021/june/64883/"
      }
     ]
    ],
    [
     [
      {
       "t": "Bosnia and Herzegovina",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ekopak.ba",
       "href": "https://www.ekopak.ba/files/admin/docs/c69fc4f7a3cee8d7be565883ef6f9ca4.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "ekopak.ba",
       "href": "https://www.ekopak.ba/files/admin/docs/b1f209383c23658ca81c15542ccc41f6.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "ekopak.ba",
       "href": "https://www.ekopak.ba/files/user/docs/Naknade_za_ambalazni_otpad.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "England",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2023/982/made"
      }
     ]
    ],
    [
     [
      {
       "t": "Iceland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "urvinnslusjodur.is",
       "href": "https://www.urvinnslusjodur.is/framleidendaabyrgd/voruflokkar/plastvorur"
      },
      {
       "t": " · "
      },
      {
       "t": "stjornarradid.is",
       "href": "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2021/07/02/Bann-vid-einnota-plastvorum-tekur-gildi/"
      }
     ]
    ],
    [
     [
      {
       "t": "Moldova",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "lex.justice.md",
       "href": "https://lex.justice.md/index.php?action=view&view=doc&id=366254&lang=1"
      },
      {
       "t": " · "
      },
      {
       "t": "particip.gov.md",
       "href": "https://particip.gov.md/ro/download_attachment/38016"
      },
      {
       "t": " · "
      },
      {
       "t": "particip.gov.md",
       "href": "https://particip.gov.md/ro/download_attachment/36914"
      }
     ]
    ],
    [
     [
      {
       "t": "Montenegro",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mne230606.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "sluzbenilist.me",
       "href": "https://www.sluzbenilist.me/registri/390996/download"
      }
     ]
    ],
    [
     [
      {
       "t": "North Macedonia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mac209456.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "pakomak.mk",
       "href": "https://pakomak.mk/Pages/Index/Za_klientite_2"
      }
     ]
    ],
    [
     [
      {
       "t": "Northern Ireland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
      }
     ]
    ],
    [
     [
      {
       "t": "Norway",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "lovdata.no",
       "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-922/%C2%A72b-3"
      },
      {
       "t": " · "
      },
      {
       "t": "lovdata.no",
       "href": "https://lovdata.no/dokument/LTI/forskrift/2025-11-12-2278"
      },
      {
       "t": " · "
      },
      {
       "t": "lovdata.no",
       "href": "https://lovdata.no/dokument/LTI/forskrift/2025-11-17-2282"
      }
     ]
    ],
    [
     [
      {
       "t": "Russia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ips.pravo.gov.ru",
       "href": "http://ips.pravo.gov.ru/api/ips/legislation/document?nd=1000000000607277700&target_format=html"
      }
     ]
    ],
    [
     [
      {
       "t": "Scotland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/ssi/2021/410/contents"
      }
     ]
    ],
    [
     [
      {
       "t": "Serbia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "paragraf.rs",
       "href": "https://www.paragraf.rs/propisi_download/zakon_o_ambalazi_i_ambalaznom_otpadu.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "paragraf.rs",
       "href": "https://www.paragraf.rs/propisi/zakon-o-naknadama-za-koriscenje-javnih-dobara.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Switzerland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "bs.ch",
       "href": "https://www.bs.ch/wsu/aue/abteilung-abfall-und-rohstoffe/mehrweggeschirrpflicht"
      },
      {
       "t": " · "
      },
      {
       "t": "geneve.ch",
       "href": "https://www.geneve.ch/themes/environnement-urbain-espaces-verts/utilisation-espace-public/vaisselle-reutilisable-obligatoire"
      },
      {
       "t": " · "
      },
      {
       "t": "geneve.ch",
       "href": "https://www.geneve.ch/themes/environnement-urbain-espaces-verts/utilisation-espace-public/interdiction-plastique"
      },
      {
       "t": " · "
      },
      {
       "t": "bern.ch",
       "href": "https://www.bern.ch/themen/abfall/zusatzangebote/veranstaltungen"
      }
     ]
    ],
    [
     [
      {
       "t": "Türkiye",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "resmigazete.gov.tr",
       "href": "https://www.resmigazete.gov.tr/eskiler/2026/12/20261205-8.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "resmigazete.gov.tr",
       "href": "https://www.resmigazete.gov.tr/eskiler/2025/12/20251230-6-1.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Ukraine",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "me.gov.ua",
       "href": "https://me.gov.ua/Documents/Print/c210033f-84a2-48e5-93cf-a43062a8bd2d?lang=uk-UA"
      }
     ]
    ],
    [
     [
      {
       "t": "United Kingdom (UK-wide)",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2023/982/made"
      }
     ]
    ],
    [
     [
      {
       "t": "Wales",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/asc/2023/2/contents"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Middle East",
     "b": 1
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
       "t": "Bahrain",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "moic.gov.bh",
       "href": "https://www.moic.gov.bh/en/node/1333"
      }
     ]
    ],
    [
     [
      {
       "t": "Israel",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "chamber.org.il",
       "href": "https://www.chamber.org.il/media/146151/תמיר-דף-מידע.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.il",
       "href": "https://www.gov.il/BlobFolder/dynamiccollectorresultitem/environmental_355/he/repository-of-answers_environmental-protection_environmental_355.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Jordan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "moenv.gov.jo",
       "href": "https://moenv.gov.jo/ebv4.0/root_storage/ar/eb_list_page/%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D8%A7%D8%AA_%D8%AA%D8%B7%D8%A8%D9%8A%D9%82_%D8%A7%D9%84%D8%A2%D9%84%D9%8A%D8%A9_%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A%D8%A9_%D9%84%D9%85%D8%A8%D8%AF%D8%A3_%D9%85%D8%B3%D8%A4%D9%88%D9%84%D9%8A%D8%A9_%D8%A7%D9%84%D9%85%D9%86%D8%AA%D8%AC_%D8%A7%D9%84%D9%85%D9%85%D8%AA%D8%AF%D8%A9_%D9%84%D9%85%D8%B9%D8%A7%D9%84%D8%AC%D8%A9_%D8%A7%D9%84%D8%A2%D8%AB%D8%A7%D8%B1_%D8%A7%D9%84%D8%B3%D9%84%D8%A8%D9%8A%D8%A9_%D8%A7%D9%84%D9%86%D8%A7%D8%AA%D8%AC%D8%A9_%D8%B9%D9%86_%D9%86%D9%81%D8%A7%D9%8A%D8%A7%D8%AA_%D9%85%D9%88%D8%A7%D8%AF_%D8%A7%D9%84%D8%AA%D8%B9%D8%A8%D8%A6%D8%A9_%D9%88%D8%A7%D9%84%D8%AA%D8%BA%D9%84%D9%8A%D9%81_%D9%88%D8%AA%D8%B9%D8%AF%D9%8A%D9%84%D8%A7%D8%AA%D9%87%D8%A7_%D9%84%D8%B3%D9%86%D8%A9_2022.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Saudi Arabia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "saso.gov.sa",
       "href": "https://saso.gov.sa/ar/mediacenter/news/Pages/saso_news_1064.aspx"
      }
     ]
    ],
    [
     [
      {
       "t": "United Arab Emirates",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/uae221657.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "dlp.dubai.gov.ae",
       "href": "https://dlp.dubai.gov.ae/Legislation%20Reference/2023/Executive%20Council%20Resolution%20No.%20%28124%29%20of%202023%20Regulating%20the%20Use%20of%20Single-use%20Products.html"
      },
      {
       "t": " · "
      },
      {
       "t": "mediaoffice.abudhabi",
       "href": "https://www.mediaoffice.abudhabi/en/environment/environment-agency-abu-dhabi-and-abu-dhabi-department-of-economic-development-styrofoam-ban-starts-today-1-june-2024/"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Africa",
     "b": 1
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
       "t": "Cameroon",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/cmr205197.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Ghana",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "epa.gov.gh",
       "href": "https://www.epa.gov.gh/new/epa-intensifies-public-education-on-ban-of-polystyrene-foam-products/"
      }
     ]
    ],
    [
     [
      {
       "t": "Kenya",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "nema.go.ke",
       "href": "https://nema.go.ke/wp-content/uploads/2025/02/EPR-AND-WATER-QUALITY-REGULATIONS-L.N._176-177_.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Mauritius",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "environment.govmu.org",
       "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/22%28i%29.%20GN%20156%20of%202020%20-%20%20Environment%20Protection%20%28Control%20of%20single%20use%20plastic%20products%29%20Regulations%202020.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "environment.govmu.org",
       "href": "https://environment.govmu.org/Documents/Legislations/2025/Environment%20%28Control%20of%20Single%20Use%20of%20Plastic%20Products%29%20%28Amendment%20No.%202%29%20Regulations%202025.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Nigeria",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/nig208747.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "fmino.gov.ng",
       "href": "https://fmino.gov.ng/fg-inaugurates-inter-ministerial-committee-on-ban-of-single-use-plastics/"
      }
     ]
    ],
    [
     [
      {
       "t": "Rwanda",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/rwa201553.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Senegal",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/sen200382.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Seychelles",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gazette.sc",
       "href": "https://www.gazette.sc/sites/default/files/2026-11/SI%2074%202026%20-%20Customs%20Management%20%28Import%20Permit%29%20Regulations%202026.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "South Africa",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gov.za",
       "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43882gon1187.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "circular-energy.org",
       "href": "https://circular-energy.org/epr-fees/"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.za",
       "href": "https://www.gov.za/sites/default/files/gcis_document/202611/55679gon8145.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Uganda",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/uga203454.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Zambia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/zam228997.pdf"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Asia",
     "b": 1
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
       "t": "China",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ndrc.gov.cn",
       "href": "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202007/P020200717330031358767.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "India",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "pib.gov.in",
       "href": "https://pib.gov.in/PressReleasePage.aspx?PRID=1745433"
      },
      {
       "t": " · "
      },
      {
       "t": "egazette.gov.in",
       "href": "https://egazette.gov.in/WriteReadData/2026/271465.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "tnpcb.gov.in",
       "href": "https://tnpcb.gov.in/"
      },
      {
       "t": " · "
      },
      {
       "t": "livelaw.in",
       "href": "https://www.livelaw.in/pdf_upload/2052001129920225-1-474869.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Indonesia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "peraturan.bpk.go.id",
       "href": "https://peraturan.bpk.go.id/Details/312182/permen-lhk-no-75-tahun-2019"
      }
     ]
    ],
    [
     [
      {
       "t": "Japan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "jcpra.or.jp",
       "href": "https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Kazakhstan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "zakon.uchet.kz",
       "href": "https://zakon.uchet.kz/rus/docs/V2200030484"
      }
     ]
    ],
    [
     [
      {
       "t": "Philippines",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/phi233819.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "quezoncity.gov.ph",
       "href": "https://quezoncity.gov.ph/public-notice/sp-2876-s-2019an-ordinance-prohibiting-the-distribution-and-or-use-of-single-use-plastics-disposable-materials-including-cutlery-for-dine-in-purposes-in-all-hotels-and-restaurants-in-quezon-city/"
      }
     ]
    ],
    [
     [
      {
       "t": "Singapore",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "nea.gov.sg",
       "href": "https://www.nea.gov.sg/our-services/waste-management/mandatory-packaging-reporting"
      },
      {
       "t": " · "
      },
      {
       "t": "nea.gov.sg",
       "href": "https://www.nea.gov.sg/media/news/news/index/eight-recommendations-from-citizens-workgroup-on-reducing-excessive-consumption-of-disposables-supported-and-to-be-further-developed"
      }
     ]
    ],
    [
     [
      {
       "t": "South Korea",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "law.go.kr",
       "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=283445&efYd=20260820"
      }
     ]
    ],
    [
     [
      {
       "t": "Sri Lanka",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "documents.gov.lk",
       "href": "https://www.documents.gov.lk/view/extra-gazettes/2023/7/2341-30_E.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Taiwan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gazette.nat.gov.tw",
       "href": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032186/ch07/type3/gov60/num22/Eg.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "orgws.kcg.gov.tw",
       "href": "https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/314/relfile/68414/271695/3f31d6d4-e4be-4dfb-bda3-61a3c3735688.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Thailand",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "onep.go.th",
       "href": "https://www.onep.go.th/?p=64090"
      },
      {
       "t": " · "
      },
      {
       "t": "pcd.go.th",
       "href": "https://www.pcd.go.th/wp-content/uploads/2021/10/pcdnew-2021-10-19_08-59-54_995414.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Vietnam",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "congbaocdn.chinhphu.vn",
       "href": "https://congbaocdn.chinhphu.vn/180507251028987904/2026/4/20/469301-1776647243_v1_1776647876_signed.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "moit.gov.vn",
       "href": "https://moit.gov.vn/bao-ve-moi-truong/sau-nam-2025-khong-luu-hanh-va-su-dung-san-pham-nhua-su-dung-mot-lan-bao-bi-nhua-kho-phan-huy-sinh-hoc-tai-cac-trung-tam.html"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Latin America and the Caribbean",
     "b": 1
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
       "t": "Barbados",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "barbadosparliament.com",
       "href": "https://www.barbadosparliament.com/uploads/document/8dfda40c3ffafeb35aaae98691f50536.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Belize",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/BLZ223187.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Brazil",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "planalto.gov.br",
       "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "legislacao.prefeitura.sp.gov.br",
       "href": "https://legislacao.prefeitura.sp.gov.br/leis/lei-17261-de-13-de-janeiro-de-2020"
      }
     ]
    ],
    [
     [
      {
       "t": "Chile",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "diariooficial.interior.gob.cl",
       "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/09/44594/01/2899831.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "diariooficial.interior.gob.cl",
       "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2021/08/13/43027/01/1993947.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "economiacircular.mma.gob.cl",
       "href": "https://economiacircular.mma.gob.cl/wp-content/uploads/2026/01/Reglamento-PUSU.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Colombia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "minambiente.gov.co",
       "href": "https://www.minambiente.gov.co/wp-content/uploads/2024/07/LEY-2232-DE-07-DE-JULIO-DE-2022.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Costa Rica",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/cos191341.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "binasss.sa.cr",
       "href": "https://www.binasss.sa.cr/opac-ms/media/digitales/Ley%20para%20combatir%20la%20contaminaci%c3%b3n%20por%20pl%c3%a1stico%20y%20proteger%20el%20ambiente.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Dominican Republic",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "dgii.gov.do",
       "href": "https://dgii.gov.do/legislacion/leyesTributarias/Documents/Leyes%20de%20Instituciones%20y%20Fondos%20de%20Terceros/98-25.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Ecuador",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/ecu200078.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Jamaica",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "nepa.gov.jm",
       "href": "https://www.nepa.gov.jm/sites/default/files/2025-01/Distribution_and_Use_of_Single_Use_Plastic_Food_Containers_Ended.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Panama",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "miambiente.gob.pa",
       "href": "https://miambiente.gob.pa/miambiente-prohibe-el-uso-de-plasticos-y-foam-en-las-areas-protegidas-del-pais-a-partir-de-enero-de-2026/"
      }
     ]
    ],
    [
     [
      {
       "t": "Peru",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/per189664.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Trinidad and Tobago",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gottbs.com",
       "href": "https://gottbs.com/product/ttcs-92023-biodegradable-materials-food-contact-single-use-products-for-composting-in-municipal-or-industrial-facilities-compulsory-requirements/"
      }
     ]
    ],
    [
     [
      {
       "t": "Uruguay",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "impo.com.uy",
       "href": "https://www.impo.com.uy/bases/resoluciones-ma/SN20210506001-2021"
      },
      {
       "t": " · "
      },
      {
       "t": "impo.com.uy",
       "href": "https://www.impo.com.uy/bases/resoluciones-ma/SN20210506002-2021"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Oceania",
     "b": 1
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
       "t": "Australia (federal)",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.gov.au",
       "href": "https://legislation.gov.au/F2011L02093/asmade/2005-07-15/text/original/pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Australian Capital Territory",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.act.gov.au",
       "href": "https://www.legislation.act.gov.au/DownloadFile/a/2021-4/current/PDF/2021-4.PDF"
      }
     ]
    ],
    [
     [
      {
       "t": "Fiji",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/fij204235.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "New South Wales",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.nsw.gov.au",
       "href": "https://legislation.nsw.gov.au/view/html/inforce/current/act-2021-031/lh"
      },
      {
       "t": " · "
      },
      {
       "t": "epa.nsw.gov.au",
       "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/plastics-plan-20"
      }
     ]
    ],
    [
     [
      {
       "t": "New Zealand",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.govt.nz",
       "href": "https://www.legislation.govt.nz/regulation/public/2022/0068/latest/whole.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Northern Territory",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "darwin.nt.gov.au",
       "href": "https://www.darwin.nt.gov.au/plasticwise"
      }
     ]
    ],
    [
     [
      {
       "t": "Queensland",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "qld.gov.au",
       "href": "https://www.qld.gov.au/environment/circular-economy-waste-reduction/reduction/plastic-pollution/single-use-plastic-products-ban/banned-items"
      }
     ]
    ],
    [
     [
      {
       "t": "South Australia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.sa.gov.au",
       "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/a/single-use-and-other-plastic-products-waste-avoidance-act-2020/2022.02.28/2020.27.auth.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.sa.gov.au",
       "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/single-use-and-other-plastic-products-waste-avoidance-regulations-2021/current/2021.19.un.rtf"
      },
      {
       "t": " · "
      },
      {
       "t": "replacethewaste.sa.gov.au",
       "href": "https://www.replacethewaste.sa.gov.au/guideline-beverage-containers"
      }
     ]
    ],
    [
     [
      {
       "t": "Tasmania",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ablis.business.gov.au",
       "href": "https://ablis.business.gov.au/service/tas/single-use-plastics/41747"
      }
     ]
    ],
    [
     [
      {
       "t": "Vanuatu",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "environment.gov.vu",
       "href": "https://environment.gov.vu/images/PO/posters/Plastic_bann_Posters.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "environment.gov.vu",
       "href": "https://environment.gov.vu/images/Environmental.Protection/Official-Gazette-No.-10-of-2018-dated-2-February-2018.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Victoria",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "epa.vic.gov.au",
       "href": "https://www.epa.vic.gov.au/single-use-plastics"
      }
     ]
    ],
    [
     [
      {
       "t": "Western Australia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "wa.gov.au",
       "href": "https://www.wa.gov.au/government/media-statements/McGowan%20Labor%20Government/Single-use-plastic-cups-for-cold-drinks-banned-from-today-20221001"
      },
      {
       "t": " · "
      },
      {
       "t": "wa.gov.au",
       "href": "https://wa.gov.au/system/files/2024-12/plan-for-plastics-faq-december-2024.pdf"
      }
     ]
    ]
   ]
  }
 ]
};
