// The transit packaging deep dive (Dec 9, 2026): pallets, drums and stretch film, moved from its research doc
// onto the site like bags.ts. The doc's "errors in our data", "missing from our data" and open questions are
// left out: they describe our data, not the rules, and were closed on prod the same day.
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
     "t": "In Europe, pallets, drums and stretch film are moving from a cheap per-tonne fee to a reuse mandate. From Jan 1, 2030, at least 40% of transit packaging used in the EU must be reusable, and 100% for moves inside one company or one country. In most of North America, laws still exempt this packaging because it never reaches a household."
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
   "text": "What counts as transit packaging"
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
   "text": "Who pays"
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
   "k": "h",
   "level": 3,
   "text": "Europe"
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
   "k": "h",
   "level": 3,
   "text": "United States and Canada"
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
         "t": "Key wording"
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
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Rest of the world"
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
   "text": "Recycled content and design rules"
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
   "k": "h",
   "level": 3,
   "text": "Pallets"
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
       "t": "). Four treatments are allowed:"
      }
     ],
     [
      {
       "t": "– HT: heat to 56°C for 30 minutes."
      }
     ],
     [
      {
       "t": "– DH: dielectric heating to 60°C for 1 minute."
      }
     ],
     [
      {
       "t": "– MB: methyl bromide."
      }
     ],
     [
      {
       "t": "– SF: sulfuryl fluoride."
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
      }
     ],
     [
      {
       "t": "– Wood 6 mm thick or less."
      }
     ],
     [
      {
       "t": "– Plywood, OSB and other glued or pressed wood."
      }
     ],
     [
      {
       "t": "– Plastic and metal pallets (they are not wood)."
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
      }
     ],
     [
      {
       "t": "– US: wood packaging without the mark can be sent back immediately ("
      },
      {
       "t": "7 CFR 319.40-3",
       "href": "https://www.ecfr.gov/current/title-7/section-319.40-3"
      },
      {
       "t": ")."
      }
     ],
     [
      {
       "t": "– EU: imports must carry the mark, and repairs must follow ISPM 15 ("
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
      }
     ],
     [
      {
       "t": "– Germany grades solid-wood pallets as waste wood class A I and pallets with composite parts as A III. Waste wood that is not recovered must be burned in a licensed plant, so it cannot be landfilled ("
      },
      {
       "t": "AltholzV",
       "href": "https://www.gesetze-im-internet.de/altholzv/BJNR330210002.html"
      },
      {
       "t": ")."
      }
     ],
     [
      {
       "t": "– Massachusetts has banned wood from landfill since Jul 1, 2006 ("
      },
      {
       "t": "310 CMR 19.017",
       "href": "https://www.law.cornell.edu/regulations/massachusetts/310-CMR-19-017"
      },
      {
       "t": ")."
      }
     ],
     [
      {
       "t": "– Wales bans all wood waste from landfill ("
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
   "k": "h",
   "level": 3,
   "text": "Drums and IBCs"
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
       "t": " In the US a reconditioned steel drum is:"
      }
     ],
     [
      {
       "t": "– cleaned to bare metal;"
      }
     ],
     [
      {
       "t": "– restored to shape;"
      }
     ],
     [
      {
       "t": "– inspected;"
      }
     ],
     [
      {
       "t": "– remarked with the reconditioner's code, the year and \"R\" (49 CFR 173.28(c), 178.503(c))."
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
   "k": "h",
   "level": 3,
   "text": "Stretch and shrink film"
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
       "t": "). Features that lower the grade:"
      }
     ],
     [
      {
       "t": "– dark or black pigment;"
      }
     ],
     [
      {
       "t": "– PVC or PVDC layers;"
      }
     ],
     [
      {
       "t": "– mineral fillers that push density above 0.97 g/cm³;"
      }
     ],
     [
      {
       "t": "– oxo-degradable additives;"
      }
     ],
     [
      {
       "t": "– paper labels."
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
  }
 ]
};
