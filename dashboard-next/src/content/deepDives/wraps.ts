// The wraps and dip cups deep dive (Dec 15, 2026), run under docs/deep-dive-process.md: 188 jurisdictions, how laws define
// the products, PFAS in food packaging, how producers comply and end-of-life rules.
// Written from tmp/deep_dive/wraps_dips/wraps_v1.md (built by tmp/deep_dive/builders/wraps_v1.py).
// Inline runs: t = text, b = bold, href = link.
import type { DeepDive } from './types';
import { WRAPS_META } from './meta';

export const WRAPS: DeepDive = {
 ...WRAPS_META,
 "blocks": [
  {
   "k": "h",
   "level": 2,
   "text": "Summary"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "129 of the 188 jurisdictions we checked have a rule that reaches wraps, dip cups, lids or sachets.",
       "b": 1
      },
      {
       "t": " 63 reach all or most of them; 66 reach some."
      }
     ]
    ],
    [
     [
      {
       "t": "No law we found defines a \"dip cup\" or a \"wrap\".",
       "b": 1
      },
      {
       "t": " They're caught by wider categories: \"food container\" (dip cups, lids), \"packets and wrappers\" or \"film wrap\" (wraps, sachets), \"food packaging\" (all four, for PFAS), and \"condiment packaging\" (sachets and filled dip cups). Which category a law uses decides which of your four products it hits."
      }
     ]
    ],
    [
     [
      {
       "t": "PFAS is now the main rule for grease-proof wraps.",
       "b": 1
      },
      {
       "t": " The EU's packaging regulation has limited PFAS in all food-contact packaging since Aug 12, 2026. 15 US states have their own food-packaging PFAS law; in 7 of them it covers every material, so plastic dip cups and lids are in too."
      }
     ]
    ],
    [
     [
      {
       "t": "Most US PFAS laws stop at paper.",
       "b": 1
      },
      {
       "t": " In California, Colorado, Hawaii, Maryland, Maine, New Jersey, New York, Washington, \"food package\" means packaging made \"in substantial part\" of paper, paperboard or plant fibre. A paper wrap is covered; a plastic dip cup is not."
      }
     ]
    ],
    [
     [
      {
       "t": "Dip cups are caught more often than wraps.",
       "b": 1
      },
      {
       "t": " A rule reaches dip cups in 126 jurisdictions and wraps in 85; sachets are the least regulated, at 73."
      }
     ]
    ],
    [
     [
      {
       "t": "In-store sauce portions end in the EU in 2030.",
       "b": 1
      },
      {
       "t": " From Jan 1, 2030, single-use plastic portions for sauces and condiments can't be used for eating in. Takeaway is exempt."
      }
     ]
    ],
    [
     [
      {
       "t": "Foil and paper wraps carry different fees.",
       "b": 1
      },
      {
       "t": " Every packaging producer scheme prices wraps by material, so a switch from plastic-laminated paper to plain greaseproof paper or foil changes the fee line, and under PFAS rules the barrier chemistry decides whether the wrap is legal at all."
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
     "t": "We checked 188 jurisdictions: every country, state and province where our tracker holds packaging law, plus the countries and states with packaging or single-use rules it doesn't hold yet. Rules reaching these products apply in 63 and in part in 66; we found none in 49; and in 10 we couldn't confirm either way from an official source."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A jurisdiction counts as \"in part\" when a rule reaches only some of the four products, only some materials (foam only, paper only), only some sellers, or only one city. Proposals count only once they've passed one chamber or been published as a dated draft. Rows the page marks \"not yet confirmed\" rest on secondary sources because the official text couldn't be reached; check them before you rely on them. Rates and dates are current as of Dec 15, 2026; check the current schedule before budgeting."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "How the laws define these products"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The products in this deep dive are four quick-service items: the "
    },
    {
     "t": "wrap",
     "b": 1
    },
    {
     "t": " around a burger, sandwich or burrito, usually paper with an oil or grease barrier (a fluorochemical, plastic, wax or silicone coating, or plain greaseproof pulp) or foil; the "
    },
    {
     "t": "dip cup",
     "b": 1
    },
    {
     "t": " for sauces and dips; its "
    },
    {
     "t": "lid",
     "b": 1
    },
    {
     "t": "; and the "
    },
    {
     "t": "sauce sachet",
     "b": 1
    },
    {
     "t": ". Clamshells, burger boxes and drink cups are out of scope, though the same laws usually cover them."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "No law we found uses the words \"dip cup\". Five ways of drawing the line decide whether a rule reaches each product."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "1. \"Food container\" versus \"packets and wrappers\" (the EU model).",
     "b": 1
    },
    {
     "t": " The EU's single-use plastics directive splits takeaway packaging in two. A dip cup is a food container: \"receptacles such as boxes, with or without a cover, … including food containers used for fast food or other meal ready for immediate consumption, except beverage containers, plates and packets and wrappers containing food.\" A wrap or sachet is the other category: \"packets and wrappers made from flexible material containing food that is intended for immediate consumption from the packet or wrapper without any further preparation.\" Both carry producer clean-up costs; only food containers face consumption-reduction duties. The size test favors catching dip cups: \"its tendency to become litter, due to its volume or size, in particular single-serve portions, shall play a decisive role.\" And a paper wrap with a plastic barrier counts as plastic: the Commission's guidelines say that \"when a plastic coating or lining is applied to the surface of a paper- or board-based or other material to provide protection against water or fat, the final product is considered a composite product.\""
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Member states copy the split, and some write the wrap out explicitly. Germany's single-use plastics fund law says food containers do not include \"Tüten und Folienverpackungen, wie Wrappers, mit Lebensmittelinhalt\" (bags and film packaging such as wrappers holding food), which it charges separately; its reuse-offer duty for takeaway excludes wrappers for the same reason. Denmark's EPR order uses the same carve-out."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "2. \"Food packaging\" for PFAS, and what it's made of.",
     "b": 1
    },
    {
     "t": " PFAS rules don't care about shape; they care about material. The EU's packaging regulation limits PFAS in any food-contact packaging from Aug 12, 2026. Most US state laws, by contrast, define a food package as one \"comprised, in substantial part, of paper, paperboard, or other materials originally derived from plant fibers\" (Washington; New York, Colorado, Maryland, Hawaii, Maine and New Jersey use near-identical words). That catches a greaseproof paper wrap and a fiber dip cup, but not a plastic dip cup, lid or sachet. Connecticut, Minnesota, Vermont, Rhode Island and Oregon drop the fiber condition: Minnesota's food package is \"a container applied to or providing a means to market, protect, handle, deliver, serve, contain, or store a food or beverage\", and Oregon's foodware container \"includes bowls, plates, cups, lids, clamshells or other containers or any other items used for serving or containing prepared food, including takeout food.\""
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "3. \"Food service ware\" lists that name the item.",
     "b": 1
    },
    {
     "t": " Some laws simply list it. British Columbia's single-use regulation defines food service ware as \"(a) a bowl; (b) a box or carton … (c) a cup; (d) a hinged or lidded container; … (h) film wrap\", and its recycling regulation lists \"food containers; foil and wraps\". Chile's Ley 21.368 is the most complete: its single-use products include \"pocillos\" (dip cups), \"sachets\" and \"tapas que no sean de botellas\" (lids other than bottle caps), banned for eating in and allowed for takeaway only in non-plastic or certified plastic. Seattle's compostable-or-recyclable rule exempts \"metal foil and metal foil-faced papers used to wrap hot food such as hamburgers and burritos.\""
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "4. Condiment packaging and \"on request\" rules.",
     "b": 1
    },
    {
     "t": " A filled dip cup or sachet is often regulated as a condiment, not as packaging. Washington lets a food service business hand out \"condiment packaging\" only after the customer asks; Chile, British Columbia, Toronto, New York City and Portland do the same. South Australia bans single-use plastic containers that hold a condiment \"packaged in the container on the retail premises at which the ready-to-eat food is sold\", which reaches a dip cup filled behind the counter but not a sealed sachet bought in."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "5. Material and thickness bans.",
     "b": 1
    },
    {
     "t": " Elsewhere the test is the material: foam (expanded polystyrene) food container bans in the EU, England, Scotland, Wales and over 20 US states reach foam dip cups only; thickness limits (Cameroon's 60-micron rule) reach thin film wraps; and broad single-use plastic bans in Rwanda, Mauritius, Pakistan's capital territory and Hainan reach plastic dip cups and lids by naming \"lidded containers\" or any single-use plastic."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "PFAS in food packaging"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The rules that decide whether a grease-proof wrap can be sold. \"Packaging covered\" is the line most readers need: a paper-only law reaches wraps and fiber cups, not plastic dip cups or lids."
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
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging covered"
        }
       ]
      ],
      [
       [
        {
         "t": "Limit"
        }
       ]
      ],
      [
       [
        {
         "t": "Key date"
        }
       ]
      ],
      [
       [
        {
         "t": "Status"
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
         "t": "PPWR PFAS limits in food-contact packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Any packaging material that is food-contact packaging (paper, plastic, foil…"
        }
       ]
      ],
      [
       [
        {
         "t": "25 ppb any PFAS (targeted); 250 ppb sum of PFAS (targeted); 50 ppm…"
        }
       ]
      ],
      [
       [
        {
         "t": "Aug 12, 2026: Limits apply"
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
         "t": "api.atlascircular.com",
         "href": "https://api.atlascircular.com/bills/107258/text"
        }
       ]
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
         "t": "FSSAI draft: PFAS shall not be used in food-contact materials"
        }
       ]
      ],
      [
       [
        {
         "t": "all food-contact materials (paper, plastic, coatings)"
        }
       ]
      ],
      [
       [
        {
         "t": "ban on use (no ppm limit)"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 12, 2025: comment period closed"
        }
       ]
      ],
      [
       [
        {
         "t": "Proposed"
        }
       ]
      ],
      [
       [
        {
         "t": "fssai.gov.in",
         "href": "https://www.fssai.gov.in/upload/uploadfiles/files/Draft%20FSS_Packaging_Amendment%20regulations2025.pdf"
        }
       ]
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
         "t": "Food Sanitation Act positive list for food utensils, containers and…"
        }
       ]
      ],
      [
       [
        {
         "t": "synthetic resins only (paper and coatings outside the list); Class I specified…"
        }
       ]
      ],
      [
       [
        {
         "t": "PFOS, PFOA, PFHxS barred via Class I status; no limit for other PFAS"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 1, 2025: current positive list in force after the transition ended May 31, 2025"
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
         "t": "caa.go.jp",
         "href": "https://www.caa.go.jp/policies/policy/standards_evaluation/appliance/positive_list_new/consultation/assets/cms_standards101_250509_03.pdf"
        }
       ]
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
         "t": "MFDS standards for utensils, containers and packaging: ban on…"
        }
       ]
      ],
      [
       [
        {
         "t": "all food-contact materials; PFOS, PFOA, PFHxS barred through the Persistent…"
        }
       ]
      ],
      [
       [
        {
         "t": "PFOS, PFOA, PFHxS barred; no limit for other PFAS"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "mfds.go.kr",
         "href": "https://www.mfds.go.kr/brd/m_580/view.do?seq=129"
        }
       ]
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
         "t": "Prohibition of Certain Toxic Substances Regulations, 2025"
        }
       ]
      ],
      [
       [
        {
         "t": "any product containing the listed PFAS, any material"
        }
       ]
      ],
      [
       [
        {
         "t": "PFOS/PFOA/LC-PFCA prohibited unless incidentally present; numeric…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "gazette.gc.ca",
         "href": "https://gazette.gc.ca/rp-pr/p2/2025/2025-12-31/html/sor-dors270-eng.html"
        }
       ]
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
         "t": "PFAS class: proposed Schedule 1 order and Phase 2 food-packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "food packaging materials incl. paper/paperboard fast-food wrappers…"
        }
       ]
      ],
      [
       [
        {
         "t": "not set"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Phase 2 consultation expected in 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Proposed"
        }
       ]
      ],
      [
       [
        {
         "t": "canada.ca",
         "href": "https://www.canada.ca/en/environment-climate-change/services/evaluating-existing-substances/risk-management-approach-per-polyfluoroalkyl-substances.html"
        }
       ]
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
         "t": "DK ban on PFAS in food-contact paper and board"
        }
       ]
      ],
      [
       [
        {
         "t": "Paper and board only; plastic and foil not covered"
        }
       ]
      ],
      [
       [
        {
         "t": "Any PFAS used (Fødevarestyrelsen indicator 20 ug organic fluorine…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: BEK 1104/2026 takes effect and repeals BEK 681/2020"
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
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2026/1104"
        }
       ]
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
         "t": "Draft PPWR-style decision: PFAS limits in food-contact packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "any material"
        }
       ]
      ],
      [
       [
        {
         "t": "25 ppb per PFAS; total-PFAS limits (draft)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Proposed"
        }
       ]
      ],
      [
       [
        {
         "t": "konsultimipublik.gov.al",
         "href": "https://konsultimipublik.gov.al/Konsultime/Detaje/1072"
        }
       ]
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
         "t": "PFHxA restriction incl. paper/board food contact"
        }
       ]
      ],
      [
       [
        {
         "t": "paper and board food contact"
        }
       ]
      ],
      [
       [
        {
         "t": "PFHxA 25 ppb; precursors 1000 ppb"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 10, 2026: PFHxA ban applies"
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
         "t": "miljodirektoratet.no",
         "href": "https://www.miljodirektoratet.no/aktuelt/nyheter/2026/september-2026/forbyr-pfas-stoff-i-vanlege-produkt/"
        }
       ]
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
         "t": "ChemRRV Annex 1.16: PFHxA ban in paper/board food-contact articles"
        }
       ]
      ],
      [
       [
        {
         "t": "consumer articles under Art. 48 LGV (not limited to paper and board)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFHxA 25 ppb; precursors 1000 ppb"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 1, 2026: PFHxA ban for pa"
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
         "t": "newsd.admin.ch",
         "href": "https://www.newsd.admin.ch/newsd/message/attachments/90961.pdf"
        }
       ]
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
         "t": "ChemRRV revision: 25 ppb per PFAS in food packaging incl. unfilled"
        }
       ]
      ],
      [
       [
        {
         "t": "food packaging incl. unfilled disposable plates and cups"
        }
       ]
      ],
      [
       [
        {
         "t": "25 ppb per PFAS"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: earliest entry into force"
        }
       ]
      ],
      [
       [
        {
         "t": "Proposed"
        }
       ]
      ],
      [
       [
        {
         "t": "bafu.admin.ch",
         "href": "https://www.bafu.admin.ch/de/pfas-chemrrv"
        }
       ]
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
         "t": "PFAS in plant-based food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard and plant-fibre nondurable packaging or food service ware only"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added, or >=100 ppm total organic fluorine"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2023: prohibition applies from this date"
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
         "t": "leginfo.legislature.ca.gov",
         "href": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=109000"
        }
       ]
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
         "t": "PFAS Consumer Protection Act: food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard or plant-fibre food packaging only"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added (functional or technical effect)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2024: ban applies from this date"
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
         "t": "leg.colorado.gov",
         "href": "https://leg.colorado.gov/bill_files/101769/download"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Connecticut"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS in food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "any material (all food packaging)"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally introduced, any amount"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2023: ban deadline \"as soon as feasible, but not later than December 31…"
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
         "t": "cga.ct.gov",
         "href": "https://www.cga.ct.gov/2021/ACT/PA/PDF/2021PA-00191-R00SB-00837-PA.PDF"
        }
       ]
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
         "t": "PFAS in paper food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard or plant-fibre food packaging; named items only"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally introduced, any amount"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2024: prohibition applies from this date"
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
         "t": "data.capitol.hawaii.gov",
         "href": "https://data.capitol.hawaii.gov/hrscurrent/Vol06_Ch0321-0344/HRS0321/HRS_0321-0602.htm"
        }
       ]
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
         "t": "PFAS in food packages"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard or plant-fibre only; listed types: bags and sleeves, bowls…"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally introduced, above incidental presence"
        }
       ]
      ],
      [
       [
        {
         "t": "May 25, 2026: prohibition took effect"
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
         "t": "maine.gov",
         "href": "https://www.maine.gov/sos/sites/maine.gov.sos/files/content/assets/096c080-2024-100-20-AMD-.docx"
        }
       ]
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
         "t": "PFAS in food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard or plant-fibre food packaging only (plastic dip cups outside)"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2024: ban applies from this date"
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
         "t": "mgaleg.maryland.gov",
         "href": "https://mgaleg.maryland.gov/2022rs/Chapters_noln/CH_138_hb0275e.pdf"
        }
       ]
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
         "t": "PFAS in food packages"
        }
       ]
      ],
      [
       [
        {
         "t": "any material (cups, bowls, wrapping films named)"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2024: ban applies from this date"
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
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/325F.075"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Hampshire"
        }
       ]
      ],
      [
       [
        {
         "t": "Consumer products: PFAS-added products ban incl. food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "any material"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added PFAS with functional or technical effect"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Ban begins"
        }
       ]
      ],
      [
       [
        {
         "t": "Scheduled"
        }
       ]
      ],
      [
       [
        {
         "t": "gc.nh.gov",
         "href": "https://gc.nh.gov/rsa/html/X/149-M/149-M-64.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Mexico"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS Protection Act: food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "any material"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added, any level"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Food packaging ban begins"
        }
       ]
      ],
      [
       [
        {
         "t": "Scheduled"
        }
       ]
      ],
      [
       [
        {
         "t": "nmlegis.gov",
         "href": "https://www.nmlegis.gov/Sessions/25%20Regular/final/HB0212.pdf"
        }
       ]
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
         "t": "PFAS in food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard or plant-fibre only; glass, metal, plastic excluded"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added (chemical serving an intended function); no ppm…"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2022: PFAS prohibition took effect"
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
         "t": "nysenate.gov",
         "href": "https://www.nysenate.gov/legislation/bills/2019/S8817"
        }
       ]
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
         "t": "PFAS in foodware containers"
        }
       ]
      ],
      [
       [
        {
         "t": "any material"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added; any amount"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2025: Operative date of ss.1-4"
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
         "t": "olis.oregonlegislature.gov",
         "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB543/Enrolled"
        }
       ]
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
         "t": "Toxic Packaging Reduction Act: PFAS in food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "any material"
        }
       ]
      ],
      [
       [
        {
         "t": "intentional introduction, any amount"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2027: Use of a regulated chemical as processing/mold-release agent counts…"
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
         "t": "webserver.rilegislature.gov",
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-18.13/23-18.13-4.htm"
        }
       ]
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
         "t": "PFAS and ortho-phthalates in food packages"
        }
       ]
      ],
      [
       [
        {
         "t": "any material (no plant-fibre limit)"
        }
       ]
      ],
      [
       [
        {
         "t": "intentionally added, any amount; ortho-phthalates same"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2026: Chapter moved to 9 V.S.A"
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
         "t": "legislature.vermont.gov",
         "href": "https://legislature.vermont.gov/statutes/section/09/063/02494w"
        }
       ]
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
         "t": "PFAS in plant-fibre food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard or other plant-fibre food packaging only"
        }
       ]
      ],
      [
       [
        {
         "t": "any amount of intentionally added PFAS"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 1, 2023: Phase 1 ban on wraps took effect"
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
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.222.010"
        }
       ]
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
         "t": "PFAS in plant-fibre food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "paper, paperboard or plant-fibre only (plastic and foil-only dip cups and…"
        }
       ]
      ],
      [
       [
        {
         "t": "any amount of intentionally added PFAS"
        }
       ]
      ],
      [
       [
        {
         "t": "May 1, 2024: Phase 2 ban took effect"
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
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.222.010"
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
   "text": "Rules by region"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each region lists every jurisdiction checked. \"Rule applies\" says whether a rule reaches any of the four products there; \"Products reached\" says which; \"What applies\" names the rules by type; \"Next dated step\" is the next date a rule sets; \"Source\" links the law or official page behind the row."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Wraps, Dip cups, Lids (in part), Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in plant-based food packaging · "
        },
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
         "t": " CAA California 2027 fee · "
        },
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " San Francisco Single-Use Foodware Plastics, Toxics and Litter…; Los Angeles disposable foodware accessories on request"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: first 2027 fee invoice"
        }
       ]
      ],
      [
       [
        {
         "t": "leginfo.legislature.ca.gov",
         "href": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=109000"
        },
        {
         "t": " · "
        },
        {
         "t": "leginfo.legislature.ca.gov",
         "href": "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB54"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids (in part), Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS Consumer Protection Act: food packaging · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Plastic Pollution Reduction Act: EPS food container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA Colorado 2027 dues"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: first 2027 dues invoice"
        }
       ]
      ],
      [
       [
        {
         "t": "leg.colorado.gov",
         "href": "https://leg.colorado.gov/bill_files/101769/download"
        },
        {
         "t": " · "
        },
        {
         "t": "leg.colorado.gov",
         "href": "https://leg.colorado.gov/bill_files/52930/download"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Connecticut"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in food packaging · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Certificate of compliance for packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "cga.ct.gov",
         "href": "https://www.cga.ct.gov/2021/ACT/PA/PDF/2021PA-00191-R00SB-00837-PA.PDF"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Polystyrene foam food service packaging ban · "
        },
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " Single-service plastic straws on request"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "delcode.delaware.gov",
         "href": "https://delcode.delaware.gov/title16/c030Q/"
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part)"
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
         "t": " EPS food service product ban · "
        },
        {
         "t": "Compostable:",
         "b": 1
        },
        {
         "t": " Compostable or recyclable disposable food service ware"
        }
       ]
      ],
      [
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
         "href": "https://code.dccouncil.gov/us/dc/council/code/titles/8/chapters/15A"
        },
        {
         "t": " · "
        },
        {
         "t": "code.dccouncil.gov",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1533"
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in paper food packaging · "
        },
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
         "t": "data.capitol.hawaii.gov",
         "href": "https://data.capitol.hawaii.gov/hrscurrent/Vol06_Ch0321-0344/HRS0321/HRS_0321-0602.htm"
        },
        {
         "t": " · "
        },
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in food packages; PFAS in products: currently unavoidable use framework · "
        },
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
         "t": " Stewardship Program for Packaging · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2027: retail-prepackaged exemption 3-C repealed"
        }
       ]
      ],
      [
       [
        {
         "t": "maine.gov",
         "href": "https://www.maine.gov/sos/sites/maine.gov.sos/files/content/assets/096c080-2024-100-20-AMD-.docx"
        },
        {
         "t": " · "
        },
        {
         "t": "legislature.maine.gov",
         "href": "https://legislature.maine.gov/legis/statutes/38/title38sec1614.html"
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in food packaging · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " EPS food service products ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging and Paper Products Producer Responsibility Plans"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2028: PRO plan due"
        }
       ]
      ],
      [
       [
        {
         "t": "mgaleg.maryland.gov",
         "href": "https://mgaleg.maryland.gov/2022rs/Chapters_noln/CH_138_hb0275e.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "mgaleg.maryland.gov",
         "href": "https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0109?ys=2019RS"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in food packages; Amara's Law: PFAS in products · "
        },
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
         "t": "Jan 1, 2032: latest date for commissioner-added bans"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/325F.075"
        },
        {
         "t": " · "
        },
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/116.943"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Hampshire"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " Consumer products: PFAS-added products ban incl. food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Ban begins"
        }
       ]
      ],
      [
       [
        {
         "t": "gc.nh.gov",
         "href": "https://gc.nh.gov/rsa/html/X/149-M/149-M-64.htm"
        }
       ]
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
         "t": "Wraps, Dip cups (in part), Lids (in part), Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " Protecting Against Forever Chemicals Act: food packaging · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Polystyrene foam food service product ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 12, 2028: Ban begins"
        }
       ]
      ],
      [
       [
        {
         "t": "pub.njleg.gov",
         "href": "https://pub.njleg.gov/bills/2024/PL25/202_.HTM"
        },
        {
         "t": " · "
        },
        {
         "t": "pub.njleg.state.nj.us",
         "href": "https://pub.njleg.state.nj.us/Bills/2020/PL20/117_.HTM"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Mexico"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS Protection Act: food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Food packaging ban begins"
        }
       ]
      ],
      [
       [
        {
         "t": "nmlegis.gov",
         "href": "https://www.nmlegis.gov/Sessions/25%20Regular/final/HB0212.pdf"
        }
       ]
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps, Dip cups (in part), Lids (in part), Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in food packaging · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Expanded polystyrene food service container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging Reduction and Recycling Infrastructure Act (proposed) · "
        },
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " NYC Skip the Stuff: condiment packets only on request"
        }
       ]
      ],
      [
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
         "href": "https://www.nysenate.gov/legislation/bills/2019/S8817"
        },
        {
         "t": " · "
        },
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
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in foodware containers · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Polystyrene foam container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA Oregon 2027 fee · "
        },
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " Portland: plastic condiment packaging only on request"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 fee year starts"
        }
       ]
      ],
      [
       [
        {
         "t": "olis.oregonlegislature.gov",
         "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB543/Enrolled"
        },
        {
         "t": " · "
        },
        {
         "t": "portland.gov",
         "href": "https://www.portland.gov/bps/garbage-recycling/business-garbage-policies/single-use-plastics"
        }
       ]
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " Toxic Packaging Reduction Act: PFAS in food packaging · "
        },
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
         "t": "Jul 1, 2027: Use of a regulated chemical as processing/mold-release agent counts as intentional if…"
        }
       ]
      ],
      [
       [
        {
         "t": "webserver.rilegislature.gov",
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-18.13/23-18.13-4.htm"
        },
        {
         "t": " · "
        },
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
         "t": "United States (federal)"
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
         "t": "Wraps (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " Washington DC: accessory food service items only on request · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " FDA: PFAS grease-proofing food contact notifications no longer…; Washington DC: food service ware must be compostable or recyclable…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "fda.gov",
         "href": "https://www.fda.gov/food/process-contaminants-food/authorized-uses-pfas-food-contact-applications"
        },
        {
         "t": " · "
        },
        {
         "t": "doee.dc.gov",
         "href": "https://doee.dc.gov/node/1544271"
        }
       ]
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS and ortho-phthalates in food packages · "
        },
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
         "href": "https://legislature.vermont.gov/statutes/section/09/063/02494w"
        },
        {
         "t": " · "
        },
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
         "t": "Dip cups (in part)"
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
         "t": "Wraps, Dip cups (in part), Lids (in part), Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFAS in plant-fibre food packaging · "
        },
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
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " Optional serviceware: condiment packaging only on request · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Seattle: food-service ware must be compostable or recyclable; foil…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 30, 2027: Current waiver for foil wraps ends unless renewed"
        }
       ]
      ],
      [
       [
        {
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.222.010"
        },
        {
         "t": " · "
        },
        {
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245.080"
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
     "t": "No rule reaching these products found: Alabama, Alaska, Arizona, Arkansas, Florida, Georgia, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Massachusetts, Michigan, Mississippi, Missouri, Montana, Nebraska, Nevada, North Carolina, North Dakota, Ohio, Oklahoma, Pennsylvania, South Carolina, South Dakota, Tennessee, Texas, Utah, West Virginia, Wisconsin, Wyoming."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Edmonton Single-use Item Reduction Bylaw: foam foodware and… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Circular Materials Alberta fees: single-use products, packaging and…"
        }
       ]
      ],
      [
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
        },
        {
         "t": " · "
        },
        {
         "t": "edmonton.ca",
         "href": "https://www.edmonton.ca/sites/default/files/public-files/assets/PDF/SingleUseBylawGuide.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Single-Use and Plastic Waste Prevention Regulation: restricted food…; Oxo-degradable plastic packaging ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Recycle BC fees: Packaging and Paper Product category · "
        },
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " Single-Use and Plastic Waste Prevention Regulation: food service…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2028: PVC film-wrap exemptions in s"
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Lids (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " Prohibition of Certain Toxic Substances Regulations, 2025; PFAS class: proposed Schedule 1 order and Phase 2 food-packaging… (proposed) · "
        },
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
         "t": " Plastic manufactured items listing upheld on appeal; Proposed amendment (proposed); Federal Plastics Registry reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Phase 2 consultation expected in 2027"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " MMSM packaging and printed paper fees"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "web2.gov.mb.ca",
         "href": "https://web2.gov.mb.ca/laws/regs/current/195-2008.php?lang=en"
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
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
         "t": " Ciudad de México; Colima; Chiapas; 1 more · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " LGPGIR reform: plastic container and EPS waste in management plans (proposed); Ley General de Economía Circular and NOM-161-SEMARNAT-2011 EPS plans"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "paot.org.mx",
         "href": "https://paot.org.mx/centro/leyes/df/pdf/2026/LEY%20DE%20RESIDUOS%20SOLIDOS%20DE%20LA%20CIUDAD%20DE%20MEXICO%2024_12_2025.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "congresocol.gob.mx",
         "href": "https://congresocol.gob.mx/web/Sistema/uploads/Decretos/DECRETO%20114_59.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Circular Materials New Brunswick fees: packaging and paper"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "laws.gnb.ca",
         "href": "https://laws.gnb.ca/en/document/cr/2024-37"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Circular Materials Nova Scotia fees: packaging, paper products and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "novascotia.ca",
         "href": "https://novascotia.ca/just/regulations/regs/envpppextproducer.htm"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Blue Box Regulation: packaging supplied with food; Blue Box: packaging-like products carve-out for food plastic · "
        },
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " Toronto Single-Use and Takeaway Items by-law: accessory food items… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Proposed RRCEA and Blue Box changes (proposed)"
        }
       ]
      ],
      [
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
         "href": "https://www.ontario.ca/laws/regulation/r21391"
        },
        {
         "t": " · "
        },
        {
         "t": "toronto.ca",
         "href": "https://www.toronto.ca/legdocs/municode/toronto-code-702.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " ÉEQ contributions: packaging and wrapping paper"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 7, 2027: all institutions and businesses enter the selective collection system"
        }
       ]
      ],
      [
       [
        {
         "t": "legisquebec.gouv.qc.ca",
         "href": "https://www.legisquebec.gouv.qc.ca/en/document/cr/Q-2,%20r.%2046.01"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " SK Recycles fees: household packaging and paper"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "publications.saskatchewan.ca",
         "href": "https://publications.saskatchewan.ca/api/v1/products/120606/formats/139460/download"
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
     "t": "No rule reaching these products found: Newfoundland and Labrador, Prince Edward Island."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PPWR PFAS limits in food-contact packaging · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " SUP Directive ban; PPWR Annex V pt 3; PPWR Annex V pt 4 · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP Directive EPR: food containers, packets and wrappers · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " PPWR Art. 32 refill obligation: bring your own container; PPWR Art. 33 reuse offer for takeaway · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " SUP Directive consumption reduction; SUP Directive Art. 12 single-serve test; SUP Directive; 1 more"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: Reduction target year: measurable cut vs 2022)"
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
         "t": "miteco.gob.es",
         "href": "https://www.miteco.gob.es/content/dam/miteco/es/calidad-y-evaluacion-ambiental/publicaciones/c20213762finalguidelines_single-use_plastics_products_tcm30-527113.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " ARA tariff 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 list takes over, rates unchanged"
        }
       ]
      ],
      [
       [
        {
         "t": "ara.at",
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Fost Plus packaging EPR rates 2027"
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
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups, Lids"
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
         "t": " BG mandatory charge on single-use plastic food containers at point…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Minimum charge rises to BGN 0.40"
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups, Lids"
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
         "t": " HR SUP waste-management fee (proposed) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " HR reusable or non-plastic food containers in catering"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Green Dot Cyprus packaging fees · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " CY consumption reduction for Part A single-use plastic items · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: Reduction target year"
        }
       ]
      ],
      [
       [
        {
         "t": "greendot.com.cy",
         "href": "https://greendot.com.cy/wp-content/uploads/DETAILED-STATEMENT-2026.xls"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "http://faolex.fao.org/docs/pdf/cyp214376.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " EKO-KOM price list 2026, sales one-way packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 list takes over"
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " DK ban on PFAS in food-contact paper and board · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Emballageafgiftsloven: disposable tableware tax and PVC film tax · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " DK EPR for single-use plastic products: food containers and…; Dansk Producentansvar administration fees"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: BEK 1104/2026 takes effect and repeals BEK 681/2020"
        }
       ]
      ],
      [
       [
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2026/1104"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " ETO service fees 2026, sales packaging · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " EE reusable-only serving at public events; consumption-reduction…"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: Measurable reduction against first reported year"
        }
       ]
      ],
      [
       [
        {
         "t": "eto.ee",
         "href": "https://www.eto.ee/pakendiettevotjale/teenustasud/"
        },
        {
         "t": " · "
        },
        {
         "t": "kliimaministeerium.ee",
         "href": "https://kliimaministeerium.ee/ulevaade-jaatmeseaduse-pakendiseaduse-ja-tubakaseaduse-peamistest-muudatustest-mis-seotud-uhekordse"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " SPT producer-responsibility fees 2027; Producer compensation for SUP litter: food packaging and…"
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
         "t": "rinkiin.fi",
         "href": "https://rinkiin.fi/app/uploads/2026/10/FI-2027-Hinnasto-SPT.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "finlex.fi",
         "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/512"
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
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
         "t": " Citeo household packaging tariff 2026 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Reusable tableware for on-site dining · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 tariff takes over"
        }
       ]
      ],
      [
       [
        {
         "t": "ecd-bo.citeo.com",
         "href": "https://ecd-bo.citeo.com/ecd2/medias/citeo/public/fr/guide-du-tarif-des-emballages-menagers-2026.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "aida.ineris.fr",
         "href": "https://aida.ineris.fr/node/40039"
        }
       ]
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets"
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
         "t": " EWKFondsV single-use plastics fund levy; Potsdam packaging tax on single-use food packaging · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " VerpackDG Mehrwegangebotspflicht for single-use plastic food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2028: Duty for beverage cups narrows to plastic as PPWR Arts"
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets (in part)"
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
         "t": " GR ban on Part A single-use plastics for catering · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " GR environmental levy on single-use plastic Part A items sold by… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " HERRCo packaging fee schedule"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 60% reduction target year"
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
         "t": "Dip cups, Lids"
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
         "t": " HU ban on giving single-use plastic food containers free of charge"
        }
       ]
      ],
      [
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
         "href": "https://net.jogtar.hu/jogszabaly?docid=A2100349.KOR"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Repak Regular Member fees 2026"
        }
       ]
      ],
      [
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets"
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
         "t": " Italian plastic tax on single-use plastic articles · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CONAI environmental contribution · "
        },
        {
         "t": "Compostable:",
         "b": 1
        },
        {
         "t": " IT compostability duty for dine-in single-use plastic food packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Tax takes effect"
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
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
        }
       ]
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets (in part)"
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
         "t": " LV no free single-use plastic food packaging; offer alternatives · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " LV natural resources tax on packaging and disposable tableware"
        }
       ]
      ],
      [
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
         "href": "https://likumi.lv/ta/id/323733"
        },
        {
         "t": " · "
        },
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups, Lids"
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
         "t": " LT no free single-use plastic food containers and cups in catering · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part)"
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
         "t": " Single-use plastic food containers banned at public events · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Reusable takeaway containers with take-back · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Individual portions pulled into the food-container definition · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8482/20260731_AmendementGouvernemental.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "legilux.public.lu",
         "href": "https://legilux.public.lu/eli/etat/leg/loi/2012/03/21/n1/consolide/20230101"
        }
       ]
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
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Dine-in ban on single-use plastic cups and containers · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Verpact packaging waste fee 2026 - material rates; Verpact SUP component per item"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: ILT enforcement start for offices/companies and reporting sites"
        }
       ]
      ],
      [
       [
        {
         "t": "verpact.nl",
         "href": "https://www.verpact.nl/sites/default/files/2026-01/Beleid%202026_concept.pdf"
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
         "t": "Wraps, Dip cups (in part), Lids (in part), Sachets"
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
         "t": " Per-item charge on single-use plastic food containers and cups · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP waste-management fee PLN 0.10 per kg: food containers, packets…"
        }
       ]
      ],
      [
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
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2686/text.html"
        },
        {
         "t": " · "
        },
        {
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2679/text.html"
        }
       ]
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
         "t": "Wraps (in part), Dip cups, Lids (in part)"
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
         "t": " Contribution on single-use packaging for takeaway and delivery meals · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Takeaway must accept customers' own containers; HORECA tap water"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "diariodarepublica.pt",
         "href": "https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2014-66624400"
        },
        {
         "t": " · "
        },
        {
         "t": "apambiente.pt",
         "href": "https://apambiente.pt/sites/default/files/_Residuos/FAQ_Portaria331_v2.pdf"
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Progressive cut in single-use plastic cups and food containers · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: last reduction step"
        }
       ]
      ],
      [
       [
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
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids (in part), Sachets"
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
         "t": " EPS food containers ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP litter-cost recovery: food containers and flexible wrappers · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 20% cut in plastic cups and food containers by 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": "Wraps (in part), Dip cups, Lids (in part), Sachets (in part)"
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
         "t": " EPS food containers ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Mandatory price and consumption cut for single-use plastic food… · "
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
         "t": " Ecoembes household packaging fees 2027 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reduction of plastic single-dose products - no binding calendar"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 Ecoembes prices start"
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
         "t": "Wraps, Dip cups (in part), Sachets (in part)"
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
         "t": " SUP ban: EPS food containers and EPS lids · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Littering product fee - flexible wrappers; Littering product fee - single-use plastic food containers · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to offer reusable options for fast food in single-use food…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: NFS 2026:16"
        }
       ]
      ],
      [
       [
        {
         "t": "naturvardsverket.se",
         "href": "https://www.naturvardsverket.se/globalassets/nfs/2026/nfs-2026-16.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "riksdagen.se",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2021996-om-engangsprodukter_sfs-2021-996/"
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " Draft PPWR-style decision: PFAS limits in food-contact packaging (proposed) · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Draft PPWR-style decision: HoReCa single-use plastic ban from 2030 (proposed) · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " DCM 177/2012 packaging law: items filled at point of sale are… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030: draft ban date"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/alb122716.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "konsultimipublik.gov.al",
         "href": "https://konsultimipublik.gov.al/Konsultime/Detaje/1072"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " FBiH packaging fee by material and Ekopak tariff"
        }
       ]
      ],
      [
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " England SUP ban: EPS food containers and plastic plates/trays/bowls; England plates/trays/bowls ban: packaging exemption · "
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
         "t": " PackUK EPR disposal fees 2026/27 - paper and card, aluminium; PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Georgia"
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
         "t": "—"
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
         "t": "Iceland"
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
         "t": "Dip cups (in part)"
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
         "t": " Recycling fee on single-use plastic products incl. take-away food… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part)"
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
         "t": " Draft product tax on SUP: food containers and flexible packets/films (proposed) · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: first tax year"
        }
       ]
      ],
      [
       [
        {
         "t": "particip.gov.md",
         "href": "https://particip.gov.md/ro/download_attachment/36914"
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Waste Management Law 2024: EPS food containers · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "eko-fond.co.me",
         "href": "https://eko-fond.co.me/files/regulativa/zakoni/Zakon%20o%20upravljanju%20otpadom.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Pakomak 2026 tariff - plastic and paper/board"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Single-use Plastic Regulations 2026 (proposed) · "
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
         "t": " PackUK EPR disposal fees 2026/27 - paper and card, aluminium; PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: expected application date"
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
         "t": "Wraps, Dip cups, Lids (in part), Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " PFHxA restriction incl. paper/board food contact; PPWR PFAS limit via EEA incorporation (proposed) · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP litter-cost EPR: food containers and flexible packaging; Gront Punkt packaging fee"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: cost coverage starts"
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/LTI/forskrift/2025-11-12-2278"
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
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": " Eco-fee on packaging by goods group · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Scotland SUP ban: EPS food containers, plastic plates · "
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
         "t": " PackUK EPR disposal fees 2026/27 - paper and card, aluminium; PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Packaging fee by material shortfall"
        }
       ]
      ],
      [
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
         "href": "https://www.paragraf.rs/propisi_download/zakon-o-naknadama-za-koriscenje-javnih-dobara.pdf"
        }
       ]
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
         "t": "Wraps (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " ChemRRV Annex 1.16: PFHxA ban in paper/board food-contact articles; ChemRRV revision: 25 ppb per PFAS in food packaging incl. unfilled (proposed) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " City/canton reusable-tableware rules"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: earliest entry into force"
        }
       ]
      ],
      [
       [
        {
         "t": "newsd.admin.ch",
         "href": "https://www.newsd.admin.ch/newsd/message/attachments/90961.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "bafu.admin.ch",
         "href": "https://www.bafu.admin.ch/de/pfas-chemrrv"
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Sachets (in part)"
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
         "t": " Single-Use Plastics Regulation: EPS food containers ban · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Consumption reduction duty for single-use plastic food containers…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2029: EPS food container ban"
        }
       ]
      ],
      [
       [
        {
         "t": "resmigazete.gov.tr",
         "href": "https://www.resmigazete.gov.tr/eskiler/2026/12/20261205-8.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Ukraine"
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
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " PackUK EPR disposal fees 2026/27 - paper and card, aluminium; PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Wales single-use plastic ban: takeaway food containers, plates… · "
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
         "t": " PackUK EPR disposal fees 2026/27 - paper and card, aluminium; PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Packaging Law 5771-2011: service-packaging producer duty and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " National EPR mechanism for packaging waste, Instructions 2022 · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: EPR becomes mandatory for all producers and importers regardless of quantity, as amended…"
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
         "t": "Saudi Arabia"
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
         "t": "Dip cups (in part)"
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
         "t": " SASO Technical Regulation for Degradable Plastic Products · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://www.saso.gov.sa/Documents/SASO-Technical-Regulations-English.pdf"
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part)"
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
         "t": " Ministerial Resolution 380/2022; Dubai Executive Council Resolution 124/2023; Abu Dhabi single-use plastic policy · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Ministerial Resolution 380/2022: consumption-reduction duty for…"
        }
       ]
      ],
      [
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
         "t": "dm.gov.ae",
         "href": "https://www.dm.gov.ae/dubai-to-enforce-final-phase-of-single-use-plastic-ban-from-2026/"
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
     "t": "No rule reaching these products found: Oman, Qatar."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Wraps, Dip cups (in part), Lids (in part), Sachets"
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
         "t": " Ban on thin non-biodegradable packaging; permit for thicker plastic…"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part)"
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
         "t": " Red Sea Governorate single-use plastic ban · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "—"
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
         "t": "epa.gov.et",
         "href": "https://www.epa.gov.et/images/PDF/Proc.No%201383-2025%20Solid%20Waste%20Management%20and%20Disposal.pdf"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " EPA ban on polystyrene foam products"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Enforcement start"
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets"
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
         "t": " Sustainable Waste Management Regulations 2024 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Management and Control of Plastic Packaging Materials Regulations 2024 · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "new.kenyalaw.org",
         "href": "https://new.kenyalaw.org/akn/ke/act/ln/2024/181/eng@2024-12-06"
        }
       ]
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
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Mauritius"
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
         "t": "Dip cups, Lids"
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
         "t": " Single-use plastic products regulations: plastic cups, receptacles… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Registration of biodegradable single-use products"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "environment.govmu.org",
         "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/22%28i%29.%20GN%20156%20of%202020.pdf"
        },
        {
         "t": " · "
        },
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Plastic eco-tax · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "douane.gov.ma",
         "href": "https://www.douane.gov.ma/dms/loadDocument?documentId=62508&application=rdii"
        }
       ]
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
         "t": "—"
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
         "t": " Environmental levy on packaging · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "inm.gov.mz",
         "href": "https://www.inm.gov.mz/pt-br/produtos?page=190"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Lagos State Styrofoam and single-use plastic ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " NESREA plastic, rubber and foam sector regulations"
        }
       ]
      ],
      [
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Law 17/2019 prohibiting plastic carry bags and single-use plastic…"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Law 2020-04 ban on single-use plastic products · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic tax"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Ban on plastic utensils and polystyrene takeaway boxes · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://www.gazette.sc/sites/default/files/2026-11/SI%2074%202026%20-%20Customs%20Management.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Section 18 EPR scheme for paper, packaging and some single-use…; Circular Energy PRO fee schedule, selected lines; Draft Regulations regarding Extended Producer Responsibility, 2026 (proposed)"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Plastic producer duties · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " EPR Regulations: plastic identification code and packaging…"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Ban on expanded polystyrene packaging · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://leap.unep.org/sites/default/files/legislation/Zimbabwe%20%28Plastic%20Packaging%20and%20Plastic%20Bottles%29%20%28Amendment%29%20Regulations%2C%202012.pdf"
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
     "t": "No rule reaching these products found: Botswana, Côte d'Ivoire, Namibia, Tanzania, Tunisia."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets"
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
         "t": " Plastic Waste Management EPR Guidelines 2026 · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://www.dpp.gov.bd/upload_file/gazettes/62642_41454.pdf"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " NDRC/MEE Opinions on Further Strengthening Plastic Pollution…; Hainan ban on single-use non-biodegradable plastic products · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Takeaway catering plastic tableware reduction target · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
        },
        {
         "t": " · "
        },
        {
         "t": "hnsthb.hainan.gov.cn",
         "href": "https://hnsthb.hainan.gov.cn/xxgk/0200/0202/hjywgl/trhjgl/202301/t20230104_3340486.html"
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " FSSAI draft: PFAS shall not be used in food-contact materials (proposed) · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " PWM Rules 2021: identified single-use plastic items; Tamil Nadu G.O. No. 84: ban on use-and-throw plastics · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PWM Rules Schedule II EPR guidelines · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Kerala High Court and Green Protocol single-use limits (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 31, 2027: minimum recycled-content targets apply to plastic packaging, from 40% rigid down to 5% Cat"
        }
       ]
      ],
      [
       [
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
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part), Sachets (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " BPOM Regulation 11 of 2026 on Food Packaging · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Producer waste-reduction roadmap: 2030 bans and 30% reduction"
        }
       ]
      ],
      [
       [
        {
         "t": "Jun 30, 2027: end of 12-month transition for packaging already on the market"
        }
       ]
      ],
      [
       [
        {
         "t": "peraturan.bpk.go.id",
         "href": "https://peraturan.bpk.go.id/Details/312182/permen-lhk-no-75-tahun-2019"
        },
        {
         "t": " · "
        },
        {
         "t": "peraturan.bpk.go.id",
         "href": "https://peraturan.bpk.go.id/Read/421927/Per%20BPOM%20Nomor%2011%20Tahun%202026.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " Food Sanitation Act positive list for food utensils, containers and… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Containers and Packaging Recycling Act: recommoditisation commission… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Plastic Resource Circulation Act: 12 specified single-use items"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: FY2027 unit prices start"
        }
       ]
      ],
      [
       [
        {
         "t": "jcpra.or.jp",
         "href": "https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf"
        },
        {
         "t": " · "
        },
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Extended producer obligation: packaging section of the product list"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part)"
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
         "t": " Selangor polystyrene food and drink container ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " National packaging EPR framework (proposed) · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030: targeted mandatory EPR year"
        }
       ]
      ],
      [
       [
        {
         "t": "selangor.gov.my",
         "href": "https://www.selangor.gov.my"
        },
        {
         "t": " · "
        },
        {
         "t": "kpkt.gov.my",
         "href": "https://www.kpkt.gov.my"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Nepal"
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
         "t": "—"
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
         "t": " Supreme Court order enforcing ban on thin plastic bags and… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "english.ratopati.com",
         "href": "https://english.ratopati.com/story/81483/supreme-court-orders-full-implementation-of-ban-on-thin-plastic-bags-and-single-use-plastic-products"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Prohibition of Non-degradable Plastic Products Regulations 2013; Single-Use Plastics Regulations 2023, ICT · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
        },
        {
         "t": " · "
        },
        {
         "t": "environment.gov.pk",
         "href": "https://environment.gov.pk/SiteImage/Misc/files/Regulations/Single%20use%20Plastics%20Prohibition%202023.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Extended Producer Responsibility Act of 2022: plastic packaging… · "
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
         "t": "Dec 31, 2026: 2026 recovery target of 60% of prior-year plastic packaging footprint falls due"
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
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
         "t": " Mandatory Packaging Reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "nea.gov.sg",
         "href": "https://www.nea.gov.sg/our-services/waste-management/mandatory-packaging-reporting"
        }
       ]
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
         "t": "Wraps (in part), Dip cups, Lids, Sachets"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " MFDS standards for utensils, containers and packaging: ban on… · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " In-store single-use item restriction · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging recycling obligation: Resource Recycling Act Art. 16 and…"
        }
       ]
      ],
      [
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
         "href": "https://www.law.go.kr/법령/자원의절약과재활용촉진에관한법률시행령"
        },
        {
         "t": " · "
        },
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part)"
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
         "t": " National Environmental Act order banning single-use plastic items · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " TFDA draft 'handling guideline for foods containing PFAS' (proposed) · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Disposable tableware restriction · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Beverage cup rules · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "recycle.ntpc.gov.tw",
         "href": "https://recycle.ntpc.gov.tw/Article/Content/3f024a368e354173ba31e54c4018bb01"
        },
        {
         "t": " · "
        },
        {
         "t": "fda.gov.tw",
         "href": "https://www.fda.gov.tw/Tc/newsContent.aspx?cid=3&id=31357"
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part)"
        }
       ]
      ],
      [
       [
        {
         "t": "PFAS / chemicals:",
         "b": 1
        },
        {
         "t": " Mandatory TIS standard for food-contact paper · "
        },
        {
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " DNP notification banning foam and thin single-use plastic in…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "eping.wto.org",
         "href": "https://eping.wto.org/en/DOL/GetDocument?dolLink=G%2FTBTN21%2FTHA604A2&notificationId=108284"
        },
        {
         "t": " · "
        },
        {
         "t": "onep.go.th",
         "href": "https://www.onep.go.th/?p=64090"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Single-use plastic phase-out roadmap · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Waste-treatment support contribution on single-use plastic products · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging recycling responsibility rates"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2029: first upward adjustment of recycling rates and of the Fs contribution"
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
     "t": "No rule reaching these products found: Cambodia."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Dip cups (in part)"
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
         "t": " Chaco: Ley provincial 3700, single-use plastic cups · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part)"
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
         "t": " Environmental Protection Act, 2019, s. 4 and Schedule"
        }
       ]
      ],
      [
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
         "href": "https://elaw.org/wp-content/uploads/archive/attachments/publicresource/BS_20Dec2019.pdf"
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups, Lids"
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
         "t": " Environmental Protection Regulations 2020, as amended by S.I. 17 of…"
        }
       ]
      ],
      [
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
         "t": "Not confirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": " La Paz departmental law on plastic bags, single-use plastics and PET… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org"
        }
       ]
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups, Lids, Sachets"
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
         "t": " Decreto 12.688/2025: plastic packaging reverse logistics"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: recovery index rises to 33%"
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
         "t": "prefeitura.sp.gov.br",
         "href": "https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/DOC%2014_01_2020.doc"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets"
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
         "t": " Ley 21.368 art. 3; Ley 21.368 art. 4: takeaway and delivery limited to non-plastic or… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Ley REP household packaging targets · "
        },
        {
         "t": "On request only:",
         "b": 1
        },
        {
         "t": " Ley 21.368 art. 4 inciso 2: non-container items only on express… · "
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
         "t": "Jan 1, 2027: year-5 non-household targets step up"
        }
       ]
      ],
      [
       [
        {
         "t": "diariooficial.interior.gob.cl",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2021/08/13/43027/01/1993947.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "leydeplasticos.mma.gob.cl",
         "href": "https://leydeplasticos.mma.gob.cl/storage/recursos/GUIA_PUSU.pdf"
        }
       ]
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
         "t": "Wraps, Dip cups, Lids, Sachets (in part)"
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
         "t": " Ley 2232 de 2022: gradual ban on single-use plastic food packaging… · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Impuesto nacional sobre productos plásticos de un solo uso para… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Resolución 1407 de 2018: packaging waste management plans · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Ley 2232 art. 11: single-use plastics labeling regulation (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 8, 2030: ban on art"
        }
       ]
      ],
      [
       [
        {
         "t": "minambiente.gov.co",
         "href": "https://www.minambiente.gov.co/wp-content/uploads/2024/07/LEY-2232-DE-07-DE-JULIO-DE-2022.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "secretariasenado.gov.co",
         "href": "http://www.secretariasenado.gov.co/senado/basedoc/ley_2277_2022_pr001.html"
        }
       ]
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part)"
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
         "t": " Ley 9703: ban on expanded polystyrene containers; Ley 9786 art. 6: no state purchases of single-use plastic tableware"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Lids"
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
         "t": " Ley 98-25 art. 26: import ban on plastic lids and foam products…; Ley 98-25 art. 27 and Ley 225-20 art. 154: sales ban on uncertified…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Wraps, Dip cups, Lids, Sachets (in part)"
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
         "t": " Plastics law art. 9 transition: no free single-use plastic items… · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Plastics law art. 12: no disposable plastic tableware for eating in… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Plastics law art. 16: reuse and recycling label"
        }
       ]
      ],
      [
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
         "t": "Guatemala"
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
         "t": "—"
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
         "t": "Wraps (in part), Dip cups (in part)"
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
         "t": " Trade Order 2018 and NRCA Order 2018: EPS food packaging; Trade Order 2024: single-use plastic food containers"
        }
       ]
      ],
      [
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
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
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
         "t": " Resolución DM-0496-2025: single-use plastics and foam banned in… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Lids (in part)"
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
         "t": " Ley 30884: EPS food containers and non-recyclable plastic tableware"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part)"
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
         "t": " Import ban on finished EPS food and beverage containers · "
        },
        {
         "t": "Compostable:",
         "b": 1
        },
        {
         "t": " TTCS 9:2023 compulsory standard for biodegradable food-contact… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Wraps (in part), Dip cups (in part), Lids (in part), Sachets (in part)"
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
         "t": " IMESI on disposable goods and packaging · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Resolución MA 271/021 num. 7: packaging plans for disposable cups…"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 30% recovery target"
        }
       ]
      ],
      [
       [
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/todgi-2023/11-2024"
        },
        {
         "t": " · "
        },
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
   "k": "p",
   "runs": [
    {
     "t": "No rule reaching these products found: El Salvador, Honduras, Paraguay."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Products reached"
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " ACT EPS food and beverage container ban"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.act.gov.au/a/2023-39"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Polystyrene products offence"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " NSW EPS food service items ban · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " NSW Plastics Plan 2.0: recyclability regulation for cups, food… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "legislation.nsw.gov.au",
         "href": "https://legislation.nsw.gov.au/view/html/bill/b5253207-9ae0-45b2-bf63-455c61fc1a4f"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " NZ plastic phase-out: polystyrene takeaway packaging and PVC trays · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.govt.nz/regulation/public/2022/0069/latest/whole.html"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Queensland banned single-use plastic items: EPS takeaway containers…"
        }
       ]
      ],
      [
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Styrofoam stage of plastic regulations · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://leap.unep.org/sites/default/files/2024-10/15%20Samoa%20PUBLIC%20NOTICE%20PLASTIC%20PROHIBITION%20%28BAN%29%202019.pdf"
        }
       ]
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
         "t": "Dip cups, Lids"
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
         "t": " SA prohibited plastic products: prescribed food container and lid; SA prohibition on EPS food or beverage containers"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/single-use-and-other-plastic-products-%28waste-avoidance%29-regulations-2021"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " City of Hobart Single-Use Plastics By-law · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "Vanuatu"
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Waste Management Regulations Order No. 15 of 2018 and phase 2 order"
        }
       ]
      ],
      [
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
         "href": "https://environment.gov.vu/images/Environmental.Protection/Official-Gazette-No.-10-of-2018.pdf"
        }
       ]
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
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " Victoria single-use plastics ban: EPS food service items"
        }
       ]
      ],
      [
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
         "t": "In part"
        }
       ]
      ],
      [
       [
        {
         "t": "Dip cups (in part), Lids (in part)"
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
         "t": " WA Plan for Plastics Stage 2: lids for takeaway food containers… · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
   "k": "p",
   "runs": [
    {
     "t": "No rule reaching these products found: Australia (federal), Northern Territory, Papua New Guinea."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Charges, taxes and producer fees"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Figures read from the law, the regulator or the scheme's own schedule. Producer schemes charge by material, so a wrap pays the paper, foil, plastic or composite line it's made of; a lid pays the plastic line."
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
         "t": "Charge or fee"
        }
       ]
      ],
      [
       [
        {
         "t": "Amount"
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA California 2027 fee: Kraft Paper w/ plastic component"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.02/lb (base; plus 0.03 reuse/refill and 0.26 PPMF per lb plastic component; invoices Jan and…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA California 2027 fee: Aluminum foil sheets w/ plastic component"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.17/lb (base; plus plastic-component fees if laminated)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA California 2027 fee: Paperboard with plastic coating"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.07/lb (base; plus 0.03 and 0.26 per lb plastic component)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA California 2027 fee: PP Other Rigid Containers, Cups, Lids"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.12/lb (base; plus 0.03 and 0.26 per lb plastic)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA California 2027 fee: PS foamed containers, cups; PP/other film"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.27/lb (PP film base; PS foamed cups 0.14; plus 0.03 and 0.26 per lb plastic)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "CAA Colorado 2027 dues: Kraft Paper"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.09/lb (final dues 2027; invoices Jan and Jul)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "Colorado"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Colorado 2027 dues: Polycoated Paperboard / Other Paper…"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.25/lb (polycoated paperboard; laminates 0.36; aluminum foil and molded containers 0.39)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "Colorado"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Colorado 2027 dues: PP, PS and flexible plastic"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.21/lb (PP cups/lids; PS foam 2.09; PP film 0.69; plastic laminates 0.78)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Oregon 2027 fee: Kraft Paper"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.0441/kg ($0.02/lb final 2027 rate; assumed line for uncoated wraps)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Oregon 2027 fee: Aluminum Foil and Molded Containers"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.2425/kg ($0.11/lb final 2027 rate; foil wrap)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Oregon 2027 fee: Other Paper Laminates"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.7055/kg ($0.32/lb final 2027 rate; assumed for laminated wraps)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Oregon 2027 fee: PP Other Rigid Containers, Cups, Plates, Trays"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.8818/kg ($0.40/lb final 2027 rate; PP dip cup; PET thermoformed $0.29/lb, PS rigid $0.44/lb, EPS…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Oregon 2027 fee: PP Lids"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.2866/kg ($0.13/lb final 2027 rate; PET lids $0.39/lb, LDPE lids $0.13/lb)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "CAA Oregon 2027 fee: Plastic Laminates and Other Flexible Plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 1.2346/kg ($0.56/lb final 2027 rate; sachet; Plastic - Small Format is $0.78/lb if a sachet qualifies)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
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
         "t": "British Columbia"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycle BC fees: Packaging and Paper Product category"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.77/kg (Paper Laminates line (PE-coated wrap assumed); rate from Circular Materials/WeRecycle…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "New Brunswick"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Materials New Brunswick fees: packaging and paper"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.65/kg (Paper Laminates line; WeRecycle 2026 sheet)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "laws.gnb.ca",
         "href": "https://laws.gnb.ca/en/document/cr/2024-37"
        }
       ]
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
         "t": "Circular Materials Nova Scotia fees: packaging, paper products and…"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.74/kg (Paper Laminates line; WeRecycle 2026 sheet)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "novascotia.ca",
         "href": "https://novascotia.ca/just/regulations/regs/envpppextproducer.htm"
        }
       ]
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
         "t": "ÉEQ contributions: packaging and wrapping paper"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.2/kg (Laminés de papier 1199.99 CAD per tonne; 2026 PFP table on eeq.ca)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "legisquebec.gouv.qc.ca",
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
         "t": "Austria"
        }
       ]
      ],
      [
       [
        {
         "t": "ARA tariff 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 1.04/kg (household plastic line (dip cups, lids, sachets); paper 0.208, aluminium 0.480…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "ara.at",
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
         "t": "Belgium"
        }
       ]
      ],
      [
       [
        {
         "t": "Fost Plus packaging EPR rates 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 1.1409/kg (rigid PP (dip cup, lid) line; paper 0.1503; aluminium foil under 50 um 0.4862; PE film…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "fostplus.be",
         "href": "https://www.fostplus.be/en/media/2246/download"
        }
       ]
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
         "t": "BG mandatory charge on single-use plastic food containers at point…"
        }
       ]
      ],
      [
       [
        {
         "t": "BGN 0.4/item (minimum from Jan 1, 2027 (BGN 0.35 in 2026); retained by the outlet; cups BGN 0.20 / 0.25)"
        }
       ]
      ],
      [
       [
        {
         "t": "consumer"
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
         "t": "Cyprus"
        }
       ]
      ],
      [
       [
        {
         "t": "Green Dot Cyprus packaging fees"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 124.5/t (PE/PP/PS recoverable; paper/board 44.78)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "EKO-KOM price list 2026, sales one-way packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "CZK 18.032/kg (aluminium foil (flexible) line, 2026; paper 7.152; rigid PP/PS 15.839; composite 24.066)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Dansk Producentansvar administration fees"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 0.103/kg (DPA admin fee on single-use plastic 2026; packaging 0.056)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "producentansvar.dk",
         "href": "https://producentansvar.dk/produkter-og-ansvar/oekonomi/gebyrsatser/"
        }
       ]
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
         "t": "Emballageafgiftsloven: disposable tableware tax and PVC film tax"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 64.11/kg (engangsservice; PVC film 43.71 DKK/kg)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2025/361"
        }
       ]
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
         "t": "ETO service fees 2026, sales packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 230/t (plastic monomaterial (dip cups, lids); paper 86.25; aluminium 145; plastic composite 285)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "SPT producer-responsibility fees 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.235/kg (class A plastic, consumer packaging (dip cups, lids, films); paper 0.1030; composite…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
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
         "t": "Citeo household packaging tariff 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.8051/kg (rigid PS (dip cup) line; paper-carton 0.2581; aluminium foil 0.2434; flexible PE 0.7701…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "ecd-bo.citeo.com",
         "href": "https://ecd-bo.citeo.com/ecd2/medias/citeo/public/fr/guide-du-tarif-des-emballages-menagers-2026.pdf"
        }
       ]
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
         "t": "EWKFondsV single-use plastics fund levy: Lebensmittelbehälter"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.177/kg (Lebensmittelbehälter line, paid to the UBA fund; page shows no year, prod labels the set…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
        }
       ]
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
         "t": "EWKFondsV single-use plastics fund levy: Tüten und Folienverpackungen"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.876/kg (Tüten und Folienverpackungen line)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
        }
       ]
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
         "t": "Potsdam packaging tax on single-use food packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.5/item (per single-use food packaging piece; cutlery set EUR 0.20)"
        }
       ]
      ],
      [
       [
        {
         "t": "outlet"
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
         "t": "potsdam.de",
         "href": "https://www.potsdam.de/system/files/document/Lesefassung%20Verpackungssteuersatzung%20-%20%C3%84nderung%201%20%28K000186890%29_0.PDF"
        }
       ]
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
         "t": "GR environmental levy on single-use plastic Part A items sold by…"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.04/item (plus VAT, per piece, incl. each lid; to Green Fund via AADE)"
        }
       ]
      ],
      [
       [
        {
         "t": "consumer"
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
         "t": "e-nomothesia.gr",
         "href": "https://www.e-nomothesia.gr/kat-periballon/nomos-4736-2020-phek-200a-20-10-2020.html"
        }
       ]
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
         "t": "HERRCo packaging fee schedule"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 70.5/t (plastics/EPS; paper 55.50; paper composite 70.50)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Ireland"
        }
       ]
      ],
      [
       [
        {
         "t": "Repak Regular Member fees 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 169.7/t (recycled rigid/flexible plastic; paper 45.60; aluminium 9.14; non-recycled plastic 620.22)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "IT compostability duty for dine-in single-use plastic food packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 2,500 flat (fine range EUR 2,500-25,000 per violation (art. 261 c. 4-quinquies), from Jan 1, 2030)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "Italian plastic tax on single-use plastic articles"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.45/kg (on plastic content, paid to the Customs Agency quarterly)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
        }
       ]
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
         "t": "Verpact packaging waste fee 2026 - material rates"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.017/kg (Paper/card; aluminium 0.340; plastic flexible/rigid 1.050/1.320 (read from a garbled…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Netherlands"
        }
       ]
      ],
      [
       [
        {
         "t": "Verpact SUP component per item"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 2.1/item (Per 1,000 units, 2026 (was 2.30 in 2023-25); reported from first unit)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "SUP waste-management fee PLN 0.10 per kg: food containers, packets…"
        }
       ]
      ],
      [
       [
        {
         "t": "PLN 0.1/kg (Per kg of plastic product placed on the market; from Jan 1, 2024)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2686/text.html"
        }
       ]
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
         "t": "Per-item charge on single-use plastic food containers and cups"
        }
       ]
      ],
      [
       [
        {
         "t": "PLN 0.25/item (Food container PLN 0.25; cups PLN 0.20 incl. lids; added at point of sale (prod receipt…)"
        }
       ]
      ],
      [
       [
        {
         "t": "consumer"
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
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2679/text.html"
        }
       ]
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
         "t": "Contribution on single-use packaging for takeaway and delivery meals"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.1/item (statutory rate in art. 49.º-J(1); materials and NC codes still left to a portaria under…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "diariodarepublica.pt",
         "href": "https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2014-66624400"
        }
       ]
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
         "t": "Special tax on non-reusable plastic packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "EUR 0.45/kg (On non-recycled plastic weight; AEAT)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Littering product fee - flexible wrappers"
        }
       ]
      ],
      [
       [
        {
         "t": "SEK 0.0123/item (Per wrapper from Jan 1, 2027; SEK 0.0119 per wrapper until Dec 31, 2026; goes to…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "naturvardsverket.se",
         "href": "https://www.naturvardsverket.se/globalassets/nfs/2026/nfs-2026-16.pdf"
        }
       ]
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
         "t": "Littering product fee - single-use plastic food containers"
        }
       ]
      ],
      [
       [
        {
         "t": "SEK 0.0042/item (From Jan 1, 2027; SEK 0.00404 until then. Lids sold with a container: lid-only fee (SEK…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "naturvardsverket.se",
         "href": "https://www.naturvardsverket.se/globalassets/nfs/2026/nfs-2026-16.pdf"
        }
       ]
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
         "t": "FBiH packaging fee by material and Ekopak tariff"
        }
       ]
      ],
      [
       [
        {
         "t": "BAM 0.21/kg (Plastic; paper 0.14)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "PackUK EPR disposal fees 2026/27 - paper and card, aluminium"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 215/t (Paper and card amber (base) fee; green 199, red 258. Aluminium amber 290, green 269, red…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 505/t (Plastic amber (base) fee; green 467, red 606 (majority RAM rating red). Fibre-based…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 228.82/t (Rate from Apr 1, 2026; recycled-content threshold 30%. Paid to HMRC by…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "North Macedonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Pakomak 2026 tariff - plastic and paper/board"
        }
       ]
      ],
      [
       [
        {
         "t": "MKD 3,090/t (Plastic; paper 2,410.2)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "PackUK EPR disposal fees 2026/27 - paper and card, aluminium"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 215/t (Paper and card amber (base) fee; green 199, red 258. Aluminium amber 290, green 269, red…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 505/t (Plastic amber (base) fee; green 467, red 606 (majority RAM rating red). Fibre-based…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 228.82/t (Rate from Apr 1, 2026; recycled-content threshold 30%. Paid to HMRC by…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Gront Punkt packaging fee"
        }
       ]
      ],
      [
       [
        {
         "t": "NOK 6/kg (Household plastic; year not labelled on page)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Scotland"
        }
       ]
      ],
      [
       [
        {
         "t": "PackUK EPR disposal fees 2026/27 - paper and card, aluminium"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 215/t (Paper and card amber (base) fee; green 199, red 258. Aluminium amber 290, green 269, red…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 505/t (Plastic amber (base) fee; green 467, red 606 (majority RAM rating red). Fibre-based…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 228.82/t (Rate from Apr 1, 2026; recycled-content threshold 30%. Paid to HMRC by…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Packaging fee by material shortfall"
        }
       ]
      ],
      [
       [
        {
         "t": "RSD 45/kg (Tabela 7: N 60; NR staklo 35; metal 27; drvo 14; NRp plastika 60; polietilen 50; PET 70…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "paragraf.rs",
         "href": "https://www.paragraf.rs/propisi_download/zakon-o-naknadama-za-koriscenje-javnih-dobara.pdf"
        }
       ]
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
         "t": "PackUK EPR disposal fees 2026/27 - paper and card, aluminium"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 215/t (Paper and card amber (base) fee; green 199, red 258. Aluminium amber 290, green 269, red…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 505/t (Plastic amber (base) fee; green 467, red 606 (majority RAM rating red). Fibre-based…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 228.82/t (Rate from Apr 1, 2026; recycled-content threshold 30%. Paid to HMRC by…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "PackUK EPR disposal fees 2026/27 - paper and card, aluminium"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 215/t (Paper and card amber (base) fee; green 199, red 258. Aluminium amber 290, green 269, red…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "PackUK EPR disposal fees 2026/27 - plastic and fibre-based composite"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 505/t (Plastic amber (base) fee; green 467, red 606 (majority RAM rating red). Fibre-based…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "gov.uk",
         "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
        }
       ]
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
         "t": "Plastic Packaging Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "GBP 228.82/t (Rate from Apr 1, 2026; recycled-content threshold 30%. Paid to HMRC by…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "United Arab Emirates"
        }
       ]
      ],
      [
       [
        {
         "t": "Dubai Executive Council Resolution 124/2023: Styrofoam food…"
        }
       ]
      ],
      [
       [
        {
         "t": "AED 200 flat (first fine, doubling for repeats to AED 2,000 maximum, per cups-dive reading of Art. 5…)"
        }
       ]
      ],
      [
       [
        {
         "t": "outlet"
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
         "t": "dm.gov.ae",
         "href": "https://www.dm.gov.ae/dubai-to-enforce-final-phase-of-single-use-plastic-ban-from-2026/"
        }
       ]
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
         "t": "Sustainable Waste Management Regulations 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "KES 150/item (First Schedule fee column \"Per item\"; basis unclear; paid to the Authority)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Morocco"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic eco-tax"
        }
       ]
      ],
      [
       [
        {
         "t": "1% (ad valorem on sales ex-factory and imports of HS chapter 39 plastics and articles. 1.5%…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "douane.gov.ma",
         "href": "https://www.douane.gov.ma/dms/loadDocument?documentId=62508&application=rdii"
        }
       ]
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
         "t": "Circular Energy PRO fee schedule, selected lines"
        }
       ]
      ],
      [
       [
        {
         "t": "ZAR 370/t (Flexibles line (film wraps, sachets); PP rigid 260, PS 300, multilayer 600, paper 7.47…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Japan"
        }
       ]
      ],
      [
       [
        {
         "t": "Containers and Packaging Recycling Act: recommoditisation commission…"
        }
       ]
      ],
      [
       [
        {
         "t": "JPY 74/kg (FY2027 plastic container packaging line; paper line JPY 27/kg (FY2026: paper JPY 17/kg…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "Vietnam"
        }
       ]
      ],
      [
       [
        {
         "t": "Waste-treatment support contribution on single-use plastic products"
        }
       ]
      ],
      [
       [
        {
         "t": "VND 1,500/kg (per kg of plastic used; paid by the producer or importer to the Vietnam Environment…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "congbaocdn.chinhphu.vn",
         "href": "https://congbaocdn.chinhphu.vn/180507251028987904/2026/4/20/469301-1776647243_v1_1776647876_signed.pdf"
        }
       ]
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
         "t": "Ley 21.368 art. 3"
        }
       ]
      ],
      [
       [
        {
         "t": "UTM 1/item (Art. 12 fine of 1 to 5 monthly tax units (UTM) per item handed out in breach, to the…)"
        }
       ]
      ],
      [
       [
        {
         "t": "outlet"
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
         "t": "Impuesto nacional sobre productos plásticos de un solo uso para…"
        }
       ]
      ],
      [
       [
        {
         "t": "UVT 0.05/kg (0.00005 UVT per gram = 0.05 UVT per kg of plastic; peso value of the 2026 UVT not…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "secretariasenado.gov.co",
         "href": "http://www.secretariasenado.gov.co/senado/basedoc/ley_2277_2022_pr001.html"
        }
       ]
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
         "t": "IMESI on disposable goods and packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "UYI (Unidades Indexadas) 10/kg (statutory maximum for envases (literal A); actual decree rate not located; 0 for…)"
        }
       ]
      ],
      [
       [
        {
         "t": "producer"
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
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/todgi-2023/11-2024"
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
   "text": "How producers comply"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A law sets what's covered; the route is how a producer pays for it: join a producer responsibility organization (PRO), pay a state body or fund, or run its own plan. Wraps, dip cups, lids and sachets are packaging, so the route is the packaging scheme, and in the EU often a second one for the single-use plastics clean-up costs of food containers and wrappers. The column that matters for a restaurant is who registers packaging that's filled at the counter: in some markets the supplier of the empty packaging can, in others the restaurant or brand must. Places whose rules are only bans, charges or PFAS limits have no producer route and are left out."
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "The producer (s 702(30)) is the manufacturer of the product sold under its own brand, so a restaurant selling its own branded food is the producer of its wraps and dip…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "content.leg.colorado.gov",
         "href": "https://content.leg.colorado.gov/sites/default/files/2022a_1355_signed.pdf"
        }
       ]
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
         "t": "CAA is the approved PRO. Producers register with MDE by brand and covered material; individual plans due Jul 1, 2028; no sale of covered material without an approved…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Circular Action Alliance (CAA)"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer (subd. 26): for items sold in or with packaging at a physical retail location, the item's manufacturer, so a restaurant is the producer of its own food…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/2025/cite/115A.1441"
        }
       ]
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
         "t": "DEQ approved CAA Oregon's plan in February 2025. Oregon's law covers food serviceware, and ORS 459A.866 says 'the producer of food serviceware is the person that first…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Ecology designated CAA as the PRO in March 2026; producers must be PRO members and non-members cannot sell in WA after March 2029. E2SSB 5284 (RCW 70A.-): packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "lawfilesext.leg.wa.gov",
         "href": "https://lawfilesext.leg.wa.gov/biennium/2025-26/Htm/Bills/Senate%20Bills/5284-S2.htm"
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "AR 194/2022: the producer of packaging supplied to a consumer is the brand holder, else the resident importer, else the retailer that supplied it, and the franchisor…"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclebc.ca",
         "href": "https://recyclebc.ca/producers/registration/are-you-a-steward"
        }
       ]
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
         "t": "Recycle Manitoba (administered by Circular Materials; formerly MMSM)"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "laws.gnb.ca",
         "href": "https://laws.gnb.ca/en/document/cr/2024-37"
        }
       ]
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
         "t": "Program live since Dec 1, 2025. Packaging and packaging-like items (aluminum foil, food containers, wrapping paper) are designated and the brand holder or franchisor…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "novascotia.ca",
         "href": "https://novascotia.ca/just/regulations/regs/envpppextproducer.htm"
        }
       ]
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
         "t": "O. Reg. 391/21 s.9: for blue box packaging added to a product by a brand holder, the producer is the brand holder of the product (the restaurant brand), else the…"
        }
       ]
      ],
      [
       [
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
         "t": "The Circular Materials guidebook (2023) says that in Saskatchewan and Manitoba service packaging supplied at the point of sale by food service is the responsibility of…"
        }
       ]
      ],
      [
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "ARA (Altstoff Recycling Austria); Interzero Circular Solutions Europe; Reclay Systems; ERP Austria (European Recycling Platform)"
        }
       ]
      ],
      [
       [
        {
         "t": "Service packaging (packaging filled at the point of sale, VerpackVO 2014 Z 7): under AWG 2002 s 13g(1) Z 1 the manufacturers and importers of service packaging seated…"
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
         "t": "ris.bka.gv.at",
         "href": "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086"
        }
       ]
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
         "t": "Fost Plus; Valipac"
        }
       ]
      ],
      [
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
         "t": "—"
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
         "t": "ETO (Eesti Taaskasutusorganisatsioon); Eesti Pakendiringlus"
        }
       ]
      ],
      [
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
         "t": "Suomen Pakkaustuottajat Oy (Finnish Packaging Producers Ltd…; Sumi Oy"
        }
       ]
      ],
      [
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
         "t": "Citeo; Citeo Pro; Leko Pro; Twiice"
        }
       ]
      ],
      [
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Der Gruene Punkt - Duales System Deutschland; Interzero Recycling Alliance / Lizenzero; Landbell; Reclay Systems; Einwegkunststofffonds (Umweltbundesamt); 10 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "Service packaging (Serviceverpackungen) is system-participation liable, and VerpackDG § 7(2) lets a manufacturer of such packaging require the upstream distributor to…"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.verpackungsregister.org/en/system-participation-data-reporting/overview-of-system-operators"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/verpackdg/__7.html"
        }
       ]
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
         "t": "CONAI; Corepla"
        }
       ]
      ],
      [
       [
        {
         "t": "CONAI's contribution is charged once at first transfer, so the maker or importer of empty packaging normally invoices it and a restaurant buying empty packaging pays it…"
        }
       ]
      ],
      [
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
         "t": "SIA Latvijas Zaļais punkts; SIA Zaļā josta; AS AJ Power Recycling; SIA Zaļais Centrs"
        }
       ]
      ],
      [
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
         "t": "VsI Gamtos ateitis; VsI Pakuociu tvarkymo organizacija (PTO); VsI Zaliasis taskas"
        }
       ]
      ],
      [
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
         "t": "—"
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
         "t": "Green MT Ltd; GreenPak Coop Society Ltd"
        }
       ]
      ],
      [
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
         "t": "Verpact (formerly Afvalfonds Verpakkingen); Verpact (SUP litter contribution)"
        }
       ]
      ],
      [
       [
        {
         "t": "Per Rijksoverheid and Verpact, brand owners pay the packaging fee and the SUP litter contribution to the same fund, which pays municipalities; the SUP component is a…"
        }
       ]
      ],
      [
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
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2026/619/text.pdf"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "http://apmbh.anpm.ro/-/operatori-economici-autorizati-pentru-preluarea-responsabilitatii-pentru-deseuri-de-ambalaje"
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
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": "SLOPAK d.o.o.; INTERZERO d.o.o.; SUROVINA d.o.o.; DINOS d.o.o.; RECIKEL d.o.o.; EMBAKOM d.o.o."
        }
       ]
      ],
      [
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
         "t": "Service packaging (RD 1055/2022 art 2(e)): the shop or restaurant that hands the packaging to the end customer counts as packer and so is the producer of the product."
        }
       ]
      ],
      [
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "NPA (Naringslivets Producentansvar i Sverige AB); TMResponsibility AB (TMR); Naturvardsverket"
        }
       ]
      ],
      [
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "Ekopak d.o.o.; Eko život d.o.o.; Federation of BiH Environmental Fund"
        }
       ]
      ],
      [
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
         "t": "A.P. \"Moldcontrol\"; Fundația \"ECO SAVE\"; A.O. \"Smart Green Group\"; A.O. \"REGREEN MOLDOVA\"; A.O. \"PRO REP UP\"; A.O. \"Reciclare\""
        }
       ]
      ],
      [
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
         "t": "Grønt Punkt Norge; Norsirk; Infinitum"
        }
       ]
      ],
      [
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
         "t": "ips.pravo.gov.ru",
         "href": "http://ips.pravo.gov.ru/api/ips/legislation/document?nd=1000000000102053807&target_format=html"
        }
       ]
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
         "t": "ekologija.gov.rs",
         "href": "https://www.ekologija.gov.rs/sites/default/files/old-documents/Otpad/Zakoni/Zakon%20o%20ambalazi%20i%20ambalaznom%20otpadu.pdf"
        }
       ]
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
         "t": "PackUK (scheme administrator); Environment Agency, SEPA, NRW, NIEA (regulators)"
        }
       ]
      ],
      [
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "Packaging Law 5771-2011: producers and importers of packaging, including service packaging, must contract a Ministry-recognised body; TMIR (Tamir) is the only…"
        }
       ]
      ],
      [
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "Ethiopia"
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
         "t": "Packaging Producer Responsibility Organisation (PAKPRO); Kenya Extended Producer Responsibility Organization (KEPRO); HAPROK; EPROK"
        }
       ]
      ],
      [
       [
        {
         "t": "A producer includes anyone who fills, refills or repackages, so a restaurant filling its own wraps and dip cups is covered as well as the importer or maker."
        }
       ]
      ],
      [
       [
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
         "t": "Mozambique"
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
         "t": "Ministry of Finance (fee collection and customs clearance)"
        }
       ]
      ],
      [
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
         "t": "National Environmental (Plastic Waste Control) Regulations 2026 (S.I. 20 of 2026) require producers, importers and brand owners of plastic packaging to subscribe to…"
        }
       ]
      ],
      [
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
         "t": "Circular Energy PRO; Fibre Circle; eWASA; CGCSA PRO"
        }
       ]
      ],
      [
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "Plastic Waste Management EPR Guidelines 2026 (S.R.O. 293, Aug 13, 2026): manufacturers, importers and brand owners of plastic wraps, sachets, PP/PS dip cups and lids…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "PWM Rules EPR guidelines: producers, importers and brand owners (PIBOs) register on the CPCB centralized EPR portal and meet their own targets; PROs act only as agents."
        }
       ]
      ],
      [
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
         "t": "Permen LHK 75/2019 roadmap: each producer in manufacturing, retail and food-and-beverage services (restaurants included) files its own waste-reduction roadmap; no PRO…"
        }
       ]
      ],
      [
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
         "t": "Containers and Packaging Recycling Act: obliged are specified businesses that make, import or use containers and packaging, including restaurants (MAFF guide lists 飲食店…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "maff.go.jp",
         "href": "https://www.maff.go.jp/kanto/keiei/zigyo/shokusan_kankyou/attach/pdf/Pamphlet.pdf"
        }
       ]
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "Bolivia"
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
         "t": "helvetas.org",
         "href": "https://helvetas.org/Publications-PDFs/Latin-America/Bolivia/basura_cero/Publiaciones%202024/Reglamento%20REP.pdf"
        }
       ]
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
         "t": "Plastic dip cups, lids, sachets and film wraps are plastic packaging; whether a restaurant is a merchant with duties is unclear (art. 23 V names restaurants only for…"
        }
       ]
      ],
      [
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ReSimple; GIRO; ProREP"
        }
       ]
      ],
      [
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
         "t": "economiacircular.mma.gob.cl",
         "href": "https://economiacircular.mma.gob.cl/wp-content/uploads/2022/03/Res-0240_Catalogo-EyE.pdf"
        }
       ]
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
         "t": "Res. 1407/2018 (compiled with Res. 1342/2020 and 803/2024) defines the producer as anyone who (c) places goods on the market as holder of the brand shown on the…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": "Who registers restaurant packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Official list"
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
         "t": "National co-regulatory route: the National Environment Protection (Used Packaging Materials) Measure 2011 (NEPM, legislation.gov.au F2011L02093) asks each jurisdiction…"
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
         "t": "National co-regulatory route: the National Environment Protection (Used Packaging Materials) Measure 2011 (NEPM, legislation.gov.au F2011L02093) asks each jurisdiction…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "National co-regulatory route: the National Environment Protection (Used Packaging Materials) Measure 2011 (NEPM, legislation.gov.au F2011L02093) asks each jurisdiction…"
        }
       ]
      ],
      [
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
         "t": "National co-regulatory route: the National Environment Protection (Used Packaging Materials) Measure 2011 (NEPM, legislation.gov.au F2011L02093) asks each jurisdiction…"
        }
       ]
      ],
      [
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
         "t": "National co-regulatory route: the National Environment Protection (Used Packaging Materials) Measure 2011 (NEPM, legislation.gov.au F2011L02093) asks each jurisdiction…"
        }
       ]
      ],
      [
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
         "t": "National co-regulatory route: the National Environment Protection (Used Packaging Materials) Measure 2011 (NEPM, legislation.gov.au F2011L02093) asks each jurisdiction…"
        }
       ]
      ],
      [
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
         "t": "National co-regulatory route: the National Environment Protection (Used Packaging Materials) Measure 2011 (NEPM, legislation.gov.au F2011L02093) asks each jurisdiction…"
        }
       ]
      ],
      [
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
     "t": "What happens to these items once used: duties to collect food-service packaging, whether compostable wraps and dip cups must be certified and whether the food-waste bin takes them, the recycling targets that reach their materials, and bans on landfilling or burning packaging. EU members apply the EU's packaging targets (first table); their rows show what they add."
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Producers of single-use plastic food containers and of plastic packets and wrappers for food eaten from the…"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: PPWR (EU) 2025/40 art. 9(1): from Feb 12, 2028 only permeable tea/coffee pouches and soft single-serve units…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: By weight of packaging waste generated: all packaging 65% by Dec 31, 2025 and 70% by…; Recycling: Member states may postpone the material-specific targets (not the all-packaging ones)…"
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Must be certified: CalRecycle labeling page (read): a product labeled \"compostable\" must meet ASTM D6400-19 (plastic) or ASTM…"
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
         "t": "calrecycle.ca.gov",
         "href": "https://calrecycle.ca.gov/plastics/labeling/"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Minn. Stat. 325E.046 (read): a covered product (including food or beverage products and packaging) may be…"
        }
       ]
      ],
      [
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
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/325E.046"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: DSNY residential curbside organics (fetched): accepted items include food-soiled paper and products…"
        }
       ]
      ],
      [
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
         "t": "Recycling: 25% statewide recycling rate for plastic packaging and plastic food serviceware (goal)…; Recycling: 50% by 2040 and 70% by 2050 (goal) (plastic packaging (dip cups, lids, film, sachets))"
        }
       ]
      ],
      [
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
         "t": "Must be certified: RCW 70A.455.040 (read): a product labelled \"compostable\" must meet ASTM D6400, D6868, D8410, ISO 17088 or EN…"
        }
       ]
      ],
      [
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
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.455&full=true"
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "producers must provide residential collection of designated packaging at no charge: curbside every 2 weeks…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: paper products 80% (2027-2029), 90% (2030-2032), 95% (2033) (paper and board packaging…; Recycling: rigid plastics 50% (2027-2029), 60% (2030-2032), 65% (2033) (rigid plastic packaging…; Recycling: flexible plastics 25% (2027-2029), 40% (2030-2032), 47.5% (2033) (flexible plastic…"
        }
       ]
      ],
      [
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
         "t": "Treated as plastic: B.C. Reg. 254/2023 (Single-Use and Plastic Waste Prevention Regulation) defines compostable plastic as…"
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
         "t": "bclaws.gov.bc.ca",
         "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/254_2023"
        }
       ]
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
         "t": "Kept out of food waste: O. Reg. 391/21 (read via the Ontario client, current e-Laws text) makes \"certified compostable product and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 80%, then 85% (paper and board packaging (paper wraps)); Recycling: 50%, then 60% (rigid plastic packaging (dip cups, lids)); Recycling: 10% (2026-27, best efforts), 15% (2028-31), 25% (2032 on) (flexible plastic packaging…"
        }
       ]
      ],
      [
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
         "t": "Accepted with food waste: Montreal brown-bin page (montreal.ca, read Dec 15, 2026): takeout or frozen-meal containers and packaging of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: rigid HDPE and PET 80% (+5% every five years, up to 90%); other rigid plastics 75% (up…; Recovery: printed matter and fibre containers and packaging other than cardboard 80% (+5% after…; Recycling: reclamation 2027-2029: rigid HDPE 65%, PET 70%, other rigid 65%, flexible 40%, fibre…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "montreal.ca",
         "href": "https://montreal.ca/articles/quoi-deposer-dans-le-bac-brun-44580"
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Must be certified: Kompostverordnung (RIS, Fassung 16.12.2026) Anlage 1: food-contact paper without plastic coating is an…"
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
         "t": "Kept out of food waste: Flanders: Vlaco (the Flemish organics body; https://vlaco.be/composteerbare_kunststoffen, undated, page also…"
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
         "t": "Distributors, including retailers selling to end consumers, must take back packaging waste at the point of…"
        }
       ]
      ],
      [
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
         "t": "Producers of single-use plastic food containers and wrappers must pay for collection from public bins… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: The Minister may allow waste with biodegradability and compostability properties conforming to European…"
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
         "t": "Businesses must sort their waste for separate collection, including plastic, paper, cardboard and food…"
        }
       ]
      ],
      [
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
         "t": "Kept out of food waste: Climate Ministry guidance (not statute): biodegradable and compostable tableware goes in mixed waste, not…"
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
         "t": "Operators of establishments open to the public (restaurants included) must organize separate collection of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: L541-21-1 I (in force, read through the Légifrance API on Dec 15, 2026): waste with similar biodegradability…"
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
         "t": "Kept out of food waste: BioAbfV Anhang 1 (read Dec 15, 2026): kitchen paper and newspaper may be added to composting only in small…"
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
         "t": "Accepted with food waste: Act CLXXXV of 2012 s. 60/A(2): waste with biodegradability/compostability like biowaste that meets European…"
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
         "t": "Must be certified: Art. 226-quinquies D.Lgs. 152/2006 (inserted by D.L. 143 of Aug 7, 2026, in force Aug 8, 2026; converted by…"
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
         "t": "Packaging 'responsables' must ensure take-back or collection of used packaging and packaging waste from…"
        }
       ]
      ],
      [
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
         "t": "Businesses that hand out single-use food packaging (boxes and trays, with or without lid) or drinking…"
        }
       ]
      ],
      [
       [
        {
         "t": "Kept out of food waste: Milieu Centraal (page last changed Jun 26, 2026): compostable plastic packaging belongs in residual waste…"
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
         "t": "Accepted with food waste: Packaging recoverable by composting and anaerobic digestion that meets applicable national or European…"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: OUG 92/2021 art. 33(2): the environmental agency decides in the permit whether waste with similar…"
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
         "t": "Landfill: Law 249/2015 art. 16(14) (2015 text): packaging waste may not go to…"
        }
       ]
      ],
      [
       [
        {
         "t": "fao.org",
         "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC242692/"
        }
       ]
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
         "t": "Accepted with food waste: Ley 7/2022 art. 28: local entities may collect packaging and other compostable plastic waste that meets EN…"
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Recycling: 22.5% of plastic packaging waste (plastic-to-plastic only) (plastic packaging (dip…; Recycling: 60% of paper and cardboard packaging waste (paper and board packaging (wraps)); Recycling: 55-80% of all packaging waste by weight (all packaging)"
        }
       ]
      ],
      [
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
         "t": "Iceland"
        }
       ]
      ],
      [
       [
        {
         "t": "Urvinnslusjodur (the recycling fund) holds extended producer responsibility for single-use plastic drinking…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 65% (all packaging); Recycling: 50% (plastic packaging (dip cups, lids, film, sachets)); Recycling: 75% (paper and board packaging (wraps))"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Recovery: 50% of packaging by 2029 (all packaging); Recycling: 45% of packaging by 2029 (all packaging); Recycling: 50% by 2029 (paper and board packaging (wraps))"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste"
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
         "t": "Recycling: 52% of plastic packaging (excluding EPS), 47% from 2025 (plastic packaging (dip cups…; Recycling: 90% of brown paper packaging (80% from 2025); 60% of packaging cardboard (paper and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Par. 9-4 (read via Lovdata, summary) lists untreated biodegradable…"
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-930"
        }
       ]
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
         "t": "—"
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
         "t": "Switzerland"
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
         "t": "Accepted with food waste: VVEA art. 34 para 3: packaged biowaste may go to composting or digestion plants only if the packaging is…"
        }
       ]
      ],
      [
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
         "t": "Kept out of food waste: GOV.UK workplace guidance (Simpler Recycling, workplace rules from Mar 31, 2025; micro-firms from Mar 31…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (dip cups…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/simpler-recycling-workplace-recycling-in-england"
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Service packaging (takeaway wrappers and food-service items) falls under the producer duty to fund… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 60% of all packaging; 60% of paper and cardboard packaging; 22.5% of plastic packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Landfill and incineration: Art. 9 prohibits open burning of plastics and burying them, from the…"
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
         "t": "plastic product producers must ensure their products are collected at end of service for reuse or recycling… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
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
         "t": "Incineration: No person may dispose of solid waste by burning it in public or…"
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
         "t": "Must be certified: GN 156 of 2020: \"biodegradable single use product\" means a product made from a material other than plastic…"
        }
       ]
      ],
      [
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
         "t": "manufacturers and importers of plastic and foam products must run a NESREA-approved extended product…"
        }
       ]
      ],
      [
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
         "t": "every manufacturer, wholesaler and retailer of single-use plastic items must put in place mechanisms to…"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Law 17/2019 art. 4: manufacture, import, use or sale of home compostable plastic items (and woven…"
        }
       ]
      ],
      [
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
         "t": "Must be certified: Biodegradable utensils (defined to include food and drink containers) and biodegradable takeaway boxes are…"
        }
       ]
      ],
      [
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
         "t": "producers of listed paper and plastic packaging and single-use products must set up collection, reuse…"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: GN 1187 of 2020 counts biodegradable and compostable packaging only if it uses approved compostable raw…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: corrugated and kraft paper: collection 60% to 80%, recycling 58% to 78% over years 1 to…; Recycling: flexible polyolefin and multi-layer film: collection 47% to 55%, recycling 42% to 50%…; Recycling: single-use plastic products: collection 60% to 80%, recycling 30% to 50% (recycled…"
        }
       ]
      ],
      [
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
         "t": "manufacturers and importers of plastics must label them with use, recycling and disposal instructions (reg.…"
        }
       ]
      ],
      [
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Collection: 15% of plastic waste collected, years 1-2; 30% from year 3 (rigid, flexible, EPS and…; Recycling: 7.5% recycled, years 1-2; 15% from year 3 (rigid, flexible, EPS and non-banned…"
        }
       ]
      ],
      [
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
         "t": "Must be certified: PWM Rules (as amended 2021 and 2024) treat compostable plastic as its own EPR Category IV (sheets and carry…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Minimum recycling share of the producer's EPR target by category: Category I (rigid)…"
        }
       ]
      ],
      [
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
         "t": "Kazakhstan"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill: Landfills may not accept waste plastics, plastic and polyethylene…"
        }
       ]
      ],
      [
       [
        {
         "t": "adilet.zan.kz",
         "href": "https://adilet.zan.kz/rus/docs/K2100000400"
        }
       ]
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Must be certified: Ley 21.368 arts. 3-5 (in force 54 months after the Aug 13, 2021 publication, about Feb 2026) allow takeaway…"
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
         "t": "economiacircular.mma.gob.cl",
         "href": "https://economiacircular.mma.gob.cl/wp-content/uploads/2026/01/Reglamento-PUSU.pdf"
        }
       ]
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
         "t": "Must be certified: compulsory standard TTCS 9:2023 for biodegradable food-contact single-use products designed for composting…"
        }
       ]
      ],
      [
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
         "t": "manufacturers and importers of packaging must join or hold a packaging waste management plan; distributors…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recovery: 30% overall (at least 20% per material) by Dec 31, 2026; 50% overall (at least 35% per…; Recovery: 50% by weight by Dec 31, 2025, 60% by Dec 31, 2027, 85% by Dec 31, 2032, as the…"
        }
       ]
      ],
      [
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
         "t": "Collection of food-service packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable packaging"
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
         "t": "Kept out of food waste: NSW EPA (page read Dec 2026): only AS 4736-2006 certified compostable kitchen-caddy liners and fibre-based…"
        }
       ]
      ],
      [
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
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/household-recycling-overview/what-can-go-in-your-fogo-bin"
        }
       ]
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
         "t": "Treated as plastic: 'Plastic' means any plastic material including bio-based, whether or not designed to degrade (reg 3(1) of…"
        }
       ]
      ],
      [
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
         "t": "Must be certified: Queensland's banned-items page (read Dec 2026): single-use alternatives that contain compostable plastics…"
        }
       ]
      ],
      [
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
         "t": "Accepted with food waste: SA EPA guideline (read Dec 2026): takeaway food containers, bowls, trays and lids are exempt from the…"
        }
       ]
      ],
      [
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
         "href": "https://www.replacethewaste.sa.gov.au/guideline-food-containers"
        }
       ]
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
         "t": "Must be certified: Hobart by-law only: 'compostable' means 60% aerobic decomposition within 180 days and 90% disintegration in…"
        }
       ]
      ],
      [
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
         "t": "Kept out of food waste: EPA Victoria (read Dec 2026): the single-use plastic ban \"also applies to biodegradable, degradable and…"
        }
       ]
      ],
      [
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
         "t": "Kept out of food waste: WA Waste Authority 'Towards cleaner compost' (read Dec 2026): the FOGO bin takes food organics, garden…"
        }
       ]
      ],
      [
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
         "t": "wasteauthority.wa.gov.au",
         "href": "https://www.wasteauthority.wa.gov.au/about/view/towards-cleaner-compost"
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
     "t": "Dated steps from today to 2032, from official sources."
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
         "t": "Date"
        }
       ]
      ],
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
         "t": "What happens"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2026"
        }
       ]
      ],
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
         "t": "Reduction target year"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2026"
        }
       ]
      ],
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
         "t": "Measurable reduction against first reported year"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2026"
        }
       ]
      ],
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
         "t": "Reduction target year: measurable cut vs 2022)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2026"
        }
       ]
      ],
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
         "t": "60% reduction target year"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2026"
        }
       ]
      ],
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
         "t": "2026 recovery target of 60% of prior-year plastic packaging footprint falls due"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2026"
        }
       ]
      ],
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
         "t": "last reduction step"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2026"
        }
       ]
      ],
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
         "t": "30% recovery target"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 list takes over, rates unchanged"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 rates apply"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "recovery index rises to 33%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "Minimum charge rises to BGN 0.40"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "first 2027 fee invoice"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "year-5 non-household targets step up"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "first 2027 dues invoice"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 list takes over"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "BEK 1104/2026 takes effect and repeals BEK 681/2020"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "Fee rates indexed each 1 January"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 rates take over"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 fees apply"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027-28 total rises to EUR 4.77"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 tariff takes over"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "Enforcement start"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "Tax takes effect"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "ILT enforcement start for offices/companies and reporting sites"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "New Hampshire"
        }
       ]
      ],
      [
       [
        {
         "t": "Ban begins"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "New Mexico"
        }
       ]
      ],
      [
       [
        {
         "t": "Food packaging ban begins"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "cost coverage starts"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 fee year starts"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "2027 Ecoembes prices start"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "NFS 2026:16"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2027"
        }
       ]
      ],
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
         "t": "new"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "BYO container duty applies"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mar 31, 2027"
        }
       ]
      ],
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
         "t": "minimum recycled-content targets apply to plastic packaging, from 40% rigid down to 5% Cat"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Apr 1, 2027"
        }
       ]
      ],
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
         "t": "FY2027 unit prices start"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jun 30, 2027"
        }
       ]
      ],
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
         "t": "end of 12-month transition for packaging already on the market"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jun 30, 2027"
        }
       ]
      ],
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
         "t": "Current waiver for foil wraps ends unless renewed"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jul 1, 2027"
        }
       ]
      ],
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
         "t": "retail-prepackaged exemption 3-C repealed"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jul 1, 2027"
        }
       ]
      ],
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
         "t": "Use of a regulated chemical as processing/mold-release agent counts as intentional if detected in the final package"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jul 7, 2027"
        }
       ]
      ],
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
         "t": "all institutions and businesses enter the selective collection system"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2028"
        }
       ]
      ],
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
         "t": "EPR becomes mandatory for all producers and importers regardless of quantity, as amended 2024)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 12, 2028"
        }
       ]
      ],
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
         "t": "Ban begins"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "Reuse offer duty starts"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "Germany"
        }
       ]
      ],
      [
       [
        {
         "t": "Duty for beverage cups narrows to plastic as PPWR Arts"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jul 1, 2028"
        }
       ]
      ],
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
         "t": "PVC film-wrap exemptions in s"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jul 1, 2028"
        }
       ]
      ],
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
         "t": "PRO plan due"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oct 1, 2028"
        }
       ]
      ],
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
         "t": "Draft PRO plans due to Ecology October 2028"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2029"
        }
       ]
      ],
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
         "t": "first upward adjustment of recycling rates and of the Fs contribution"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jul 1, 2029"
        }
       ]
      ],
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
         "t": "EPS food container ban"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "Annex V restrictions apply)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "European Union"
        }
       ]
      ],
      [
       [
        {
         "t": "Recyclability grade C minimum and 10%/30% recycled content for contact-sensitive plastic"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "Indonesia"
        }
       ]
      ],
      [
       [
        {
         "t": "sachet ban and ban on foam food containers/foam plastic"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "Administrative fines begin"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jul 8, 2030"
        }
       ]
      ],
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
         "t": "ban on art"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dec 31, 2030"
        }
       ]
      ],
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
         "t": "production and import of non-biodegradable single-use plastic stops"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2032"
        }
       ]
      ],
      [
       [
        {
         "t": "Illinois"
        }
       ]
      ],
      [
       [
        {
         "t": "product ban start"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2032"
        }
       ]
      ],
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
         "t": "general PFAS product ban"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jan 1, 2032"
        }
       ]
      ],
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
         "t": "latest date for commissioner-added bans"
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
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Check the barrier chemistry of every wrap you buy.",
       "b": 1
      },
      {
       "t": " A wrap with intentionally added PFAS is already illegal in the EU, in 12 US states, in Denmark, and soon in New Mexico and New Hampshire. Ask suppliers for a certificate of compliance; Connecticut, Vermont and Rhode Island require one on request."
      }
     ]
    ],
    [
     [
      {
       "t": "Don't assume a plastic dip cup is outside PFAS rules.",
       "b": 1
      },
      {
       "t": " In the EU and in the US states whose laws cover every material, it's in. In paper-only states, a fiber dip cup is in and a plastic one is out."
      }
     ]
    ],
    [
     [
      {
       "t": "Plan for the 2030 EU change to in-store sauces.",
       "b": 1
      },
      {
       "t": " Single-use plastic sauce portions can't be used for eating in from Jan 1, 2030. Bulk dispensers or reusable ramekins for dine-in, with sachets and dip cups kept for takeaway, meet both rules."
      }
     ]
    ],
    [
     [
      {
       "t": "Know who registers your packaging in each market.",
       "b": 1
      },
      {
       "t": " In Germany a restaurant using its own logo is the producer; in Oregon it's whoever first sells the empty foodware into the state; in Ontario it's the brand holder or franchisor. That decides whose fee report a wrap goes in."
      }
     ]
    ],
    [
     [
      {
       "t": "Price the material switch, not just the item.",
       "b": 1
      },
      {
       "t": " Producer fees per kilogram differ by material in every scheme, and coated paper often pays the plastic or composite rate. A move to plain greaseproof paper or foil changes the fee line as well as the PFAS question."
      }
     ]
    ],
    [
     [
      {
       "t": "Food-soiled wraps rarely count as recyclable.",
       "b": 1
      },
      {
       "t": " Several organics programs (NSW, Western Australia, Toronto, Metro Vancouver, the UK) keep compostable packaging out of the food-waste bin; others (South Australia, Montreal, much of southern Europe) accept it. A compostable wrap helps only where the bin takes it."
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
     "t": "Texts most of this deep dive rests on",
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
       "t": "Directive (EU) 2019/904 on single-use plastics",
       "href": "https://eur-lex.europa.eu/eli/dir/2019/904/oj"
      },
      {
       "t": " and the "
      },
      {
       "t": "Commission guidelines on single-use plastic products",
       "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021XC0607(03"
      },
      {
       "t": ")"
      }
     ]
    ],
    [
     [
      {
       "t": "Regulation (EU) 2025/40 on packaging and packaging waste",
       "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj"
      }
     ]
    ],
    [
     [
      {
       "t": "Washington RCW 70A.222.070",
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.222.070"
      },
      {
       "t": " and "
      },
      {
       "t": "RCW 70A.245",
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245"
      }
     ]
    ],
    [
     [
      {
       "t": "Oregon SB 543 (2023)",
       "href": "https://olis.oregonlegislature.gov/liz/2023R1/Measures/Overview/SB543"
      }
     ]
    ],
    [
     [
      {
       "t": "Chile Ley 21.368",
       "href": "https://www.bcn.cl/leychile/navegar?idNorma=1163603"
      }
     ]
    ],
    [
     [
      {
       "t": "British Columbia Reg. 254/2023",
       "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/254_2023"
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
       "href": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=HSC&sectionNum=109000"
      },
      {
       "t": " · "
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
       "t": "Colorado",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "leg.colorado.gov",
       "href": "https://leg.colorado.gov/bill_files/101769/download"
      },
      {
       "t": " · "
      },
      {
       "t": "leg.colorado.gov",
       "href": "https://leg.colorado.gov/bill_files/52930/download"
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
       "t": "Connecticut",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "cga.ct.gov",
       "href": "https://www.cga.ct.gov/2021/ACT/PA/PDF/2021PA-00191-R00SB-00837-PA.PDF"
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
       "t": "delcode.delaware.gov",
       "href": "https://delcode.delaware.gov/title16/c030Q/"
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
       "href": "https://code.dccouncil.gov/us/dc/council/code/titles/8/chapters/15A"
      },
      {
       "t": " · "
      },
      {
       "t": "code.dccouncil.gov",
       "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1533"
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
       "href": "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0400-0499/0403/Sections/0403.7033.html"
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
       "t": "data.capitol.hawaii.gov",
       "href": "https://data.capitol.hawaii.gov/hrscurrent/Vol06_Ch0321-0344/HRS0321/HRS_0321-0602.htm"
      },
      {
       "t": " · "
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
       "t": "Illinois",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "ilga.gov",
       "href": "https://ilga.gov/ftp/Public%20Acts/104/104-0231.htm"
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
       "t": "maine.gov",
       "href": "https://www.maine.gov/sos/sites/maine.gov.sos/files/content/assets/096c080-2024-100-20-AMD-.docx"
      },
      {
       "t": " · "
      },
      {
       "t": "legislature.maine.gov",
       "href": "https://legislature.maine.gov/legis/statutes/38/title38sec1614.html"
      },
      {
       "t": " · "
      },
      {
       "t": "legislature.maine.gov",
       "href": "https://legislature.maine.gov/statutes/38/title38sec1572.html"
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
       "href": "https://mgaleg.maryland.gov/2022rs/Chapters_noln/CH_138_hb0275e.pdf"
      },
      {
       "t": " · "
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
       "href": "https://www.revisor.mn.gov/statutes/cite/325F.075"
      },
      {
       "t": " · "
      },
      {
       "t": "revisor.mn.gov",
       "href": "https://www.revisor.mn.gov/statutes/cite/116.943"
      },
      {
       "t": " · "
      },
      {
       "t": "revisor.mn.gov",
       "href": "https://www.revisor.mn.gov/statutes/cite/115A.1441"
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
       "t": "New Hampshire",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gc.nh.gov",
       "href": "https://gc.nh.gov/rsa/html/X/149-M/149-M-64.htm"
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
       "t": "pub.njleg.gov",
       "href": "https://pub.njleg.gov/bills/2024/PL25/202_.HTM"
      },
      {
       "t": " · "
      },
      {
       "t": "pub.njleg.state.nj.us",
       "href": "https://pub.njleg.state.nj.us/Bills/2020/PL20/117_.HTM"
      }
     ]
    ],
    [
     [
      {
       "t": "New Mexico",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "nmlegis.gov",
       "href": "https://www.nmlegis.gov/Sessions/25%20Regular/final/HB0212.pdf"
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
       "href": "https://www.nysenate.gov/legislation/bills/2019/S8817"
      },
      {
       "t": " · "
      },
      {
       "t": "nysenate.gov",
       "href": "https://www.nysenate.gov/legislation/laws/ENV/27-3003"
      },
      {
       "t": " · "
      },
      {
       "t": "nyc.gov",
       "href": "https://www.nyc.gov/site/dsny/businesses/materials-handling/utensils-condiments-napkins.page"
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
       "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB543/Enrolled"
      },
      {
       "t": " · "
      },
      {
       "t": "portland.gov",
       "href": "https://www.portland.gov/bps/garbage-recycling/business-garbage-policies/single-use-plastics"
      },
      {
       "t": " · "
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
       "t": "webserver.rilegislature.gov",
       "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-18.13/23-18.13-4.htm"
      },
      {
       "t": " · "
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
       "t": "United States (federal)",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "fda.gov",
       "href": "https://www.fda.gov/food/process-contaminants-food/authorized-uses-pfas-food-contact-applications"
      },
      {
       "t": " · "
      },
      {
       "t": "doee.dc.gov",
       "href": "https://doee.dc.gov/node/1544271"
      },
      {
       "t": " · "
      },
      {
       "t": "doee.dc.gov",
       "href": "https://doee.dc.gov/node/1264906"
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
       "href": "https://legislature.vermont.gov/statutes/section/09/063/02494w"
      },
      {
       "t": " · "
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
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.222.010"
      },
      {
       "t": " · "
      },
      {
       "t": "app.leg.wa.gov",
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245.080"
      },
      {
       "t": " · "
      },
      {
       "t": "app.leg.wa.gov",
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245&full=true"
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
       "t": "kings-printer.alberta.ca",
       "href": "https://kings-printer.alberta.ca/documents/Regs/2022_194.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "edmonton.ca",
       "href": "https://www.edmonton.ca/sites/default/files/public-files/assets/PDF/SingleUseBylawGuide.pdf"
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
       "t": "bclaws.gov.bc.ca",
       "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/449_2004"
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
       "href": "https://gazette.gc.ca/rp-pr/p1/2025/2025-12-20/html/reg1-eng.html"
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
       "t": "web2.gov.mb.ca",
       "href": "https://web2.gov.mb.ca/laws/regs/current/195-2008.php?lang=en"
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
       "t": "paot.org.mx",
       "href": "https://paot.org.mx/centro/leyes/df/pdf/2026/LEY%20DE%20RESIDUOS%20SOLIDOS%20DE%20LA%20CIUDAD%20DE%20MEXICO%2024_12_2025.pdf"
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
       "t": "semahn.chiapas.gob.mx",
       "href": "https://www.semahn.chiapas.gob.mx/portal/descargas/residuos_solidos/reformaleyambientaldecreto204.pdf"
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
       "t": "laws.gnb.ca",
       "href": "https://laws.gnb.ca/en/document/cr/2024-37"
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
       "t": "novascotia.ca",
       "href": "https://novascotia.ca/just/regulations/regs/envpppextproducer.htm"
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
       "t": "toronto.ca",
       "href": "https://www.toronto.ca/legdocs/municode/toronto-code-702.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "ero.ontario.ca",
       "href": "https://ero.ontario.ca/notice/026-1058"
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
       "t": "legisquebec.gouv.qc.ca",
       "href": "https://www.legisquebec.gouv.qc.ca/en/document/cr/Q-2,%20r.%2046.01"
      },
      {
       "t": " · "
      },
      {
       "t": "guichetguta.ca",
       "href": "https://guichetguta.ca/wp-content/uploads/2023/03/21-040.pdf"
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
       "t": "publications.saskatchewan.ca",
       "href": "https://publications.saskatchewan.ca/api/v1/products/120606/formats/139460/download"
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
       "t": "greendot.com.cy",
       "href": "https://greendot.com.cy/wp-content/uploads/DETAILED-STATEMENT-2026.xls"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "http://faolex.fao.org/docs/pdf/cyp214376.pdf"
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
       "href": "https://www.retsinformation.dk/eli/lta/2026/1104"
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
       "t": "eto.ee",
       "href": "https://www.eto.ee/pakendiettevotjale/teenustasud/"
      },
      {
       "t": " · "
      },
      {
       "t": "kliimaministeerium.ee",
       "href": "https://kliimaministeerium.ee/ulevaade-jaatmeseaduse-pakendiseaduse-ja-tubakaseaduse-peamistest-muudatustest-mis-seotud-uhekordse"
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
       "t": "miteco.gob.es",
       "href": "https://www.miteco.gob.es/content/dam/miteco/es/calidad-y-evaluacion-ambiental/publicaciones/c20213762finalguidelines_single-use_plastics_products_tcm30-527113.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "api.atlascircular.com",
       "href": "https://api.atlascircular.com/bills/107258/text"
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
       "href": "https://rinkiin.fi/app/uploads/2026/10/FI-2027-Hinnasto-SPT.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "finlex.fi",
       "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/512"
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
       "t": "ecd-bo.citeo.com",
       "href": "https://ecd-bo.citeo.com/ecd2/medias/citeo/public/fr/guide-du-tarif-des-emballages-menagers-2026.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "aida.ineris.fr",
       "href": "https://aida.ineris.fr/node/40039"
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
       "t": "potsdam.de",
       "href": "https://www.potsdam.de/system/files/document/Lesefassung%20Verpackungssteuersatzung%20-%20%C3%84nderung%201%20%28K000186890%29_0.PDF"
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
       "t": "normattiva.it",
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04"
      },
      {
       "t": " · "
      },
      {
       "t": "normattiva.it",
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
      },
      {
       "t": " · "
      },
      {
       "t": "conai.org",
       "href": "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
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
       "href": "https://likumi.lv/ta/id/323733"
      },
      {
       "t": " · "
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
       "t": "wdocs-pub.chd.lu",
       "href": "https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8482/20260731_AmendementGouvernemental.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "legilux.public.lu",
       "href": "https://legilux.public.lu/eli/etat/leg/loi/2012/03/21/n1/consolide/20230101"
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
      },
      {
       "t": " · "
      },
      {
       "t": "ondernemersplein.overheid.nl",
       "href": "https://ondernemersplein.overheid.nl/wetswijzigingen/meerprijs-wegwerpbekers-en-bakjes-verdwijnt/"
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
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2686/text.html"
      },
      {
       "t": " · "
      },
      {
       "t": "api.sejm.gov.pl",
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2679/text.html"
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
       "href": "https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2014-66624400"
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
       "t": "mmediu.ro",
       "href": "https://mmediu.ro/storage/2025/06/Analiza-art.4_PUF_Rev.3-1.pdf"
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
       "t": "zdruzenjeobcin.si",
       "href": "https://www.zdruzenjeobcin.si/wp-content/uploads/Izvajanje-Uredbe-o-zmanjsanju-vpliva-nekaterih-plasticnih-proizvodov-obcine.pdf"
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
       "href": "https://ecoembesempresas.com/app/uploads/2026/08/Ecoembes_Precios2027.pdf"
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
       "t": "naturvardsverket.se",
       "href": "https://www.naturvardsverket.se/globalassets/nfs/2026/nfs-2026-16.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "riksdagen.se",
       "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2021996-om-engangsprodukter_sfs-2021-996/"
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
      },
      {
       "t": " · "
      },
      {
       "t": "konsultimipublik.gov.al",
       "href": "https://konsultimipublik.gov.al/Konsultime/Detaje/1072"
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
       "href": "https://www.ekopak.ba/files/admin/docs/b1f209383c23658ca81c15542ccc41f6.pdf"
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
       "t": "eko-fond.co.me",
       "href": "https://eko-fond.co.me/files/regulativa/zakoni/Zakon%20o%20upravljanju%20otpadom.pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "daera-ni.gov.uk",
       "href": "https://www.daera-ni.gov.uk/articles/single-use-plastic-directive"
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
       "href": "https://lovdata.no/dokument/LTI/forskrift/2025-11-12-2278"
      },
      {
       "t": " · "
      },
      {
       "t": "grontpunkt.no",
       "href": "https://www.grontpunkt.no/medlemskap/vederlagssatser"
      },
      {
       "t": " · "
      },
      {
       "t": "miljodirektoratet.no",
       "href": "https://www.miljodirektoratet.no/aktuelt/nyheter/2026/september-2026/forbyr-pfas-stoff-i-vanlege-produkt/"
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
       "href": "https://www.legislation.gov.uk/ssi/2021/410/made"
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
       "href": "https://www.paragraf.rs/propisi_download/zakon-o-naknadama-za-koriscenje-javnih-dobara.pdf"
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
       "t": "newsd.admin.ch",
       "href": "https://www.newsd.admin.ch/newsd/message/attachments/90961.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "bafu.admin.ch",
       "href": "https://www.bafu.admin.ch/de/pfas-chemrrv"
      },
      {
       "t": " · "
      },
      {
       "t": "bs.ch",
       "href": "https://www.bs.ch/wsu/aue/abteilung-abfall-und-rohstoffe/mehrweggeschirrpflicht"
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
       "href": "https://www.legislation.gov.uk/asc/2023/2/schedule"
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
       "t": "fs.knesset.gov.il",
       "href": "https://fs.knesset.gov.il/18/law/18_lsr_301233.pdf"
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
       "href": "https://www.saso.gov.sa/Documents/SASO-Technical-Regulations-English.pdf"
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
       "t": "dm.gov.ae",
       "href": "https://www.dm.gov.ae/dubai-to-enforce-final-phase-of-single-use-plastic-ban-from-2026/"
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
       "t": "Ethiopia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "epa.gov.et",
       "href": "https://www.epa.gov.et/images/PDF/Proc.No%201383-2025%20Solid%20Waste%20Management%20and%20Disposal.pdf"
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
       "t": "new.kenyalaw.org",
       "href": "https://new.kenyalaw.org/akn/ke/act/ln/2024/181/eng@2024-12-06"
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
       "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/22%28i%29.%20GN%20156%20of%202020.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "environment.govmu.org",
       "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/22%28i%29.%20GN%20156%20of%202020%20-%20%20Environment%20Protection%20%28Control%20of%20single%20use%20plastic%20products%29%20Regulations%202020.pdf"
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
       "t": "douane.gov.ma",
       "href": "https://www.douane.gov.ma/dms/loadDocument?documentId=62508&application=rdii"
      }
     ]
    ],
    [
     [
      {
       "t": "Mozambique",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "inm.gov.mz",
       "href": "https://www.inm.gov.mz/pt-br/produtos?page=190"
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
       "t": "Seychelles",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gazette.sc",
       "href": "https://www.gazette.sc/sites/default/files/2026-11/SI%2074%202026%20-%20Customs%20Management.pdf"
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
       "t": "leap.unep.org",
       "href": "https://leap.unep.org/sites/default/files/legislation/Zimbabwe%20%28Plastic%20Packaging%20and%20Plastic%20Bottles%29%20%28Amendment%29%20Regulations%2C%202012.pdf"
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
       "t": "Bangladesh",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "dpp.gov.bd",
       "href": "https://www.dpp.gov.bd/upload_file/gazettes/62642_41454.pdf"
      }
     ]
    ],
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
      },
      {
       "t": " · "
      },
      {
       "t": "hnsthb.hainan.gov.cn",
       "href": "https://hnsthb.hainan.gov.cn/xxgk/0200/0202/hjywgl/trhjgl/202301/t20230104_3340486.html"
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
       "t": "fssai.gov.in",
       "href": "https://www.fssai.gov.in/upload/uploadfiles/files/Draft%20FSS_Packaging_Amendment%20regulations2025.pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "peraturan.bpk.go.id",
       "href": "https://peraturan.bpk.go.id/Read/421927/Per%20BPOM%20Nomor%2011%20Tahun%202026.pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "laws.e-gov.go.jp",
       "href": "https://laws.e-gov.go.jp/law/503AC0000000060"
      },
      {
       "t": " · "
      },
      {
       "t": "caa.go.jp",
       "href": "https://www.caa.go.jp/policies/policy/standards_evaluation/appliance/positive_list_new/consultation/assets/cms_standards101_250509_03.pdf"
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
       "t": "Pakistan",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/pak168042.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "environment.gov.pk",
       "href": "https://environment.gov.pk/SiteImage/Misc/files/Regulations/Single%20use%20Plastics%20Prohibition%202023.pdf"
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
       "href": "https://www.law.go.kr/법령/자원의절약과재활용촉진에관한법률시행령"
      },
      {
       "t": " · "
      },
      {
       "t": "law.go.kr",
       "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=283445&efYd=20260820"
      },
      {
       "t": " · "
      },
      {
       "t": "mfds.go.kr",
       "href": "https://www.mfds.go.kr/brd/m_580/view.do?seq=129"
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
       "t": "recycle.ntpc.gov.tw",
       "href": "https://recycle.ntpc.gov.tw/Article/Content/3f024a368e354173ba31e54c4018bb01"
      },
      {
       "t": " · "
      },
      {
       "t": "fda.gov.tw",
       "href": "https://www.fda.gov.tw/Tc/newsContent.aspx?cid=3&id=31357"
      },
      {
       "t": " · "
      },
      {
       "t": "gazette.nat.gov.tw",
       "href": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032186/ch07/type3/gov60/num22/Eg.pdf"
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
       "t": "eping.wto.org",
       "href": "https://eping.wto.org/en/DOL/GetDocument?dolLink=G%2FTBTN21%2FTHA604A2&notificationId=108284"
      },
      {
       "t": " · "
      },
      {
       "t": "onep.go.th",
       "href": "https://www.onep.go.th/?p=64090"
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
       "t": "Argentina",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "marval.com",
       "href": "https://www.marval.com/archive/a_newsletters/Chaco-Ley3700.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Bahamas",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "elaw.org",
       "href": "https://elaw.org/wp-content/uploads/archive/attachments/publicresource/BS_20Dec2019.pdf"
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
       "t": "prefeitura.sp.gov.br",
       "href": "https://www.prefeitura.sp.gov.br/cidade/secretarias/upload/DOC%2014_01_2020.doc"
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
       "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2021/08/13/43027/01/1993947.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "leydeplasticos.mma.gob.cl",
       "href": "https://leydeplasticos.mma.gob.cl/storage/recursos/GUIA_PUSU.pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "secretariasenado.gov.co",
       "href": "http://www.secretariasenado.gov.co/senado/basedoc/ley_2277_2022_pr001.html"
      },
      {
       "t": " · "
      },
      {
       "t": "cancilleria.gov.co",
       "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_1407_2018.htm"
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
       "href": "https://www.impo.com.uy/bases/todgi-2023/11-2024"
      },
      {
       "t": " · "
      },
      {
       "t": "impo.com.uy",
       "href": "https://www.impo.com.uy/bases/resoluciones-ma/SN20210506001-2021"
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
       "t": "Australian Capital Territory",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.act.gov.au",
       "href": "https://www.legislation.act.gov.au/a/2023-39"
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
       "t": "legislation.nsw.gov.au",
       "href": "https://legislation.nsw.gov.au/view/html/bill/b5253207-9ae0-45b2-bf63-455c61fc1a4f"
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
       "href": "https://www.legislation.govt.nz/regulation/public/2022/0069/latest/whole.html"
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
       "t": "Samoa",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "leap.unep.org",
       "href": "https://leap.unep.org/sites/default/files/2024-10/15%20Samoa%20PUBLIC%20NOTICE%20PLASTIC%20PROHIBITION%20%28BAN%29%202019.pdf"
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
       "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/single-use-and-other-plastic-products-%28waste-avoidance%29-regulations-2021"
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
       "t": "hobartcity.com.au",
       "href": "https://www.hobartcity.com.au/files/assets/public/public-health/food/single-use-plastics-by-law.pdf"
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
       "href": "https://environment.gov.vu/images/Environmental.Protection/Official-Gazette-No.-10-of-2018.pdf"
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
       "href": "https://wa.gov.au/system/files/2024-12/plan-for-plastics-faq-december-2024.pdf"
      }
     ]
    ]
   ]
  }
 ]
};
