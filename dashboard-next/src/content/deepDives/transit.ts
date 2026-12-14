// The transit packaging deep dive (pallets, drums and stretch film), first written Dec 9, 2026, verified and
// reorganized by region on Dec 14, 2026 with every jurisdiction checked, plus who businesses join or pay for B2B
// packaging and end-of-life rules. Written from tmp/deep_dive/transit2/transit_v2.md (built by
// tmp/deep_dive/builders/transit_v2.py); figures are drawn by components/deepDive/figures.
// Inline runs: t = text, b = bold, href = link.
import type { DeepDive } from './types';
import { TRANSIT_META } from './meta';

export const TRANSIT: DeepDive = {
 ...TRANSIT_META,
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
     "t": "In Europe, pallets, drums and stretch film are moving from a cheap per-tonne fee to a reuse mandate. From Jan 1, 2030, at least 40% of transit packaging used in the EU must be reusable, and 100% for moves inside one company or one country. In most of North America, laws still exempt this packaging because it never reaches a household. The rules are set out region by region below."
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
       "t": "Reuse is the 2030 rule.",
       "b": 1
      },
      {
       "t": " PPWR Art. 29 covers pallets, IBCs, drums, crates and pallet wrap. Pallet wrap and straps are exempt only from the 100% rules. Dangerous-goods drums and IBCs are fully exempt."
      }
     ]
    ],
    [
     [
      {
       "t": "France starts charging on Jan 1, 2027.",
       "b": 1
      },
      {
       "t": " Its new EPR for professional packaging charges about €8–9 per tonne for wood and €259–282 per tonne for plastic. Pallet poolers have their own approved systems."
      }
     ]
    ],
    [
     [
      {
       "t": "Germany adds a gate on Jan 1, 2028.",
       "b": 1
      },
      {
       "t": " Take-back and ZSVR registration already apply. From 2028, suppliers also need ZSVR authorization (a deposit and a levy) unless they delegate to a PRO."
      }
     ]
    ],
    [
     [
      {
       "t": "Film is the expensive part.",
       "b": 1
      },
      {
       "t": " Spain taxes non-recycled plastic at €0.45/kg, film on imported pallets included. Most EU schemes charge 3 to 30 times as much for film as for wood. Recycled content of 35% is due in 2030, and India (10%) and Brazil (22%) already require it."
      }
     ]
    ],
    [
     [
      {
       "t": "The UK charges recycling evidence, not fees.",
       "b": 1
      },
      {
       "t": " B2B transit packaging counts toward PRN obligations but pays no disposal fee. Pallet wrap on imported goods is exempt from the Plastic Packaging Tax."
      }
     ]
    ],
    [
     [
      {
       "t": "US coverage splits by state.",
       "b": 1
      },
      {
       "t": " California covers tertiary packaging. Oregon and Minnesota cover it with exemptions, including rigid pallets in Oregon. Colorado, Washington, Maryland and Ontario exclude B2B packaging."
      }
     ]
    ]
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
     "t": "We checked 200 jurisdictions: countries, US states, Canadian provinces, Australian states and the EU. A row counts as \"in part\" when a rule reaches only some transit packaging (plastic film only, one material, or a law that exempts pallets or B2B flows)."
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
         "t": "3"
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
         "t": "42"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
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
         "t": "0"
        }
       ]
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
         "t": "28"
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
         "t": "0"
        }
       ]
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
         "t": "0"
        }
       ]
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
         "t": "1"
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
         "t": "6"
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
         "t": "Africa"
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
         "t": "12"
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
         "t": "0"
        }
       ]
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
         "t": "0"
        }
       ]
      ],
      [
       [
        {
         "t": "11"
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
         "t": "3"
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
         "t": "12"
        }
       ]
      ],
      [
       [
        {
         "t": "0"
        }
       ]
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
         "t": "0"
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
         "t": "54",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "51",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "93",
         "b": 1
        }
       ]
      ],
      [
       [
        {
         "t": "2",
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
   "text": "What counts"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Transit packaging is the outer layer that moves goods between businesses: the pallet, the drum or IBC, and the film that holds a load together. Most packaging laws name it in one of three ways, and the choice decides who pays."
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
       "t": "EU and member states:",
       "b": 1
      },
      {
       "t": " PPWR calls it transport packaging, \"conceived so as to facilitate the handling and transport of one or more sales units… but which excludes road, rail, ship and air containers\" ("
      },
      {
       "t": "Art. 3(1)(7)",
       "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202500040"
      },
      {
       "t": "). Recital 10 equates it with tertiary packaging. National schemes often say commercial and industrial (Spain), professional (France) or Transportverpackung (Germany)."
      }
     ]
    ],
    [
     [
      {
       "t": "UK:",
       "b": 1
      },
      {
       "t": " pEPR calls it tertiary packaging (reg 7(1)(c)). Tertiary packaging on goods sent to a consumer is shipment packaging and counts as household packaging ("
      },
      {
       "t": "SI 2024/1332 regs 7–8",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/regulation/8"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "US states:",
       "b": 1
      },
      {
       "t": " the laws rarely define it. They carve it out through exemptions for industrial, wholesale or non-consumer packaging (see Who pays)."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "PPWR's design-for-recycling categories name each product, so the EU text is the best map of which material rules apply to which item ("
    },
    {
     "t": "Annex II, Table 1",
     "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202500040"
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
         "t": "Product"
        }
       ]
      ],
      [
       [
        {
         "t": "Common materials"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR Annex II category"
        }
       ]
      ],
      [
       [
        {
         "t": "Typical life"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pallets"
        }
       ]
      ],
      [
       [
        {
         "t": "Wood"
        }
       ]
      ],
      [
       [
        {
         "t": "20: wood (\"pallets, boxes, crates\")"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-trip or pooled"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pallets"
        }
       ]
      ],
      [
       [
        {
         "t": "HDPE, PP"
        }
       ]
      ],
      [
       [
        {
         "t": "14: HDPE/PP rigid (\"crates and pallets\")"
        }
       ]
      ],
      [
       [
        {
         "t": "Reusable"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Drums"
        }
       ]
      ],
      [
       [
        {
         "t": "Steel"
        }
       ]
      ],
      [
       [
        {
         "t": "4: steel (\"drums\")"
        }
       ]
      ],
      [
       [
        {
         "t": "Reconditioned for reuse"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Drums, IBCs"
        }
       ]
      ],
      [
       [
        {
         "t": "HDPE (IBC with steel cage)"
        }
       ]
      ],
      [
       [
        {
         "t": "17: other rigid plastics (\"intermediate bulk containers, drums\"), or 10: PE rigid"
        }
       ]
      ],
      [
       [
        {
         "t": "Reused, capped at 5 years for dangerous goods"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Fiber drums"
        }
       ]
      ],
      [
       [
        {
         "t": "Paperboard"
        }
       ]
      ],
      [
       [
        {
         "t": "2 or 3: paper (not named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Mostly single-trip"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Flexible IBCs (bulk bags)"
        }
       ]
      ],
      [
       [
        {
         "t": "Woven PP"
        }
       ]
      ],
      [
       [
        {
         "t": "18: other flexible plastics"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-trip or reused"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Stretch and shrink film, straps"
        }
       ]
      ],
      [
       [
        {
         "t": "LLDPE, PP, PET straps"
        }
       ]
      ],
      [
       [
        {
         "t": "11: PE flexible (\"films\") or 18 (\"stretch films\")"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use"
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
     "t": "The dividing line that matters most is reuse. A reusable pallet or drum is usually reported once, on first supply, and then circulates fee-free. A single-trip pallet and every meter of stretch film pay again on each shipment."
    }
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
     "t": "In Europe, the business that first ships goods on a pallet or in a drum usually pays for that packaging. In North America it usually doesn't, because most US state and Canadian provincial laws cover only packaging that reaches households. PPWR requires every member state's EPR to cover all packaging, commercial and industrial included ("
    },
    {
     "t": "Art. 45(1)",
     "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202500040"
    },
    {
     "t": "). Member states that already run separate household and commercial schemes may keep them (Art. 43(3))."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each region opens with how its main laws treat transit packaging, then lists every jurisdiction checked. \"Reaches transit packaging\" says whether a rule covers pallets, drums or film; \"What applies\" names the rules by type; \"Next dated step\" is the next date a rule sets; \"Source\" links the law or official page behind the row. Reuse targets, fees and recycled-content rules are compared side by side after the regions."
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
     "t": "Most US packaging laws stop at the household. California's SB 54 is the exception: it covers tertiary packaging, and the Circular Action Alliance's 2027 schedule has lines for film, wood and steel. Oregon covers transit packaging except rigid pallets, Minnesota covers it but exempts producer-to-producer material, and Maine covers it narrowly. Colorado, Washington and Maryland exclude B2B packaging. Elsewhere the rules are disposal and separation duties: Massachusetts, North Carolina and Vermont keep wood or wooden pallets out of landfill, Rhode Island makes businesses separate wood waste including pallets, Wisconsin bans landfilling corrugated and foam packaging, and New Jersey bans polystyrene loose fill."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "California (SB 54)"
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
         "t": "Packaging includes \"transport packaging or tertiary packaging.\" The brand owner is the producer; a wholesaler that adds pallet wrap is producer of that wrap. Excluded: plastic containers for DOT hazmat, OSHA hazardous products, reusable packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "14 CCR §18980.2",
         "href": "https://www2.calrecycle.ca.gov/Docs/Web/138757"
        },
        {
         "t": "; "
        },
        {
         "t": "PRC §42041",
         "href": "https://codes.findlaw.com/ca/public-resources-code/prc-sect-42041/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oregon (SB 582)"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly"
        }
       ]
      ],
      [
       [
        {
         "t": "Covers \"materials used in storage, shipping or moving\" but excludes rigid pallets, and pallet wrap added by someone other than the producer"
        }
       ]
      ],
      [
       [
        {
         "t": "ORS 459A.863(6)",
         "href": "https://oregon.public.law/statutes/ors_459A.863"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Minnesota (HF 3911)"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging expressly includes \"pallets… strapping.\" Exempts producer-to-producer B2B material that never reaches a consumer"
        }
       ]
      ],
      [
       [
        {
         "t": "Minn. Stat. 115A.03 subd. 22b",
         "href": "https://www.revisor.mn.gov/statutes/cite/115A.03"
        },
        {
         "t": "; "
        },
        {
         "t": "115A.1441",
         "href": "https://www.revisor.mn.gov/statutes/cite/115A.1441"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Maine (LD 1541)"
        }
       ]
      ],
      [
       [
        {
         "t": "Narrowly"
        }
       ]
      ],
      [
       [
        {
         "t": "Consumers include commercial businesses using municipal waste service, but packaging used solely to ship to non-consumers is excluded"
        }
       ]
      ],
      [
       [
        {
         "t": "38 MRSA §2146",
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
         "t": "Colorado (HB22-1355)"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
      ],
      [
       [
        {
         "t": "Excludes packaging \"used solely in transportation or distribution to nonconsumers\" and B2B packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "C.R.S. 25-17-703",
         "href": "https://codes.findlaw.com/co/title-25-health/co-rev-st-sect-25-17-703/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Washington (SB 5284)"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging means material supplied \"to the consumer for personal, noncommercial use\""
        }
       ]
      ],
      [
       [
        {
         "t": "SB 5284 session law",
         "href": "https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/Senate/5284-S2.SL.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Maryland (SB 901)"
        }
       ]
      ],
      [
       [
        {
         "t": "No (definition text to confirm)"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging supplied \"to the consumer for personal, noncommercial use\""
        }
       ]
      ],
      [
       [
        {
         "t": "Ch. 431, 2025",
         "href": "https://mgaleg.maryland.gov/2025RS/Chapters_noln/CH_431_sb0901e.pdf"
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
         "t": "Reaches transit packaging"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SB 54 Plastic Pollution Prevention and Packaging Producer…; CAA California 2027 fee (4 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: producers must participate in the approved PRO plan"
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
         "t": "Maine"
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
         "t": "Massachusetts"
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
         "t": "Disposal ban:",
         "b": 1
        },
        {
         "t": " MassDEP waste disposal ban: clean wood"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "law.cornell.edu",
         "href": "https://www.law.cornell.edu/regulations/massachusetts/310-CMR-19-017"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging Waste and Cost Reduction Act"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 1, 2029: PRO begins funding 50% of covered recycling costs"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/115A.03"
        }
       ]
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on polystyrene loose-fill packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": "Disposal ban:",
         "b": 1
        },
        {
         "t": " Landfill ban on wooden pallets"
        }
       ]
      ],
      [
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA Oregon 2027 fee (4 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 rates apply; first invoice January"
        }
       ]
      ],
      [
       [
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
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Commercial separation of wood waste, pallets included"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "rules.sos.ri.gov",
         "href": "https://rules.sos.ri.gov/Regulations/part/250-140-20-1"
        }
       ]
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
         "t": "Disposal ban:",
         "b": 1
        },
        {
         "t": " Vermont landfill disposal ban on wood waste"
        }
       ]
      ],
      [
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
         "href": "https://legislature.vermont.gov/statutes/section/10/159/06621a"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Wisconsin"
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
         "t": "Disposal ban:",
         "b": 1
        },
        {
         "t": " Landfill and incineration ban on corrugated and foam polystyrene…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "docs.legis.wisconsin.gov",
         "href": "https://docs.legis.wisconsin.gov/statutes/statutes/287/ii/07/4"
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
     "t": "No rule on transit packaging found: Alabama, Alaska, Arizona, Arkansas, Colorado, Connecticut, Delaware, District of Columbia, Florida, Georgia, Hawaii, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Maryland, Michigan, Mississippi, Missouri, Montana, Nebraska, Nevada, New Hampshire, New Mexico, New York, North Dakota, Ohio, Oklahoma, Pennsylvania, South Carolina, South Dakota, Tennessee, Texas, United States (federal), Utah, Virginia, Washington, West Virginia, Wyoming."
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
     "t": "Canadian packaging programs are provincial and mostly residential. Ontario and British Columbia leave industrial, commercial and institutional packaging out. Québec's curbside system takes in businesses from Jul 7, 2027 and industry from Jul 7, 2030, but excludes pallets. Prince Edward Island's agricultural-plastics program covers bulk liquid containers of 23 L and over. Federally, tertiary packaging is only reported to the Plastics Registry. Mexico has no federal producer fee yet: its Circular Economy Law does nothing until regulations are issued, but large generators must file waste management plans that list wood pallets and stretch film."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "Ontario"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
      ],
      [
       [
        {
         "t": "Obligations attach only to packaging supplied to consumers for household use"
        }
       ]
      ],
      [
       [
        {
         "t": "O. Reg. 391/21",
         "href": "https://www.ontario.ca/laws/docs/210391_e.doc"
        }
       ]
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
         "t": "Film yes, pallets no"
        }
       ]
      ],
      [
       [
        {
         "t": "Curbside EPR reaches businesses by Jul 7, 2027 and industry by Jul 7, 2030, but excludes pallets"
        }
       ]
      ],
      [
       [
        {
         "t": "Q-2, r. 46.01",
         "href": "https://www.legisquebec.gouv.qc.ca/en/document/cr/Q-2,%20r.%2046.01"
        }
       ]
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
         "t": "No"
        }
       ]
      ],
      [
       [
        {
         "t": "Program update will not include industrial, commercial and institutional packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "UBCM",
         "href": "https://www.ubcm.ca/node/88375"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Canada federal"
        }
       ]
      ],
      [
       [
        {
         "t": "Report only"
        }
       ]
      ],
      [
       [
        {
         "t": "Federal Plastics Registry: tertiary packaging is reported, likely as \"other packaging\""
        }
       ]
      ],
      [
       [
        {
         "t": "Canada Gazette I, Apr 20, 2024",
         "href": "https://gazette.gc.ca/rp-pr/p1/2024/2024-04-20/html/notice-avis-eng.html"
        }
       ]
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
         "t": "Management plan only"
        }
       ]
      ],
      [
       [
        {
         "t": "Large generators (over 10 t a year) need a waste management plan; wood pallets and stretch film are listed"
        }
       ]
      ],
      [
       [
        {
         "t": "NOM-161-SEMARNAT-2011",
         "href": "https://dof.gob.mx/normasOficiales/5029/semarnat11_C/semarnat11_C.html"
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
         "t": "Reaches transit packaging"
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
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Federal Plastics Registry"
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
         "t": "gazette.gc.ca",
         "href": "https://gazette.gc.ca/rp-pr/p1/2024/2024-04-20/html/notice-avis-eng.html"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Ley General de Economía Circular · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " NOM-161-SEMARNAT-2011; Tabasco: management plans for pallets and stretch film"
        }
       ]
      ],
      [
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
         "t": "Prince Edward Island"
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
         "t": " Agricultural plastics stewardship, incl. bulk liquid containers of…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "princeedwardisland.ca",
         "href": "https://www.princeedwardisland.ca/sites/default/files/legislation/e09-10-environmental_protection_act_materials_stewardship_and_recycling_regulations.pdf"
        }
       ]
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
         "t": "In part"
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
         "t": " ÉEQ ICI declaration, phase 1"
        }
       ]
      ],
      [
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
         "href": "https://www.eeq.ca/assets/pdf/Guide-ICI_2026_01_VF.pdf"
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
     "t": "No rule on transit packaging found: Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Saskatchewan."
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
     "t": "Two EU rules reach every member. PPWR requires each state's producer responsibility to cover all packaging, commercial and industrial included, and from Jan 1, 2030 sets the transport-packaging reuse targets (see Reuse targets). How a business pays differs by state. France, Belgium, the Netherlands, Austria and Spain run separate commercial tariffs or schemes; Germany keeps transport packaging out of the household systems with a take-back duty and ZSVR authorization from Jan 1, 2028; Italy's CONAI charges pallets on a reduced base; Hungary collects a state fee; Latvia and Estonia tax packaging; Poland charges only when recycling targets are missed, with EPR reform pending."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "Yes, from Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "New EPR for professional packaging (EPRO), which names pallets, drums and crates. PROs: Citeo Pro, Léko Pro, Twiice. Pallet poolers can run approved individual systems instead. Start was moved from Jul 1, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Décret 2025-1081",
         "href": "https://aida.ineris.fr/reglementation/decret-ndeg-2025-1081-171125-relatif-emballages-ainsi-quaux-dechets-demballages"
        },
        {
         "t": "; "
        },
        {
         "t": "start-date arrêté",
         "href": "https://aida.ineris.fr/node/46799"
        }
       ]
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
         "t": "No PRO fee; take-back duty"
        }
       ]
      ],
      [
       [
        {
         "t": "Transport packaging stays outside the household systems. Suppliers must take it back free and have it reused or recycled, keep a record by May 15 each year, and register with ZSVR. From Jan 1, 2028 they also need ZSVR authorization (a security deposit and a §51 levy, amount not yet set) unless they delegate to a PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "VerpackDG §§6, 19, 39, 68",
         "href": "https://www.gesetze-im-internet.de/verpackdg/VerpackDG.pdf"
        }
       ]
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
         "t": "CONAI's environmental contribution (CAC) applies to all packaging, B2B included, with reduced bases for used and pooled pallets"
        }
       ]
      ],
      [
       [
        {
         "t": "CONAI (see Fees)"
        }
       ]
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
         "t": "Yes, since Jan 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Commercial and industrial EPR through collective systems: Envalora, Cartón Circular, GENCI, Implica, Procircular, Ecoembes Comercial"
        }
       ]
      ],
      [
       [
        {
         "t": "RD 1055/2022",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
        },
        {
         "t": "; "
        },
        {
         "t": "MITECO 2025 shares",
         "href": "https://www.miteco.gob.es/content/dam/miteco/es/calidad-y-evaluacion-ambiental/sgecocir/envases/report_RESOLUCION%20CUOTAS%20SRAP%20ENVASES_MATERIALES_2025.pdf"
        }
       ]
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
         "t": "Valipac handles industrial packaging \"such as pallets and stretch film.\" Reusable packaging pays €0. A new regulator, EPRiBEL, adds a regional tax and registration fee from 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Valipac",
         "href": "https://www.valipac.be/vous-netes-pas-client/"
        }
       ]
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
         "t": "Film yes, logistics items no"
        }
       ]
      ],
      [
       [
        {
         "t": "Verpact exempts pallets, IBCs, drums of 20 L or more, roll cages and big bags from fees; single-use ones must still be declared. Stretch film pays"
        }
       ]
      ],
      [
       [
        {
         "t": "Verpact policy 2026 §3.1.3",
         "href": "https://www.verpact.nl/sites/default/files/2026-01/Beleid%202026_concept.pdf"
        }
       ]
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
         "t": "ARA commercial tariff. Pallets, strapping and tape are presumed about 92% commercial and 8% household"
        }
       ]
      ],
      [
       [
        {
         "t": "BGBl. II 18/2026",
         "href": "https://ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_II_18/BGBLA_2026_II_18.pdf"
        }
       ]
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
         "t": "Only on a recycling shortfall"
        }
       ]
      ],
      [
       [
        {
         "t": "Product fee applies to transport packaging if recycling targets are missed. Draft law UC100 replaces it with EPR from Jan 1, 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "Dz.U. 2025 poz. 988",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/988/text.pdf"
        },
        {
         "t": "; "
        },
        {
         "t": "UC100",
         "href": "https://www.gov.pl/web/premier/projekt-ustawy-o-opakowaniach-i-odpadach-opakowaniowych"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Czech Republic"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes; reusable pays 0"
        }
       ]
      ],
      [
       [
        {
         "t": "EKO-KOM's transport and industrial tariff"
        }
       ]
      ],
      [
       [
        {
         "t": "EKO-KOM 2026",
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
         "t": "Repak membership fees by material"
        }
       ]
      ],
      [
       [
        {
         "t": "Repak 2026",
         "href": "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_2026_Fees_Sheet.pdf"
        }
       ]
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
         "t": "Yes, since Oct 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use commercial packaging through collective schemes such as VANA. Reusable packaging is registered once; the producer takes it back when it becomes waste"
        }
       ]
      ],
      [
       [
        {
         "t": "BEK 851/2026, in force Oct 15, 2026, replacing "
        },
        {
         "t": "BEK 1146/2025",
         "href": "https://www.retsinformation.dk/eli/lta/2025/1146/pdf"
        }
       ]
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
         "t": "Yes, from Aug 12, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "NPA's \"other than private use\" tariff, with lower rates for wood and plastic in reuse systems"
        }
       ]
      ],
      [
       [
        {
         "t": "NPA 2026–2027",
         "href": "https://admin.npa.se/wp-content/uploads/2026/12/Forpackningsavgifter-2026-och-2027-version-20261130-01-SWE.pdf"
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
         "t": "Reaches transit packaging"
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
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " PPWR transport-packaging reuse targets; PPWR 100% reuse for intra-company and same-member-state flows · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " PPWR recycled-content minimum, other plastic packaging · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " PPWR harmonised material labelling · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Delegated Decision exempting pallet wrap and straps from the 100%…"
        }
       ]
      ],
      [
       [
        {
         "t": "Aug 12, 2028: labelling obligation applies"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
        },
        {
         "t": " · "
        },
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/dec_del/2026/429/oj/eng"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ARA commercial packaging tariff · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Packaging Classification Ordinance amendment"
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
         "href": "https://www.ris.bka.gv.at/"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Valipac industrial packaging tariff"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: new 2027 tariff applies"
        }
       ]
      ],
      [
       [
        {
         "t": "valipac.be",
         "href": "https://www.valipac.be/vous-netes-pas-client/"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR: recovery organisation or product fee; Draft amendment lowering product-fee rates (proposed)"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/bul174972.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "strategy.bg",
         "href": "https://strategy.bg/bg/public-consultations/12303"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Waste management fee on packaging, paid to the Fund; Fund decision on unit fees and eco-modulation (proposed)"
        }
       ]
      ],
      [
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
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2024_11_137_2258.html"
        },
        {
         "t": " · "
        },
        {
         "t": "fzoeu.hr",
         "href": "https://www.fzoeu.hr/UserDocsImages/Javna-Nabava2025/Odluka%20o%20naknadi%20gospodarenja%20otpadnom%20ambala%C5%BEom%20.pdf"
        }
       ]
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
         "t": " Green Dot Cyprus fees for commercial/industrial packaging"
        }
       ]
      ],
      [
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
         "href": "https://greendot.com.cy/packaging-definition-and-fees/packaging-fees/"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EKO-KOM group and transport one-way packaging tariff"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 2026 price list ends; no 2027 list published yet"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Bekendtgørelse om supplerende bestemmelser til forordning om…; Closed-loop derogation for plastic crates and plastic pallets; VANA commercial packaging base prices; Dansk Producentansvar annual administration fee, packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Tax on soft-PVC food-packaging film"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: second allocation period for commercial packaging waste payment obligations starts; DPA…"
        }
       ]
      ],
      [
       [
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2026/851"
        },
        {
         "t": " · "
        },
        {
         "t": "vana.dk",
         "href": "https://www.vana.dk/en/membership/prices/vanas-base-prices/"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ETO service fees 2026, group and transport packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Packaging excise duty"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Suomen Pakkaustuottajat Oy recycling fees 2026, business packaging; SPT recycling fees 2027 · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Ban on plastic loose fill for transport protection"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 schedule: business plastic A 0.0750, B 0.1450, C 0.2800; wood A 0.0018, B 0.0023…"
        }
       ]
      ],
      [
       [
        {
         "t": "rinkiin.fi",
         "href": "https://rinkiin.fi/app/uploads/2026/09/2026-Hinnasto-SPT.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "rinkiin.fi",
         "href": "https://rinkiin.fi/app/uploads/2026/10/FI-2027-Hinnasto-SPT.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Professional packaging EPR"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: EPR contributions for professional packaging start"
        }
       ]
      ],
      [
       [
        {
         "t": "twiice.org",
         "href": "https://www.twiice.org/calculatrice/"
        }
       ]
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
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Take-back duty for transport and commercial packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: ZSVR authorization needed for transport packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/verpackdg/VerpackDG.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR via collective systems"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Extended producer responsibility fee on packaging, paid to MOHU"
        }
       ]
      ],
      [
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
         "t": " Repak membership fee, wood"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 2026 fee year ends"
        }
       ]
      ],
      [
       [
        {
         "t": "repak.ie",
         "href": "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_2026_Fees_Sheet.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CONAI environmental contribution, plastic; CONAI environmental contribution, wood and steel · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic tax on single-use plastic articles"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: CONAI has announced wood and glass rate changes from this date"
        }
       ]
      ],
      [
       [
        {
         "t": "conai.org",
         "href": "https://www.conai.org/news-e-press/imballaggi-in-plastica-definiti-i-nuovi-valori-del-contributo-ambientale-conai/"
        },
        {
         "t": " · "
        },
        {
         "t": "conai.org",
         "href": "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
        }
       ]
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
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Natural resources tax on packaging"
        }
       ]
      ],
      [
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
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR incl. transport packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Pollution tax on packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "e-seimas.lrs.lt",
         "href": "https://e-seimas.lrs.lt/rs/legalact/TAD/TAIS.150891/format/MSO2010_DOCX/"
        },
        {
         "t": " · "
        },
        {
         "t": "e-seimas.lrs.lt",
         "href": "https://e-seimas.lrs.lt/rs/actualedition/3e40b9c2bace11ea9a12d0dada3ca61b/FrLyRAzClt/format/ISO_PDF/"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging law: industrial and commercial packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "guichet.public.lu",
         "href": "https://guichet.public.lu/fr/entreprises/urbanisme-environnement/dechets-subst-dangereuses/recyclage-valorisation-dechets/dechets-emballage.html"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging waste regulations"
        }
       ]
      ],
      [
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
         "href": "https://legislation.mt/getpdf/676e59e30dba9f095076baa3"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR, Verpact B2B packers' tariff"
        }
       ]
      ],
      [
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
         "href": "https://www.verpact.nl/sites/default/files/2026-01/Beleid%202026_concept.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Product fee on missed packaging recycling targets; EPR reform of the packaging act (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 12, 2027: TRIS standstill ends; adoption can proceed"
        }
       ]
      ],
      [
       [
        {
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/988/text.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "technical-regulation-information-system.ec.europa.eu",
         "href": "https://technical-regulation-information-system.ec.europa.eu/"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " UNILEX: non-household packaging EPR"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/por215351.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "mmediu.ro",
         "href": "https://mmediu.ro/app/webroot/uploads/files/2015-06-02_Lege_ambalaje.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR"
        }
       ]
      ],
      [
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
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Decree on packaging and packaging waste"
        }
       ]
      ],
      [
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
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Commercial and industrial packaging EPR · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Special tax on non-reusable plastic packaging · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Reusable commercial and industrial packaging target"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Envalora 2027 tariff applies"
        }
       ]
      ],
      [
       [
        {
         "t": "envalora.es",
         "href": "https://envalora.es/wp-content/uploads/2026/10/Envalora-Tarifas-RAP-2027.pdf"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging producer responsibility, NPA non-household fees"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 fees apply"
        }
       ]
      ],
      [
       [
        {
         "t": "admin.npa.se",
         "href": "https://admin.npa.se/wp-content/uploads/2026/12/Forpackningsavgifter-2026-och-2027-version-20261130-01-SWE.pdf"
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
     "t": "The UK charges B2B transit packaging only through recycling evidence (PRNs), with no disposal fee, and its Plastic Packaging Tax exempts pallet wrap on imported goods. Norway requires producers of pallets, drums and crates to join a wood-packaging scheme, and Iceland charges a recycling fee on transport packaging and wooden pallets. Türkiye charges a per-kilo recovery share (GEKAP) on wood, plastic and metal packaging. Russia's eco-fee covers wooden packaging, steel drums and stretch film, and Belarus charges for packaging-waste collection. Serbia, Bosnia and Herzegovina, North Macedonia, Montenegro and Moldova bring tertiary packaging into their packaging laws."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "All packaging; pallet, drum and crate producers must join a wood-packaging PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Miljødirektoratet",
         "href": "https://www.miljodirektoratet.no/ansvarsomrader/avfall/Returordninger-avfall/emballasje/produsent/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "United Kingdom"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling evidence only"
        }
       ]
      ],
      [
       [
        {
         "t": "Transit packaging on B2B flows is non-household. It counts toward the large producer's PRN/PERN recycling obligation but pays no disposal fee. Tertiary packaging on deliveries to consumers is household \"shipment packaging\" and pays fees from Jan 1, 2026. Pooled pallets are reported once, by the pooler"
        }
       ]
      ],
      [
       [
        {
         "t": "SI 2024/1332 regs 8, 10, 40, 60",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332/regulation/8"
        },
        {
         "t": "; "
        },
        {
         "t": "GOV.UK reporting guide",
         "href": "https://www.gov.uk/guidance/check-what-to-report-for-epr-for-packaging-as-a-large-producer"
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
         "t": "Reaches transit packaging"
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
         "t": "Yes"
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
         "t": " DCM 177/2012 on packaging and packaging waste"
        }
       ]
      ],
      [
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
         "t": " Payment for organising collection of packaging waste, plastic…; Payment for organising collection of packaging waste, plastic film"
        }
       ]
      ],
      [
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
         "t": " FBiH Rulebook on packaging and packaging waste - tertiary packaging…; FBiH Environmental Fund packaging fee - wood; FBiH Environmental Fund packaging fee - plastic; FBiH Environmental Fund packaging fee - metal; 4 more"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: year-only: 2027 target row; after 2027 targets rise 3%/1% a year unless changed"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR: recycling obligations for non-household packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: rate rises to £236.56/t"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Recycling fee on sales and transport packaging; Recycling fee, wooden pallets"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "skatturinn.is",
         "href": "https://www.skatturinn.is/media/annad/Leidbeiningar-Urvinnslugjold-MSA-og-MSR-hugbunadarhus-og-innflytjendur-mai-2026.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Regulation on packaging and packaging waste · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Packaging tax, Law on payment for environmental pollution; Packaging tax, plastic line; Draft Law on environmental payments and taxes (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: planned replacement by the Law on environmental payments and taxes"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mol221178.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mol204743.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Law on Waste Management 2024: packaging EPR · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Law on Waste Management 2024: packaging recovery/recycling targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 20, 2027: Art. 62 applies after 36 months from entry into force; the producer-duty text in 62-…"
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
         "t": " Law on Management of Packaging and Packaging Waste - producer…; Pakomak packaging EPR tariff 2026 - wood; Pakomak packaging EPR tariff 2026 - plastic; Pakomak packaging EPR tariff 2026 - other metal; 1 more"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Pakomak published 2027 tariff takes effect"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR: recycling obligations for non-household packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: rate rises to £236.56/t"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging producer responsibility; Grønt Punkt Norge fee, business plastic packaging; Grønt Punkt Norge fee, wood packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030: higher recycling targets apply: wood 30%, plastic 52%, ferrous metal 80%, aluminium 60%"
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-930/KAPITTEL_7"
        },
        {
         "t": " · "
        },
        {
         "t": "grontpunkt.no",
         "href": "https://www.grontpunkt.no/medlemskap/vederlagssatser"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Eco-fee, wooden packaging incl. pallets; Eco-fee, metal packaging incl. steel drums; Eco-fee, LDPE film packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 base rate 3,960 RUB/t applies"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR: recycling obligations for non-household packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: rate rises to £236.56/t"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Law on Packaging and Packaging Waste - producer obligations incl.… · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Serbia packaging fee - wood; Serbia packaging fee - polyethylene; Serbia packaging fee - metal; Serbia packaging fee - general recovery/recycling · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Law on Packaging and Packaging Waste - free take-back of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2029: end of the 2025-2029 Packaging Waste Reduction Plan target period; per-material targets…"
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
         "href": "https://www.paragraf.rs/propisi/zakon-o-naknadama-za-koriscenje-javnih-dobara-1.html"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging Waste Control Regulation · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Recovery Participation Share, wooden packaging; Recovery Participation Share, plastic packaging; Recovery Participation Share, metal packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: overall packaging recycling target is 65% for 2026-2030; wood 30% applies from 2031"
        }
       ]
      ],
      [
       [
        {
         "t": "alomaliye.com",
         "href": "https://www.alomaliye.com/2021/06/26/yeni-ambalaj-atiklarinin-kontrolu-yonetmeligi/"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR: recycling obligations for non-household packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: rate rises to £236.56/t"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR: recycling obligations for non-household packaging · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: rate rises to £236.56/t"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
     "t": "No rule on transit packaging found: Georgia, Switzerland, Ukraine."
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
     "t": "Israel's Packaging Law makes producers and importers fund the recovery of their packaging. Jordan's EPR instructions phase in from 2024 to 2026 and cover transport packaging only in part, with size, volume and weight exclusions. In the Gulf states and Lebanon we found no rule reaching pallets, drums or film, but their legal portals couldn't be searched, so those rows aren't confirmed."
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
         "t": "Reaches transit packaging"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging Law"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "he.wikisource.org",
         "href": "https://he.wikisource.org/wiki/%D7%97%D7%95%D7%A7_%D7%9C%D7%94%D7%A1%D7%93%D7%A8%D7%AA_%D7%94%D7%98%D7%99%D7%A4%D7%95%D7%9C_%D7%91%D7%90%D7%A8%D7%99%D7%96%D7%95%D7%AA"
        }
       ]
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
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/jor212806.pdf"
        }
       ]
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
     "t": "No rule on transit packaging found: Bahrain, Kuwait, Oman, Qatar, Saudi Arabia, United Arab Emirates."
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
     "t": "South Africa's packaging EPR covers tertiary packaging but excludes timber packaging, bulk containers over 1,200 L and shipping containers. Kenya, Zambia, Mozambique, Nigeria, Senegal and Ethiopia have producer responsibility laws that reach plastic packaging, film included. Algeria runs a public take-back system (Eco-Jem), and Morocco and Tunisia tax plastics at the input stage rather than per item. Many African rules are bag and single-use plastic bans, which don't reach transit packaging."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "South Africa"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly"
        }
       ]
      ],
      [
       [
        {
         "t": "Tertiary packaging is covered, but timber packaging and plastic pallets or bulk containers over 1,200 L are excluded. Smaller drums and IBCs stay in"
        }
       ]
      ],
      [
       [
        {
         "t": "GN 1187 (2020)",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43882gon1187.pdf"
        },
        {
         "t": "; "
        },
        {
         "t": "GN 5534 (2024)",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202411/51528gon5534.pdf"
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
         "t": "Reaches transit packaging"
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
         "t": " Système public Eco-Jem · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Décret exécutif n° 02-372 relatif aux déchets d'emballages"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/alg44405.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/alg45916.pdf"
        }
       ]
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
         "t": "Yes"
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
         "t": " Arrêté conjoint réglementant la fabrication, l'importation et la… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Plastic packaging marking"
        }
       ]
      ],
      [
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
         "t": "Ethiopia"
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
         "t": " Plastic producer responsibility"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/eth240593.pdf"
        }
       ]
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
         "t": "Jan 1, 2027: ban takes effect"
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
         "t": " Sustainable Waste Management Regulations, 2024 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Environmental Management and Co-ordination Regulations, 2024"
        }
       ]
      ],
      [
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
        },
        {
         "t": " · "
        },
        {
         "t": "nema.go.ke",
         "href": "https://nema.go.ke/wp-content/uploads/2025/02/AIR-QUALITY-AND-PLASTICS-LN-180-181_.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Malawi"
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
         "t": " Environment Management Regulations 2015"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/mlw247545.pdf"
        }
       ]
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
         "t": "finances.gov.ma",
         "href": "https://www.finances.gov.ma/Publication/db/2012/1043_np_fr.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Regulamento sobre a Gestão e Responsabilidade Alargada do Produtor e… · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Taxa Ambiental sobre Embalagem - diploma ministerial on calculation…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "vda.pt",
         "href": "https://www.vda.pt/xms/files/v1/Newsletters/2018/Flash_VdA_MZ_New_Regulation_on_the_Extended_Responsability.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "clubofmozambique.com",
         "href": "https://clubofmozambique.com/news/mozambique-to-charge-environmental-levy-on-packaging-meet-the-tae-278790/"
        }
       ]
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
        }
       ]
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
         "t": " Environmental levy on imported goods packaged in plastic · "
        },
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
         "t": " Responsabilité élargie des producteurs - produits plastiques · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Recycled-content objectives"
        }
       ]
      ],
      [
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
         "t": "Tunisia"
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
         "t": " Taxe pour la protection de l'environnement"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "kpmg.com",
         "href": "https://kpmg.com/tn/fr/insights/circulaires-fiscales/lactualisation-du-regime-de-la-taxe-pour-la-protection-de-lenvironnement.html"
        }
       ]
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
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Plastics producer duties and EPR, s.98; Waste Regs 2020 regs 35, 39) · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " National Environment Act 2019, s.76 and Schedule 9"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/uga192395.pdf"
        },
        {
         "t": " · "
        },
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Environmental Management Regulations, 2018"
        }
       ]
      ],
      [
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Environmental Management Regulations, 2010"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/zim171720.pdf"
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
     "t": "No rule on transit packaging found: Botswana, Côte d'Ivoire, Egypt, Mauritius, Namibia, Seychelles, Tanzania."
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
     "t": "India's plastic packaging EPR is the broadest rule in Asia for transit packaging. It covers stretch film and plastic drums and IBCs, including on imported goods, and sets recycled-content and reuse quotas. Vietnam and the Philippines have packaging EPR laws: in Vietnam producers recycle or pay a state fund, and in the Philippines they register PROs with the environment agency. Kazakhstan charges a producer fee and bans some waste from landfill. Japan puts duties on businesses that throw away plastic, not on packaging producers; Korea and China regulate parcel packaging only. Pakistan's capital territory requires pallet wrap to be oxo-biodegradable."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "India"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic only, yes"
        }
       ]
      ],
      [
       [
        {
         "t": "PWM Rules EPR covers producers, brand owners and importers of plastic packaging, including packaging on imported goods, with no consumer-only limit. Stretch film is Category II; plastic drums and IBCs are Category I. Steel and fiber drums are out"
        }
       ]
      ],
      [
       [
        {
         "t": "G.S.R. 133(E), 2022",
         "href": "https://www.greentribunal.gov.in/sites/default/files/news_updates/2222_0.pdf"
        },
        {
         "t": "; "
        },
        {
         "t": "G.S.R. 237(E), Mar 31, 2026",
         "href": "https://nsearchives.nseindia.com/corporate/GANECOS_01042026102102_intimation_moef_notification.pdf"
        }
       ]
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
         "t": "No EPR fee; waste-emitter duties"
        }
       ]
      ],
      [
       [
        {
         "t": "The Containers and Packaging Recycling Act covers only packaging discarded by households. The Plastic Resource Circulation Act puts duties on businesses that emit plastic waste, such as distribution centers discarding film. Emitters of 250 t or more can be ordered to act and fined up to ¥500,000"
        }
       ]
      ],
      [
       [
        {
         "t": "JCPRA",
         "href": "https://www.jcpra.or.jp/law/duty/chart.html"
        },
        {
         "t": "; "
        },
        {
         "t": "Law No. 60 of 2021",
         "href": "https://laws.e-gov.go.jp/api/1/lawdata/503AC0000000060"
        }
       ]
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
         "t": "No EPR"
        }
       ]
      ],
      [
       [
        {
         "t": "Express-delivery rules: non-degradable plastic tape and bags out of postal and express outlets by end-2025, and a push for standard pallets with no number attached"
        }
       ]
      ],
      [
       [
        {
         "t": "NDRC 2020 No. 80",
         "href": "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202001/t20200119_1219275.html"
        },
        {
         "t": "; "
        },
        {
         "t": "State Council 2020 No. 115",
         "href": "https://www.gov.cn/zhengce/content/2020-12/14/content_5569345.htm"
        }
       ]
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
         "t": "No"
        }
       ]
      ],
      [
       [
        {
         "t": "Delivery-packaging limits apply only to parcels sent to consumers"
        }
       ]
      ],
      [
       [
        {
         "t": "Korea.kr",
         "href": "https://www.korea.kr/news/policyNewsView.do?newsId=156619045"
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
         "t": "Reaches transit packaging"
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
         "t": " Extended Producer Responsibility Guidelines for Plastic Waste… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
        }
       ]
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Express packaging plastic phase-out"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": " PWM Rules Schedule II EPR Guidelines · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Minimum obligation to reuse Category I rigid plastic packaging · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Mandatory recycled plastic in packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: FY 2027-28 recycling targets: 80% Category I, 60% Category II"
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
         "t": " Draft Ministerial Regulation on Waste Reduction Procedures by… (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: full waste-reduction obligations begin; enactment targeted Nov 2026, registration/PROs…"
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
         "t": "In part"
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
         "t": " Plastic Resource Circulation Act: business emitters"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "laws.e-gov.go.jp",
         "href": "https://laws.e-gov.go.jp/law/503AC0000000060"
        }
       ]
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
         "t": " Extended producer obligations: list of covered products · "
        },
        {
         "t": "Disposal ban:",
         "b": 1
        },
        {
         "t": " Environmental Code: wastes not accepted at landfills"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "adilet.zan.kz",
         "href": "https://adilet.zan.kz/rus/docs/V2200030484"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mongolia"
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
         "t": " Producer responsibility for listed products, incl. packaging of…"
        }
       ]
      ],
      [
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
         "href": "https://leap.unep.org/en/countries/mn/national-legislation/joint-order-no-429257-minister-nature-environment-and-tourism-and"
        }
       ]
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Non-degradable plastics regulations, Islamabad Capital Territory"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/pak168042.pdf"
        }
       ]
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
         "t": " Extended Producer Responsibility Act of 2022"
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
        }
       ]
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
         "t": "In part"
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
         "t": " Parcel packaging standards"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "korea.kr",
         "href": "https://www.korea.kr/news/policyNewsView.do?newsId=156619045"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Uzbekistan"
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
         "t": "Vietnam"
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
         "t": " Packaging recycling responsibility"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2029: first 3-yearly adjustment of recycling rates and Fs"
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
   "k": "p",
   "runs": [
    {
     "t": "No rule on transit packaging found: Cambodia, Laos, Malaysia, Myanmar, Nepal, Singapore, Sri Lanka, Taiwan, Thailand."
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
     "t": "Chile's packaging law gives non-household packaging its own targets for metal, paper and plastic, but wood pallets are only reported. Brazil's plastic decree covers tertiary packaging and requires 22% recycled content from 2026. Colombia mostly leaves tertiary packaging out but taxes some single-use plastic packaging, and Uruguay's packaging law reaches it in part. Agrochemical containers, drums included, have take-back systems in Argentina, Brazil, Paraguay and Ecuador. Venezuela's 2020 producer-responsibility resolution covers single-use cardboard and plastic packaging, but its enforcement is unverified."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "Chile"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, except wood"
        }
       ]
      ],
      [
       [
        {
         "t": "Secondary and tertiary packaging is \"non-household\" with its own targets for metal, paper and plastic. Wood pallets fall in \"other\": reporting only. Reusable packaging is not counted"
        }
       ]
      ],
      [
       [
        {
         "t": "DS 12/2020",
         "href": "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=1157019"
        }
       ]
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
         "t": "Plastic, yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic reverse-logistics decree covers primary, secondary and tertiary packaging; returnable packaging lowers the recovery target. Agrochemical containers have their own take-back law"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree 12.688/2025",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm"
        },
        {
         "t": "; "
        },
        {
         "t": "Lei 14.785/2023 art. 41",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14785.htm"
        }
       ]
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
         "t": "Largely no"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers are defined by goods for the final consumer; tertiary packaging is not defined and wood packaging is excluded"
        }
       ]
      ],
      [
       [
        {
         "t": "Res. 1407/2018",
         "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_1407_2018.htm"
        },
        {
         "t": "; "
        },
        {
         "t": "Res. 803/2024",
         "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_0803_2024.htm"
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
         "t": "Reaches transit packaging"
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
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Minimum-standards law on empty agrochemical containers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "argentina.gob.ar",
         "href": "https://www.argentina.gob.ar/normativa/nacional/266332/texto"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Regimen de Responsabilidad Extendida del Productor"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "elaw.org",
         "href": "https://elaw.org/system/files/attachments/publicresource/BO_Ley755.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Decree 12.688/2025: reverse logistics system for plastic packaging · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Agrochemical empty-container reverse logistics · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Decree 12.688/2025 recycled-content index"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: national recovery target steps from 32% to 33%"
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
         "t": "planalto.gov.br",
         "href": "https://www.planalto.gov.br/ccivil_03/leis/l9974.htm"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " DS 12/2020 packaging collection and recovery targets: non-household…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: year-5 non-household targets apply: metal 61%, paper/cardboard 71%, plastic 38%"
        }
       ]
      ],
      [
       [
        {
         "t": "bcn.cl",
         "href": "https://www.bcn.cl/leychile/navegar?idNorma=1157019"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " National tax on single-use plastic products used to package goods"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "secretariasenado.gov.co",
         "href": "http://www.secretariasenado.gov.co/senado/basedoc/ley_2277_2022_pr001.html"
        },
        {
         "t": " · "
        },
        {
         "t": "minambiente.gov.co",
         "href": "https://www.minambiente.gov.co/wp-content/uploads/2021/08/resolucion-1407-de-2018.pdf"
        }
       ]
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
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Reglamento para la Declaratoria de Residuos de Manejo Especial"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/cos136303.pdf"
        }
       ]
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
         "t": "In part"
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
         "t": " Waste management plans for agrochemical containers and agricultural…"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/ecu139959.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paraguay"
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
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Collection system for empty pesticide containers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "importlicensing.wto.org",
         "href": "https://www.importlicensing.wto.org/sites/default/files/members/115/Ley%20No.3742_09%20-%20Productos%20fitosanitarios%20de%20uso%20agr%C3%ADcola_10.12.2009.pdf"
        }
       ]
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
         "t": " Ley 17.849 packaging law and Decreto 260/007"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/leyes/17849-2004"
        }
       ]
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
         "t": " EPR for single-use packaging and tires"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "traviesoevans.com",
         "href": "http://www.traviesoevans.com/memos/Gaceta-Oficial-42011-NORMAS-RESPONSABILIDAD%20PRODUCTOR-ENVASES-NEUMATICOS.pdf"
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
     "t": "No rule on transit packaging found: Bahamas, Barbados, Belize, Dominican Republic, El Salvador, Guatemala, Honduras, Jamaica, Nicaragua, Panama, Peru, Trinidad and Tobago."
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
     "t": "Australia regulates packaging through the Used Packaging Materials NEPM, which each state implements: brand owners either join the Australian Packaging Covenant or report to their state. The National Packaging Targets apply to all packaging, B2B included, and name pallet wrap and strapping, but they are voluntary. A federal mandatory scheme was shelved in Sep 2026. We found no rule on transit packaging in New Zealand or the Pacific."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the main laws treat transit packaging",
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
         "t": "Transit packaging pays?"
        }
       ]
      ],
      [
       [
        {
         "t": "How"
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
         "t": "Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "Voluntary"
        }
       ]
      ],
      [
       [
        {
         "t": "National Packaging Targets apply to all packaging, B2B included; pallet wrap and strapping are named. The federal mandatory scheme was shelved in Sep 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "EPA Victoria",
         "href": "https://www.epa.vic.gov.au/for-business/find-a-topic/manage-industrial-waste/used-packaging-materials"
        },
        {
         "t": "; "
        },
        {
         "t": "ABC News",
         "href": "https://www.abc.net.au/news/2026-09-08/labor-broken-promise-on-plastic-recycling/107125916"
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
         "t": "Reaches transit packaging"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Used Packaging Materials NEPM; Australian Packaging Covenant · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 2025 National Packaging Targets"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2027: start of next APCO membership year; fee table is an image in the PDF, not extracted"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.au",
         "href": "https://legislation.gov.au/F2011L02093/asmade/2005-07-15/text/original/pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "documents.packagingcovenant.org.au",
         "href": "https://documents.packagingcovenant.org.au/other-public-documents/APCO%20Member%20Fee%20Schedule%20-%20Australian%20Fees.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ACT implementation of UPM NEPM"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.act.gov.au/DownloadFile/di/2020-256/current/PDF/2020-256.PDF"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " NSW implementation of UPM NEPM"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/Packaging"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Queensland implementation of UPM NEPM"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.qld.gov.au",
         "href": "https://www.legislation.qld.gov.au/view/whole/html/inforce/2026-07-01/sl-2023-0127"
        }
       ]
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
         "t": " SA implementation of UPM NEPM"
        }
       ]
      ],
      [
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
         "t": " Tasmania implementation of UPM NEPM"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": " Victoria implementation of UPM NEPM"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 29, 2027: annual report must be given 'prior to 30 September' each year"
        }
       ]
      ],
      [
       [
        {
         "t": "content.legislation.vic.gov.au",
         "href": "https://content.legislation.vic.gov.au/sites/default/files/2026-10/21-47sra011-authorised.pdf"
        }
       ]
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
         "t": " WA implementation of UPM NEPM"
        }
       ]
      ],
      [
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
         "href": "https://www.wa.gov.au/service/building-utilities-and-essential-services/waste-management/used-packaging-obligations-wa-businesses"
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
     "t": "No rule on transit packaging found: Fiji, New Zealand, Northern Territory, Papua New Guinea, Samoa, Vanuatu."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Reuse targets"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "From Jan 1, 2030, PPWR requires at least 40% of the transit packaging a business uses in the EU to be reusable. Moves between its own sites, or to another business in the same member state, must be 100% reusable ("
    },
    {
     "t": "PPWR Art. 29",
     "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202500040"
    },
    {
     "t": "). Outside Europe, only India sets a binding quota: brand owners must reuse 10–15% of large rigid plastic containers such as drums (see Recycled content)."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "What Art. 29 covers:",
     "b": 1
    },
    {
     "t": " \"pallets, foldable-plastic boxes, boxes, trays, plastic crates, intermediate bulk containers, pails, drums and canisters of any size or material, including flexible formats or pallet wrappings or straps.\""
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
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Target"
        }
       ]
      ],
      [
       [
        {
         "t": "From"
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
         "t": "Transport packaging used in the EU (Art. 29(1))"
        }
       ]
      ],
      [
       [
        {
         "t": "40% reusable, in a re-use system"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Same, 2040 aim"
        }
       ]
      ],
      [
       [
        {
         "t": "70% (\"shall endeavour\", not binding)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2040"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Between an operator's own or linked sites (Art. 29(2))"
        }
       ]
      ],
      [
       [
        {
         "t": "100% reusable"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "To another business in the same member state (Art. 29(3))"
        }
       ]
      ],
      [
       [
        {
         "t": "100% reusable"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pallet wrap and straps"
        }
       ]
      ],
      [
       [
        {
         "t": "Exempt from the 100% rules, still counted in the 40%"
        }
       ]
      ],
      [
       [
        {
         "t": "May 26, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "Delegated Decision (EU) 2026/429",
         "href": "https://eur-lex.europa.eu/eli/dec_del/2026/429/oj/eng"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Grouped packaging boxes, not cardboard (Art. 29(5))"
        }
       ]
      ],
      [
       [
        {
         "t": "10%; 25% aim for 2040"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France, professional packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Same 40% and 100% targets, counted in units; pallets named in the 100% rule"
        }
       ]
      ],
      [
       [
        {
         "t": "2030"
        }
       ]
      ],
      [
       [
        {
         "t": "Arrêté of Dec 2, 2025",
         "href": "https://aida.ineris.fr/reglementation/arrete-021225-portant-cahier-charges-eco-organismes-systemes-individuels-organismes"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France, all producers placing 10,000+ units"
        }
       ]
      ],
      [
       [
        {
         "t": "10% reused packaging overall"
        }
       ]
      ],
      [
       [
        {
         "t": "2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Décret 2022-507"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Spain, commercial and industrial packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "20% reusable by weight; 30% by 2035"
        }
       ]
      ],
      [
       [
        {
         "t": "2030"
        }
       ]
      ],
      [
       [
        {
         "t": "RD 1055/2022 Art. 8.1.d",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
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
     "t": "Who is exempt from Art. 29 (Art. 29(4) and (13)):",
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
       "t": "Dangerous goods packaging under Directive 2008/68/EC, which takes most UN-rated drums and IBCs out."
      }
     ]
    ],
    [
     [
      {
       "t": "Packaging custom-made for large machinery or commodities, if documented."
      }
     ]
    ],
    [
     [
      {
       "t": "Flexible transport packaging in direct contact with food or feed."
      }
     ]
    ],
    [
     [
      {
       "t": "Cardboard boxes."
      }
     ]
    ],
    [
     [
      {
       "t": "Micro-enterprises that made available 1,000 kg of packaging or less in a member state that year."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A member state can grant a renewable five-year exemption if it beats its recycling targets by 5 points and cuts packaging waste per head by 3% by 2028 (Art. 29(14))."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "How the Commission reads it.",
     "b": 1
    },
    {
     "t": " The obligation sits with the business that puts goods on the EU market in transit packaging. For imports, the targets start at the first EU warehouse, so a consignment going to one final destination need not be repacked ("
    },
    {
     "t": "guidance C(2026) 3702",
     "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=PI_COM%3AC%282026%293702"
    },
    {
     "t": "). The counting method is an implementing act due Jun 30, 2027, and proof of compliance starts in 2030 or 18 months after that act, whichever is later (Art. 30)."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Pallet pools are now the compliance route.",
     "b": 1
    },
    {
     "t": " France approved three pallet poolers as individual EPR systems through Dec 31, 2031: La Palette Rouge, IPP Logipal and a third whose name is behind a paywall ("
    },
    {
     "t": "arrêté of Jul 6, 2026",
     "href": "https://aida.ineris.fr/reglementation/arrete-060726-portant-agrement-dun-systeme-individuel-filiere-a-responsabilite-1"
    },
    {
     "t": "). In France, transport packaging counts as reused if its single-use parts, such as the stretch film, are under 20% of its total weight ("
    },
    {
     "t": "ADEME guide",
     "href": "https://filieres-rep.ademe.fr/sites/default/files/2026-01/2026-Declaration-Professionnal-Packaging-Reuse-Guide.pdf"
    },
    {
     "t": ")."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "UK and Northern Ireland.",
     "b": 1
    },
    {
     "t": " The UK has no reuse quota. Northern Ireland follows parts of PPWR from Aug 12, 2026, but Arts. 29–33 do not apply there ("
    },
    {
     "t": "Commission Notice C/2025/946",
     "href": "https://eur-lex.europa.eu/eli/C/2025/946/oj/eng"
    },
    {
     "t": ", "
    },
    {
     "t": "DAERA FAQ",
     "href": "https://www.daera-ni.gov.uk/sites/default/files/2026-08/PPWR%20FAQs.pdf"
    },
    {
     "t": ")."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Fees and taxes"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "For B2B packaging, wood fees in euro schemes run €6–26 per tonne and steel €5–77. In most of these schemes, plastic film costs 3 to 30 times as much as wood: France's Citeo Pro charges €282 per tonne for plastic and €9 for wood. The Czech, Danish and Swedish schemes are the exception, charging as much for single-use wood as for film, or more. Reusable pallets and drums pay nothing, or pay once on first supply. Commercial tariffs sit far below household ones: Dutch flexible plastic is €1,320/t on the standard tariff and €250/t on the B2B-only tariff."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "EPR fees on commercial and industrial packaging"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Rates are per tonne in local currency, before eco-modulation. \"Reusable\" means pallets, drums or crates in a reuse system."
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
         "t": "Scheme"
        }
       ]
      ],
      [
       [
        {
         "t": "Year"
        }
       ]
      ],
      [
       [
        {
         "t": "Wood"
        }
       ]
      ],
      [
       [
        {
         "t": "Steel"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic film"
        }
       ]
      ],
      [
       [
        {
         "t": "Reusable items"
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
         "t": "France, Citeo Pro"
        }
       ]
      ],
      [
       [
        {
         "t": "2027"
        }
       ]
      ],
      [
       [
        {
         "t": "€9.00"
        }
       ]
      ],
      [
       [
        {
         "t": "€8.90"
        }
       ]
      ],
      [
       [
        {
         "t": "€281.84 (all plastic)"
        }
       ]
      ],
      [
       [
        {
         "t": "Exempt after first placing; bonus of at least 50%"
        }
       ]
      ],
      [
       [
        {
         "t": "Citeo Pro guide, Oct 5, 2026",
         "href": "https://www.citeopro.com/tarif-emballages-professionnels/"
        },
        {
         "t": ", p. 10 (behind a form)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France, Léko Pro"
        }
       ]
      ],
      [
       [
        {
         "t": "2027"
        }
       ]
      ],
      [
       [
        {
         "t": "€8.07"
        }
       ]
      ],
      [
       [
        {
         "t": "€5.05"
        }
       ]
      ],
      [
       [
        {
         "t": "€259.00"
        }
       ]
      ],
      [
       [
        {
         "t": "Same"
        }
       ]
      ],
      [
       [
        {
         "t": "Léko Pro tariff",
         "href": "https://www.leko-organisme.fr/wp-content/uploads/Bareme-Leko-Pro-2027-Tariff-2027.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "France, Twiice"
        }
       ]
      ],
      [
       [
        {
         "t": "2027"
        }
       ]
      ],
      [
       [
        {
         "t": "€7.91"
        }
       ]
      ],
      [
       [
        {
         "t": "€23.84"
        }
       ]
      ],
      [
       [
        {
         "t": "€264.54"
        }
       ]
      ],
      [
       [
        {
         "t": "Same"
        }
       ]
      ],
      [
       [
        {
         "t": "Twiice calculator",
         "href": "https://www.twiice.org/calculatrice/"
        },
        {
         "t": " (encodes its 2027 guide). IBCs pay a flat €3 each, €1.50 if reconditioned with a new bag"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Italy, CONAI"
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
         "t": "€10"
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
         "t": "€51–264 from Oct 1, 2026 (band A; the band lists place each format)"
        }
       ]
      ],
      [
       [
        {
         "t": "Used or repaired pallets pay on 60% of weight; pooled pallets on 10%"
        }
       ]
      ],
      [
       [
        {
         "t": "Guida CONAI 2026",
         "href": "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
        },
        {
         "t": " (rates and pallet rules); "
        },
        {
         "t": "CONAI, May 25, 2026",
         "href": "https://www.conai.org/news-e-press/imballaggi-in-plastica-definiti-i-nuovi-valori-del-contributo-ambientale-conai/"
        },
        {
         "t": " (plastic from Oct 1)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Spain, Envalora (industrial)"
        }
       ]
      ],
      [
       [
        {
         "t": "2027"
        }
       ]
      ],
      [
       [
        {
         "t": "€15; pallets €6"
        }
       ]
      ],
      [
       [
        {
         "t": "€15 (all metal)"
        }
       ]
      ],
      [
       [
        {
         "t": "€6 (secondary and tertiary); €160 if commercial"
        }
       ]
      ],
      [
       [
        {
         "t": "IBCs €15; drums of 60 L or more €40, €120 if hazardous"
        }
       ]
      ],
      [
       [
        {
         "t": "Envalora Tarifas RAP 2027",
         "href": "https://envalora.es/wp-content/uploads/2026/10/Envalora-Tarifas-RAP-2027.pdf"
        },
        {
         "t": ", p. 2"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Belgium, Valipac"
        }
       ]
      ],
      [
       [
        {
         "t": "2027"
        }
       ]
      ],
      [
       [
        {
         "t": "€25.50"
        }
       ]
      ],
      [
       [
        {
         "t": "€25.50"
        }
       ]
      ],
      [
       [
        {
         "t": "€85 clear; €160 colored or printed"
        }
       ]
      ],
      [
       [
        {
         "t": "€0"
        }
       ]
      ],
      [
       [
        {
         "t": "Valipac",
         "href": "https://www.valipac.be/vous-netes-pas-client/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Netherlands, Verpact B2B tariff"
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
         "t": "€15"
        }
       ]
      ],
      [
       [
        {
         "t": "€77.10"
        }
       ]
      ],
      [
       [
        {
         "t": "€249.90"
        }
       ]
      ],
      [
       [
        {
         "t": "Pallets, IBCs, drums 20 L+ exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Verpact policy 2026",
         "href": "https://www.verpact.nl/sites/default/files/2026-01/Beleid%202026_concept.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Austria, ARA commercial"
        }
       ]
      ],
      [
       [
        {
         "t": "2026 and 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "€20"
        }
       ]
      ],
      [
       [
        {
         "t": "€70"
        }
       ]
      ],
      [
       [
        {
         "t": "€180"
        }
       ]
      ],
      [
       [
        {
         "t": "Not found"
        }
       ]
      ],
      [
       [
        {
         "t": "ARA 2027",
         "href": "https://www.ara.at/uploads/Dokumente/Tarifbl%C3%A4tter/ARA-tariff-rates-2027.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Ireland, Repak"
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
         "t": "€18.18"
        }
       ]
      ],
      [
       [
        {
         "t": "€68.76"
        }
       ]
      ],
      [
       [
        {
         "t": "€169.70"
        }
       ]
      ],
      [
       [
        {
         "t": "Not found"
        }
       ]
      ],
      [
       [
        {
         "t": "Repak 2026",
         "href": "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_2026_Fees_Sheet.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Czech Republic, EKO-KOM"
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
         "t": "CZK 1,817"
        }
       ]
      ],
      [
       [
        {
         "t": "CZK 325"
        }
       ]
      ],
      [
       [
        {
         "t": "CZK 830; CZK 200 if recycled"
        }
       ]
      ],
      [
       [
        {
         "t": "CZK 0"
        }
       ]
      ],
      [
       [
        {
         "t": "EKO-KOM",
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
         "t": "Denmark, VANA (over 8 t)"
        }
       ]
      ],
      [
       [
        {
         "t": "From Aug 1, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 3,150"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 1,220"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 3,280"
        }
       ]
      ],
      [
       [
        {
         "t": "Registered once, no scheme fee"
        }
       ]
      ],
      [
       [
        {
         "t": "VANA",
         "href": "https://www.vana.dk/en/membership/prices/vanas-base-prices/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Sweden, NPA (non-household)"
        }
       ]
      ],
      [
       [
        {
         "t": "2026 and 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "SEK 2,500 single-use"
        }
       ]
      ],
      [
       [
        {
         "t": "SEK 10"
        }
       ]
      ],
      [
       [
        {
         "t": "SEK 100"
        }
       ]
      ],
      [
       [
        {
         "t": "Wood or plastic in a reuse system SEK 50"
        }
       ]
      ],
      [
       [
        {
         "t": "NPA",
         "href": "https://admin.npa.se/wp-content/uploads/2026/12/Forpackningsavgifter-2026-och-2027-version-20261130-01-SWE.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Poland, product fee (on shortfall only)"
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
         "t": "PLN 300"
        }
       ]
      ],
      [
       [
        {
         "t": "PLN 800"
        }
       ]
      ],
      [
       [
        {
         "t": "PLN 2,700"
        }
       ]
      ],
      [
       [
        {
         "t": "Not found"
        }
       ]
      ],
      [
       [
        {
         "t": "Dz.U. 2025 poz. 988",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/988/text.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oregon, Circular Action Alliance"
        }
       ]
      ],
      [
       [
        {
         "t": "2027"
        }
       ]
      ],
      [
       [
        {
         "t": "$1,058"
        }
       ]
      ],
      [
       [
        {
         "t": "$88 (containers)"
        }
       ]
      ],
      [
       [
        {
         "t": "$265 (pallet wrap, non-consumer)"
        }
       ]
      ],
      [
       [
        {
         "t": "Excluded from the law"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Oregon 2027",
         "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/OR-2027FeeSchedule_1126.pdf"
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
     "t": "The Oregon figures convert CAA's per-pound final rates ($0.48, $0.04 and $0.12 per lb) at 2,204.6 lb per tonne. Colorado's 2027 dues ($0.62/lb for film, $0.88/lb for wood) apply only to consumer-bound packaging, because the law excludes B2B transit packaging ("
    },
    {
     "t": "CAA Colorado 2027",
     "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/CO-2027DuesSchedule_1126.pdf"
    },
    {
     "t": "). Germany charges no PRO fee on transit packaging, but a §51 ZSVR levy is coming and its amount is not yet set."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Taxes on stretch film"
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
         "t": "Tax"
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
         "t": "Applies to transit film?"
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
         "t": "Spain plastic tax (Ley 7/2022)"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.45/kg of non-recycled plastic"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, including film on imported pallets; reusable plastic pallets are outside it; 5 kg a month de minimis"
        }
       ]
      ],
      [
       [
        {
         "t": "BOE, arts. 67–83",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "UK Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "£228.82/t; £236.56/t from Apr 1, 2027 (announced)"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes for film made in the UK or imported unfilled; pallet wrap and straps on imported goods are exempt; IBCs are not"
        }
       ]
      ],
      [
       [
        {
         "t": "HMRC exemptions",
         "href": "https://www.gov.uk/guidance/check-which-plastic-packaging-is-exempt-from-plastic-packaging-tax"
        },
        {
         "t": "; "
        },
        {
         "t": "Budget 2026 rates",
         "href": "https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Italy plastic tax (L. 160/2019)"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.45/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "Due Jan 1, 2027; the 2027 budget bill would move it to Jul 1, 2027 (not yet enacted)"
        }
       ]
      ],
      [
       [
        {
         "t": "L. 160/2019, art. 1(634–658)",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
        },
        {
         "t": "; "
        },
        {
         "t": "FiscoeTasse on the budget bill",
         "href": "https://www.fiscoetasse.com/new-rassegna-stampa/2409-sugar-e-plastic-tax-differimento-al-1-luglio-2027.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Denmark PVC film tax"
        }
       ]
      ],
      [
       [
        {
         "t": "Per kg"
        }
       ]
      ],
      [
       [
        {
         "t": "PVC food film only; PE stretch film is not taxed"
        }
       ]
      ],
      [
       [
        {
         "t": "skat.dk",
         "href": "https://skat.dk/erhverv/afgifter-paa-varer-og-ydelser-punktafgifter/miljoeafgifter"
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
     "t": "The EU's €0.80/kg plastic own resource is paid by member states, not producers ("
    },
    {
     "t": "European Commission",
     "href": "https://commission.europa.eu/strategy-and-policy/eu-budget/long-term-eu-budget/2021-2027/revenue/own-resources/plastics-own-resource_en"
    },
    {
     "t": ")."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Recycled content"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Stretch film, plastic pallets, drums and IBCs get no general exemption from PPWR's plastic rules. From 2030 they need 35% post-consumer recycled content and a recyclability grade of C or better ("
    },
    {
     "t": "PPWR Arts. 6–7",
     "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202500040"
    },
    {
     "t": "). Dangerous-goods packaging is exempt from both rules."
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
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Applies to"
        }
       ]
      ],
      [
       [
        {
         "t": "Requirement"
        }
       ]
      ],
      [
       [
        {
         "t": "From"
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
         "t": "EU recycled content, Art. 7(1)(d)"
        }
       ]
      ],
      [
       [
        {
         "t": "Any plastic packaging not in the contact-sensitive or bottle classes: film, plastic pallets, drums, IBCs"
        }
       ]
      ],
      [
       [
        {
         "t": "35% post-consumer, plant average per format"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030, or 3 years after the method act (due Dec 31, 2026)"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU recycled content, Art. 7(2)(d)"
        }
       ]
      ],
      [
       [
        {
         "t": "Same"
        }
       ]
      ],
      [
       [
        {
         "t": "65%"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2040"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU recyclability, Art. 6(3)"
        }
       ]
      ],
      [
       [
        {
         "t": "All packaging, wooden pallets included"
        }
       ]
      ],
      [
       [
        {
         "t": "Grade A–C (70%+ recyclable)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030, or 24 months after the design acts (due Jan 1, 2028)"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU recyclability, Art. 6(3)"
        }
       ]
      ],
      [
       [
        {
         "t": "All packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Grade A–B (80%+)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2038"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU minimization, Art. 10"
        }
       ]
      ],
      [
       [
        {
         "t": "All packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Minimum weight and volume for the function"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU empty space, Art. 24"
        }
       ]
      ],
      [
       [
        {
         "t": "Whoever fills grouped, transport or e-commerce packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "50% maximum empty-space ratio; reusable packaging exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030 or later"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Spain, recycled-content aim"
        }
       ]
      ],
      [
       [
        {
         "t": "Secondary and tertiary film (stretch and shrink wrap)"
        }
       ]
      ],
      [
       [
        {
         "t": "30%"
        }
       ]
      ],
      [
       [
        {
         "t": "2030"
        }
       ]
      ],
      [
       [
        {
         "t": "RD 1055/2022 Art. 11.4",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Spain, recycled-content aim"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic pallets, crates, drums, IBCs"
        }
       ]
      ],
      [
       [
        {
         "t": "60%"
        }
       ]
      ],
      [
       [
        {
         "t": "2030"
        }
       ]
      ],
      [
       [
        {
         "t": "RD 1055/2022 Art. 11.4"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "UK Plastic Packaging Tax threshold"
        }
       ]
      ],
      [
       [
        {
         "t": "Stretch film, IBCs made in or imported unfilled into the UK"
        }
       ]
      ],
      [
       [
        {
         "t": "Untaxed at 30%+ recycled plastic; pre-consumer scrap stops counting Apr 1, 2027"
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
         "t": "HMRC",
         "href": "https://www.gov.uk/guidance/work-out-which-packaging-is-subject-to-plastic-packaging-tax"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "India, Category II recycled content"
        }
       ]
      ],
      [
       [
        {
         "t": "Stretch and shrink film"
        }
       ]
      ],
      [
       [
        {
         "t": "10% (FY 2025–26 and 2026–27), 20% from FY 2027–28"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "G.S.R. 237(E)",
         "href": "https://nsearchives.nseindia.com/corporate/GANECOS_01042026102102_intimation_moef_notification.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "India, Category I recycled content"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic drums, IBCs, jerricans"
        }
       ]
      ],
      [
       [
        {
         "t": "30%, 40%, 50%, then 60% from FY 2028–29"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "G.S.R. 237(E)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "India, Category I reuse"
        }
       ]
      ],
      [
       [
        {
         "t": "Brand owners' rigid containers of 4.9 L/kg or more, not drinking water"
        }
       ]
      ],
      [
       [
        {
         "t": "10%, 10%, 15%, then 15% (cut from 70–85% on Mar 31, 2026)"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "G.S.R. 237(E)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Brazil, recycled content"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic packaging, tertiary included"
        }
       ]
      ],
      [
       [
        {
         "t": "22% (2026), 30% (2030), 35% (2035), 40% (2040)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 2026 (large firms)"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree 12.688/2025 art. 34",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm"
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
     "t": "Exemptions that matter for transit packaging:",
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
       "t": "Dangerous goods",
       "b": 1
      },
      {
       "t": " (PPWR Arts. 6(11)(f) and 7(4)(f))."
      }
     ]
    ],
    [
     [
      {
       "t": "Plastic parts under 5% of a unit's weight",
       "b": 1
      },
      {
       "t": " (Art. 7(5)(b))."
      }
     ]
    ],
    [
     [
      {
       "t": "Lightweight wood",
       "b": 1
      },
      {
       "t": " is exempt only as sales packaging (Art. 6(11)(g)), so wooden pallets need a recyclability grade."
      }
     ]
    ],
    [
     [
      {
       "t": "Heavy metals:",
       "b": 1
      },
      {
       "t": " the 100 mg/kg cap applies, but plastic crates and pallets in closed loops keep their derogation under Decision 2009/292/EC (Art. 70(3)). Germany's VerpackDG §§14–16 carry the same rule."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Shrink film is not banned in transit use.",
     "b": 1
    },
    {
     "t": " PPWR's Annex V bans single-use plastic collation and shrink film only for multipacks bundled at the point of sale, and it excludes grouped packaging needed for handling. From Feb 12, 2029, PPWR adds three items to the Single-Use Plastics Directive list: airport luggage shrink wrap, polystyrene and plastic loose-fill chips used to protect goods in transport, and multipack rings (Art. 67(5))."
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
     "t": "A law sets what's covered. How a business actually complies is the other half, and for transit packaging the route is usually not the household one. In much of Europe commercial and industrial packaging has its own schemes (France's professional-packaging PROs, Belgium's Valipac, the B2B tariffs in the Netherlands and Austria); Germany keeps transport packaging outside the household systems with a take-back duty; the UK asks only for recycling evidence. \"Own take-back or plan\" means the producer meets the duty itself or through a service provider. Places where no collective route reaches transit packaging are left out. Rows marked \"not yet confirmed\" come from secondary sources because the official list couldn't be reached; check them before you rely on them."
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
         "t": "What to know"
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
         "t": "Circular Action Alliance"
        }
       ]
      ],
      [
       [
        {
         "t": "SB 54 covers tertiary packaging; CAA's 2027 fee schedule has lines for film, wood and steel."
        }
       ]
      ],
      [
       [
        {
         "t": "register: CalRecycle · "
        },
        {
         "t": "official list",
         "href": "https://calrecycle.ca.gov/packaging/packaging-epr/"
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
         "t": "Minnesota"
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
         "t": "Circular Action Alliance"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers must join the PRO; producer-to-producer material that never reaches a consumer is exempt."
        }
       ]
      ],
      [
       [
        {
         "t": "register: MPCA · "
        },
        {
         "t": "official list",
         "href": "https://www.pca.state.mn.us/news-and-stories/mpca-confirms-registration-of-minnesotas-initial-packaging-producer-responsibility-organization"
        }
       ]
      ],
      [
       [
        {
         "t": "pca.state.mn.us",
         "href": "https://www.pca.state.mn.us/news-and-stories/mpca-confirms-registration-of-minnesotas-initial-packaging-producer-responsibility-organization"
        }
       ]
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
         "t": "Circular Action Alliance"
        }
       ]
      ],
      [
       [
        {
         "t": "Rigid pallets are excluded; pallet wrap, wood and steel containers pay CAA fees."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Oregon DEQ · "
        },
        {
         "t": "official list",
         "href": "https://apps.oregon.gov/oregon-newsroom/OR/DEQ/Posts/Post/DEQ-approves-Producer-Responsibility-Organization-program-plan-advances-Plastic-Pollution-and-Recycling-Modernization-Act"
        }
       ]
      ],
      [
       [
        {
         "t": "apps.oregon.gov",
         "href": "https://apps.oregon.gov/oregon-newsroom/OR/DEQ/Posts/Post/DEQ-approves-Producer-Responsibility-Organization-program-plan-advances-Plastic-Pollution-and-Recycling-Modernization-Act"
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
         "t": "What to know"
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
         "t": "Mexico"
        }
       ]
      ],
      [
       [
        {
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: State environment agency; SEMARNAT too for plans of national or regional scope"
        }
       ]
      ],
      [
       [
        {
         "t": "dof.gob.mx",
         "href": "https://dof.gob.mx/nota_detalle.php?codigo=5286505&fecha=01/02/2013"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Prince Edward Island"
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
         "t": "Cleanfarms"
        }
       ]
      ],
      [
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
         "t": "cleanfarms.ca",
         "href": "https://cleanfarms.ca/obligations-on-brand-owners-retailers-in-pei/"
        }
       ]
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
         "t": "Tertiary packaging (pallets, stretch film) is excluded from the 2026 declaration."
        }
       ]
      ],
      [
       [
        {
         "t": "register: ÉEQ declaration (1 April to 31 May each year)"
        }
       ]
      ],
      [
       [
        {
         "t": "eeq.ca",
         "href": "https://www.eeq.ca/assets/pdf/Guide-ICI_2026_01_VF.pdf"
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
         "t": "What to know"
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
         "t": "ARA (Altstoff Recycling Austria)"
        }
       ]
      ],
      [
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
         "t": "usp.gv.at",
         "href": "https://www.usp.gv.at/themen/betrieb-und-umwelt/abfallrecht/weitere-informationen-abfallrecht/abfall-und-produktregelungen/transport-und-verkaufsverpackungen/verpackung-pflichten-unternehmen.html"
        }
       ]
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
         "t": "Valipac"
        }
       ]
      ],
      [
       [
        {
         "t": "Valipac covers industrial packaging, pallets, drums and stretch film included; reusable packaging pays nothing."
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "valipac.be",
         "href": "https://www.valipac.be/vous-netes-pas-client/"
        }
       ]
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
         "t": "Ecobulpack (packaging, all streams); Ecopack Bulgaria (packaging, all streams); Bulecopack (packaging, all streams); Eco Partners Bulgaria (packaging, all streams); PUDOOS (Environmental Protection Fund)"
        }
       ]
      ],
      [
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
         "t": "moew.government.bg",
         "href": "https://moew.government.bg/en/the-moew-inspected-the-activities-of-the-packaging-waste-recovery-organizations"
        }
       ]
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
         "t": "register: FZOEU (producers submit data; Fund issues fee decision)"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.hr",
         "href": "https://gov.hr/hr/ambalaza-i-otpadna-ambalaza/2787"
        }
       ]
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
         "t": "register: No stand-alone producer register; the Minister / Department of Environment…"
        }
       ]
      ],
      [
       [
        {
         "t": "cylaw.org",
         "href": "https://www.cylaw.org/KDP/data/2003_1_747.pdf"
        }
       ]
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
         "t": "EKO-KOM's authorization covers transport packaging; reusable packaging pays nothing."
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "mzp.gov.cz",
         "href": "https://mzp.gov.cz/system/files/2025-04/OCEO-Konsolidovany_text_rozhodnuti-20250402.pdf"
        }
       ]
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
         "t": "VANA A/S; Emballageretur; Emballage Indberetning ApS; ERP Denmark ApS; RLG RENE GmbH; Shenzhen Jixin Technology Co., Ltd"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Dansk Producentansvar (DPA) producer register · "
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
         "t": "ETO (Eesti Taaskasutusorganisatsioon); Eesti Pakendiringlus (packaging); TVO (packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Pakendiregister (state packaging register)"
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
         "t": "Suomen Pakkaustuottajat Oy (Finnish Packaging Producers Ltd; via…; Sumi Oy"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Finnish Supervisory Agency (LVV) producer register (moved from Pirkanmaa ELY… · "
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Citeo Pro; Leko Pro (professional packaging); Twiice; Euro Pool System; International Pallet Pool; La Palette Rouge"
        }
       ]
      ],
      [
       [
        {
         "t": "Professional-packaging EPR; contributions start Jan 1, 2027. Pallet poolers (Euro Pool System, IPP, La Palette Rouge) are approved individual systems."
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.ecologie.gouv.fr/politiques-publiques/emballages-professionnels"
        }
       ]
      ],
      [
       [
        {
         "t": "ecologie.gouv.fr",
         "href": "https://www.ecologie.gouv.fr/politiques-publiques/emballages-professionnels"
        }
       ]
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Take used transport packaging back free of charge and have it reused or recycled, alone or through a service provider; no dual-system licence. Register with ZSVR (LUCID); records due May 15 each year. ZSVR authorization needed from Jan 1, 2028 unless delegated (VerpackDG § 68(9))."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Zentrale Stelle Verpackungsregister (LUCID register)"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/verpackdg/__39.html"
        }
       ]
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
         "t": "Ελληνική Εταιρεία Αξιοποίησης Ανακύκλωσης Α.Ε. (Ε.Ε.Α.Α Α.Ε.) / HERRCo; ΑΝΤΑΠΟΔΟΤΙΚΗ ΑΝΑΚΥΚΛΩΣΗ Α.Ε."
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EOAN national producers register · "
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
         "t": "MOHU (MOL Hulladekgazdalkodasi Zrt., state concession company)"
        }
       ]
      ],
      [
       [
        {
         "t": "A state concession company (MOHU) collects the whole EPR fee from the first domestic placer."
        }
       ]
      ],
      [
       [
        {
         "t": "register: MOHU pre-registration, then Orszagos Hulladekgazdalkodasi Hatosag (OHH)"
        }
       ]
      ],
      [
       [
        {
         "t": "nav.gov.hu",
         "href": "https://nav.gov.hu/ado/adozasi_kerdes/20243.-Adozasi-kerdes---A-kiterjesztett-gyartoi-felelossegi-EPR-dij-es-az-onkormanyzatokat-az-EPR-dijbol-megilleto-osszeg-afa-megitelese"
        }
       ]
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
         "t": "register: Producer register under S.I. 541 of 2025 (Minister for Climate, Energy and the…"
        }
       ]
      ],
      [
       [
        {
         "t": "algoodbody.com",
         "href": "https://www.algoodbody.com/insights-publications/august-2026-and-beyond-implementation-of-the-new-eu-packaging-waste-regulation-in-ireland"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "CONAI; Rilegno; Corepla; RICREA"
        }
       ]
      ],
      [
       [
        {
         "t": "CONAI collects the contribution; the material consortia recover it (Rilegno for pallets, RICREA for steel drums and pails). Used and pooled pallets pay on a reduced weight."
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "rilegno.org",
         "href": "https://www.rilegno.org/"
        }
       ]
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
         "t": "SIA Zala josta (used packaging, all materials listed); AS Latvijas Zalais punkts (used packaging, all materials listed); AS AJ Power Recycling; SIA Zalais Centrs; Natural resources tax (state budget)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://registri.vvd.gov.lv/public/fs/CKFinderJava/files/IP_apsaimn_sistema_2022_12_28.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "registri.vvd.gov.lv",
         "href": "https://registri.vvd.gov.lv/public/fs/CKFinderJava/files/IP_apsaimn_sistema_2022_12_28.pdf"
        }
       ]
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
         "t": "VšĮ \"Žaliasis taškas\"; Gamintojų ir importuotojų asociacija \"Gamtos ateitis\""
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Producers and Importers Directory (Gamintojų ir importuotojų sąvadas) in the… · "
        },
        {
         "t": "official list",
         "href": "https://aaa.lrv.lt/en/extended-producer-responsibility/"
        }
       ]
      ],
      [
       [
        {
         "t": "aaa.lrv.lt",
         "href": "https://aaa.lrv.lt/en/extended-producer-responsibility/"
        }
       ]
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
         "t": "Valorlux"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Administration de l'environnement (declaration via Valorlux's Valbase platform… · "
        },
        {
         "t": "official list",
         "href": "https://environnement.public.lu/content/dam/environnement/documents/emweltprozeduren/autorisations/agrment-rep-n-1-ag-embal-non-menager-24.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "environnement.public.lu",
         "href": "https://environnement.public.lu/content/dam/environnement/documents/emweltprozeduren/autorisations/agrment-rep-n-1-ag-embal-non-menager-24.pdf"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "GreenPak Coop Society; Green MT"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ERA (Environment and Resources Authority) · "
        },
        {
         "t": "official list",
         "href": "https://era.org.mt/topic/extended-producer-responsibility-2/"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.mt",
         "href": "https://legislation.mt/getpdf/676e59e30dba9f095076baa3"
        }
       ]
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
         "t": "Verpact"
        }
       ]
      ],
      [
       [
        {
         "t": "Firms placing over 50,000 kg a year pay Verpact's B2B tariff; pallets, IBCs and drums of 20 L or more are exempt; reusable packaging pays once."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Verpact (register first, then annual declaration)"
        }
       ]
      ],
      [
       [
        {
         "t": "ondernemersplein.overheid.nl",
         "href": "https://ondernemersplein.overheid.nl/afvalbeheersbijdrage-verpakkingen-betalen/"
        }
       ]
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
         "t": "Rekopol Organizacja Odzysku Opakowan S.A.; TOM-DOLEKO-EKOLA Organizacja Odzysku Opakowan S.A."
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: BDO (waste database) register"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: APA producer register (SIGPRE)"
        }
       ]
      ],
      [
       [
        {
         "t": "apambiente.pt",
         "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/ERE/valor-de-informacao-sigre-fluxo-nao-urbano.pdf"
        }
       ]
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
         "t": "; 14 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Authorization commission under Law 211/2011 (via the Ministry of Environment)…"
        }
       ]
      ],
      [
       [
        {
         "t": "rubinian.com",
         "href": "https://www.rubinian.com/legea-249-2015-gestionarea-ambalajelor-si-a-deseurilor-de-ambalaje"
        }
       ]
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
         "t": "NATUR-PACK, a.s. (packaging producers, 8,500+ clients); ENVI - PAK, a.s.; SEWA, a.s.; Reclay Systems s.r.o.; ASEKOL SK s.r.o.; E-cycling s.r.o.; 9 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environment register of packaging producers · "
        },
        {
         "t": "official list",
         "href": "https://www.isoh.gov.sk/en/uvod/registre/zoznam-ozv-pre-obaly.html"
        }
       ]
      ],
      [
       [
        {
         "t": "isoh.gov.sk",
         "href": "https://www.isoh.gov.sk/en/uvod/registre/zoznam-ozv-pre-obaly.html"
        }
       ]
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
         "t": "SLOPAK d.o.o.; INTERZERO d.o.o. (packaging waste, environmental permit); SUROVINA d.o.o. (packaging waste, environmental permit); DINOS d.d. (packaging waste, environmental permit); RECIKEL d.o.o. (packaging waste, environmental permit); EMBAKOM d.o.o. (packaging waste, environmental permit); 7 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "href": "https://www.gov.si/assets/ministrstva/MOPE/Okolje/Odpadki/Podatki/Odpadna-embalaza.pdf"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Envalora; Ambienvases; Implica; Recyclia Envases"
        }
       ]
      ],
      [
       [
        {
         "t": "Commercial and industrial packaging EPR since Jan 1, 2025, through systems authorized by MITECO."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Registro de Productores de Producto, packaging section (MITECO) · "
        },
        {
         "t": "official list",
         "href": "https://www.miteco.gob.es/es/calidad-y-evaluacion-ambiental/temas/prevencion-y-gestion-residuos/flujos/responsabilidad-ampliada.html"
        }
       ]
      ],
      [
       [
        {
         "t": "miteco.gob.es",
         "href": "https://www.miteco.gob.es/es/calidad-y-evaluacion-ambiental/temas/prevencion-y-gestion-residuos/flujos/responsabilidad-ampliada.html"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "NPA (Naringslivets Producentansvar i Sverige AB); TMResponsibility AB (TMR)"
        }
       ]
      ],
      [
       [
        {
         "t": "Two approved PROs; NPA holds most business packaging and runs free collection points for businesses."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Naturvardsverket (approves PROs) · "
        },
        {
         "t": "official list",
         "href": "https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/producentansvar-for-forpackningar/producentansvarsorganisationer-for-forpackningar/"
        }
       ]
      ],
      [
       [
        {
         "t": "naturvardsverket.se",
         "href": "https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/producentansvar-for-forpackningar/producentansvarsorganisationer-for-forpackningar/"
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
         "t": "What to know"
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
         "t": "Albania"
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
         "t": "register: National Environment Agency (AKM) state register of producers and SHPZPs (Art.…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/alb242132.pdf"
        }
       ]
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
         "t": "Operator of Secondary Material Resources (Оператор вторичных…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Operator, created by the Ministry of Housing and Communal Services"
        }
       ]
      ],
      [
       [
        {
         "t": "vtoroperator.by",
         "href": "https://vtoroperator.by/rop/"
        }
       ]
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
         "t": "Ekopak d.o.o.; Eko život d.o.o.; Federation of BiH Environmental Fund (Fee for obligors outside an operator system)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Federal Ministry of Environment and Tourism / FBiH Environmental Fund"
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
         "t": "Úrvinnslusjóður (Recycling Fund)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Skatturinn (customs entry / VAT) collects the fee; Úrvinnslusjóður administers…"
        }
       ]
      ],
      [
       [
        {
         "t": "urvinnslusjodur.is",
         "href": "https://www.urvinnslusjodur.is/"
        }
       ]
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
         "t": "A.P. \"Moldcontrol\"; Fundația \"ECO SAVE\"; A.O. \"Smart Green Group\"; A.O. \"REGREEN MOLDOVA\"; A.O. \"PRO REP UP\"; A.O. \"Reciclare\"; 9 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (list of EPR-covered producers; proof of collective system… · "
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
         "href": "https://am.gov.md/ro"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environmental Administration, Ministry of Environment and Physical Planning… · not yet confirmed from an official source"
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
         "t": "Grønt Punkt Norge; Treretur AS"
        }
       ]
      ],
      [
       [
        {
         "t": "Anyone placing packaging on the market must join an approved PRO, whatever the quantity; wood packaging through Treretur."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Miljødirektoratet approves PROs; PRO member lists · "
        },
        {
         "t": "official list",
         "href": "https://www.miljodirektoratet.no/ansvarsomrader/avfall/Returordninger-avfall/emballasje/produsentanvarsselskap/"
        }
       ]
      ],
      [
       [
        {
         "t": "miljodirektoratet.no",
         "href": "https://www.miljodirektoratet.no/ansvarsomrader/avfall/Returordninger-avfall/emballasje/produsent/"
        }
       ]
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Rosprirodnadzor (eco-fee administrator)"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycle to the government's normative yourself or pay the eco-fee per tonne."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Rosprirodnadzor (annual report and payment, due 15 April)"
        }
       ]
      ],
      [
       [
        {
         "t": "its.1c.ru",
         "href": "https://its.1c.ru/db/content/newsclar/src/500536.htm"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Sekopak; Ekostar Pak (licensed packaging operator)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environmental Protection (public registers); Environmental… · "
        },
        {
         "t": "official list",
         "href": "https://www.ekologija.gov.rs/servisni-hub/javni-registri/"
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
         "t": "Ambalaj Bilgi Sistemi (Packaging Information System), Ministry of…; Geri Kazanım Katılım Payı (GEKAP), paid to the tax office"
        }
       ]
      ],
      [
       [
        {
         "t": "Register in the Packaging Information System and pay the GEKAP recovery share to the tax office."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ambalaj Bilgi Sistemi (Ministry); GEKAP to the tax office"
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "B2B packaging carries recycling evidence (PRNs/PERNs) only, with no disposal fee; obligations start at £1m turnover and 25 t. A compliance scheme is optional."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (England), SEPA (Scotland), Natural Resources Wales, NIEA… · "
        },
        {
         "t": "official list",
         "href": "https://www.gov.uk/government/collections/extended-producer-responsibility-for-packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/collections/extended-producer-responsibility-for-packaging"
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
         "t": "What to know"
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
         "t": "T.M.I.R. (Tamir) Packaging Recycling Corporation"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environmental Protection (Producer Responsibility Laws…"
        }
       ]
      ],
      [
       [
        {
         "t": "pro-e.org",
         "href": "https://www.pro-e.org/country/2088/israel"
        }
       ]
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
         "t": "register: EPR Unit at the Ministry of Environment (Art. 5(b)); payments into a dedicated…"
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
         "t": "not yet confirmed from an official source"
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
         "t": "What to know"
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
         "t": "Algeria"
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
         "t": "Eco-Jem (public packaging take-back system, run by the Agence…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Agence nationale des déchets (AND)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/alg44405.pdf"
        }
       ]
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: Ministry of Environment (MINEPDED): environmental permit (Art. 4)"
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
         "t": "Ethiopia"
        }
       ]
      ],
      [
       [
        {
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: No producer register in the Proclamation; Art. 21(1) certificate of competence…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/eth240593.pdf"
        }
       ]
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
         "t": "Packaging Producer Responsibility Organization (PAKPRO) (packaging, focus on post-consumer packaging); Kenya Extended Producer Responsibility Organization (KEPRO); Kenya Hazardous Waste Producer Responsibility Organization (KEHAPRO)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: NEMA (producers register, EPR import certificate via NESW, annual licence) · "
        },
        {
         "t": "official list",
         "href": "https://nema.go.ke/extended-producer-responsibility-epr/"
        }
       ]
      ],
      [
       [
        {
         "t": "nema.go.ke",
         "href": "https://nema.go.ke/extended-producer-responsibility-epr/"
        }
       ]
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: Ministry of Land and Environment (producers register); TAE paid at customs or… · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "clubofmozambique.com",
         "href": "https://clubofmozambique.com/news/mozambique-to-charge-environmental-levy-on-packaging-meet-the-tae-278790/"
        }
       ]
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
         "t": "Mixed"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Register with NESREA and with a PRO (Reg. 22(1)(b)); existing operators had… · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/nig246632.pdf"
        }
       ]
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
         "t": "Polyco (polyolefin/plastic packaging); Circular Energy PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "Register with DFFE and join a PRO or run your own scheme; timber packaging, plastic pallets and large bulk containers are out of scope."
        }
       ]
      ],
      [
       [
        {
         "t": "register: DFFE (producer and PRO registration via SAWIC) · "
        },
        {
         "t": "official list",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202611/55679gon8145.pdf"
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: National Environment Management Authority (NEMA Uganda)"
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: ZEMA (registration)"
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
         "t": "What to know"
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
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
         "t": "register: Department of Environment lists obligated entities in phases (large in years… · "
        },
        {
         "t": "official list",
         "href": "https://www.dpp.gov.bd/bgpress/index.php/document/get_extraordinary/62642"
        }
       ]
      ],
      [
       [
        {
         "t": "dpp.gov.bd",
         "href": "http://www.dpp.gov.bd/upload_file/gazettes/62642_41454.pdf"
        }
       ]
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Register on the CPCB portal and meet targets by buying EPR certificates from registered plastic waste processors."
        }
       ]
      ],
      [
       [
        {
         "t": "register: CPCB centralised online EPR portal (producers, importers and brand owners…"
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: KLH/BPLH roadmap submission (Permen LHK P.75/2019); central producer registry…"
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
         "t": "JSC Zhasyl Damu (ROP operator)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EcoQolday information system (operator)"
        }
       ]
      ],
      [
       [
        {
         "t": "recycle.kz",
         "href": "https://www.recycle.kz"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mongolia"
        }
       ]
      ],
      [
       [
        {
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mon186338.pdf"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Large enterprises run their own EPR program, form a collective or join a PRO, and register it with the environment agency; plastic packaging only."
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPR Registry kept by the National Ecology Center, DENR-EMB (epr.emb.gov.ph…"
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
         "t": "Uzbekistan"
        }
       ]
      ],
      [
       [
        {
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "lex.uz",
         "href": "https://lex.uz/ru/docs/6479136"
        }
       ]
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
         "t": "Vietnam Environmental Protection Fund (VEPF)"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycle to the set rate yourself or contribute to the Vietnam Environmental Protection Fund (Decree 110/2026)."
        }
       ]
      ],
      [
       [
        {
         "t": "register: National EPR system (declaration) before 1 April; Ministry of Agriculture and…"
        }
       ]
      ],
      [
       [
        {
         "t": "moit.gov.vn",
         "href": "https://moit.gov.vn/phat-trien-ben-vung/epr-viet-nam-hoan-thien-khung-phap-ly-voi-nghi-dinh-110-2026-nd-cp.html"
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
         "t": "What to know"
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
         "t": "Argentina"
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
         "t": "Fundación CampoLimpio; BROMETAN S.R.L. / TRICAL ARGENTINA S.R.L. (empty phytosanitary containers); ECOTECINTEROCEÁNICA S.R.L. (empty phytosanitary containers)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: SENASA phytosanitary product registry; each system approved by the province · "
        },
        {
         "t": "official list",
         "href": "https://www.argentina.gob.ar/ambiente/control/fitosanitarios"
        }
       ]
      ],
      [
       [
        {
         "t": "argentina.gob.ar",
         "href": "https://www.argentina.gob.ar/ambiente/control/fitosanitarios"
        }
       ]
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
         "t": "Run an individual reverse-logistics system or hand the duty to an approved collective entity; covers tertiary plastic packaging."
        }
       ]
      ],
      [
       [
        {
         "t": "register: SINIR (annual results report by 30 July); entidades gestoras are habilitated…"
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Corporación PROREP; Asociación Campo Limpio"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-household packaging goes through approved collective or individual management systems."
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministerio del Medio Ambiente, approved management systems list (RETC) · "
        },
        {
         "t": "official list",
         "href": "http://datosretc.mma.gob.cl/dataset/sistemas-de-gestion-aprobados"
        }
       ]
      ],
      [
       [
        {
         "t": "datosretc.mma.gob.cl",
         "href": "http://datosretc.mma.gob.cl/dataset/sistemas-de-gestion-aprobados"
        }
       ]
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
         "t": "File an individual or collective plan with ANLA; wood packaging is excluded."
        }
       ]
      ],
      [
       [
        {
         "t": "register: ANLA (packaging environmental management plans, filed via VITAL) · "
        },
        {
         "t": "official list",
         "href": "https://www.anla.gov.co/metarep/documentos-rep"
        }
       ]
      ],
      [
       [
        {
         "t": "anla.gov.co",
         "href": "https://www.anla.gov.co/tramites-y-servicios/permisos-tramites-ambientales/pge-preguntas-frecuentes"
        }
       ]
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: Ministerio de Salud, SINIGIR platform (compliance plans and reports)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/cos191036.pdf"
        }
       ]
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
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: Ministerio del Ambiente (Plan de Manejo Ambiental approval); AGROCALIDAD…"
        }
       ]
      ],
      [
       [
        {
         "t": "gob.ec",
         "href": "https://www.gob.ec/mae/tramites/emision-pronunciamiento-plan-manejo-ambiental-plaguicidas-uso-agricola"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paraguay"
        }
       ]
      ],
      [
       [
        {
         "t": "Own take-back or plan"
        }
       ]
      ],
      [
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
         "t": "register: SENAVE (authority); SEAM/MADES environmental licence for recyclers"
        }
       ]
      ],
      [
       [
        {
         "t": "paraguay.justia.com",
         "href": "https://paraguay.justia.com/nacionales/leyes/ley-3742-dec-10-2009/gdoc"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Campo Limpio (Asociación Civil); CEV (Cámara de Especialidades Veterinarias) (veterinary product containers)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministerio de Ambiente · "
        },
        {
         "t": "official list",
         "href": "https://www.gub.uy/ministerio-ambiente/politicas-y-gestion/gestion-residuos-derivados-del-uso-productos-quimicos-biologicos-actividad"
        }
       ]
      ],
      [
       [
        {
         "t": "gub.uy",
         "href": "https://www.gub.uy/ministerio-ambiente/politicas-y-gestion/gestion-residuos-derivados-del-uso-productos-quimicos-biologicos-actividad"
        }
       ]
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
         "t": "register: Registro de Productores (RePROD) at the Ministerio del Poder Popular para el…"
        }
       ]
      ],
      [
       [
        {
         "t": "traviesoevans.com",
         "href": "http://www.traviesoevans.com/memos/Gaceta-Oficial-42011-NORMAS-RESPONSABILIDAD%20PRODUCTOR-ENVASES-NEUMATICOS.pdf"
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
         "t": "What to know"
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); APCO (national); states regulate non-signatories"
        }
       ]
      ],
      [
       [
        {
         "t": "Brand owners with turnover of AUD 5m or more sign the Packaging Covenant or are regulated by their state under the NEPM."
        }
       ]
      ],
      [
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
         "href": "https://apco.org.au/become-a-member"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); ACT government (regulator under ACT NEPM instrument)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: No producer register; non-signatory brand owners (Australian turnover of $5m…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.act.gov.au",
         "href": "https://www.legislation.act.gov.au/DownloadFile/di/2020-256/current/PDF/2020-256.PDF"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); NSW Environment Protection Authority"
        }
       ]
      ],
      [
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
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/Packaging"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); Queensland Department of Environment (chief executive is regulator)"
        }
       ]
      ],
      [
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
         "t": "legislation.qld.gov.au",
         "href": "https://www.legislation.qld.gov.au/view/whole/html/inforce/2026-07-01/sl-2023-0127"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); SA Environment Protection Authority"
        }
       ]
      ],
      [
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); EPA Tasmania"
        }
       ]
      ],
      [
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); EPA Victoria"
        }
       ]
      ],
      [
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
         "href": "https://www.epa.vic.gov.au/manage-used-packaging-materials"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Australian Packaging Covenant Organisation (APCO) (all packaging incl. B2B, covenant signatories); Department of Water and Environmental Regulation (DWER)"
        }
       ]
      ],
      [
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
     "t": "What must happen to pallets, drums and film once used: reuse and pooling duties, who must take used transport packaging back, the recycling targets for wood, plastic and metal packaging, and bans on landfilling or burning it. EU members apply the EU's packaging targets and PPWR's reuse rules (first table); their rows show what they add."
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "From Jan 1, 2030 operators using pallets, boxes, crates, drums, IBCs, pails, pallet wrap and straps must make at least 40% of that transport packaging reusable within a re-use system (art. 29(1))…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 25% of wood packaging waste by end-2025; 30% by end-2030 (wood packaging (pallets, crates)); Recycling: 70% of ferrous metals in packaging waste by end-2025; 80% by end-2030 (steel drums, strapping); Recycling: 50% of plastic in packaging waste by end-2025; 55% by end-2030 (stretch/shrink film, plastic pallets and crates, drums)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Landfill Directive 1999/31/EC art. 5 as amended by 2018/850: Member States shall endeavour to ensure that from 2030 waste suitable for recycling or other recovery is…"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "Massachusetts"
        }
       ]
      ],
      [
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
         "t": "Landfill: Wood is banned from landfills only (not combustion), 310 CMR 19.017, since Jul 1, 2006; recyclable paper (incl. corrugated) and single-polymer plastics are also banned…"
        }
       ]
      ],
      [
       [
        {
         "t": "law.cornell.edu",
         "href": "https://www.law.cornell.edu/regulations/massachusetts/310-CMR-19-017"
        }
       ]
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
         "t": "Landfill: Wooden pallets may not be disposed of in landfills, except landfills permitted to accept only construction and demolition debris (G.S. 130A-309.10(f)(12))."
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
         "t": "Recycling: 25% by 2028, 50% by 2040, 70% by 2050 statewide (plastic packaging and plastic food serviceware (includes pallet wrap, HDPE pails))"
        }
       ]
      ],
      [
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
         "t": "Vermont"
        }
       ]
      ],
      [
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
         "t": "Landfill: Landfill disposal of 'wood waste' banned from Jul 1, 2016 (10 V.S.A. 6621a(a)); mandated recyclables banned from Jul 1, 2015. Pallets are not named."
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.vermont.gov",
         "href": "https://legislature.vermont.gov/statutes/section/10/159/06621a"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Wisconsin"
        }
       ]
      ],
      [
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
         "t": "Landfill and incineration: Corrugated paper or other container board, foam polystyrene packaging and plastic containers may not be landfilled, converted to fuel or burned at solid waste treatment…"
        }
       ]
      ],
      [
       [
        {
         "t": "docs.legis.wisconsin.gov",
         "href": "https://docs.legis.wisconsin.gov/document/statutes/287.07"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "Large generators (over 10 t/yr per waste stream) must register and run a management plan: wooden pallets in federal transport and department stores/malls/supermarkets/wholesale markets; polyethylene…"
        }
       ]
      ],
      [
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
         "t": "dof.gob.mx",
         "href": "https://dof.gob.mx/nota_detalle.php?codigo=5286505&fecha=01/02/2013"
        }
       ]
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
         "t": "Producers fund collection of ICI packaging through ÉEQ; phase 1 (2025 market data) covers only secondary cardboard for street-front shops and restaurants."
        }
       ]
      ],
      [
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
         "t": "eeq.ca",
         "href": "https://www.eeq.ca/assets/pdf/Guide-ICI_2026_01_VF.pdf"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "Verpackungsverordnung 2014 (BGBl. II 184/2014) § 10 lets commercial packaging taken back be reused (§ 3 Z 9) before recovery; no national reuse quota for transport packaging found."
        }
       ]
      ],
      [
       [
        {
         "t": "VVO 2014 § 10(1): manufacturers, importers, fillers and distributors of commercial (incl. transport) packaging must take it back free of charge after use unless it is delivered directly to…"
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
         "t": "ris.bka.gv.at",
         "href": "https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2014_II_184/BGBLA_2014_II_184.html"
        }
       ]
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
         "t": "Landfill and incineration: VLAREMA (Flanders) Afdeling 4.5 sets specific landfill and incineration bans on listed waste streams, including an incineration ban for mixed waste that can be sorted…"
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
         "t": "Art. 43: persons placing packaged goods in packaging under a deposit or other reuse system must take that packaging back; no national reuse quota (art. 36(1) only requires individual-compliance…"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 35: producers complying individually, and all their distributors including final sellers, must take back at the point of sale the waste from use of their products; art. 19: commercial…"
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
         "t": "Landfill and incineration: Art. 20 bans landfilling, incineration without energy recovery and any other disposal of packaging waste that can be recycled or otherwise recovered. Art. 9(3) also…"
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
         "t": "Landfill: Zakon o gospodarenju otpadom (NN 84/21) art. 39(1)(9): separately collected waste intended for preparation for reuse and recycling may not be landfilled, except…"
        }
       ]
      ],
      [
       [
        {
         "t": "narodne-novine.nn.hr",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2021_07_84_1554.html"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Packers and importers of packaged products must collect and sort their packaging waste and send it to reuse or approved facilities; distributors must collect packaging waste or used packaging…"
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
         "t": "moa.gov.cy",
         "href": "https://www.moa.gov.cy/moa/environment/environmentnew.nsf/All/B1AFADC1D4C1F89FC22587DB0024CCA3/$file/20211220%20-%20OFFICIAL%20-%20MWMP%20Greek.pdf"
        }
       ]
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
         "t": "Landfill: Act 541/2020 § 40: from Jan 1, 2030 a landfill operator may not accept waste with a calorific value above 6.5 MJ/kg of dry matter, above the biological stability limit…"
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
         "t": "Producers of reusable packaging must arrange take-back of the packaging waste once it stops being reused (BEK 851/2026 s.63). Plastic crates and pallets may circulate in a closed, controlled chain…"
        }
       ]
      ],
      [
       [
        {
         "t": "s.64: a producer may run its own take-back scheme (collection from or drop-off by the end user) for its own and similar packaging; s.63 duty for reusable packaging; commercial packaging waste…"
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
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2026/851"
        }
       ]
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
         "t": "No national reuse quota; the Packaging Act only requires that reusable packaging be designed for repeated use and that its reuse procedure be set by ministerial regulation."
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging Act § 20(1): packaging undertakings must accept the return of the transport packaging and grouped packaging of their goods free of charge; § 20(2^2): an undertaking placing packaged goods…"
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
         "t": "riigiteataja.ee",
         "href": "https://www.riigiteataja.ee/en/tolge/xml/527122023010"
        }
       ]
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
         "t": "Government Decree 1029/2021 § 7: producers must ensure at least 90% by weight of packaging placed on the market is reused or recycled each year (national, on top of the EU recycling rates)…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; Recycling: 90% by weight of packaging placed on the market must be reused or recycled each year"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Government Decree on Landfills 331/2013 § 28 (as amended 1030/2021): only non-hazardous waste whose biodegradable and other organic content is at most 10% (TOC or loss…"
        }
       ]
      ],
      [
       [
        {
         "t": "opendata.finlex.fi",
         "href": "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute-consolidated/2021/1029/fin@"
        }
       ]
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
         "t": "Arrete of Dec 2, 2025 (specifications for the professional-packaging EPR eco-organisations): by 2030, 40% of transport packaging and sales packaging used for transport (pallets, crates, drums, IBCs…"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree 2025-1081 (R. 543-64, R. 543-67) makes eco-organisations cover the costs of managing professional packaging waste and reusable professional packaging collected from businesses. Where a local…"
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
         "t": "aida.ineris.fr",
         "href": "https://aida.ineris.fr/reglementation/arrete-021225-portant-cahier-charges-eco-organismes-systemes-individuels-organismes"
        }
       ]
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
         "t": "Under VerpackDG § 39(3) manufacturers and downstream distributors who take back used packaging must send it to reuse or recovery meeting § 42(5), and §39(1)(6) extends take-back to reusable…"
        }
       ]
      ],
      [
       [
        {
         "t": "VerpackDG § 39(1): manufacturers and downstream distributors must collect separately and take back free of charge, at or near the place of handover, used emptied transport packaging (and sales/outer…"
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
         "t": "Incineration: AltholzV § 9: waste wood that is not recovered must go to an approved thermal treatment plant, i.e. it cannot be landfilled; AltholzV § 3 and Annex I set which wood…"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/verpackdg/__39.html"
        }
       ]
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
         "t": "Law 4819/2021 art. 81: producers placing reusable packaging on the market must declare quantities to EOAN each year through the national producer register, and reuse systems must be certified under…"
        }
       ]
      ],
      [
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
         "t": "dsanet.gr",
         "href": "https://dsanet.gr/Epikairothta/Nomothesia/n4819.htm"
        }
       ]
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
         "t": "Waste Act (Ht.) § 23(4): where a law, government decree or EU act requires it, a producer must set up and run a network enabling reuse of the product and its packaging; no fixed national reuse quota…"
        }
       ]
      ],
      [
       [
        {
         "t": "Ht. § 24 lets a law or government decree oblige producers to take back products and their packaging waste. Government Decree 80/2023 (EPR rules) lists collective or transport packaging (general and…"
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
         "t": "net.jogtar.hu",
         "href": "https://net.jogtar.hu/jogszabaly?docid=A2300080.KOR"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "S.I. 282/2014 (Packaging Regulations) regs. 10-11: major producers (importers and packer/fillers above the size threshold) must accept or collect packaging waste, including back-door secondary and…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; Recycling: Packaging waste: 60% recovered and 55% recycled by weight of packaging supplied, per major producer per quarter"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "D.Lgs. 152/2006 art. 221(10)(a): producers and users bear the costs of reuse or take-back of used secondary and tertiary packaging; no numeric national reuse quota for pallets found in the text read."
        }
       ]
      ],
      [
       [
        {
         "t": "D.Lgs. 152/2006 art. 221(3)-(4): producers must organise take-back of used packaging and collection of secondary and tertiary packaging waste on private premises (own system, CONAI consortium or…"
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
         "t": "brocardi.it",
         "href": "https://www.brocardi.it/codice-dell-ambiente/parte-quarta/titolo-ii/art221.html"
        }
       ]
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
         "t": "Packaging Law s. 8: reusable packaging must keep its physical properties for reuse and be restorable to its original function; s. 12(2)-(3) provide for acceptance or collection of reusable packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "No take-back duty for transport packaging. The packer is responsible for managing the packaging waste from its own activities (s. 13(1)), alone or through a packaging manager (s. 15(1)); packers…"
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
         "t": "Law IX-517 art. 3 ranks reuse second after prevention; art. 4(4) sets design requirements for reusable packaging; art. 11 provides deposits where the Government designates deposit packaging. No…"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 7: producers and importers must ensure that empty transport, grouped and sales packaging and its waste are managed by the waste hierarchy and that Government-set collection, recycling and reuse…"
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
         "t": "e-seimas.lrs.lt",
         "href": "https://e-seimas.lrs.lt/rs/legalact/TAD/TAIS.161216/format/ISO_PDF/"
        }
       ]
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
         "t": "Packaging Law of Mar 21, 2017 art. 5bis (as in the coordinated text): the minister may conclude environmental agreements to raise the share of reusable packaging, which can include deposit systems…"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 7(2)(b): for non-household packaging waste, the packaging responsible parties, or third parties acting for them, must ensure its collection; art. 7(1): take-back or collection systems must be…"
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
         "t": "wdocs-pub.chd.lu",
         "href": "https://wdocs-pub.chd.lu/docs/compilation/docpa/pdf/7654_Dossier_Complet.pdf"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "L.N. S.L. 504.72 (a search lead, not opened) reportedly requires self-compliant producers to agree with distributors to collect back 'back-end store' packaging left at warehouses and distributors."
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; Recycling: Self-compliant producers or authorised recovery organisations must attain the Schedule 3 recycling targets for transport…"
        }
       ]
      ],
      [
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
         "href": "https://legislation.mt/getpdf/676e59e30dba9f095076baa3"
        }
       ]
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
         "t": "EU baseline; Recycling: Besluit beheer verpakkingen 2014 art. 6: each producer/importer must see that 70% by weight of the packaging it puts on the…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Wm / Besluit stortplaatsen en stortverboden afvalstoffen (Bssa): a landfill ban applies to reusable or combustible wastes on its list (45 categories after the 2021…"
        }
       ]
      ],
      [
       [
        {
         "t": "zoek.officielebekendmakingen.nl",
         "href": "https://zoek.officielebekendmakingen.nl/stb-2014-409.pdf"
        }
       ]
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
         "t": "EU baseline; Recycling: Packaging waste recycling levels in 2030: 70% overall, 55% plastic, 80% ferrous metals, 85% paper and board, 30% wood"
        }
       ]
      ],
      [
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
         "t": "DL 152-D/2017 (consolidated text of Mar 26, 2024), arts 7(3) and 23: packers using reusable packaging must run a reuse system (deposit for consumer products); packers must collect reusable packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 22(2): primary, secondary and tertiary packaging whose use produces non-urban waste is outside the packaging EPR system; the waste producer (the business generating it) is responsible for…"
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
         "t": "Landfill and incineration: DL 102-D/2020 (landfill regime) art. 7(1): from 2030 no waste suitable for recycling or other recovery may be accepted at landfills, except where landfilling gives the…"
        }
       ]
      ],
      [
       [
        {
         "t": "madeira.gov.pt",
         "href": "https://www.madeira.gov.pt//Portals/19/Documentos/Legislacao/DL_102-D_2020_RG_Gest%C3%A3o_Res%C3%ADduos.pdf"
        }
       ]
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
         "t": "Law 249/2015 art. 10 (ministry copy of the 2015 text): producers and sellers of products in reusable packaging must apply a deposit system, and producers must organise a collection system for…"
        }
       ]
      ],
      [
       [
        {
         "t": "Law 249/2015 art. 16(1): businesses placing packaged products on the market are responsible for waste from primary, secondary and tertiary packaging, met individually or by contract with an operator…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; Recovery: min 60% recovery or energy-incineration; min 55% recycling; glass 60%, paper/board 60%, metal 50%, wood 15%, plastic 22.5%"
        }
       ]
      ],
      [
       [
        {
         "t": "—: Art. 16(14): mixing separately collected packaging waste is prohibited, as is handing it over for final landfill, except residues from collection or sorting that cannot…"
        }
       ]
      ],
      [
       [
        {
         "t": "fao.org",
         "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC225397/"
        }
       ]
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
         "t": "Act 79/2015 § 54(4): reusable packaging counts towards the producer's obligations only once, when first used, except wooden pallets, which count only when they become waste; deposit and take-back of…"
        }
       ]
      ],
      [
       [
        {
         "t": "No seller take-back duty for transport packaging. Packaging producers must arrange collection, transport, recovery and recycling of the waste from packaging they place on the market (§ 54(1)(d))…"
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
         "t": "Landfill and incineration: § 13: energy recovery of waste after sorting that can be recovered as material is prohibited (para. 13); landfilling is banned for untreated waste, separated EPR…"
        }
       ]
      ],
      [
       [
        {
         "t": "static.slov-lex.sk",
         "href": "https://static.slov-lex.sk/static/SK/ZZ/2015/79/20250101.html"
        }
       ]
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
         "t": "Decree on packaging and packaging waste (Uradni list RS 54/2021) art. 6: the national packaging programme must set measures to raise the share of returnable packaging placed on the market (deposit…"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 19: end users must hand non-municipal packaging waste (commercial and industrial, which includes transport packaging) to the packaging-waste company (DROE), unless the producer fulfils its EPR…"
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
         "t": "tax-fin-lex.si",
         "href": "https://tax-fin-lex.si/dokument/podrobnosti/b511e073-42b3-4093-bd5a-ce2a306e8220"
        }
       ]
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
         "t": "RD 1055/2022 art. 8(1)(d): reusable commercial and industrial packaging must reach 20% of all such packaging by weight in 2030 and 30% in 2035 (state-level targets, to be reviewed against the…"
        }
       ]
      ],
      [
       [
        {
         "t": "RD 1055/2022 sets a separate collection duty for commercial and industrial packaging waste under producer responsibility (art. 11: separate collection by material incl. wood and ferrous metals); no…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; Recycling: RD 1055/2022 art. 10: 25% wood and 70% ferrous metals in 2025; 30% wood and 80% ferrous metals in 2030 (plastic 50%/55%, paper…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "boe.es",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
        }
       ]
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
         "t": "Förordning (2022:1274) 7 kap. 1-3 §§: the producer responsibility organisation with the largest market share must run receiving points where businesses can leave sorted packaging waste (paper…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; Recycling: Wood packaging 25% in 2025-2029 and 30% from 2030; Recycling: Iron 70% through 2029, 80% after; other plastic packaging 50% through 2029, 55% after; paper and cardboard 85%"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Deponeringsförordningen (2001:512) 8 §: organic waste (incl. plastic waste and other waste containing organic carbon, 8 § item 6) and other combustible waste (item 8)…"
        }
       ]
      ],
      [
       [
        {
         "t": "riksdagen.se",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2001512-om-deponering-av-avfall_sfs-2001-512/"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers and importers of listed goods and packaging must ensure collection, neutralisation and/or use of the resulting waste, through their own system or by contract with the Operator of secondary…"
        }
       ]
      ],
      [
       [
        {
         "t": "Collection: at least 50% of plastic waste, 50% of paper and board waste (and of paper-based composite packaging) collected, neutralised and/or used; glass 70%…"
        }
       ]
      ],
      [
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
         "t": "Producers, importers, fillers/packers and distributors placing returnable packaging on the market must ensure its return and reuse through a deposit (kaucija) or otherwise, keep quarterly records of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers, importers, packers, distributors and final suppliers must set up a separate place to take back, collect, sort and store packaging waste taken back or arising in their own activity once…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 45% recovered and/or recycled (37% 2023, 39% 2024, 42% 2025, 44% 2026); then +3 points a year unless otherwise prescribed (all packaging); Recovery: 17% recovered and/or recycled (13% 2023 rising 1 point a year); then +1 point a year (wood); Recovery: 21% recovered and/or recycled (17% 2023 rising 1 point a year); then +1 point a year (plastic)"
        }
       ]
      ],
      [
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
        }
       ]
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
         "t": "Producers selling goods in reusable packaging must run a deposit system and take back the packaging, refunding the deposit (HG 561/2020 pts 33-36); renters of reusable pallets and crates answer for…"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers of packaged goods must ensure return of used packaging, or collect packaging waste from distributors through collective systems, at no charge to the distributor (pt 19)."
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 50% of packaging waste (all packaging incl. tertiary); Recycling: 45% overall; wood 10%, plastic 20%, metal 40%, paper/cardboard 50%, glass 45% (packaging by material)"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/mol204743.pdf"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Commercial packaging waste (incl. tertiary packaging) must be handed to a licensed collector or processor; producers must join an organized take-back and collection system (art. 62)."
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 50% of packaging placed on the market collected for recovery (all packaging); Recycling: 35% overall; wood 10%, plastic 22.5%, metal 50%, paper/cardboard 40%, glass 40% (packaging by material)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Art. 83(3) bans landfilling of waste, especially municipal waste suitable for recycling, unless landfill is the best environmental option."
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
         "t": "Norway"
        }
       ]
      ],
      [
       [
        {
         "t": "Repairing wood packaging for reuse counts toward the wood recycling target (s. 7-10 third para., s. 7-11); no reuse quota."
        }
       ]
      ],
      [
       [
        {
         "t": "Producers must have an approved PRO arrange separate collection of business and municipal packaging waste nationwide and continuously (s. 7-9 a), enough to meet the targets."
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: wood 25%, plastic 47%, ferrous metal 70%, brown paper 80% (wood (pallets), plastic (film), steel (drums), paper packaging); Recycling: wood 30%, plastic 52%, ferrous metal 80%, brown paper 90% (same materials)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Chapter 9 s. 9-4 bans landfilling of certain waste types."
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-930/KAPITTEL_7"
        }
       ]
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
         "t": "Returnable packaging under a guaranteed return system is exempt from the targets (art. 30); the Plan sets reuse targets."
        }
       ]
      ],
      [
       [
        {
         "t": "Producers, importers, packers/fillers and suppliers must take back secondary and tertiary packaging waste free of charge at the end user's request; the end user may leave it at the point of purchase…"
        }
       ]
      ],
      [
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
         "t": "Türkiye"
        }
       ]
      ],
      [
       [
        {
         "t": "Reusable packaging falls under the deposit system (art. 18); art. 12(3)(b) requires reusable packaging to be fit for repeated use."
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 55% total (2021-2025), 65% (2026-2030), 70% (from 2031) (all packaging); Recycling: wood 25% to 2026, 30% from 2031; plastic 55%; metal 60% rising to 70%; paper/cardboard 75% rising to 85% (packaging by material)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Art. 20(2): packaging waste that can be recovered may not be sent to disposal facilities; art. 19(3): local authorities must keep packaging waste out of landfills."
        }
       ]
      ],
      [
       [
        {
         "t": "alomaliye.com",
         "href": "https://www.alomaliye.com/2021/06/26/yeni-ambalaj-atiklarinin-kontrolu-yonetmeligi/"
        }
       ]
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
         "t": "Recycling: wood 45%, plastic 55%, steel 80%, paper/board 75% (packaging by material incl. non-household); Recycling: wood 46%, plastic 57%, steel 81%, paper/board 77% (same materials); Recycling: wood 47%, plastic 59%, steel 82%, paper/board 79% (same materials)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: Wales only: all wood waste banned from landfill; separately collected recyclables banned from landfill and incineration (gov.wales, from Apr 6, 2024). England: none…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/how-to-comply-with-packaging-recycling-obligations-as-a-large-producer"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "Reusable packaging is defined (s. 2) and the recycling targets apply only to single-use packaging (s. 6); no reuse quota or pooling duty."
        }
       ]
      ],
      [
       [
        {
         "t": "Producers and importers must contract a recognized body (גוף מוכר) to meet their duties (s. 9(a)), unless exempted by the Director as able to comply alone (s. 9(e)) or selling 1,000 kg or less of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 60% of total single-use packaging weight (recovery may count up to 10 points) (all packaging); Recycling: 15% (wood); Recycling: 22.5% (plastic)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: From Jan 1, 2020 packaging waste may not be landfilled; the Director may allow landfilling for up to one year with ministerial approval where no reasonable recycling or…"
        }
       ]
      ],
      [
       [
        {
         "t": "fs.knesset.gov.il",
         "href": "https://fs.knesset.gov.il/18/law/18_lsr_301233.pdf"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Any holder of packaging waste from industrial or commercial products must recover it itself under authorisation, hand it to an approved recovery company that takes it back and collects it, or join…"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/alg44405.pdf"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Every manufacturer, importer or distributor of non-biodegradable packaging must set up a deposit (consigne) system to recover it for recycling, recovery or final disposal (art. 6)."
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Every producer must establish a take-back scheme, which may include a deposit refund system (reg 5(1)(a), Sustainable Waste Management (EPR) Regulations 2024)."
        }
       ]
      ],
      [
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
         "t": "Mozambique"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers and importers of packaging must run a direct system (including a deposit) or a contracted internal management system, or pay the packaging environmental fee (per law-firm summary… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "All manufacturers and importers in the plastic, rubber and foam sector must subscribe to an Extended Product Stewardship Programme including a Buy-Back Programme (reg 11)."
        }
       ]
      ],
      [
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
         "t": "South Africa"
        }
       ]
      ],
      [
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
         "t": "Recycling: metal packaging (aluminium, tinplate) 77.7% rising to 81.4% over years 1-5 (metal packaging); Collection: corrugated cases/kraft paper 60% rising to 80% over years 1-5 (paper packaging)"
        }
       ]
      ],
      [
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
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastics importers and manufacturers are responsible for take-back and recycling of their products (s. 98 NEA 2019); a product steward must run collection schemes and take back products after sale…"
        }
       ]
      ],
      [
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "Obligated entities must act to create reusable alternatives to their plastic products (para. 6(ঙ)) and may run deposit-refund and buy-back schemes to meet targets (para. 10(5))."
        }
       ]
      ],
      [
       [
        {
         "t": "Producers, importers and brand owners must manage plastic products after use (own collection and recycling, or jointly through a PRO); waste collected above target can be sold as plastic credits"
        }
       ]
      ],
      [
       [
        {
         "t": "Collection: 15% collection and 7.5% recycling (each listed plastic category (rigid, flexible incl. film, EPS, SUP, other)); Collection: 30% collection and 15% recycling (each listed plastic category)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "dpp.gov.bd",
         "href": "http://www.dpp.gov.bd/upload_file/gazettes/62642_41454.pdf"
        }
       ]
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
         "t": "Non-binding: 2020 NDRC/MEE opinions encourage recyclable, collapsible packaging and logistics delivery containers and a recycling system for reusable delivery containers; no number"
        }
       ]
      ],
      [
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
         "t": "Brand owners using Category I rigid plastic packaging must reuse it: for packaging of 4.9 L/kg or more used for products other than drinking water, 10% in 2025-26 and 2026-27, 15% from 2027-28…"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers, importers and brand owners (PIBOs) of plastic packaging carry EPR obligations to ensure collection and recycling against annual targets, registered on the CPCB portal"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Category I rigid 50% (2024-25), 60%, 70%, 80% from 2027-28 (rigid plastic packaging (drums, jerrycans, IBCs)); Recycling: Category II flexible and Category III multi-layered 30% (2024-25), 40%, 50%, 60% from 2027-28 (stretch/shrink film and other flexible or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Japan"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Business emitters of plastic waste must reduce it and promote recycling against ministerial judgement criteria (Art. 44); the Minister can guide and advise (Art. 45) and, for high-volume emitters…"
        }
       ]
      ],
      [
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
         "t": "laws.e-gov.go.jp",
         "href": "https://laws.e-gov.go.jp/api/1/lawdata/503AC0000000060"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers and importers owe the extended producer obligation (ROP) on listed packaging (film, plastic crates and drums, paper packaging, steel/aluminium drums), via utilization payment to the operator"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Environmental Code art. 351 (wastes not acceptable at landfills) bars: plastic, plastics and polyethylene waste and PET packaging; waste paper, cardboard and paper…"
        }
       ]
      ],
      [
       [
        {
         "t": "prg.kz",
         "href": "https://prg.kz/m/amp/document/39398025/23/3450000"
        }
       ]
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
         "t": "Large enterprises must recover or offset their plastic packaging footprint, through redemption, buy-back, offsetting or any method (Sec. 44-A, 44-F); no explicit take-back term"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 20% (2023), 40% (2024), 50% (2025), 60% (2026), 70% (2027), 80% from 2028 and every year after of plastic packaging footprint (plastic packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "lawphil.net",
         "href": "https://lawphil.net/statutes/repacts/ra2022/ra_11898_2022.html"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Manufacturers and importers (and sellers using packaging materials, where set by decree) of packaging materials designated by Presidential Decree must recover and recycle the resulting waste…"
        }
       ]
      ],
      [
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
         "t": "elaw.klri.re.kr",
         "href": "https://elaw.klri.re.kr/eng_service/lawViewContent.do?hseq=72358"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Uzbekistan"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "From Aug 1, 2026 a phased extended-responsibility system applies to producers and importers of listed packaging materials and goods, who must organise collection and recycling of the resulting waste…"
        }
       ]
      ],
      [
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
         "t": "lex.uz",
         "href": "https://lex.uz/docs/6479136"
        }
       ]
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
         "t": "Producers and importers of listed goods' commercial packaging (direct and outer) must meet mandatory recycling rates, by paying into the fund or self-recycling through collection points at…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: paper/carton 20%; iron and other metal 20%; aluminium 22%; rigid HDPE/LDPE/PP/PS 15%; rigid PET 22%; flexible plastic incl. shrink film 10%…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Registrants of plant-protection products must run a government-approved system to collect empty containers; users must return them to a transitory storage centre (CAT) within 1 year of purchase (Ley…"
        }
       ]
      ],
      [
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
         "t": "argentina.gob.ar",
         "href": "https://www.argentina.gob.ar/normativa/nacional/norma-266332/texto"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Ley 755 art. 38 puts producers and distributors under extended responsibility, which includes deposit, return and take-back mechanisms; it applies initially to PET bottles, polyethylene bags, tyres…"
        }
       ]
      ],
      [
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
         "t": "elaw.org",
         "href": "https://elaw.org/system/files/attachments/publicresource/BO_Ley755.pdf"
        }
       ]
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
         "t": "Returnable packaging: every 5% collected cuts the recovery target by 1 point, up to 50% of the target, until the Minister sets returnable targets (art. 32)."
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic packaging reverse logistics (primary, secondary and tertiary): manufacturers, importers, distributors and merchants must set up and run the system (Decree 12.688/2025 art. 16); agrochemical…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 32% of plastic packaging placed on the market in 2026, rising to 37% in 2030 and 50% in 2040 (national, by mass) (plastic packaging incl. tertiary…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers of non-household (including tertiary) packaging must meet collection and recovery targets through a management system (DS 12/2020 art. 23); industrial consumers choose to hand their…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: Non-household packaging, year 4 (2026): metal 51%, paper/board 65%, plastic 32%; year 9 onward: 70%, 85%, 55% (non-household packaging by material…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "bcn.cl",
         "href": "https://www.bcn.cl/leychile/navegar?idNorma=1157019"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers/importers of agrochemicals and lubricant oils: metal, plastic and glass agrochemical containers and plastic lubricant-oil containers are declared special-handling waste, separated from the…"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/cos191036.pdf"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Importers and manufacturers of agrochemicals must submit an integral management plan for agricultural plastic waste (plastic containers after triple rinse, greenhouse film and similar are special…"
        }
       ]
      ],
      [
       [
        {
         "t": "Collection: minimum 20% of product placed on the market in year 1, rising at least 5 points a year to a plan total of at least 85% of agricultural plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: Burying, burning or final disposal of agricultural plastic waste in the open field, and discharge into water bodies, is prohibited; treatment priority is recycling…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/ecu139959.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paraguay"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Users must triple-rinse, puncture and return empty pesticide containers to the collection centres named on the invoice; sellers must receive and store them; manufacturers and importers must file a…"
        }
       ]
      ],
      [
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
         "t": "bacn.gov.py",
         "href": "https://www.bacn.gov.py/leyes-paraguayas/2940/ley-n-3742-control-de-productos-fitosanitarios-de-uso-agricola"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Retailers and intermediaries must receive returned packaging of products they help place on the market (Ley 17.849 art. 7), but industrial, commercial and agricultural packaging is excluded (art. 2)."
        }
       ]
      ],
      [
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
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/leyes/17849-2004"
        }
       ]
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
         "t": "Producers of single-use packaging must use materials that ease return, reuse, biodegradability or effective recycling (art. 9)."
        }
       ]
      ],
      [
       [
        {
         "t": "Producers registered in RePROD must run take-back, collection, storage and transport through an individual (art. 5) or collective (art. 6) ProREP, set marked return points and a published…"
        }
       ]
      ],
      [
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
         "t": "traviesoevans.com",
         "href": "http://www.traviesoevans.com/memos/Gaceta-Oficial-42011-NORMAS-RESPONSABILIDAD%20PRODUCTOR-ENVASES-NEUMATICOS.pdf"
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
         "t": "Reuse or pooling"
        }
       ]
      ],
      [
       [
        {
         "t": "Take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling targets"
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
         "t": "Brand owners (turnover >= AUD 5m) that are not Covenant signatories must recover and reuse/recycle their consumer packaging, which includes distribution packaging such as pallet stretch film, shrink…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 70% of plastic packaging recycled or composted; 100% reusable, recyclable or compostable (voluntary, missed 2025, revised date to be set) (all…"
        }
       ]
      ],
      [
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
         "href": "https://apco.org.au/national-packaging-targets"
        }
       ]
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
         "t": "Recovered materials must be used in order of preference: reuse in the brand owner's own packaging, then use within Australia, then export ('Obligations')."
        }
       ]
      ],
      [
       [
        {
         "t": "Non-signatory brand owners must systematically recover the consumer packaging sold with their products and undertake or assure its reuse, recycling or energy recovery. Distribution packaging is in…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: at least 70% post-consumer recycling and 70% overall recovery for paper/cardboard, glass, steel, aluminium and plastics (all packaging); Recycling: 100% of packaging reusable, recyclable or compostable (all packaging)"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.act.gov.au/DownloadFile/di/2020-256/current/PDF/2020-256.PDF"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Brand owners with Australian gross income of $5m or more that are not compliant Australian Packaging Covenant signatories must recover 90% of packaging materials used to contain, protect, market…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 90% recovery of all materials used in packaging products; 100% of new and existing packaging reviewed against the Sustainable Packaging Guidelines…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/Packaging"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-complying brand owners given a s74 notice must achieve a 70% recovery rate of their consumer packaging material (s77(2)); in the notice year they must take reasonable steps to reach it (s76(2))"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 70% recovery rate of consumer packaging material per financial year, for notified non-complying brand owners (consumer packaging incl. distribution…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.qld.gov.au",
         "href": "https://www.legislation.qld.gov.au/view/whole/html/inforce/2026-07-01/sl-2023-0127"
        }
       ]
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
         "t": "Non-signatory brand owners must have action plans and keep records; the Used Packaging Materials Policy sets no recovery rate"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Environment Protection (Waste to Resources) Policy 2010 Sch 4 prohibits landfilling, statewide: cardboard and paper aggregated for recovery; metals (aluminium, copper…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.sa.gov.au",
         "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/pol/environment-protection-waste-to-resources-policy-2010/current/2010.-.un.pdf"
        }
       ]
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
         "t": "Directly regulated brand owners (income > AUD 5m, Tasmania HQ, not Covenant signatories) must prepare and carry out a Waste Action Plan with recovery targets and report progress"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-signatory brand owners must recover at least 70% of their packaging per material each financial year, ensure it is reused or recycled (in Australia where possible), tell consumers where to take…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 70% recovery per material each financial year (paper/cardboard, glass, steel, aluminium, plastics) (packaging of non-signatory brand owners (>= AUD…"
        }
       ]
      ],
      [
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
         "href": "https://www.epa.vic.gov.au/manage-used-packaging-materials"
        }
       ]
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
         "t": "Liable WA-headquartered brand owners must achieve an average recovery rate of 70% for all consumer packaging each financial year (Division 3 Targets), with an approved action plan"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 70% average recovery of consumer packaging each financial year (consumer packaging of liable brand owners (>= AUD 5m))"
        }
       ]
      ],
      [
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
   "text": "Rules by product"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each of the three products carries rules that have nothing to do with packaging fees. Wood pallets must meet plant-health standards when they cross a border. Drums are governed by dangerous-goods transport rules. For stretch film, the rules that matter are tax and recyclability."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Pallets",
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
       "t": "ISPM 15 treatment and mark.",
       "b": 1
      },
      {
       "t": " Wood packaging in international trade must be debarked and treated, then marked with the IPPC symbol, the country code, the producer code and the treatment code ("
      },
      {
       "t": "ISPM 15",
       "href": "https://www.fao.org/3/mb160e/mb160e.pdf"
      },
      {
       "t": "). Four treatments are allowed: – HT: heat to 56°C for 30 minutes. – DH: dielectric heating to 60°C for 1 minute. – MB: methyl bromide. – SF: sulfuryl fluoride."
      }
     ]
    ],
    [
     [
      {
       "t": "No 2024–2026 revision.",
       "b": 1
      },
      {
       "t": " The March 2026 meeting of the Commission on Phytosanitary Measures (CPM-20) only corrected the Spanish text ("
      },
      {
       "t": "CPM-20 report",
       "href": "https://assets.ippc.int/static/media/files/publication/en/2026/04/CPM-20_Final_Report_2026-03-27_En_738o1Lx.pdf"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "What ISPM 15 exempts:",
       "b": 1
      },
      {
       "t": " – Wood 6 mm thick or less. – Plywood, OSB and other glued or pressed wood. – Plastic and metal pallets (they are not wood)."
      }
     ]
    ],
    [
     [
      {
       "t": "Methyl bromide.",
       "b": 1
      },
      {
       "t": " It is banned for all uses in the EU, ISPM 15 treatment included, except for emergency use ("
      },
      {
       "t": "Reg. (EU) 2024/590",
       "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R0590"
      },
      {
       "t": "). EPAL forbids it on Euro pallets. Elsewhere the Montreal Protocol still allows it for quarantine use."
      }
     ]
    ],
    [
     [
      {
       "t": "Enforcement:",
       "b": 1
      },
      {
       "t": " – US: wood packaging without the mark can be sent back immediately ("
      },
      {
       "t": "7 CFR 319.40-3",
       "href": "https://www.ecfr.gov/current/title-7/section-319.40-3"
      },
      {
       "t": "). – EU: imports must carry the mark, and repairs must follow ISPM 15 ("
      },
      {
       "t": "Reg. 2016/2031 Arts. 43, 96–97",
       "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R2031"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "Pooling standards.",
       "b": 1
      },
      {
       "t": " No statute references the EPAL or EN 13698 pallet standards. EPAL pallets may only be repaired by licensed repairers ("
      },
      {
       "t": "EPAL",
       "href": "https://www.epal-pallets.org/eu-en/load-carriers/epal-euro-pallet"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "End of life:",
       "b": 1
      },
      {
       "t": " – Germany grades solid-wood pallets as waste wood class A I and pallets with composite parts as A III. Waste wood that is not recovered must be burned in a licensed plant, so it cannot be landfilled ("
      },
      {
       "t": "AltholzV",
       "href": "https://www.gesetze-im-internet.de/altholzv/BJNR330210002.html"
      },
      {
       "t": "). – Massachusetts has banned wood from landfill since Jul 1, 2006 ("
      },
      {
       "t": "310 CMR 19.017",
       "href": "https://www.law.cornell.edu/regulations/massachusetts/310-CMR-19-017"
      },
      {
       "t": "). – Wales bans all wood waste from landfill ("
      },
      {
       "t": "Welsh Government",
       "href": "https://www.gov.wales/workplace-recycling"
      },
      {
       "t": ")."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Drums and IBCs",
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
       "t": "Five-year limit on plastic for dangerous goods.",
       "b": 1
      },
      {
       "t": " Under ADR 4.1.1.15 and the IMDG Code, plastic drums and the plastic inner of an IBC are normally limited to five years for dangerous goods ("
      },
      {
       "t": "HSE",
       "href": "https://www.hse.gov.uk/cdg/manual/packaging.htm"
      },
      {
       "t": "). The US sets no age limit, but plastic packaging older than five years needs a leak retest before refilling ("
      },
      {
       "t": "49 CFR 173.28",
       "href": "https://www.ecfr.gov/current/title-49/section-173.28"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "Reconditioning and remanufacture.",
       "b": 1
      },
      {
       "t": " In the US a reconditioned steel drum is: – cleaned to bare metal; – restored to shape; – inspected; – remarked with the reconditioner's code, the year and \"R\" (49 CFR 173.28(c), 178.503(c))."
      }
     ]
    ],
    [
     [
      {
       "t": "Remanufacturers.",
       "b": 1
      },
      {
       "t": " A remanufacturer changes a drum's specification and counts as a manufacturer."
      }
     ]
    ],
    [
     [
      {
       "t": "IBC reuse.",
       "b": 1
      },
      {
       "t": " Any IBC except multiwall paper may be reused after a visual inspection ("
      },
      {
       "t": "49 CFR 173.35",
       "href": "https://www.ecfr.gov/current/title-49/section-173.35"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "\"RCRA empty\".",
       "b": 1
      },
      {
       "t": " A US drum that held hazardous waste is not itself hazardous waste once \"RCRA empty\". That means no more than 2.5 cm of residue, or 3% by weight for containers of 119 gallons or less ("
      },
      {
       "t": "40 CFR 261.7",
       "href": "https://www.ecfr.gov/current/title-40/section-261.7"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "PPWR exemption.",
       "b": 1
      },
      {
       "t": " Drums and IBCs carrying dangerous goods are outside PPWR's reuse, recycled-content and recyclability rules. Those carrying anything else are fully in scope."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Stretch and shrink film",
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
       "t": "Recyclability.",
       "b": 1
      },
      {
       "t": " Clear LLDPE stretch film is fully compatible with recycling under the RecyClass guidelines ("
      },
      {
       "t": "RecyClass, Mar 2026",
       "href": "https://recyclass.eu/wp-content/uploads/2026/04/RecyClass-DfR-Guidelines-Natural-PE-Films.pdf"
      },
      {
       "t": "). Features that lower the grade: – dark or black pigment; – PVC or PVDC layers; – mineral fillers that push density above 0.97 g/cm³; – oxo-degradable additives; – paper labels."
      }
     ]
    ],
    [
     [
      {
       "t": "Collection data.",
       "b": 1
      },
      {
       "t": " Stretch film is 17% of European PE and PP film demand and shrink film 13%. Of 5.7 Mt of film collected in 2020, 3.6 Mt came from commercial and industrial sources ("
      },
      {
       "t": "Plastics Recyclers Europe",
       "href": "https://www.plasticsrecyclers.eu/wp-content/uploads/2023/06/2023-Flexible-Films-Market-in-Europe_State-of-Play_June-2023.pdf"
      },
      {
       "t": ")."
      }
     ]
    ],
    [
     [
      {
       "t": "PFAS.",
       "b": 1
      },
      {
       "t": " The PPWR PFAS limit covers food-contact packaging only, so it does not reach stretch film."
      }
     ]
    ],
    [
     [
      {
       "t": "No transit-film ban in force.",
       "b": 1
      },
      {
       "t": " No law in force bans PVC stretch film. Recycled content is already required in India (10%) and Brazil (22%); the EU and Spain follow in 2030."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Deadlines"
  },
  {
   "k": "figure",
   "figure": "transit-timeline",
   "caption": "Transit-packaging deadlines by jurisdiction, 2027 to 2040, from the laws cited on this page"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "2027 is a year of fees and taxes: France's EPRO, the UK's higher Plastic Packaging Tax and probably Italy's plastic tax. 2030 is a year of design and reuse, when the PPWR rules for reuse, recycled content and recyclability all start together."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "What this means for a shipper"
  },
  {
   "k": "list",
   "ordered": true,
   "items": [
    [
     [
      {
       "t": "Count your reusable share now.",
       "b": 1
      },
      {
       "t": " From 2030, at least 40% of the transit packaging you use in the EU must be reusable, and moves between your own sites or within one member state must be 100% reusable. Pallet pools are the main route: France already lets poolers run their own approved systems."
      }
     ]
    ],
    [
     [
      {
       "t": "Budget for film, not wood.",
       "b": 1
      },
      {
       "t": " In most European B2B schemes film costs several times as much per tonne as wood or steel, and Spain taxes non-recycled film at €0.45/kg, film on imported pallets included."
      }
     ]
    ],
    [
     [
      {
       "t": "Join a French scheme before Jan 1, 2027.",
       "b": 1
      },
      {
       "t": " Professional packaging pays from that date through Citeo Pro, Léko Pro or Twiice. Reused packaging pays nothing once it has paid on first placing."
      }
     ]
    ],
    [
     [
      {
       "t": "Plan for German authorization by 2028.",
       "b": 1
      },
      {
       "t": " Suppliers of transport packaging need ZSVR authorization from Jan 1, 2028 unless they hand the duty to a PRO."
      }
     ]
    ],
    [
     [
      {
       "t": "Raise recycled content in film and plastic pallets.",
       "b": 1
      },
      {
       "t": " PPWR requires 35% from 2030; India and Brazil already require it."
      }
     ]
    ],
    [
     [
      {
       "t": "In the US, check state by state.",
       "b": 1
      },
      {
       "t": " California covers tertiary packaging; Oregon and Minnesota cover it with exemptions; Colorado, Washington and Maryland leave it out."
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
     "t": "Each figure above links to the page it came from. The primary texts behind most of this page:"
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
       "t": "EU:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "PPWR (EU) 2025/40",
       "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202500040"
      },
      {
       "t": ", "
      },
      {
       "t": "Delegated Decision 2026/429",
       "href": "https://eur-lex.europa.eu/eli/dec_del/2026/429/oj/eng"
      },
      {
       "t": ", "
      },
      {
       "t": "Commission guidance C(2026) 3702",
       "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=PI_COM%3AC%282026%293702"
      }
     ]
    ],
    [
     [
      {
       "t": "France:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "EPRO specifications, arrêté of Dec 2, 2025",
       "href": "https://aida.ineris.fr/reglementation/arrete-021225-portant-cahier-charges-eco-organismes-systemes-individuels-organismes"
      }
     ]
    ],
    [
     [
      {
       "t": "Germany:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "VerpackDG",
       "href": "https://www.gesetze-im-internet.de/verpackdg/VerpackDG.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Spain:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "RD 1055/2022",
       "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
      },
      {
       "t": ", "
      },
      {
       "t": "Ley 7/2022",
       "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
      }
     ]
    ],
    [
     [
      {
       "t": "UK:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "SI 2024/1332",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/regulation/8"
      },
      {
       "t": ", "
      },
      {
       "t": "HMRC Plastic Packaging Tax exemptions",
       "href": "https://www.gov.uk/guidance/check-which-plastic-packaging-is-exempt-from-plastic-packaging-tax"
      }
     ]
    ],
    [
     [
      {
       "t": "US:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "CalRecycle SB 54 regulations",
       "href": "https://www2.calrecycle.ca.gov/Docs/Web/138757"
      },
      {
       "t": ", "
      },
      {
       "t": "ORS 459A.863",
       "href": "https://oregon.public.law/statutes/ors_459A.863"
      },
      {
       "t": ", "
      },
      {
       "t": "CAA Oregon 2027 fees",
       "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/OR-2027FeeSchedule_1126.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "49 CFR 173.28",
       "href": "https://www.ecfr.gov/current/title-49/section-173.28"
      }
     ]
    ],
    [
     [
      {
       "t": "Rest of world:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "India G.S.R. 237(E)",
       "href": "https://nsearchives.nseindia.com/corporate/GANECOS_01042026102102_intimation_moef_notification.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Chile DS 12/2020",
       "href": "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=1157019"
      },
      {
       "t": ", "
      },
      {
       "t": "Brazil Decree 12.688/2025",
       "href": "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/D12688.htm"
      }
     ]
    ],
    [
     [
      {
       "t": "Material rules:",
       "b": 1
      },
      {
       "t": " "
      },
      {
       "t": "ISPM 15",
       "href": "https://www.fao.org/3/mb160e/mb160e.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "RecyClass PE film guidelines",
       "href": "https://recyclass.eu/wp-content/uploads/2026/04/RecyClass-DfR-Guidelines-Natural-PE-Films.pdf"
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Jurisdiction by jurisdiction",
     "b": 1
    }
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
       "href": "https://legislature.maine.gov/statutes/38/title38sec2146.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Massachusetts",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "mass.gov",
       "href": "https://www.mass.gov/guides/massdep-waste-disposal-bans"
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
       "href": "https://www.revisor.mn.gov/statutes/cite/115A.03"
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
       "href": "https://pub.njleg.state.nj.us/Bills/2020/PL21/391_.HTM"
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
       "t": "Oregon",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "circularactionalliance.org",
       "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/OR-2027FeeSchedule_1126.pdf"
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
       "t": "rules.sos.ri.gov",
       "href": "https://rules.sos.ri.gov/Regulations/part/250-140-20-1"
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
       "href": "https://legislature.vermont.gov/statutes/section/10/159/06621a"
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
       "href": "https://docs.legis.wisconsin.gov/statutes/statutes/287/ii/07/4"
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
       "t": "Canada (federal)",
       "b": 1
      },
      {
       "t": ": "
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
       "t": "congresotabasco.gob.mx",
       "href": "https://congresotabasco.gob.mx/wp-content/uploads/2026/07/Ley-para-la-Prevencion-y-Gestion-Integral-de-los-Residuos-del-Estado-de-Tabasco.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Prince Edward Island",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "princeedwardisland.ca",
       "href": "https://www.princeedwardisland.ca/sites/default/files/legislation/e09-10-environmental_protection_act_materials_stewardship_and_recycling_regulations.pdf"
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
       "href": "https://www.eeq.ca/assets/pdf/Guide-ICI_2026_01_VF.pdf"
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
       "href": "https://www.ris.bka.gv.at/"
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
       "t": "valipac.be",
       "href": "https://www.valipac.be/vous-netes-pas-client/"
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
       "href": "https://faolex.fao.org/docs/pdf/bul174972.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "strategy.bg",
       "href": "https://strategy.bg/bg/public-consultations/12303"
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
       "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2024_11_137_2258.html"
      },
      {
       "t": " · "
      },
      {
       "t": "fzoeu.hr",
       "href": "https://www.fzoeu.hr/UserDocsImages/Javna-Nabava2025/Odluka%20o%20naknadi%20gospodarenja%20otpadnom%20ambala%C5%BEom%20.pdf"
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
       "t": "greendot.com.cy",
       "href": "https://greendot.com.cy/packaging-definition-and-fees/packaging-fees/"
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
       "href": "https://www.retsinformation.dk/eli/lta/2026/851"
      },
      {
       "t": " · "
      },
      {
       "t": "vana.dk",
       "href": "https://www.vana.dk/en/membership/prices/vanas-base-prices/"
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
       "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
      },
      {
       "t": " · "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/dec_del/2026/429/oj/eng"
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
       "t": "rinkiin.fi",
       "href": "https://rinkiin.fi/app/uploads/2026/09/2026-Hinnasto-SPT.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "rinkiin.fi",
       "href": "https://rinkiin.fi/app/uploads/2026/10/FI-2027-Hinnasto-SPT.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "finlex.fi",
       "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/513"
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
       "t": "twiice.org",
       "href": "https://www.twiice.org/calculatrice/"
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
       "href": "https://www.gesetze-im-internet.de/verpackdg/VerpackDG.pdf"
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
       "href": "https://net.jogtar.hu/jogszabaly?docid=A2500033.ENM"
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
       "href": "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_2026_Fees_Sheet.pdf"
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
       "t": "conai.org",
       "href": "https://www.conai.org/news-e-press/imballaggi-in-plastica-definiti-i-nuovi-valori-del-contributo-ambientale-conai/"
      },
      {
       "t": " · "
      },
      {
       "t": "conai.org",
       "href": "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
      },
      {
       "t": " · "
      },
      {
       "t": "normattiva.it",
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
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
       "t": "e-seimas.lrs.lt",
       "href": "https://e-seimas.lrs.lt/"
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
       "t": "verpact.nl",
       "href": "https://www.verpact.nl/sites/default/files/2026-01/Beleid%202026_concept.pdf"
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
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/988/text.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "technical-regulation-information-system.ec.europa.eu",
       "href": "https://technical-regulation-information-system.ec.europa.eu/"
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
       "t": "diariodarepublica.pt",
       "href": "https://diariodarepublica.pt/"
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
       "t": "envalora.es",
       "href": "https://envalora.es/wp-content/uploads/2026/10/Envalora-Tarifas-RAP-2027.pdf"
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
       "t": "boe.es",
       "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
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
       "t": "admin.npa.se",
       "href": "https://admin.npa.se/wp-content/uploads/2026/12/Forpackningsavgifter-2026-och-2027-version-20261130-01-SWE.pdf"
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
       "t": "mjedisi.gov.al",
       "href": "https://mjedisi.gov.al/wp-content/uploads/2023/07/Dokumenti-i-Politikave-Strategjike_AL.pdf"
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
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
       "t": "Moldova",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mol221178.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mol204743.pdf"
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
       "t": "pakomak.mk",
       "href": "https://pakomak.mk/Pages/Index/vidovi_na_otpad"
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
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
       "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-930/KAPITTEL_7"
      },
      {
       "t": " · "
      },
      {
       "t": "grontpunkt.no",
       "href": "https://www.grontpunkt.no/medlemskap/vederlagssatser"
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
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
       "t": "Türkiye",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "alomaliye.com",
       "href": "https://www.alomaliye.com/2021/06/26/yeni-ambalaj-atiklarinin-kontrolu-yonetmeligi/"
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
       "t": "United Kingdom (UK-wide)",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
       "t": "Wales",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/contents"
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
       "t": "Israel",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "chamber.org.il",
       "href": "https://www.chamber.org.il/media/146151/תמיר-דף-מידע.pdf"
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
       "t": "Algeria",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/alg44405.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/alg45916.pdf"
      }
     ]
    ],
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
       "t": "Ethiopia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/eth240593.pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "nema.go.ke",
       "href": "https://nema.go.ke/wp-content/uploads/2025/02/AIR-QUALITY-AND-PLASTICS-LN-180-181_.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Malawi",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mlw247545.pdf"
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
       "href": "https://environment.govmu.org/Documents/Legislations/2025/waste-management-and-resource-recovery-act-2023_2.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Morocco",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "finances.gov.ma",
       "href": "https://www.finances.gov.ma/Publication/db/2012/1043_np_fr.pdf"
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
       "href": "https://faolex.fao.org/docs/pdf/uga192395.pdf"
      },
      {
       "t": " · "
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
    ],
    [
     [
      {
       "t": "Zimbabwe",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/zim171720.pdf"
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
       "t": "gov.cn",
       "href": "https://www.gov.cn/zhengce/zhengceku/2020-01/20/content_5470895.htm"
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
       "t": "egazette.gov.in",
       "href": "https://egazette.gov.in/WriteReadData/2026/271465.pdf"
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
       "t": "kemenlh.go.id",
       "href": "https://kemenlh.go.id/news/detail/bukan-hanya-menjual-klhbplh-minta-produsen-bertanggung-jawab-atas-jejak-sampah-produknya"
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
       "t": "laws.e-gov.go.jp",
       "href": "https://laws.e-gov.go.jp/law/503AC0000000060"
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
       "t": "Mongolia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "leap.unep.org",
       "href": "https://leap.unep.org/en/countries/mn/national-legislation/joint-order-no-429257-minister-nature-environment-and-tourism-and"
      }
     ]
    ],
    [
     [
      {
       "t": "Pakistan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/pak168042.pdf"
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
       "t": "korea.kr",
       "href": "https://www.korea.kr/news/policyNewsView.do?newsId=156619045"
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
       "t": "pcd.go.th",
       "href": "https://www.pcd.go.th/wp-content/uploads/2024/03/pcdnew-2024-03-18_04-37-26_350767.pdf"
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
       "t": "Bolivia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "elaw.org",
       "href": "https://elaw.org/system/files/attachments/publicresource/BO_Ley755.pdf"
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
       "t": "planalto.gov.br",
       "href": "https://www.planalto.gov.br/ccivil_03/leis/l9974.htm"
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
       "t": "bcn.cl",
       "href": "https://www.bcn.cl/leychile/navegar?idNorma=1157019"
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
       "t": "secretariasenado.gov.co",
       "href": "http://www.secretariasenado.gov.co/senado/basedoc/ley_2277_2022_pr001.html"
      },
      {
       "t": " · "
      },
      {
       "t": "minambiente.gov.co",
       "href": "https://www.minambiente.gov.co/wp-content/uploads/2021/08/resolucion-1407-de-2018.pdf"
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
       "href": "https://faolex.fao.org/docs/pdf/cos191036.pdf"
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
       "href": "https://faolex.fao.org/docs/pdf/ecu139959.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Paraguay",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "importlicensing.wto.org",
       "href": "https://www.importlicensing.wto.org/sites/default/files/members/115/Ley%20No.3742_09%20-%20Productos%20fitosanitarios%20de%20uso%20agr%C3%ADcola_10.12.2009.pdf"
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
       "href": "https://www.impo.com.uy/bases/leyes/17849-2004"
      }
     ]
    ],
    [
     [
      {
       "t": "Venezuela",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "traviesoevans.com",
       "href": "http://www.traviesoevans.com/memos/Gaceta-Oficial-42011-NORMAS-RESPONSABILIDAD%20PRODUCTOR-ENVASES-NEUMATICOS.pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "documents.packagingcovenant.org.au",
       "href": "https://documents.packagingcovenant.org.au/other-public-documents/APCO%20Member%20Fee%20Schedule%20-%20Australian%20Fees.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "apco.org.au",
       "href": "https://apco.org.au/national-packaging-targets"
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
       "href": "https://www.legislation.act.gov.au/DownloadFile/di/2020-256/current/PDF/2020-256.PDF"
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
       "t": "epa.nsw.gov.au",
       "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/Packaging"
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
       "t": "legislation.qld.gov.au",
       "href": "https://www.legislation.qld.gov.au/view/whole/html/inforce/2026-07-01/sl-2023-0127"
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
       "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/pol/environment-protection-used-packaging-materials-policy-2012/current/2012.-.un.pdf"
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
       "t": "epa.tas.gov.au",
       "href": "https://epa.tas.gov.au/about-the-epa/policy-legislation-cooperative-arrangements/statutory-policies/national-environment-protection-measures-%28nepms%29/used-packaging-materials"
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
       "href": "https://www.epa.vic.gov.au/manage-used-packaging-materials"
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
       "href": "https://www.wa.gov.au/service/building-utilities-and-essential-services/waste-management/used-packaging-obligations-wa-businesses"
      }
     ]
    ]
   ]
  }
 ]
};
