// Policy briefing (Dec 21, 2026): what makes a producer rule strong, scored across every enacted law in the library.
// Built from tmp/deep_dive/policy_briefing/policy_briefing_v1.md (scoring scripts in tmp/deep_dive/policy_briefing/scripts).
import type { DeepDive } from './types';
import { PRODUCER_RULES_META } from './meta';

export const PRODUCER_RULES: DeepDive = {
 ...PRODUCER_RULES_META,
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
     "t": "Coverage.",
     "b": 1
    },
    {
     "t": " We read every enacted circular-economy law in the Atlas library: 2,388 laws and regulations, from 234 jurisdictions in 100 countries plus the EU. 2,291 had text we could assess. Of those, 1,816 create obligations of their own. The rest are amendments (309), strategies and plans (101), resolutions (24), studies (14), sunset extensions (11), preemption acts (14) and repeals (2). They are scored separately. Each law was scored on the eight things a rule needs before anyone can be held to it. The score reads the law's text, not how well it is enforced on the ground."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Almost every law says who must act. Fewer than half say how anyone will know they did."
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
       "t": "93% of laws name a duty-holder and 98% give it a duty. Only 42% make anyone report results.",
       "b": 1
      },
      {
       "t": " 47% carry a penalty. 36% put money on the line: a fee, a deposit, a tax or an eco-modulated charge. Laws rarely fail at the front end, naming who and what. They fail at the back end: proof and consequences."
      }
     ]
    ],
    [
     [
      {
       "t": "177 of 1,816 laws (10%) have all eight elements.",
       "b": 1
      },
      {
       "t": " 531 (29%) have seven or more. 238 (13%) have three or fewer."
      }
     ]
    ],
    [
     [
      {
       "t": "Deposit-return is the strongest design.",
       "b": 1
      },
      {
       "t": " 51% of deposit laws score seven or eight, and 1% score three or less. The deposit is the money signal, and the return rate is the result."
      }
     ]
    ],
    [
     [
      {
       "t": "Right to repair is the weakest.",
       "b": 1
      },
      {
       "t": " 4% score seven or eight, and 35% score three or less. Only 7% require any reporting of results, and 8% carry money."
      }
     ]
    ],
    [
     [
      {
       "t": "Bans set the clearest line and prove the least.",
       "b": 1
      },
      {
       "t": " 94% of product and sale bans set a measurable standard. Only 29% make anyone report whether the banned item left the market."
      }
     ]
    ],
    [
     [
      {
       "t": "Targets measure the wrong thing.",
       "b": 1
      },
      {
       "t": " Of 1,732 numeric targets, 1,567 are by weight. Two measure the value recovered. Most are recycling or recovery rates; few are true collection rates, the share of what was sold that came back."
      }
     ]
    ],
    [
     [
      {
       "t": "Newer laws aren't stronger.",
       "b": 1
      },
      {
       "t": " Laws from 2022–2026 average 5.4 of 8. Laws from 2010–2017 average 5.6. The share with a measurable standard fell from 71% to 61%. More new laws are frameworks that leave the numbers to later rules."
      }
     ]
    ],
    [
     [
      {
       "t": "Coverage is deep for packaging, electronics and batteries, and thin almost everywhere else.",
       "b": 1
      },
      {
       "t": " Packaging has a strong rule in 24 of 27 EU member states. Textiles have one in 10 jurisdictions worldwide, mattresses and furniture in 3, solar panels in 2."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "How we scored a rule"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A rule is strong for the party it binds when that party can't misread it, can't wait it out and can't ignore it. We looked for eight elements. A law earns one point for each."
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
         "t": "Element"
        }
       ]
      ],
      [
       [
        {
         "t": "What counts"
        }
       ]
      ],
      [
       [
        {
         "t": "Share of laws"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Duty-holder"
        }
       ]
      ],
      [
       [
        {
         "t": "A defined producer, importer, retailer or operator, not \"stakeholders\""
        }
       ]
      ],
      [
       [
        {
         "t": "93%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Duties"
        }
       ]
      ],
      [
       [
        {
         "t": "At least one concrete thing the party must do (register, join, collect, label, stop selling)"
        }
       ]
      ],
      [
       [
        {
         "t": "98%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Measurable standard"
        }
       ]
      ],
      [
       [
        {
         "t": "A numeric target (collection, recycling, recycled content, reuse) or a bright-line ban"
        }
       ]
      ],
      [
       [
        {
         "t": "67%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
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
         "t": "A dated deadline binding the party, or a dated ban or target"
        }
       ]
      ],
      [
       [
        {
         "t": "75%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Money signal"
        }
       ]
      ],
      [
       [
        {
         "t": "A fee, deposit, tax or eco-modulated charge"
        }
       ]
      ],
      [
       [
        {
         "t": "36%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Results reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "The party must report outcomes (tonnes collected, recycled, returned, progress on targets), not only registration data"
        }
       ]
      ],
      [
       [
        {
         "t": "42%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Penalty"
        }
       ]
      ],
      [
       [
        {
         "t": "A sanction for non-compliance in the law itself"
        }
       ]
      ],
      [
       [
        {
         "t": "47%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Named enforcer"
        }
       ]
      ],
      [
       [
        {
         "t": "A named agency with power to enforce"
        }
       ]
      ],
      [
       [
        {
         "t": "89%"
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
     "t": "We also tracked calibre: features that separate a good rule from an adequate one."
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
         "t": "Feature"
        }
       ]
      ],
      [
       [
        {
         "t": "Laws"
        }
       ]
      ],
      [
       [
        {
         "t": "Share"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Fee amount stated in the law"
        }
       ]
      ],
      [
       [
        {
         "t": "327"
        }
       ]
      ],
      [
       [
        {
         "t": "18%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Plan the regulator must approve"
        }
       ]
      ],
      [
       [
        {
         "t": "288"
        }
       ]
      ],
      [
       [
        {
         "t": "16%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Convenience or free-return standard (sites per resident, free take-back)"
        }
       ]
      ],
      [
       [
        {
         "t": "246"
        }
       ]
      ],
      [
       [
        {
         "t": "14%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Independent audit or verification"
        }
       ]
      ],
      [
       [
        {
         "t": "233"
        }
       ]
      ],
      [
       [
        {
         "t": "13%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Eco-modulated fees (fees vary with design)"
        }
       ]
      ],
      [
       [
        {
         "t": "180"
        }
       ]
      ],
      [
       [
        {
         "t": "10%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Key terms left to a later rule"
        }
       ]
      ],
      [
       [
        {
         "t": "184"
        }
       ]
      ],
      [
       [
        {
         "t": "10%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Statewide or national needs assessment before the program"
        }
       ]
      ],
      [
       [
        {
         "t": "62"
        }
       ]
      ],
      [
       [
        {
         "t": "3%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Penalty scaled to turnover"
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
         "t": "0.3%"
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
   "text": "The strongest rules: what they share"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The laws that score eight of eight tend to share one shape. A regulator approves the producers' plan. The plan carries numbers and dates. Fees fund it, and the law ties them to design. Producers report results each year, an auditor checks them, and a daily penalty backs it up."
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
         "t": "Law"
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
         "t": "What makes it strong"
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
         "t": "Oregon"
        }
       ]
      ],
      [
       [
        {
         "t": "SB 582, Plastic Pollution and Recycling Modernization Act"
        }
       ]
      ],
      [
       [
        {
         "t": "2021"
        }
       ]
      ],
      [
       [
        {
         "t": "Needs assessment, approved plan, uniform statewide collection list, plastic recycling targets of 25% by 2028 and 50% by 2040, eco-modulated fees, audited annual reports, penalties up to $25,000 a day"
        }
       ]
      ],
      [
       [
        {
         "t": "OLIS",
         "href": "https://olis.oregonlegislature.gov/liz/2021R1/Measures/Overview/SB582"
        }
       ]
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
         "t": "SB 5284, Recycling Reform Act"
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
         "t": "Producers must appoint a producer responsibility organization (PRO) by Jan 1, 2026, and fund at least $5 million a year for reuse from 2029. Recycling, composting and reuse rates are reported from 2031, with penalties up to $1,000 per violation per day"
        }
       ]
      ],
      [
       [
        {
         "t": "WA Legislature",
         "href": "https://app.leg.wa.gov/billsummary/?BillNumber=5284&Year=2025&Initiative=false"
        }
       ]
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
         "t": "SB 54, Plastic Pollution Prevention and Packaging Producer Responsibility Act"
        }
       ]
      ],
      [
       [
        {
         "t": "2022"
        }
       ]
      ],
      [
       [
        {
         "t": "Source-reduction and recycling-rate targets, an approved PRO plan, eco-modulated fees and audits"
        }
       ]
      ],
      [
       [
        {
         "t": "leginfo",
         "href": "http://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB54"
        }
       ]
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
         "t": "SB 222"
        }
       ]
      ],
      [
       [
        {
         "t": "2023"
        }
       ]
      ],
      [
       [
        {
         "t": "Needs assessment first, then producer responsibility for packaging"
        }
       ]
      ],
      [
       [
        {
         "t": "MGA",
         "href": "http://mgaleg.maryland.gov/mgawebsite/Legislation/Details/sb0222?ys=2023RS&search=True"
        }
       ]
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
         "t": "Batteries Implementation Act (BattDG)"
        }
       ]
      ],
      [
       [
        {
         "t": "2023"
        }
       ]
      ],
      [
       [
        {
         "t": "Registration per brand, licensed PROs, a 50% portable-battery collection rate per PRO, a €7.50 starter-battery deposit, PRO reports by June 30, fines up to €500,000"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/battdg/"
        }
       ]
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
         "t": "Royal Decree 110/2015 on WEEE"
        }
       ]
      ],
      [
       [
        {
         "t": "2015"
        }
       ]
      ],
      [
       [
        {
         "t": "Producer register, quarterly market data, a 65% collection target by 2019, verified reporting, convenience rules for collection points"
        }
       ]
      ],
      [
       [
        {
         "t": "BOE",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-1762"
        }
       ]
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
         "t": "Recycling Regulation, B.C. Reg. 449/2004"
        }
       ]
      ],
      [
       [
        {
         "t": "2004"
        }
       ]
      ],
      [
       [
        {
         "t": "One regulation covers many product categories. Each needs an approved plan, collection facilities and a 75% recovery target, with penalties up to C$200,000"
        }
       ]
      ],
      [
       [
        {
         "t": "BC Laws",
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
         "t": "Kenya"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic packaging EPR regulations"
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
         "t": "EPR plans, recycled-content standards, mandatory labeling, licensing, and bans on non-compliant film"
        }
       ]
      ],
      [
       [
        {
         "t": "FAOLEX",
         "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC232311/"
        }
       ]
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
         "t": "Decree 3/2019 under Law 19.655"
        }
       ]
      ],
      [
       [
        {
         "t": "2019"
        }
       ]
      ],
      [
       [
        {
         "t": "Bans non-compostable bags, sets a minimum price on compliant bags, fines"
        }
       ]
      ],
      [
       [
        {
         "t": "IMPO",
         "href": "https://www.impo.com.uy/bases/decretos/3-2019"
        }
       ]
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
         "t": "Circular Economy Act"
        }
       ]
      ],
      [
       [
        {
         "t": "2022"
        }
       ]
      ],
      [
       [
        {
         "t": "The only law with repair duties that scores eight of eight: duties, standards, reporting and sanctions"
        }
       ]
      ],
      [
       [
        {
         "t": "law.go.kr",
         "href": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283397"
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
     "t": "The strongest instruments are the ones where money and proof are built into the mechanism."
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
         "t": "Instrument"
        }
       ]
      ],
      [
       [
        {
         "t": "Laws"
        }
       ]
      ],
      [
       [
        {
         "t": "Average"
        }
       ]
      ],
      [
       [
        {
         "t": "Strong (7–8)"
        }
       ]
      ],
      [
       [
        {
         "t": "Weak (0–3)"
        }
       ]
      ],
      [
       [
        {
         "t": "Weakest element"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Landfill and incineration bans"
        }
       ]
      ],
      [
       [
        {
         "t": "75"
        }
       ]
      ],
      [
       [
        {
         "t": "6.3"
        }
       ]
      ],
      [
       [
        {
         "t": "48%"
        }
       ]
      ],
      [
       [
        {
         "t": "3%"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (37%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Chemical restrictions"
        }
       ]
      ],
      [
       [
        {
         "t": "149"
        }
       ]
      ],
      [
       [
        {
         "t": "6.2"
        }
       ]
      ],
      [
       [
        {
         "t": "42%"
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
         "t": "money signal (34%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Deposit-return"
        }
       ]
      ],
      [
       [
        {
         "t": "85"
        }
       ]
      ],
      [
       [
        {
         "t": "6.1"
        }
       ]
      ],
      [
       [
        {
         "t": "51%"
        }
       ]
      ],
      [
       [
        {
         "t": "1%"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (46%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Organics diversion"
        }
       ]
      ],
      [
       [
        {
         "t": "182"
        }
       ]
      ],
      [
       [
        {
         "t": "6.0"
        }
       ]
      ],
      [
       [
        {
         "t": "40%"
        }
       ]
      ],
      [
       [
        {
         "t": "7%"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (34%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Product and sale bans"
        }
       ]
      ],
      [
       [
        {
         "t": "247"
        }
       ]
      ],
      [
       [
        {
         "t": "6.0"
        }
       ]
      ],
      [
       [
        {
         "t": "32%"
        }
       ]
      ],
      [
       [
        {
         "t": "3%"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (29%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Recycled content"
        }
       ]
      ],
      [
       [
        {
         "t": "29"
        }
       ]
      ],
      [
       [
        {
         "t": "5.8"
        }
       ]
      ],
      [
       [
        {
         "t": "24%"
        }
       ]
      ],
      [
       [
        {
         "t": "7%"
        }
       ]
      ],
      [
       [
        {
         "t": "penalties (31%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Producer responsibility (EPR)"
        }
       ]
      ],
      [
       [
        {
         "t": "936"
        }
       ]
      ],
      [
       [
        {
         "t": "5.6"
        }
       ]
      ],
      [
       [
        {
         "t": "36%"
        }
       ]
      ],
      [
       [
        {
         "t": "13%"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (43%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Incentives and charges"
        }
       ]
      ],
      [
       [
        {
         "t": "427"
        }
       ]
      ],
      [
       [
        {
         "t": "5.6"
        }
       ]
      ],
      [
       [
        {
         "t": "35%"
        }
       ]
      ],
      [
       [
        {
         "t": "12%"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (50%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Waste shipment rules"
        }
       ]
      ],
      [
       [
        {
         "t": "117"
        }
       ]
      ],
      [
       [
        {
         "t": "5.6"
        }
       ]
      ],
      [
       [
        {
         "t": "26%"
        }
       ]
      ],
      [
       [
        {
         "t": "4%"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (25%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Labeling"
        }
       ]
      ],
      [
       [
        {
         "t": "384"
        }
       ]
      ],
      [
       [
        {
         "t": "5.3"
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
         "t": "17%"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (30%)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Right to repair"
        }
       ]
      ],
      [
       [
        {
         "t": "89"
        }
       ]
      ],
      [
       [
        {
         "t": "4.3"
        }
       ]
      ],
      [
       [
        {
         "t": "4%"
        }
       ]
      ],
      [
       [
        {
         "t": "35%"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (7%)"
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
   "text": "The weakest rules: six ways a law goes soft"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "1. No proof.",
     "b": 1
    },
    {
     "t": " 53% of laws that set a measurable standard never require a report of results. The gap is widest for bans: 54% of laws with a ban ask nobody to show the banned item is gone. A regulator can't enforce what it can't see."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "2. No consequence.",
     "b": 1
    },
    {
     "t": " 52% of laws that impose duties carry no penalty in the law itself. 42% of laws with a numeric target set no penalty for missing it. Some leave sanctions to a parent act, which works when the link is explicit. Many don't make the link."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "3. No number.",
     "b": 1
    },
    {
     "t": " Only 19% of laws set a numeric target. Where they do, the target is almost always by weight (1,567 of 1,732 targets). Weight rewards heavy materials and says nothing about what came back from the market. In take-back laws, only about 1 in 14 percentage targets is a true collection rate; the rest are recycling or recovery rates."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "4. No end date for the details.",
     "b": 1
    },
    {
     "t": " 10% of laws leave key terms (fees, targets, covered products, start dates) to a later regulation, often with no deadline for writing it. Some programs slip for years. Washington's solar-panel take-back passed in 2017, had its dates pushed back in 2021 and was amended again in 2025. New York has extended its mercury-thermostat collection act by one year each year since 2023."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "5. Machinery without a frame.",
     "b": 1
    },
    {
     "t": " Implementing decisions, reporting templates, commencement orders and format rules score low on their own, and they should. They work only inside a complete regime. EU-level acts average 4.2 of 8 because the EU leaves penalties to member states (15% of EU acts carry one). Member-state laws average 5.5."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "6. Not a rule at all.",
     "b": 1
    },
    {
     "t": " 51 enacted measures create no new obligation. They are one-year sunset extensions, study committees, resolutions that \"encourage\" or \"commend\", and two repeals. They count as legislative activity, but nobody is bound by them."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Lessons for policymakers"
  },
  {
   "k": "list",
   "ordered": true,
   "items": [
    [
     [
      {
       "t": "Write the back end first.",
       "b": 1
      },
      {
       "t": " The front end is solved: 98% of laws name duties. What separates strong from weak is results reporting, audit and a penalty. Of the 354 laws that score exactly seven, the missing element is most often the money signal (133), then results reporting (97), then penalties (62)."
      }
     ]
    ],
    [
     [
      {
       "t": "Make producers report outcomes, not activity.",
       "b": 1
      },
      {
       "t": " Registration data and tonnes placed on the market aren't results. Ask for tonnes collected, recycled and returned against each target, and have an independent auditor verify them. Only 13% of laws require an audit."
      }
     ]
    ],
    [
     [
      {
       "t": "Put a number and a date on every duty.",
       "b": 1
      },
      {
       "t": " Laws with a measurable standard average 5.2 on their other seven elements. Laws without one average 3.9. A target without a date is an aspiration."
      }
     ]
    ],
    [
     [
      {
       "t": "Measure collection, not only recycling, and choose the basis on purpose.",
       "b": 1
      },
      {
       "t": " Weight-based targets dominate (90% of targets). A collection rate (returned ÷ sold) tells you whether the program reaches consumers. A value-based or material-specific basis protects scarce and critical materials that weight-based targets miss."
      }
     ]
    ],
    [
     [
      {
       "t": "Tie money to performance.",
       "b": 1
      },
      {
       "t": " Only 36% of laws carry a money signal and 10% modulate fees by design. Deposit-return laws, where money is built in, are the strongest family: 51% score seven or eight. If a deposit doesn't fit, use eco-modulated fees with stated criteria (recyclability, recycled content, reuse, repairability)."
      }
     ]
    ],
    [
     [
      {
       "t": "Pair every ban with proof and an enforcer.",
       "b": 1
      },
      {
       "t": " Bans are the clearest standard, set in 94% of ban laws. But only 29% require reporting, and 38% of laws with a ban carry no penalty. Require retailers or importers to report sales of the banned and substitute items, and name who inspects."
      }
     ]
    ],
    [
     [
      {
       "t": "Approve the plan, and assess the need first.",
       "b": 1
      },
      {
       "t": " The best recent packaging laws (Oregon, Maryland, California, Washington) start with a needs assessment and make producers win approval for a plan. Only 3% of laws require a needs assessment and 16% an approved plan."
      }
     ]
    ],
    [
     [
      {
       "t": "Set a convenience standard.",
       "b": 1
      },
      {
       "t": " Collection duties without a minimum service level let producers meet the letter with a handful of drop-off points. Set the number of sites per resident or per county, or require free retail take-back, as 14% of laws do."
      }
     ]
    ],
    [
     [
      {
       "t": "Scale penalties to the size of the obligated party.",
       "b": 1
      },
      {
       "t": " Most penalties are fixed amounts per violation or per day. Six laws scale them to turnover. A fixed fine that is material for a small retailer is a rounding error for a multinational producer."
      }
     ]
    ],
    [
     [
      {
       "t": "Give the implementing rule a deadline.",
       "b": 1
      },
      {
       "t": " If a framework law leaves fees, targets or scope to a later regulation, put a date in the law by which that regulation must exist, and a default that applies if it doesn't."
      }
     ]
    ],
    [
     [
      {
       "t": "Don't assume newer is stronger.",
       "b": 1
      },
      {
       "t": " The 2022–2026 laws are no stronger than those from 2010–2017, and they set measurable standards less often. Copying the latest law is no substitute for checking it against the eight elements."
      }
     ]
    ],
    [
     [
      {
       "t": "Right to repair needs the same machinery as take-back.",
       "b": 1
      },
      {
       "t": " Repair laws set duties (parts, manuals, tools) but rarely a reporting line, a penalty or a named enforcer. Require manufacturers to report how long parts stay available and how fast they ship, and give a regulator the power to enforce. Leaving enforcement to private lawsuits is weak."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "By region"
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
         "t": "Laws"
        }
       ]
      ],
      [
       [
        {
         "t": "Average (of 8)"
        }
       ]
      ],
      [
       [
        {
         "t": "Strong (7–8)"
        }
       ]
      ],
      [
       [
        {
         "t": "Report results"
        }
       ]
      ],
      [
       [
        {
         "t": "Penalties"
        }
       ]
      ],
      [
       [
        {
         "t": "Money signal"
        }
       ]
      ],
      [
       [
        {
         "t": "Numeric target"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "United States"
        }
       ]
      ],
      [
       [
        {
         "t": "300"
        }
       ]
      ],
      [
       [
        {
         "t": "5.6"
        }
       ]
      ],
      [
       [
        {
         "t": "35%"
        }
       ]
      ],
      [
       [
        {
         "t": "43%"
        }
       ]
      ],
      [
       [
        {
         "t": "54%"
        }
       ]
      ],
      [
       [
        {
         "t": "48%"
        }
       ]
      ],
      [
       [
        {
         "t": "23%"
        }
       ]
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
         "t": "40"
        }
       ]
      ],
      [
       [
        {
         "t": "6.1"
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
         "t": "42%"
        }
       ]
      ],
      [
       [
        {
         "t": "55%"
        }
       ]
      ],
      [
       [
        {
         "t": "35%"
        }
       ]
      ],
      [
       [
        {
         "t": "22%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU bloc"
        }
       ]
      ],
      [
       [
        {
         "t": "117"
        }
       ]
      ],
      [
       [
        {
         "t": "4.2"
        }
       ]
      ],
      [
       [
        {
         "t": "7%"
        }
       ]
      ],
      [
       [
        {
         "t": "38%"
        }
       ]
      ],
      [
       [
        {
         "t": "15%"
        }
       ]
      ],
      [
       [
        {
         "t": "15%"
        }
       ]
      ],
      [
       [
        {
         "t": "18%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU member states"
        }
       ]
      ],
      [
       [
        {
         "t": "579"
        }
       ]
      ],
      [
       [
        {
         "t": "5.5"
        }
       ]
      ],
      [
       [
        {
         "t": "31%"
        }
       ]
      ],
      [
       [
        {
         "t": "45%"
        }
       ]
      ],
      [
       [
        {
         "t": "41%"
        }
       ]
      ],
      [
       [
        {
         "t": "39%"
        }
       ]
      ],
      [
       [
        {
         "t": "28%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Wider Europe"
        }
       ]
      ],
      [
       [
        {
         "t": "260"
        }
       ]
      ],
      [
       [
        {
         "t": "5.4"
        }
       ]
      ],
      [
       [
        {
         "t": "27%"
        }
       ]
      ],
      [
       [
        {
         "t": "38%"
        }
       ]
      ],
      [
       [
        {
         "t": "40%"
        }
       ]
      ],
      [
       [
        {
         "t": "41%"
        }
       ]
      ],
      [
       [
        {
         "t": "9%"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Latin America"
        }
       ]
      ],
      [
       [
        {
         "t": "104"
        }
       ]
      ],
      [
       [
        {
         "t": "5.8"
        }
       ]
      ],
      [
       [
        {
         "t": "33%"
        }
       ]
      ],
      [
       [
        {
         "t": "38%"
        }
       ]
      ],
      [
       [
        {
         "t": "74%"
        }
       ]
      ],
      [
       [
        {
         "t": "34%"
        }
       ]
      ],
      [
       [
        {
         "t": "20%"
        }
       ]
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
         "t": "315"
        }
       ]
      ],
      [
       [
        {
         "t": "5.4"
        }
       ]
      ],
      [
       [
        {
         "t": "26%"
        }
       ]
      ],
      [
       [
        {
         "t": "43%"
        }
       ]
      ],
      [
       [
        {
         "t": "53%"
        }
       ]
      ],
      [
       [
        {
         "t": "23%"
        }
       ]
      ],
      [
       [
        {
         "t": "8%"
        }
       ]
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
         "t": "8"
        }
       ]
      ],
      [
       [
        {
         "t": "7.0"
        }
       ]
      ],
      [
       [
        {
         "t": "75%"
        }
       ]
      ],
      [
       [
        {
         "t": "75%"
        }
       ]
      ],
      [
       [
        {
         "t": "75%"
        }
       ]
      ],
      [
       [
        {
         "t": "62%"
        }
       ]
      ],
      [
       [
        {
         "t": "25%"
        }
       ]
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
         "t": "48"
        }
       ]
      ],
      [
       [
        {
         "t": "6.1"
        }
       ]
      ],
      [
       [
        {
         "t": "40%"
        }
       ]
      ],
      [
       [
        {
         "t": "35%"
        }
       ]
      ],
      [
       [
        {
         "t": "73%"
        }
       ]
      ],
      [
       [
        {
         "t": "38%"
        }
       ]
      ],
      [
       [
        {
         "t": "12%"
        }
       ]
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
         "t": "45"
        }
       ]
      ],
      [
       [
        {
         "t": "5.6"
        }
       ]
      ],
      [
       [
        {
         "t": "36%"
        }
       ]
      ],
      [
       [
        {
         "t": "36%"
        }
       ]
      ],
      [
       [
        {
         "t": "53%"
        }
       ]
      ],
      [
       [
        {
         "t": "31%"
        }
       ]
      ],
      [
       [
        {
         "t": "4%"
        }
       ]
      ]
     ]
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
       "t": "United States:",
       "b": 1
      },
      {
       "t": " the most money signals of any large region (48%) and the most stated fee amounts (31%). US stewardship laws spell out the fee, the plan and the daily penalty. Their weak spot is scope: many cover a single product, one state at a time."
      }
     ]
    ],
    [
     [
      {
       "t": "EU member states:",
       "b": 1
      },
      {
       "t": " the most numeric targets (28%), inherited from EU directives. Penalties sit in each country's general waste act, so the product rules themselves often carry none."
      }
     ]
    ],
    [
     [
      {
       "t": "Latin America and Africa:",
       "b": 1
      },
      {
       "t": " the most penalties (74% and 73%) and many bans, but few numeric targets and little results reporting. Many laws ban; fewer require anyone to prove the ban worked."
      }
     ]
    ],
    [
     [
      {
       "t": "Asia:",
       "b": 1
      },
      {
       "t": " the fewest numeric targets (8%) and few money signals (23%). Japan's 2001 \"judgment criteria\" ordinances guide producers with standards that are enforced by recommendation, then publication, then order. South Korea and China lean on statistical reporting."
      }
     ]
    ],
    [
     [
      {
       "t": "Oceania:",
       "b": 1
      },
      {
       "t": " almost no numeric targets (4%). Australia's national stewardship laws lean on accredited voluntary schemes."
      }
     ]
    ],
    [
     [
      {
       "t": "Middle East:",
       "b": 1
      },
      {
       "t": " eight laws, mostly recent and complete, so the 75% strong share is a small sample."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "By material: where coverage is strong, and where it's thin"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each cell shows the jurisdictions with a strong rule (seven or eight of eight) out of those with any enacted rule for that material. US, Canadian and Australian states and provinces count one by one. A law counts for a material when it names it, or when it covers six or fewer material streams."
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
         "t": "Laws"
        }
       ]
      ],
      [
       [
        {
         "t": "Average"
        }
       ]
      ],
      [
       [
        {
         "t": "Weakest element"
        }
       ]
      ],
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
         "t": "Canada"
        }
       ]
      ],
      [
       [
        {
         "t": "EU-27"
        }
       ]
      ],
      [
       [
        {
         "t": "Wider Europe"
        }
       ]
      ],
      [
       [
        {
         "t": "Latin America"
        }
       ]
      ],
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
         "t": "Middle East"
        }
       ]
      ],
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
         "t": "Oceania"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Packaging (all materials)"
        }
       ]
      ],
      [
       [
        {
         "t": "742"
        }
       ]
      ],
      [
       [
        {
         "t": "5.6"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (40%)"
        }
       ]
      ],
      [
       [
        {
         "t": "16/31"
        }
       ]
      ],
      [
       [
        {
         "t": "5/18"
        }
       ]
      ],
      [
       [
        {
         "t": "24/27"
        }
       ]
      ],
      [
       [
        {
         "t": "11/13"
        }
       ]
      ],
      [
       [
        {
         "t": "11/16"
        }
       ]
      ],
      [
       [
        {
         "t": "10/13"
        }
       ]
      ],
      [
       [
        {
         "t": "2/3"
        }
       ]
      ],
      [
       [
        {
         "t": "4/17"
        }
       ]
      ],
      [
       [
        {
         "t": "6/12"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Beverage containers and deposits"
        }
       ]
      ],
      [
       [
        {
         "t": "152"
        }
       ]
      ],
      [
       [
        {
         "t": "5.9"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (38%)"
        }
       ]
      ],
      [
       [
        {
         "t": "9/16"
        }
       ]
      ],
      [
       [
        {
         "t": "3/4"
        }
       ]
      ],
      [
       [
        {
         "t": "11/16"
        }
       ]
      ],
      [
       [
        {
         "t": "3/6"
        }
       ]
      ],
      [
       [
        {
         "t": "2/4"
        }
       ]
      ],
      [
       [
        {
         "t": "5/7"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/3"
        }
       ]
      ],
      [
       [
        {
         "t": "2/4"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Single-use plastics and foodware"
        }
       ]
      ],
      [
       [
        {
         "t": "231"
        }
       ]
      ],
      [
       [
        {
         "t": "5.9"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (30%)"
        }
       ]
      ],
      [
       [
        {
         "t": "12/23"
        }
       ]
      ],
      [
       [
        {
         "t": "3/11"
        }
       ]
      ],
      [
       [
        {
         "t": "17/25"
        }
       ]
      ],
      [
       [
        {
         "t": "3/4"
        }
       ]
      ],
      [
       [
        {
         "t": "9/14"
        }
       ]
      ],
      [
       [
        {
         "t": "6/12"
        }
       ]
      ],
      [
       [
        {
         "t": "1/2"
        }
       ]
      ],
      [
       [
        {
         "t": "2/6"
        }
       ]
      ],
      [
       [
        {
         "t": "2/7"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Carryout bags"
        }
       ]
      ],
      [
       [
        {
         "t": "122"
        }
       ]
      ],
      [
       [
        {
         "t": "6.1"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (25%)"
        }
       ]
      ],
      [
       [
        {
         "t": "8/14"
        }
       ]
      ],
      [
       [
        {
         "t": "2/8"
        }
       ]
      ],
      [
       [
        {
         "t": "8/14"
        }
       ]
      ],
      [
       [
        {
         "t": "3/7"
        }
       ]
      ],
      [
       [
        {
         "t": "7/12"
        }
       ]
      ],
      [
       [
        {
         "t": "6/11"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "2/9"
        }
       ]
      ],
      [
       [
        {
         "t": "2/4"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Electronics (WEEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "307"
        }
       ]
      ],
      [
       [
        {
         "t": "5.5"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (33%)"
        }
       ]
      ],
      [
       [
        {
         "t": "20/29"
        }
       ]
      ],
      [
       [
        {
         "t": "1/4"
        }
       ]
      ],
      [
       [
        {
         "t": "18/24"
        }
       ]
      ],
      [
       [
        {
         "t": "7/10"
        }
       ]
      ],
      [
       [
        {
         "t": "4/6"
        }
       ]
      ],
      [
       [
        {
         "t": "7/8"
        }
       ]
      ],
      [
       [
        {
         "t": "2/3"
        }
       ]
      ],
      [
       [
        {
         "t": "4/8"
        }
       ]
      ],
      [
       [
        {
         "t": "1/3"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Batteries"
        }
       ]
      ],
      [
       [
        {
         "t": "155"
        }
       ]
      ],
      [
       [
        {
         "t": "5.5"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (33%)"
        }
       ]
      ],
      [
       [
        {
         "t": "8/19"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "19/23"
        }
       ]
      ],
      [
       [
        {
         "t": "4/8"
        }
       ]
      ],
      [
       [
        {
         "t": "2/5"
        }
       ]
      ],
      [
       [
        {
         "t": "3/8"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "1/3"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Textiles and apparel"
        }
       ]
      ],
      [
       [
        {
         "t": "48"
        }
       ]
      ],
      [
       [
        {
         "t": "5.0"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (15%)"
        }
       ]
      ],
      [
       [
        {
         "t": "3/3"
        }
       ]
      ],
      [
       [
        {
         "t": "1/5"
        }
       ]
      ],
      [
       [
        {
         "t": "4/7"
        }
       ]
      ],
      [
       [
        {
         "t": "1/5"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "1/3"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tires"
        }
       ]
      ],
      [
       [
        {
         "t": "31"
        }
       ]
      ],
      [
       [
        {
         "t": "5.8"
        }
       ]
      ],
      [
       [
        {
         "t": "penalties (35%)"
        }
       ]
      ],
      [
       [
        {
         "t": "0/7"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "8/10"
        }
       ]
      ],
      [
       [
        {
         "t": "0/3"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "1/2"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Vehicles (end of life)"
        }
       ]
      ],
      [
       [
        {
         "t": "112"
        }
       ]
      ],
      [
       [
        {
         "t": "5.4"
        }
       ]
      ],
      [
       [
        {
         "t": "penalties (36%)"
        }
       ]
      ],
      [
       [
        {
         "t": "3/8"
        }
       ]
      ],
      [
       [
        {
         "t": "0/2"
        }
       ]
      ],
      [
       [
        {
         "t": "13/18"
        }
       ]
      ],
      [
       [
        {
         "t": "3/7"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "2/4"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Lubricants and used oil"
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
         "t": "5.7"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (26%)"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "1/2"
        }
       ]
      ],
      [
       [
        {
         "t": "6/11"
        }
       ]
      ],
      [
       [
        {
         "t": "1/7"
        }
       ]
      ],
      [
       [
        {
         "t": "1/2"
        }
       ]
      ],
      [
       [
        {
         "t": "1/2"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paint"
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
         "t": "6.1"
        }
       ]
      ],
      [
       [
        {
         "t": "penalties (13%)"
        }
       ]
      ],
      [
       [
        {
         "t": "5/11"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mattresses and furniture"
        }
       ]
      ],
      [
       [
        {
         "t": "21"
        }
       ]
      ],
      [
       [
        {
         "t": "4.2"
        }
       ]
      ],
      [
       [
        {
         "t": "penalties (14%)"
        }
       ]
      ],
      [
       [
        {
         "t": "2/4"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "1/4"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Carpet"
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
         "t": "6.0"
        }
       ]
      ],
      [
       [
        {
         "t": "date (50%)"
        }
       ]
      ],
      [
       [
        {
         "t": "3/3"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pharmaceuticals and sharps"
        }
       ]
      ],
      [
       [
        {
         "t": "25"
        }
       ]
      ],
      [
       [
        {
         "t": "5.5"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (32%)"
        }
       ]
      ],
      [
       [
        {
         "t": "4/10"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "2/4"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/2"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Solar panels"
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
         "t": "5.8"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (50%)"
        }
       ]
      ],
      [
       [
        {
         "t": "1/5"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "1/2"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mercury products (thermostats, lamps)"
        }
       ]
      ],
      [
       [
        {
         "t": "46"
        }
       ]
      ],
      [
       [
        {
         "t": "5.8"
        }
       ]
      ],
      [
       [
        {
         "t": "results reporting (37%)"
        }
       ]
      ],
      [
       [
        {
         "t": "7/15"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "4/10"
        }
       ]
      ],
      [
       [
        {
         "t": "0/4"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "0/4"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Construction and demolition"
        }
       ]
      ],
      [
       [
        {
         "t": "92"
        }
       ]
      ],
      [
       [
        {
         "t": "5.6"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (22%)"
        }
       ]
      ],
      [
       [
        {
         "t": "4/13"
        }
       ]
      ],
      [
       [
        {
         "t": "2/2"
        }
       ]
      ],
      [
       [
        {
         "t": "6/15"
        }
       ]
      ],
      [
       [
        {
         "t": "1/7"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "2/5"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Food and organics"
        }
       ]
      ],
      [
       [
        {
         "t": "254"
        }
       ]
      ],
      [
       [
        {
         "t": "5.4"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (26%)"
        }
       ]
      ],
      [
       [
        {
         "t": "4/18"
        }
       ]
      ],
      [
       [
        {
         "t": "0/2"
        }
       ]
      ],
      [
       [
        {
         "t": "10/23"
        }
       ]
      ],
      [
       [
        {
         "t": "6/8"
        }
       ]
      ],
      [
       [
        {
         "t": "5/8"
        }
       ]
      ],
      [
       [
        {
         "t": "7/11"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "3/3"
        }
       ]
      ],
      [
       [
        {
         "t": "2/5"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Agricultural plastics and inputs"
        }
       ]
      ],
      [
       [
        {
         "t": "85"
        }
       ]
      ],
      [
       [
        {
         "t": "5.2"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (19%)"
        }
       ]
      ],
      [
       [
        {
         "t": "1/8"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "4/12"
        }
       ]
      ],
      [
       [
        {
         "t": "2/8"
        }
       ]
      ],
      [
       [
        {
         "t": "2/4"
        }
       ]
      ],
      [
       [
        {
         "t": "4/5"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Fishing gear"
        }
       ]
      ],
      [
       [
        {
         "t": "17"
        }
       ]
      ],
      [
       [
        {
         "t": "5.8"
        }
       ]
      ],
      [
       [
        {
         "t": "penalties (35%)"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "5/11"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tobacco filters"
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
         "t": "5.4"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (36%)"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "3/6"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "0/2"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Wet wipes and hygiene products"
        }
       ]
      ],
      [
       [
        {
         "t": "14"
        }
       ]
      ],
      [
       [
        {
         "t": "5.4"
        }
       ]
      ],
      [
       [
        {
         "t": "money signal (29%)"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "3/6"
        }
       ]
      ],
      [
       [
        {
         "t": "0/1"
        }
       ]
      ],
      [
       [
        {
         "t": "1/1"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
        }
       ]
      ],
      [
       [
        {
         "t": "–"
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
   "text": "Strong coverage"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Packaging.",
       "b": 1
      },
      {
       "t": " The deepest and strongest body of law. 24 of 27 EU member states, 11 of 13 wider-European countries and 10 of 13 Asian jurisdictions have a strong rule. The lesson is in the new US laws: a needs assessment, a regulator-approved plan, eco-modulated fees and audited reporting, as in Oregon (2021), California (2022), Maryland (2023) and Washington (2025). Results reporting is still the weak link (40%), and Africa has a strong rule in only 4 of 17 jurisdictions with packaging law."
      }
     ]
    ],
    [
     [
      {
       "t": "Electronics.",
       "b": 1
      },
      {
       "t": " Strong in 20 of 29 US states and 18 of 24 EU member states. The model is a register, a market-share collection duty and a collection-rate target (Spain's 65% by 2019). The gap is money: only 33% of electronics laws carry a fee or a modulation signal. Many US state programs still recover costs by weight or market share rather than design."
      }
     ]
    ],
    [
     [
      {
       "t": "Batteries.",
       "b": 1
      },
      {
       "t": " The EU Batteries Regulation sets the template: collection targets of 63% by 2027 and 73% by 2030, recycled-content minimums, labeling and passports. Germany's BattDG adds a €7.50 starter-battery deposit and fines up to €500,000. Outside Europe it is thin: 3 of 8 Asian and 2 of 5 Latin American jurisdictions have a strong rule."
      }
     ]
    ],
    [
     [
      {
       "t": "Beverage containers.",
       "b": 1
      },
      {
       "t": " Deposit laws are the most complete rules in the library. Results reporting still lags (38%), which matters because the return rate is the whole point."
      }
     ]
    ],
    [
     [
      {
       "t": "Bags and single-use foodware.",
       "b": 1
      },
      {
       "t": " Clear standards (84% for bags), dates (88%) and penalties (66%). Reporting is the weakest anywhere (25% for bags). Uruguay and Peru pair bans with minimum prices and fines. Few require retailers to report sales of substitute bags, the number that shows whether the ban worked."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Thin coverage"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Textiles.",
       "b": 1
      },
      {
       "t": " 48 laws, but a strong rule in only 10 jurisdictions. Only 15% carry a money signal and 6% state a fee. California's Responsible Textile Recovery Act (2024) scores eight of eight: an approved PRO plan, collection, repair, sorting and recycling duties, and administrative penalties. EU member states must run textile EPR under Directive (EU) 2025/1892; most national laws don't yet set fees or targets. Lesson: start with the fee and a reuse-and-repair target, not only collection."
      }
     ]
    ],
    [
     [
      {
       "t": "Mattresses and furniture.",
       "b": 1
      },
      {
       "t": " The weakest material: 57% of laws score three or less, and only 14% carry a penalty. California's Used Mattress Recovery and Recycling Act (2013) and France's furniture decree (2012) are the exceptions, with registration, fees, free retailer take-back and penalties. Lesson: write a collection target and a penalty into the statute, not only the program."
      }
     ]
    ],
    [
     [
      {
       "t": "Solar panels.",
       "b": 1
      },
      {
       "t": " 10 laws; a strong rule in 2 jurisdictions. Washington's program shows the risk of delay (enacted 2017, dates pushed in 2021, rewritten in 2025). Japan's Solar Panel Waste Recycling Act (2026) sets duties but no numeric standard or fee. Lesson: set the financing mechanism and the start date before the first large panel retirements, not after."
      }
     ]
    ],
    [
     [
      {
       "t": "Pharmaceuticals and sharps.",
       "b": 1
      },
      {
       "t": " No numeric target in any of 25 laws. The strong rules (Washington 2018, Oregon 2019, California 2018, France 2009) make manufacturers fund and run take-back, with convenience standards and penalties. Sweden's 2009 ordinance puts the duty on pharmacies and sets no standard. Lesson: set a convenience standard (kiosks per population), since a weight target makes little sense for medicines."
      }
     ]
    ],
    [
     [
      {
       "t": "Paint.",
       "b": 1
      },
      {
       "t": " High on reporting (80%) and audit (47%) thanks to the uniform PaintCare model in US states, but penalties appear in only 13% of laws. Outside the US, paint is almost uncovered."
      }
     ]
    ],
    [
     [
      {
       "t": "Tires.",
       "b": 1
      },
      {
       "t": " Strong on targets (42%) and eco-modulation (29%) in the EU, where 8 of 10 member states with tire law have a strong rule. No US state with a tire law reaches seven of eight: most run a fee-funded state program with no producer target."
      }
     ]
    ],
    [
     [
      {
       "t": "Agricultural plastics.",
       "b": 1
      },
      {
       "t": " 4% set a numeric target and 19% a money signal. Ireland's Farm Plastics Regulations (2001) are an early complete example. Lesson: agricultural film and containers need the same producer duties as household packaging."
      }
     ]
    ],
    [
     [
      {
       "t": "Food and organics.",
       "b": 1
      },
      {
       "t": " Plenty of rules (254) and clear bans on landfilling organics, but only 26% carry money and 12% a numeric target. Most obligations fall on generators and municipalities, not producers."
      }
     ]
    ],
    [
     [
      {
       "t": "Construction and demolition.",
       "b": 1
      },
      {
       "t": " City ordinances lead (Chicago 2004, Victoria, BC 2022), with diversion and deconstruction requirements tied to building permits. Only 22% of construction laws carry money."
      }
     ]
    ],
    [
     [
      {
       "t": "Mercury products.",
       "b": 1
      },
      {
       "t": " Bans are near-universal (89%). Collection laws drift: New York has extended its thermostat act one year at a time since 2023."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "What this means for anyone drafting a new law"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Use the eight elements as a checklist before the bill leaves committee:"
    }
   ]
  },
  {
   "k": "list",
   "ordered": true,
   "items": [
    [
     [
      {
       "t": "Who:",
       "b": 1
      },
      {
       "t": " define the obligated party, including importers and online sellers, with a fallback when the brand owner has no local presence."
      }
     ]
    ],
    [
     [
      {
       "t": "What:",
       "b": 1
      },
      {
       "t": " list the duties in operative language (must, shall), not \"encourage\" or \"promote\"."
      }
     ]
    ],
    [
     [
      {
       "t": "How much:",
       "b": 1
      },
      {
       "t": " set a numeric target or a bright-line ban, and say what it is measured against (sold, collected, recycled, value recovered)."
      }
     ]
    ],
    [
     [
      {
       "t": "By when:",
       "b": 1
      },
      {
       "t": " date every duty, and date the implementing rule if the law delegates details."
      }
     ]
    ],
    [
     [
      {
       "t": "Money:",
       "b": 1
      },
      {
       "t": " a deposit, a fee with stated modulation criteria, or a charge passed to the buyer."
      }
     ]
    ],
    [
     [
      {
       "t": "Proof:",
       "b": 1
      },
      {
       "t": " an annual report of results, verified by an independent auditor and made public."
      }
     ]
    ],
    [
     [
      {
       "t": "Consequence:",
       "b": 1
      },
      {
       "t": " a penalty per violation per day, scaled to the size of the party."
      }
     ]
    ],
    [
     [
      {
       "t": "Enforcer:",
       "b": 1
      },
      {
       "t": " a named agency with inspection and sales-stop powers. Retailers must stop selling the products of producers who don't comply."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Then add calibre: a needs assessment, a plan the regulator approves, a convenience standard, and a review clause that raises targets on a schedule."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Method and sources"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Library.",
     "b": 1
    },
    {
     "t": " All 2,388 enacted or in-force circular-economy laws and regulations in the Atlas library as of Dec 21, 2026: US states, cities and federal law; Canadian provinces and cities; the EU; and 100 countries. Each law's compliance record (duty-holder, duties, deadlines, fees, targets, penalties, reporting, enforcement) was extracted from its text by a language model, in the law's own language."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Scoring.",
     "b": 1
    },
    {
     "t": " One point for each of the eight elements. A ban counts as a measurable standard. Results reporting counts only when the obligated party, a PRO or an operator must report outcomes (collection, recycling, return or progress on a target), not only registration or sales data. A penalty counts only when the law itself sets one. Where a law points to penalties in a parent act, it scores no penalty point, so regulations under general waste acts (common in the EU and Canada) score lower than the regime they sit in."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "What is excluded.",
     "b": 1
    },
    {
     "t": " Amendments, strategies, resolutions, studies, extensions, preemption acts and repeals are scored but kept out of the main analysis. 97 laws without assessable text are left out."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Materials.",
     "b": 1
    },
    {
     "t": " A law counts toward a material when it names that material in its title or summary, or when it is tagged with six or fewer material streams. General waste acts that cover every stream are left out of the material table. A law can count toward more than one material."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Limits.",
     "b": 1
    },
    {
     "t": " The score reads the law, not its enforcement or results on the ground. A law can score eight of eight and still miss its targets. A law can score low and sit inside a strong regime. The score measures whether each element is present, not how ambitious it is: a 25% target and a 90% target both earn the point."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Laws cited.",
     "b": 1
    },
    {
     "t": " Oregon "
    },
    {
     "t": "SB 582",
     "href": "https://olis.oregonlegislature.gov/liz/2021R1/Measures/Overview/SB582"
    },
    {
     "t": " · Washington "
    },
    {
     "t": "SB 5284",
     "href": "https://app.leg.wa.gov/billsummary/?BillNumber=5284&Year=2025&Initiative=false"
    },
    {
     "t": " · California "
    },
    {
     "t": "SB 54",
     "href": "http://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202120220SB54"
    },
    {
     "t": " · Maryland "
    },
    {
     "t": "SB 222",
     "href": "http://mgaleg.maryland.gov/mgawebsite/Legislation/Details/sb0222?ys=2023RS&search=True"
    },
    {
     "t": " · Germany "
    },
    {
     "t": "BattDG",
     "href": "https://www.gesetze-im-internet.de/battdg/"
    },
    {
     "t": " · EU "
    },
    {
     "t": "Regulation 2023/1542",
     "href": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R1542"
    },
    {
     "t": " · Spain "
    },
    {
     "t": "RD 110/2015",
     "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-1762"
    },
    {
     "t": " · British Columbia "
    },
    {
     "t": "B.C. Reg. 449/2004",
     "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/449_2004"
    },
    {
     "t": " · New Brunswick "
    },
    {
     "t": "N.B. Reg. 2024-37",
     "href": "https://laws.gnb.ca/en/document/cr/2024-37"
    },
    {
     "t": " · Kenya "
    },
    {
     "t": "plastic packaging EPR regulations 2024",
     "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC232311/"
    },
    {
     "t": " · Uruguay "
    },
    {
     "t": "Decree 3/2019",
     "href": "https://www.impo.com.uy/bases/decretos/3-2019"
    },
    {
     "t": " · Peru "
    },
    {
     "t": "Law 30884",
     "href": "https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/1122664-30884"
    },
    {
     "t": " · South Korea "
    },
    {
     "t": "Circular Economy Act",
     "href": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283397"
    },
    {
     "t": " · France "
    },
    {
     "t": "AGEC law",
     "href": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000041553759"
    },
    {
     "t": " · California "
    },
    {
     "t": "SB 707 textiles",
     "href": "http://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240SB707"
    },
    {
     "t": " · California "
    },
    {
     "t": "SB 254 mattresses",
     "href": "https://mattressrecyclingcouncil.org/programs/california/"
    },
    {
     "t": " · Washington "
    },
    {
     "t": "Secure Drug Take-Back Act",
     "href": "https://app.leg.wa.gov/rcw/default.aspx?cite=69.48&full=true"
    },
    {
     "t": " · Washington solar "
    },
    {
     "t": "2017",
     "href": "https://ecology.wa.gov/waste-toxics/reducing-recycling-waste/our-recycling-programs/solar-panels"
    },
    {
     "t": ", "
    },
    {
     "t": "2021",
     "href": "https://app.leg.wa.gov/billsummary?BillNumber=1393&Year=2021"
    },
    {
     "t": ", "
    },
    {
     "t": "2025",
     "href": "https://app.leg.wa.gov/billsummary/?BillNumber=5175&Year=2025&Initiative=false"
    },
    {
     "t": " · New York mercury thermostats "
    },
    {
     "t": "2023",
     "href": "https://nyassembly.gov/leg/?default_fld=&leg_video=&bn=S07458&term=2023"
    },
    {
     "t": ", "
    },
    {
     "t": "2024",
     "href": "http://www.nysenate.gov/legislation/bills/2023/A10284"
    },
    {
     "t": ", "
    },
    {
     "t": "2025",
     "href": "https://legislation.nysenate.gov/api/3/bills/2025-2026/A8596?summary=&detail="
    },
    {
     "t": ", "
    },
    {
     "t": "2026",
     "href": "http://www.nysenate.gov/legislation/bills/2025/A11392"
    },
    {
     "t": " · Sweden "
    },
    {
     "t": "tyres ordinance 2023:133",
     "href": "https://data.riksdagen.se/dokument/sfs-2023-133"
    },
    {
     "t": " · Sweden "
    },
    {
     "t": "fishing gear ordinance 2021:1001",
     "href": "https://data.riksdagen.se/dokument/sfs-2021-1001"
    },
    {
     "t": " · Ireland "
    },
    {
     "t": "ELV Regulations 2014",
     "href": "https://www.irishstatutebook.ie/eli/2014/si/281/made/en"
    },
    {
     "t": " · Ireland "
    },
    {
     "t": "Farm Plastics Regulations 2001",
     "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC52986/"
    },
    {
     "t": " · Wales "
    },
    {
     "t": "incineration and landfill ban 2023",
     "href": "https://www.legislation.gov.uk/wsi/2023/1289"
    },
    {
     "t": " · Chicago "
    },
    {
     "t": "C&D recycling ordinance",
     "href": "https://www.chicago.gov/content/dam/city/depts/cdph/InspectionsandPermitting/ConstructionDemolitionRecyclingOrdinanceOverview.pdf"
    },
    {
     "t": " · Victoria, BC "
    },
    {
     "t": "Bylaw 22-062",
     "href": "https://www.victoria.ca/media/4141"
    },
    {
     "t": " · District of Columbia "
    },
    {
     "t": "paint stewardship",
     "href": "https://www.paintcare.org/states/district-of-columbia/"
    }
   ]
  }
 ]
};
